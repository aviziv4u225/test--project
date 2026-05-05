import './globals.css';
import Link from 'next/link';

const nav = [
  ['בית', '/'], ['אודות', '/about'], ['פרטיות ומשפטי', '/privacy'], ['תמחור', '/pricing'],
  ['צור קשר', '/contact'], ['דוח שבועי', '/weekly-report'], ['White-label', '/white-label'], ['ניהול', '/admin'], ['בדיקה סופית', '/review']
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="he" dir="rtl">
      <body>
        <header className="border-b bg-white sticky top-0 z-10">
          <nav className="max-w-6xl mx-auto p-4 flex gap-4 flex-wrap text-sm">
            {nav.map(([label, href]) => <Link key={href} href={href} className="hover:underline">{label}</Link>)}
          </nav>
        </header>
        <main className="max-w-6xl mx-auto p-4">{children}</main>
        <footer className="max-w-6xl mx-auto p-4 text-sm muted">“FakeBox הוא כלי אזרחי, חינוכי וניטרלי. הוא בודק טענות לפי מתודולוגיה אחידה, ואינו מזוהה עם מפלגה, מועמד או מחנה פוליטי.”</footer>
      </body>
    </html>
  );
}
