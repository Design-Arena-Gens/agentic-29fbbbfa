import { NextRequest } from 'next/server';

export const dynamic = 'force-dynamic';

function format(zone: string, ts: number, hour24: boolean) {
  const date = new Date(ts);
  const fmt = new Intl.DateTimeFormat('en-US', {
    timeZone: zone,
    hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: !hour24,
    weekday: 'short', year: 'numeric', month: 'short', day: '2-digit'
  });
  const iso = new Intl.DateTimeFormat('en-CA', {
    timeZone: zone, year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false
  }).format(date);

  const offsetFmt = new Intl.DateTimeFormat('en-US', { timeZone: zone, timeZoneName: 'shortOffset' });
  const parts = offsetFmt.formatToParts(date);
  const offset = (parts.find(p => p.type === 'timeZoneName')?.value || 'UTC+00:00').replace('UTC', '').trim();

  return { zone, display: fmt.format(date), isoLike: iso, offset };
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const zones = (searchParams.get('zones') || '').split(',').map(s => s.trim()).filter(Boolean);
  const ts = Number(searchParams.get('ts')) || Date.now();
  const hour24 = (searchParams.get('h24') || searchParams.get('hour24')) ? true : false;

  const unique = Array.from(new Set(zones));
  const data = unique.map(z => format(z, ts, hour24));
  return Response.json({ now: Date.now(), zones: data });
}
