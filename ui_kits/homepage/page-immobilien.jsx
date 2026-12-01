/* UNIO — Immobilien (Du-Register): „Ich suche" + „Ich verkaufe". */
const {
  GlassPanel: GPi, Button: Bi, Input: Ini, Select: Seli,
} = window.UNIODesignSystem_b6216a;
const { SiteNav, SiteFooter, PageHero, Chapter, Reveal, PropCard, StoererBreit, StoererKarte } = window;
/* Variante 2 zeigt mehr Beispielobjekte, Variante 1 bleibt bei den sechs bisherigen */
const OBJEKT_DB = window.IST_V2 ? window.OBJEKT_DB.concat(window.OBJEKT_MEHR) : window.OBJEKT_DB;

/* Kartenpanel (Leaflet, helle CARTO-Tiles): Marker = Signal-Punkte auf
   ungefährer Bezirkslage. Hover in der Liste hebt den Pin hervor,
   Pin-Klick scrollt zur Karte in der Liste. */
function MapPanel({ items, activeIdx, onPick }) {
  const divRef = React.useRef(null);
  const mapRef = React.useRef(null);
  const layerRef = React.useRef(null);
  React.useEffect(() => {
    if (!window.L || !divRef.current || mapRef.current) return;
    const map = window.L.map(divRef.current, { scrollWheelZoom: false, zoomControl: true });
    /* Variante 2: CARTO verlangt seit November 2026 einen Schluessel und liefert sonst nur "API key required".
       Vorschau daher mit OpenStreetMap, warm-grau getoent ueber die Klasse u-kacheln. Fuer den Betrieb einen Anbieter
       mit Schluessel nehmen (CARTO, MapTiler oder Stadia). */
    window.L.tileLayer(window.IST_V2 ? "https://tile.openstreetmap.org/{z}/{x}/{y}.png" : "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png", {
      className: window.IST_V2 ? "u-kacheln" : "",
      attribution: window.IST_V2 ? '&copy; <a href="https://www.openstreetmap.org/copyright" rel="noopener">OpenStreetMap</a>' : '&copy; <a href="https://www.openstreetmap.org/copyright" rel="noopener">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions" rel="noopener">CARTO</a>',
      maxZoom: 19,
    }).addTo(map);
    layerRef.current = window.L.layerGroup().addTo(map);
    mapRef.current = map;
    return () => { map.remove(); mapRef.current = null; };
  }, []);
  React.useEffect(() => {
    const map = mapRef.current, layer = layerRef.current;
    if (!map || !layer || !window.L) return;
    layer.clearLayers();
    const pts = [];
    items.forEach((o, i) => {
      if (!o.ll) return;
      pts.push(o.ll);
      const icon = window.L.divIcon({ className: "", html: '<span class="u-pin' + (i === activeIdx ? " on" : "") + '"></span>', iconSize: [18, 18], iconAnchor: [9, 9] });
      const m = window.L.marker(o.ll, { icon, title: o.t, keyboard: false }).addTo(layer);
      m.bindTooltip(o.t, { direction: "top", offset: [0, -10] });
      m.on("click", () => onPick && onPick(i));
    });
    if (pts.length) map.fitBounds(window.L.latLngBounds(pts).pad(0.22));
    setTimeout(() => map.invalidateSize(), 60);
  }, [items, activeIdx]);
  return <div ref={divRef} style={{ position: "absolute", inset: 0, zIndex: 1 }} />;
}

/* Ich suche — Immobiliensuche (Filterleiste + Ergebnis-Grid, wie app.unio.at/listing) */
function SucheIm() {
  const [q, setQ] = React.useState("");
  const [typ, setTyp] = React.useState("Alle");
  const [bezirk, setBezirk] = React.useState("Alle");
  const [preis, setPreis] = React.useState("Alle");
  const [hov, setHov] = React.useState(-1);
  const [showMap, setShowMap] = React.useState(false);
  const suchFeld = React.useRef(null);
  /* Variante 2, Object constancy (Reel "age picker"): beim Filtern gleiten Karten an ihren neuen Platz statt zu springen,
     neue Karten blenden kurz auf. 260 ms, Abbrems-Kurve, bei reduzierter Bewegung gar nicht. */
  const listeRef = React.useRef(null);
  const altePos = React.useRef({});
  const zuTreffern = () => { if (suchFeld.current) suchFeld.current.blur(); const el = document.getElementById("objekt-0") || document.getElementById("treffer-leer"); if (el) el.scrollIntoView({ behavior: "smooth", block: "center" }); };
  const typen = ["Alle", "Penthouse", "Haus", "Wohnung", "Neubau"];
  const priceVal = (o) => { const m = (o.price || "").match(/([\d.,]+)\s*Mio/); if (m) return parseFloat(m[1].replace(".", "").replace(",", ".")) * 1e6; const n = (o.price || "").replace(/[^\d]/g, ""); return n ? +n : null; };
  /* Variante 2, Postel's law: tolerante Suche. Gross und klein, Umlaute (ae, oe, ue, ss), Satzzeichen und Reihenfolge
     der Woerter sind egal: "Penthaus 1170", "Doebling" oder "hernals, terrasse" finden ihr Objekt. */
  const norm = (t) => (t || "").toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").replace(/[^a-z0-9]+/g, " ").trim();
  const passt = (o) => {
    if (!window.IST_V2) return (o.q + " " + o.t + " " + o.adr).toLowerCase().includes(q.trim().toLowerCase());
    /* zweite Schreibweise ohne Umlaut-Ersatz (ä wird a), damit auch "Gärten" das Garten-Refugium findet */
    const flach = (t) => norm((t || "").replace(/[äöü]/gi, (c) => ({ ä: "a", ö: "o", ü: "u", Ä: "a", Ö: "o", Ü: "u" })[c]));
    const heu = norm(o.q + " " + o.t + " " + o.adr) + " " + flach(o.q + " " + o.t + " " + o.adr);
    const woerter = flach(q).split(" ").map((w, k) => [w, norm(q).split(" ")[k]]).filter(([w]) => w);
    return woerter.every(([w, w2]) => [w, w2].some((x) => x && (heu.includes(x) || (x.length > 4 && heu.includes(x.slice(0, -2))))));
  };
  const treffer = OBJEKT_DB.filter((o) => {
    if (q.trim() && !passt(o)) return false;
    if (typ !== "Alle" && !((o.tags || []).join(" ") + " " + o.q).toLowerCase().includes(typ.toLowerCase())) return false;
    if (bezirk !== "Alle" && !(o.adr || "").includes(bezirk.replace("Wien ", ""))) return false;
    if (preis !== "Alle") { const v = priceVal(o); if (v == null) return false; if (preis === "bis 1 Mio" && v > 1e6) return false; if (preis === "1–2 Mio" && (v < 1e6 || v > 2e6)) return false; if (preis === "ab 2 Mio" && v < 2e6) return false; }
    return true;
  });
  React.useLayoutEffect(() => {
    const box = listeRef.current; if (!box || !window.IST_V2) return;
    const b0 = box.getBoundingClientRect(); const neu = {}; const hatteAlte = Object.keys(altePos.current).length > 0;
    box.querySelectorAll("[data-flip]").forEach((el) => {
      const r = el.getBoundingClientRect(); const k = el.getAttribute("data-flip"); neu[k] = [r.left - b0.left, r.top - b0.top];
      if (window.U_RM || !el.animate) return;
      const a = altePos.current[k];
      if (a) { const dx = a[0] - neu[k][0], dy = a[1] - neu[k][1]; if (dx || dy) el.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "none" }], { duration: 260, easing: "cubic-bezier(0.32, 0.72, 0, 1)" }); }
      else if (hatteAlte) el.animate([{ opacity: 0, transform: "scale(0.97)" }, { opacity: 1, transform: "none" }], { duration: 200, easing: "cubic-bezier(0.32, 0.72, 0, 1)" });
    });
    altePos.current = neu;
  }, [treffer.map((o) => o.t).join("|")]);
  const selStyle = { appearance: "none", WebkitAppearance: "none", font: "500 14px var(--font-display)", padding: window.IST_V2 ? "14px 34px 14px 16px" : "11px 34px 11px 16px", borderRadius: "var(--r-pill)", border: "none", cursor: "pointer", background: "var(--surface-raised)", color: "var(--ink-2)", boxShadow: "inset 0 0 0 1px var(--hairline-dark)", outline: "none" };
  const wrapSel = (val, set, opts, label) => (
    <span style={{ position: "relative", display: "inline-flex" }}>
      <select value={val} onChange={(e) => set(e.target.value)} style={selStyle}>
        {opts.map((o) => <option key={o} value={o}>{o === "Alle" ? label : o}</option>)}
      </select>
      <span aria-hidden="true" style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", font: "11px var(--font-mono)", color: "var(--text-muted)", pointerEvents: "none" }}>▾</span>
    </span>
  );
  const mob = window.useMobile();
  return (
    <section id="suche" className="u-grain" style={{ background: "var(--paper)", padding: mob ? (window.IST_V2 ? "120px 6vw 110px" : "100px 6vw 110px") : (window.IST_V2 ? "150px 6vw 140px" : "175px 6vw 175px") }}>
      <Chapter title={<span>{window.IST_V2 ? "Immobilien." : "Ich suche."}</span>} copy="Jedes Objekt hier wird von einem Menschen betreut und mit Live-Daten vermarktet. Du siehst, was dahintersteckt, bevor du anfragst." style={{ marginBottom: mob ? 40 : 72 }} />
      {/* Suchfeld */}
      {/* Variante 2: die ganze Pille ist Klickflaeche fuer das Feld (Fitts). Der Knopf im Suchfeld sucht, wie man es
          kennt (Jakob's law), statt in die App zu springen. Enter tut dasselbe. Der Weg in die App steht unter der Liste. */}
      <div onClick={() => { if (window.IST_V2 && suchFeld.current) suchFeld.current.focus(); }} style={{ display: "flex", alignItems: "center", gap: 12, maxWidth: 720, background: "var(--surface-raised)", borderRadius: "var(--r-pill)", padding: "8px 8px 8px 24px", boxShadow: "inset 0 0 0 1px var(--hairline-dark), var(--shadow-float)", cursor: window.IST_V2 ? "text" : "auto" }}>
        <span aria-hidden="true" style={{ font: "15px var(--font-mono)", color: "var(--text-muted)" }}>→</span>
        <input ref={suchFeld} className="u-suchfeld" value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => { if (window.IST_V2 && e.key === "Enter") zuTreffern(); }} placeholder="Bezirk, Projekt oder Objektart" aria-label="Immobilien durchsuchen"
          style={{ flex: 1, minWidth: 0, border: "none", outline: "none", background: "none", font: "400 16px var(--font-display)", color: "var(--ink-2)", padding: window.IST_V2 ? "12px 0" : 0 }} />
        {window.IST_V2
          ? <Bi variant="signal" knob onClick={(e) => { e.stopPropagation(); zuTreffern(); }}>Suchen</Bi>
          : <Bi variant="signal" knob onClick={() => window.open(window.UNIO_SEARCH_URL, "_blank")}>Zur App</Bi>}
      </div>
      {/* Filterleiste */}
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 18, alignItems: "center" }}>
        {wrapSel(typ, setTyp, typen, "Objektart")}
        {wrapSel(bezirk, setBezirk, ["Alle", "1020", "1040", "1170", "Innenstadt", "Umland"], "Bezirk")}
        {wrapSel(preis, setPreis, ["Alle", "bis 1 Mio", "1–2 Mio", "ab 2 Mio"], "Preis")}
        {(typ !== "Alle" || bezirk !== "Alle" || preis !== "Alle" || q) && (
          <button onClick={() => { setQ(""); setTyp("Alle"); setBezirk("Alle"); setPreis("Alle"); }} style={{ background: "none", border: "none", cursor: "pointer", font: "500 13px var(--font-display)", color: "var(--signal-deep)", fontFamily: "inherit", display: "inline-flex", alignItems: "center", gap: 6 }}>Zurücksetzen ×</button>
        )}
        <span className="u-label" style={{ marginLeft: "auto", color: "var(--text-muted)", fontSize: 10 }}>{treffer.length} von {OBJEKT_DB.length} Objekten</span>
      </div>
      {/* Ergebnis: Liste links, Karte rechts (mobil per Toggle über der Liste) */}
      {mob && (
        <div style={{ marginTop: 20 }}>
          <Bi variant={showMap ? "signal" : "ghost"} size="sm" onClick={() => setShowMap(!showMap)}>{showMap ? "Karte ausblenden" : "Auf der Karte ansehen"}</Bi>
        </div>
      )}
      <div style={{ display: "grid", gridTemplateColumns: mob ? "1fr" : (window.IST_V2 ? `${window.spalten(7)} minmax(0, 1fr)` : "minmax(0, 1.08fr) minmax(0, 0.92fr)"), gap: window.IST_V2 ? 24 : 20, marginTop: mob ? 16 : 28, alignItems: "start" }}>
        <div ref={listeRef} style={{ order: mob ? 2 : 1, display: "grid", gridTemplateColumns: mob ? "1fr" : "repeat(2, 1fr)", gap: window.IST_V2 ? 24 : 20 }}>
          {treffer.map((o, i) => {
            /* Variante 2, Frequency of use: die Trefferliste wird staendig benutzt und neu gefiltert, deshalb erscheinen
               die Karten ohne Einblenden. */
            const karte = window.IST_V2 ? (
              <div key={o.t} id={"objekt-" + i} data-flip={o.t}>
                <PropCard o={o} hov={hov === i} onHov={(v) => setHov(v === false ? -1 : i)} />
              </div>
            ) : (
              <Reveal key={o.t} delay={(i % 2) * 70}>
                <div id={"objekt-" + i}>
                  <PropCard o={o} hov={hov === i} onHov={(v) => setHov(v === false ? -1 : i)} />
                </div>
              </Reveal>
            );
            /* Variante 2: zwei Stoerer in der ganzen Liste. Nach dem 4. Objekt breit, nach dem 9. als Karte. */
            if (!window.IST_V2) return karte;
            const breit = { gridColumn: mob ? "auto" : "span 2" };
            return (
              <React.Fragment key={o.t}>
                {karte}
                {i === 3 && <StoererBreit stil={breit} />}
                {i === 8 && <StoererKarte />}
              </React.Fragment>
            );
          })}
          {treffer.length === 0 && (
            window.IST_V2 ? (
            /* Variante 2, Empty state (Reel "design terms"): sagt, was passiert ist, und bietet zwei Wege weiter */
            <div id="treffer-leer" style={{ gridColumn: mob ? "auto" : "span 2", padding: mob ? "28px 24px" : "40px 40px", borderRadius: "var(--r-card)", background: "var(--surface-raised)", boxShadow: "inset 0 0 0 1px var(--hairline-dark)" }}>
              <div style={{ font: "500 24px/1.15 var(--font-display)", letterSpacing: "-0.02em", color: "var(--ink)" }}>Kein Objekt passt zu dieser Suche.</div>
              <p style={{ margin: "10px 0 22px", maxWidth: 460, font: "400 16px/1.6 var(--font-display)", color: "var(--text-muted)" }}>Lockere einen Filter oder beschreib uns, was du suchst. Ein Makler aus dem CIRCLE meldet sich, sobald es passt.</p>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <Bi variant="signal" knob onClick={() => { setQ(""); setTyp("Alle"); setBezirk("Alle"); setPreis("Alle"); }}>Alle Objekte zeigen</Bi>
                <Bi variant="ghost" onClick={() => location.assign("kontakt.html")}>Suche beschreiben</Bi>
              </div>
            </div>
            ) : (
            <div id="treffer-leer" style={{ gridColumn: mob ? "auto" : "span 2", padding: "48px 0", textAlign: "center", color: "var(--text-muted)", font: "400 16px var(--font-display)" }}>
              Kein Treffer mit diesen Filtern — <button onClick={() => { setQ(""); setTyp("Alle"); setBezirk("Alle"); setPreis("Alle"); }} style={{ background: "none", border: "none", cursor: "pointer", font: "inherit", color: "var(--signal-deep)", textDecoration: "underline" }}>Filter zurücksetzen</button>
            </div>
            )
          )}
        </div>
        {(!mob || showMap) && window.L && (
          <div style={{ order: mob ? 1 : 2, position: mob ? "relative" : "sticky", top: mob ? "auto" : 104, height: mob ? "52vh" : "calc(100vh - 132px)", minHeight: 360, borderRadius: "var(--r-panel)", overflow: "hidden", boxShadow: "inset 0 0 0 1px var(--hairline-dark), var(--shadow-soft)", background: "#EDEBE6" }}>
            <MapPanel
              items={treffer}
              activeIdx={hov}
              onPick={(i) => {
                setHov(i);
                const el = document.getElementById("objekt-" + i);
                if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
              }}
            />
            <span className="u-label" style={{ position: "absolute", top: 12, left: 12, zIndex: 500, fontSize: 10, padding: "6px 12px", borderRadius: "var(--r-pill)", background: "rgba(253,252,250,0.92)", boxShadow: "inset 0 0 0 1px var(--hairline-dark)", color: "var(--text-muted)", pointerEvents: "none" }}>Karte · ungefähre Lage</span>
          </div>
        )}
      </div>
      <div style={{ marginTop: 32 }}>
        <Bi variant="ghost" onClick={() => window.open(window.UNIO_SEARCH_URL, "_blank")}>Alle Objekte in der App ansehen ↗</Bi>
      </div>
    </section>
  );
}

/* Ich verkaufe — sechs Nutzen */
const NUTZEN = [
  ["01", "Der richtige Preis", "Datenbasiert statt Bauchgefühl — Preisband aus echten Markt- und Nachfragedaten."],
  ["02", "Käufer, die passen", "Zielgruppen nach Milieu und Lebensphase — nicht nach Klick-Zufall."],
  ["03", "Verkauft, bevor es online geht", "Vorgemerkte Käufer-Community — auf Wunsch vollständig diskret."],
  ["04", "Vermarktung mit Wirkung", "Inszeniert statt nur inseriert — Story, Fotografie, Kampagne."],
  ["05", "Live-Transparenz", "Reichweite, Anfragen, Besichtigungen und Angebote in Echtzeit — du siehst alles."],
  ["06", "Sicher bis zum Notar", "Ein Ansprechpartner von der Bewertung bis zur Übergabe."],
];
function VerkaufenIm() {
  const mob = window.useMobile();
  return (
    <section id="verkaufen" style={{ background: "var(--paper-2)", padding: mob ? "100px 6vw 110px" : "175px 6vw 175px" }} className="u-grain">
      <Chapter title={<span>Ich verkaufe.</span>} copy="Sechs Gründe, warum du mit UNIO verkaufst — jeder davon belegbar." style={{ marginBottom: mob ? 44 : 84 }} />
      <div style={{ display: "grid", gridTemplateColumns: mob ? "1fr" : "repeat(3, 1fr)", gap: mob ? 14 : 24 }}>
        {NUTZEN.map(([n, t, p], i) => (
          <Reveal key={n} delay={(i % 3) * 90}>
            <div style={{ borderRadius: "var(--r-card)", padding: "26px 28px", background: "var(--surface-raised)", boxShadow: "inset 0 0 0 1px var(--hairline-dark)", minHeight: 200 }}>
              <span style={{ font: "13px var(--font-mono)", color: "var(--signal-deep)" }}>{n}</span>
              <div style={{ font: "500 20px/1.2 var(--font-display)", letterSpacing: "-0.02em", color: "var(--ink)", marginTop: 30 }}>{t}</div>
              <p style={{ margin: "10px 0 0", font: "400 14.5px/1.6 var(--font-display)", color: "var(--text-muted)" }}>{p}</p>
            </div>
          </Reveal>
        ))}
      </div>
      {/* Eigentümer-Sicht: Live-Transparenz als Datenpanel über Objektfoto */}
      <div style={{ position: "relative", borderRadius: "var(--r-panel)", overflow: "hidden", marginTop: 64, minHeight: 420 }}>
        <img src="../../assets/img/obenzwei.jpg" alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
        <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(11,10,9,0.55), transparent 60%)" }}></div>
        <div style={{ position: "relative", padding: "clamp(28px, 4vw, 52px)", maxWidth: 480 }}>
          <GPi tone="dark" padding="26px 28px">
            <span className="u-label" style={{ color: "var(--text-inverse-muted)", fontSize: 10 }}>Deine Sicht in LENS · live</span>
            {[["Reichweite", "48 200"], ["Anfragen", "27"], ["Besichtigungen", "9"], ["Angebote", "2", true]].map(([k, v, sig], i) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "11px 0", borderTop: i === 0 ? "none" : "1px solid var(--hairline-light)", marginTop: i === 0 ? 12 : 0 }}>
                <span className="u-label" style={{ color: "var(--text-inverse-muted)" }}>{k}</span>
                <span style={{ font: "16px var(--font-mono)", color: sig ? "var(--signal)" : "var(--text-inverse)" }}>{v}</span>
              </div>
            ))}
          </GPi>
        </div>
      </div>
      <div style={{ display: "flex", gap: 12, marginTop: 40, flexWrap: "wrap" }}>
        <Bi variant="signal" size="lg" knob onClick={() => window.open(window.UNIO_BEWERTUNG_URL, "_blank")}>Immobilie kostenlos bewerten</Bi>
        <Bi variant="ghost" size="lg" onClick={() => location.assign("kontakt.html")}>Diskret verkaufen — Gespräch</Bi>
      </div>
    </section>
  );
}

function App() {
  const projektSlug = window.IST_V2 ? new URLSearchParams(location.search).get("projekt") : null;
  /* Variante 2: kein Hero und kein zweiter Abschnitt, nur die Suche (Vorgabe Daniel, 20.11.2026) */
  if (window.IST_V2) return (
    <div style={{ fontFamily: "var(--font-display)" }}>
      <SiteNav active="immobilien.html" />
      {/* Neue Suche mit den echten Objekten der Live-Suche (suche-neu.jsx). Die bisherige Variante-2-Suche: ?suche=alt.
          Mit ?projekt={slug} erscheint die Projektseite (projekt-neu.jsx), im Betrieb die Adresse /project/{slug}. */}
      {projektSlug ? <window.ProjektSeite slug={projektSlug} /> : /[?&]suche=alt(&|$)/.test(location.search) ? <SucheIm /> : <window.SucheNeu />}
      <SiteFooter />
    </div>
  );
  return (
    <div style={{ fontFamily: "var(--font-display)" }}>
      <SiteNav active="immobilien.html" />
      <PageHero
        img="../../assets/img/penthouse.jpg"
        pos="center 40%"
        headline={<span>Suchen oder verkaufen</span>}
        sub="Kuratierte Objekte, wenn du suchst. Volle Transparenz, wenn du verkaufst."
      >
        <div style={{ display: "flex", gap: 12, marginTop: 28, flexWrap: "wrap" }}>
          <Bi size="lg" variant="paper" knob onClick={() => window.open(window.UNIO_BEWERTUNG_URL, "_blank")}>Immobilie bewerten</Bi>
          <Bi size="lg" variant="glass" tone="dark" onClick={() => (location.hash = "suche")}>Objekte ansehen</Bi>
        </div>
      </PageHero>
      <SucheIm />
      <VerkaufenIm />
      <SiteFooter />
    </div>
  );
}
ReactDOM.createRoot(document.getElementById("root")).render(<App />);
