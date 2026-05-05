import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { analyzeText } from '@/lib/services/mockAiAnalysisService';
import { redactSensitiveData } from '@/lib/services/privacyRedactionService';
import { searchReliableSources } from '@/lib/services/sourceSearchService';

const schema = z.object({
  text: z.string().min(20).max(10000),
  category: z.string(),
  url: z.string().url().optional().or(z.literal(''))
});

export async function POST(req: NextRequest) {
  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: 'קלט לא תקין' }, { status: 400 });

  const redacted = redactSensitiveData(parsed.data.text);
  const sources = await searchReliableSources(redacted, parsed.data.category);
  const analysis = analyzeText(redacted, parsed.data.category, sources);

  return NextResponse.json({
    analysis,
    meta: {
      isMock: true,
      originalStored: false,
      redactedText: redacted,
      sourceSearchEnabled: Boolean(process.env.SERPER_API_KEY),
      sourceSearchResults: sources.length
    }
  });
}
