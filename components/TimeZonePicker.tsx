"use client";
import { useEffect, useMemo, useState } from 'react';
import { getAllTimeZones } from '@/lib/time';

export function TimeZonePicker({ onSelect }: { onSelect: (zone: string) => void }) {
  const [query, setQuery] = useState('');
  const [zones, setZones] = useState<string[]>([]);

  useEffect(() => {
    setZones(getAllTimeZones());
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return zones.slice(0, 20);
    return zones.filter(z => z.toLowerCase().includes(q)).slice(0, 20);
  }, [query, zones]);

  return (
    <div style={{flex:1,minWidth:320}}>
      <div className="row">
        <input className="input" placeholder="Search time zone (e.g. Europe/London)" value={query} onChange={e => setQuery(e.target.value)} />
      </div>
      {filtered.length > 0 && (
        <div className="row" style={{flexWrap:'wrap', marginTop:8}}>
          {filtered.map(z => (
            <button key={z} className="button" onClick={() => onSelect(z)}>{z}</button>
          ))}
        </div>
      )}
    </div>
  );
}
