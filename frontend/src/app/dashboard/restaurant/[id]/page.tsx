"use client";
import { useEffect, useMemo, useState } from "react";
import { api } from "@/lib/api";
import { getToken } from "@/lib/auth";
import Link from "next/link";
import QRCode from "qrcode";

type Category = { id:string; name:string; sortOrder:number };
type Item = { id:string; name:string; price:number; description?:string; categoryId?:string|null; isAvailable:boolean };

export default function RestaurantAdmin({ params }: { params: { id: string } }) {
  const [slug, setSlug] = useState("");
  const [name, setName] = useState("");
  const [categories, setCategories] = useState<Category[]>([]);
  const [items, setItems] = useState<Item[]>([]);
  const [qr, setQr] = useState<string>("");
  const [catName, setCatName] = useState("قسم جديد");
  const [itemName, setItemName] = useState("صنف جديد");
  const [itemPrice, setItemPrice] = useState(10);
  const [selectedCat, setSelectedCat] = useState<string>("");

  const menuUrl = useMemo(() => (typeof window !== "undefined" ? `${window.location.origin}/menu/${slug}` : ""), [slug]);

  async function load() {
    const token = getToken();
    if (!token) return;
    // get by id -> easiest: fetch by slug requires slug, so we use /restaurants/me and find
    const me = await api<{ok:boolean; restaurants:any[]}>("/restaurants/me", { headers: { Authorization: `Bearer ${token}` }});
    const r = me.restaurants.find(x => x.id === params.id);
    if (!r) return;
    setSlug(r.slug);
    setName(r.name);

    const pub = await api<{ok:boolean; restaurant:any}>(`/restaurants/by-slug/${r.slug}`);
    setCategories(pub.restaurant.categories || []);
    setItems(pub.restaurant.items || []);
  }

  useEffect(() => { load(); }, []);

  useEffect(() => {
    async function gen() {
      if (!menuUrl) return;
      try { setQr(await QRCode.toDataURL(menuUrl)); } catch {}
    }
    gen();
  }, [menuUrl]);

  async function addCategory() {
    const token = getToken();
    if (!token) return;
    await api("/menu/categories", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ restaurantId: params.id, name: catName, sortOrder: categories.length + 1 })
    });
    await load();
  }

  async function addItem() {
    const token = getToken();
    if (!token) return;
    await api("/menu/items", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ restaurantId: params.id, categoryId: selectedCat || undefined, name: itemName, price: Number(itemPrice) })
    });
    await load();
  }

  return (
    <main className="section">
      <div className="wrap">
        <div style={{display:"flex",justifyContent:"space-between",gap:10,flexWrap:"wrap",alignItems:"center"}}>
          <div>
            <h1 style={{margin:"0 0 4px"}}>{name}</h1>
            <div className="muted">/menu/{slug}</div>
          </div>
          <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
            <Link className="card" href={`/menu/${slug}`}>عرض المنيو</Link>
            <Link className="card" href="/dashboard">رجوع</Link>
          </div>
        </div>

        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginTop:12}}>
          <div className="card">
            <b>QR Code</b>
            <div className="muted small" style={{marginTop:6}}>{menuUrl}</div>
            {qr && <img src={qr} alt="QR" style={{marginTop:10,width:180,height:180,borderRadius:12}} />}
          </div>

          <div className="card">
            <b>إضافة قسم</b>
            <div className="field" style={{marginTop:10}}>
              <label>اسم القسم</label>
              <input value={catName} onChange={e=>setCatName(e.target.value)} />
            </div>
            <button className="btn" onClick={addCategory}>إضافة</button>
          </div>

          <div className="card">
            <b>إضافة صنف</b>
            <div className="field" style={{marginTop:10}}>
              <label>القسم</label>
              <select value={selectedCat} onChange={e=>setSelectedCat(e.target.value)}>
                <option value="">بدون قسم</option>
                {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div className="field">
              <label>اسم الصنف</label>
              <input value={itemName} onChange={e=>setItemName(e.target.value)} />
            </div>
            <div className="field">
              <label>السعر</label>
              <input type="number" value={itemPrice} onChange={e=>setItemPrice(Number(e.target.value))} />
            </div>
            <button className="btn" onClick={addItem}>إضافة</button>
          </div>

          <div className="card">
            <b>الطلبات والحجوزات</b>
            <div className="muted small" style={{marginTop:6}}>
              من صفحة المنيو العميل يقدر يرسل طلب/حجز. الإشعارات تظهر في Console السيرفر، ويمكن تفعيل SMTP لاحقًا.
            </div>
            <div style={{display:"flex",gap:10,flexWrap:"wrap",marginTop:10}}>
              <Link className="card" href={`/dashboard/restaurant/${params.id}/orders`}>عرض الطلبات</Link>
              <Link className="card" href={`/dashboard/restaurant/${params.id}/bookings`}>عرض الحجوزات</Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
