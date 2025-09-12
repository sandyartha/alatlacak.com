import { NextResponse } from 'next/server';

type HLREntry = {
  prefix: number;
  prefix_2?: number;
  city: string;
  province?: string;
  country: string;
  sim_card: string;
  provider: string;
};

function normalizePhoneNumber(input: string): string {
  let cleaned = input.replace(/[^\d+]/g, "");
  if (cleaned.startsWith("+")) cleaned = cleaned.substring(1);
  if (cleaned.startsWith("62")) cleaned = "0" + cleaned.substring(2);
  else if (cleaned.startsWith("8")) cleaned = "0" + cleaned;
  return cleaned;
}

function findHlrInfo(hlrData: Record<string, HLREntry[]>, number: string) {
  const cleaned = normalizePhoneNumber(number);
  if (!/^08\d{8,11}$/.test(cleaned)) {
    return { ok: false as const, reason: 'invalid_format' };
  }
  const msisdn = cleaned.substring(1);
  let bestMatch: HLREntry | null = null;
  let bestMatchLength = -1;
  for (const entries of Object.values(hlrData)) {
    for (const entry of entries) {
      const startPrefix = String(entry.prefix);
      const endPrefix = String(entry.prefix_2 ?? entry.prefix);
      const candidate = msisdn.slice(0, startPrefix.length);
      if (candidate.length !== startPrefix.length) continue;
      if (entry.prefix_2 && startPrefix.length === endPrefix.length) {
        const candNum = Number(candidate);
        if (candNum >= entry.prefix && candNum <= (entry.prefix_2 as number)) {
          if (startPrefix.length > bestMatchLength) {
            bestMatch = entry;
            bestMatchLength = startPrefix.length;
          }
        }
      } else if (candidate === startPrefix) {
        if (startPrefix.length > bestMatchLength) {
          bestMatch = entry;
          bestMatchLength = startPrefix.length;
        }
      }
    }
  }
  if (!bestMatch) return { ok: false as const, reason: 'not_found' };
  return {
    ok: true as const,
    cleaned,
    provider: bestMatch.provider,
    location: `${bestMatch.city}, ${bestMatch.province ?? 'Unknown'}`,
    description: bestMatch.sim_card,
  };
}

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const inputNumber = String(body.number ?? '');
    if (!inputNumber) {
      return NextResponse.json({ error: 'missing_number' }, { status: 400 });
    }

    // Build HLR data inline from data/hlr/ (non-public folder)
    const axis = (await import('../../../../data/hlr/axis-1.json')).default as HLREntry[];
    const indosat = (await import('../../../../data/hlr/indosat-1.json')).default as HLREntry[];
    const smartfren = [
      ...(await import('../../../../data/hlr/smartfren-1.json')).default as HLREntry[],
      ...(await import('../../../../data/hlr/smartfren-2.json')).default as HLREntry[],
    ];
    const telkomsel = (await import('../../../../data/hlr/telkomsel-1.json')).default as HLREntry[];
    const tri = (await import('../../../../data/hlr/tri-1.json')).default as HLREntry[];
    const xl = (await import('../../../../data/hlr/xl-1.json')).default as HLREntry[];

    const hlrData: Record<string, HLREntry[]> = {
      axis,
      indosat,
      smartfren,
      telkomsel,
      tri,
      xl,
    };

    const result = findHlrInfo(hlrData, inputNumber);
    if (!result.ok) {
      const status = result.reason === 'invalid_format' ? 400 : 404;
      return NextResponse.json({ status: 'error', reason: result.reason }, { status });
    }

    return NextResponse.json({
      status: 'ok',
      number: result.cleaned,
      provider: result.provider,
      location: result.location,
      description: result.description,
    });
  } catch (error: unknown) {
    const errorMessage = error instanceof Error 
      ? error.message 
      : typeof error === 'object' && error !== null && 'message' in error 
        ? String((error as Record<string, unknown>).message)
        : String(error);
    
    console.error('HLR lookup API error:', errorMessage);
    return NextResponse.json({ error: 'internal_error' }, { status: 500 });
  }
}
