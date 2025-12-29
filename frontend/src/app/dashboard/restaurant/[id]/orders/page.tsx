"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";
import { getToken } from "@/lib/auth";

type Order = { id:string; total:number; status:string; createdAt:string; items:{name:string;qty:number;price:number}[] };

export default function Orders({ params }: { params: { id: string } }) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [err, setErr] = useState("");

  async function load() {
    setErr("");
    const token = getToken();
    if (!token) return;
    const res = await api<{ok:boolean; orders:Order[]}>(`/orders/${params.id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    setOrders(res.orders);
  }

  useEffect(() => { load(); }, []);

  return (
    <main className="section">
      <div className="wrap">
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:10,flexWrap:"wrap"}}>
          <h1 style={{margin:0}}>الطلبات</h1>
          <Link className="card" href={`/dashboard/restaurant/${params.id}`}>رجوع</Link>
        </div>

        {err && <p className="muted">{err}</p>}

        <div style={{marginTop:12,display:"grid",gap:10}}>
          {orders.map(o => (
            <div key={o.id} className="card">
              <b>#{o.id.slice(0,8)}</b>
              <div className="muted small">الإجمالي: {o.total} SAR • الحالة: {o.status}</div>
              <ul className="muted small">
                {o.items.map((it, idx) => <li key={idx}>{it.qty}× {it.name} — {it.price} SAR</li>)}
              </ul>
            </div>
          ))}
          {!orders.length && <p className="muted">لا توجد طلبات بعد.</p>}
        </div>
      </div>
    </main>
  );
}
