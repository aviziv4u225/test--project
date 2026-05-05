export interface SearchSourceResult {
  title: string;
  link: string;
  snippet: string;
  sourceType: 'official' | 'news' | 'fact_check' | 'research' | 'other';
}

const TRUSTED_DOMAINS = [
  'gov.il',
  'knesset.gov.il',
  'cbs.gov.il',
  'health.gov.il',
  'boi.org.il',
  'idf.il',
  'police.gov.il',
  'court.gov.il',
  'reuters.com',
  'apnews.com',
  'bbc.com',
  'timesofisrael.com',
  'ynet.co.il',
  'haaretz.co.il',
  'globes.co.il',
  'calcalist.co.il',
  'fullfact.org',
  'factcheck.org',
  'snopes.com'
];

function classifySourceType(url: string): SearchSourceResult['sourceType'] {
  if (url.includes('gov.il') || url.includes('knesset.gov.il') || url.includes('court.gov.il')) return 'official';
  if (url.includes('factcheck') || url.includes('snopes') || url.includes('fullfact')) return 'fact_check';
  if (url.includes('reuters') || url.includes('apnews') || url.includes('bbc') || url.includes('ynet') || url.includes('haaretz') || url.includes('globes') || url.includes('calcalist') || url.includes('timesofisrael')) return 'news';
  return 'other';
}

function buildQuery(text: string, category: string): string {
  const compact = text.replace(/\s+/g, ' ').trim().slice(0, 200);
  return `${compact} ${category} ישראל מקור רשמי בדיקת עובדות`;
}

export async function searchReliableSources(text: string, category: string): Promise<SearchSourceResult[]> {
  const apiKey = process.env.SERPER_API_KEY;
  if (!apiKey) return [];

  const query = buildQuery(text, category);
  const payload = {
    q: query,
    gl: 'il',
    hl: 'he',
    num: 8,
    safe: 'active'
  };

  try {
    const response = await fetch('https://google.serper.dev/search', {
      method: 'POST',
      headers: {
        'X-API-KEY': apiKey,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload),
      cache: 'no-store'
    });

    if (!response.ok) return [];
    const data = await response.json() as { organic?: { title?: string; link?: string; snippet?: string }[] };
    const organic = data.organic ?? [];

    return organic
      .filter((item) => Boolean(item.link) && TRUSTED_DOMAINS.some((domain) => item.link!.includes(domain)))
      .slice(0, 5)
      .map((item) => ({
        title: item.title ?? 'ללא כותרת',
        link: item.link ?? '',
        snippet: item.snippet ?? '',
        sourceType: classifySourceType(item.link ?? '')
      }));
  } catch {
    return [];
  }
}
