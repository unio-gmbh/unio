/* Neue Immobilien-Suche (nur Varianten 2 bis 4), Entwurf vom 01.12.2026, ueberarbeitet am selben Tag.
   Grundlage: Live-Suche app.unio.at/listing (Formularspalte links, Karte, zwei Kartenspalten, Sortierung "Neueste").
   Aufbau: eine Filterleiste auf dem Seitenraster (Wo, Objektart, Budget, Mehr Filter, Ansicht), darunter eine ruhige
   Zeile (Trefferzahl, Themen und aktive Filter, Sortierung). Seit 04.12.2026 (Vorgabe Daniel) zuerst die Wahl
   "Suche" oder "Explore": Suche hat zwei Ansichten, Liste (Kartenraster ohne Lagekarte, als geordnete Liste aus Artikeln
   gut lesbar fuer Suchmaschinen und KI-Antworten) und Karte (Kacheln mit Lagekarte). Explore hat seit 04.12.2026 ebenfalls
   zwei Ansichten: Galerie (Bildermosaik wie die Explore-Seite von Instagram, endlos) und Feed (ein Objekt je Bildschirm).
   Beide lernen mit. Suche und Explore stehen als Reiter ueber der Filterleiste wie bei Airbnb. Die zweite Ebene (Liste und
   Karte, Galerie und Feed) steht am Schreibtisch in der Leiste, am Handy schwebend unten (Daumenbereich).
   Kauf und Miete sind getrennt waehlbar.
   Jede Objektkarte zeigt oben rechts im Bild den Makler, der das Objekt laut Live-Plattform betreut.
   Muster der Vorbilder: Airbnb (Preisverteilung im Regler, Schnellfilter mit Bild, Knopf mit Trefferzahl, Vorschlag
   welcher Filter zu loesen ist), Zillow (Leiste bleibt oben stehen, Preis-Pins), Linear (aktive Filter als Chips),
   Instagram und TikTok (Feed), Apple (wenige Ebenen, ruhige Flaechen).
   Daten: echte Objekte der Live-Suche (suche-daten.jsx). Jede Option zeigt, wie viele Treffer sie bringt; Optionen ohne
   Treffer sind gedaempft, so gibt es keine Sackgassen. Filter und Ansicht stehen in der Adresse, jede Suche ist teilbar. */
const { useMobile: sMob, spalten: sSp, StoererBreit: SStoerBreit, StoererKarte: SStoerKarte, MaklerMarke: SMarke, MaklerKreis: SKreis } = window;
const SBtn = window.UNIODesignSystem_b6216a.Button;
const SD = window.SUCHE_DATEN || [];
const S_RUHIG = !!window.U_RM;
const S_KURVE = "cubic-bezier(0.32, 0.72, 0, 1)";
const SG = "var(--font-display)";

/* ---------- Formate ---------- */
const sZahl = (n) => Math.round(n).toLocaleString("de-AT").replace(/ | /g, ".");
const sEur = (n) => (n == null ? "Auf Anfrage" : "€ " + sZahl(n));
const sKurz = (n) => (n == null ? "Anfrage" : n >= 1e6 ? (n / 1e6).toFixed(n >= 1e7 ? 0 : 2).replace(/0$/, "").replace(".", ",") + " Mio" : n < 10000 ? "€ " + sZahl(n) : Math.round(n / 1000) + " Tsd.");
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
/* Projekte: nur ein kurzer Name (RUBAN) ist ein Projektname. Traegt ein Projekt stattdessen eine lange Werbezeile, liest sie sich
   wie der Titel einer einzelnen Einheit. Dann steht als Ueberschrift die Art und der Bezirk ("Wohnbau in Landstraße"). */
const sUeberschrift = (o) => (o.projekt ? (o.t.length <= 28 ? o.t : (o.art || "Projekt") + " in " + o.bez) : o.typ + " in " + o.bez);
const sFakten = (o) => (o.projekt
  ? [o.einheiten ? o.einheiten + " Einheiten" : null, o.frei != null ? o.frei + " frei" : null, o.plz + " Wien"]
  : [sQm(o.qm), o.zi ? String(o.zi).replace(".", ",") + (o.zi === 1 ? " Zimmer" : " Zimmer") : null, o.plz + " Wien"]).filter(Boolean).join(", ");
/* Bilder ueber den Bild-Optimierer der Plattform (liefert passende Groessen statt der Originale) */
const sBild = (u, w) => "https://app.unio.at/_next/image?url=" + encodeURIComponent(u.replace("https://app.unio.at/api/", "/api/")) + "&w=" + w + "&q=75";
const sLinkLive = (o) => "https://app.unio.at/" + (o.projekt ? "project/" : "property/") + o.slug;
/* Projekte oeffnen die Projektseite des Entwurfs (projekt-neu.jsx), Objekte die Detailseite der Live-Plattform */
const sLink = (o) => (o.projekt ? "immobilien.html?projekt=" + o.slug : sLinkLive(o));
const sVonBis = (a, b, f) => (a == null ? null : a === b || b == null ? f(a) : f(a).replace(/ m²$/, "") + " bis " + f(b));
const sRund = (v) => Math.round(v) + " m²";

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
const S_ARTEN = ["Wohnung", "Dachgeschoss", "Penthouse", "Erdgeschoss", "Haus", "Projekt", "Gewerbe", "Anlage", "Stellplatz"];
const sArtVon = (o) => (o.projekt ? ["Projekt"] : [o.kat, o.typ].filter((x, i, a) => a.indexOf(x) === i).concat(o.kat === "Haus" ? [] : []));
const S_MERKMALE = ["Balkon", "Terrasse", "Loggia", "Garten", "Lift", "Stellplatz", "Kühlung"];
const S_BAU = [["alt", "Altbau, vor 1945", (o) => o.bj && o.bj < 1945], ["mitte", "1945 bis 2009", (o) => o.bj && o.bj >= 1945 && o.bj < 2010], ["neu", "Neubau, ab 2010", (o) => o.bj && o.bj >= 2010]];
const S_SORT = [["neu", "Neueste zuerst"], ["preis-auf", "Preis aufsteigend"], ["preis-ab", "Preis absteigend"], ["qm-ab", "Größte zuerst"]];
const FLAECHEN = SD.map((o) => o.qm).filter((x) => x != null);
const Q_MIN = Math.floor(Math.min(...FLAECHEN)), Q_MAX = Math.ceil(Math.max(...FLAECHEN));
const LEER = { typ: "kauf", k: "alle", q: "", p: null, qm: null, zi: 0, art: [], bez: [], m: [], bau: [], sort: "neu", ansicht: "karte" };
const sLeeren = (f) => ({ ...LEER, typ: f.typ, sort: f.sort, ansicht: f.ansicht });
/* Objekte der gewaehlten Art (Kauf oder Miete) und deren Preisspanne */
const sVonTyp = (typ) => SD.filter((o) => (typ === "miete") === !!o.miete);
const sSpanne = (typ) => { const v = sVonTyp(typ).map((o) => o.preis).filter((x) => x != null); return [Math.min(...v), Math.max(...v)]; };

function sLiesAdresse() {
  const u = new URLSearchParams(location.search); const f = { ...LEER };
  if (u.get("k")) f.k = u.get("k");
  if (u.get("q")) f.q = u.get("q");
  if (u.get("preis")) { const [a, b] = u.get("preis").split("-").map(Number); if (!isNaN(a) && !isNaN(b)) f.p = [a, b]; }
  if (u.get("qm")) { const [a, b] = u.get("qm").split("-").map(Number); if (!isNaN(a) && !isNaN(b)) f.qm = [a, b]; }
  if (u.get("zi")) f.zi = +u.get("zi") || 0;
  ["art", "bez", "m", "bau"].forEach((k) => { if (u.get(k)) f[k] = u.get(k).split(","); });
  if (S_SORT.some((x) => x[0] === u.get("sort"))) f.sort = u.get("sort");
  if (u.get("ansicht") === "liste") f.ansicht = "liste";
  if (["explore", "galerie"].includes(u.get("ansicht"))) f.ansicht = "galerie"; /* Explore beginnt mit der Galerie */
  if (u.get("ansicht") === "feed") f.ansicht = "feed";
  if (u.get("typ") === "miete") f.typ = "miete";
  return f;
}
function sSchreibAdresse(f) {
  const u = new URLSearchParams(location.search);
  ["k", "q", "preis", "qm", "zi", "art", "bez", "m", "bau", "sort", "ansicht"].forEach((k) => u.delete(k));
  u.delete("typ");
  if (f.ansicht !== "karte") u.set("ansicht", f.ansicht === "galerie" ? "explore" : f.ansicht);
  if (f.typ === "miete") u.set("typ", "miete");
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
  if (ohne !== "typ" && (f.typ === "miete") !== !!o.miete) return false;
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
const sChip = (an, aus, h = 44) => ({
  display: "inline-flex", alignItems: "center", gap: 8, height: h, padding: "0 16px", borderRadius: 999, cursor: aus ? "default" : "pointer",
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
.s-reihe{scrollbar-width:none;overflow-y:hidden;overscroll-behavior-x:contain}.s-reihe::-webkit-scrollbar{display:none}
@keyframes sAuf{from{opacity:0;transform:translateY(8px) scale(.985)}to{opacity:1;transform:none}}
@keyframes sSeite{from{transform:translateX(100%)}to{transform:none}}
@keyframes sUnten{from{transform:translateY(100%)}to{transform:none}}
@keyframes sDunkel{from{opacity:0}to{opacity:1}}
.s-pin{transform:translate(-50%,-50%);display:inline-flex;align-items:center;height:30px;padding:0 11px;border-radius:999px;background:var(--surface-raised);color:var(--ink);font:500 12.5px var(--font-display);white-space:nowrap;box-shadow:0 0 0 1px rgba(11,10,9,.14),0 4px 12px rgba(11,10,9,.16);transition:transform 200ms ease,background 200ms ease,color 200ms ease;cursor:pointer}
.s-pin.an{background:var(--ink);color:var(--paper);transform:translate(-50%,-50%) scale(1.12)}
.s-pin.projekt{box-shadow:0 0 0 1.5px var(--signal),0 4px 12px rgba(11,10,9,.16)}
.s-pin.gruppe{background:var(--ink);color:var(--paper);height:32px;padding:0 13px}
.s-pin.gruppe.an{background:var(--signal);color:var(--ink)}
[data-sitenav]{transition:transform 380ms cubic-bezier(.32,.72,0,1),padding .65s var(--ease-unio) !important}
.u-nav-weg [data-sitenav]{transform:translateY(-130%)}
.s-seg{background:transparent;transition:background 200ms ease}
.s-reiter:hover{color:var(--ink) !important}
.s-reiter:focus-visible{outline:2px solid var(--signal);outline-offset:4px;border-radius:4px}
.s-seg:hover,.s-seg[aria-expanded="true"],.s-seg:focus-within{background:var(--paper-2)}
.s-klemm2{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.s-klemm3{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.u-kacheln-dunkel{filter:grayscale(1) invert(1) brightness(0.86) contrast(0.84) sepia(0.14)}
.s-mini .leaflet-control-attribution{background:rgba(11,10,9,.6);color:rgba(247,245,241,.7);font-size:10px}
.s-mini .leaflet-control-attribution a{color:inherit}
.s-feedwurzel{height:100vh;height:100dvh}
html.u-feed-an{overflow:hidden !important}
.s-feed{scrollbar-width:none;scroll-snap-type:y mandatory;overscroll-behavior:contain}
.s-feed::-webkit-scrollbar{display:none}
@keyframes sLauf{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@keyframes sKen{from{transform:scale(1)}to{transform:scale(1.07)}}
@keyframes sKen2{from{transform:scale(1)}to{transform:scale(1.08)}}
@keyframes sPop{0%{opacity:0;transform:scale(.4)}18%{opacity:.95;transform:scale(1.12)}32%{transform:scale(.96)}46%{transform:scale(1)}78%{opacity:.95;transform:scale(1)}100%{opacity:0;transform:scale(.9) translateY(-14px)}}
.s-bpfeil{opacity:0;transition:opacity 200ms ease}.s-bbild:hover .s-bpfeil,.s-bpfeil:focus-visible{opacity:1}
.s-kachel:focus-visible{outline:2px solid var(--signal);outline-offset:2px}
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
  const pool = sVonTyp(f.typ), [P_MIN, P_MAX] = sSpanne(f.typ);
  const bezirke = [...new Set(pool.map((o) => o.plz))].sort().map((p) => [p, p + " " + (pool.find((o) => o.plz === p) || {}).bez]);
  const arten = S_ARTEN.filter((a) => pool.some((o) => sArtVon(o).includes(a))).map((a) => [a, a]);
  return (
    <div role="dialog" aria-modal="true" aria-label="Alle Filter" style={{ position: "fixed", inset: 0, zIndex: 120 }}>
      <div onClick={zu} style={{ position: "absolute", inset: 0, background: "rgba(11,10,9,0.38)", animation: S_RUHIG ? "none" : "sDunkel 260ms ease both" }}></div>
      <div ref={blatt} style={{ position: "absolute", top: mob ? "6svh" : 12, right: mob ? 0 : 12, bottom: mob ? 0 : 12, left: mob ? 0 : "auto", width: mob ? "100%" : 520, display: "flex", flexDirection: "column", background: "var(--paper)", borderRadius: mob ? "24px 24px 0 0" : 24, boxShadow: "0 30px 80px rgba(11,10,9,0.28)", overflow: "hidden", animation: S_RUHIG ? "none" : `${mob ? "sUnten" : "sSeite"} 380ms ${S_KURVE} both` }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: mob ? "20px 20px 14px" : "22px 28px 18px" }}>
          <h2 style={{ margin: 0, font: "500 26px/1 " + SG, letterSpacing: "-0.02em", color: "var(--ink)" }}>Filter</h2>
          <button type="button" aria-label="Schließen" onClick={zu} style={{ width: 44, height: 44, borderRadius: "50%", border: 0, background: "var(--paper-2)", cursor: "pointer", font: "18px " + SG, color: "var(--ink)" }}>✕</button>
        </div>
        <div style={{ flex: 1, overflowY: "auto", padding: mob ? "0 20px 24px" : "0 28px 24px", overscrollBehavior: "contain" }}>
          <SAbschnitt titel={f.typ === "miete" ? "Miete pro Monat" : "Preis"} zusatz={f.p ? sEur(f.p[0]) + " bis " + sEur(f.p[1]) : "Alle Preise"}>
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
          <button type="button" onClick={() => setF(sLeeren(f))} style={{ height: 44, padding: "0 4px", border: 0, background: "none", cursor: "pointer", font: "500 15px " + SG, color: "var(--ink)", textDecoration: "underline", textUnderlineOffset: 4, whiteSpace: "nowrap" }}>{mob ? "Zurücksetzen" : "Alles zurücksetzen"}</button>
          <SBtn variant="signal" size={mob ? "md" : "lg"} knob onClick={zu}>{treffer ? <span style={{ whiteSpace: "nowrap" }}>{n} {n === 1 ? "Objekt" : "Objekte"} anzeigen</span> : <span style={{ whiteSpace: "nowrap" }}>Filter lockern</span>}</SBtn>
        </div>
      </div>
    </div>
  );
}

/* Segment der Filterleiste mit eigenem Fenster. Die Leiste hat dieselbe Form wie die Navigation (Rundung 16),
   ihre Segmente sitzen auf den Spalten des Seitenrasters. */
function SFeld({ titel, wert, aktiv, offen, setOffen, children, breite = 400, ende }) {
  const knopf = React.useRef(null), fenster = React.useRef(null);
  useAussen(offen, () => setOffen(false), [knopf, fenster]);
  return (
    <div style={{ position: "relative", minWidth: 0 }}>
      <button ref={knopf} type="button" className="s-seg" aria-expanded={offen} onClick={() => setOffen(!offen)} style={{ display: "block", width: "100%", height: 52, margin: "6px 0", padding: "0 16px", border: 0, borderRadius: 12, cursor: "pointer", textAlign: "left" }}>
        <span className="u-label" style={{ display: "block", fontSize: 10, color: "var(--text-muted)" }}>{titel}</span>
        <span style={{ display: "block", marginTop: 4, font: "500 15px " + SG, color: aktiv ? "var(--ink)" : "var(--text-muted)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{wert}</span>
      </button>
      {offen && <div ref={fenster} style={{ position: "absolute", top: "calc(100% + 10px)", [ende ? "right" : "left"]: 0, zIndex: 60, width: breite, maxWidth: "88vw", padding: 24, borderRadius: 20, background: "var(--surface-raised)", boxShadow: "0 0 0 1px var(--hairline-dark), 0 24px 60px rgba(11,10,9,0.18)", animation: S_RUHIG ? "none" : `sAuf 220ms ${S_KURVE} both` }}>{children}</div>}
    </div>
  );
}

/* Zwei Ebenen, jede mit einem Element (Vorgabe Daniel, 04.12.2026):
   S_MODI: Suche oder Explore. S_ANSICHTEN: die zwei Ansichten der Suche, Liste (strukturiert, ohne Karte) und Karte (Kacheln mit Lagekarte).
   S_EXPLORE: die zwei Ansichten von Explore, Galerie (Mosaik, endlos) und Feed (ein Objekt je Bildschirm).
   Vorbilder: Airbnb (Reiter Homes, Experiences, Services ueber der Suchleiste, Sommer 2025), Instagram (Search and Explore),
   Apple Human Interface Guidelines (Segmented Control: wenige eng verwandte Wahlmoeglichkeiten, gleich breite Felder). */
const S_ANSICHTEN = [
  ["liste", "Liste", <React.Fragment><path d="M6.5 5h9M6.5 9h9M6.5 13h9" /><path d="M2.6 5h.01M2.6 9h.01M2.6 13h.01" strokeWidth="2.2" /></React.Fragment>],
  ["karte", "Karte", <React.Fragment><path d="M9 16s5-4.6 5-8.6A5 5 0 0 0 4 7.4C4 11.4 9 16 9 16z" /><circle cx="9" cy="7.4" r="1.8" /></React.Fragment>],
];
const S_MODI = [
  ["suche", "Suche", <React.Fragment><circle cx="7.8" cy="7.8" r="5" /><path d="M11.6 11.6l4.2 4.2" /></React.Fragment>],
  ["explore", "Explore", <React.Fragment><circle cx="9" cy="9" r="7" /><path d="M11.9 6.1l-1.7 4.1-4.1 1.7 1.7-4.1z" /></React.Fragment>],
];
const S_EXPLORE = [
  ["galerie", "Galerie", <React.Fragment><rect x="2.5" y="2.5" width="5.6" height="13" rx="1.4" /><rect x="10" y="2.5" width="5.5" height="5.6" rx="1.4" /><rect x="10" y="9.9" width="5.5" height="5.6" rx="1.4" /></React.Fragment>],
  ["feed", "Feed", <React.Fragment><rect x="4.5" y="2" width="9" height="14" rx="2.2" /><path d="M8 7.3v3.4l2.9-1.7z" fill="currentColor" stroke="none" /></React.Fragment>],
];
function SAnsichtWahl({ wert, setze, dunkel, text = true, hoehe = 52, frei, optionen = S_ANSICHTEN, label = "Ansicht" }) {
  /* frei: Breite nach Inhalt (schwebender Umschalter am Handy), sonst gleich breite Felder in der Leiste */
  return (
    <div role="radiogroup" aria-label={label} style={{ display: "grid", gridTemplateColumns: `repeat(${optionen.length}, ${frei ? "auto" : "1fr"})`, gap: 4, height: hoehe, minWidth: 0 }}>
      {optionen.map(([k, t, icon]) => { const an = wert === k; return (
        <button key={k} type="button" role="radio" aria-checked={an} aria-label={t} title={t} onClick={() => setze(k)} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8, minWidth: text ? 0 : 44, height: "100%", padding: text ? (frei ? "0 16px" : "0 10px") : 0, border: 0, borderRadius: 12, cursor: "pointer", font: "500 14.5px " + SG, whiteSpace: "nowrap",
          background: an ? (dunkel ? "var(--paper)" : "var(--ink)") : "transparent", color: an ? (dunkel ? "var(--ink)" : "var(--paper)") : (dunkel ? "rgba(247,245,241,0.78)" : "var(--ink)"),
          transition: "background var(--dur-fast) var(--ease-unio), color var(--dur-fast) var(--ease-unio)" }}>
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none" }}>{icon}</svg>
          {text && t}
        </button>); })}
    </div>
  );
}

/* Schreibtisch: Suche und Explore als Reiter ueber der Filterleiste. Eigene Form (Text mit Linie), damit sie sich klar
   von den Feldern der Leiste und dem Umschalter Liste und Karte unterscheiden: oben die Wahl der Art zu suchen, darunter
   die Werkzeuge. Die Linie gleitet zum gewaehlten Reiter. */
function SModusReiter({ wert, setze, mob }) {
  return (
    <div role="radiogroup" aria-label="Suche oder Explore" style={{ display: "flex", gap: mob ? 28 : 36 }}>
      {S_MODI.map(([k, t, icon]) => { const an = wert === k; return (
        <button key={k} type="button" role="radio" aria-checked={an} onClick={() => setze(k)} className="s-reiter" style={{ position: "relative", display: "inline-flex", alignItems: "center", gap: mob ? 8 : 10, height: mob ? 48 : 52, padding: 0, border: 0, background: "none", cursor: "pointer", font: `500 ${mob ? 17 : 19}px ` + SG, letterSpacing: "-0.015em", whiteSpace: "nowrap", color: an ? "var(--ink)" : "var(--text-muted)", transition: "color var(--dur-fast) var(--ease-unio)" }}>
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none" }}>{icon}</svg>
          {t}
          <span aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, bottom: 2, height: 2, borderRadius: 2, background: "var(--ink)", transformOrigin: an ? "left" : "right", transform: an ? "scaleX(1)" : "scaleX(0)", transition: S_RUHIG ? "none" : `transform 450ms ${S_KURVE}` }}></span>
        </button>); })}
    </div>
  );
}

/* Makler eines Objekts: echte Zuordnung laut Detailseite der Live-Plattform (Feld Kontaktdaten).
   Aus MAKLER_DB mit Foto, sonst nur der Name (Kreis mit Initialen). Bei Projekten ist es die Ansprechperson der Projektseite. */
const S_TITEL = /^((Dipl\.-Ing\.|Dipl\.-Kfm\.|Mag\.|Dr\.|Ing\.)\s+)+/;
function sMakler(o) {
  const m = o.mk && window.MAKLER_DB && window.MAKLER_DB[o.mk];
  if (m) return m.img ? m : { ...m, img: m.ed ? (window.edDatei ? window.edDatei(m.ed + ".jpg") : m.ed + ".jpg") : null, pos: "center 24%" };
  if (o.mkName) return { name: o.mkName.replace(S_TITEL, ""), url: null };
  return null;
}
const sPreis = (o) => (o.projekt && o.preis ? "ab " : "") + sEur(o.preis);
const S_PIN = <React.Fragment><path d="M8 14.2s4.4-4 4.4-7.6a4.4 4.4 0 0 0-8.8 0c0 3.6 4.4 7.6 4.4 7.6z" /><circle cx="8" cy="6.6" r="1.6" /></React.Fragment>;
const sTag = (grund, farbe) => ({ fontSize: 10, padding: "7px 11px", borderRadius: 8, background: grund, color: farbe, whiteSpace: "nowrap" });

/* Objektkarte, in Karte und Liste dieselbe: Bild mit Status links oben und Makler rechts oben, darunter Preis und Art,
   Originaltitel, Lage, Eckdaten. Aufbau wie die Karte der Live-Liste, Form wie die Objektkarte der Startseite. */
function SKachel({ o, an, setAn }) {
  const [h, setH] = React.useState(false);
  const m = sMakler(o);
  const hoch = an || h;
  /* Preis pro m² wird bewusst nicht gezeigt (Vorgabe Daniel, 01.12.2026) */
  const fakten = (o.projekt
    ? [o.einheiten ? o.einheiten + " Einheiten" : null, o.frei != null ? o.frei + " frei" : null, sVonBis(o.qmVon, o.qmBis, sRund)]
    : [sQm(o.qm), o.zi && o.kat !== "Gewerbe" ? String(o.zi).replace(".", ",") + " Zimmer" : null, o.einheit ? o.top : o.bj ? "Baujahr " + o.bj : null]).filter(Boolean);
  const rein = () => { setH(true); if (setAn) setAn(o.id); }, raus = () => { setH(false); if (setAn) setAn(null); };
  return (
    <article data-sflip={o.id} id={"s-" + o.id} onMouseEnter={rein} onMouseLeave={raus}
      style={{ position: "relative", display: "flex", flexDirection: "column", height: "100%", boxSizing: "border-box", background: "var(--surface-raised)", borderRadius: "var(--r-card)", padding: 8, boxShadow: hoch ? "inset 0 0 0 1px var(--hairline-dark), var(--shadow-soft)" : "inset 0 0 0 1px var(--hairline-dark)", transition: "box-shadow var(--dur-fast) var(--ease-unio)" }}>
      <a href={sLink(o)} onFocus={rein} onBlur={raus} style={{ display: "flex", flexDirection: "column", flex: 1, textDecoration: "none", color: "var(--ink)", borderRadius: "calc(var(--r-card) - 8px)" }}>
        <div style={{ position: "relative", aspectRatio: "4 / 3", borderRadius: "calc(var(--r-card) - 8px)", overflow: "hidden", background: "var(--paper-2)" }}>
          <img src={sBild(o.img, 828)} alt={(o.projekt ? "Projekt" : o.typ) + " in " + o.bez} loading="lazy" onError={(e) => { e.currentTarget.style.visibility = "hidden"; }} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", transform: hoch ? "scale(1.035)" : "none", transition: "transform var(--dur-slow) var(--ease-unio)" }} />
          <span style={{ position: "absolute", left: 12, top: 12, display: "flex", gap: 6 }}>
            <span className="u-label" style={sTag("rgba(253,252,250,0.94)", "var(--ink)")}>{o.miete ? "Zur Miete" : "Zum Verkauf"}</span>
            {o.projekt && <span className="u-label" style={sTag("var(--ink)", "var(--paper)")}>Projekt</span>}
            {o.einheit && <span className="u-label" style={sTag("var(--ink)", "var(--paper)")}>Im Projekt{o.pjName ? " " + o.pjName : ""}</span>}
            {o.neu && <span className="u-label" style={sTag("var(--signal)", "var(--ink)")}>Neu</span>}
          </span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", flex: 1, padding: "16px 10px 8px" }}>
          <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 12 }}>
            <span style={{ font: "500 22px/1.1 " + SG, letterSpacing: "-0.02em", whiteSpace: "nowrap" }}>{sPreis(o)}{o.miete && <span style={{ font: "400 14px " + SG, letterSpacing: 0, color: "var(--text-muted)" }}> pro Monat</span>}</span>
            <span className="u-label" style={{ flex: "none", fontSize: 10, color: "var(--text-muted)" }}>{o.projekt ? o.art || "Projekt" : o.typ}</span>
          </div>
          <h3 className="s-klemm2" style={{ margin: "10px 0 0", minHeight: "2.6em", font: "500 16.5px/1.3 " + SG, letterSpacing: "-0.01em", color: "var(--ink)" }}>{o.projekt ? sUeberschrift(o) : o.t}</h3>
          <div style={{ display: "flex", alignItems: "center", gap: 7, marginTop: 10, font: "400 14.5px/1.3 " + SG, color: "var(--text-muted)" }}>
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none" }}>{S_PIN}</svg>
            <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{o.plz} Wien, {o.bez}</span>
          </div>
          {fakten.length > 0 && <div style={{ marginTop: "auto" }}><div style={{ display: "flex", flexWrap: "wrap", gap: "4px 16px", marginTop: 14, paddingTop: 12, borderTop: "1px solid var(--hairline-dark)", font: "400 14px/1.4 " + SG, color: "var(--ink-2)" }}>{fakten.map((x) => <span key={x} style={{ whiteSpace: "nowrap" }}>{x}</span>)}</div></div>}
        </div>
      </a>
      {m && <SMarke m={m} />}
    </article>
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
    /* Einheiten haben die Lage ihres Projekts. Steht das Projekt selbst in der Liste, vertritt sein Pin die Einheiten.
       Sonst (etwa bei einem Zimmerfilter) vertritt die guenstigste passende Einheit das Projekt, mit "ab" vor dem Preis. */
    const vertreter = {}, anzahl = {};
    liste.forEach((o) => { if (o.projekt) vertreter[o.slug] = o; });
    liste.forEach((o) => { if (!o.einheit) return; anzahl[o.pj] = (anzahl[o.pj] || 0) + 1; const v = vertreter[o.pj]; if (!v || (!v.projekt && o.preis < v.preis)) vertreter[o.pj] = o; });
    liste.filter((o) => o.ll && (!o.einheit || vertreter[o.pj] === o)).forEach((o) => {
      const pt = m.latLngToLayerPoint(o.ll);
      const g = gruppen.find((x) => x.p.distanceTo(pt) < 54);
      if (g) g.items.push(o); else gruppen.push({ p: pt, items: [o] });
    });
    gruppen.forEach((g) => {
      const allein = g.items.length === 1, o = g.items[0];
      const mitte = allein ? o.ll : [g.items.reduce((s2, x) => s2 + x.ll[0], 0) / g.items.length, g.items.reduce((s2, x) => s2 + x.ll[1], 0) / g.items.length];
      const haus = o.projekt || (o.einheit && anzahl[o.pj] > 1);
      const html = allein ? `<span class="s-pin${haus ? " projekt" : ""}">${haus ? "ab " : ""}${sKurz(o.preis)}</span>` : `<span class="s-pin gruppe">${g.items.length} Objekte</span>`;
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
    /* jede Einheit zeigt beim Ueberfahren ihrer Karte auf den Pin ihres Vertreters */
    liste.forEach((o) => { if (o.einheit && vertreter[o.pj] && pins.current[vertreter[o.pj].id]) pins.current[o.id] = pins.current[vertreter[o.pj].id]; });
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

/* ---------- Ansicht Liste: Kartenraster ohne Lagekarte (fuer Suchmaschinen und KI-Antworten gut lesbar) ----------
   Geordnete Liste aus Artikeln, je Objekt Status, Preis, Art, Originaltitel als Ueberschrift, Lage und Eckdaten.
   Darueber ein Satz mit den Eckdaten, dazu strukturierte Daten (schema.org ItemList) im Quelltext. */
const S_STAND = "1. Dezember 2026";
function SStruktur({ treffer, miete }) {
  const daten = {
    "@context": "https://schema.org", "@type": "ItemList", name: miete ? "Immobilien zur Miete bei UNIO" : "Immobilien zum Kauf bei UNIO", numberOfItems: treffer.length,
    itemListElement: treffer.map((o, i) => { const m = sMakler(o); return {
      "@type": "ListItem", position: i + 1, url: sLinkLive(o),
      item: Object.assign({
        "@type": o.projekt ? "ApartmentComplex" : o.kat === "Haus" ? "House" : o.kat === "Wohnung" ? "Apartment" : "Accommodation",
        name: o.t, url: sLinkLive(o), image: o.img,
        address: { "@type": "PostalAddress", postalCode: o.plz, addressLocality: "Wien", addressRegion: o.bez, addressCountry: "AT" },
      }, o.qm ? { floorSize: { "@type": "QuantitativeValue", value: o.qm, unitCode: "MTK" } } : {}, o.zi ? { numberOfRooms: o.zi } : {},
      o.preis != null ? { offers: Object.assign({ "@type": "Offer", price: o.preis, priceCurrency: "EUR", availability: "https://schema.org/InStock", businessFunction: o.miete ? "http://purl.org/goodrelations/v1#LeaseOut" : "http://purl.org/goodrelations/v1#Sell" },
        m ? { offeredBy: { "@type": "RealEstateAgent", name: m.name } } : {}) } : {}),
    }; }),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(daten) }} />;
}
function SListe({ treffer, mob, spalten, miete }) {
  /* Projekte zaehlen als Projekte, nicht als Objekte: ihr Preisrahmen reicht von der guenstigsten bis zur teuersten Einheit */
  const pr = treffer.filter((o) => o.projekt), ob = treffer.filter((o) => !o.projekt);
  const preise = treffer.flatMap((o) => [o.preis, o.projekt ? o.preisBis : null]).filter((x) => x != null);
  const qms = treffer.flatMap((o) => (o.projekt ? [o.qmVon, o.qmBis] : [o.qm])).filter((x) => x != null);
  const bez = new Set(treffer.map((o) => o.plz)).size;
  const was = [ob.length ? ob.length + (ob.length === 1 ? " Objekt" : " Objekte") : null, pr.length ? pr.length + (pr.length === 1 ? " Projekt" : " Projekte") : null].filter(Boolean).join(" und ");
  const einh = pr.reduce((a, o) => a + (o.einheiten || 0), 0), frei = pr.reduce((a, o) => a + (o.frei || 0), 0);
  const satz = `${was} ${miete ? "zur Miete" : "zum Kauf"} in ${bez} ${bez === 1 ? "Wiener Bezirk" : "Wiener Bezirken"}.` +
    (pr.length && !ob.length ? ` Zusammen ${einh} Einheiten, ${frei} davon frei.` : "") +
    (preise.length ? ` ${miete ? "Mieten" : "Kaufpreise"} von ${sEur(Math.min(...preise))} bis ${sEur(Math.max(...preise))}${miete ? " pro Monat" : ""}.` : "") +
    (qms.length ? ` Wohnflächen von ${sQm(Math.min(...qms))} bis ${sQm(Math.max(...qms))}.` : "") + ` Stand ${S_STAND}.`;
  /* Nur Projekte im Ergebnis (Thema Projekte): jedes Projekt als breite Karte mit Preisrahmen, Verfuegbarkeit und den ersten Einheiten */
  const breit = pr.length > 0 && !ob.length && window.ProjektKarte;
  return (
    <div>
      <p style={{ margin: mob ? "0 0 20px" : "0 0 28px", maxWidth: 760, font: `400 ${mob ? 15 : 16.5}px/1.6 ` + SG, color: "var(--text-muted)" }}>{satz}</p>
      <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: breit ? "minmax(0, 1fr)" : `repeat(${spalten}, minmax(0, 1fr))`, gap: mob ? 20 : 24 }}>
        {treffer.map((o, i) => <li key={o.id} style={{ minWidth: 0 }}>{breit ? <window.ProjektKarte o={o} nr={i + 1} von={treffer.length} /> : <SKachel o={o} />}</li>)}
      </ol>
    </div>
  );
}

/* ---------- Ansicht Feed: ein Objekt je Bildschirm, lernt mit ----------
   Uebernommen aus dem Explore-Prototyp (ui_kits/explore2): Gewichte je Merkmal, Herz zaehlt dreifach, Gesehenes kommt
   nicht wieder, etwas Entdecken bleibt immer dabei. Neu: auch Verweildauer und "Weniger davon" zaehlen.
   Merkmale eines Objekts: Art, Bezirk, Ausstattung, Zimmerklasse, Preisklasse, Baualter.
   Signale: Herz +3, Details geoeffnet +2, laenger als 5 Sekunden angesehen +1, in unter 1,5 Sekunden weiter -0,5,
   "Weniger davon" -3. Das naechste Objekt ist das mit der hoechsten Summe seiner Merkmal-Gewichte.
   Jeder vierte Platz zeigt bewusst etwas, das bisher kaum vorkam, damit der Feed nicht einseitig wird.
   Gespeichert wird nur im Browser der Person, nichts geht an einen Server: dauerhaft nur mit Zustimmung
   "Praeferenzen" im Cookie-Hinweis, sonst nur bis zum Schliessen des Fensters. */
const S_LS = "unio_feed_v1", S_POS = "unio_feed_pos";
/* Dauerhaft (localStorage) nur mit Zustimmung "Praeferenzen" im Cookie-Hinweis, sonst nur fuer diese Sitzung (sessionStorage) */
const sSpeicher = () => { const c = window.cookieLies && window.cookieLies(); return c && c.pref ? localStorage : sessionStorage; };
const sProfilLaden = () => { try { const p = JSON.parse(sSpeicher().getItem(S_LS) || "null"); if (p && p.w) return p; } catch (e) { /* kein Speicher */ } return { w: {}, gesehen: {}, herz: [] }; };
const sProfilSpeichern = (p) => { try { sSpeicher().setItem(S_LS, JSON.stringify(p)); } catch (e) { /* kein Speicher */ } };
function sAttr(o) {
  const a = [["typ:" + (o.projekt ? "Projekt" : o.typ), o.projekt ? "Projekte" : o.typ], ["bez:" + o.plz, o.bez]];
  o.m.forEach((m) => a.push(["m:" + m, m]));
  if (o.zi >= 4) a.push(["zi:gross", "ab 4 Zimmern"]); else if (o.zi && o.zi <= 2) a.push(["zi:klein", "bis 2 Zimmer"]);
  if (o.preis != null) a.push(o.preis < 300000 ? ["p:1", "bis € 300.000"] : o.preis < 700000 ? ["p:2", "€ 300.000 bis 700.000"] : ["p:3", "ab € 700.000"]);
  if (o.bj && o.bj < 1945) a.push(["bau:alt", "Altbau"]);
  if (o.bj && o.bj >= 2010) a.push(["bau:neu", "Neubau"]);
  return a;
}
const S_ATTR_NAME = {}; SD.forEach((o) => sAttr(o).forEach(([k, t]) => { S_ATTR_NAME[k] = t; }));
function sFeedWahl(pool, schon, profil, platz) {
  const kand = pool.filter((o) => !schon.includes(o.id));
  if (!kand.length) return null;
  const hatSignal = Object.values(profil.w).some((v) => Math.abs(v) >= 1);
  if (!hatSignal || platz % 4 === 3) {
    const gezeigt = {}; pool.filter((o) => schon.includes(o.id)).forEach((o) => sAttr(o).forEach(([k]) => { gezeigt[k] = (gezeigt[k] || 0) + 1; }));
    const bekannt = (o) => { const a = sAttr(o); return a.reduce((s, [k]) => s + (gezeigt[k] || 0), 0) / a.length; };
    const o = kand.slice().sort((a, b) => bekannt(a) - bekannt(b))[0];
    return { id: o.id, grund: hatSignal ? "Zum Entdecken" : null };
  }
  const wert = (o) => { const a = sAttr(o); return a.reduce((s, [k]) => s + (profil.w[k] || 0), 0) / Math.sqrt(a.length); };
  const o = kand.slice().sort((a, b) => wert(b) - wert(a))[0];
  const top = sAttr(o).map(([k, t]) => [profil.w[k] || 0, t]).sort((a, b) => b[0] - a[0])[0];
  return { id: o.id, grund: top && top[0] >= 1 ? "Mehr davon: " + top[1] : null };
}
const SIcon = ({ d, fuell }) => <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill={fuell ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{d}</svg>;
const S_HERZ = <path d="M10 16.5s-6-3.7-6-8.1A3.4 3.4 0 0 1 10 6.3a3.4 3.4 0 0 1 6 2.1c0 4.4-6 8.1-6 8.1z" />;
const S_WENIGER = <React.Fragment><circle cx="10" cy="10" r="7" /><path d="M7 10h6" /></React.Fragment>;
const S_KETTE = <path d="M8.2 11.8l3.6-3.6M9 6l1.3-1.3a3 3 0 0 1 4.3 4.3L13.2 10.4M11 14l-1.3 1.3a3 3 0 0 1-4.3-4.3L6.8 9.6" />;

/* Lage des aktuellen Objekts: dunkle Karte, die beim Weiterscrollen zum naechsten Objekt fliegt. Kreis = ungefaehre Lage
   (die Plattform gibt die Lage auf 500 Meter genau an). Nicht bedienbar, nur zur Orientierung. */
function SMiniKarte({ o }) {
  const div = React.useRef(null), map = React.useRef(null), kreis = React.useRef(null), punkt = React.useRef(null);
  React.useEffect(() => {
    if (!window.L || !div.current || !o.ll) return;
    const m = window.L.map(div.current, { zoomControl: false, dragging: false, scrollWheelZoom: false, doubleClickZoom: false, boxZoom: false, keyboard: false, touchZoom: false }).setView(o.ll, 14);
    m.attributionControl.setPrefix(false);
    window.L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { className: "u-kacheln-dunkel", maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" rel="noopener">OpenStreetMap</a>' }).addTo(m);
    kreis.current = window.L.circle(o.ll, { radius: 500, color: "#FFAA09", weight: 1.5, fillColor: "#FFAA09", fillOpacity: 0.16, interactive: false }).addTo(m);
    punkt.current = window.L.circleMarker(o.ll, { radius: 5, weight: 0, fillColor: "#FFAA09", fillOpacity: 1, interactive: false }).addTo(m);
    map.current = m;
    return () => { m.remove(); map.current = null; };
  }, []);
  React.useEffect(() => {
    const m = map.current; if (!m || !o.ll) return;
    kreis.current.setLatLng(o.ll); punkt.current.setLatLng(o.ll);
    m.flyTo(o.ll, 14, { duration: S_RUHIG ? 0 : 1.1 });
  }, [o.id]);
  return <div ref={div} role="img" aria-label={"Ungefähre Lage in " + o.bez} style={{ position: "absolute", inset: 0, background: "#161412" }}></div>;
}
/* Wo liegt der Preis dieses Objekts unter allen Objekten derselben Art (Kauf oder Miete)? Alles aus den echten Daten gerechnet. */
function SEinordnung({ o }) {
  const hell = "rgba(247,245,241,0.72)";
  const gleiche = SD.filter((x) => !!x.miete === !!o.miete && x.preis != null);
  if (o.preis == null || gleiche.length < 3) return null;
  const lo = Math.min(...gleiche.map((x) => x.preis)), hi = Math.max(...gleiche.map((x) => x.preis));
  const pos = (v) => Math.sqrt((v - lo) / (hi - lo || 1));
  const N = 24, balken = Array.from({ length: N }, () => 0);
  gleiche.forEach((x) => { balken[Math.min(N - 1, Math.floor(pos(x.preis) * N))]++; });
  const mein = Math.min(N - 1, Math.floor(pos(o.preis) * N)), hoch = Math.max(...balken, 1);
  const andere = gleiche.filter((x) => x.id !== o.id), teurer = andere.filter((x) => x.preis > o.preis).length;
  const satz = teurer === 0 ? "Höchster Preis unter " + gleiche.length + " Objekten" : teurer === andere.length ? "Niedrigster Preis unter " + gleiche.length + " Objekten" : "Günstiger als " + teurer + " von " + andere.length + " anderen Objekten";
  const spanne = sEur(lo) + " bis " + sEur(hi);
  return (
    <div style={{ marginTop: 22, paddingTop: 18, borderTop: "1px solid rgba(247,245,241,0.16)" }}>
      <span className="u-label" style={{ fontSize: 10, color: hell }}>Preis im Vergleich</span>
      <div aria-hidden="true" style={{ display: "flex", alignItems: "flex-end", gap: 3, height: 44, marginTop: 12 }}>
        {balken.map((n, i) => <span key={i} style={{ flex: 1, height: n ? 6 + (n / hoch) * 38 : 2, borderRadius: 2, background: i === mein ? "var(--signal)" : "rgba(247,245,241,0.22)", transition: "background 300ms ease" }}></span>)}
      </div>
      <p style={{ margin: "10px 0 0", font: "500 15px/1.35 " + SG }}>{satz}</p>
      <p style={{ margin: "6px 0 0", font: "400 14px/1.5 " + SG, color: hell }}>Alle Objekte {o.miete ? "zur Miete" : "zum Kauf"}: {spanne}</p>
    </div>
  );
}
const S_FILTER_ICON = <React.Fragment><path d="M2 5h8M14 5h2M2 13h2M8 13h8" /><circle cx="12" cy="5" r="2" /><circle cx="6" cy="13" r="2" /></React.Fragment>;
/* Handy: Leiste am unteren Rand wie in Feed-Apps. Zurueck zur Galerie, dazu die Filter. */
function SFeedLeiste({ zu, oeffneFilter, zahlFilter, hell }) {
  /* hell: Fassung fuer den hellen Feed (Version 2) */
  const el = (k, t, icon, an, klick, zahl) => (
    <button key={k} type="button" onClick={klick} aria-current={an ? "page" : undefined} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 4, height: 56, border: 0, background: "none", cursor: "pointer", color: an ? (hell ? "var(--signal-deep)" : "var(--signal)") : (hell ? "var(--ink)" : "rgba(247,245,241,0.84)"), font: "500 11px " + SG }}>
      <span style={{ position: "relative", display: "block", height: 20 }}>
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{icon}</svg>
        {zahl > 0 && <span style={{ position: "absolute", left: 14, top: -6, minWidth: 16, height: 16, padding: "0 4px", borderRadius: 999, background: "var(--signal)", color: "var(--ink)", display: "inline-grid", placeItems: "center", font: "500 10.5px " + SG }}>{zahl}</span>}
      </span>
      {t}
    </button>);
  return (
    <nav aria-label="Galerie, Feed und Filter" style={{ position: "absolute", left: 0, right: 0, bottom: 0, zIndex: 3, display: "flex", padding: "0 6px env(safe-area-inset-bottom)", background: hell ? "rgba(247,245,241,0.9)" : "rgba(11,10,9,0.8)", WebkitBackdropFilter: "blur(18px)", backdropFilter: "blur(18px)", borderTop: hell ? "1px solid var(--hairline-dark)" : "1px solid rgba(247,245,241,0.12)" }}>
      {S_EXPLORE.map(([k, t, icon]) => el(k, t, icon, k === "feed", k === "feed" ? () => {} : zu))}
      {el("filter", "Filter", S_FILTER_ICON, false, oeffneFilter, zahlFilter)}
    </nav>
  );
}

function SFeed({ pool, anfang, zu, oeffneFilter, zahlFilter }) {
  const mob = sMob();
  const cookies = window.useCookies();
  const kartenOk = !!(cookies && cookies.karten);
  const profil = React.useRef(sProfilLaden());
  const [, neuZeichnen] = React.useReducer((x) => x + 1, 0);
  const [folge, setFolge] = React.useState([]);
  const [idx, setIdx] = React.useState(0);
  const [bild, setBild] = React.useState(0);
  const [meldung, setMeldung] = React.useState("");
  const rolle = React.useRef(null), tStart = React.useRef(performance.now()), weit = React.useRef(0);
  const folgeRef = React.useRef(folge), idxRef = React.useRef(idx);
  folgeRef.current = folge; idxRef.current = idx;
  const obj = (id) => SD.find((o) => o.id === id);
  const poolKey = pool.map((o) => o.id).join(",");
  const melde = (t) => { setMeldung(t); clearTimeout(melde.t); melde.t = setTimeout(() => setMeldung(""), 2400); };

  /* Position merken: wer die Detailseite oeffnet und zurueckkommt, landet wieder beim selben Objekt */
  const sprung = React.useRef(null);
  /* Aus der Galerie geoeffnet: der Feed beginnt bei genau diesem Objekt und Bild (nur beim ersten Start) */
  const anf = React.useRef(anfang);
  const start = (frisch) => {
    const a0 = anf.current; anf.current = null;
    if (!frisch && a0 && pool.some((o) => o.id === a0.id)) {
      const b0 = sFeedWahl(pool, [a0.id], profil.current, 1);
      setFolge(b0 ? [{ id: a0.id, grund: null }, b0] : [{ id: a0.id, grund: null }]); setIdx(0); setBild(a0.bild || 0); weit.current = 0; tStart.current = performance.now();
      if (rolle.current) rolle.current.scrollTop = 0;
      return;
    }
    let alt = null;
    if (!frisch) { try { alt = JSON.parse(sessionStorage.getItem(S_POS) || "null"); } catch (e) { /* kein Speicher */ } }
    if (alt && alt.key === poolKey && Array.isArray(alt.folge) && alt.folge.length && alt.folge.every((x) => pool.some((o) => o.id === x.id))) {
      setFolge(alt.folge); setIdx(Math.min(alt.idx, alt.folge.length - 1)); setBild(0); weit.current = Math.min(alt.weit || 0, alt.folge.length - 1); tStart.current = performance.now(); sprung.current = Math.min(alt.idx, alt.folge.length - 1);
      return;
    }
    const a = sFeedWahl(pool, [], profil.current, 0);
    const b = a && sFeedWahl(pool, [a.id], profil.current, 1);
    setFolge(a ? (b ? [a, b] : [a]) : []); setIdx(0); setBild(0); weit.current = 0; tStart.current = performance.now();
    if (rolle.current) rolle.current.scrollTop = 0;
  };
  React.useEffect(() => { start(false); }, [poolKey]);
  React.useLayoutEffect(() => { const el = rolle.current; if (sprung.current != null && el && el.children.length > sprung.current) { el.scrollTop = sprung.current * el.clientHeight; sprung.current = null; } });
  React.useEffect(() => { if (!folge.length) return; try { sessionStorage.setItem(S_POS, JSON.stringify({ key: poolKey, folge, idx, weit: weit.current })); } catch (e) { /* kein Speicher */ } }, [folge, idx]);
  React.useEffect(() => { document.documentElement.classList.add("u-feed-an"); return () => document.documentElement.classList.remove("u-feed-an"); }, []);

  /* alles hinter dem weitesten gesehenen Platz neu waehlen (immer genau ein Objekt voraus) */
  const plane = (fl) => { const kopf = fl.slice(0, weit.current + 1); const n = sFeedWahl(pool, kopf.map((x) => x.id), profil.current, kopf.length); return n ? kopf.concat(n) : kopf; };
  const signal = (o, betrag) => { sAttr(o).forEach(([k]) => { profil.current.w[k] = Math.max(-6, Math.min(12, (profil.current.w[k] || 0) + betrag)); }); sProfilSpeichern(profil.current); neuZeichnen(); };
  const wechsel = (i) => {
    const fl = folgeRef.current, vor = idxRef.current, a = fl[vor] && obj(fl[vor].id);
    if (a) {
      const dt = performance.now() - tStart.current, g = profil.current.gesehen, alt = g[a.id] || {};
      if (dt >= 5000 && !alt.lang) signal(a, 1); else if (dt < 1500 && i > vor && !alt.n) signal(a, -0.5);
      g[a.id] = { n: (alt.n || 0) + 1, lang: alt.lang || dt >= 5000 }; sProfilSpeichern(profil.current);
    }
    tStart.current = performance.now(); setIdx(i); setBild(0);
    if (i < fl.length && i > weit.current) weit.current = i;
    if (i >= fl.length - 1) setFolge(plane(fl));
  };
  const onScroll = () => { const el = rolle.current; if (!el || !el.clientHeight) return; const i = Math.round(el.scrollTop / el.clientHeight); if (i !== idxRef.current) wechsel(i); };
  const geh = (d) => { const el = rolle.current; if (el) el.scrollTo({ top: (idxRef.current + d) * el.clientHeight, behavior: S_RUHIG ? "auto" : "smooth" }); };

  const aktiv = folge[idx] ? obj(folge[idx].id) : null;
  const fertig = folge.length >= pool.length;
  const gemerkt = aktiv && profil.current.herz.includes(aktiv.id);
  const herz = () => { if (!aktiv) return; const h = profil.current.herz; if (gemerkt) { profil.current.herz = h.filter((x) => x !== aktiv.id); signal(aktiv, -3); } else { h.push(aktiv.id); signal(aktiv, 3); melde("Gemerkt. Du siehst jetzt mehr davon."); } setFolge(plane(folgeRef.current)); };
  const weniger = () => { if (!aktiv) return; signal(aktiv, -3); melde("Verstanden, weniger davon."); setFolge(plane(folgeRef.current)); setTimeout(() => geh(1), 250); };
  const teilen = async () => { if (!aktiv) return; try { await navigator.clipboard.writeText(sLink(aktiv)); melde("Link kopiert"); } catch (e) { melde(sLink(aktiv)); } };
  /* Detailseite geoeffnet: zaehlt einmal je Objekt als Interesse */
  const oeffne = (o) => { const g = profil.current.gesehen, e = g[o.id] || {}; if (!e.detail) { g[o.id] = { ...e, detail: true }; signal(o, 2); } };

  /* Bilder des aktiven Objekts laufen wie eine Story durch */
  const anzahl = aktiv ? aktiv.bilder.length : 0;
  React.useEffect(() => { if (S_RUHIG || anzahl < 2) return; const t = setTimeout(() => setBild((b) => (b + 1) % anzahl), 3800); return () => clearTimeout(t); }, [idx, bild, anzahl]);
  React.useEffect(() => {
    const t = (e) => {
      if (/input|select|textarea/i.test((e.target.tagName || ""))) return;
      if (e.key === "ArrowDown" || e.key === "PageDown" || e.key === " ") { e.preventDefault(); geh(1); }
      if (e.key === "ArrowUp" || e.key === "PageUp") { e.preventDefault(); geh(-1); }
      if (e.key === "ArrowRight" && anzahl > 1) setBild((b) => (b + 1) % anzahl);
      if (e.key === "ArrowLeft" && anzahl > 1) setBild((b) => (b - 1 + anzahl) % anzahl);
      if (e.key === "Enter" && aktiv && !/^(a|button)$/i.test(e.target.tagName || "")) { oeffne(aktiv); window.open(sLink(aktiv), "_blank"); }
      if (e.key === "Escape") zu();
    };
    document.addEventListener("keydown", t); return () => document.removeEventListener("keydown", t);
  }, [anzahl, aktiv && aktiv.id]);

  const gemerkte = profil.current.herz.map(obj).filter(Boolean);
  const rund = (aktivAn) => ({ width: 48, height: 48, borderRadius: "50%", border: 0, cursor: "pointer", display: "inline-grid", placeItems: "center", background: aktivAn ? "var(--signal)" : "rgba(247,245,241,0.16)", color: aktivAn ? "var(--ink)" : "var(--text-inverse)", backdropFilter: "blur(10px)", WebkitBackdropFilter: "blur(10px)" });
  const hell = "rgba(247,245,241,0.72)";
  const spalte = mob ? "1fr" : `${sSp(3)} minmax(0, 1fr) ${sSp(3)}`;
  const LEISTE = 56, NAV = 78; /* Handy: Hoehe der unteren Leiste und der Navigation der Seite */
  const mAktiv = aktiv ? sMakler(aktiv) : null;

  return (
    <div className="s-feedwurzel" role={mob ? "region" : "dialog"} aria-modal={mob ? undefined : "true"} aria-label="Explore" style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: mob ? 55 : 110, display: "flex", flexDirection: "column", background: "#0B0A09", color: "var(--text-inverse)", animation: S_RUHIG ? "none" : "sDunkel 260ms ease both" }}>
      {/* Desktop: eigener Kopf mit der Wahl Galerie oder Feed (zurueck zur Galerie auch mit Escape).
          Am Handy bleibt die Navigation der Seite sichtbar, unten steht die Leiste. */}
      {!mob && (
        <div style={{ flex: "none", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, padding: "18px 6vw" }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 12, minWidth: 0 }}>
            <span style={{ font: "500 24px/1 " + SG, letterSpacing: "-0.02em" }}>Explore</span>
            <span className="u-label" style={{ fontSize: 10, color: hell, whiteSpace: "nowrap" }}>{pool.length ? Math.min(idx + 1, pool.length) + " von " + pool.length : "0 Objekte"}</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <button type="button" onClick={oeffneFilter} aria-label={"Filter" + (zahlFilter ? ", " + zahlFilter + " aktiv" : "")} style={{ display: "inline-flex", alignItems: "center", gap: 8, height: 44, padding: "0 16px", border: 0, borderRadius: 12, background: "rgba(247,245,241,0.12)", color: "var(--text-inverse)", cursor: "pointer", font: "500 14.5px " + SG }}>
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">{S_FILTER_ICON}</svg>
              Filter{zahlFilter > 0 && <span style={{ minWidth: 20, height: 20, padding: "0 5px", borderRadius: 999, background: "var(--signal)", color: "var(--ink)", display: "inline-grid", placeItems: "center", font: "500 12px " + SG }}>{zahlFilter}</span>}
            </button>
            <div style={{ padding: 4, borderRadius: 16, background: "rgba(247,245,241,0.12)" }}><SAnsichtWahl optionen={S_EXPLORE} label="Galerie oder Feed" wert="feed" setze={(k) => { if (k === "galerie") zu(); }} dunkel hoehe={36} /></div>
          </div>
        </div>
      )}

      <div style={{ position: "relative", flex: 1, minHeight: 0, display: "grid", gridTemplateColumns: spalte, columnGap: 24, padding: mob ? 0 : "0 6vw 28px" }}>
        {/* Links: Lage, Preis im Vergleich, Gemerktes */}
        {!mob && (
          <aside style={{ alignSelf: "center", minWidth: 0 }}>
            {aktiv && <React.Fragment>
              <span className="u-label" style={{ fontSize: 10, color: hell }}>Lage</span>
              <p style={{ margin: "10px 0 0", font: "500 clamp(24px, 2.2vw, 34px)/1.05 " + SG, letterSpacing: "-0.025em", whiteSpace: "nowrap" }}>{aktiv.bez}</p>
              <p style={{ margin: "6px 0 0", font: "400 14.5px " + SG, color: hell }}>{aktiv.plz} Wien, ungefähre Lage</p>
              <div className="s-mini" style={{ position: "relative", marginTop: 16, aspectRatio: "4 / 3", borderRadius: 16, overflow: "hidden", isolation: "isolate", boxShadow: "0 0 0 1px rgba(247,245,241,0.14)" }}>{kartenOk ? <SMiniKarte o={aktiv} /> : <window.KarteGesperrt dunkel klein />}</div>
              <SEinordnung o={aktiv} />
            </React.Fragment>}
            {gemerkte.length > 0 && (
              <div style={{ marginTop: 22, paddingTop: 18, borderTop: "1px solid rgba(247,245,241,0.16)" }}>
                <span className="u-label" style={{ fontSize: 10, color: hell }}>Gemerkt, {gemerkte.length}</span>
                <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                  {gemerkte.slice(-5).map((g) => <a key={g.id} href={sLink(g)} target="_blank" rel="noopener" title={sUeberschrift(g) + ", " + sPreis(g)} aria-label={sUeberschrift(g) + ", " + sPreis(g)} style={{ position: "relative", width: 48, height: 48, flex: "none", borderRadius: 12, overflow: "hidden", background: "rgba(247,245,241,0.1)" }}><img src={sBild(g.img, 256)} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} /></a>)}
                </div>
              </div>
            )}
          </aside>
        )}

        <div style={{ position: "relative", minHeight: 0, display: "flex", justifyContent: "center" }}>
          <div ref={rolle} className="s-feed" onScroll={onScroll} tabIndex={0} aria-label="Objekte, nach oben und unten scrollen" style={{ height: "100%", width: mob ? "100%" : "auto", aspectRatio: mob ? "auto" : "9 / 16", maxWidth: "100%", overflowY: "auto", borderRadius: mob ? 0 : 24, background: "#0B0A09", outline: "none" }}>
            {folge.map((x, i) => { const o = obj(x.id); const nah = Math.abs(i - idx) <= 1; const b = i === idx ? bild : 0; const m = sMakler(o); const hier = i === idx; return (
              <section key={x.id} aria-label={o.t} style={{ position: "relative", height: "100%", scrollSnapAlign: "start", scrollSnapStop: "always", overflow: "hidden", background: "#0B0A09" }}>
                {nah && o.bilder.slice(0, hier ? o.bilder.length : 1).map((u, k) => (
                  <img key={u} src={sBild(u, 1080)} alt={k === 0 ? o.t : ""} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: b === k ? 1 : 0, transition: "opacity 600ms ease", animation: hier && b === k && !S_RUHIG ? "sKen 6s ease-out both" : "none" }} />
                ))}
                <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: mob ? "linear-gradient(180deg, rgba(11,10,9,0.55), rgba(11,10,9,0) 24%, rgba(11,10,9,0) 46%, rgba(11,10,9,0.88))" : "linear-gradient(180deg, rgba(11,10,9,0.5), rgba(11,10,9,0) 22%, rgba(11,10,9,0) 52%, rgba(11,10,9,0.82))" }}></div>
                {hier && o.bilder.length > 1 && (
                  <div aria-hidden="true" style={{ position: "absolute", left: 14, right: 14, top: mob ? NAV + 8 : 12, display: "flex", gap: 4 }}>
                    {o.bilder.map((u, k) => <span key={u} style={{ flex: 1, height: 3, borderRadius: 2, background: "rgba(247,245,241,0.3)", overflow: "hidden" }}><span key={k + "-" + b} style={{ display: "block", height: "100%", background: "var(--paper)", transformOrigin: "left", transform: k < b ? "none" : "scaleX(0)", animation: k === b && !S_RUHIG ? "sLauf 3800ms linear both" : "none" }}></span></span>)}
                  </div>
                )}
                {hier && o.bilder.length > 1 && <React.Fragment>
                  <button type="button" aria-label="Vorheriges Bild" onClick={() => setBild((v) => (v - 1 + o.bilder.length) % o.bilder.length)} style={{ position: "absolute", left: 0, top: "16%", bottom: "42%", width: "30%", border: 0, background: "none", cursor: "w-resize" }}></button>
                  <button type="button" aria-label="Nächstes Bild" onClick={() => setBild((v) => (v + 1) % o.bilder.length)} style={{ position: "absolute", right: mob ? 70 : 0, top: "16%", bottom: "42%", width: "30%", border: 0, background: "none", cursor: "e-resize" }}></button>
                </React.Fragment>}
                <span style={{ position: "absolute", left: 14, top: mob ? NAV + 24 : 28, display: "flex", gap: 6 }}>
                  <span className="u-label" style={sTag("rgba(253,252,250,0.94)", "var(--ink)")}>{o.miete ? "Zur Miete" : "Zum Verkauf"}</span>
                  {x.grund && <span className="u-label" style={sTag(x.grund === "Zum Entdecken" ? "rgba(11,10,9,0.6)" : "var(--signal)", x.grund === "Zum Entdecken" ? "var(--paper)" : "var(--ink)")}>{x.grund}</span>}
                </span>
                {/* Desktop: Makler oben rechts im Bild, wie auf den Karten */}
                {!mob && m && <SMarke m={m} oben={24} rechts={14} />}
                {/* Der ganze Textblock fuehrt auf die Detailseite: am Handy im selben Fenster (zurueck landet man wieder hier),
                    am Desktop in einem neuen Reiter */}
                <a href={sLink(o)} target={mob ? undefined : "_blank"} rel={mob ? undefined : "noopener"} onClick={() => oeffne(o)} aria-label={"Objekt ansehen: " + o.t} style={{ position: "absolute", left: mob ? 16 : 18, right: mob ? 78 : 18, bottom: mob ? LEISTE + 22 : 20, display: "block", textDecoration: "none", color: "var(--text-inverse)" }}>
                  <div style={{ font: "500 clamp(26px, 3.4vh, 34px)/1.05 " + SG, letterSpacing: "-0.025em", whiteSpace: "nowrap" }}>{sPreis(o)}{o.miete && <span style={{ font: "400 15px " + SG, letterSpacing: 0, color: "rgba(247,245,241,0.84)" }}> pro Monat</span>}</div>
                  <div style={{ marginTop: 8, font: "500 17px/1.25 " + SG }}>{sUeberschrift(o)}</div>
                  <div style={{ marginTop: 4, font: "400 14.5px/1.4 " + SG, color: "rgba(247,245,241,0.84)" }}>{sFakten(o)}</div>
                  {mob && <p className="s-klemm2" style={{ margin: "8px 0 0", font: "400 13.5px/1.45 " + SG, color: "rgba(247,245,241,0.72)" }}>{o.t}</p>}
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 8, height: 44, marginTop: 14, padding: "0 20px", borderRadius: 999, background: "var(--paper)", color: "var(--ink)", font: "500 15px " + SG }}>Objekt ansehen <span aria-hidden="true" style={{ font: "13px " + SG }}>→</span></span>
                </a>
                {/* Handy: Aktionen rechts am Rand, oben der Makler */}
                {mob && hier && (
                  <div style={{ position: "absolute", right: 12, bottom: LEISTE + 24, display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
                    {m && (m.url
                      ? <a href={m.url} aria-label={m.name + ", betreut dieses Objekt. Profil ansehen"} style={{ display: "block", borderRadius: "50%", boxShadow: "0 0 0 2px rgba(253,252,250,0.95)" }}><SKreis m={m} size={48} /></a>
                      : <span title={m.name} style={{ display: "block", borderRadius: "50%", boxShadow: "0 0 0 2px rgba(253,252,250,0.95)" }}><SKreis m={m} size={48} /></span>)}
                    <button type="button" aria-label={gemerkt ? "Nicht mehr merken" : "Merken"} aria-pressed={!!gemerkt} onClick={herz} style={rund(gemerkt)}><SIcon d={S_HERZ} fuell={gemerkt} /></button>
                    <button type="button" aria-label="Weniger davon" onClick={weniger} style={rund(false)}><SIcon d={S_WENIGER} /></button>
                    <button type="button" aria-label="Link kopieren" onClick={teilen} style={rund(false)}><SIcon d={S_KETTE} /></button>
                  </div>
                )}
              </section>); })}
            {fertig && (
              <section style={{ height: "100%", scrollSnapAlign: "start", display: "flex", flexDirection: "column", justifyContent: "center", padding: mob ? `0 24px ${LEISTE}px` : "0 28px", background: "#0B0A09" }}>
                <p style={{ margin: 0, font: "500 28px/1.1 " + SG, letterSpacing: "-0.02em" }}>{pool.length ? "Das waren alle " + pool.length + "." : "Kein Objekt passt zu diesen Filtern."}</p>
                <p style={{ margin: "12px 0 22px", font: "400 15.5px/1.6 " + SG, color: hell }}>{pool.length ? "Neue Objekte erscheinen hier zuerst. Du kannst von vorn beginnen oder die Filter öffnen." : "Lockere einen Filter, dann geht es weiter."}</p>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  {pool.length > 0 && <button type="button" onClick={() => { profil.current.gesehen = {}; sProfilSpeichern(profil.current); start(true); }} style={{ height: 44, padding: "0 20px", border: 0, borderRadius: 999, background: "var(--paper)", color: "var(--ink)", cursor: "pointer", font: "500 15px " + SG }}>Von vorn</button>}
                  <button type="button" onClick={oeffneFilter} style={{ height: 44, padding: "0 20px", borderRadius: 999, border: "1px solid rgba(247,245,241,0.4)", background: "none", color: "var(--text-inverse)", cursor: "pointer", font: "500 15px " + SG }}>Filter öffnen</button>
                </div>
              </section>
            )}
          </div>
        </div>

        {/* Rechts: das Objekt in Worten, Makler, Aktionen */}
        {!mob && (
          <aside style={{ alignSelf: "center", minWidth: 0 }}>
            {aktiv ? (
              <React.Fragment>
                <div style={{ font: "500 clamp(28px, 2.6vw, 40px)/1.02 " + SG, letterSpacing: "-0.03em", whiteSpace: "nowrap" }}>{sPreis(aktiv)}</div>
                <div style={{ marginTop: 6, font: "400 14.5px " + SG, color: hell }}>{aktiv.miete ? "Gesamtmiete pro Monat" : aktiv.projekt ? "Projekt mit mehreren Einheiten" : aktiv.preis != null ? "Kaufpreis" : ""}</div>
                <div style={{ marginTop: 18, font: "500 19px/1.25 " + SG }}>{sUeberschrift(aktiv)}</div>
                <div style={{ marginTop: 4, font: "400 15px/1.5 " + SG, color: hell }}>{sFakten(aktiv)}</div>
                <p className="s-klemm3" style={{ margin: "12px 0 0", font: "400 14px/1.5 " + SG, color: hell }}>{aktiv.t}</p>
                {aktiv.m.length > 0 && <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 16 }}>{aktiv.m.map((mm) => <span key={mm} style={{ height: 30, padding: "0 12px", borderRadius: 999, display: "inline-flex", alignItems: "center", boxShadow: "inset 0 0 0 1px rgba(247,245,241,0.3)", font: "500 13px " + SG }}>{mm}</span>)}</div>}
                {mAktiv && (
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 20, paddingTop: 18, borderTop: "1px solid rgba(247,245,241,0.16)" }}>
                    <SKreis m={mAktiv} size={44} />
                    <span style={{ minWidth: 0 }}>
                      <span style={{ display: "block", font: "400 13.5px " + SG, color: hell }}>Dein Makler</span>
                      {mAktiv.url ? <a href={mAktiv.url} style={{ display: "block", font: "500 16px " + SG, color: "var(--text-inverse)", whiteSpace: "nowrap", textDecoration: "underline", textUnderlineOffset: 4, textDecorationColor: "rgba(247,245,241,0.4)" }}>{mAktiv.name}</a> : <span style={{ display: "block", font: "500 16px " + SG, whiteSpace: "nowrap" }}>{mAktiv.name}</span>}
                    </span>
                  </div>
                )}
                <div style={{ display: "flex", gap: 10, marginTop: 22 }}>
                  <button type="button" aria-label={gemerkt ? "Nicht mehr merken" : "Merken"} title="Merken, mehr davon" aria-pressed={!!gemerkt} onClick={herz} style={rund(gemerkt)}><SIcon d={S_HERZ} fuell={gemerkt} /></button>
                  <button type="button" aria-label="Weniger davon" title="Weniger davon" onClick={weniger} style={rund(false)}><SIcon d={S_WENIGER} /></button>
                  <button type="button" aria-label="Link kopieren" title="Link kopieren" onClick={teilen} style={rund(false)}><SIcon d={S_KETTE} /></button>
                </div>
                <div style={{ marginTop: 18 }}><SBtn variant="signal" size="lg" knob onClick={() => { oeffne(aktiv); window.open(sLink(aktiv), "_blank"); }}>Objekt ansehen</SBtn></div>
                <div style={{ display: "flex", gap: 8, marginTop: 26 }}>
                  <button type="button" aria-label="Vorheriges Objekt" onClick={() => geh(-1)} disabled={idx === 0} style={{ ...rund(false), opacity: idx === 0 ? 0.35 : 1, font: "17px " + SG }}>↑</button>
                  <button type="button" aria-label="Nächstes Objekt" onClick={() => geh(1)} style={{ ...rund(false), font: "17px " + SG }}>↓</button>
                  <span style={{ alignSelf: "center", marginLeft: 6, font: "400 13.5px " + SG, color: hell }}>Pfeiltasten, Enter öffnet das Objekt</span>
                </div>
              </React.Fragment>
            ) : null}
          </aside>
        )}
        {mob && <SFeedLeiste zu={zu} oeffneFilter={oeffneFilter} zahlFilter={zahlFilter} />}
      </div>
      {meldung && <div role="status" style={{ position: "absolute", left: 0, right: 0, margin: "0 auto", bottom: mob ? LEISTE + 150 : 34, width: "max-content", maxWidth: "86vw", zIndex: 4, padding: "13px 20px", borderRadius: 999, background: "var(--paper)", color: "var(--ink)", font: "500 14.5px " + SG, animation: S_RUHIG ? "none" : `sAuf 220ms ${S_KURVE} both` }}>{meldung}</div>}
    </div>
  );
}

/* ---------- Explore, Ansicht Galerie: Bildermosaik wie die Explore-Seite von Instagram, endlos ----------
   Vorgabe Daniel, 04.12.2026: Explore hat zwei Ansichten zum Hin- und Herwechseln, eine Explore-Seite wie bei Instagram,
   die endlos weitergeht, und den Feed.
   Vorbilder: Instagram Explore (drei Spalten, hochformatige Kacheln, dazwischen hohe Kacheln ueber zwei Reihen an wechselnden
   Stellen), Pinterest (endloses Raster, Tippen oeffnet das Bild ueber dem Raster, das Raster bleibt stehen und
   behaelt die Stelle), Apple Fotos (Bild zuerst, in Ruhe kein Text).
   Jede Kachel ist ein Bild eines Objekts. Reihenfolge nach derselben Lernlogik wie der Feed (sFeedWahl): zuerst das
   Titelbild jedes Objekts in der Reihenfolge, die zum Profil passt, dann die zweiten Bilder und so weiter. Sind alle Bilder
   gezeigt, steht eine Kachel "Alle Bilder gesehen" im Raster und es geht mit einer neuen Runde weiter, neu gemischt nach dem
   inzwischen gelernten Profil. So endet die Galerie nie, ohne etwas vorzutaeuschen.
   Tippen oeffnet den Feed bei genau diesem Objekt und Bild und zaehlt als Interesse (+1). Am Schreibtisch zeigt das
   Ueberfahren oder der Tastaturfokus Preis, Bezeichnung und den Makler im Bild.
   Raster: am Schreibtisch vier Spalten auf der Breite des Seitenrasters (unter 1100 Pixel drei Spalten), 4 Pixel Abstand,
   aussen 12 Pixel Rundung. Am Handy drei Spalten randlos mit 2 Pixel Abstand wie bei Instagram. Bis 04.12.2026 mittags
   standen die Kacheln am Schreibtisch mit 24 Pixel Abstand und runden Ecken, enger wirkt es wie Instagram (Wahl Daniel).
   Die Verteilung der Groessen steht bei sGalerieGroessen (unregelmaessig, dicht gepackt). */
function sGalerieRunde(pool, profil, runde) {
  const rang = [], schon = [];
  for (let i = 0; i < pool.length; i++) { const x = sFeedWahl(pool, schon, profil, i + runde); if (!x) break; schon.push(x.id); rang.push(pool.find((o) => o.id === x.id)); }
  if (!rang.length) return [];
  const dreh = (a, k) => { const s = k % a.length; return a.slice(s).concat(a.slice(0, s)); };
  const basis = runde ? dreh(rang, runde * 5) : rang;
  const max = Math.max(...basis.map((o) => o.bilder.length));
  const out = [];
  for (let b = 0; b < max; b++) dreh(basis, b * 3).forEach((o) => { if (o.bilder[b]) out.push({ o, b, runde, k: runde + "-" + o.id + "-" + b }); });
  return out;
}
/* Kachel der Galerie (Stand 04.12.2026, naeher an Instagram, Vorgabe Daniel: "mir gehts vor allem um die Galerie"):
   ohne runde Ecken, fast ohne Abstand. Oben rechts ein kleines Symbol wie bei Instagram: Bildfolge (grosse Kachel),
   Projekt, oder mehrere Bilder. Grosse Kacheln laufen wie Reels: solange sie zu sehen sind, zeigen sie die Bilder des
   Objekts nacheinander (weiche Ueberblendung, langsamer Zoom), bei reduzierter Bewegung nur ein Bild.
   Schreibtisch: beim Ueberfahren oder Tastaturfokus eine dunkle Flaeche mit den Werten in der Mitte (Preis, darunter
   Zimmer und Flaeche mit Symbol), wie bei Instagram die Zahlen mit Symbol. Keine erfundenen Zahlen (keine Likes). */
const S_SYM_FOLGE = <React.Fragment><rect x="3" y="3" width="14" height="14" rx="3.2" /><path d="M8.6 7.4v5.2l4.3-2.6z" fill="currentColor" stroke="none" /></React.Fragment>;
const S_SYM_PROJEKT = <React.Fragment><path d="M3.5 17V7.5L10 3l6.5 4.5V17" /><path d="M8 17v-4h4v4M7.5 9.5h.01M12.5 9.5h.01" /></React.Fragment>;
const S_SYM_MEHR = <React.Fragment><rect x="6" y="6" width="11" height="11" rx="2.2" /><path d="M3 13.5V5a2 2 0 0 1 2-2h8.5" /></React.Fragment>;
const S_SYM_ZIMMER = <React.Fragment><path d="M3 16.5h14M5 16.5V4.5h7v12" /><path d="M12 6.5h3v10M9.6 10.5h.01" strokeWidth="2.2" /></React.Fragment>;
const S_SYM_FLAECHE = <React.Fragment><path d="M3.5 7.5v-4h4M16.5 7.5v-4h-4M3.5 12.5v4h4M16.5 12.5v4h-4" /></React.Fragment>;
function SGalerieKachel({ x, gross, riesig, mob, oeffne, stil, fehlt }) {
  const [h, setH] = React.useState(false);
  const { o, b } = x;
  const zeig = h && !mob;
  /* grosse Kachel: Bildfolge, solange sichtbar */
  const ref = React.useRef(null);
  const [weg, setWeg] = React.useState([]); /* Bilder der Folge, die nicht laden, werden uebersprungen */
  const folge = (gross ? o.bilder.slice(b).concat(o.bilder.slice(0, b)) : [o.bilder[b]]).filter((u) => !weg.includes(u));
  const [k0, setK] = React.useState(0);
  const k = folge.length ? k0 % folge.length : 0;
  const [sicht, setSicht] = React.useState(false);
  React.useEffect(() => {
    if (!gross || S_RUHIG || folge.length < 2 || !ref.current || !window.IntersectionObserver) return;
    const io = new IntersectionObserver((e) => setSicht(e[0].isIntersecting), { threshold: 0.5 }); io.observe(ref.current); return () => io.disconnect();
  }, [gross]);
  React.useEffect(() => { if (!sicht) return; const t = setInterval(() => setK((v) => (v + 1) % folge.length), 2600); return () => clearInterval(t); }, [sicht, folge.length]);
  const breite = mob ? (gross ? 640 : 384) : (riesig ? 1920 : gross ? 1200 : 640);
  const sym = gross && folge.length > 1 ? S_SYM_FOLGE : o.projekt ? S_SYM_PROJEKT : o.bilder.length > 1 ? S_SYM_MEHR : null;
  const symName = gross && folge.length > 1 ? "Bildfolge" : o.projekt ? "Projekt" : o.bilder.length > 1 ? o.bilder.length + " Bilder" : "";
  const werte = [o.zi ? [S_SYM_ZIMMER, String(o.zi).replace(".", ",") + " Zi."] : null, o.qm ? [S_SYM_FLAECHE, sQm(o.qm)] : null, o.projekt && o.frei != null ? [S_SYM_PROJEKT, o.frei + " frei"] : null].filter(Boolean).slice(0, 2);
  return (
    <button ref={ref} type="button" onClick={() => oeffne(o, gross ? o.bilder.indexOf(folge[k]) : b)} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)} onFocus={() => setH(true)} onBlur={() => setH(false)}
      aria-label={sUeberschrift(o) + ", " + sPreis(o) + (symName ? ", " + symName : "") + ". Im Feed ansehen"} className="s-kachel"
      style={{ ...stil, position: "relative", display: "block", width: "100%", height: "100%", minWidth: 0, padding: 0, border: 0, borderRadius: 0, overflow: "hidden", isolation: "isolate", background: "var(--paper-2)", cursor: "pointer", textAlign: "left" }}>
      {folge.map((u, j) => (j === k || (sicht && j === (k + 1) % folge.length) || j === 0) && (
        <img key={u} src={sBild(u, breite)} alt="" loading="lazy" decoding="async" onError={() => { setWeg((w) => w.concat(u)); fehlt(u); }}
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: j === k ? 1 : 0, transform: zeig ? "scale(1.04)" : "none", transition: `opacity 700ms ease, transform 800ms ${S_KURVE}`, animation: gross && j === k && !S_RUHIG ? "sKen 5.2s ease-out both" : "none" }} />
      ))}
      {sym && <svg aria-hidden="true" width={mob ? 18 : 22} height={mob ? 18 : 22} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" style={{ position: "absolute", top: mob ? 7 : 12, right: mob ? 7 : 12, zIndex: 2, color: "#FDFCFA", filter: "drop-shadow(0 1px 3px rgba(11,10,9,0.5))" }}>{sym}</svg>}
      {!mob && <span aria-hidden="true" style={{ position: "absolute", inset: 0, zIndex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10, padding: 16, background: "rgba(11,10,9,0.42)", color: "var(--text-inverse)", opacity: zeig ? 1 : 0, transition: `opacity 300ms ${S_KURVE}` }}>
        <span style={{ font: "500 20px/1.1 " + SG, letterSpacing: "-0.015em", whiteSpace: "nowrap" }}>{sPreis(o)}{o.miete && <span style={{ font: "400 14px " + SG }}> pro Monat</span>}</span>
        {werte.length > 0 && <span style={{ display: "flex", gap: 18, font: "500 15px " + SG, whiteSpace: "nowrap" }}>
          {werte.map(([s, t]) => <span key={t} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{s}</svg>{t}</span>)}
        </span>}
      </span>}
    </button>
  );
}
/* Unregelmaessiges Raster wie bei Instagram (Vorgabe Daniel, 04.12.2026: "muss noch viel unregelmaessiger sein"):
   Jede Kachel bekommt eine Groesse, klein (1 mal 1), hoch (1 mal 2) oder gross (2 mal 2, nur am Schreibtisch), fest aus ihrem
   Schluessel abgeleitet, damit beim Nachladen nichts springt. Nach einer hohen oder grossen Kachel folgen ein bis drei kleine.
   Das Raster packt dicht (grid-auto-flow: dense), so stehen die hohen Kacheln mal links, mal mittig, mal rechts.
   Am Handy immer genau drei Spalten (Vorgabe Daniel), dort nur kleine und hohe Kacheln. */
const sHash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0) / 4294967296; };
function sGalerieGroessen(liste, mob) {
  let pause = 0;
  return liste.map((x, i) => {
    if (x.ende) return "k";
    if (pause > 0) { pause--; return "k"; }
    const r = sHash(x.k);
    const g = i === 0 ? (mob ? "h" : "g") : !mob && r < 0.08 ? "g" : r < (mob ? 0.3 : 0.32) ? "h" : "k";
    if (g !== "k") pause = (g === "g" ? 2 : 1) + Math.floor(sHash(x.k + "p") * 3);
    return g;
  });
}
function SGalerie({ pool, mob, spalten, oeffne }) {
  const poolKey = pool.map((o) => o.id).join(",");
  const SCHUB = spalten * 6;
  const [stand, setStand] = React.useState({ key: "", liste: [], runde: 0 });
  const [menge, setMenge] = React.useState(SCHUB * 2);
  /* Bilder, die die Plattform nicht mehr ausliefert (zum Beispiel 404), fallen aus dem Raster, statt eine leere Kachel zu zeigen */
  const [kaputt, setKaputt] = React.useState(() => new Set());
  const fehlt = (u) => setKaputt((s) => { if (s.has(u)) return s; const n = new Set(s); n.add(u); return n; });
  React.useEffect(() => { setStand({ key: poolKey, liste: sGalerieRunde(pool, sProfilLaden(), 0), runde: 0 }); setMenge(SCHUB * 2); }, [poolKey]);
  /* endlos: reicht die Liste nicht, kommt die naechste Runde dazu, mit dem inzwischen gelernten Profil */
  React.useEffect(() => {
    if (stand.key !== poolKey || !stand.liste.length || menge <= stand.liste.length) return;
    const r = stand.runde + 1;
    setStand((s) => ({ ...s, liste: s.liste.concat([{ ende: true, runde: r, k: "ende-" + r, anzahl: s.liste.filter((x) => x.runde === s.runde && !x.ende).length }], sGalerieRunde(pool, sProfilLaden(), r)), runde: r }));
  }, [menge, stand]);
  /* Nachladen, sobald das Ende naeher als gut zwei Bildschirmhoehen ist (auch direkt nach dem Nachladen pruefen) */
  const ende = React.useRef(null);
  const pruefe = () => { const el = ende.current; if (el && el.getBoundingClientRect().top < window.innerHeight * 2.2) setMenge((m) => (m < stand.liste.length + SCHUB * 2 ? m + SCHUB : m)); };
  React.useEffect(() => { let raf = 0; const on = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; pruefe(); }); }; addEventListener("scroll", on, { passive: true }); addEventListener("resize", on); return () => { removeEventListener("scroll", on); removeEventListener("resize", on); if (raf) cancelAnimationFrame(raf); }; });
  React.useEffect(() => { const t = setTimeout(pruefe, 60); return () => clearTimeout(t); }, [menge, stand.liste.length]);
  /* Reihenhoehe aus der Spaltenbreite (Kacheln im Format 4:5), damit hohe und grosse Kacheln genau zwei Reihen fuellen */
  const GAP = mob ? 2 : 4;
  const raster = React.useRef(null);
  const [reihe, setReihe] = React.useState(0);
  React.useLayoutEffect(() => {
    const el = raster.current; if (!el) return;
    const miss = () => { const w = el.clientWidth; setReihe(Math.round(((w - GAP * (spalten - 1)) / spalten) * 1.25)); };
    miss(); if (!window.ResizeObserver) return; const ro = new ResizeObserver(miss); ro.observe(el); return () => ro.disconnect();
  }, [spalten, GAP]);

  const sicht = stand.liste.filter((x) => x.ende || !kaputt.has(x.o.bilder[x.b])).slice(0, menge);
  const groessen = sGalerieGroessen(sicht, mob);
  return (
    <div>
      <div ref={raster} role="list" aria-label="Galerie" style={{ display: "grid", gridTemplateColumns: `repeat(${spalten}, minmax(0, 1fr))`, gridAutoRows: reihe ? reihe + "px" : "auto", gridAutoFlow: "row dense", gap: GAP, borderRadius: mob ? 0 : 12, overflow: "hidden" }}>
        {sicht.map((x, i) => { const g = groessen[i]; const stil = g === "g" ? { gridColumn: "span 2", gridRow: "span 2" } : g === "h" ? { gridRow: "span 2" } : {}; return x.ende ? (
          <div key={x.k} role="listitem" style={{ ...stil, minWidth: 0, minHeight: reihe ? 0 : undefined, aspectRatio: reihe ? "auto" : "4 / 5", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: mob ? 12 : 24, boxSizing: "border-box", overflow: "hidden", background: "var(--paper-2)" }}>
            <span className="u-label" style={{ fontSize: mob ? 9 : 10, color: "var(--text-muted)" }}>Runde {x.runde + 1}</span>
            <span style={{ marginTop: mob ? 6 : 10, font: `500 ${mob ? 14 : 22}px/1.15 ` + SG, letterSpacing: "-0.015em", color: "var(--ink)", textWrap: "balance" }}>Alle {x.anzahl} Bilder gesehen.</span>
            {!mob && spalten > 3 && <span style={{ marginTop: 8, font: "400 14.5px/1.5 " + SG, color: "var(--text-muted)", textWrap: "pretty" }}>Es geht weiter, neu gemischt nach dem, was dir gefällt.</span>}
          </div>
        ) : (
          <div key={x.k} role="listitem" style={{ ...stil, minWidth: 0, minHeight: 0, display: "grid", aspectRatio: reihe ? "auto" : (g === "k" ? "4 / 5" : "auto") }}><SGalerieKachel x={x} gross={g !== "k"} riesig={g === "g"} mob={mob} oeffne={oeffne} stil={{}} fehlt={fehlt} /></div>
        ); })}
      </div>
      <div ref={ende} aria-hidden="true" style={{ height: 1 }}></div>
    </div>
  );
}

/* ---------- Explore, Feed Version 2: Beitraege wie bei Instagram (Vorschau mit ?feed=2) ----------
   Vorgabe Daniel, 04.12.2026: "den Feed gerne in einer Version zwei herzeigen". Version 1 (ein Objekt je Bildschirm,
   dunkel) bleibt der Standard. Version 2 zeigt jedes Objekt wie einen Instagram-Beitrag, untereinander, frei scrollbar:
   Kopf: der Makler wie ein Konto (Portraet im orangen Ring, Name, darunter der Bezirk wie eine Ortsangabe).
   Bild: 4:5, weitere Bilder durch Wischen, Zaehler oben rechts, Punkte in der Zeile darunter. Doppeltippen = Gefaellt mir.
   Zeile: Herz (Gefaellt mir, Explore zeigt mehr davon), Sprechblase (Frage an den Makler, oeffnet die Objektseite),
   Papierflieger (Link kopieren), rechts Lesezeichen (Merken).
   Darunter Preis, ein Text wie eine Bildunterschrift (Name fett, Bezeichnung, Eckdaten), "Objekt ansehen" und in kleinen
   Versalien Kauf oder Miete wie die Zeitangabe bei Instagram. Keine Likes, Kommentare oder Aufrufe: die Zahlen gibt es nicht.
   Lernt wie Version 1: Gefaellt mir +3, Merken +2, Objektseite geoeffnet +2, mindestens 5 Sekunden im Bild +1. */
const S_BLASE = <path d="M10 3.6c3.9 0 7 2.6 7 5.8s-3.1 5.8-7 5.8c-.95 0-1.85-.15-2.7-.43L3.6 16.4l1.1-3.3C3.6 12.1 3 10.8 3 9.4 3 6.2 6.1 3.6 10 3.6z" />;
const S_FLIEGER = <path d="M17.2 2.8L8.6 11.4M17.2 2.8l-5.4 14.4-3.2-5.8-5.8-3.2z" />;
const S_ZEICHEN = <path d="M5.6 3.4h8.8v13.2L10 13.4l-4.4 3.2z" />;
function SBeitrag({ o, start, grund, profil, signal, melde, mob }) {
  const m = sMakler(o);
  const [bi, setBi] = React.useState(start || 0);
  const [pop, setPop] = React.useState(0);
  const track = React.useRef(null), art = React.useRef(null), klick = React.useRef(0);
  const gef = profil.gefaellt.includes(o.id), gem = profil.herz.includes(o.id);
  React.useLayoutEffect(() => { const el = track.current; if (el && start) el.scrollLeft = start * el.clientWidth; }, []);
  /* mindestens 5 Sekunden zur Haelfte im Bild: +1 (einmal je Objekt) */
  React.useEffect(() => {
    if (!art.current || !window.IntersectionObserver) return; let t = 0;
    const io = new IntersectionObserver((e) => { clearTimeout(t); if (e[0].isIntersecting) t = setTimeout(() => { const g = profil.gesehen[o.id] || {}; if (!g.lang) { profil.gesehen[o.id] = { ...g, lang: true }; signal(o, 1); } }, 5000); }, { threshold: 0.5 });
    io.observe(art.current); return () => { clearTimeout(t); io.disconnect(); };
  }, []);
  const gefaellt = (an) => { if (an && gef) return; if (gef) { profil.gefaellt = profil.gefaellt.filter((x) => x !== o.id); signal(o, -3); } else { profil.gefaellt.push(o.id); signal(o, 3); melde("Gefällt dir. Explore zeigt mehr davon."); } };
  const merken = () => { if (gem) { profil.herz = profil.herz.filter((x) => x !== o.id); signal(o, -2); melde("Nicht mehr gemerkt"); } else { profil.herz.push(o.id); signal(o, 2); melde("Gemerkt"); } };
  const oeffne = () => { const g = profil.gesehen[o.id] || {}; if (!g.detail) { profil.gesehen[o.id] = { ...g, detail: true }; signal(o, 2); } };
  const teilen = async () => { try { await navigator.clipboard.writeText(sLink(o)); melde("Link kopiert"); } catch (e) { melde(sLink(o)); } };
  const tipp = () => { const jetzt = performance.now(); if (jetzt - klick.current < 320) { gefaellt(true); setPop((p) => p + 1); klick.current = 0; } else klick.current = jetzt; };
  const geh = (d) => { const el = track.current; if (el) el.scrollTo({ left: (bi + d) * el.clientWidth, behavior: S_RUHIG ? "auto" : "smooth" }); };
  const ort = /^1\d\d0$/.test(o.plz) ? o.bez + ", Wien" : o.bez;
  const knopf = { width: 44, height: 44, display: "inline-grid", placeItems: "center", padding: 0, border: 0, background: "none", cursor: "pointer", color: "var(--ink)" };
  const ikon = (d, fuell, farbe) => <svg aria-hidden="true" width="26" height="26" viewBox="0 0 20 20" fill={fuell ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: farbe }}>{d}</svg>;
  const pfeil = (d) => <button type="button" aria-label={d < 0 ? "Vorheriges Bild" : "Nächstes Bild"} onClick={() => geh(d)} className="s-bpfeil" style={{ position: "absolute", top: "50%", [d < 0 ? "left" : "right"]: 12, transform: "translateY(-50%)", width: 32, height: 32, borderRadius: "50%", border: 0, background: "rgba(253,252,250,0.88)", color: "var(--ink)", cursor: "pointer", display: "grid", placeItems: "center", font: "14px " + SG, boxShadow: "0 2px 8px rgba(11,10,9,0.2)" }}>{d < 0 ? "‹" : "›"}</button>;
  return (
    <article ref={art} aria-label={sUeberschrift(o) + ", " + sPreis(o)} style={{ paddingBottom: mob ? 22 : 28, marginBottom: mob ? 8 : 20, borderBottom: "1px solid var(--hairline-dark)" }}>
      {/* Kopf: der Makler wie ein Konto */}
      <header style={{ display: "flex", alignItems: "center", gap: 10, padding: mob ? "10px 14px" : "12px 0" }}>
        <span style={{ flex: "none", padding: 2, borderRadius: "50%", background: "var(--signal)" }}><span style={{ display: "block", padding: 2, borderRadius: "50%", background: "var(--paper)" }}>{m ? <SKreis m={m} size={34} /> : <span style={{ width: 34, height: 34, borderRadius: "50%", display: "grid", placeItems: "center", background: "var(--ink)", color: "var(--paper)", font: "500 11px " + SG }}>U</span>}</span></span>
        <span style={{ minWidth: 0, lineHeight: 1.25 }}>
          {m && m.url ? <a href={m.url} style={{ display: "block", font: "500 14.5px " + SG, color: "var(--ink)", textDecoration: "none", whiteSpace: "nowrap" }}>{m.name}</a> : <span style={{ display: "block", font: "500 14.5px " + SG, color: "var(--ink)", whiteSpace: "nowrap" }}>{m ? m.name : "UNIO"}</span>}
          <span style={{ display: "block", font: "400 13px " + SG, color: "var(--text-muted)", whiteSpace: "nowrap" }}>{ort}</span>
        </span>
        {grund && <span className="u-label" style={{ flex: "0 1 auto", minWidth: 0, marginLeft: "auto", fontSize: 9.5, color: grund === "Zum Entdecken" ? "var(--text-muted)" : "var(--signal-deep)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{grund}</span>}
      </header>
      {/* Bild: wischen fuer weitere Bilder, doppeltippen fuer Gefaellt mir */}
      <div className="s-bbild" style={{ position: "relative", borderRadius: mob ? 0 : 8, overflow: "hidden", background: "var(--paper-2)" }}>
        <div ref={track} className="s-reihe" onClick={tipp} onScroll={(e) => { const el = e.currentTarget; const i = Math.round(el.scrollLeft / el.clientWidth); if (i !== bi) setBi(i); }}
          style={{ display: "flex", aspectRatio: "4 / 5", overflowX: "auto", overflowY: "hidden", scrollSnapType: "x mandatory", cursor: "pointer" }}>
          {o.bilder.map((u, k) => <img key={u} src={sBild(u, mob ? 828 : 1080)} alt={k === 0 ? sUeberschrift(o) : ""} loading={Math.abs(k - (start || 0)) <= 1 ? "eager" : "lazy"} decoding="async" style={{ flex: "none", width: "100%", height: "100%", objectFit: "cover", scrollSnapAlign: "start" }} />)}
        </div>
        {o.bilder.length > 1 && <span aria-hidden="true" style={{ position: "absolute", top: 12, right: 12, padding: "4px 9px", borderRadius: 999, background: "rgba(11,10,9,0.62)", color: "var(--text-inverse)", font: "500 12px " + SG, fontVariantNumeric: "tabular-nums" }}>{bi + 1}/{o.bilder.length}</span>}
        {!mob && o.bilder.length > 1 && bi > 0 && pfeil(-1)}
        {!mob && o.bilder.length > 1 && bi < o.bilder.length - 1 && pfeil(1)}
        {pop > 0 && !S_RUHIG && <svg key={pop} aria-hidden="true" width="96" height="96" viewBox="0 0 20 20" style={{ position: "absolute", left: "50%", top: "50%", margin: "-48px 0 0 -48px", color: "var(--paper)", filter: "drop-shadow(0 4px 18px rgba(11,10,9,0.35))", animation: "sPop 900ms " + S_KURVE + " both", pointerEvents: "none" }} fill="currentColor">{S_HERZ}</svg>}
      </div>
      {/* Zeile: Gefaellt mir, Frage, Teilen, Punkte, Merken */}
      <div style={{ position: "relative", display: "flex", alignItems: "center", padding: mob ? "4px 4px 0" : "6px 0 0", margin: mob ? 0 : "0 -10px" }}>
        <button type="button" aria-label={gef ? "Gefällt mir nicht mehr" : "Gefällt mir"} aria-pressed={gef} onClick={() => gefaellt(false)} style={knopf}>{ikon(S_HERZ, gef, gef ? "var(--signal)" : undefined)}</button>
        <a href={sLink(o)} target={mob ? undefined : "_blank"} rel={mob ? undefined : "noopener"} onClick={oeffne} aria-label={"Frage an " + (m ? m.name.split(" ")[0] : "UNIO") + " stellen"} style={knopf}>{ikon(S_BLASE)}</a>
        <button type="button" aria-label="Link kopieren" onClick={teilen} style={knopf}>{ikon(S_FLIEGER)}</button>
        {o.bilder.length > 1 && <span aria-hidden="true" style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -25%)", display: "flex", gap: 4 }}>{o.bilder.map((u, k) => <span key={u} style={{ width: 6, height: 6, borderRadius: "50%", background: k === bi ? "var(--signal)" : "rgba(11,10,9,0.2)", transition: "background 200ms ease" }}></span>)}</span>}
        <button type="button" aria-label={gem ? "Nicht mehr merken" : "Merken"} aria-pressed={gem} onClick={merken} style={{ ...knopf, marginLeft: "auto" }}>{ikon(S_ZEICHEN, gem)}</button>
      </div>
      {/* Text wie eine Bildunterschrift */}
      <div style={{ padding: mob ? "0 14px" : 0 }}>
        <div style={{ marginTop: 4, font: "500 16px " + SG, color: "var(--ink)", whiteSpace: "nowrap" }}>{sPreis(o)}{o.miete && <span style={{ font: "400 14px " + SG, color: "var(--text-muted)" }}> pro Monat</span>}</div>
        <p style={{ margin: "6px 0 0", font: "400 14.5px/1.5 " + SG, color: "var(--ink)", textWrap: "pretty" }}><span style={{ fontWeight: 500 }}>{m ? m.name : "UNIO"}</span> {sUeberschrift(o)}. {sFakten(o)}.</p>
        <a href={sLink(o)} target={mob ? undefined : "_blank"} rel={mob ? undefined : "noopener"} onClick={oeffne} style={{ display: "inline-block", marginTop: 6, font: "400 14.5px " + SG, color: "var(--text-muted)", textDecoration: "none" }}>Objekt ansehen</a>
        <div className="u-label" style={{ marginTop: 8, fontSize: 9.5, color: "var(--text-muted)" }}>{o.miete ? "Zur Miete" : o.projekt ? "Projekt, zum Verkauf" : "Zum Verkauf"}</div>
      </div>
    </article>
  );
}
function SBeitraege({ pool, anfang, zu, oeffneFilter, zahlFilter }) {
  const mob = sMob();
  const profil = React.useRef((() => { const p = sProfilLaden(); p.gefaellt = p.gefaellt || []; return p; })());
  const [, neuZeichnen] = React.useReducer((x) => x + 1, 0);
  const [folge, setFolge] = React.useState([]);
  const [meldung, setMeldung] = React.useState("");
  const rolle = React.useRef(null);
  const poolKey = pool.map((o) => o.id).join(",");
  const obj = (id) => SD.find((o) => o.id === id);
  const melde = (t) => { setMeldung(t); clearTimeout(melde.t); melde.t = setTimeout(() => setMeldung(""), 2400); };
  const signal = (o, betrag) => { sAttr(o).forEach(([k]) => { profil.current.w[k] = Math.max(-6, Math.min(12, (profil.current.w[k] || 0) + betrag)); }); sProfilSpeichern(profil.current); neuZeichnen(); };
  const dazu = (fl, n) => { const out = fl.slice(), schon = out.map((x) => x.id); for (let i = 0; i < n; i++) { const x = sFeedWahl(pool, schon, profil.current, out.length); if (!x) break; schon.push(x.id); out.push({ id: x.id, bild: 0, grund: x.grund }); } return out; };
  React.useEffect(() => {
    const a0 = anfang && pool.find((o) => o.id === anfang.id);
    setFolge(dazu(a0 ? [{ id: a0.id, bild: anfang.bild || 0, grund: null }] : [], a0 ? 3 : 4));
    if (rolle.current) rolle.current.scrollTop = 0;
  }, [poolKey]);
  React.useEffect(() => { document.documentElement.classList.add("u-feed-an"); return () => document.documentElement.classList.remove("u-feed-an"); }, []);
  React.useEffect(() => { const t = (e) => { if (e.key === "Escape") zu(); }; document.addEventListener("keydown", t); return () => document.removeEventListener("keydown", t); }, []);
  const onScroll = () => { const el = rolle.current; if (el && el.scrollHeight - el.scrollTop - el.clientHeight < 1600) setFolge((fl) => (fl.length < pool.length ? dazu(fl, 3) : fl)); };
  const fertig = folge.length >= pool.length;
  const NAV = 78, LEISTE = 56;
  return (
    <div className="s-feedwurzel" role={mob ? "region" : "dialog"} aria-modal={mob ? undefined : "true"} aria-label="Explore, Feed" style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: mob ? 55 : 110, display: "flex", flexDirection: "column", overflow: "hidden", background: "var(--paper)", color: "var(--ink)", animation: S_RUHIG ? "none" : "sDunkel 220ms ease both" }}>
      {!mob && (
        <div style={{ flex: "none", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, padding: "16px 6vw", borderBottom: "1px solid var(--hairline-dark)", background: "var(--paper)" }}>
          <button type="button" onClick={zu} aria-label="Zurück zur Galerie" style={{ display: "inline-flex", alignItems: "center", gap: 12, height: 44, padding: "0 6px 0 0", border: 0, background: "none", cursor: "pointer", color: "var(--ink)" }}>
            <span aria-hidden="true" style={{ font: "22px " + SG }}>‹</span><span style={{ font: "500 22px/1 " + SG, letterSpacing: "-0.02em" }}>Explore</span>
          </button>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <button type="button" onClick={oeffneFilter} aria-label={"Filter" + (zahlFilter ? ", " + zahlFilter + " aktiv" : "")} style={{ display: "inline-flex", alignItems: "center", gap: 8, height: 44, padding: "0 16px", border: 0, borderRadius: 12, background: "var(--paper-2)", color: "var(--ink)", cursor: "pointer", font: "500 14.5px " + SG }}>
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">{S_FILTER_ICON}</svg>
              Filter{zahlFilter > 0 && <span style={{ minWidth: 20, height: 20, padding: "0 5px", borderRadius: 999, background: "var(--signal)", color: "var(--ink)", display: "inline-grid", placeItems: "center", font: "500 12px " + SG }}>{zahlFilter}</span>}
            </button>
            <div style={{ padding: 4, borderRadius: 16, background: "var(--paper-2)" }}><SAnsichtWahl optionen={S_EXPLORE} label="Galerie oder Feed" wert="feed" setze={(k) => { if (k === "galerie") zu(); }} hoehe={36} /></div>
          </div>
        </div>
      )}
      {/* Handy: deckende Flaeche unter der Navigation der Seite, die Beitraege laufen nicht durch das Glas */}
      {mob && <div aria-hidden="true" style={{ flex: "none", height: NAV, background: "var(--paper)" }}></div>}
      <div ref={rolle} onScroll={onScroll} style={{ flex: 1, minHeight: 0, overflowY: "auto", overflowX: "hidden", overscrollBehavior: "contain" }}>
        <div style={{ width: mob ? "100%" : 470, maxWidth: "100%", margin: "0 auto", padding: mob ? `0 0 ${LEISTE + 24}px` : "20px 0 60px" }}>
          {folge.map((x) => { const o = obj(x.id); return o ? <SBeitrag key={x.id} o={o} start={x.bild} grund={x.grund} profil={profil.current} signal={signal} melde={melde} mob={mob} /> : null; })}
          {fertig && folge.length > 0 && (
            <div style={{ padding: mob ? "28px 14px" : "36px 0", textAlign: "center" }}>
              <p style={{ margin: 0, font: "500 22px/1.2 " + SG, letterSpacing: "-0.02em" }}>Das waren alle {pool.length}.</p>
              <p style={{ margin: "8px 0 18px", font: "400 15px/1.6 " + SG, color: "var(--text-muted)" }}>Neue Objekte erscheinen hier zuerst.</p>
              <SBtn variant="ghost" onClick={zu}>Zur Galerie</SBtn>
            </div>
          )}
        </div>
      </div>
      {mob && <SFeedLeiste zu={zu} oeffneFilter={oeffneFilter} zahlFilter={zahlFilter} hell />}
      {meldung && <div role="status" style={{ position: "absolute", left: 0, right: 0, margin: "0 auto", bottom: mob ? LEISTE + 24 : 34, width: "max-content", maxWidth: "86vw", zIndex: 4, padding: "13px 20px", borderRadius: 999, background: "var(--ink)", color: "var(--paper)", font: "500 14.5px " + SG, animation: S_RUHIG ? "none" : `sAuf 220ms ${S_KURVE} both` }}>{meldung}</div>}
    </div>
  );
}

/* ---------- Seite ---------- */
function SucheNeu() {
  const mob = sMob();
  const [f, setF] = React.useState(sLiesAdresse);
  React.useEffect(() => { sSchreibAdresse(f); }, [f]);
  const ansicht = f.ansicht;
  /* Erste Ebene: Suche (Liste oder Karte) oder Explore (Galerie oder Feed). Jede Ebene merkt sich die zuletzt gewaehlte Ansicht. */
  const SUCH = ["karte", "liste"], EXPL = ["galerie", "feed"];
  const vorSuche = React.useRef(SUCH.includes(f.ansicht) ? f.ansicht : "karte");
  const vorExplore = React.useRef(EXPL.includes(f.ansicht) ? f.ansicht : "galerie");
  const setAnsicht = (a) => { if (SUCH.includes(a)) vorSuche.current = a; else vorExplore.current = a; setF((x) => ({ ...x, ansicht: a })); };
  const modus = EXPL.includes(ansicht) ? "explore" : "suche";
  const setModus = (k) => setAnsicht(k === "explore" ? vorExplore.current : vorSuche.current);
  /* Tippen auf ein Bild der Galerie: zaehlt als Interesse (+1) und oeffnet den Feed bei genau diesem Objekt und Bild */
  const [anfang, setAnfang] = React.useState(null);
  const oeffneFeed = (o, b) => {
    const p = sProfilLaden(); sAttr(o).forEach(([k]) => { p.w[k] = Math.max(-6, Math.min(12, (p.w[k] || 0) + 1)); }); sProfilSpeichern(p);
    setAnfang({ id: o.id, bild: b }); setAnsicht("feed");
  };
  const [feld, setFeld] = React.useState(null);
  const [alle, setAlle] = React.useState(false);
  const [an, setAn] = React.useState(null);
  const [hinweis, setHinweis] = React.useState("");
  /* Lagekarten laden erst, wenn "Externe Karten" im Cookie-Hinweis erlaubt ist */
  const cookies = window.useCookies();
  const kartenOk = !!(cookies && cookies.karten);
  const [weite, setWeite] = React.useState(() => window.innerWidth);
  React.useEffect(() => { const on = () => setWeite(window.innerWidth); addEventListener("resize", on); return () => removeEventListener("resize", on); }, []);
  const eng = mob || weite < 1040;
  const treffer = React.useMemo(() => sSortiert(SD.filter((o) => sPasst(o, f)), f.sort), [f]);
  const pool = React.useMemo(() => treffer.filter((o) => !o.einheit), [treffer]); /* Explore zeigt Projekte, nicht ihre Einheiten */
  const zl = modus === "explore" ? pool : treffer;
  const n = useZahlLauf(zl.length);
  const zahlMehr = (f.qm ? 1 : 0) + (f.zi ? 1 : 0) + f.bez.length + f.m.length + f.bau.length;
  const zahlFilter = zahlMehr + (f.p ? 1 : 0) + f.art.length;

  /* Leiste haftet oben. Beim Scrollen nach unten gleitet die Navigation weg, die Leiste rueckt ganz nach oben:
     dann steht nur noch eine Ebene im Bild. Beim Scrollen nach oben kommt die Navigation zurueck. Ueber der haftenden
     Leiste liegt eine deckende Flaeche, damit dahinter keine Objekte durchscheinen. */
  const NAVH = mob ? 78 : 80;
  const waechter = React.useRef(null), band = React.useRef(null);
  const [haftet, setHaftet] = React.useState(false);
  const [navDa, setNavDa] = React.useState(true);
  const [bandH, setBandH] = React.useState(88);
  React.useEffect(() => {
    let letzt = window.scrollY, raf = 0, da = true;
    const lauf = () => {
      raf = 0; const w = waechter.current, b = band.current; if (!w || !b) return;
      const y = window.scrollY, natur = w.getBoundingClientRect().bottom;
      if (natur > NAVH) da = true; else if (Math.abs(y - letzt) > 6) da = y < letzt;
      if (Math.abs(y - letzt) > 6) letzt = y;
      setNavDa(da); setHaftet(natur <= (da ? NAVH : 0) + 1); setBandH(b.offsetHeight);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(lauf); };
    lauf(); addEventListener("scroll", on, { passive: true }); addEventListener("resize", on);
    return () => { removeEventListener("scroll", on); removeEventListener("resize", on); if (raf) cancelAnimationFrame(raf); document.documentElement.classList.remove("u-nav-weg"); };
  }, [mob]);
  React.useEffect(() => { document.documentElement.classList.toggle("u-nav-weg", !navDa && ansicht !== "feed"); }, [navDa, ansicht]);
  const oben = (navDa ? NAVH : 0) + bandH;

  /* Karten gleiten beim Filtern an ihren neuen Platz (Objektkonstanz) */
  const liste = React.useRef(null), alt = React.useRef({});
  React.useLayoutEffect(() => {
    const box = liste.current; if (!box) { alt.current = {}; return; }
    const b0 = box.getBoundingClientRect(); const neu = {}; const hatte = Object.keys(alt.current).length > 0;
    box.querySelectorAll("[data-sflip]").forEach((el) => {
      const r = el.getBoundingClientRect(), k = el.getAttribute("data-sflip"); neu[k] = [r.left - b0.left, r.top - b0.top];
      if (S_RUHIG || !el.animate) return;
      const a = alt.current[k];
      if (a) { const dx = a[0] - neu[k][0], dy = a[1] - neu[k][1]; if (dx || dy) el.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "none" }], { duration: 420, easing: S_KURVE }); }
      else if (hatte) el.animate([{ opacity: 0, transform: "scale(0.96)" }, { opacity: 1, transform: "none" }], { duration: 320, easing: S_KURVE });
    });
    alt.current = neu;
  }, [treffer.map((o) => o.id).join(","), ansicht]);

  /* aktive Filter als Chips (ausser Thema, das steht in derselben Reihe) */
  const chips = [];
  if (f.q) chips.push(["„" + f.q + "“", () => setF({ ...f, q: "" })]);
  if (f.p) chips.push([sEur(f.p[0]) + " bis " + sEur(f.p[1]), () => setF({ ...f, p: null })]);
  if (f.qm) chips.push([sQm(f.qm[0]) + " bis " + sQm(f.qm[1]), () => setF({ ...f, qm: null })]);
  if (f.zi) chips.push(["ab " + f.zi + " Zimmer", () => setF({ ...f, zi: 0 })]);
  f.art.forEach((a) => chips.push([a, () => setF({ ...f, art: f.art.filter((x) => x !== a) })]));
  f.bez.forEach((b) => chips.push([b + " " + (SD.find((o) => o.plz === b) || {}).bez, () => setF({ ...f, bez: f.bez.filter((x) => x !== b) })]));
  f.m.forEach((m) => chips.push([m, () => setF({ ...f, m: f.m.filter((x) => x !== m) })]));
  f.bau.forEach((b) => chips.push([S_BAU.find((x) => x[0] === b)[1], () => setF({ ...f, bau: f.bau.filter((x) => x !== b) })]));

  const vorschlaege = treffer.length ? [] : [
    ["k", f.k !== "alle" && "Ohne „" + (S_SCHNELL.find((s) => s[0] === f.k) || [])[1] + "“", { k: "alle" }], ["q", f.q && "Ohne Suchwort", { q: "" }], ["p", f.p && "Ohne Preisgrenze", { p: null }],
    ["qm", f.qm && "Ohne Flächengrenze", { qm: null }], ["zi", f.zi && "Ohne Zimmerzahl", { zi: 0 }], ["art", f.art.length && "Jede Objektart", { art: [] }],
    ["bez", f.bez.length && "Alle Bezirke", { bez: [] }], ["m", f.m.length && "Ohne Ausstattung", { m: [] }], ["bau", f.bau.length && "Jedes Baujahr", { bau: [] }],
  ].filter((v) => v[1]).map(([k, t, aend]) => [t, sZaehl({ ...f, ...aend }), aend]).filter((v) => v[1] > 0).sort((a, b) => b[1] - a[1]).slice(0, 3);

  const teilen = async () => { try { await navigator.clipboard.writeText(location.href); setHinweis("Link zur Suche kopiert"); } catch (e) { setHinweis("Link: " + location.href); } setTimeout(() => setHinweis(""), 2600); };
  const vonTyp = sVonTyp(f.typ), [P_MIN, P_MAX] = sSpanne(f.typ), miete = f.typ === "miete";
  const bild = (pr) => { const o = vonTyp.find(pr); return o ? sBild(o.img, 256) : null; };
  const vorschlagOrte = f.q.length < 1 ? [] : [...new Set(vonTyp.map((o) => o.plz + " " + o.bez))].filter((x) => sNorm(x).includes(sNorm(f.q))).slice(0, 5);
  const artWert = f.art.length ? f.art.join(", ") : "Alle Arten";
  const preisWert = f.p ? sKurz(f.p[0]) + " bis " + sKurz(f.p[1]) : "Jedes Budget";
  const filterIcon = <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M2 5h8M14 5h2M2 13h2M8 13h8" /><circle cx="12" cy="5" r="2" /><circle cx="6" cy="13" r="2" /></svg>;
  const leisteStil = { position: "relative", height: mob ? 56 : 64, borderRadius: 16, background: "var(--surface-raised)", boxShadow: "inset 0 0 0 1px var(--hairline-dark), 0 8px 30px rgba(11,10,9,0.06)" };
  const woFeld = (
    <div style={{ position: "relative", minWidth: 0 }}>
      <label className="s-seg" style={{ display: "block", height: mob ? 44 : 52, margin: "6px 0 6px 6px", padding: mob ? "5px 12px" : "9px 14px", borderRadius: 12, cursor: "text", boxSizing: "border-box" }}>
        <span className="u-label" style={{ display: "block", fontSize: 10, color: "var(--text-muted)" }}>Wo</span>
        <input className="u-suchfeld" value={f.q} onFocus={() => setFeld("wo")} onBlur={() => setTimeout(() => setFeld((x) => (x === "wo" ? null : x)), 150)} onChange={(e) => setF({ ...f, q: e.target.value })} placeholder="Bezirk, Lage oder Stichwort" aria-label="Wo suchst du?"
          style={{ display: "block", width: "100%", marginTop: mob ? 1 : 3, border: 0, outline: "none", background: "none", padding: 0, font: "500 15px " + SG, color: "var(--ink)" }} />
      </label>
      {feld === "wo" && vorschlagOrte.length > 0 && (
        <div style={{ position: "absolute", top: "calc(100% + 10px)", left: 0, zIndex: 60, width: 360, maxWidth: "88vw", padding: 10, borderRadius: 20, background: "var(--surface-raised)", boxShadow: "0 0 0 1px var(--hairline-dark), 0 24px 60px rgba(11,10,9,0.18)", animation: S_RUHIG ? "none" : `sAuf 200ms ${S_KURVE} both` }}>
          {vorschlagOrte.map((x) => { const plz = x.slice(0, 4); const anz = vonTyp.filter((o) => o.plz === plz).length; return (
            <button key={x} type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => { setF({ ...f, q: "", bez: f.bez.includes(plz) ? f.bez : f.bez.concat(plz) }); setFeld(null); }} style={{ display: "flex", width: "100%", alignItems: "center", justifyContent: "space-between", gap: 12, height: 48, padding: "0 14px", border: 0, borderRadius: 12, background: "none", cursor: "pointer", font: "500 15px " + SG, color: "var(--ink)", textAlign: "left" }}>
              <span>{x}</span><SAnzahl n={anz + (anz === 1 ? " Objekt" : " Objekte")} />
            </button>); })}
        </div>
      )}
    </div>
  );
  const sortWahl = (
    <label style={{ position: "relative", flex: "none", display: "inline-flex", alignItems: "center", height: 40, padding: "0 36px 0 14px", borderRadius: 999, boxShadow: "inset 0 0 0 1px var(--hairline-dark)", background: "var(--surface-raised)", font: "500 14.5px " + SG, color: "var(--ink)", cursor: "pointer", whiteSpace: "nowrap" }}>
      {S_SORT.find((s) => s[0] === f.sort)[1]}
      <span aria-hidden="true" style={{ position: "absolute", right: 14, font: "11px " + SG, color: "var(--text-muted)" }}>▾</span>
      <select value={f.sort} aria-label="Sortierung" onChange={(e) => setF({ ...f, sort: e.target.value })} style={{ position: "absolute", inset: 0, opacity: 0, cursor: "pointer" }}>{S_SORT.map(([k, t]) => <option key={k} value={k}>{t}</option>)}</select>
    </label>
  );
  const typWahl = (
    <div role="radiogroup" aria-label="Kaufen oder mieten" style={{ flex: "none", display: "inline-flex", height: 40, padding: 3, boxSizing: "border-box", borderRadius: 999, boxShadow: "inset 0 0 0 1px var(--hairline-dark)", background: "var(--surface-raised)" }}>
      {[["kauf", "Kaufen"], ["miete", "Mieten"]].map(([k, t]) => { const gew = f.typ === k; const anz = sZaehl({ ...LEER, typ: k }, null); return (
        <button key={k} type="button" role="radio" aria-checked={gew} onClick={() => { if (!gew) setF({ ...f, typ: k, p: null, k: "alle", art: [], bez: [] }); }} style={{ display: "inline-flex", alignItems: "center", gap: 7, height: 34, padding: "0 14px", border: 0, borderRadius: 999, cursor: "pointer", whiteSpace: "nowrap", background: gew ? "var(--ink)" : "transparent", color: gew ? "var(--paper)" : "var(--ink)", font: "500 14px " + SG, transition: "background var(--dur-fast) var(--ease-unio), color var(--dur-fast) var(--ease-unio)" }}>{t}<SAnzahl n={anz} an={gew} /></button>); })}
    </div>
  );
  const themen = (
    <div className="s-reihe" style={{ flex: "1 1 0", minWidth: 0, display: "flex", alignItems: "center", gap: 8, overflowX: "auto", overflowY: "hidden", padding: "6px 0", margin: "-4px 0", WebkitMaskImage: "linear-gradient(90deg, #000 calc(100% - 48px), transparent)", maskImage: "linear-gradient(90deg, #000 calc(100% - 48px), transparent)" }}>
      {mob && typWahl}
      {chips.map(([t, weg]) => (
        <button key={t} type="button" onClick={weg} aria-label={t + " entfernen"} style={{ ...sChip(true, false, 40), flex: "none", padding: "0 8px 0 14px", font: "500 14px " + SG }}>
          {t}<span aria-hidden="true" style={{ display: "inline-grid", placeItems: "center", width: 22, height: 22, borderRadius: "50%", background: "rgba(247,245,241,0.18)", font: "11px " + SG }}>✕</span>
        </button>
      ))}
      {chips.length > 1 && <button type="button" onClick={() => setF(sLeeren(f))} style={{ flex: "none", height: 40, border: 0, background: "none", cursor: "pointer", font: "500 14px " + SG, color: "var(--signal-deep)", padding: "0 8px", whiteSpace: "nowrap" }}>Alle entfernen</button>}
      {S_SCHNELL.filter(([k]) => k !== "alle").map(([k, t, pr]) => { const gew = f.k === k; const anz = sZaehl({ ...f, k }, null); const b = bild(pr); if (!gew && anz === 0) return null; return (
        <button key={k} type="button" aria-pressed={gew} onClick={() => setF({ ...f, k: gew ? "alle" : k })} style={{ ...sChip(gew, false, 40), flex: "none", padding: b ? "0 14px 0 4px" : "0 14px", font: "500 14px " + SG }}>
          {b && <img src={b} alt="" style={{ width: 32, height: 32, borderRadius: "50%", objectFit: "cover", flex: "none" }} />}{t}<SAnzahl n={anz} an={gew} />
        </button>); })}
      <span aria-hidden="true" style={{ flex: "none", width: 40 }}></span>
    </div>
  );
  const leer = (
    <div style={{ gridColumn: "1 / -1", padding: mob ? "28px 24px" : "40px", borderRadius: 20, background: "var(--surface-raised)", boxShadow: "inset 0 0 0 1px var(--hairline-dark)" }}>
      <div style={{ font: "500 26px/1.15 " + SG, letterSpacing: "-0.02em", color: "var(--ink)" }}>Kein Objekt passt zu dieser Suche.</div>
      <p style={{ margin: "10px 0 20px", maxWidth: 460, font: "400 16px/1.6 " + SG, color: "var(--text-muted)" }}>Ein Filter weniger, und es sieht anders aus:</p>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {vorschlaege.map(([t, anz, aend]) => <button key={t} type="button" onClick={() => setF({ ...f, ...aend })} style={sChip(false, false, 40)}>{t}<SAnzahl n={anz} /></button>)}
        <button type="button" onClick={() => location.assign("kontakt.html")} style={sChip(false, false, 40)}>Suche beschreiben</button>
      </div>
    </div>
  );

  return (
    <section id="suche" data-screen-label="Suche" style={{ background: "var(--paper)", padding: mob ? "124px 0 120px" : "176px 0 140px" }}>
      <style dangerouslySetInnerHTML={{ __html: SSTIL }} />
      <SStruktur treffer={treffer} miete={miete} />
      {/* Kopf */}
      <div style={{ padding: "0 6vw", display: "grid", gridTemplateColumns: mob ? "1fr" : `${sSp(7)} minmax(0, 1fr)`, gap: mob ? 12 : 24, alignItems: "end" }}>
        <h1 style={{ margin: 0, font: `500 ${mob ? "clamp(40px, 11vw, 54px)" : "clamp(52px, 5.6vw, 96px)"}/0.98 ` + SG, letterSpacing: "-0.035em", color: "var(--ink)" }}>Immobilien<span style={{ color: "var(--signal)" }}>.</span></h1>
        <p style={{ margin: 0, maxWidth: 420, font: "400 16.5px/1.6 " + SG, color: "var(--text-muted)" }}>Jedes Objekt wird von einem Menschen aus dem CIRCLE betreut. Such gezielt in Liste und Karte, oder entdecke in Explore, was dir gefällt. Explore lernt mit.</p>
      </div>

      {/* Suche oder Explore als Reiter direkt ueber der Leiste */}
      <div style={{ padding: "0 6vw", marginTop: mob ? 24 : 44 }}><SModusReiter wert={modus} setze={setModus} mob={mob} /></div>
      {/* Filterleiste: eine Ebene, auf dem Raster */}
      <div ref={waechter} aria-hidden="true" style={{ height: 4 }}></div>
      <div ref={band} style={{ position: "sticky", top: navDa ? NAVH : 0, zIndex: 50, padding: mob ? "8px 6vw" : "12px 6vw", background: "var(--paper)", boxShadow: haftet ? "0 1px 0 var(--hairline-dark)" : "none", transition: `top 380ms ${S_KURVE}, box-shadow 200ms ease` }}>
        {haftet && <div aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, bottom: "100%", height: 160, background: "var(--paper)" }}></div>}
        {eng ? (
          <div style={{ ...leisteStil, display: "grid", gridTemplateColumns: mob ? "minmax(0, 1fr) auto" : "minmax(0, 1fr) auto auto", alignItems: "center", columnGap: 8, paddingRight: 6 }}>
            {woFeld}
            <button type="button" onClick={() => setAlle(true)} aria-label={"Alle Filter" + (zahlFilter ? ", " + zahlFilter + " aktiv" : "")} style={{ display: "inline-flex", alignItems: "center", gap: 8, height: 44, padding: "0 14px", border: 0, borderRadius: 12, background: "var(--ink)", color: "var(--paper)", cursor: "pointer", font: "500 14.5px " + SG }}>
              {filterIcon}{!mob && "Filter"}{zahlFilter > 0 && <span style={{ minWidth: 20, height: 20, padding: "0 5px", borderRadius: 999, background: "var(--signal)", color: "var(--ink)", display: "inline-grid", placeItems: "center", font: "500 12px " + SG }}>{zahlFilter}</span>}
            </button>
            {!mob && <SAnsichtWahl optionen={modus === "explore" ? S_EXPLORE : S_ANSICHTEN} wert={ansicht} setze={setAnsicht} text={false} hoehe={44} />}
          </div>
        ) : (
          <div style={{ ...leisteStil, display: "grid", gridTemplateColumns: `${sSp(3)} ${sSp(2)} ${sSp(2)} ${sSp(2)} minmax(0, 1fr)`, columnGap: 24 }}>
            {[3, 5, 7, 9].map((k) => <span key={k} aria-hidden="true" style={{ position: "absolute", top: 16, bottom: 16, left: `calc(${sSp(k)} + 12px)`, width: 1, background: "var(--hairline-dark)" }}></span>)}
            {woFeld}
            <SFeld titel="Objektart" wert={artWert} aktiv={f.art.length > 0} offen={feld === "art"} setOffen={(o) => setFeld(o ? "art" : null)}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                {S_ARTEN.filter((a) => vonTyp.some((o) => sArtVon(o).includes(a))).map((a) => { const gew = f.art.includes(a); const anz = sZaehl({ ...f, art: [a] }, null); const b = bild((o) => sArtVon(o).includes(a)); return (
                  <button key={a} type="button" aria-pressed={gew} disabled={!gew && anz === 0} onClick={() => setF({ ...f, art: gew ? f.art.filter((x) => x !== a) : f.art.concat(a) })}
                    style={{ display: "flex", alignItems: "center", gap: 12, height: 60, padding: "0 10px 0 6px", borderRadius: 12, border: 0, cursor: "pointer", background: gew ? "var(--ink)" : "var(--paper)", color: gew ? "var(--paper)" : "var(--ink)", opacity: !gew && anz === 0 ? 0.38 : 1, boxShadow: gew ? "none" : "inset 0 0 0 1px var(--hairline-dark)", textAlign: "left" }}>
                    <span style={{ width: 48, height: 48, flex: "none", borderRadius: 8, overflow: "hidden", background: "var(--paper-2)" }}>{b && <img src={b} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />}</span>
                    <span style={{ minWidth: 0, flex: 1 }}><span style={{ display: "block", font: "500 14.5px " + SG }}>{a}</span><SAnzahl n={anz + " Treffer"} an={gew} /></span>
                  </button>); })}
              </div>
            </SFeld>
            <SFeld titel="Budget" wert={preisWert} aktiv={!!f.p} breite={420} offen={feld === "preis"} setOffen={(o) => setFeld(o ? "preis" : null)}>
              <div style={{ font: "500 17px " + SG, color: "var(--ink)", marginBottom: 6 }}>{miete ? "Miete pro Monat" : "Preis"}</div>
              <div style={{ font: "400 14px " + SG, color: "var(--text-muted)", marginBottom: 12 }}>Die Balken zeigen, wo die passenden Objekte liegen.</div>
              <SVerteilung werte={SD.filter((o) => sPasst(o, f, "p") && o.preis != null).map((o) => o.preis)} min={P_MIN} max={P_MAX} wert={f.p} setze={(p) => setF({ ...f, p })} format={sEur} lies={sLiesBetrag} einheit="Preis" />
            </SFeld>
            <div style={{ position: "relative", minWidth: 0 }}>
              <button type="button" className="s-seg" onClick={() => setAlle(true)} aria-label={"Alle Filter" + (zahlMehr ? ", " + zahlMehr + " aktiv" : "")} style={{ display: "flex", alignItems: "center", gap: 12, width: "100%", height: 52, margin: "6px 0", padding: "0 16px", border: 0, borderRadius: 12, cursor: "pointer", textAlign: "left", color: "var(--ink)" }}>
                <span style={{ minWidth: 0, flex: 1 }}>
                  <span className="u-label" style={{ display: "block", fontSize: 10, color: "var(--text-muted)" }}>Mehr Filter</span>
                  <span style={{ display: "block", marginTop: 4, font: "500 15px " + SG, color: zahlMehr ? "var(--ink)" : "var(--text-muted)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{zahlMehr ? zahlMehr + " aktiv" : "Zimmer, Fläche, Bezirk"}</span>
                </span>
                {filterIcon}
              </button>
            </div>
            <div style={{ minWidth: 0, padding: "6px 6px 6px 0" }}><SAnsichtWahl optionen={modus === "explore" ? S_EXPLORE : S_ANSICHTEN} wert={ansicht} setze={setAnsicht} /></div>
          </div>
        )}
      </div>

      {/* Eine ruhige Zeile: Zahl, Themen und aktive Filter, Sortierung */}
      <div style={{ padding: "0 6vw", marginTop: mob ? 14 : 20, display: "flex", alignItems: "center", gap: mob ? 10 : 16, flexWrap: mob ? "wrap" : "nowrap", minHeight: 44 }}>
        {!mob && typWahl}
        <span style={{ flex: "none", font: "500 17px " + SG, color: "var(--ink)", whiteSpace: "nowrap" }}><span style={{ display: "inline-block", minWidth: "2ch", textAlign: "right" }}>{n}</span> {zl.length && zl.every((o) => o.projekt) ? (zl.length === 1 ? "Projekt" : "Projekte") : zl.length === 1 ? "Objekt" : "Objekte"}</span>
        {!mob && themen}
        {mob && <span style={{ flex: 1 }}></span>}
        <button type="button" onClick={teilen} aria-label="Suche teilen" title="Suche teilen" style={{ ...sChip(false, false, 40), flex: "none", width: 40, padding: 0, justifyContent: "center" }}><SIcon d={S_KETTE} /></button>
        {modus === "suche" && sortWahl}
        {mob && <div style={{ flex: "none", width: "100vw", minWidth: 0, margin: "0 -6vw", padding: "0 6vw", boxSizing: "border-box", display: "flex", alignItems: "center", gap: 8, overflow: "hidden" }}>{themen}</div>}
      </div>
      {hinweis && <div role="status" style={{ position: "fixed", left: 0, right: 0, margin: "0 auto", width: "max-content", maxWidth: "86vw", bottom: 28, zIndex: 130, padding: "14px 22px", borderRadius: 999, background: "var(--ink)", color: "var(--paper)", font: "500 15px " + SG, whiteSpace: "nowrap", animation: S_RUHIG ? "none" : `sAuf 220ms ${S_KURVE} both` }}>{hinweis}</div>}

      {/* Ansicht Karte: Kacheln links, Lagekarte rechts */}
      {ansicht === "karte" && (
        <div style={{ padding: mob ? "24px 6vw 0" : "40px 6vw 0", display: "grid", gridTemplateColumns: mob ? "1fr" : `${sSp(7)} minmax(0, 1fr)`, gap: 24, alignItems: "start" }}>
          <div ref={liste} style={{ order: mob ? 2 : 1, display: "grid", gridTemplateColumns: mob ? "1fr" : "repeat(2, minmax(0, 1fr))", gap: mob ? 20 : 24 }}>
            {treffer.map((o, i) => (
              <React.Fragment key={o.id}>
                <SKachel o={o} an={an === o.id} setAn={setAn} />
                {i === 3 && treffer.length > 6 && <div data-sflip="stoerer-a" style={{ gridColumn: mob ? "auto" : "span 2" }}><SStoerBreit /></div>}
                {i === 8 && treffer.length > 11 && <div data-sflip="stoerer-b"><SStoerKarte /></div>}
              </React.Fragment>
            ))}
            {treffer.length === 0 && leer}
          </div>
          <div style={{ order: mob ? 1 : 2, position: mob ? "relative" : "sticky", top: mob ? "auto" : oben + 12, height: mob ? "42svh" : `calc(100svh - ${NAVH + bandH + 36}px)`, minHeight: mob ? 280 : 420, borderRadius: 20, overflow: "hidden", isolation: "isolate", zIndex: 0, background: "var(--paper-2)", boxShadow: "inset 0 0 0 1px var(--hairline-dark)", transition: `top 380ms ${S_KURVE}` }}>
            {kartenOk ? <SKarteWien liste={treffer} an={an} setAn={setAn} sichtbar={ansicht === "karte"} /> : <window.KarteGesperrt />}
          </div>
        </div>
      )}
      {/* Ansicht Liste: strukturiert, ohne Karte */}
      {ansicht === "liste" && (
        <div ref={liste} style={{ padding: mob ? "24px 6vw 0" : "40px 6vw 0" }}>
          {treffer.length ? <SListe treffer={treffer} mob={mob} spalten={mob ? 1 : weite >= 1100 ? 3 : 2} miete={miete} /> : leer}
        </div>
      )}
      {/* Explore: die Galerie steht auch unter dem geoeffneten Feed, so bleibt beim Zurueckkehren die Stelle erhalten */}
      {modus === "explore" && (
        <div style={{ padding: mob ? "14px 0 0" : "24px 6vw 0" }}>
          {pool.length ? <SGalerie pool={pool} mob={mob} spalten={mob || weite < 1100 ? 3 : 4} oeffne={oeffneFeed} /> : <div style={{ padding: mob ? "0 6vw" : 0 }}>{leer}</div>}
        </div>
      )}
      {modus === "suche" && <div style={{ padding: "48px 6vw 0" }}>
        <a href={window.UNIO_SEARCH_URL} className="u-ziel" style={{ font: "500 15px " + SG, color: "var(--ink)", textDecoration: "underline", textUnderlineOffset: 4 }}>Alle Objekte in der UNIO App öffnen</a>
      </div>}

      {/* Handy: zweite Ebene schwebend unten mittig (Liste oder Karte, Galerie oder Feed) */}
      {mob && ansicht !== "feed" && <div style={{ position: "fixed", left: "50%", bottom: 18, transform: "translateX(-50%)", width: "max-content", zIndex: 90, padding: 4, borderRadius: 16, background: "var(--ink)", boxShadow: "0 10px 30px rgba(11,10,9,0.3)" }}><SAnsichtWahl optionen={modus === "explore" ? S_EXPLORE : S_ANSICHTEN} wert={ansicht} setze={setAnsicht} dunkel hoehe={44} frei /></div>}

      {/* Feed: Version 1 (ein Objekt je Bildschirm) ist der Standard, Version 2 (Beitraege wie bei Instagram) mit ?feed=2 */}
      {ansicht === "feed" && (/[?&]feed=2(&|$)/.test(location.search)
        ? <SBeitraege pool={pool} anfang={anfang} zu={() => setAnsicht("galerie")} oeffneFilter={() => setAlle(true)} zahlFilter={zahlFilter} />
        : <SFeed pool={pool} anfang={anfang} zu={() => setAnsicht("galerie")} oeffneFilter={() => setAlle(true)} zahlFilter={zahlFilter} />)}
      {alle && <SAlleFilter f={f} setF={setF} zu={() => setAlle(false)} treffer={treffer.length} />}
    </section>
  );
}
window.SucheNeu = SucheNeu;
/* Bausteine fuer die Projektseite und die breite Projektkarte (projekt-neu.jsx) */
window.SUCHE_TEILE = { sZahl, sEur, sQm, sBild, sLink, sLinkLive, sUeberschrift, sMakler, sTag, sVonBis, sRund, S_PIN, S_KURVE, S_RUHIG, S_STAND, SSTIL, SKachel };
