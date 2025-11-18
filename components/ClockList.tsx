"use client";
import { useEffect, useMemo, useState } from 'react';
import { formatForZone, getOffsetLabel } from '@/lib/time';

export function ClockList({ zones, hourFormat24, onRemove, onMoveUp, onMoveDown }: {
  zones: string[];
  hourFormat24: boolean;
  onRemove: (zone: string) => void;
  onMoveUp: (zone: string) => void;
  onMoveDown: (zone: string) => void;
}) {
  const [now, setNow] = useState<number>(Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const clocks = useMemo(() => zones.map(z => ({
    zone: z,
    time: formatForZone(now, z, hourFormat24),
    offset: getOffsetLabel(now, z)
  })), [zones, now, hourFormat24]);

  if (zones.length === 0) return <div className="small">No time zones yet. Use the picker to add one.</div>;

  return (
    <div className="grid">
      {clocks.map(({ zone, time, offset }) => (
        <div className="card clock" key={zone}>
          <div className="clockHead">
            <div>
              <div className="clockTitle">{zone}</div>
              <div className="small">UTC {offset}</div>
            </div>
            <div className="row" style={{gap:8}}>
              <button className="button" onClick={() => onMoveUp(zone)} title="Move up">?</button>
              <button className="button" onClick={() => onMoveDown(zone)} title="Move down">?</button>
              <button className="button danger" onClick={() => onRemove(zone)} title="Remove">Remove</button>
            </div>
          </div>
          <div className="time">{time}</div>
        </div>
      ))}
    </div>
  );
}
