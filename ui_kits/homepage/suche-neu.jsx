/* Neue Immobilien-Suche (nur Varianten 2 bis 4), Entwurf vom 01.12.2026.
   Grundlage: Live-Suche app.unio.at/listing (Formularspalte links, Karte, zwei Kartenspalten, Sortierung "Neueste").
   Muster der Vorbilder: Airbnb (geteilte Suchleiste mit Feldern, Preisverteilung im Regler, Schnellfilter mit Bild,
   Knopf mit Trefferzahl, Vorschlag welcher Filter zu loesen ist), Zillow (Filterleiste bleibt oben stehen, Preis-Pins),
   Linear (aktive Filter als Chips mit Kreuz), Apple (wenige Ebenen, ruhige Flaechen).
   Daten: echte Objekte der Live-Suche (suche-daten.jsx). Jede Option zeigt, wie viele Treffer sie bringt; Optionen ohne
   Treffer sind gedaempft, so gibt es keine Sackgassen. Filter stehen in der Adresse, jede Suche ist teilbar. */
const { useMobile: sMob, spalten: sSp, StoererBreit: SStoerBreit, StoererKarte: SStoerKarte } = window;
const SBtn = window.UNIODesignSystem_b6216a.Button;
const SD = window.SUCHE_DATEN || [];
const S_RUHIG = !!window.U_RM;
const S_KURVE = "cubic-bezier(0.32, 0.72, 0, 1)";
const SG = "var(--font-display)";

/* ---------- Formate ---------- */
const sZahl = (n) => Math.round(n).toLocaleString("de-AT").replace(/ | /g, ".");
const sEur = (n) => (n == null ? "Auf Anfrage" : "€ " + sZahl(n));
const sKurz = (n) => (n == null ? "Anfrage" : n >= 1e6 ? (n / 1e6).toFixed(n >= 1e7 ? 0 : 2).replace(/0$/, "").replace(".", ",") + " Mio" : Math.round(n / 1000) + " Tsd.");
const sQm = (n) => (n == null ? null : (Math.round(n * 10) / 10).toLocaleString("de-AT") + " m²");
/* tolerante Eingabe (Postel): "800k", "1,2 Mio", "1.200.000", "€ 950 000" */
function sLiesBetrag(t) {
  if (!t) return null;
  const s = String(t).toLowerCase().replace(/€|eur/g, "").trim();
  const zahl = parseFloat(s.replace(/\s/g, "").replace(/\.(?=\d{3}(\D|$))/g, "").replace(",", "."));
  if (isNaN(zahl)) return null;
  if (/mio|m\b/.test(s)) return zahl * 1e6;
  if (/k|tsd|tausend/.test(s)) return zahl * 1e3;
  return zahl;
}
const sUeberschrift = (o) => (o.projekt ? (o.t.length <= 28 ? o.t : "Projekt in " + o.bez) : o.typ + " in " + o.bez);
const sFakten = (o) => (o.projekt
  ? [o.einheiten ? o.einheiten + " Einheiten" : null, o.frei != null ? o.frei + " frei" : null, o.plz + " Wien"]
  : [sQm(o.qm), o.zi ? String(o.zi).replace(".", ",") + (o.zi === 1 ? " Zimmer" : " Zimmer") : null, o.plz + " Wien"]).filter(Boolean).join(", ");
const sLink = (o) => "https://app.unio.at/" + (o.projekt ? "project/" : "property/") + o.slug;

/* ---------- Filter ---------- */
const S_SCHNELL = [
  ["alle", "Alle", () => true],
  ["neu", "Neu", (o) => o.neu],
  ["projekte", "Projekte", (o) => o.projekt],
  ["frei", "Mit Freifläche", (o) => o.m.some((x) => /Balkon|Terrasse|Loggia|Garten/.test(x))],
  ["garten", "Mit Garten", (o) => o.m.includes("Garten")],
  ["dach", "Dachgeschoss und Penthouse", (o) => /Dachgeschoss|Penthouse/.test(o.typ)],
  ["altbau", "Altbau", (o) => o.bj && o.bj < 1945],
  ["neubau", "Neubau", (o) => o.bj && o.bj >= 2010],
  ["familie", "Ab 4 Zimmern", (o) => o.zi >= 4],
  ["kompakt", "Bis 2 Zimmer", (o) => o.zi && o.zi <= 2],
];
const S_ARTEN = ["Wohnung", "Dachgeschoss", "Penthouse", "Erdgeschoss", "Haus", "Projekt", "Anlage", "Stellplatz"];
const sArtVon = (o) => (o.projekt ? ["Projekt"] : [o.kat, o.typ].filter((x, i, a) => a.indexOf(x) === i).concat(o.kat === "Haus" ? [] : []));
const S_MERKMALE = ["Balkon", "Terrasse", "Loggia", "Garten", "Lift", "Stellplatz", "Kühlung"];
const S_BAU = [["alt", "Altbau, vor 1945", (o) => o.bj && o.bj < 1945], ["mitte", "1945 bis 2009", (o) => o.bj && o.bj >= 1945 && o.bj < 2010], ["neu", "Neubau, ab 2010", (o) => o.bj && o.bj >= 2010]];
const S_SORT = [["neu", "Neueste zuerst"], ["preis-auf", "Preis aufsteigend"], ["preis-ab", "Preis absteigend"], ["qm-ab", "Größte zuerst"], ["eurqm", "Preis pro m² aufsteigend"]];
const PREISE = SD.map((o) => o.preis).filter((x) => x != null);
const FLAECHEN = SD.map((o) => o.qm).filter((x) => x != null);
const P_MIN = Math.min(...PREISE), P_MAX = Math.max(...PREISE);
const Q_MIN = Math.floor(Math.min(...FLAECHEN)), Q_MAX = Math.ceil(Math.max(...FLAECHEN));
const LEER = { k: "alle", q: "", p: null, qm: null, zi: 0, art: [], bez: [], m: [], bau: [], sort: "neu" };

function sLiesAdresse() {
  const u = new URLSearchParams(location.search); const f = { ...LEER };
  if (u.get("k")) f.k = u.get("k");
  if (u.get("q")) f.q = u.get("q");
  if (u.get("preis")) { const [a, b] = u.get("preis").split("-").map(Number); if (!isNaN(a) && !isNaN(b)) f.p = [a, b]; }
  if (u.get("qm")) { const [a, b] = u.get("qm").split("-").map(Number); if (!isNaN(a) && !isNaN(b)) f.qm = [a, b]; }
  if (u.get("zi")) f.zi = +u.get("zi") || 0;
  ["art", "bez", "m", "bau"].forEach((k) => { if (u.get(k)) f[k] = u.get(k).split(","); });
  if (u.get("sort")) f.sort = u.get("sort");
  return f;
}
function sSchreibAdresse(f) {
  const u = new URLSearchParams(location.search);
  ["k", "q", "preis", "qm", "zi", "art", "bez", "m", "bau", "sort"].forEach((k) => u.delete(k));
  if (f.k !== "alle") u.set("k", f.k);
  if (f.q) u.set("q", f.q);
  if (f.p) u.set("preis", Math.round(f.p[0]) + "-" + Math.round(f.p[1]));
  if (f.qm) u.set("qm", Math.round(f.qm[0]) + "-" + Math.round(f.qm[1]));
  if (f.zi) u.set("zi", f.zi);
  ["art", "bez", "m", "bau"].forEach((k) => { if (f[k].length) u.set(k, f[k].join(",")); });
  if (f.sort !== "neu") u.set("sort", f.sort);
  const s = u.toString();
  history.replaceState(null, "", location.pathname + (s ? "?" + s : "") + location.hash);
}
const sNorm = (t) => (t || "").toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").replace(/[^a-z0-9]+/g, " ").trim();
/* passt(o, f, ohne): erfuellt o alle Filter ausser dem genannten? So entstehen die Zahlen an den Optionen. */
function sPasst(o, f, ohne) {
  if (ohne !== "k") { const s = S_SCHNELL.find((x) => x[0] === f.k); if (s && !s[2](o)) return false; }
  if (ohne !== "q" && f.q) {
    const heu = sNorm([o.t, o.typ, o.kat, o.bez, o.plz, o.m.join(" ")].join(" "));
    if (!sNorm(f.q).split(" ").every((w) => heu.includes(w) || (w.length > 4 && heu.includes(w.slice(0, -2))))) return false;
  }
  if (ohne !== "p" && f.p) { if (o.preis == null) return false; const bis = o.preisBis || o.preis; if (bis < f.p[0] || o.preis > f.p[1]) return false; }
  if (ohne !== "qm" && f.qm) { if (o.qm == null || o.qm < f.qm[0] || o.qm > f.qm[1]) return false; }
  if (ohne !== "zi" && f.zi) { if (!o.zi || o.zi < f.zi) return false; }
  if (ohne !== "art" && f.art.length && !sArtVon(o).some((a) => f.art.includes(a))) return false;
  if (ohne !== "bez" && f.bez.length && !f.bez.includes(o.plz)) return false;
  if (ohne !== "m" && f.m.length && !f.m.every((x) => o.m.includes(x))) return false;
  if (ohne !== "bau" && f.bau.length && !S_BAU.filter((b) => f.bau.includes(b[0])).some((b) => b[2](o))) return false;
  return true;
}
const sZaehl = (f, ohne, extra) => SD.filter((o) => sPasst(o, f, ohne) && (!extra || extra(o))).length;
function sSortiert(liste, sort) {
  const l = liste.slice();
  const z = (v, r) => (v == null ? (r ? -Infinity : Infinity) : v);
  if (sort === "preis-auf") l.sort((a, b) => z(a.preis) - z(b.preis));
  if (sort === "preis-ab") l.sort((a, b) => z(b.preis, 1) - z(a.preis, 1));
  if (sort === "qm-ab") l.sort((a, b) => z(b.qm, 1) - z(a.qm, 1));
  if (sort === "eurqm") l.sort((a, b) => z(a.preis && a.qm ? a.preis / a.qm : null) - z(b.preis && b.qm ? b.preis / b.qm : null));
  if (sort === "neu") l.sort((a, b) => (b.neu ? 1 : 0) - (a.neu ? 1 : 0));
  return l;
}

/* ---------- kleine Bausteine ---------- */
function useZahlLauf(ziel) {
  const [w, setW] = React.useState(ziel);
  const von = React.useRef(ziel);
  React.useEffect(() => {
    if (S_RUHIG) { setW(ziel); return; }
    const start = von.current, t0 = performance.now(); let raf;
    const tick = (t) => { const k = Math.min(1, (t - t0) / 320); const e = 1 - Math.pow(1 - k, 3); const v = Math.round(start + (ziel - start) * e); setW(v); von.current = v; if (k < 1) raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [ziel]);
  return w;
}
function useAussen(offen, zu, refs) {
  React.useEffect(() => {
    if (!offen) return;
    const klick = (e) => { if (!refs.some((r) => r.current && r.current.contains(e.target))) zu(); };
    const taste = (e) => { if (e.key === "Escape") zu(); };
    document.addEventListener("pointerdown", klick); document.addEventListener("keydown", taste);
    return () => { document.removeEventListener("pointerdown", klick); document.removeEventListener("keydown", taste); };
  }, [offen]);
}
const sChip = (an, aus) => ({
  display: "inline-flex", alignItems: "center", gap: 8, height: 44, padding: "0 16px", borderRadius: 999, cursor: aus ? "default" : "pointer",
  border: 0, boxShadow: an ? "inset 0 0 0 1.5px var(--ink)" : "inset 0 0 0 1px var(--hairline-dark)", background: an ? "var(--ink)" : "var(--surface-raised)",
  color: an ? "var(--paper)" : "var(--ink)", opacity: aus && !an ? 0.38 : 1, font: "500 14.5px " + SG, whiteSpace: "nowrap",
  transition: "background var(--dur-fast) var(--ease-unio), color var(--dur-fast) var(--ease-unio), box-shadow var(--dur-fast) var(--ease-unio)",
});
const SAnzahl = ({ n, an }) => <span className="u-label" style={{ fontSize: 11, letterSpacing: "0.04em", color: an ? "rgba(247,245,241,0.7)" : "var(--text-muted)" }}>{n}</span>;
const SSTIL = `
.s-regler{position:absolute;left:0;right:0;bottom:0;width:100%;height:28px;margin:0;background:none;pointer-events:none;-webkit-appearance:none;appearance:none}
.s-regler::-webkit-slider-runnable-track{background:none;border:0}
.s-regler::-moz-range-track{background:none;border:0}
.s-regler::-webkit-slider-thumb{-webkit-appearance:none;pointer-events:auto;width:26px;height:26px;border-radius:50%;background:var(--surface-raised);box-shadow:0 0 0 1.5px var(--ink),0 4px 12px rgba(11,10,9,.18);cursor:grab;transition:transform 180ms ease}
.s-regler::-moz-range-thumb{pointer-events:auto;width:26px;height:26px;border-radius:50%;background:var(--surface-raised);border:0;box-shadow:0 0 0 1.5px var(--ink),0 4px 12px rgba(11,10,9,.18);cursor:grab}
.s-regler:active::-webkit-slider-thumb{transform:scale(1.12);cursor:grabbing}
.s-regler:focus-visible{outline:none}
.s-regler:focus-visible::-webkit-slider-thumb{box-shadow:0 0 0 2px var(--signal),0 4px 12px rgba(11,10,9,.18)}
.s-reihe{scrollbar-width:none}.s-reihe::-webkit-scrollbar{display:none}
@keyframes sAuf{from{opacity:0;transform:translateY(8px) scale(.985)}to{opacity:1;transform:none}}
@keyframes sSeite{from{transform:translateX(100%)}to{transform:none}}
@keyframes sUnten{from{transform:translateY(100%)}to{transform:none}}
@keyframes sDunkel{from{opacity:0}to{opacity:1}}
.s-pin{transform:translate(-50%,-50%);display:inline-flex;align-items:center;height:30px;padding:0 11px;border-radius:999px;background:var(--surface-raised);color:var(--ink);font:500 12.5px var(--font-display);white-space:nowrap;box-shadow:0 0 0 1px rgba(11,10,9,.14),0 4px 12px rgba(11,10,9,.16);transition:transform 200ms ease,background 200ms ease,color 200ms ease;cursor:pointer}
.s-pin.an{background:var(--ink);color:var(--paper);transform:translate(-50%,-50%) scale(1.12)}
.s-pin.projekt{box-shadow:0 0 0 1.5px var(--signal),0 4px 12px rgba(11,10,9,.16)}
.s-pin.gruppe{background:var(--ink);color:var(--paper);height:32px;padding:0 13px}
.s-pin.gruppe.an{background:var(--signal);color:var(--ink)}
`;

/* Regler mit Verteilung: Balken zeigen, wo die Objekte liegen. Wurzel-Massstab, damit die vielen guenstigeren Objekte
   nicht in einem Balken verschwinden. Zwei Felder darunter nehmen auch "800k" oder "1,2 Mio". */
function SVerteilung({ werte, min, max, wert, setze, format, lies, einheit }) {
  const zuPos = (v) => Math.sqrt((v - min) / (max - min || 1)) * 1000;
  const vonPos = (p) => min + (max - min) * Math.pow(p / 1000, 2);
  const [lo, hi] = wert || [min, max];
  const N = 28;
  const balken = Array.from({ length: N }, () => 0);
  werte.forEach((v) => { const i = Math.min(N - 1, Math.floor(zuPos(v) / 1000 * N)); balken[i]++; });
  const hoch = Math.max(...balken, 1);
  const pLo = zuPos(lo), pHi = zuPos(hi);
  const [feld, setFeld] = React.useState(null);
  const neu = (a, b) => { const x = Math.max(min, Math.min(a, b)), y = Math.min(max, Math.max(a, b)); setze(x <= min && y >= max ? null : [x, y]); };
  return (
    <div>
      <div style={{ position: "relative", height: 92, padding: "0 13px" }}>
        <div aria-hidden="true" style={{ position: "absolute", left: 13, right: 13, bottom: 13, height: 72, display: "flex", alignItems: "flex-end", gap: 3 }}>
          {balken.map((n, i) => { const mitte = (i + 0.5) / N * 1000; const drin = mitte >= pLo && mitte <= pHi; return (
            <span key={i} style={{ flex: 1, height: n ? 8 + (n / hoch) * 64 : 3, borderRadius: 3, background: drin ? "var(--signal)" : "var(--paper-3)", transition: "background 200ms ease, height 300ms " + S_KURVE }}></span>); })}
        </div>
        <div aria-hidden="true" style={{ position: "absolute", left: 13, right: 13, bottom: 12, height: 2, background: "var(--hairline-dark)" }}>
          <span style={{ position: "absolute", left: pLo / 10 + "%", width: (pHi - pLo) / 10 + "%", top: 0, bottom: 0, background: "var(--ink)" }}></span>
        </div>
        <input className="s-regler" type="range" min="0" max="1000" step="1" value={pLo} aria-label={"Minimum " + einheit} onChange={(e) => neu(vonPos(Math.min(+e.target.value, pHi - 10)), hi)} />
        <input className="s-regler" type="range" min="0" max="1000" step="1" value={pHi} aria-label={"Maximum " + einheit} onChange={(e) => neu(lo, vonPos(Math.max(+e.target.value, pLo + 10)))} />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 14 }}>
        {[["von", lo, 0], ["bis", hi, 1]].map(([t, v, k]) => (
          <label key={t} style={{ display: "block", padding: "10px 16px", borderRadius: 14, boxShadow: "inset 0 0 0 1px var(--hairline-dark)", background: "var(--surface-raised)", cursor: "text" }}>
            <span className="u-label" style={{ display: "block", fontSize: 10, color: "var(--text-muted)" }}>{t === "von" ? "Minimum" : "Maximum"}</span>
            <input value={feld && feld[0] === k ? feld[1] : format(v)} onFocus={(e) => { setFeld([k, format(v)]); setTimeout(() => e.target.select(), 0); }} onChange={(e) => setFeld([k, e.target.value])}
              onBlur={() => { const z = lies(feld ? feld[1] : ""); setFeld(null); if (z != null) neu(k ? lo : z, k ? z : hi); }}
              onKeyDown={(e) => { if (e.key === "Enter") e.target.blur(); }}
              style={{ width: "100%", border: 0, outline: "none", background: "none", padding: "4px 0 0", font: "500 17px " + SG, color: "var(--ink)" }} />
          </label>
        ))}
      </div>
    </div>
  );
}

function SAbschnitt({ titel, zusatz, children }) {
  return (
    <section style={{ padding: "26px 0", borderTop: "1px solid var(--hairline-dark)" }}>
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 16, marginBottom: 16 }}>
        <h3 style={{ margin: 0, font: "500 19px/1.2 " + SG, letterSpacing: "-0.01em", color: "var(--ink)" }}>{titel}</h3>
        {zusatz && <span style={{ font: "400 14px " + SG, color: "var(--text-muted)" }}>{zusatz}</span>}
      </div>
      {children}
    </section>
  );
}
function SChips({ optionen, gewaehlt, umschalten, zaehle }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      {optionen.map(([k, t]) => { const an = gewaehlt.includes(k); const n = zaehle(k); return (
        <button key={k} type="button" aria-pressed={an} disabled={!an && n === 0} onClick={() => umschalten(k)} style={sChip(an, !an && n === 0)}>{t}<SAnzahl n={n} an={an} /></button>); })}
    </div>
  );
}

/* Seitenblatt mit allen Filtern. Desktop von rechts, Handy von unten. */
function SAlleFilter({ f, setF, zu, treffer }) {
  const mob = sMob();
  const n = useZahlLauf(treffer);
  const blatt = React.useRef(null);
  React.useEffect(() => { const el = blatt.current && blatt.current.querySelector("button, input"); if (el) el.focus({ preventScroll: true }); const t = (e) => { if (e.key === "Escape") zu(); }; document.addEventListener("keydown", t); const alt = document.body.style.overflow; document.body.style.overflow = "hidden"; return () => { document.removeEventListener("keydown", t); document.body.style.overflow = alt; }; }, []);
  const um = (feld, k) => setF({ ...f, [feld]: f[feld].includes(k) ? f[feld].filter((x) => x !== k) : f[feld].concat(k) });
  const mit = (feld, k) => sZaehl({ ...f, [feld]: f[feld].includes(k) ? f[feld] : [k] }, null);
  const bezirke = [...new Set(SD.map((o) => o.plz))].sort().map((p) => [p, p + " " + (SD.find((o) => o.plz === p) || {}).bez]);
  const arten = S_ARTEN.filter((a) => SD.some((o) => sArtVon(o).includes(a))).map((a) => [a, a]);
  return (
    <div role="dialog" aria-modal="true" aria-label="Alle Filter" style={{ position: "fixed", inset: 0, zIndex: 120 }}>
      <div onClick={zu} style={{ position: "absolute", inset: 0, background: "rgba(11,10,9,0.38)", animation: S_RUHIG ? "none" : "sDunkel 260ms ease both" }}></div>
      <div ref={blatt} style={{ position: "absolute", top: mob ? "6svh" : 12, right: mob ? 0 : 12, bottom: mob ? 0 : 12, left: mob ? 0 : "auto", width: mob ? "100%" : 520, display: "flex", flexDirection: "column", background: "var(--paper)", borderRadius: mob ? "24px 24px 0 0" : 24, boxShadow: "0 30px 80px rgba(11,10,9,0.28)", overflow: "hidden", animation: S_RUHIG ? "none" : `${mob ? "sUnten" : "sSeite"} 380ms ${S_KURVE} both` }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: mob ? "20px 20px 14px" : "22px 28px 18px" }}>
          <h2 style={{ margin: 0, font: "500 26px/1 " + SG, letterSpacing: "-0.02em", color: "var(--ink)" }}>Filter</h2>
          <button type="button" aria-label="Schließen" onClick={zu} style={{ width: 44, height: 44, borderRadius: "50%", border: 0, background: "var(--paper-2)", cursor: "pointer", font: "18px " + SG, color: "var(--ink)" }}>✕</button>
        </div>
        <div style={{ flex: 1, overflowY: "auto", padding: mob ? "0 20px 24px" : "0 28px 24px", overscrollBehavior: "contain" }}>
          <SAbschnitt titel="Preis" zusatz={f.p ? sEur(f.p[0]) + " bis " + sEur(f.p[1]) : "Alle Preise"}>
            <SVerteilung werte={SD.filter((o) => sPasst(o, f, "p") && o.preis != null).map((o) => o.preis)} min={P_MIN} max={P_MAX} wert={f.p} setze={(p) => setF({ ...f, p })} format={sEur} lies={sLiesBetrag} einheit="Preis" />
          </SAbschnitt>
          <SAbschnitt titel="Zimmer">
            <div role="radiogroup" aria-label="Mindestens Zimmer" style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {[0, 1, 2, 3, 4, 5].map((z) => { const an = f.zi === z; const n = sZaehl({ ...f, zi: z }, null); return (
                <button key={z} type="button" role="radio" aria-checked={an} disabled={!an && n === 0} onClick={() => setF({ ...f, zi: z })} style={{ ...sChip(an, !an && n === 0), minWidth: 64, justifyContent: "center" }}>{z ? z + "+" : "Egal"}<SAnzahl n={n} an={an} /></button>); })}
            </div>
          </SAbschnitt>
          <SAbschnitt titel="Wohnfläche" zusatz={f.qm ? sQm(f.qm[0]) + " bis " + sQm(f.qm[1]) : "Alle Größen"}>
            <SVerteilung werte={SD.filter((o) => sPasst(o, f, "qm") && o.qm != null).map((o) => o.qm)} min={Q_MIN} max={Q_MAX} wert={f.qm} setze={(qm) => setF({ ...f, qm })} format={(v) => sQm(v)} lies={(t) => { const z = parseFloat(String(t).replace(",", ".").replace(/[^\d.]/g, "")); return isNaN(z) ? null : z; }} einheit="Wohnfläche" />
          </SAbschnitt>
          <SAbschnitt titel="Objektart"><SChips optionen={arten} gewaehlt={f.art} umschalten={(k) => um("art", k)} zaehle={(k) => mit("art", k)} /></SAbschnitt>
          <SAbschnitt titel="Bezirk"><SChips optionen={bezirke} gewaehlt={f.bez} umschalten={(k) => um("bez", k)} zaehle={(k) => mit("bez", k)} /></SAbschnitt>
          <SAbschnitt titel="Außenbereich und Ausstattung" zusatz="alle gewählten"><SChips optionen={S_MERKMALE.map((m) => [m, m])} gewaehlt={f.m} umschalten={(k) => um("m", k)} zaehle={(k) => sZaehl({ ...f, m: f.m.includes(k) ? f.m : f.m.concat(k) }, null)} /></SAbschnitt>
          <SAbschnitt titel="Baujahr"><SChips optionen={S_BAU.map((b) => [b[0], b[1]])} gewaehlt={f.bau} umschalten={(k) => um("bau", k)} zaehle={(k) => mit("bau", k)} /></SAbschnitt>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, padding: mob ? "14px 20px calc(14px + env(safe-area-inset-bottom))" : "16px 28px", borderTop: "1px solid var(--hairline-dark)", background: "var(--surface-raised)" }}>
          <button type="button" onClick={() => setF({ ...LEER, sort: f.sort })} style={{ height: 44, padding: "0 4px", border: 0, background: "none", cursor: "pointer", font: "500 15px " + SG, color: "var(--ink)", textDecoration: "underline", textUnderlineOffset: 4, whiteSpace: "nowrap" }}>{mob ? "Zurücksetzen" : "Alles zurücksetzen"}</button>
          <SBtn variant="signal" size={mob ? "md" : "lg"} knob onClick={zu}>{treffer ? <span style={{ whiteSpace: "nowrap" }}>{n} {n === 1 ? "Objekt" : "Objekte"} anzeigen</span> : <span style={{ whiteSpace: "nowrap" }}>Filter lockern</span>}</SBtn>
        </div>
      </div>
    </div>
  );
}

/* Feld der Suchleiste mit eigenem Fenster */
function SFeld({ titel, wert, offen, setOffen, children, breit, ende }) {
  const knopf = React.useRef(null), fenster = React.useRef(null);
  useAussen(offen, () => setOffen(false), [knopf, fenster]);
  return (
    <div style={{ position: "relative", flex: breit ? "1.5 1 0" : "1 1 0", minWidth: 0 }}>
      <button ref={knopf} type="button" aria-expanded={offen} onClick={() => setOffen(!offen)} style={{ width: "100%", height: 64, padding: "0 22px", border: 0, borderRadius: 999, background: offen ? "var(--surface-raised)" : "transparent", boxShadow: offen ? "0 6px 22px rgba(11,10,9,0.12)" : "none", cursor: "pointer", textAlign: "left", transition: "background var(--dur-fast) var(--ease-unio), box-shadow var(--dur-fast) var(--ease-unio)" }}>
        <span className="u-label" style={{ display: "block", fontSize: 10, color: "var(--text-muted)" }}>{titel}</span>
        <span style={{ display: "block", marginTop: 4, font: "500 15.5px " + SG, color: "var(--ink)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{wert}</span>
      </button>
      {offen && <div ref={fenster} style={{ position: "absolute", top: "calc(100% + 12px)", [ende ? "right" : "left"]: 0, zIndex: 60, width: breit ? 420 : 400, maxWidth: "88vw", padding: 24, borderRadius: 24, background: "var(--surface-raised)", boxShadow: "0 0 0 1px var(--hairline-dark), 0 24px 60px rgba(11,10,9,0.18)", animation: S_RUHIG ? "none" : `sAuf 220ms ${S_KURVE} both` }}>{children}</div>}
    </div>
  );
}

/* Ergebniskarte: Bild, darunter Preis zuerst (Hierarchie), dann was und wo */
function SKarte({ o, an, setAn }) {
  const eurQm = o.preis && o.qm && !o.projekt ? "€ " + sZahl(o.preis / o.qm) + " pro m²" : null;
  return (
    <a href={sLink(o)} title={o.t} data-sflip={o.id} id={"s-" + o.id} onMouseEnter={() => setAn(o.id)} onMouseLeave={() => setAn(null)} onFocus={() => setAn(o.id)} onBlur={() => setAn(null)}
      style={{ display: "block", textDecoration: "none", color: "var(--ink)", borderRadius: 22 }}>
      <div style={{ position: "relative", aspectRatio: "4 / 3", borderRadius: 18, overflow: "hidden", background: "var(--paper-2)", boxShadow: an ? "0 14px 34px rgba(11,10,9,0.16)" : "0 0 0 rgba(11,10,9,0)", transition: "box-shadow var(--dur-fast) var(--ease-unio)" }}>
        <img src={o.img} alt={o.t} loading="lazy" onError={(e) => { e.currentTarget.style.visibility = "hidden"; }} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", transform: an ? "scale(1.035)" : "none", transition: "transform var(--dur-slow) var(--ease-unio)" }} />
        <span style={{ position: "absolute", left: 12, top: 12, display: "flex", gap: 6 }}>
          {o.projekt && <span className="u-label" style={{ fontSize: 10, padding: "7px 11px", borderRadius: 8, background: "var(--ink)", color: "var(--paper)" }}>Projekt</span>}
          {o.neu && <span className="u-label" style={{ fontSize: 10, padding: "7px 11px", borderRadius: 8, background: "var(--signal)", color: "var(--ink)" }}>Neu</span>}
        </span>
      </div>
      <div style={{ padding: "14px 4px 4px" }}>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 12 }}>
          <span style={{ font: "500 21px/1.15 " + SG, letterSpacing: "-0.02em", whiteSpace: "nowrap" }}>{o.projekt && o.preis ? "ab " : ""}{sEur(o.preis)}</span>
          {eurQm && <span style={{ font: "400 13.5px " + SG, color: "var(--text-muted)", whiteSpace: "nowrap" }}>{eurQm}</span>}
        </div>
        <div style={{ marginTop: 6, font: "500 15.5px/1.35 " + SG, color: "var(--ink)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{sUeberschrift(o)}</div>
        <div style={{ marginTop: 3, font: "400 14.5px/1.4 " + SG, color: "var(--text-muted)" }}>{sFakten(o)}</div>
      </div>
    </a>
  );
}

/* Karte mit Preis-Pins. Hover in der Liste hebt den Pin hervor, Klick auf den Pin fuehrt zur Karte in der Liste.
   Nach jedem Filtern zoomt die Karte auf die Treffer. Kacheln: OpenStreetMap, warm getoent (u-kacheln). */
function SKarteWien({ liste, an, setAn, sichtbar = true }) {
  const div = React.useRef(null), map = React.useRef(null), pins = React.useRef({});
  React.useEffect(() => {
    if (!window.L || !div.current || map.current) return;
    const m = window.L.map(div.current, { zoomControl: true, scrollWheelZoom: false, attributionControl: true }).setView([48.208, 16.37], 11);
    window.L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { className: "u-kacheln", maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" rel="noopener">OpenStreetMap</a>' }).addTo(m);
    map.current = m;
    return () => { m.remove(); map.current = null; };
  }, []);
  /* Pins, die naeher als 54 Pixel beieinander liegen, werden zu einer Gruppe ("6 Objekte"). Klick auf die Gruppe zoomt
     hinein. Neu berechnet bei jedem Zoom und jedem Filtern. */
  const ebenen = React.useRef([]);
  const zeichne = React.useRef(() => {});
  zeichne.current = () => {
    const m = map.current; if (!m) return;
    ebenen.current.forEach((x) => x.remove()); ebenen.current = []; pins.current = {};
    if (!m.getSize().x) return; /* ausgeblendete Karte (Handy, Listenansicht): nichts rechnen */
    const gruppen = [];
    liste.filter((o) => o.ll).forEach((o) => {
      const pt = m.latLngToLayerPoint(o.ll);
      const g = gruppen.find((x) => x.p.distanceTo(pt) < 54);
      if (g) g.items.push(o); else gruppen.push({ p: pt, items: [o] });
    });
    gruppen.forEach((g) => {
      const allein = g.items.length === 1, o = g.items[0];
      const mitte = allein ? o.ll : [g.items.reduce((s2, x) => s2 + x.ll[0], 0) / g.items.length, g.items.reduce((s2, x) => s2 + x.ll[1], 0) / g.items.length];
      const html = allein ? `<span class="s-pin${o.projekt ? " projekt" : ""}">${o.projekt ? "ab " : ""}${sKurz(o.preis)}</span>` : `<span class="s-pin gruppe">${g.items.length} Objekte</span>`;
      const mk = window.L.marker(mitte, { icon: window.L.divIcon({ className: "", html, iconSize: [0, 0] }), keyboard: false }).addTo(m);
      if (allein) {
        mk.on("mouseover", () => setAn(o.id)); mk.on("mouseout", () => setAn(null));
        mk.on("click", () => { const el = document.getElementById("s-" + o.id); if (el) el.scrollIntoView({ behavior: S_RUHIG ? "auto" : "smooth", block: "center" }); setAn(o.id); });
      } else {
        mk.on("click", () => m.flyToBounds(window.L.latLngBounds(g.items.map((x) => x.ll)).pad(0.4), { maxZoom: 16, duration: S_RUHIG ? 0 : 0.6 }));
      }
      g.items.forEach((x) => { pins.current[x.id] = mk; });
      ebenen.current.push(mk);
    });
  };
  React.useEffect(() => {
    const m = map.current; if (!m) return;
    const neu = () => zeichne.current();
    m.on("zoomend", neu);
    return () => m.off("zoomend", neu);
  }, []);
  const aufTreffer = (sanft) => {
    const m = map.current; if (!m || !m.getSize().x) return;
    zeichne.current();
    const punkte = liste.filter((o) => o.ll).map((o) => o.ll);
    if (punkte.length) m.flyToBounds(window.L.latLngBounds(punkte).pad(0.18), { maxZoom: 14, duration: S_RUHIG || !sanft ? 0 : 0.8 });
  };
  React.useEffect(() => { aufTreffer(true); }, [liste.map((o) => o.id).join(",")]);
  React.useEffect(() => {
    if (!sichtbar || !map.current) return;
    const t = setTimeout(() => { map.current.invalidateSize(); aufTreffer(false); }, 30);
    return () => clearTimeout(t);
  }, [sichtbar]);
  React.useEffect(() => {
    const aktiv = pins.current[an];
    ebenen.current.forEach((mk) => { const el = mk.getElement && mk.getElement(); const span = el && el.querySelector(".s-pin"); const ja = mk === aktiv; if (span) span.classList.toggle("an", ja); if (el) el.style.zIndex = ja ? 1000 : ""; });
  }, [an, liste]);
  return <div ref={div} style={{ position: "absolute", inset: 0 }}></div>;
}

function SucheNeu() {
  const mob = sMob();
  const [f, setFroh] = React.useState(sLiesAdresse);
  const setF = (g) => setFroh(g);
  React.useEffect(() => { sSchreibAdresse(f); }, [f]);
  const [feld, setFeld] = React.useState(null);
  const [alle, setAlle] = React.useState(false);
  const [an, setAn] = React.useState(null);
  const [karteMob, setKarteMob] = React.useState(false);
  const [hinweis, setHinweis] = React.useState("");
  const leiste = React.useRef(null);
  const [haftet, setHaftet] = React.useState(false);
  const [leisteH, setLeisteH] = React.useState(170);
  React.useEffect(() => {
    const el = leiste.current; if (!el) return;
    const mess = () => { setLeisteH(el.offsetHeight); setHaftet(el.getBoundingClientRect().top <= (mob ? 71 : 83) && scrollY > 40); };
    mess(); addEventListener("scroll", mess, { passive: true }); addEventListener("resize", mess);
    return () => { removeEventListener("scroll", mess); removeEventListener("resize", mess); };
  }, [mob]);
  const treffer = React.useMemo(() => sSortiert(SD.filter((o) => sPasst(o, f)), f.sort), [f]);
  const n = useZahlLauf(treffer.length);
  const zahlFilter = (f.p ? 1 : 0) + (f.qm ? 1 : 0) + (f.zi ? 1 : 0) + f.art.length + f.bez.length + f.m.length + f.bau.length;

  /* Karten gleiten beim Filtern an ihren neuen Platz (Objektkonstanz) */
  const liste = React.useRef(null), alt = React.useRef({});
  React.useLayoutEffect(() => {
    const box = liste.current; if (!box) return;
    const b0 = box.getBoundingClientRect(); const neu = {}; const hatte = Object.keys(alt.current).length > 0;
    box.querySelectorAll("[data-sflip]").forEach((el) => {
      const r = el.getBoundingClientRect(), k = el.getAttribute("data-sflip"); neu[k] = [r.left - b0.left, r.top - b0.top];
      if (S_RUHIG || !el.animate) return;
      const a = alt.current[k];
      if (a) { const dx = a[0] - neu[k][0], dy = a[1] - neu[k][1]; if (dx || dy) el.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "none" }], { duration: 420, easing: S_KURVE }); }
      else if (hatte) el.animate([{ opacity: 0, transform: "scale(0.96)" }, { opacity: 1, transform: "none" }], { duration: 320, easing: S_KURVE });
    });
    alt.current = neu;
  }, [treffer.map((o) => o.id).join(",")]);

  /* aktive Filter als Chips */
  const chips = [];
  if (f.k !== "alle") chips.push([S_SCHNELL.find((s) => s[0] === f.k)[1], () => setF({ ...f, k: "alle" })]);
  if (f.q) chips.push(["„" + f.q + "“", () => setF({ ...f, q: "" })]);
  if (f.p) chips.push([sEur(f.p[0]) + " bis " + sEur(f.p[1]), () => setF({ ...f, p: null })]);
  if (f.qm) chips.push([sQm(f.qm[0]) + " bis " + sQm(f.qm[1]), () => setF({ ...f, qm: null })]);
  if (f.zi) chips.push(["ab " + f.zi + " Zimmer", () => setF({ ...f, zi: 0 })]);
  f.art.forEach((a) => chips.push([a, () => setF({ ...f, art: f.art.filter((x) => x !== a) })]));
  f.bez.forEach((b) => chips.push([b + " " + (SD.find((o) => o.plz === b) || {}).bez, () => setF({ ...f, bez: f.bez.filter((x) => x !== b) })]));
  f.m.forEach((m) => chips.push([m, () => setF({ ...f, m: f.m.filter((x) => x !== m) })]));
  f.bau.forEach((b) => chips.push([S_BAU.find((x) => x[0] === b)[1], () => setF({ ...f, bau: f.bau.filter((x) => x !== b) })]));

  /* Leerer Zustand: welcher eine Filter bringt die meisten Treffer zurueck? */
  const vorschlaege = treffer.length ? [] : [
    ["k", f.k !== "alle" && "Ohne „" + (S_SCHNELL.find((s) => s[0] === f.k) || [])[1] + "“", { k: "alle" }], ["q", f.q && "Ohne Suchwort", { q: "" }], ["p", f.p && "Ohne Preisgrenze", { p: null }],
    ["qm", f.qm && "Ohne Flächengrenze", { qm: null }], ["zi", f.zi && "Ohne Zimmerzahl", { zi: 0 }], ["art", f.art.length && "Jede Objektart", { art: [] }],
    ["bez", f.bez.length && "Alle Bezirke", { bez: [] }], ["m", f.m.length && "Ohne Ausstattung", { m: [] }], ["bau", f.bau.length && "Jedes Baujahr", { bau: [] }],
  ].filter((v) => v[1]).map(([k, t, aend]) => [t, sZaehl({ ...f, ...aend }), aend]).filter((v) => v[1] > 0).sort((a, b) => b[1] - a[1]).slice(0, 3);

  const teilen = async () => { try { await navigator.clipboard.writeText(location.href); setHinweis("Link zur Suche kopiert"); } catch (e) { setHinweis("Link: " + location.href); } setTimeout(() => setHinweis(""), 2600); };
  const sortWahl = (
    <label style={{ position: "relative", display: "inline-flex", alignItems: "center", height: 44, padding: "0 38px 0 16px", borderRadius: 999, boxShadow: "inset 0 0 0 1px var(--hairline-dark)", background: "var(--surface-raised)", font: "500 14.5px " + SG, color: "var(--ink)", cursor: "pointer", whiteSpace: "nowrap" }}>
      {!mob && <span className="u-label" style={{ fontSize: 10, color: "var(--text-muted)", marginRight: 8 }}>Sortierung</span>}{S_SORT.find((s) => s[0] === f.sort)[1]}
      <span aria-hidden="true" style={{ position: "absolute", right: 15, font: "11px " + SG, color: "var(--text-muted)" }}>▾</span>
      <select value={f.sort} aria-label="Sortierung" onChange={(e) => setF({ ...f, sort: e.target.value })} style={{ position: "absolute", inset: 0, opacity: 0, cursor: "pointer" }}>{S_SORT.map(([k, t]) => <option key={k} value={k}>{t}</option>)}</select>
    </label>
  );
  const bild = (pr) => { const o = SD.find(pr); return o ? o.img : null; };
  const vorschlagOrte = f.q.length < 1 ? [] : [...new Set(SD.map((o) => o.plz + " " + o.bez))].filter((x) => sNorm(x).includes(sNorm(f.q))).slice(0, 5);
  const artWert = f.art.length ? f.art.join(", ") : "Alle Arten";
  const preisWert = f.p ? sKurz(f.p[0]) + " bis " + sKurz(f.p[1]) : "Jedes Budget";

  return (
    <section id="suche" data-screen-label="Suche" style={{ background: "var(--paper)", padding: mob ? "104px 0 90px" : "128px 0 120px" }}>
      <style dangerouslySetInnerHTML={{ __html: SSTIL }} />
      {/* Kopf: Ueberschrift links, Trefferzahl rechts */}
      <div style={{ padding: "0 6vw", display: "grid", gridTemplateColumns: mob ? "1fr" : `${sSp(7)} minmax(0, 1fr)`, gap: mob ? 10 : 24, alignItems: "end" }}>
        <h1 style={{ margin: 0, font: `500 ${mob ? "clamp(38px, 10vw, 52px)" : "clamp(48px, 5.2vw, 88px)"}/0.98 ` + SG, letterSpacing: "-0.035em", color: "var(--ink)" }}>Immobilien in Wien<span style={{ color: "var(--signal)" }}>.</span></h1>
        <p style={{ margin: 0, maxWidth: 420, font: "400 16.5px/1.6 " + SG, color: "var(--text-muted)" }}>Jedes Objekt wird von einem Menschen aus dem CIRCLE betreut. Filter so fein, wie du willst, und du siehst sofort, wie viele passen.</p>
      </div>

      {/* Suchleiste: bleibt beim Scrollen oben stehen, mit festem Grund und feiner Linie, sobald sie haftet */}
      <div ref={leiste} style={{ position: "sticky", top: mob ? 70 : 82, zIndex: 50, padding: mob ? "22px 6vw 12px" : "36px 6vw 14px", background: "var(--paper)", boxShadow: haftet ? "0 1px 0 var(--hairline-dark), 0 12px 24px -18px rgba(11,10,9,0.25)" : "none", transition: "box-shadow var(--dur-fast) var(--ease-unio)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: mob ? 8 : 4, padding: mob ? 6 : 6, borderRadius: 999, background: mob ? "var(--surface-raised)" : "var(--paper-2)", boxShadow: "inset 0 0 0 1px var(--hairline-dark), 0 10px 30px rgba(11,10,9,0.06)", maxWidth: mob ? "none" : sSp(9) }}>
          {/* Wo: freies Feld mit Vorschlaegen */}
          <div style={{ position: "relative", flex: mob ? "1 1 auto" : "1.5 1 0", minWidth: 0 }}>
            <label style={{ display: "block", height: mob ? 52 : 64, padding: mob ? "8px 18px" : "13px 22px", borderRadius: 999, background: feld === "wo" ? "var(--surface-raised)" : "transparent", boxShadow: feld === "wo" ? "0 6px 22px rgba(11,10,9,0.12)" : "none", cursor: "text", boxSizing: "border-box" }}>
              <span className="u-label" style={{ display: "block", fontSize: 10, color: "var(--text-muted)" }}>Wo</span>
              <input value={f.q} onFocus={() => setFeld("wo")} onBlur={() => setTimeout(() => setFeld((x) => (x === "wo" ? null : x)), 150)} onChange={(e) => setF({ ...f, q: e.target.value })} placeholder="Bezirk, Lage oder Stichwort" aria-label="Wo suchst du?"
                style={{ display: "block", width: "100%", marginTop: 3, border: 0, outline: "none", background: "none", padding: 0, font: "500 15.5px " + SG, color: "var(--ink)" }} />
            </label>
            {feld === "wo" && vorschlagOrte.length > 0 && (
              <div style={{ position: "absolute", top: "calc(100% + 12px)", left: 0, zIndex: 60, width: 360, maxWidth: "88vw", padding: 10, borderRadius: 22, background: "var(--surface-raised)", boxShadow: "0 0 0 1px var(--hairline-dark), 0 24px 60px rgba(11,10,9,0.18)", animation: S_RUHIG ? "none" : `sAuf 200ms ${S_KURVE} both` }}>
                {vorschlagOrte.map((x) => { const plz = x.slice(0, 4); const anz = SD.filter((o) => o.plz === plz).length; return (
                  <button key={x} type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => { setF({ ...f, q: "", bez: f.bez.includes(plz) ? f.bez : f.bez.concat(plz) }); setFeld(null); }} style={{ display: "flex", width: "100%", alignItems: "center", justifyContent: "space-between", gap: 12, height: 48, padding: "0 14px", border: 0, borderRadius: 14, background: "none", cursor: "pointer", font: "500 15px " + SG, color: "var(--ink)", textAlign: "left" }}>
                    <span>{x}</span><SAnzahl n={anz + (anz === 1 ? " Objekt" : " Objekte")} />
                  </button>); })}
              </div>
            )}
          </div>
          {!mob && <span aria-hidden="true" style={{ width: 1, height: 30, background: "var(--hairline-dark)" }}></span>}
          {!mob && <SFeld titel="Objektart" wert={artWert} offen={feld === "art"} setOffen={(o) => setFeld(o ? "art" : null)}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {S_ARTEN.filter((a) => SD.some((o) => sArtVon(o).includes(a))).map((a) => { const gew = f.art.includes(a); const anz = sZaehl({ ...f, art: [a] }, null); return (
                <button key={a} type="button" aria-pressed={gew} disabled={!gew && anz === 0} onClick={() => setF({ ...f, art: gew ? f.art.filter((x) => x !== a) : f.art.concat(a) })}
                  style={{ display: "flex", alignItems: "center", gap: 12, height: 60, padding: "0 10px 0 6px", borderRadius: 16, border: 0, cursor: "pointer", background: gew ? "var(--ink)" : "var(--paper)", color: gew ? "var(--paper)" : "var(--ink)", opacity: !gew && anz === 0 ? 0.38 : 1, boxShadow: gew ? "none" : "inset 0 0 0 1px var(--hairline-dark)", textAlign: "left" }}>
                  <span style={{ width: 48, height: 48, flex: "none", borderRadius: 12, overflow: "hidden", background: "var(--paper-2)" }}>{bild((o) => sArtVon(o).includes(a)) && <img src={bild((o) => sArtVon(o).includes(a))} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />}</span>
                  <span style={{ minWidth: 0, flex: 1 }}><span style={{ display: "block", font: "500 14.5px " + SG }}>{a}</span><SAnzahl n={anz + " Treffer"} an={gew} /></span>
                </button>); })}
            </div>
          </SFeld>}
          {!mob && <span aria-hidden="true" style={{ width: 1, height: 30, background: "var(--hairline-dark)" }}></span>}
          {!mob && <SFeld titel="Budget" wert={preisWert} breit ende offen={feld === "preis"} setOffen={(o) => setFeld(o ? "preis" : null)}>
            <div style={{ font: "500 17px " + SG, color: "var(--ink)", marginBottom: 6 }}>Preis</div>
            <div style={{ font: "400 14px " + SG, color: "var(--text-muted)", marginBottom: 12 }}>Die Balken zeigen, wo die passenden Objekte liegen.</div>
            <SVerteilung werte={SD.filter((o) => sPasst(o, f, "p") && o.preis != null).map((o) => o.preis)} min={P_MIN} max={P_MAX} wert={f.p} setze={(p) => setF({ ...f, p })} format={sEur} lies={sLiesBetrag} einheit="Preis" />
          </SFeld>}
          <button type="button" onClick={() => setAlle(true)} aria-label={"Alle Filter" + (zahlFilter ? ", " + zahlFilter + " aktiv" : "")} style={{ position: "relative", flex: "none", display: "inline-flex", alignItems: "center", gap: 10, height: mob ? 52 : 56, padding: mob ? "0 18px" : "0 22px", marginLeft: mob ? 0 : 4, border: 0, borderRadius: 999, background: "var(--ink)", color: "var(--paper)", cursor: "pointer", font: "500 15px " + SG }}>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M2 5h8M14 5h2M2 13h2M8 13h8" /><circle cx="12" cy="5" r="2" /><circle cx="6" cy="13" r="2" /></svg>
            {mob ? "" : "Filter"}
            {zahlFilter > 0 && <span style={{ minWidth: 22, height: 22, padding: "0 6px", borderRadius: 999, background: "var(--signal)", color: "var(--ink)", display: "inline-grid", placeItems: "center", font: "500 12px " + SG }}>{zahlFilter}</span>}
          </button>
        </div>

        {/* Schnellfilter mit Bild und Zahl */}
        <div className="s-reihe" role="tablist" aria-label="Schnellfilter" style={{ display: "flex", gap: 8, overflowX: "auto", margin: mob ? "12px -6vw 0" : "14px 0 0", padding: mob ? "2px 6vw" : "2px 0" }}>
          {S_SCHNELL.map(([k, t, pr]) => { const gew = f.k === k; const anz = sZaehl({ ...f, k }, null); const b = k === "alle" ? null : bild(pr); if (!gew && anz === 0 && k !== "alle") return null; return (
            <button key={k} type="button" role="tab" aria-selected={gew} onClick={() => setF({ ...f, k })} style={{ ...sChip(gew, false), flex: "none", padding: b ? "0 16px 0 5px" : "0 16px" }}>
              {b && <img src={b} alt="" style={{ width: 34, height: 34, borderRadius: "50%", objectFit: "cover", flex: "none" }} />}{t}<SAnzahl n={anz} an={gew} />
            </button>); })}
        </div>
      </div>

      {/* Zeile mit Trefferzahl, aktiven Filtern, Sortierung */}
      <div style={{ padding: "6px 6vw 0", display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", minHeight: 52 }}>
        <span style={{ font: "500 17px " + SG, color: "var(--ink)", marginRight: 6, whiteSpace: "nowrap" }}><span style={{ display: "inline-block", minWidth: "2ch", textAlign: "right" }}>{n}</span> {treffer.length === 1 ? "Objekt" : "Objekte"}</span>
        {chips.map(([t, weg]) => (
          <button key={t} type="button" onClick={weg} aria-label={t + " entfernen"} style={{ ...sChip(false, false), height: 38, padding: "0 10px 0 14px", font: "500 14px " + SG }}>
            {t}<span aria-hidden="true" style={{ display: "inline-grid", placeItems: "center", width: 20, height: 20, borderRadius: "50%", background: "var(--paper-2)", font: "11px " + SG }}>✕</span>
          </button>
        ))}
        {chips.length > 1 && <button type="button" onClick={() => setF({ ...LEER, sort: f.sort })} style={{ height: 38, border: 0, background: "none", cursor: "pointer", font: "500 14px " + SG, color: "var(--signal-deep)", padding: "0 6px" }}>Alle entfernen</button>}
        <span style={{ marginLeft: "auto", display: "flex", gap: 8, alignItems: "center", flexWrap: "nowrap", maxWidth: "100%" }}>
          <button type="button" onClick={teilen} aria-label="Suche teilen" style={{ ...sChip(false, false), height: 44, padding: mob ? "0 13px" : "0 16px" }}>
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6.5 9.5l3-3M7 4.5l1.2-1.2a2.6 2.6 0 0 1 3.7 3.7L10.7 8.2M9 11.5l-1.2 1.2a2.6 2.6 0 0 1-3.7-3.7L5.3 7.8" /></svg>{mob ? "" : "Suche teilen"}</button>
          {sortWahl}
        </span>
      </div>
      {hinweis && <div role="status" style={{ position: "fixed", left: "50%", bottom: 28, transform: "translateX(-50%)", zIndex: 130, padding: "14px 22px", borderRadius: 999, background: "var(--ink)", color: "var(--paper)", font: "500 15px " + SG, animation: S_RUHIG ? "none" : `sAuf 220ms ${S_KURVE} both` }}>{hinweis}</div>}

      {/* Liste und Karte */}
      <div style={{ padding: "18px 6vw 0", display: "grid", gridTemplateColumns: mob ? "1fr" : `${sSp(7)} minmax(0, 1fr)`, gap: 24, alignItems: "start" }}>
        <div ref={liste} style={{ display: mob && karteMob ? "none" : "grid", gridTemplateColumns: mob ? "1fr" : "repeat(2, minmax(0, 1fr))", gap: mob ? 28 : "36px 24px" }}>
          {treffer.map((o, i) => (
            <React.Fragment key={o.id}>
              <SKarte o={o} an={an === o.id} setAn={setAn} />
              {i === 3 && treffer.length > 6 && <div data-sflip="stoerer-a" style={{ gridColumn: mob ? "auto" : "span 2" }}><SStoerBreit /></div>}
              {i === 8 && treffer.length > 11 && <div data-sflip="stoerer-b"><SStoerKarte /></div>}
            </React.Fragment>
          ))}
          {treffer.length === 0 && (
            <div style={{ gridColumn: mob ? "auto" : "span 2", padding: mob ? "28px 24px" : "40px", borderRadius: 24, background: "var(--surface-raised)", boxShadow: "inset 0 0 0 1px var(--hairline-dark)" }}>
              <div style={{ font: "500 26px/1.15 " + SG, letterSpacing: "-0.02em", color: "var(--ink)" }}>Kein Objekt passt zu dieser Suche.</div>
              <p style={{ margin: "10px 0 20px", maxWidth: 460, font: "400 16px/1.6 " + SG, color: "var(--text-muted)" }}>Ein Filter weniger, und es sieht anders aus:</p>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {vorschlaege.map(([t, anz, aend]) => <button key={t} type="button" onClick={() => setF({ ...f, ...aend })} style={sChip(false, false)}>{t}<SAnzahl n={anz} /></button>)}
                <SBtn variant="ghost" onClick={() => location.assign("kontakt.html")}>Suche beschreiben</SBtn>
              </div>
            </div>
          )}
        </div>
        <div style={{ display: mob && !karteMob ? "none" : "block", position: mob ? "relative" : "sticky", top: mob ? "auto" : 82 + leisteH + 12, height: mob ? "70svh" : `calc(100svh - ${82 + leisteH + 36}px)`, minHeight: 420, borderRadius: 24, overflow: "hidden", background: "var(--paper-2)", boxShadow: "inset 0 0 0 1px var(--hairline-dark)" }}>
          <SKarteWien liste={treffer} an={an} setAn={setAn} sichtbar={!mob || karteMob} />
        </div>
      </div>
      <div style={{ padding: "40px 6vw 0" }}>
        <a href={window.UNIO_SEARCH_URL} className="u-ziel" style={{ font: "500 15px " + SG, color: "var(--ink)", textDecoration: "underline", textUnderlineOffset: 4 }}>Alle Objekte in der UNIO App öffnen</a>
      </div>

      {/* Handy: Umschalter Liste und Karte, unten mittig */}
      {mob && <button type="button" onClick={() => { setKarteMob(!karteMob); window.scrollTo({ top: 0 }); }} style={{ position: "fixed", left: "50%", bottom: 22, transform: "translateX(-50%)", zIndex: 90, height: 50, padding: "0 22px", border: 0, borderRadius: 999, background: "var(--ink)", color: "var(--paper)", font: "500 15px " + SG, boxShadow: "0 10px 30px rgba(11,10,9,0.3)", cursor: "pointer" }}>{karteMob ? "Liste" : "Karte"}</button>}

      {alle && <SAlleFilter f={f} setF={setF} zu={() => setAlle(false)} treffer={treffer.length} />}
    </section>
  );
}
window.SucheNeu = SucheNeu;
