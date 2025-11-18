"use client";
import { useEffect, useMemo, useState } from 'react';
import { ClockList } from '@/components/ClockList';
import { TimeZonePicker } from '@/components/TimeZonePicker';
import { ShareControls } from '@/components/ShareControls';
import { parseZonesFromQuery, serializeZonesToQuery, getLocalTimeZone } from '@/lib/time';

export default function Page() {
  const [zones, setZones] = useState<string[]>([]);
  const [hourFormat24, setHourFormat24] = useState<boolean>(true);

  // Initialize from URL or localStorage
  useEffect(() => {
    const urlZones = parseZonesFromQuery(typeof window !== 'undefined' ? window.location.search : '');
    const stored = typeof window !== 'undefined' ? window.localStorage.getItem('zones') : null;
    const storedFormat = typeof window !== 'undefined' ? window.localStorage.getItem('hourFormat24') : null;

    if (urlZones.length > 0) {
      setZones(urlZones);
    } else if (stored) {
      try { setZones(JSON.parse(stored)); } catch {}
    } else {
      setZones([getLocalTimeZone()]);
    }
    if (storedFormat) setHourFormat24(storedFormat === 'true');
  }, []);

  // Persist to localStorage and URL
  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem('zones', JSON.stringify(zones));
    const qs = serializeZonesToQuery(zones, hourFormat24);
    const url = `${window.location.pathname}${qs}`;
    window.history.replaceState({}, '', url);
  }, [zones, hourFormat24]);

  const onAdd = (z: string) => setZones(prev => (prev.includes(z) ? prev : [...prev, z]));
  const onRemove = (z: string) => setZones(prev => prev.filter(x => x !== z));
  const moveUp = (z: string) => setZones(prev => {
    const i = prev.indexOf(z); if (i <= 0) return prev; const arr = [...prev]; [arr[i-1], arr[i]] = [arr[i], arr[i-1]]; return arr;
  });
  const moveDown = (z: string) => setZones(prev => {
    const i = prev.indexOf(z); if (i === -1 || i === prev.length-1) return prev; const arr = [...prev]; [arr[i+1], arr[i]] = [arr[i], arr[i+1]]; return arr;
  });

  const integrationLinks = useMemo(() => {
    const qs = serializeZonesToQuery(zones, hourFormat24);
    return {
      api: `/api/time${qs}`,
      embed: `/embed${qs}`,
      share: `${qs}`
    };
  }, [zones, hourFormat24]);

  return (
    <div className="card" style={{marginTop: 12}}>
      <div className="row" style={{justifyContent:'space-between'}}>
        <TimeZonePicker onSelect={onAdd} />
        <div className="tabs">
          <button className={`tab ${hourFormat24 ? 'active' : ''}`} onClick={() => setHourFormat24(true)}>24h</button>
          <button className={`tab ${!hourFormat24 ? 'active' : ''}`} onClick={() => setHourFormat24(false)}>12h</button>
        </div>
      </div>
      <hr />
      <ClockList zones={zones} hourFormat24={hourFormat24} onRemove={onRemove} onMoveUp={moveUp} onMoveDown={moveDown} />
      <hr />
      <ShareControls zones={zones} hourFormat24={hourFormat24} links={integrationLinks} />
    </div>
  );
}
