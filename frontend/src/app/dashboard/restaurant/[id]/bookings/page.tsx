"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";
import { getToken } from "@/lib/auth";

type Booking = { id:string; name:string; phone:string; dateTime:string; people:number; status:string };

export default function Bookings({ params }: { params: { id: string } }) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [err, setErr] = useState("");

  async function load() {
    setErr("");
    const token = getToken();
    if (!token) return;
    const res = await api<{ok:boolean; bookings:Booking[]}>(`/bookings/${params.id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    setBookings(res.bookings);
  }

  useEffect(() => { load(); }, []);

  return (
    <main className="section">
      <div className="wrap">
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:10,flexWrap:"wrap"}}>
          <h1 style={{margin:0}}>الحجوزات</h1>
          <Link className="card" href={`/dashboard/restaurant/${params.id}`}>رجوع</Link>
        </div>

        {err && <p className="muted">{err}</p>}

        <div style={{marginTop:12,display:"grid",gap:10}}>
          {bookings.map(b => (
            <div key={b.id} className="card">
              <b>#{b.id.slice(0,8)}</b>
              <div className="muted small">الاسم: {b.name} • الجوال: {b.phone}</div>
              <div className="muted small">الوقت: {new Date(b.dateTime).toLocaleString()} • العدد: {b.people} • الحالة: {b.status}</div>
            </div>
          ))}
          {!bookings.length && <p className="muted">لا توجد حجوزات بعد.</p>}
        </div>
      </div>
    </main>
  );
}
