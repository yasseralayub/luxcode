"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";
import { getToken, clearToken } from "@/lib/auth";
import { useRouter } from "next/navigation";

type Restaurant = { id:string; name:string; slug:string; city?:string; category?:string; brandColor:string };

export default function Dashboard() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [error, setError] = useState("");
  const router = useRouter();

  async function load() {
    setError("");
    const token = getToken();
    if (!token) return router.push("/auth/login");
    const res = await api<{ok:boolean; restaurants:Restaurant[]}>("/restaurants/me", {
      headers: { Authorization: `Bearer ${token}` }
    });
    setRestaurants(res.restaurants);
  }

  useEffect(() => { load(); }, []);

  function logout() {
    clearToken();
    router.push("/");
  }

  return (
    <main className="section">
      <div className="wrap">
        <div style={{display:"flex",justifyContent:"space-between",gap:10,flexWrap:"wrap",alignItems:"center"}}>
          <h1 style={{margin:0}}>لوحة التحكم</h1>
          <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
            <Link className="card" href="/auth/register">إضافة منشأة</Link>
            <button className="btn" onClick={logout}>تسجيل خروج</button>
          </div>
        </div>

        {error && <p className="muted">{error}</p>}

        <div style={{marginTop:12}} className="grid">
          {restaurants.map(r => (
            <div key={r.id} className="card">
              <b>{r.name}</b>
              <div className="muted">Slug: {r.slug}</div>
              <div style={{display:"flex",gap:10,flexWrap:"wrap",marginTop:10}}>
                <Link className="card" href={`/dashboard/restaurant/${r.id}`}>إدارة المنيو</Link>
                <Link className="card" href={`/menu/${r.slug}`}>عرض المنيو</Link>
              </div>
            </div>
          ))}
        </div>

        {!restaurants.length && (
          <p className="muted" style={{marginTop:12}}>لا توجد منشآت بعد. ابدأ بالتسجيل.</p>
        )}
      </div>
    </main>
  );
}
