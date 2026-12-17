'use client';
import { useState } from 'react';

export default function Home() {
  const [mode,setMode] = useState<'ugc'|'product'>('ugc');
  const [source,setSource] = useState<'url'|'upload'>('url');
  const [url,setUrl] = useState('');
  const [file,setFile] = useState<File|null>(null);
  const [preview,setPreview] = useState('');
  const [language,setLanguage] = useState('Deutsch');
  const [format,setFormat] = useState('9:16 · TikTok / Reels');
  const [brief,setBrief] = useState('');
  const [status,setStatus] = useState('');
  const [busy,setBusy] = useState(false);
  const [error,setError] = useState('');

  function chooseFile(f?: File) {
    if (!f) return;
    setFile(f); setPreview(URL.createObjectURL(f)); setSource('upload');
  }
  async function createAd() {
    setError('');
    if (source === 'url' && !url.trim()) { setError('Bitte gib zuerst eine Shop- oder Produkt-URL ein.'); return; }
    if (source === 'upload' && !file) { setError('Bitte lade zuerst ein Produktbild hoch.'); return; }
    setBusy(true); setStatus('Anfrage wird vorbereitet …');
    try {
      const body = new FormData();
      body.append('mode', mode); body.append('language', language); body.append('format', format); body.append('brief', brief);
      if (url) body.append('url', url);
      if (file) body.append('image', file);
      const res = await fetch('/api/generate', { method:'POST', body });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Die Anfrage konnte nicht verarbeitet werden.');
      setStatus(data.message || 'Anfrage angenommen.');
    } catch(e) {
      setError(e instanceof Error ? e.message : 'Unbekannter Fehler');
      setStatus('');
    } finally { setBusy(false); }
  }

  return <main>
    <aside className="sidebar">
      <a className="brand" href="#"><span className="brandmark">V</span> VYRO<span className="muted">AI</span></a>
      <div className="navlabel">WORKSPACE</div>
      <a className="nav active" href="#studio">✦ <span>Ad Studio</span></a>
      <a className="nav" href="#how">▧ <span>Meine Projekte</span></a>
      <a className="nav" href="#plans">◇ <span>Vorlagen</span></a>
      <div className="sidebottom"><div className="avatar">V</div><div><b>Dein Workspace</b><small>Free Preview</small></div><span className="dots">•••</span></div>
    </aside>
    <section className="main">
      <header><div className="crumb">Workspace <span>/</span> <b>Ad Studio</b></div><div className="headerRight"><span className="pill">✦ AI STUDIO</span><button className="profile">V</button></div></header>
      <div className="content" id="studio">
        <div className="intro"><div><div className="eyebrow">DEIN CREATIVE WORKSPACE</div><h1>Mach aus Produkten<br/><em>Werbung, die wirkt.</em></h1><p>Erstelle UGC-Creatives und professionelle Produktanzeigen – mit KI.</p></div><div className="orb"><span>✳</span><i>CREATE<br/>WITHOUT<br/>LIMITS</i></div></div>
        <div className="workspace">
          <div className="formpanel">
            <div className="sectionhead"><div><span className="step">01</span><b>Dein Produkt</b></div><span className="subtle">Wähle eine Quelle</span></div>
            <div className="tabs"><button className={source==='url'?'selected':''} onClick={()=>setSource('url')}>↗ Website-URL</button><button className={source==='upload'?'selected':''} onClick={()=>setSource('upload')}>＋ Bild hochladen</button></div>
            {source==='url' ? <div className="field"><label>PRODUKT- ODER SHOP-URL</label><input value={url} onChange={e=>setUrl(e.target.value)} placeholder="https://deinshop.com/produkt"/><small>Wir verwenden die URL als Produktreferenz.</small></div> : <label className="dropzone"><input type="file" accept="image/*" onChange={e=>chooseFile(e.target.files?.[0])}/>{preview?<img src={preview} alt="Produktvorschau"/>:<><span className="uploadicon">↑</span><b>Bild hier ablegen oder auswählen</b><small>PNG, JPG oder WEBP · Produktfoto</small></>}</label>}
            <div className="sectionhead second"><div><span className="step">02</span><b>Dein Anzeigenstil</b></div></div>
            <div className="stylegrid"><button className={`stylecard ${mode==='ugc'?'chosen':''}`} onClick={()=>setMode('ugc')}><div className="stylevisual ugcvisual"><span>UGC</span><b>CREATOR<br/>STYLE</b></div><b>UGC mit KI-Creator</b><small>Authentisch · Social-first</small></button><button className={`stylecard ${mode==='product'?'chosen':''}`} onClick={()=>setMode('product')}><div className="stylevisual productvisual"><span>PRODUCT</span><b>STUDIO<br/>LIGHT</b></div><b>Produkt-Spot</b><small>Clean · Premium · Fokus</small></button></div>
            <div className="options"><div className="field"><label>SPRACHE</label><select value={language} onChange={e=>setLanguage(e.target.value)}><option>Deutsch</option><option>English</option><option>Français</option><option>Italiano</option><option>Español</option></select></div><div className="field"><label>VIDEOFORMAT</label><select value={format} onChange={e=>setFormat(e.target.value)}><option>9:16 · TikTok / Reels</option><option>1:1 · Feed</option><option>16:9 · YouTube</option></select></div></div>
            <div className="field brief"><label>WAS SOLL DIE WERBUNG BETONEN? <span>OPTIONAL</span></label><textarea value={brief} onChange={e=>setBrief(e.target.value)} placeholder="z. B. Vorteile, Zielgruppe, Tonalität oder Call-to-Action …" rows={3}/></div>
            {error&&<div className="error">{error}</div>}
            <button className="create" onClick={createAd} disabled={busy}>{busy?'Wird vorbereitet …':'✦  Werbevideo erstellen  →'}</button>
            <p className="fineprint">Du bestätigst, dass du die Rechte an den bereitgestellten Produktinhalten besitzt.</p>
          </div>
          <div className="previewpanel"><div className="previewtop"><b>CREATIVE PREVIEW</b><span className="live"><i/> LIVE WORKSPACE</span></div><div className="phone"><div className="phoneinner"><div className="phonebrand">VYRO <span>AI</span></div><div className="phoneart"><div className="glow"/><div className="productshape">✦</div><div className="phonecopy">YOUR PRODUCT.<br/><i>YOUR MOMENT.</i></div></div><div className="phonecaption">SCROLL-STOPPING<br/>CREATIVE STARTS HERE.</div><div className="phonebar"><span/><span/><span/></div></div></div><div className="previewnote">{status ? <><b>STATUS</b><p>{status}</p></> : <><b>DEINE VISION, DEIN VIDEO.</b><p>Deine Vorschau erscheint hier, sobald eine echte Video-Engine verbunden ist.</p></>}</div><div className="previewstats"><div><b>01</b><small>Produkt</small></div><div><b>02</b><small>Creative</small></div><div><b>03</b><small>Export</small></div></div></div>
        </div>
        <section className="how" id="how"><div className="eyebrow">DER WORKFLOW</div><h2>Von der Idee zum Ad.</h2><div className="steps"><div><span>01</span><b>Produkt teilen</b><p>Shop-Link einfügen oder Produktbild hochladen.</p></div><div><span>02</span><b>Creative wählen</b><p>UGC-Creator oder hochwertiger Produkt-Spot.</p></div><div><span>03</span><b>Video generieren</b><p>KI-Video, Voiceover und Untertitel zusammenführen.</p></div></div></section>
        <footer>© 2026 VYRO AI <span>BUILT FOR THE NEXT GENERATION OF ADS.</span></footer>
      </div>
    </section>
  </main>;
}
