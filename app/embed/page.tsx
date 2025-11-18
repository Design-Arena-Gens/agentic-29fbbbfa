"use client";
import { useEffect, useState } from 'react';
import { ClockList } from '@/components/ClockList';
import { parseZonesFromQuery } from '@/lib/time';

export default function EmbedPage() {
  const [zones, setZones] = useState<string[]>([]);
  const [hourFormat24, setHourFormat24] = useState<boolean>(true);

  useEffect(() => {
    const search = typeof window !== 'undefined' ? window.location.search : '';
    const params = new URLSearchParams(search);
    setZones(parseZonesFromQuery(search));
    setHourFormat24(params.get('h24') === '1');
  }, []);

  return (
    <div className="card" style={{margin:0}}>
      <ClockList zones={zones} hourFormat24={hourFormat24} onRemove={() => {}} onMoveUp={() => {}} onMoveDown={() => {}} />
      <div className="small" style={{marginTop:8}}>Embed preview. Manage zones on the main app.</div>
    </div>
  );
}
