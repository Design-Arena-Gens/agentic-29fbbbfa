"use client";
import { useMemo } from 'react';

export function ShareControls({ zones, hourFormat24, links }: {
  zones: string[];
  hourFormat24: boolean;
  links: { api: string; embed: string; share: string };
}) {
  const shareUrl = useMemo(() => {
    if (typeof window === 'undefined') return links.share;
    return `${window.location.origin}${window.location.pathname}${links.share}`;
  }, [links.share]);

  const embedCode = `<iframe src="${typeof window !== 'undefined' ? window.location.origin : ''}${links.embed}" style="width:100%;min-width:320px;border:0;" height="200" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`;

  const copy = async (text: string) => {
    try { await navigator.clipboard.writeText(text); alert('Copied to clipboard'); } catch {}
  };

  const markdownList = zones.map(z => `- ${z}`).join('\n');

  return (
    <div className="row" style={{alignItems:'flex-start'}}>
      <div className="card" style={{flex:1}}>
        <div className="small">Shareable link</div>
        <div className="row">
          <code className="kbd" style={{whiteSpace:'nowrap',overflow:'auto'}}>{shareUrl}</code>
          <button className="button" onClick={() => copy(shareUrl)}>Copy</button>
        </div>
      </div>
      <div className="card" style={{flex:1}}>
        <div className="small">Embed widget</div>
        <div className="row">
          <code className="kbd" style={{whiteSpace:'nowrap',overflow:'auto'}}>{embedCode}</code>
          <button className="button" onClick={() => copy(embedCode)}>Copy</button>
        </div>
      </div>
      <div className="card" style={{flex:1}}>
        <div className="small">JSON API</div>
        <div className="row">
          <code className="kbd" style={{whiteSpace:'nowrap',overflow:'auto'}}>{links.api}</code>
          <button className="button" onClick={() => copy(links.api)}>Copy</button>
        </div>
      </div>
      <div className="card" style={{flex:1}}>
        <div className="small">Copy zones (Markdown)</div>
        <div className="row">
          <pre className="kbd" style={{whiteSpace:'pre-wrap',margin:0}}>{markdownList || 'No zones yet'}</pre>
          <button className="button" onClick={() => copy(markdownList)}>Copy</button>
        </div>
      </div>
    </div>
  );
}
