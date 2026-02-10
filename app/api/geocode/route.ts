import { NextResponse } from 'next/server';

const fallbackTable: Record<string, { lat: number; lng: number; timezone: string }> = {
  shanghai: { lat: 31.2304, lng: 121.4737, timezone: 'Asia/Shanghai' },
  beijing: { lat: 39.9042, lng: 116.4074, timezone: 'Asia/Shanghai' },
  london: { lat: 51.5072, lng: -0.1276, timezone: 'Europe/London' },
  'new york': { lat: 40.7128, lng: -74.006, timezone: 'America/New_York' }
};

export async function POST(req: Request) {
  const { place } = (await req.json()) as { place?: string };

  if (!place) {
    return NextResponse.json({ error: 'Place is required' }, { status: 400 });
  }

  const normalized = place.trim().toLowerCase();
  const fallback = fallbackTable[normalized] ?? { lat: 34.0522, lng: -118.2437, timezone: 'America/Los_Angeles' };

  return NextResponse.json({
    latitude: fallback.lat,
    longitude: fallback.lng,
    timezone: fallback.timezone,
    source: 'mock-geocode'
  });
}
