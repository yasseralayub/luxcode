import Link from "next/link";

export default function Home() {
  return (
    <main>
      <section className="section">
        <div className="wrap">
          <h1 style={{margin:"0 0 10px"}}>Luxcode</h1>
          <p className="muted" style={{margin:"0 0 18px"}}>
            منيو إلكتروني + QR + طلبات + حجوزات + لوحة تحكم
          </p>
          <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
            <Link className="btn" href="/auth/register">ابدأ الآن</Link>
            <Link className="card" href="/menu/luxcafe">شاهد مثال المنيو</Link>
            <Link className="card" href="/dashboard">لوحة التحكم</Link>
          </div>
        </div>
      </section>

      <section className="section" id="features">
        <div className="wrap">
          <h2 style={{margin:"0 0 10px"}}>المميزات</h2>
          <div className="grid">
            <div className="card"><b>منيو سريع</b><div className="muted">واجهة مناسبة للجوال</div></div>
            <div className="card"><b>QR جاهز</b><div className="muted">رابط + QR للطباعة</div></div>
            <div className="card"><b>طلبات وحجوزات</b><div className="muted">إشعارات واتساب + إيميل</div></div>
          </div>
        </div>
      </section>

      <section className="section" id="pricing">
        <div className="wrap">
          <h2 style={{margin:"0 0 10px"}}>الباقات</h2>
          <div className="grid">
            <div className="card">
              <b>QR Menu</b>
              <div className="muted">منيو + QR + تخصيص</div>
            </div>
            <div className="card">
              <b>Orders</b>
              <div className="muted">طلبات + سلة</div>
            </div>
            <div className="card">
              <b>Bookings</b>
              <div className="muted">حجوزات + تنبيهات</div>
            </div>
          </div>
          <p className="small muted" style={{marginTop:12}}>
            واتساب للتواصل: 0506572881 — إيميل: shoppingksa507@gmail.com
          </p>
        </div>
      </section>
    </main>
  );
}
