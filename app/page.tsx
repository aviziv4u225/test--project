import Link from 'next/link';
import AnalyzerClient from '@/components/AnalyzerClient';

export default function HomePage() {
  return (
    <div className="space-y-6">
      <section className="card space-y-3">
        <h1 className="text-3xl font-bold">FakeBox / פייקבוקס</h1>
        <p className="text-xl">בודקים לפני שמשתפים.</p>
        <p>כלי אזרחי לזיהוי סימני אזהרה, הצלבת מקורות וחשיבה ביקורתית ברשת.</p>
        <p>“FakeBox הוא כלי אזרחי, חינוכי וניטרלי, שנועד לעזור לכל אדם לבדוק מידע לפני שהוא משתף אותו. הכלי אינו מזוהה עם מפלגה, מועמד, מחנה פוליטי או גוף קמפייני, ואינו פועל כדי לקדם עמדה פוליטית כלשהי. מטרתו היא פשוטה: לעזור לציבור לשאול שאלות טובות יותר, לבדוק מקורות, לזהות סימני אזהרה, ולהשתתף בשיח ציבורי אחראי ומבוסס יותר.”</p>

        <div className="flex gap-3 flex-wrap">
          <Link href="/review" className="border rounded-lg px-4 py-2 hover:bg-slate-50">לתצוגה סופית לבדיקה</Link>
        </div>
        <div className="rounded-lg border bg-slate-100 p-4">
          <h2 className="font-bold">לא פוליטי. לא קמפייני. לא שיפוטי.</h2>
          <p>FakeBox לא נועד לקבוע למשתמשים מה לחשוב, אלא לעזור להם לבדוק טוב יותר לפני שהם משתפים. הכלי מתמקד בטענות, במקורות, בהקשר וברמת הוודאות - לא בזהות האדם שפרסם את המידע.</p>
        </div>
      </section>
      <section id="input-area" className="card"><AnalyzerClient /></section>
    </div>
  );
}
