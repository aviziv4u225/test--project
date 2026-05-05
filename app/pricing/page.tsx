export default function PricingPage() {
  return <div className="space-y-4">
    <h1 className="text-3xl font-bold">תמחור ותוכניות (Placeholder)</h1>
    <div className="grid md:grid-cols-3 gap-4">
      <div className="card"><h2 className="font-bold">ציבורי חינם</h2><p className="muted">בדיקות מוגבלות ביום + הסבר בסיסי.</p></div>
      <div className="card"><h2 className="font-bold">Pro</h2><p className="muted">יותר בדיקות, היסטוריה אישית וייצוא דוחות.</p></div>
      <div className="card"><h2 className="font-bold">ארגוני / Enterprise</h2><p className="muted">משתמשים מרובים, דאשבורד משותף, ו-Workflow אנליסטים.</p></div>
    </div>
  </div>;
}
