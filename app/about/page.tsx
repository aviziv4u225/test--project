import Link from 'next/link';

export default function AboutPage() {
  return (
    <article className="space-y-6 card">
      <h1 className="text-3xl font-bold">אודות FakeBox</h1>
      <section><h2 className="font-semibold">פתיחה קצרה</h2><p>FakeBox הוא כלי אזרחי ציבורי שמסייע להעריך מידע שמופיע ברשתות חברתיות, באפליקציות מסרים, באתרי חדשות ובשיח הציבורי. בעידן של הפצה מהירה ותוכן רגשי, הכלי מזמין לעצור, לבדוק ולהצליב לפני שיתוף.</p></section>
      <section><h2 className="font-semibold">למה הכלי מיועד</h2><p>זיהוי סימני אזהרה, הבחנה בין עובדה לפרשנות, בדיקת מקור, וזיהוי הקשר חסר — לטובת שיח אחראי ומכבד.</p></section>
      <section><h2 className="font-semibold">המטרה החינוכית שלנו</h2><p>המטרה אינה רק להדביק תווית “נכון/לא נכון”, אלא לחזק חשיבה ביקורתית, צמצום שיתוף אוטומטי, והבנה איך מידע משפיע על אמון ציבורי. <strong>FakeBox אינו מחליף שיקול דעת אנושי. הוא נועד לשפר אותו.</strong></p></section>
      <section><h2 className="font-semibold">מה FakeBox לא עושה</h2><p>לא קובע אמת משפטית מוחלטת, לא תוקף אנשים או מחנות, לא מסמן משתמשים כ"שקרנים", ולא מחליף עיתונאים, חוקרים או גורמים מוסמכים.</p></section>
      <section><h2 className="font-semibold">המחויבות שלנו לניטרליות</h2><p>“FakeBox נבנה מתוך מחויבות לאוריינות מידע, לאחריות אזרחית ולחשיבה ביקורתית. הוא אינו כלי פוליטי, אינו משרת קמפיין, ואינו נועד לקדם צד, מועמד, מפלגה או עמדה אידיאולוגית. הכלי בודק טענות ולא אנשים…”.</p></section>
      <section><p>לפני שמשתפים, עוצרים רגע. בודקים את המקור. מחפשים הקשר. שואלים מה חסר. שיח ציבורי אחראי יותר מתחיל בהחלטה קטנה אחת: בודקים לפני שמשתפים.</p></section>
      <Link href="/#input-area" className="inline-block bg-slate-900 text-white px-4 py-2 rounded-lg">בדקו מידע עכשיו</Link>
    </article>
  );
}
