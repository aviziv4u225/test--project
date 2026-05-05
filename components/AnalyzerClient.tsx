'use client';

import { useState } from 'react';
import type { AnalysisResult } from '@/lib/types/analysis';

const categories = ['בחירות ופוליטיקה', 'מלחמה וביטחון', 'בריאות', 'כלכלה', 'חברה', 'חדשות כלליות', 'אחר'];

export default function AnalyzerClient() {
  const [text, setText] = useState('');
  const [url, setUrl] = useState('');
  const [category, setCategory] = useState(categories[0]);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setError(null);
    setResult(null);
    setLoading(true);
    const res = await fetch('/api/analyze', {
      method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ text, url, category })
    });
    const data = await res.json();
    if (!res.ok) {
      setLoading(false);
      return setError(data.error ?? 'אירעה שגיאה');
    }
    setResult(data.analysis);
    setLoading(false);
  };

  return <div className="space-y-4">
    <textarea className="w-full h-48 p-3 border rounded-xl" placeholder="הדביקו כאן פוסט, הודעת וואטסאפ, הצהרה פומבית או טענה ויראלית..." value={text} onChange={(e) => setText(e.target.value)} />
    <input className="w-full p-3 border rounded-xl" placeholder="URL אופציונלי לתיעוד עתידי" value={url} onChange={(e) => setUrl(e.target.value)} />
    <select className="p-3 border rounded-xl" value={category} onChange={(e) => setCategory(e.target.value)}>{categories.map((c) => <option key={c}>{c}</option>)}</select>
    <button onClick={submit} disabled={loading} className="bg-slate-900 text-white rounded-xl px-6 py-3 disabled:opacity-60">{loading ? 'בודק מקורות...' : 'בדוק אמינות'}</button>
    {error && <p className="text-red-700">{error}</p>}

    {result && <div className="card space-y-3">
      <h3 className="font-bold text-lg">תוצאה קצרה</h3>
      <p>סטטוס: {result.traffic_light} | ציון אמינות: {result.reliability_score}/10 | רמת ודאות: {result.confidence_level}</p>
      <p><b>מה הטענה המרכזית?</b> {result.claim_summary}</p>
      <p><b>מה מצאנו?</b> {result.short_summary}</p>
      <p><b>האם כדאי לשתף?</b> {result.recommendation}</p>
      <p><b>סימני אזהרה עיקריים:</b> {result.manipulation_indicators.map((i) => i.type).join(' | ')}</p>

      <div className="flex gap-2 flex-wrap text-sm">
        <button className="border rounded px-3 py-1">העמק בדוח</button>
        <button className="border rounded px-3 py-1">נסח תגובה מכבדת</button>
        <button className="border rounded px-3 py-1">נסח פוסט לשיתוף</button>
        <button className="border rounded px-3 py-1">מה לבדוק בעצמי בפעם הבאה</button>
        <button className="border rounded px-3 py-1">דווח על טעות</button>
        <button className="border rounded px-3 py-1">בקש בדיקה אנושית</button>
      </div>


      {result.external_sources && result.external_sources.length > 0 && (
        <div className="mt-3">
          <h4 className="font-semibold">מקורות חיצוניים שנמצאו לבדיקה</h4>
          <ul className="list-disc pr-5 space-y-1">
            {result.external_sources.map((source) => (
              <li key={source.link}>
                <a className="text-blue-700 underline" href={source.link} target="_blank" rel="noreferrer">{source.title}</a>
                <span className="text-slate-600 text-sm"> — {source.snippet}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <details>
        <summary className="cursor-pointer font-semibold">דוח מפורט</summary>
        <div className="space-y-2 mt-2 text-sm">
          <h4 className="font-semibold">פירוק הטקסט לטענות משנה</h4>
          <table className="w-full"><thead><tr><th>הטענה</th><th>סוג הטענה</th><th>מה מצאנו</th><th>רמת ודאות</th><th>מה חסר כדי לאמת</th><th>רמת סיכון</th></tr></thead>
            <tbody>{result.claim_decomposition.map((c, i) => <tr key={i}><td>{c.claim}</td><td>{c.claim_type_he}</td><td>{c.what_we_found}</td><td>{c.confidence_level_he}</td><td>{c.what_is_missing}</td><td>{c.risk_level_he}</td></tr>)}</tbody></table>
          <p><b>תגובה מכבדת:</b> {result.respectful_response}</p>
          <p><b>פוסט לשיתוף:</b> {result.shareable_post}</p>
          <ul className="list-disc pr-5">{result.critical_thinking_questions.slice(0, 7).map((q) => <li key={q}>{q}</li>)}</ul>
        </div>
      </details>
    </div>}
  </div>;
}
