"use client";
import { useEffect, useMemo, useState } from "react";
import { api } from "@/lib/api";

type Restaurant = {
  name:string; slug:string; whatsapp?:string; email?:string; brandColor:string;
  categories:{id:string;name:string}[];
  items:{id:string;name:string;price:number;categoryId?:string|null;description?:string}[];
};

export default function Menu({ params }: { params: { slug: string } }) {
  const [r, setR] = useState<Restaurant|null>(null);
  const [err, setErr] = useState("");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [bookingName, setBookingName] = useState("");
  const [bookingPhone, setBookingPhone] = useState("");
  const [bookingDT, setBookingDT] = useState("");
  const [bookingPeople, setBookingPeople] = useState(2);

  async function load() {
    setErr("");
    try {
      const res = await api<{ok:boolean; restaurant:any}>(`/restaurants/by-slug/${params.slug}`);
      setR(res.restaurant);
    } catch (e:any) {
      setErr(e.message || "Error");
    }
  }

  useEffect(() => { load(); }, []);

  const itemsByCat = useMemo(() => {
    if (!r) return {};
    const map: Record<string, any[]> = {};
    for (const it of r.items) {
      const key = it.categoryId || "uncat";
      map[key] = map[key] || [];
      map[key].push(it);
    }
    return map;
  }, [r]);

  const total = useMemo(() => {
    if (!r) return 0;
    let t = 0;
    for (const it of r.items) {
      const q = cart[it.id] || 0;
      t += q * it.price;
    }
    return t;
  }, [r, cart]);

  function add(id:string) { setCart(c => ({...c, [id]: (c[id]||0)+1 })); }
  function sub(id:string) { setCart(c => ({...c, [id]: Math.max(0,(c[id]||0)-1) })); }

  async function submitOrder() {
    if (!r) return;
    const items = r.items
      .filter(it => (cart[it.id]||0) > 0)
      .map(it => ({ name: it.name, price: it.price, qty: cart[it.id]||0 }));
    if (!items.length) return alert("اختر أصناف أولاً");

    const res = await api("/orders", {
      method: "POST",
      body: JSON.stringify({
        restaurantSlug: r.slug,
        customerName: name || undefined,
        customerPhone: phone || undefined,
        notes: notes || undefined,
        items,
      })
    });

    alert("تم إرسال الطلب ✅ سيتم إشعار الإدارة عبر واتساب/إيميل.");
    setCart({});
    setNotes("");
  }

  async function submitBooking() {
    if (!r) return;
    if (!bookingDT) return alert("اختر موعد الحجز");
    await api("/bookings", {
      method: "POST",
      body: JSON.stringify({
        restaurantSlug: r.slug,
        name: bookingName || "عميل",
        phone: bookingPhone || phone || "000000000",
        dateTime: new Date(bookingDT).toISOString(),
        people: bookingPeople,
      })
    });
    alert("تم إرسال الحجز ✅");
  }

  if (err) return <main className="section"><div className="wrap"><div className="card">{err}</div></div></main>;
  if (!r) return <main className="section"><div className="wrap"><div className="card">تحميل...</div></div></main>;

  return (
    <main className="section">
      <div className="wrap">
        <div className="card" style={{borderColor:r.brandColor}}>
          <h1 style={{margin:"0 0 6px"}}>{r.name}</h1>
          <div className="muted small">منيو إلكتروني • QR • طلبات • حجوزات</div>
        </div>

        <div style={{display:"grid",gridTemplateColumns:"1fr 360px",gap:12,marginTop:12}}>
          <div>
            {r.categories.map(c => (
              <div key={c.id} className="card" style={{marginBottom:12}}>
                <b>{c.name}</b>
                <div style={{display:"grid",gap:10,marginTop:10}}>
                  {(itemsByCat[c.id]||[]).map((it:any) => (
                    <div key={it.id} className="card">
                      <div style={{display:"flex",justifyContent:"space-between",gap:10,flexWrap:"wrap"}}>
                        <div>
                          <b>{it.name}</b>
                          <div className="muted small">{it.description || ""}</div>
                        </div>
                        <div style={{textAlign:"end"}}>
                          <b>{it.price} SAR</b>
                          <div style={{display:"flex",gap:8,justifyContent:"flex-end",marginTop:8}}>
                            <button className="card" onClick={()=>sub(it.id)}>-</button>
                            <div className="card">{cart[it.id]||0}</div>
                            <button className="card" onClick={()=>add(it.id)}>+</button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div style={{position:"sticky",top:78,height:"fit-content"}}>
            <div className="card">
              <b>السلة</b>
              <div className="muted small" style={{marginTop:6}}>الإجمالي: {total} SAR</div>

              <div className="field" style={{marginTop:10}}>
                <label>اسمك (اختياري)</label>
                <input value={name} onChange={e=>setName(e.target.value)} />
              </div>
              <div className="field">
                <label>جوالك (اختياري)</label>
                <input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="05xxxxxxxx أو 9665..." />
              </div>
              <div className="field">
                <label>ملاحظات</label>
                <textarea rows={3} value={notes} onChange={e=>setNotes(e.target.value)} />
              </div>

              <button className="btn" onClick={submitOrder}>إرسال الطلب</button>
              <p className="small muted" style={{marginTop:10}}>
                سيتم إرسال إشعار للإدارة (واتساب/إيميل) — في النسخة التجريبية الرابط يظهر في Console السيرفر.
              </p>
            </div>

            <div className="card" style={{marginTop:12}}>
              <b>حجز</b>
              <div className="field" style={{marginTop:10}}>
                <label>الاسم</label>
                <input value={bookingName} onChange={e=>setBookingName(e.target.value)} />
              </div>
              <div className="field">
                <label>الجوال</label>
                <input value={bookingPhone} onChange={e=>setBookingPhone(e.target.value)} />
              </div>
              <div className="field">
                <label>الموعد</label>
                <input type="datetime-local" value={bookingDT} onChange={e=>setBookingDT(e.target.value)} />
              </div>
              <div className="field">
                <label>عدد الأشخاص</label>
                <input type="number" value={bookingPeople} onChange={e=>setBookingPeople(Number(e.target.value))} />
              </div>
              <button className="btn" onClick={submitBooking}>إرسال الحجز</button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
