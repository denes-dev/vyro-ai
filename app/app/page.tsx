
'use client';

import { useState } from 'react';

type Mode = 'ugc' | 'product';
type Source = 'url' | 'upload';

export default function Home() {
  const [mode, setMode] = useState<Mode>('ugc');
  const [source, setSource] = useState<Source>('url');
  const [url, setUrl] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState('');
  const [language, setLanguage] = useState('Deutsch');
  const [format, setFormat] = useState('9:16');
  const [brief, setBrief] = useState('');
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState('');

  function chooseFile(f?: File) {
    if (!f) return;

    if (!f.type.startsWith('image/')) {
      setError('Bitte lade eine Bilddatei hoch.');
      return;
    }

    setFile(f);
    setPreview(URL.createObjectURL(f));
    setError('');
  }

  async function createAd() {
    setError('');
    setResult('');

    if (source === 'url' && !url.trim()) {
      setError('Bitte gib zuerst eine Shop- oder Produkt-URL ein.');
      return;
    }

    if (source === 'upload' && !file) {
      setError('Bitte lade zuerst ein Produktbild hoch.');
      return;
    }

    setBusy(true);
    setStatus('Deine Anfrage wird verarbeitet ...');

    try {
      const body = new FormData();

      body.append('mode', mode);
      body.append('source', source);
      body.append('language', language);
      body.append('format', format);
      body.append('brief', brief);

      if (url) body.append('url', url);
      if (file) body.append('image', file);

      const res = await fetch('/api/generate', {
        method: 'POST',
        body
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data.error || 'Die Anfrage konnte nicht verarbeitet werden.'
        );
      }

      setStatus(data.message || 'Anfrage erfolgreich verarbeitet.');

      if (data.videoUrl) {
        setResult(data.videoUrl);
      } else if (data.result) {
        setResult(data.result);
      }
    } catch (e) {
      setError(
        e instanceof Error ? e.message : 'Unbekannter Fehler'
      );
      setStatus('');
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="app">
      <aside className="sidebar">
        <a className="brand" href="#">
          <span className="brandmark">V</span>
          VYRO<span className="brandlight"> AI</span>
        </a>

        <div className="navlabel">WORKSPACE</div>

        <a className="nav active" href="#studio">
          ✦ <span>Ad Studio</span>
        </a>

        <a className="nav" href="#projects">
          ▧ <span>Meine Projekte</span>
        </a>

        <a className="nav" href="#plans">
          ◇ <span>Vorlagen</span>
        </a>

        <div className="sidebottom">
          <div className="avatar">V</div>
          <div>
            <b>Dein Workspace</b>
            <small>Creator Account</small>
          </div>
        </div>
      </aside>

      <section className="main">
        <header>
          <div className="crumb">
            Workspace <span>/</span> <b>Ad Studio</b>
          </div>
          <div className="headerbadge">✦ AI WORKSPACE</div>
        </header>

        <div className="content" id="studio">
          <div className="intro">
            <div>
              <div className="eyebrow">DEIN CREATIVE WORKSPACE</div>
              <h1>
                VYRO <span>Ad Studio.</span>
              </h1>
              <p>
                Erstelle UGC-Creatives und hochwertige Produkt-Spots.
                <br />
                <em>Werbung, die wirkt.</em>
              </p>
            </div>

            <div className="dots">● ● ●</div>
          </div>

          <div className="workspace">
            <div className="formpanel">
              <div className="sectionhead">
                <div>
                  <span className="eyebrow">AI STUDIO</span>
                  <h2>Dein nächstes Creative</h2>
                </div>
                <span className="live">● LIVE WORKSPACE</span>
              </div>

              <div className="tabs">
                <button
                  className={source === 'url' ? 'selected' : ''}
                  onClick={() => setSource('url')}
                >
                  ↗ Website-URL
                </button>

                <button
                  className={source === 'upload' ? 'selected' : ''}
                  onClick={() => setSource('upload')}
                >
                  ▧ Bild-Upload
                </button>
              </div>

              {source === 'url' ? (
                <div className="field">
                  <label>PRODUKT- ODER SHOP-URL</label>
                  <input
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="https://deinshop.com/produkt"
                  />
                  <small>
                    Füge den Link zu deinem Produkt oder Shop ein.
                  </small>
                </div>
              ) : (
                <div className="field">
                  <label>PRODUKTBILD</label>

                  <label className="upload">
                    {preview ? (
                      <img src={preview} alt="Produktvorschau" />
                    ) : (
                      <>
                        <span className="uploadicon">＋</span>
                        <b>Bild hier ablegen oder auswählen</b>
                        <small>PNG, JPG oder WEBP · Produktfoto</small>
                      </>
                    )}

                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        chooseFile(e.target.files?.[0])
                      }
                    />
                  </label>
                </div>
              )}

              <div className="sectionhead second">
                <div>
                  <span className="eyebrow">02</span>
                  <h2>Dein Creative Style</h2>
                </div>
              </div>

              <div className="stylegrid">
                <button
                  className={`stylecard ${mode === 'ugc' ? 'chosen' : ''}`}
                  onClick={() => setMode('ugc')}
                >
                  <div className="stylevisual ugcvisual">
                    <span>UGC</span>
                    <b>YOUR MOMENT.</b>
                  </div>
                  <b>UGC Creator</b>
                  <small>Authentisch · Persönlich · Social</small>
                </button>

                <button
                  className={`stylecard ${mode === 'product' ? 'chosen' : ''}`}
                  onClick={() => setMode('product')}
                >
                  <div className="stylevisual productvisual">
                    <span>PRODUCT</span>
                    <div className="productshape">✦</div>
                    <i>YOUR PRODUCT.</i>
                  </div>
                  <b>Produkt-Spot</b>
                  <small>Clean · Premium · Fokus</small>
                </button>
              </div>

              <div className="fieldrow">
                <div className="field">
                  <label>SPRACHE</label>
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                  >
                    <option>Deutsch</option>
                    <option>English</option>
                    <option>Français</option>
                    <option>Italiano</option>
                    <option>Español</option>
                  </select>
                </div>

                <div className="field">
                  <label>VIDEOFORMAT</label>
                  <select
                    value={format}
                    onChange={(e) => setFormat(e.target.value)}
                  >
                    <option value="9:16">9:16 · TikTok / Reels</option>
                    <option value="16:9">16:9 · YouTube</option>
                    <option value="1:1">1:1 · Instagram</option>
                  </select>
                </div>
              </div>

              <div className="field brief">
                <label>
                  WAS SOLL DIE WERBUNG BETONEN?
                  <span>OPTIONAL</span>
                </label>

                <textarea
                  value={brief}
                  onChange={(e) => setBrief(e.target.value)}
                  placeholder="Beschreibe deine Vision, Zielgruppe oder besondere Produktvorteile ..."
                />
              </div>

              {error && <div className="error">{error}</div>}

              <button
                className="create"
                onClick={createAd}
                disabled={busy}
              >
                {busy ? 'Wird vorbereitet ...' : '✦ Creative erstellen →'}
              </button>

              <p className="fineprint">
                Du bestätigst, dass du die Rechte an den bereitgestellten
                Inhalten besitzt.
              </p>
            </div>

            <div className="previewpanel">
              <div className="previewtop">
                <b>CREATIVE PREVIEW</b>
                <span className="live">● LIVE</span>
              </div>

              <div className={`phone ${format.replace(':', '-')}`}>
                {preview && source === 'upload' ? (
                  <img src={preview} alt="Produktvorschau" />
                ) : (
                  <div className="phoneempty">
                    <div className="phonebrand">V</div>
                    <span>YOUR MOMENT.</span>
                    <p>
                      Deine Vorschau erscheint hier, sobald eine echte
                      Vorlage bereitsteht.
                    </p>
                  </div>
                )}
              </div>

              <div className="previewnote">
                {status ? (
                  <>
                    <b>{status}</b>
                    {result && (
                      <a
                        href={result}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Ergebnis öffnen →
                      </a>
                    )}
                  </>
                ) : (
                  <b>DEINE VISION, DEIN VIDEO.</b>
                )}
              </div>

              <div className="previewsstats">
                <div><b>01</b><small>Produkt</small></div>
                <div><b>02</b><small>Creative</small></div>
                <div><b>03</b><small>Export</small></div>
              </div>
            </div>
          </div>

          <section className="how" id="how">
            <div className="eyebrow">DER WORKFLOW</div>
            <h2>Von der Idee zum Creative.</h2>
            <p>
              Produkt auswählen, Style festlegen und dein nächstes
              Werbevideo vorbereiten.
            </p>
          </section>

          <footer>
            © 2026 VYRO AI
            <span>BUILT FOR THE NEXT GENERATION OF ADS.</span>
          </footer>
        </div>
      </section>
    </main>
  );
}
