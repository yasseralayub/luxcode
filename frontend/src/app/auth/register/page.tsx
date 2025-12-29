"use client";
import { useState } from "react";
import { api } from "@/lib/api";
import { getToken, saveToken } from "@/lib/auth";
import { useRouter } from "next/navigation";

export default function Register() {
  const [phone, setPhone] = useState("9665");
  const [code, setCode] = useState("");
  const [step, setStep] = useState<"phone"|"code"|"restaurant">("phone");
  const [msg, setMsg] = useState("");
  const [name, setName] = useState("Lux Café");
  const [slug, setSlug] = useState("luxcafe2");
  const [city, setCity] = useState("Riyadh");
  const [category, setCategory] = useState("Cafe");
  const router = useRouter();

  async function requestOtp() {
    setMsg("");
    await api("/auth/request-otp", { method: "POST", body: JSON.stringify({ phone }) });
    setStep("code");
    setMsg("تم إرسال الكود (للتجربة يظهر في Console السيرفر).");
  }

  async function verifyOtp() {
    setMsg("");
    const res = await api<{ok:boolean; token:string}>("/auth/verify-otp", { method: "POST", body: JSON.stringify({ phone, code }) });
    saveToken(res.token);
    setStep("restaurant");
  }

  async function createRestaurant() {
    const token = getToken();
    if (!token) return setMsg("لا يوجد توكن.");
    const res = await api("/restaurants", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({
        name, slug, city, category,
        whatsapp: "966506572881",
        email: "shoppingksa507@gmail.com",
        brandColor: "#6d28d9"
      })
    });
    setMsg("تم إنشاء المنشأة ✅");
    router.push("/dashboard");
  }

  return (
    <main className="section">
      <div className="wrap" style={{maxWidth:560}}>
        <h1 style={{margin:"0 0 10px"}}>تسجيل جديد</h1>
        <div className="card">
          {step === "phone" && (
            <>
              <div className="field">
                <label>رقم الجوال (دولي بدون +)</label>
                <input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="9665XXXXXXXX"/>
              </div>
              <button className="btn" onClick={requestOtp}>إرسال كود</button>
            </>
          )}

          {step === "code" && (
            <>
              <div className="field">
                <label>الكود</label>
                <input value={code} onChange={e=>setCode(e.target.value)} placeholder="123456"/>
              </div>
              <button className="btn" onClick={verifyOtp}>تأكيد</button>
            </>
          )}

          {step === "restaurant" && (
            <>
              <div className="field"><label>اسم المنشأة</label><input value={name} onChange={e=>setName(e.target.value)} /></div>
              <div className="field"><label>Slug (انجليزي)</label><input value={slug} onChange={e=>setSlug(e.target.value)} /></div>
              <div className="field"><label>المدينة</label><input value={city} onChange={e=>setCity(e.target.value)} /></div>
              <div className="field"><label>التصنيف</label><input value={category} onChange={e=>setCategory(e.target.value)} /></div>
              <button className="btn" onClick={createRestaurant}>إنشاء</button>
              <p className="small muted" style={{marginTop:10}}>بعد الإنشاء: افتح /menu/{slug}</p>
            </>
          )}

          {msg && <p className="small muted" style={{marginTop:12}}>{msg}</p>}
        </div>
      </div>
    </main>
  );
}
