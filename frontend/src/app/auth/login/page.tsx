"use client";
import { useState } from "react";
import { api } from "@/lib/api";
import { saveToken } from "@/lib/auth";
import { useRouter } from "next/navigation";

export default function Login() {
  const [phone, setPhone] = useState("9665");
  const [code, setCode] = useState("");
  const [step, setStep] = useState<"phone"|"code">("phone");
  const [msg, setMsg] = useState<string>("");
  const router = useRouter();

  async function requestOtp() {
    setMsg("");
    await api("/auth/request-otp", { method: "POST", body: JSON.stringify({ phone }) });
    setStep("code");
    setMsg("تم إرسال الكود (للتجربة يظهر في Console السيرفر).");
  }

  async function verify() {
    setMsg("");
    const res = await api<{ok:boolean; token:string}>("/auth/verify-otp", { method: "POST", body: JSON.stringify({ phone, code }) });
    saveToken(res.token);
    router.push("/dashboard");
  }

  return (
    <main className="section">
      <div className="wrap" style={{maxWidth:520}}>
        <h1 style={{margin:"0 0 10px"}}>تسجيل الدخول</h1>
        <div className="card">
          {step === "phone" ? (
            <>
              <div className="field">
                <label>رقم الجوال (دولي بدون +)</label>
                <input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="9665XXXXXXXX"/>
              </div>
              <button className="btn" onClick={requestOtp}>إرسال كود</button>
            </>
          ) : (
            <>
              <div className="field">
                <label>الكود</label>
                <input value={code} onChange={e=>setCode(e.target.value)} placeholder="123456"/>
              </div>
              <button className="btn" onClick={verify}>تأكيد</button>
            </>
          )}
          {msg && <p className="small muted" style={{marginTop:12}}>{msg}</p>}
        </div>
      </div>
    </main>
  );
}
