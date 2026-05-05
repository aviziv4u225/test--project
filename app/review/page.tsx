import Link from 'next/link';

const sampleTexts = [
  'כולם יודעים שהיו 3000 זיופים בקלפיות אתמול, גורם בכיר אמר לי.',
  'לפי הודעה רשמית של משרד הבריאות מהבוקר, שיעור ההתחסנות עלה ב-4% בחודש האחרון.',
  'הסרטון הזה מוכיח שמפלגה מסוימת תיאמה קמפיין חשאי בכל הארץ.'
];

const checks = [
  'עברית RTL בכל המסכים המרכזיים',
  'זרימת בדיקה מלאה: טקסט + URL אופציונלי + קטגוריה',
  'כרטיס תוצאה קצרה: רמזור, ציון, ודאות, המלצה',
  'פירוק לטענות משנה בטבלה',
  'שאלות חשיבה ביקורתית + תגובה מכבדת + פוסט לשיתוף',
  'דפי אמון: אודות, פרטיות/משפטי, אדמין placeholder',
  'חיפוש מקורות אמינים בזמן אמת כאשר מוגדר SERPER_API_KEY'
];

export default function ReviewPage() {
  return (
    <div className="space-y-6">
      <section className="card space-y-3">
        <h1 className="text-2xl font-bold">תצוגה סופית לבדיקה (Final Review)</h1>
        <p>
          זהו מסך בדיקה מרוכז כדי שתוכל לעבור מהר על כל מרכיבי ה-MVP, להריץ תרחישי דמו,
          ולוודא שהמוצר מוכן להצגה ראשונית.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/#input-area" className="border rounded-lg px-4 py-2 hover:bg-slate-50">לעבור לבדיקה עכשיו</Link>
          <Link href="/admin" className="border rounded-lg px-4 py-2 hover:bg-slate-50">לוח ניהול (Demo)</Link>
          <Link href="/about" className="border rounded-lg px-4 py-2 hover:bg-slate-50">עמוד אודות</Link>
          <Link href="/privacy" className="border rounded-lg px-4 py-2 hover:bg-slate-50">פרטיות ומשפטי</Link>
        </div>
      </section>

      <section className="card space-y-2">
        <h2 className="font-bold text-lg">Checklist לבדיקת מוצר</h2>
        <ul className="list-disc pr-5 space-y-1">
          {checks.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="card space-y-2">
        <h2 className="font-bold text-lg">תרחישי דמו מומלצים</h2>
        <ol className="list-decimal pr-5 space-y-2">
          {sampleTexts.map((text, i) => (
            <li key={text}>
              <p className="font-semibold">תרחיש {i + 1}</p>
              <p className="muted">{text}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
