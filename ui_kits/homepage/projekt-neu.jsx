/* Projektseite und breite Projektkarte (nur Varianten 2 bis 4), Entwurf vom 01.12.2026.
   Grundlage: Live-Projektseite app.unio.at/project/{slug}. Dort stehen Titel, Beschreibung, drei Zahlenfelder, eine
   Uebersichtskarte und das Anfrageformular VOR der Galerie, danach folgen 17 grosse Einheiten-Karten und eine lange
   Ortsliste. Hier ist die Reihenfolge die eines Menschen, der ein Projekt prueft:
   1 Galerie (zuerst, ohne leere Felder), 2 Name, Lage, Preisrahmen und Eckdaten, 3 Einheiten als Preisliste
   (filtern nach Zimmern, sortieren, eine Zeile je Einheit), 4 Ueber das Projekt, 5 Lage und Umgebung, 6 weitere Projekte.
   Die Ansprechperson steht am Schreibtisch fix daneben (eine Karte, ein Knopf), am Handy als Leiste unten.
   Das Formular oeffnet sich erst auf Wunsch, die Felder sind dieselben wie live.
   Muster der Vorbilder: Airbnb (Bildraster zuerst, Karte mit Knopf haftet rechts, am Handy Leiste unten),
   StreetEasy (Gebaeudeseite: Zahl der freien Einheiten im Kopf, Einheiten als Tabelle mit Zimmern, Flaeche, Preis),
   Baymard (alle Bilder direkt erreichbar, am Handy Zaehler statt Punkten), Apple (wenige Ebenen, ein Element je Aufgabe).
   Daten: projekt-daten.jsx (echte Projekte der Live-Plattform). Adresse: immobilien.html?projekt={slug}. */
const { useMobile: pMob, spalten: pSp, MaklerKreis: PKreis, MaklerMarke: PMarke } = window;
const PBtn = window.UNIODesignSystem_b6216a.Button;
const PT = window.SUCHE_TEILE;
const PD = window.PROJEKT_DATEN || {};
const PG = "var(--font-display)";
const { sEur: pEur, sQm: pQm, sBild: pBild } = PT;
const P_LISTE = "immobilien.html?ansicht=liste&k=projekte";

const pZimmer = (z) => (z == null ? null : String(z).replace(".", ",") + " Zimmer");
const pRahmen = (d) => PT.sVonBis(d.preis[0], d.preis[1], pEur);
const pEinheitName = (e) => e.top || (e.art === "Gewerbe" ? "Gewerbefläche" : "Wohnung");
const pFrei = (d) => (d.frei === d.gesamt ? "alle frei" : d.frei + " frei") + (d.reserviert ? ", " + d.reserviert + " reserviert" : "");
/* Ansprechperson: Founder tragen nur die Bezeichnung Founder, Partner ihr Haus, alle anderen keinen Zusatz */
function pPerson(d) {
  const m = PT.sMakler(d);
  if (!m) return null;
  return { ...m, anzeige: d.mkName || m.name, rolle: m.region || null };
}
const pEinheitLink = (e) => "https://app.unio.at/property/" + e.slug;
const PPfeil = ({ links }) => <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none", transform: links ? "scaleX(-1)" : "none" }}><path d="M3 8h10M9 4l4 4-4 4" /></svg>;

const PSTIL = `
.p-zeile{position:relative;border-radius:14px;transition:background 200ms ease}
.p-zeile::before{content:"";position:absolute;left:12px;right:12px;top:0;height:1px;background:var(--hairline-dark)}
.p-zeile:hover,.p-zeile:focus-visible{background:var(--paper-2)}
.p-zeile:hover::before,.p-zeile:hover + .p-zeile::before{opacity:0}
.p-reihe{transition:padding 320ms var(--ease-unio)}.p-reihe:hover,.p-reihe:focus-visible{padding-left:10px}
.p-kopfknopf{display:inline-flex;align-items:center;gap:6px;height:44px;padding:0;border:0;background:none;cursor:pointer;color:var(--text-muted);font-size:10.5px}
.p-kopfknopf[aria-pressed="true"]{color:var(--ink)}
.p-bildknopf{position:relative;display:block;padding:0;border:0;overflow:hidden;cursor:zoom-in;background:var(--paper-2);border-radius:var(--r-card)}
.p-bildknopf img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform var(--dur-slow) var(--ease-unio)}
.p-bildknopf:hover img,.p-bildknopf:focus-visible img{transform:scale(1.025)}
.p-zweit{display:flex;align-items:center;justify-content:center;gap:8px;height:48px;border-radius:999px;text-decoration:none;white-space:nowrap;color:var(--ink);font:500 15px var(--font-display);box-shadow:inset 0 0 0 1px var(--hairline-dark);transition:background 200ms ease}
.p-zweit:hover{background:var(--paper-2)}
.p-karte .p-zweit{background:var(--surface-raised);box-shadow:none}
.p-karte .p-zweit:hover{background:#fff}
.p-web{transition:background 200ms ease}.p-web:hover{background:#fff !important}
.p-feld{width:100%;height:52px;box-sizing:border-box;padding:0 16px;border:0;border-radius:14px;background:var(--paper-2);color:var(--ink);font:400 16px var(--font-display);outline:none;box-shadow:inset 0 0 0 1px transparent;transition:box-shadow 200ms ease}
.p-feld:focus-visible{box-shadow:inset 0 0 0 1.5px var(--ink)}
.p-feld[aria-invalid="true"]{box-shadow:inset 0 0 0 1.5px var(--signal)}
.p-licht{scrollbar-width:none;overflow-y:hidden;overscroll-behavior:contain}.p-licht::-webkit-scrollbar{display:none}
`;

/* ---------- Galerie: zuerst, ohne leere Felder. Schreibtisch: ein grosses Bild auf acht Spalten, daneben zwei auf vier.
   Bei einem oder zwei Bildern passt sich das Raster an. Handy: randlos zum Wischen, mit Zaehler. ---------- */
function PGalerie({ d, mob, oeffne }) {
  const n = d.bilder.length;
  const bahn = React.useRef(null);
  const [i, setI] = React.useState(0);
  if (mob) {
    const beiScroll = () => { const el = bahn.current; if (el) setI(Math.round(el.scrollLeft / el.clientWidth)); };
    return (
      <div style={{ position: "relative" }}>
        <div ref={bahn} onScroll={beiScroll} className="s-reihe" style={{ display: "flex", overflowX: "auto", scrollSnapType: "x mandatory" }}>
          {d.bilder.map((b, k) => (
            <button key={b} type="button" onClick={() => oeffne(k)} aria-label={"Bild " + (k + 1) + " von " + n + " groß ansehen"} style={{ position: "relative", flex: "0 0 100%", aspectRatio: "4 / 3", padding: 0, border: 0, background: "var(--paper-2)", scrollSnapAlign: "start", cursor: "zoom-in" }}>
              <img src={pBild(b, 1080)} alt={d.name + ", Bild " + (k + 1)} loading={k ? "lazy" : "eager"} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
            </button>
          ))}
        </div>
        {n > 1 && <span className="u-label" aria-hidden="true" style={{ position: "absolute", right: 14, bottom: 14, padding: "8px 12px", borderRadius: 999, fontSize: 10.5, background: "var(--glass-dark)", WebkitBackdropFilter: "blur(12px)", backdropFilter: "blur(12px)", color: "var(--text-inverse)" }}>{i + 1} / {n}</span>}
      </div>
    );
  }
  const kachel = (k, stil) => (
    <button key={k} type="button" className="p-bildknopf" onClick={() => oeffne(k)} aria-label={"Bild " + (k + 1) + " von " + n + " groß ansehen"} style={stil}>
      <img src={pBild(d.bilder[k], k ? 828 : 1920)} alt={d.name + ", Bild " + (k + 1)} />
    </button>
  );
  const HOEHE = "clamp(380px, 38vw, 620px)";
  return (
    <div style={{ position: "relative", padding: "0 6vw" }}>
      <div style={{ display: "grid", gridTemplateColumns: n === 1 ? "minmax(0, 1fr)" : `${pSp(8)} minmax(0, 1fr)`, gridTemplateRows: n >= 3 ? "minmax(0, 1fr) minmax(0, 1fr)" : "minmax(0, 1fr)", gap: 24, height: HOEHE }}>
        {kachel(0, { gridRow: n >= 3 ? "1 / span 2" : "auto" })}
        {n >= 2 && kachel(1, {})}
        {n >= 3 && kachel(2, {})}
      </div>
      {n > 3 && <button type="button" onClick={() => oeffne(0)} style={{ position: "absolute", right: "calc(6vw + 16px)", bottom: 16, height: 44, padding: "0 18px", border: 0, borderRadius: 999, cursor: "pointer", background: "rgba(253,252,250,0.94)", color: "var(--ink)", font: "500 14.5px " + PG, whiteSpace: "nowrap", boxShadow: "0 4px 14px rgba(11,10,9,0.18)" }}>Alle {n} Bilder</button>}
    </div>
  );
}

/* Bilder gross: eine Bahn zum Wischen, Pfeile und Tasten, Zaehler. Schliessen mit Escape oder Knopf. */
function PLicht({ d, start, zu }) {
  const bahn = React.useRef(null);
  const [i, setI] = React.useState(start);
  const n = d.bilder.length;
  const zeig = (k, weich) => { const el = bahn.current; if (!el) return; const z = Math.max(0, Math.min(n - 1, k)); el.scrollTo({ left: z * el.clientWidth, behavior: weich && !PT.S_RUHIG ? "smooth" : "auto" }); };
  React.useLayoutEffect(() => { zeig(start, false); }, []);
  React.useEffect(() => {
    const t = (e) => { if (e.key === "Escape") zu(); if (e.key === "ArrowRight") zeig(i + 1, true); if (e.key === "ArrowLeft") zeig(i - 1, true); };
    document.addEventListener("keydown", t);
    const alt = document.body.style.overflow; document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", t); document.body.style.overflow = alt; };
  }, [i]);
  const rund = { position: "absolute", width: 48, height: 48, borderRadius: "50%", border: 0, cursor: "pointer", display: "grid", placeItems: "center", background: "rgba(247,245,241,0.12)", color: "var(--text-inverse)" };
  return (
    <div role="dialog" aria-modal="true" aria-label={"Bilder von " + d.name} style={{ position: "fixed", inset: 0, zIndex: 140, background: "rgba(11,10,9,0.97)", animation: PT.S_RUHIG ? "none" : "sDunkel 220ms ease both" }}>
      <div ref={bahn} className="p-licht" onScroll={() => { const el = bahn.current; if (el) setI(Math.round(el.scrollLeft / el.clientWidth)); }} style={{ position: "absolute", inset: 0, display: "flex", overflowX: "auto", scrollSnapType: "x mandatory" }}>
        {d.bilder.map((b, k) => (
          <div key={b} style={{ flex: "0 0 100%", height: "100%", boxSizing: "border-box", padding: "76px 4vw 64px", scrollSnapAlign: "start", display: "grid", placeItems: "center" }}>
            <img src={pBild(b, 1920)} alt={d.name + ", Bild " + (k + 1)} loading={Math.abs(k - start) < 2 ? "eager" : "lazy"} style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain", borderRadius: 12 }} />
          </div>
        ))}
      </div>
      <span className="u-label" style={{ position: "absolute", left: "4vw", top: 30, fontSize: 11, color: "rgba(247,245,241,0.78)" }}>{i + 1} / {n}</span>
      <button type="button" aria-label="Schließen" onClick={zu} autoFocus style={{ ...rund, right: "4vw", top: 14 }}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9" /></svg></button>
      {n > 1 && i > 0 && <button type="button" aria-label="Voriges Bild" onClick={() => zeig(i - 1, true)} style={{ ...rund, left: "1.4vw", top: "calc(50% - 24px)" }}><PPfeil links /></button>}
      {n > 1 && i < n - 1 && <button type="button" aria-label="Nächstes Bild" onClick={() => zeig(i + 1, true)} style={{ ...rund, right: "1.4vw", top: "calc(50% - 24px)" }}><PPfeil /></button>}
    </div>
  );
}

/* ---------- Ansprechperson: eine Karte, ein Knopf. Anrufen und E-Mail als ruhige zweite Wahl.
   Darunter, wie in der Kontaktkarte der Live-Objektseite: die Website der Person (wenn es eine gibt) und
   "Weitere Immobilien von ...". Die Flaeche ist nie schwarz (Vorgabe Daniel, 01.12.2026): das UNIO Beige (--paper-2,
   dieselbe Flaeche wie die hellen Abschnitte der Seite) ist der Standard,
   Orange zum Vergleich ueber ?karte=orange. In Orange ist der Knopf dunkel, damit er sich abhebt. ---------- */
const P_ORANGE = /[?&]karte=orange(&|$)/.test(location.search);
const pAdresseKurz = (u) => u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
function PWeitere({ d, person, leise }) {
  const bahn = React.useRef(null);
  const [rand, setRand] = React.useState([false, false]);
  const liste = (window.SUCHE_DATEN || []).filter((x) => x.slug !== d.slug && !x.einheit && (d.mk ? x.mk === d.mk : d.mkName && x.mkName === d.mkName));
  const miss = () => { const el = bahn.current; if (el) setRand([el.scrollLeft > 4, el.scrollLeft + el.clientWidth < el.scrollWidth - 4]); };
  React.useEffect(() => { miss(); addEventListener("resize", miss); return () => removeEventListener("resize", miss); }, [liste.length]);
  if (!liste.length) return null;
  const preis = (x) => (x.projekt && x.preis ? "ab " : "") + pEur(x.preis) + (x.miete ? " pro Monat" : "");
  const ort = (x) => x.plz + " Wien" + (x.projekt ? ", Projekt" : "");
  const bild = (x, stil) => <span style={{ position: "relative", display: "block", borderRadius: 12, overflow: "hidden", background: "rgba(11,10,9,0.06)", ...stil }}><img src={pBild(x.img, 384)} alt={(x.projekt ? "Projekt" : x.typ) + " in " + x.bez} loading="lazy" onError={(ev) => { ev.currentTarget.style.visibility = "hidden"; }} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} /></span>;
  const zeilen = (x) => <React.Fragment><span style={{ display: "block", font: "500 15px/1.25 " + PG, letterSpacing: "-0.01em", color: "var(--ink)", whiteSpace: "nowrap" }}>{preis(x)}</span><span style={{ display: "block", marginTop: 3, font: "400 13.5px/1.3 " + PG, color: leise, whiteSpace: "nowrap" }}>{ort(x)}</span></React.Fragment>;
  const schub = (r) => { const el = bahn.current; if (el) el.scrollBy({ left: r * (el.clientWidth / 2 + 6), behavior: PT.S_RUHIG ? "auto" : "smooth" }); };
  const knopf = (r) => <button type="button" className="u-ziel-rund" aria-label={r > 0 ? "Weitere zeigen" : "Zurück"} onClick={() => schub(r)} style={{ position: "absolute", top: "calc((100% - 46px) / 2 - 18px)", [r > 0 ? "right" : "left"]: -8, width: 36, height: 36, borderRadius: "50%", border: 0, cursor: "pointer", display: "grid", placeItems: "center", background: "var(--ink)", color: "var(--paper)", boxShadow: "0 4px 14px rgba(11,10,9,0.22)" }}><PPfeil links={r < 0} /></button>;
  return (
    <div style={{ marginTop: 22, paddingTop: 20, borderTop: "1px solid rgba(11,10,9,0.12)" }}>
      <div style={{ font: "500 14.5px/1.35 " + PG, color: "var(--ink)", textWrap: "balance" }}>Weitere Immobilien von <span style={{ whiteSpace: "nowrap" }}>{person ? person.anzeige : "UNIO"}</span></div>
      {liste.length === 1
        ? <a href={PT.sLink(liste[0])} style={{ display: "grid", gridTemplateColumns: "112px minmax(0, 1fr)", gap: 14, alignItems: "center", marginTop: 14, textDecoration: "none" }}>{bild(liste[0], { aspectRatio: "4 / 3" })}<span style={{ minWidth: 0 }}>{zeilen(liste[0])}</span></a>
        : <div style={{ position: "relative", marginTop: 14 }}>
            <div ref={bahn} onScroll={miss} className="s-reihe" style={{ display: "flex", gap: 12, overflowX: "auto", scrollSnapType: "x mandatory" }}>
              {liste.map((x) => <a key={x.id} href={PT.sLink(x)} style={{ flex: "0 0 calc((100% - 12px) / 2)", minWidth: 0, scrollSnapAlign: "start", textDecoration: "none" }}>{bild(x, { aspectRatio: "4 / 3", marginBottom: 10 })}{zeilen(x)}</a>)}
            </div>
            {rand[0] && knopf(-1)}{rand[1] && knopf(1)}
          </div>}
    </div>
  );
}
function PKontakt({ d, person, oeffne, schmal }) {
  const leise = P_ORANGE ? "rgba(11,10,9,0.72)" : "var(--text-muted)";
  return (
    <div className="p-karte" style={{ background: P_ORANGE ? "var(--signal)" : "var(--paper-2)", borderRadius: "var(--r-card)", padding: 24 }}>
      {person && <React.Fragment>
        <div className="u-label" style={{ fontSize: 10.5, color: leise }}>Deine Ansprechperson</div>
        <div style={{ display: "flex", alignItems: "center", gap: 14, margin: "14px 0 22px" }}>
          <PKreis m={person} size={60} />
          <div style={{ minWidth: 0 }}>
            <div style={{ font: "500 clamp(15px, 1.25vw, 18px)/1.2 " + PG, letterSpacing: "-0.01em", color: "var(--ink)", whiteSpace: "nowrap" }}>{person.anzeige}</div>
            {person.rolle && <div style={{ marginTop: 4, font: "400 14px/1.3 " + PG, color: leise, whiteSpace: "nowrap" }}>{person.rolle}</div>}
          </div>
        </div>
      </React.Fragment>}
      <PBtn variant={P_ORANGE ? "solid" : "signal"} size={schmal ? "md" : "lg"} knob reveal={false} onClick={oeffne} style={{ width: "100%", justifyContent: "space-between", whiteSpace: "nowrap" }}>Unterlagen anfordern</PBtn>
      {(d.tel || d.mail) && <div style={{ display: "grid", gridTemplateColumns: d.tel && d.mail ? "1fr 1fr" : "1fr", gap: 8, marginTop: 8 }}>
        {d.tel && <a className="p-zweit" href={"tel:" + d.tel.replace(/\s/g, "")} aria-label={"Anrufen: " + d.tel}>Anrufen</a>}
        {d.mail && <a className="p-zweit" href={"mailto:" + d.mail + "?subject=" + encodeURIComponent("Anfrage zu " + d.name)}>E-Mail</a>}
      </div>}
      <p style={{ margin: "16px 0 0", font: "400 13.5px/1.5 " + PG, color: leise }}>Du bekommst Zugang zu allen Projektdetails, ganz ohne Registrierung.</p>
      {person && person.url && <a className="p-web" href={person.url} target="_blank" rel="noopener" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, marginTop: 18, padding: "14px 14px 14px 18px", borderRadius: 16, textDecoration: "none", background: "var(--surface-raised)" }}>
        <span style={{ minWidth: 0 }}>
          <span style={{ display: "block", font: "500 15px/1.25 " + PG, color: "var(--ink)", textWrap: "balance" }}>Website von <span style={{ whiteSpace: "nowrap" }}>{person.anzeige}</span></span>
          <span style={{ display: "block", marginTop: 3, font: "400 13.5px/1.3 " + PG, color: "var(--text-muted)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{pAdresseKurz(person.url)}</span>
        </span>
        <span aria-hidden="true" style={{ flex: "none", width: 36, height: 36, borderRadius: "50%", display: "grid", placeItems: "center", background: "var(--ink)", color: "var(--paper)" }}><PPfeil /></span>
      </a>}
      <PWeitere d={d} person={person} leise={leise} />
    </div>
  );
}

/* Anfrage: dieselben Pflichtfelder wie auf der Live-Seite (Anrede, Vorname, Nachname, E-Mail, Telefon).
   In der Vorschau wird nichts versendet, das steht nach dem Absenden auch so da. */
function PAnfrage({ d, person, zu, titel }) {
  const mob = pMob();
  const [w, setW] = React.useState({ anrede: "", vor: "", nach: "", mail: "", tel: "" });
  const [geprueft, setGeprueft] = React.useState(false);
  const [fertig, setFertig] = React.useState(false);
  const blatt = React.useRef(null);
  React.useEffect(() => {
    const el = blatt.current && blatt.current.querySelector("input"); if (el && !mob) el.focus({ preventScroll: true });
    const t = (e) => { if (e.key === "Escape") zu(); };
    document.addEventListener("keydown", t);
    const alt = document.body.style.overflow; document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", t); document.body.style.overflow = alt; };
  }, []);
  const gut = { anrede: !!w.anrede, vor: w.vor.trim().length > 1, nach: w.nach.trim().length > 1, mail: /^\S+@\S+\.\S+$/.test(w.mail.trim()), tel: w.tel.replace(/\D/g, "").length >= 6 };
  const alles = Object.values(gut).every(Boolean);
  const senden = (e) => { e.preventDefault(); setGeprueft(true); if (alles) setFertig(true); };
  const feld = (k, titel, typ, auto, modus) => (
    <label style={{ display: "block", minWidth: 0 }}>
      <span className="u-label" style={{ display: "block", marginBottom: 8, fontSize: 10.5, color: "var(--text-muted)" }}>{titel}</span>
      <input className="p-feld" type={typ} name={k} autoComplete={auto} inputMode={modus} required value={w[k]} aria-invalid={geprueft && !gut[k]} onChange={(e) => setW({ ...w, [k]: e.target.value })} />
    </label>
  );
  return (
    <div role="dialog" aria-modal="true" aria-label="Unterlagen anfordern" style={{ position: "fixed", inset: 0, zIndex: 120 }}>
      <div onClick={zu} style={{ position: "absolute", inset: 0, background: "rgba(11,10,9,0.38)", animation: PT.S_RUHIG ? "none" : "sDunkel 260ms ease both" }}></div>
      <div ref={blatt} style={{ position: "absolute", top: mob ? "6svh" : 12, right: mob ? 0 : 12, bottom: mob ? 0 : 12, left: mob ? 0 : "auto", width: mob ? "100%" : 520, display: "flex", flexDirection: "column", background: "var(--paper)", borderRadius: mob ? "24px 24px 0 0" : 24, boxShadow: "0 30px 80px rgba(11,10,9,0.28)", overflow: "hidden", animation: PT.S_RUHIG ? "none" : `${mob ? "sUnten" : "sSeite"} 380ms ${PT.S_KURVE} both` }}>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16, padding: mob ? "20px 20px 6px" : "22px 28px 8px" }}>
          <div style={{ minWidth: 0 }}>
            <h2 style={{ margin: 0, font: "500 26px/1.1 " + PG, letterSpacing: "-0.02em", color: "var(--ink)" }}>{fertig ? "Danke, " + w.vor.trim() + "." : "Unterlagen anfordern"}</h2>
            <p className="s-klemm2" style={{ margin: "8px 0 0", font: "400 15px/1.45 " + PG, color: "var(--text-muted)" }}>{titel || d.name}</p>
          </div>
          <button type="button" aria-label="Schließen" onClick={zu} style={{ flex: "none", width: 44, height: 44, borderRadius: "50%", border: 0, background: "var(--paper-2)", cursor: "pointer", display: "grid", placeItems: "center", color: "var(--ink)" }}><svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9" /></svg></button>
        </div>
        {fertig ? (
          <div style={{ flex: 1, padding: mob ? "18px 20px 24px" : "20px 28px 24px" }}>
            <p style={{ margin: 0, maxWidth: 420, font: "400 17px/1.6 " + PG, color: "var(--ink-2)" }}>{person ? person.anzeige + " meldet sich bei dir" : "Wir melden uns bei dir"} und schickt dir den Zugang zu allen Projektdetails.</p>
            <p style={{ margin: "14px 0 26px", font: "400 14px/1.5 " + PG, color: "var(--text-muted)" }}>Hinweis zur Vorschau: Hier wird noch nichts versendet.</p>
            <PBtn variant="solid" size="lg" onClick={zu}>Zurück zum Projekt</PBtn>
          </div>
        ) : (
          <form onSubmit={senden} noValidate style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column" }}>
            <div style={{ flex: 1, overflowY: "auto", overscrollBehavior: "contain", padding: mob ? "16px 20px 20px" : "18px 28px 22px", display: "grid", gap: 16, alignContent: "start" }}>
              <div>
                <span className="u-label" style={{ display: "block", marginBottom: 8, fontSize: 10.5, color: "var(--text-muted)" }}>Anrede</span>
                <div role="radiogroup" aria-label="Anrede" style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {["Frau", "Herr", "Keine Angabe"].map((a) => { const an = w.anrede === a; return (
                    <button key={a} type="button" role="radio" aria-checked={an} onClick={() => setW({ ...w, anrede: a })} style={{ height: 44, padding: "0 18px", border: 0, borderRadius: 999, cursor: "pointer", whiteSpace: "nowrap", font: "500 15px " + PG, background: an ? "var(--ink)" : "var(--paper-2)", color: an ? "var(--paper)" : "var(--ink)", boxShadow: geprueft && !gut.anrede ? "inset 0 0 0 1.5px var(--signal)" : "none", transition: "background 200ms ease, color 200ms ease" }}>{a}</button>); })}
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                {feld("vor", "Vorname", "text", "given-name")}
                {feld("nach", "Nachname", "text", "family-name")}
              </div>
              {feld("mail", "E-Mail", "email", "email", "email")}
              {feld("tel", "Telefon", "tel", "tel", "tel")}
              {geprueft && !alles && <p role="alert" style={{ margin: 0, font: "500 14.5px/1.4 " + PG, color: "var(--ink)" }}>Bitte füll die markierten Felder aus.</p>}
              <p style={{ margin: 0, font: "400 13px/1.55 " + PG, color: "var(--text-muted)" }}>Mit dem Absenden wirst du als Interessent:in registriert und erhältst deinen persönlichen Zugangslink per E-Mail. Im nächsten Schritt bestätigst du die Provisionssicherung, um alle Details zu sehen.</p>
            </div>
            <div style={{ padding: mob ? "14px 20px calc(14px + env(safe-area-inset-bottom))" : "16px 28px", borderTop: "1px solid var(--hairline-dark)", background: "var(--surface-raised)" }}>
              <PBtn variant="signal" size="lg" knob reveal={false} type="submit" style={{ width: "100%", justifyContent: "space-between" }}>Details anfordern</PBtn>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

/* ---------- Einheiten als Preisliste: eine Zeile je Einheit, filtern nach Zimmern, sortieren ueber die Spaltenkoepfe.
   Jede Zeile fuehrt zur Detailseite der Einheit. Reservierte Einheiten bleiben sichtbar, aber gedaempft. ---------- */
const P_SORT = [["top", 1, "Reihenfolge im Haus"], ["preis", 1, "Preis aufsteigend"], ["preis", -1, "Preis absteigend"], ["qm", 1, "Fläche aufsteigend"], ["qm", -1, "Fläche absteigend"]];
function PEinheiten({ d, mob }) {
  const [gruppe, setGruppe] = React.useState("alle");
  const [sort, setSort] = React.useState(["top", 1]);
  const [ganz, setGanz] = React.useState(false);
  const ein = d.einheiten.map((e, i) => ({ ...e, i }));
  const wohn = ein.filter((e) => e.art === "Wohnung"), gewerbe = ein.filter((e) => e.art !== "Wohnung");
  const zimmer = [...new Set(wohn.map((e) => e.zi).filter((z) => z != null))].sort((a, b) => a - b);
  const gruppen = [["alle", "Alle", ein.length]].concat(zimmer.map((z) => [z, pZimmer(z), wohn.filter((e) => e.zi === z).length]), gewerbe.length ? [["gewerbe", "Gewerbe", gewerbe.length]] : []);
  const wert = (e) => (sort[0] === "top" ? e.i : e[sort[0]] == null ? Infinity : e[sort[0]]);
  const liste = (gruppe === "alle" ? ein : gruppe === "gewerbe" ? gewerbe : wohn.filter((e) => e.zi === gruppe)).slice().sort((a, b) => (wert(a) - wert(b)) * sort[1] || a.i - b.i);
  const GRENZE = 8;
  const sicht = ganz || gruppe !== "alle" || liste.length <= GRENZE + 1 ? liste : liste.slice(0, GRENZE);
  const dreh = (k) => setSort(sort[0] === k ? (sort[1] === 1 ? [k, -1] : ["top", 1]) : [k, 1]);
  const SPALTEN = "72px minmax(0, 1fr) 76px 92px 124px 104px 16px";
  const kopf = (k, t) => (
    <button type="button" className="u-label p-kopfknopf" aria-pressed={sort[0] === k} onClick={() => dreh(k)} title={"Nach " + t + " sortieren"}>
      {t}<svg aria-hidden="true" width="9" height="9" viewBox="0 0 9 9" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: sort[0] === k ? 1 : 0.35, transform: sort[0] === k && sort[1] === -1 ? "rotate(180deg)" : "none" }}><path d="M4.5 8V1M1.5 4l3-3 3 3" /></svg>
    </button>
  );
  const status = (e) => (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 8, whiteSpace: "nowrap", font: "400 14.5px " + PG, color: e.status === "frei" ? "var(--ink)" : "var(--text-muted)" }}>
      <span aria-hidden="true" style={{ width: 7, height: 7, borderRadius: "50%", background: e.status === "frei" ? "var(--ink)" : "transparent", boxShadow: e.status === "frei" ? "none" : "inset 0 0 0 1.5px var(--text-muted)" }}></span>{e.status === "frei" ? "Frei" : "Reserviert"}
    </span>
  );
  const bild = (e, w, h) => <span style={{ position: "relative", display: "block", width: w, height: h, flex: "none", borderRadius: 10, overflow: "hidden", background: "var(--paper-2)" }}>{e.img && <img src={pBild(e.img, 256)} alt="" loading="lazy" onError={(ev) => { ev.currentTarget.style.visibility = "hidden"; }} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />}</span>;
  const lies = (e) => [pEinheitName(e), e.art === "Gewerbe" ? "Gewerbe" : null, pZimmer(e.zi), pQm(e.qm), pEur(e.preis), e.status === "frei" ? "frei" : "reserviert"].filter(Boolean).join(", ");
  return (
    <section id="einheiten" aria-labelledby="p-einheiten" style={{ scrollMarginTop: 110 }}>
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 16, flexWrap: "wrap" }}>
        <h2 id="p-einheiten" style={P_H2(mob)}>Einheiten</h2>
        <span style={{ font: "400 16px " + PG, color: "var(--text-muted)", whiteSpace: "nowrap" }}>{ein.length} im Verkauf, {ein.filter((e) => e.status === "frei").length} frei</span>
      </div>
      {gruppen.length > 2 && <div className="s-reihe" role="radiogroup" aria-label="Einheiten nach Zimmern" style={{ display: "flex", gap: 8, marginTop: 20, overflowX: "auto", marginInline: mob ? "-6vw" : 0, paddingInline: mob ? "6vw" : 0 }}>
        {gruppen.map(([k, t, n]) => { const an = gruppe === k; return (
          <button key={k} type="button" role="radio" aria-checked={an} onClick={() => setGruppe(k)} style={{ flex: "none", display: "inline-flex", alignItems: "center", gap: 8, height: 44, padding: "0 16px", border: 0, borderRadius: 999, cursor: "pointer", whiteSpace: "nowrap", font: "500 15px " + PG, background: an ? "var(--ink)" : "var(--paper-2)", color: an ? "var(--paper)" : "var(--ink)", transition: "background 200ms ease, color 200ms ease" }}>{t}<span className="u-label" style={{ fontSize: 11, letterSpacing: "0.04em", color: an ? "rgba(247,245,241,0.7)" : "var(--text-muted)" }}>{n}</span></button>); })}
      </div>}
      {mob
        ? <label style={{ position: "relative", display: "inline-flex", alignItems: "center", gap: 6, height: 44, marginTop: 8, font: "500 14.5px " + PG, color: "var(--ink)" }}>
            {P_SORT.find((s) => s[0] === sort[0] && s[1] === sort[1])[2]}<svg aria-hidden="true" width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3.5l3 3 3-3" /></svg>
            <select aria-label="Einheiten sortieren" value={sort.join("|")} onChange={(e) => { const [k, r] = e.target.value.split("|"); setSort([k, Number(r)]); }} style={{ position: "absolute", inset: 0, opacity: 0, cursor: "pointer" }}>{P_SORT.map((s) => <option key={s[2]} value={s[0] + "|" + s[1]}>{s[2]}</option>)}</select>
          </label>
        : <div style={{ display: "grid", gridTemplateColumns: SPALTEN, columnGap: 16, alignItems: "center", margin: "12px -12px 0", padding: "0 12px" }}>
            <span></span><span className="u-label" style={{ fontSize: 10.5, color: "var(--text-muted)" }}>Einheit</span>{kopf("zi", "Zimmer")}{kopf("qm", "Fläche")}{kopf("preis", "Preis")}<span className="u-label" style={{ fontSize: 10.5, color: "var(--text-muted)" }}>Status</span><span></span>
          </div>}
      <ol style={{ listStyle: "none", margin: mob ? "4px -12px 0" : "0 -12px", padding: 0 }}>
        {sicht.map((e) => (
          <li key={e.slug}>
            <a className="p-zeile" href={pEinheitLink(e)} aria-label={lies(e)} style={{ display: "grid", gridTemplateColumns: mob ? "64px minmax(0, 1fr) auto" : SPALTEN, columnGap: mob ? 14 : 16, alignItems: "center", padding: "12px", textDecoration: "none", color: "var(--ink)", fontVariantNumeric: "tabular-nums", opacity: e.status === "frei" ? 1 : 0.62 }}>
              {mob ? bild(e, 64, 64) : bild(e, 72, 54)}
              <span style={{ minWidth: 0 }}>
                <span style={{ display: "flex", alignItems: "baseline", gap: 10, font: "500 16.5px/1.25 " + PG, letterSpacing: "-0.01em", whiteSpace: "nowrap" }}>{pEinheitName(e)}{e.art === "Gewerbe" && e.top && <span className="u-label" style={{ fontSize: 10, color: "var(--text-muted)" }}>Gewerbe</span>}</span>
                {mob
                  ? <span style={{ display: "block", marginTop: 4, font: "400 14.5px/1.3 " + PG, color: "var(--text-muted)", whiteSpace: "nowrap" }}>{[pZimmer(e.zi), pQm(e.qm)].filter(Boolean).join(", ")}</span>
                  : e.t && <span style={{ display: "block", marginTop: 3, font: "400 13.5px/1.3 " + PG, color: "var(--text-muted)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{e.t}</span>}
              </span>
              {mob
                ? <span style={{ textAlign: "right" }}><span style={{ display: "block", font: "500 16.5px/1.25 " + PG, whiteSpace: "nowrap" }}>{pEur(e.preis)}</span><span style={{ display: "block", marginTop: 4, font: "400 14px/1.3 " + PG, color: "var(--text-muted)" }}>{e.status === "frei" ? "Frei" : "Reserviert"}</span></span>
                : <React.Fragment>
                    <span style={{ font: "400 16px " + PG }}>{e.zi == null ? "" : String(e.zi).replace(".", ",")}</span>
                    <span style={{ font: "400 16px " + PG, whiteSpace: "nowrap" }}>{pQm(e.qm)}</span>
                    <span style={{ font: "500 16.5px " + PG, whiteSpace: "nowrap" }}>{pEur(e.preis)}</span>
                    {status(e)}
                    <span style={{ color: "var(--text-muted)", display: "grid" }}><PPfeil /></span>
                  </React.Fragment>}
            </a>
          </li>
        ))}
      </ol>
      {sicht.length < liste.length && <button type="button" onClick={() => setGanz(true)} style={{ height: 44, marginTop: 8, padding: 0, border: 0, background: "none", cursor: "pointer", font: "500 15.5px " + PG, color: "var(--ink)", textDecoration: "underline", textUnderlineOffset: 4 }}>Alle {liste.length} Einheiten zeigen</button>}
      {d.gesamt > ein.length && <p style={{ margin: "14px 0 0", font: "400 14px/1.5 " + PG, color: "var(--text-muted)" }}>Das Projekt hat {d.gesamt} Einheiten. Hier stehen die, die gerade im Verkauf sind.</p>}
    </section>
  );
}

const P_H2 = (mob) => ({ margin: 0, font: `500 ${mob ? "clamp(28px, 7.4vw, 34px)" : "clamp(30px, 2.7vw, 42px)"}/1.06 ` + PG, letterSpacing: "-0.03em", color: "var(--ink)" });

/* ---------- Ueber das Projekt: die ersten zwei Absaetze, der Rest auf Wunsch. Alle Absaetze stehen im Quelltext. ---------- */
function PText({ d, mob }) {
  const [auf, setAuf] = React.useState(false);
  const lang = d.text.length > 2;
  return (
    <section aria-labelledby="p-ueber">
      <h2 id="p-ueber" style={P_H2(mob)}>Über das Projekt</h2>
      {d.zeile && <p style={{ margin: "20px 0 0", maxWidth: 680, font: `500 ${mob ? 18 : 20}px/1.35 ` + PG, letterSpacing: "-0.01em", color: "var(--ink)" }}>{d.zeile}</p>}
      <div style={{ marginTop: d.zeile ? 12 : 20, maxWidth: 680 }}>
        {d.text.map((t, i) => <p key={i} style={{ display: auf || i < 2 ? "block" : "none", margin: i ? "14px 0 0" : 0, font: `400 ${mob ? 16 : 17}px/1.65 ` + PG, color: "var(--ink-2)" }}>{t}</p>)}
      </div>
      {lang && <button type="button" aria-expanded={auf} onClick={() => setAuf(!auf)} style={{ height: 44, marginTop: 6, padding: 0, border: 0, background: "none", cursor: "pointer", font: "500 15.5px " + PG, color: "var(--ink)", textDecoration: "underline", textUnderlineOffset: 4 }}>{auf ? "Weniger zeigen" : "Weiterlesen"}</button>}
      {d.punkte.length > 0 && <ul style={{ listStyle: "none", margin: "24px 0 0", padding: "20px 0 0", borderTop: "1px solid var(--hairline-dark)", display: "grid", gridTemplateColumns: mob ? "1fr" : "1fr 1fr", gap: "12px 24px" }}>
        {d.punkte.map((t) => <li key={t} style={{ display: "flex", gap: 12, font: "400 15.5px/1.45 " + PG, color: "var(--ink)" }}><span aria-hidden="true" style={{ flex: "none", width: 6, height: 6, marginTop: 8, borderRadius: "50%", background: "var(--signal)" }}></span>{t}</li>)}
      </ul>}
    </section>
  );
}

/* ---------- Lage: Text, Karte mit ungefaehrem Standort (nur mit Zustimmung), Umgebung als Zahlen statt langer Ortsliste ---------- */
function PKarte({ o }) {
  const div = React.useRef(null);
  React.useEffect(() => {
    if (!window.L || !div.current || !o.ll) return;
    const m = window.L.map(div.current, { zoomControl: true, scrollWheelZoom: false, dragging: !window.L.Browser.mobile, tap: false }).setView(o.ll, 15);
    m.attributionControl.setPrefix(false);
    window.L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { className: "u-kacheln", maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" rel="noopener">OpenStreetMap</a>' }).addTo(m);
    window.L.circle(o.ll, { radius: 500, color: "#0B0A09", weight: 1.5, fillColor: "#FFAA09", fillOpacity: 0.22, interactive: false }).addTo(m);
    return () => { m.remove(); };
  }, []);
  return <div ref={div} role="img" aria-label={"Ungefähre Lage in " + o.plz + " Wien, " + o.bez} style={{ position: "absolute", inset: 0, background: "var(--paper-2)" }}></div>;
}
function PLage({ d, o, mob, kartenOk }) {
  const entf = (m) => (m == null ? "" : m < 100 ? "unter 100 m" : "ab " + m + " m");
  return (
    <section aria-labelledby="p-lage">
      <h2 id="p-lage" style={P_H2(mob)}>Lage</h2>
      {d.lage && <p style={{ margin: "20px 0 0", maxWidth: 680, font: `400 ${mob ? 16 : 17}px/1.65 ` + PG, color: "var(--ink-2)" }}>{d.lage}</p>}
      <div style={{ position: "relative", isolation: "isolate", marginTop: 24, aspectRatio: mob ? "4 / 3" : "16 / 8", borderRadius: "var(--r-card)", overflow: "hidden", background: "var(--paper-2)" }}>
        {kartenOk ? <PKarte o={o} /> : <window.KarteGesperrt />}
      </div>
      <p style={{ margin: "12px 0 0", font: "400 14px/1.5 " + PG, color: "var(--text-muted)" }}>Der Kreis zeigt die ungefähre Lage. Entfernungen beziehen sich darauf.</p>
      {d.umgebung.werte.length > 0 && <dl style={{ display: "grid", gridTemplateColumns: mob ? "1fr 1fr" : "repeat(4, minmax(0, 1fr))", gap: mob ? "24px 16px" : 24, margin: "32px 0 0" }}>
        {d.umgebung.werte.map(([t, w, n]) => (
          <div key={t} style={{ minWidth: 0 }}>
            <dt className="u-label" style={{ fontSize: 10.5, color: "var(--text-muted)", whiteSpace: "nowrap" }}>{t}</dt>
            <dd style={{ margin: "10px 0 0", font: "500 34px/1 " + PG, letterSpacing: "-0.03em", color: "var(--ink)", fontVariantNumeric: "tabular-nums" }}>{w.includes("/") ? <React.Fragment>{w.split("/")[0]}<span style={{ font: "400 16px " + PG, letterSpacing: 0, color: "var(--text-muted)" }}> von {w.split("/")[1]}</span></React.Fragment> : <React.Fragment>{w}<span style={{ font: "400 16px " + PG, letterSpacing: 0, color: "var(--text-muted)" }}> von 100</span></React.Fragment>}</dd>
            <dd style={{ margin: "8px 0 0", font: "400 14px/1.4 " + PG, color: "var(--text-muted)" }}>{n}</dd>
          </div>
        ))}
      </dl>}
      {d.umgebung.orte.length > 0 && <ul style={{ listStyle: "none", margin: "28px 0 0", padding: 0, display: "grid", gridTemplateColumns: mob ? "1fr" : "1fr 1fr", columnGap: 24 }}>
        {d.umgebung.orte.map(([t, n, m]) => (
          <li key={t} style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 16, padding: "14px 0", borderTop: "1px solid var(--hairline-dark)", font: "400 15.5px/1.3 " + PG }}>
            <span style={{ color: "var(--ink)", whiteSpace: "nowrap" }}>{t}</span>
            <span style={{ color: "var(--text-muted)", whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" }}>{n} {n === 1 ? "Ort" : "Orte"}, {entf(m)}</span>
          </li>
        ))}
      </ul>}
    </section>
  );
}

/* Strukturierte Daten der Projektseite: Wohnanlage mit Preisrahmen und Einheiten */
function PStruktur({ d, o }) {
  const daten = {
    "@context": "https://schema.org", "@type": "ApartmentComplex", name: d.name, description: d.kurz || d.text[0] || "", url: PT.sLinkLive(o), image: d.bilder.slice(0, 5),
    address: { "@type": "PostalAddress", postalCode: o.plz, addressLocality: "Wien", addressRegion: o.bez, addressCountry: "AT" },
    geo: { "@type": "GeoCoordinates", latitude: o.ll[0], longitude: o.ll[1] }, numberOfAccommodationUnits: d.gesamt,
    offers: { "@type": "AggregateOffer", lowPrice: d.preis[0], highPrice: d.preis[1], priceCurrency: "EUR", offerCount: d.frei },
    containsPlace: d.einheiten.map((e) => Object.assign({ "@type": e.art === "Gewerbe" ? "Place" : "Apartment", name: pEinheitName(e), url: pEinheitLink(e) },
      e.qm ? { floorSize: { "@type": "QuantitativeValue", value: e.qm, unitCode: "MTK" } } : {}, e.zi && e.art !== "Gewerbe" ? { numberOfRooms: e.zi } : {})),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(daten) }} />;
}

/* ---------- Die Projektseite ---------- */
function ProjektSeite({ slug }) {
  const mob = pMob();
  const d = PD[slug], o = (window.SUCHE_DATEN || []).find((x) => x.projekt && x.slug === slug);
  const [licht, setLicht] = React.useState(null);
  const [anfrage, setAnfrage] = React.useState(false);
  const [kopiert, setKopiert] = React.useState(false);
  const [weite, setWeite] = React.useState(() => window.innerWidth);
  React.useEffect(() => { const on = () => setWeite(window.innerWidth); addEventListener("resize", on); return () => removeEventListener("resize", on); }, []);
  const cookies = window.useCookies();
  React.useEffect(() => { if (d) document.title = d.name + ", Projekt in " + o.plz + " Wien, UNIO"; window.scrollTo(0, 0); }, [slug]);
  if (!d || !o) return (
    <main style={{ background: "var(--paper)", padding: mob ? "140px 6vw 120px" : "200px 6vw 160px" }}>
      <h1 style={{ margin: 0, font: `500 ${mob ? 36 : 56}px/1.02 ` + PG, letterSpacing: "-0.03em", color: "var(--ink)" }}>Dieses Projekt gibt es nicht mehr.</h1>
      <p style={{ margin: "16px 0 28px", font: "400 17px/1.6 " + PG, color: "var(--text-muted)" }}>Vielleicht ist es verkauft. Die aktuellen Projekte findest du in der Suche.</p>
      <PBtn variant="signal" size="lg" knob onClick={() => { location.href = P_LISTE; }}>Alle Projekte</PBtn>
    </main>
  );
  const eng = mob || weite < 1040;
  const person = pPerson(d);
  const titel = PT.sUeberschrift(o), eigen = titel === d.name;
  const teilen = async () => { try { await navigator.clipboard.writeText(location.href); setKopiert(true); setTimeout(() => setKopiert(false), 2200); } catch (e) { /* kein Zugriff auf die Zwischenablage */ } };
  const andere = (window.SUCHE_DATEN || []).filter((x) => x.projekt && x.slug !== slug);
  const eck = [
    ["Preis", pRahmen(d), "Kaufpreis je Einheit"],
    ["Einheiten", String(d.gesamt), pFrei(d)],
    ["Wohnfläche", PT.sVonBis(d.qm[0], d.qm[1], PT.sRund), (d.zi[0] === d.zi[1] ? d.zi[0] : d.zi[0] + " bis " + d.zi[1]) + " Zimmer"],
  ];
  const ABSTAND = mob ? 56 : 80;
  return (
    <main style={{ background: "var(--paper)", padding: mob ? "92px 0 132px" : "112px 0 140px" }}>
      <style dangerouslySetInnerHTML={{ __html: PT.SSTIL + PSTIL }} />
      <PStruktur d={d} o={o} />
      <nav aria-label="Pfad" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, padding: "0 6vw", height: 44, marginBottom: mob ? 8 : 16 }}>
        <a href={P_LISTE} style={{ display: "inline-flex", alignItems: "center", gap: 8, height: 44, textDecoration: "none", font: "500 15px " + PG, color: "var(--ink)", whiteSpace: "nowrap" }}><PPfeil links />Alle Projekte</a>
        <button type="button" onClick={teilen} style={{ height: 44, padding: 0, border: 0, background: "none", cursor: "pointer", font: "500 15px " + PG, color: "var(--ink)", whiteSpace: "nowrap" }}><span role="status">{kopiert ? "Link kopiert" : "Teilen"}</span></button>
      </nav>

      <PGalerie d={d} mob={mob} oeffne={setLicht} />

      <div style={{ padding: "0 6vw", marginTop: mob ? 28 : 48, display: "grid", gridTemplateColumns: eng ? "minmax(0, 1fr)" : `${pSp(8)} minmax(0, 1fr)`, columnGap: 24, alignItems: "start" }}>
        <div style={{ minWidth: 0 }}>
          <header>
            <div className="u-label" style={{ fontSize: 11, color: "var(--text-muted)" }}>{eigen ? "Projekt, " + d.art : "Projekt"}</div>
            <h1 style={{ margin: "14px 0 0", font: `500 ${eigen ? (mob ? "clamp(48px, 15vw, 72px)" : "clamp(64px, 7vw, 120px)") : (mob ? "clamp(38px, 11vw, 52px)" : "clamp(48px, 5vw, 84px)")}/${eigen ? 0.94 : 0.98} ` + PG, letterSpacing: "-0.04em", color: "var(--ink)", textWrap: "balance" }}>{titel}</h1>
            {!eigen && <p style={{ margin: "16px 0 0", maxWidth: 680, font: `500 ${mob ? 18 : 21}px/1.3 ` + PG, letterSpacing: "-0.01em", color: "var(--ink)", textWrap: "balance" }}>{d.name}</p>}
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: eigen ? 20 : 14, font: "400 16.5px/1.3 " + PG, color: "var(--text-muted)" }}>
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none" }}>{PT.S_PIN}</svg>{o.plz} Wien, {o.bez}
            </div>
            {d.kurz && <p style={{ margin: "22px 0 0", maxWidth: 680, font: `400 ${mob ? 17 : 19}px/1.55 ` + PG, color: "var(--ink-2)" }}>{d.kurz}</p>}
          </header>
          <dl style={{ display: "grid", gridTemplateColumns: mob ? "1fr 1fr" : "minmax(0, 2fr) minmax(0, 1fr) minmax(0, 1.3fr)", gap: mob ? "22px 16px" : 24, margin: mob ? "28px 0 0" : "36px 0 0", padding: mob ? "22px 0" : "26px 0", borderTop: "1px solid var(--hairline-dark)", borderBottom: "1px solid var(--hairline-dark)" }}>
            {eck.map(([t, w, n], i) => (
              <div key={t} style={{ minWidth: 0, gridColumn: mob && i === 0 ? "1 / -1" : "auto" }}>
                <dt className="u-label" style={{ fontSize: 10.5, color: "var(--text-muted)" }}>{t}</dt>
                <dd style={{ margin: "10px 0 0", font: `500 ${mob ? (i === 0 ? "clamp(20px, 5.6vw, 24px)" : "20px") : "clamp(18px, 1.7vw, 25px)"}/1.15 ` + PG, letterSpacing: "-0.02em", color: "var(--ink)", whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" }}>{w}</dd>
                <dd style={{ margin: "6px 0 0", font: "400 14px/1.35 " + PG, color: "var(--text-muted)" }}>{n}</dd>
              </div>
            ))}
          </dl>
          {eng && <div style={{ marginTop: 28 }}><PKontakt d={d} person={person} oeffne={() => setAnfrage(true)} /></div>}
          <div style={{ marginTop: ABSTAND }}><PEinheiten d={d} mob={mob} /></div>
          <div style={{ marginTop: ABSTAND }}><PText d={d} mob={mob} /></div>
          <div style={{ marginTop: ABSTAND }}><PLage d={d} o={o} mob={mob} kartenOk={!!(cookies && cookies.karten)} /></div>
        </div>
        {!eng && <aside style={{ position: "sticky", top: 104, minWidth: 0 }}><PKontakt d={d} person={person} oeffne={() => setAnfrage(true)} schmal={weite < 1280} /></aside>}
      </div>

      {andere.length > 0 && <section aria-labelledby="p-weitere" style={{ marginTop: mob ? 72 : 120 }}>
        <div style={{ padding: "0 6vw", display: "grid", gridTemplateColumns: mob ? "1fr" : `${pSp(7)} minmax(0, 1fr)`, gap: mob ? 12 : 24, alignItems: "end" }}>
          <h2 id="p-weitere" style={{ margin: 0, font: `500 ${mob ? "clamp(30px, 8vw, 38px)" : "clamp(34px, 3.6vw, 60px)"}/1.06 ` + PG, letterSpacing: "-0.03em", color: "var(--ink)" }}>Weitere Projekte<span style={{ color: "var(--signal)" }}>.</span></h2>
          <div style={{ display: "flex", justifyContent: mob ? "flex-start" : "flex-end" }}><a href={P_LISTE} style={{ display: "inline-flex", alignItems: "center", gap: 8, height: 44, textDecoration: "none", font: "500 15.5px " + PG, color: "var(--ink)", whiteSpace: "nowrap" }}>Alle Projekte<PPfeil /></a></div>
        </div>
        <div className={mob ? "s-reihe" : undefined} style={mob
          ? { display: "flex", gap: 16, marginTop: 24, padding: "0 6vw", overflowX: "auto", scrollSnapType: "x mandatory", scrollPaddingInline: "6vw" }
          : { display: "grid", gridTemplateColumns: `repeat(${weite >= 1100 ? 3 : 2}, minmax(0, 1fr))`, gap: 24, marginTop: 40, padding: "0 6vw" }}>
          {andere.map((x) => <div key={x.id} style={mob ? { flex: "0 0 84%", minWidth: 0, scrollSnapAlign: "start" } : { minWidth: 0 }}><PT.SKachel o={x} /></div>)}
        </div>
      </section>}

      {/* Handy: Preis und Anfrage bleiben erreichbar, wie die Leiste unten bei Airbnb */}
      {mob && <div style={{ position: "fixed", left: 0, right: 0, bottom: 0, zIndex: 60, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, padding: "12px 6vw calc(12px + env(safe-area-inset-bottom))", background: "var(--paper)", boxShadow: "0 -1px 0 var(--hairline-dark)" }}>
        <div style={{ minWidth: 0 }}>
          <div style={{ font: "500 17px/1.2 " + PG, letterSpacing: "-0.01em", color: "var(--ink)", whiteSpace: "nowrap" }}>ab {pEur(d.preis[0])}</div>
          <div style={{ marginTop: 3, font: "400 13.5px/1.2 " + PG, color: "var(--text-muted)", whiteSpace: "nowrap" }}>{d.frei} von {d.gesamt} frei</div>
        </div>
        <PBtn variant="signal" size="md" knob reveal={false} onClick={() => setAnfrage(true)}>Anfragen</PBtn>
      </div>}
      {licht != null && <PLicht d={d} start={licht} zu={() => setLicht(null)} />}
      {anfrage && <PAnfrage d={d} person={person} titel={eigen ? titel : titel + ", " + o.plz + " Wien"} zu={() => setAnfrage(false)} />}
    </main>
  );
}

/* ---------- Breite Projektkarte fuer die Liste (Thema Projekte): ein Projekt ist ein Haus mit vielen Einheiten,
   also zeigt die Karte, was drin ist. Rechte Seite, zweimal ueberarbeitet am 01.12.2026 (Daniel: nicht clean genug,
   es muss high end aussehen, Massstab sind ausgezeichnete Seiten).
   Angesehen: ERA Residence (Awwwards Site of the Day, era-residence.com/apartments) und Horizonte Village
   (Awwwards Site of the Day, horizonte-village.com/selection). Beide arbeiten mit denselben Mitteln:
   1 nur zwei Schriftstufen: winzige Etiketten in Versalien und eine grosse Zeile je Aussage, nichts dazwischen,
   2 die Zahl der verfuegbaren Einheiten als riesige Ziffer neben dem Titel ("Apartments 25", "Villas available 23"),
   3 Haarlinien statt gefuellter Felder, jede Einheit mit Nummer als Etikett ("No. 1", "Nº 011"),
   4 eine Farbe plus ein Akzent, viel Weissraum.
   Hier: oben Etiketten (Nummer des Projekts, Lage), dann Titel und daneben die freie Stueckzahl als grosse Ziffer,
   darunter Preis und Wohnflaeche, dann die drei guenstigsten freien Wohnungen als Zeilen mit Haarlinien.
   Beim Ueberfahren einer Zeile zeigt das grosse Bild links diese Wohnung (weiches Ueberblenden, nichts springt).
   Die ganze Karte fuehrt zur Projektseite, die Einheiten-Zeilen direkt zur Einheit. ---------- */
function ProjektKarte({ o, nr, von }) {
  const mob = pMob();
  const d = PD[o.slug];
  const [h, setH] = React.useState(false);
  const [vor, setVor] = React.useState(null);
  const m = PT.sMakler(o);
  if (!d) return <PT.SKachel o={o} />;
  const titel = PT.sUeberschrift(o), eigen = titel === d.name;
  const frei = d.einheiten.filter((e) => e.status === "frei");
  const wahl = (frei.some((e) => e.art === "Wohnung") ? frei.filter((e) => e.art === "Wohnung") : frei).slice().sort((a, b) => a.preis - b.preis).slice(0, 3);
  const zwei = (n) => String(n).padStart(2, "0");
  const etikett = { fontSize: 10.5, color: "var(--text-muted)", whiteSpace: "nowrap" };
  const eins = { whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" };
  const WERT = `500 ${mob ? "21px" : "clamp(20px, 1.85vw, 27px)"}/1.1 ` + PG;
  const ZEILE = (mob ? 15.5 : 16.5) + "px/1.3 " + PG;
  const linie = "1px solid var(--hairline-dark)";
  return (
    <article id={"s-" + o.id} onMouseEnter={() => setH(true)} onMouseLeave={() => { setH(false); setVor(null); }}
      style={{ position: "relative", display: "grid", gridTemplateColumns: mob ? "minmax(0, 1fr)" : "minmax(0, 7fr) minmax(0, 5fr)", background: "var(--surface-raised)", borderRadius: "var(--r-card)", padding: 8, boxShadow: h ? "inset 0 0 0 1px var(--hairline-dark), var(--shadow-soft)" : "inset 0 0 0 1px var(--hairline-dark)", transition: "box-shadow var(--dur-fast) var(--ease-unio)" }}>
      <a href={PT.sLink(o)} aria-label={"Projekt ansehen: " + titel + ", " + o.plz + " Wien, ab " + pEur(d.preis[0]) + ", " + d.frei + " von " + d.gesamt + " Einheiten frei"} style={{ position: "absolute", inset: 0, zIndex: 1, borderRadius: "var(--r-card)" }}></a>
      <div style={{ position: "relative", minHeight: mob ? 0 : 500, aspectRatio: mob ? "4 / 3" : "auto", borderRadius: "calc(var(--r-card) - 8px)", overflow: "hidden", background: "var(--paper-2)" }}>
        <img src={pBild(o.img, mob ? 828 : 1200)} alt={"Projekt in " + o.bez} loading="lazy" onError={(e) => { e.currentTarget.style.visibility = "hidden"; }} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", transform: h ? "scale(1.025)" : "none", transition: "transform var(--dur-slow) var(--ease-unio)" }} />
        {!mob && wahl.map((e, i) => e.img && <img key={e.slug} src={pBild(e.img, 1200)} alt="" aria-hidden="true" loading="lazy" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: vor === i ? 1 : 0, transition: PT.S_RUHIG ? "none" : "opacity 420ms var(--ease-unio)" }} />)}
        <span style={{ position: "absolute", left: 12, top: 12, display: "flex", gap: 6 }}>
          <span className="u-label" style={PT.sTag("rgba(253,252,250,0.94)", "var(--ink)")}>Zum Verkauf</span>
          <span className="u-label" style={PT.sTag("var(--ink)", "var(--paper)")}>Projekt</span>
        </span>
        <span className="u-label" style={{ ...PT.sTag("var(--glass-dark)", "var(--text-inverse)"), position: "absolute", left: 12, bottom: 12, WebkitBackdropFilter: "blur(12px)", backdropFilter: "blur(12px)" }}>{vor != null ? pEinheitName(wahl[vor]) : d.bilder.length + (d.bilder.length === 1 ? " Bild" : " Bilder")}</span>
        {m && <PMarke m={m} oben={12} rechts={12} />}
      </div>
      <div style={{ display: "flex", flexDirection: "column", minWidth: 0, padding: mob ? "22px 12px 8px" : "30px 30px 22px 40px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 16 }}>
          <span className="u-label" style={etikett}>{nr ? "Projekt " + zwei(nr) + " / " + zwei(von) : "Projekt"}</span>
          <span className="u-label" style={etikett}>{o.plz} Wien, {o.bez}</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) auto", columnGap: 20, alignItems: "end", marginTop: mob ? 30 : 48 }}>
          <div style={{ minWidth: 0 }}>
            <h3 style={{ margin: 0, font: `500 ${eigen ? (mob ? "clamp(38px, 11vw, 46px)" : "clamp(40px, 4vw, 64px)") : (mob ? "clamp(26px, 7.4vw, 31px)" : "clamp(27px, 2.5vw, 40px)")}/1 ` + PG, letterSpacing: "-0.035em", color: "var(--ink)", textWrap: "balance" }}>{titel}</h3>
            <div className="u-label" style={{ ...etikett, marginTop: 14 }}>{eigen ? d.art + ", " : ""}{d.zi[0] === d.zi[1] ? d.zi[0] : d.zi[0] + " bis " + d.zi[1]} Zimmer</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ font: `500 ${mob ? "clamp(64px, 19vw, 80px)" : "clamp(72px, 7vw, 112px)"}/0.8 ` + PG, letterSpacing: "-0.055em", color: "var(--ink)", fontVariantNumeric: "tabular-nums" }}>{d.frei}</div>
            <div className="u-label" style={{ ...etikett, marginTop: 14 }}>{d.frei === d.gesamt ? "Einheiten, alle frei" : "frei von " + d.gesamt}</div>
          </div>
        </div>
        <div style={{ marginTop: "auto", paddingTop: mob ? 28 : 36 }}>
          <dl style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)", columnGap: 20, margin: 0, padding: "18px 0 20px", borderTop: linie }}>
            <div style={{ minWidth: 0 }}><dt className="u-label" style={etikett}>Preis</dt><dd style={{ ...eins, margin: "10px 0 0", font: WERT, letterSpacing: "-0.025em", color: "var(--ink)", fontVariantNumeric: "tabular-nums" }}>ab {pEur(d.preis[0])}</dd></div>
            <div style={{ minWidth: 0 }}><dt className="u-label" style={etikett}>Wohnfläche</dt><dd style={{ ...eins, margin: "10px 0 0", font: WERT, letterSpacing: "-0.025em", color: "var(--ink)", fontVariantNumeric: "tabular-nums" }}>{PT.sVonBis(d.qm[0], d.qm[1], PT.sRund)}</dd></div>
          </dl>
          <ul aria-label={"Günstigste freie " + (wahl.some((e) => e.art !== "Wohnung") ? "Einheiten" : "Wohnungen")} style={{ position: "relative", zIndex: 2, listStyle: "none", margin: 0, padding: 0 }}>
            {wahl.map((e, i) => (
              <li key={e.slug} style={{ borderTop: linie }}>
                <a className="p-reihe" href={pEinheitLink(e)} onMouseEnter={() => setVor(i)} onMouseLeave={() => setVor(null)} onFocus={() => setVor(i)} onBlur={() => setVor(null)} aria-label={[pEinheitName(e), pZimmer(e.zi), pQm(e.qm), pEur(e.preis)].filter(Boolean).join(", ")}
                  style={{ display: "grid", gridTemplateColumns: mob ? "72px minmax(0, 1fr) auto" : "96px minmax(0, 1fr) auto", columnGap: mob ? 10 : 16, alignItems: "center", minHeight: mob ? 50 : 54, textDecoration: "none", color: "var(--ink)", font: "400 " + ZEILE, fontVariantNumeric: "tabular-nums" }}>
                  <span className="u-label" style={{ ...etikett, ...eins, color: "var(--ink)" }}>{pEinheitName(e)}</span>
                  <span style={eins}>{[pZimmer(e.zi), PT.sRund(e.qm)].filter(Boolean).join(", ")}</span>
                  <span style={{ whiteSpace: "nowrap", fontWeight: 500 }}>{pEur(e.preis)}</span>
                </a>
              </li>
            ))}
          </ul>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, paddingTop: 16, borderTop: linie }}>
            <span style={{ font: "500 " + ZEILE, color: "var(--ink)", whiteSpace: "nowrap" }}>Projekt ansehen</span>
            <span aria-hidden="true" style={{ flex: "none", width: 44, height: 44, borderRadius: "50%", display: "grid", placeItems: "center", background: h && vor == null ? "var(--signal)" : "var(--ink)", color: h && vor == null ? "var(--ink)" : "var(--paper)", transition: "background var(--dur-fast) var(--ease-unio), color var(--dur-fast) var(--ease-unio)" }}><PPfeil /></span>
          </div>
        </div>
      </div>
    </article>
  );
}

window.ProjektSeite = ProjektSeite;
window.ProjektKarte = ProjektKarte;
