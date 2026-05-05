import { AnalysisResult } from '../types/analysis';
import type { SearchSourceResult } from './sourceSearchService';

export function analyzeText(text: string, category: string, externalSources: SearchSourceResult[] = []): AnalysisResult {
  const hasNumber = /\d+/.test(text);
  const supporting = externalSources.map((s) => s.link);

  return {
    claim_summary: 'הטענה המרכזית עוסקת בקביעה עובדתית שמוצגת ללא ביסוס מלא.',
    main_claims: [text.slice(0, 140)],
    claim_decomposition: [
      {
        claim: text.slice(0, 140),
        claim_type: hasNumber ? 'numerical_claim' : 'verifiable_fact',
        claim_type_he: hasNumber ? 'טענה מספרית' : 'עובדה ניתנת לבדיקה',
        verification_status: supporting.length > 0 ? 'partially_supported' : 'missing_source',
        confidence_level: supporting.length > 0 ? 'medium' : 'low',
        confidence_level_he: supporting.length > 0 ? 'בינונית' : 'נמוכה',
        required_evidence_level: supporting.some((s) => s.includes('gov.il')) ? 'official_source' : 'primary_source',
        risk_level: 'medium',
        risk_level_he: 'בינוני',
        what_we_found: supporting.length > 0
          ? 'נמצאו מקורות חיצוניים רלוונטיים, אך עדיין נדרשת הצלבה ידנית עם מקור ראשוני.'
          : 'נמצאו ניסוחים נחרצים ללא מקור ראשוני זמין.',
        what_is_missing: 'מקור ראשוני, תאריך מדויק, ומקור בלתי תלוי נוסף.'
      }
    ],
    content_type: 'text',
    category,
    traffic_light: supporting.length > 0 ? 'yellow' : 'orange',
    reliability_score: supporting.length > 0 ? 6 : 5,
    confidence_level: supporting.length > 0 ? 'medium' : 'low',
    short_summary: supporting.length > 0
      ? 'נמצאו מקורות תומכים ראשוניים/חדשותיים, אך נדרשת בדיקה נוספת לפני שיתוף.'
      : 'הטקסט כולל סימני אזהרה ולכן דורש בדיקה נוספת לפני שיתוף.',
    recommendation: 'עדיף לא לשתף לפני בדיקה נוספת',
    manipulation_indicators: [{ type: 'טענה ללא מקור מלא', severity: 'medium', explanation: 'גם כאשר יש קישורים תומכים, נדרש מקור ראשוני והקשר מלא.' }],
    rhetoric_indicators: [{ type: 'שפה רגשית', explanation: 'שפה טעונה אינה הוכחה לשגיאה, אך דורשת הפרדה בין עובדות לפרשנות.' }],
    numerical_claims: hasNumber ? [{ number: 'זוהה מספר', context: 'מופיע בגוף הטקסט', source_needed: 'נתונים רשמיים', notes: 'נדרשת מסגרת זמן והגדרה למה נספר.' }] : [],
    source_assessment: {
      source_type: supporting.length > 0 ? 'מקורות חיצוניים נבחרים' : 'מקור לא ברור',
      source_reliability: supporting.length > 0 ? 6 : 4,
      possible_interest_or_bias: 'ייתכנו הטיות בין מקורות שונים',
      notes: supporting.length > 0 ? 'המערכת אספה מקורות מאתרים אמינים מוגדרים.' : 'מקור הדגמה בלבד (MVP).'
    },
    verification: {
      supporting_sources: supporting.length > 0 ? supporting : ['[DEMO] מקור הדגמה'],
      contradicting_sources: [],
      missing_evidence: ['מקור ראשוני בלתי תלוי']
    },
    external_sources: externalSources.map((s) => ({
      title: s.title,
      link: s.link,
      snippet: s.snippet,
      source_type: s.sourceType
    })),
    detailed_analysis: 'חלק מהטענות מגובות במקורות, אך חלקים אחרים דורשים מקור נוסף או מהווים פרשנות.',
    critical_thinking_questions: ['מי פרסם את המידע?', 'האם יש מקור ראשוני?', 'האם יש מקור נוסף בלתי תלוי?', 'האם מדובר בעובדה או בפרשנות?', 'האם חסר הקשר?', 'האם המספרים מוצגים עם מקור ברור?', 'האם כדאי להמתין לפני שיתוף?'],
    respectful_response: 'תודה על השיתוף. נראה שיש כאן נקודות שדורשות בדיקה נוספת. אפשר לצרף מקור ראשוני או פרסום רשמי?',
    shareable_post: 'בדיקה ראשונית מצביעה על צורך בהקשר ומקור נוסף. כדאי להפריד בין עובדות לפרשנות ולבדוק מקור ראשוני לפני שיתוף. כך נשמור על שיח ציבורי אחראי יותר.',
    legal_safe_language_check: true,
    neutrality_check: true
  };
}
