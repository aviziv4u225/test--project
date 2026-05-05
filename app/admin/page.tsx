const overview = [
  ['בדיקות היום', '128'], ['בדיקות השבוע', '693'], ['ממוצע אמינות', '5.8'], ['קטגוריה מובילה', 'בחירות ופוליטיקה'],
  ['סימן אזהרה נפוץ', 'טענה ללא מקור'], ['דורש בדיקה אנושית', '34'], ['טענות בחירות', '210'], ['טענות חוזרות', '47']
];

export default function AdminPage() {
  return <div className="space-y-4">
    <h1 className="text-3xl font-bold">לוח ניהול פנימי (MVP דמו)</h1>
    <p className="text-sm text-slate-600">בפרודקשן יופעל אימות משתמשים מלא והרשאות תפקידים.</p>
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">{overview.map(([k, v]) => <div key={k} className="card"><p>{k}</p><p className="text-xl font-bold">{v}</p></div>)}</div>
    <div className="card"><h2 className="font-bold">Workflow בדיקה אנושית</h2><p>נבדק אוטומטית | דורש בדיקת עורך | אומת כמטעה | אומת כחלקית נכון | אומת כנכון | לא ניתן לקבוע</p></div>
  </div>;
}
