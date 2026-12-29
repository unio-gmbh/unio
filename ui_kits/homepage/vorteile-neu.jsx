/* Produktvorteile auf der Startseite, Entwuerfe nach dem Vorbild vonder.ai (Auftrag Daniel, 29.12.2026).
   Nur in Variante 2 bis 4 und nur mit ?vorteile=a, b, c, d oder s in der Adresse. Ohne die Angabe bleibt der bisherige
   Abschnitt "Raum. Technologie. Mensch." mit den Textkacheln stehen.

   Vorlage sind fuenf Bildschirmfotos von Daniel ("finde diese Elemente besonders cool"). Die Bewegungen sind aus dem
   Vergleich der Fotos abgelesen und selbst gebaut, nicht von der Seite uebernommen:
     A  VorteileListe   "What you will love": links eine senkrechte Linie, die sich beim aktiven Punkt fuellt, Vorschaubilder
                        daneben, rechts ein grosses Bild mit einem Glasfeld, in dem die Auswahl von Feld zu Feld gleitet.
     B  VorteileReihe   "Less phone. More presence.": die Ueberschrift bleibt stehen, die Karten ziehen beim Scrollen quer durch.
                        Jede Karte ist eine kleine Szene: Glasleiste mit Sprache, Bausteine, die sich zusammenfuegen, Meldungen.
     C  VorteileNetz    "A living map of your mind": ein Netz waechst, Impulse laufen durch die Aeste, Schilder erscheinen am
                        Ende. Bei UNIO liegen die Enden auf den echten Lagen der Objekte in Wien.
     D  VorteileFragen  "A day with VONDER": ein Kreis, ein wandernder Punkt, Frage und Antwort ueber einem Bild.
     s  Netz, Liste und Reihe zusammen, so wie sie auf der Startseite stehen koennten (Reihe statt des System-Rasters).

   Abweichungen vom Vorbild wegen unserer Regeln: keine schwarzen Karten (die Meldungen stehen auf Beige), Rundungen und
   Schriften von UNIO, Orange als einziger Akzent. Keine erfundenen Zahlen oder Stimmen: Die Szenen zeigen Ablaeufe,
   echten Personen werden keine Saetze in den Mund gelegt.
   Bilder und Filme: assets/vorteile, aus vorhandenem Material (Objekte, Smart Exposes, Plattform). */
const { useMobile: vMob, spalten: vSp, LebBild: VLeb, edDatei: vEd } = window;
const VBtn = window.UNIODesignSystem_b6216a.Button;
const V_RUHIG = typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
const V_KURVE = "cubic-bezier(0.32, 0.72, 0, 1)";
const VG = "var(--font-display)";
const V_PFAD = "../../assets/vorteile/";
const V_STIL = `
@keyframes vFuell{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@keyframes vAuf{from{clip-path:inset(100% 0 0 0)}to{clip-path:inset(0 0 0 0)}}
@keyframes vHoch{from{transform:translateY(14%) scale(1.06)}to{transform:none}}
@keyframes vDa{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
@keyframes vHaken{from{stroke-dashoffset:16}to{stroke-dashoffset:0}}
@keyframes vBalken{from{transform:scaleY(0)}to{transform:scaleY(1)}}
@keyframes vPuls{0%,100%{opacity:1}50%{opacity:.35}}
@keyframes vFuellY{from{transform:scaleY(0)}to{transform:scaleY(1)}}
@keyframes vWort{from{opacity:0;filter:blur(6px);transform:translateY(5px)}to{opacity:1;filter:blur(0);transform:none}}
@keyframes vTon{0%,100%{transform:scaleY(.28)}50%{transform:scaleY(1)}}
@keyframes vFertig{0%,40%{opacity:0;transform:translateY(8px)}48%,86%{opacity:1;transform:none}96%,100%{opacity:0;transform:translateY(-4px)}}
@keyframes vSchwebe{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
@keyframes vZeilen{0%,34%{transform:scaleX(0)}52%,100%{transform:scaleX(1)}}
/* Bausteine: verstreut herein, dann in einer Reihe zusammen, kurz halten, wieder auseinander */
@keyframes vTeilA{0%{opacity:0;transform:translate(96cqw,-34cqh) scale(1.24)}12%,20%{opacity:1;transform:translate(48cqw,14cqh) scale(1.24)}40%,86%{opacity:1;transform:none}100%{opacity:0;transform:translate(0,-6cqh) scale(.96)}}
@keyframes vTeilB{0%{opacity:0;transform:translate(-70cqw,20cqh) scale(1.24)}12%,20%{opacity:1;transform:translate(-9cqw,13cqh) scale(1.24)}40%,86%{opacity:1;transform:none}100%{opacity:0;transform:translate(0,-6cqh) scale(.96)}}
@keyframes vTeilC{0%{opacity:0;transform:translate(-30cqw,-70cqh) scale(1.24)}12%,20%{opacity:1;transform:translate(-32cqw,-30cqh) scale(1.24)}40%,86%{opacity:1;transform:none}100%{opacity:0;transform:translate(0,-6cqh) scale(.96)}}
.v-glas{background:rgba(247,245,241,.15);-webkit-backdrop-filter:blur(22px) saturate(1.25);backdrop-filter:blur(22px) saturate(1.25);box-shadow:inset 0 0 0 1px rgba(255,255,255,.18),inset 0 1px 0 rgba(255,255,255,.35),0 24px 60px -24px rgba(11,10,9,.5);color:var(--text-inverse)}
.v-szene{container-type:size}
.v-zeile:hover .v-titel{color:var(--ink) !important}
.v-zeile:focus-visible,.v-knopf:focus-visible{outline:2px solid var(--signal);outline-offset:4px;border-radius:6px}
.v-link{color:var(--ink);text-decoration:none;background:linear-gradient(currentColor,currentColor) 0 100%/100% 1px no-repeat;transition:background-size 450ms ${V_KURVE}}
.v-link:hover{background-size:0 1px;background-position:100% 100%}
.v-reihe{scrollbar-width:none;overscroll-behavior-x:contain}.v-reihe::-webkit-scrollbar{display:none}
`;

/* ---------- Medien ---------- */
/* Ein Bild oder ein Film aus assets/vorteile. Das Standbild steht sofort, der Film wird erst geladen, wenn er gebraucht wird,
   und laeuft nur, solange er zu sehen ist (an). */
function VBild({ name, film, pos, alt = "", an = true, stil }) {
  const ref = React.useRef(null);
  const [da, setDa] = React.useState(false);
  const [war, setWar] = React.useState(false);
  const laeuft = film && an && !V_RUHIG;
  React.useEffect(() => { if (laeuft) setWar(true); }, [laeuft]);
  React.useEffect(() => { const v = ref.current; if (!v) return; if (laeuft) { const q = v.play(); if (q && q.catch) q.catch(() => {}); } else v.pause(); }, [laeuft, war]);
  /* zwei Pixel groesser als der Rahmen: manche Filme haben am Rand eine dunkle Zeile */
  const voll = { position: "absolute", left: -2, top: -2, width: "calc(100% + 4px)", height: "calc(100% + 4px)", maxWidth: "none", objectFit: "cover", objectPosition: pos || "center" };
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: "var(--paper-2)", ...stil }}>
      <img src={vEd(V_PFAD + name + ".jpg")} alt={alt} loading="lazy" decoding="async" style={voll} />
      {film && war && <video ref={ref} src={vEd(V_PFAD + name + ".mp4")} muted loop playsInline preload="auto" aria-hidden="true" onPlaying={() => setDa(true)} style={{ ...voll, opacity: da ? 1 : 0, transition: "opacity 300ms ease" }} />}
    </div>
  );
}
/* Echte Ansicht der Plattform auf Beige. ganz: vollstaendig und mittig (Website eines Maklers), sonst gross und angeschnitten:
   Sie laeuft rechts und unten aus dem Bild, damit man die Oberflaeche lesen kann. */
function VSchirm({ name, alt, ganz }) {
  const rahmen = { display: "block", borderRadius: 14, boxShadow: "0 0 0 1px var(--hairline-dark), 0 30px 80px -24px rgba(11,10,9,0.35)" };
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: "var(--paper-3)" }}>
      {ganz
        ? <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", padding: "6%" }}><img src={vEd(V_PFAD + name + ".jpg")} alt={alt} loading="lazy" decoding="async" style={{ ...rahmen, width: "100%" }} /></div>
        : <img src={vEd(V_PFAD + name + ".jpg")} alt={alt} loading="lazy" decoding="async" style={{ ...rahmen, position: "absolute", left: "9%", top: "14%", height: "94%", width: "auto", maxWidth: "none" }} />}
    </div>
  );
}

/* ---------- Glas im Bild ----------
   Glasfeld mit vier Feldern: Die helle Auswahl gleitet von einem zum naechsten. einmal: bleibt am Ende stehen (ein Ablauf).
   Glas liegt nur ueber echten Bildern und Filmen. */
function VGlas({ punkte, an, klein, einmal }) {
  const [k, setK] = React.useState(0);
  React.useEffect(() => { if (!an || V_RUHIG) return; setK(0); const t = setInterval(() => setK((x) => (einmal ? Math.min(punkte.length - 1, x + 1) : (x + 1) % punkte.length)), 1500); return () => clearInterval(t); }, [an]);
  const h = klein ? 36 : 60, luft = klein ? 7 : 11, rand = klein ? 15 : 34;
  return (
    <div className="v-glas" style={{ position: "absolute", left: "50%", top: "50%", width: klein ? 212 : "min(56%, 366px)", padding: rand, boxSizing: "border-box", borderRadius: klein ? 32 : 62, translate: "-50% -50%", animation: an && !V_RUHIG ? `vDa 900ms ${V_KURVE} 350ms both` : "none" }}>
      <div style={{ position: "relative", display: "grid", gap: luft }}>
        <span aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, top: 0, height: h, borderRadius: h, background: "var(--surface-raised)", transform: `translateY(${k * (h + luft)}px)`, transition: V_RUHIG ? "none" : `transform 760ms ${V_KURVE}` }}></span>
        {punkte.map((p, i) => <span key={p} style={{ position: "relative", height: h, borderRadius: h, display: "grid", placeItems: "center", boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.2)", background: i === k ? "transparent" : "rgba(247,245,241,0.07)", font: `500 ${klein ? 13.5 : 16.5}px ` + VG, letterSpacing: "-0.005em", whiteSpace: "nowrap", color: i === k ? "var(--ink)" : "var(--text-inverse)", transition: `color 420ms ease ${i === k ? 160 : 0}ms` }}>{p}</span>)}
      </div>
    </div>
  );
}
/* Kleine Schilder an Stellen im Bild, sie schweben ganz leicht */
function VSchilder({ liste, an, klein }) {
  return (
    <div aria-hidden="true" style={{ position: "absolute", inset: 0 }}>
      {liste.map(([t, x, y], i) => (
        <span key={t} style={{ position: "absolute", left: x + "%", top: y + "%", animation: V_RUHIG ? "none" : `vSchwebe ${5 + i}s ease-in-out ${i * 0.7}s infinite` }}>
          <span className="v-glas" style={{ display: "inline-flex", alignItems: "center", gap: 8, height: klein ? 30 : 38, padding: klein ? "0 12px" : "0 16px", borderRadius: 999, background: "rgba(27,26,22,0.46)", font: `500 ${klein ? 12.5 : 14.5}px ` + VG, whiteSpace: "nowrap", animation: an && !V_RUHIG ? `vDa 700ms ${V_KURVE} ${600 + i * 420}ms both` : "none" }}><span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--signal)" }}></span>{t}</span>
        </span>
      ))}
    </div>
  );
}
/* Die Gesichter aus dem CIRCLE Film, der Name in einer Glasleiste. Laeuft nur, wenn die Szene gebraucht wird */
function VGesichterFilm({ klein }) {
  const { leute, i, vid } = window.useCircleSchnitt();
  const m = leute[i] || leute[0], voll = { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 18%" };
  return (
    <React.Fragment>
      <video ref={vid} src={vEd(V_CIRCLE + ".mp4")} poster={vEd(V_CIRCLE + ".jpg")} muted loop playsInline preload="auto" aria-hidden="true" style={voll} />
      <div className="v-glas" style={{ position: "absolute", left: "50%", bottom: klein ? 18 : "9%", translate: "-50% 0", display: "inline-flex", alignItems: "baseline", gap: 10, padding: klein ? "11px 20px" : "17px 30px", borderRadius: 999, background: "rgba(27,26,22,0.34)", whiteSpace: "nowrap" }}>
        <span style={{ font: `500 ${klein ? 15 : 19}px ` + VG, letterSpacing: "-0.01em" }}>{m.name}</span>
        {m.region && <span style={{ font: `400 ${klein ? 13 : 15}px ` + VG, color: "rgba(247,245,241,0.75)" }}>{m.region}</span>}
      </div>
    </React.Fragment>
  );
}
const V_CIRCLE = "../../assets/team/editorial/circle-schnitt";
function VGesichter({ an, klein }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "var(--paper-2)" }}>
      <img src={vEd(V_CIRCLE + ".jpg")} alt="Porträts der Menschen im CIRCLE" loading="lazy" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 18%" }} />
      {an && !V_RUHIG && <VGesichterFilm klein={klein} />}
    </div>
  );
}
const VRing = ({ s = 14 }) => <span aria-hidden="true" style={{ flex: "none", display: "inline-block", width: s, height: s, boxSizing: "border-box", borderRadius: "50%", border: Math.max(2, s / 7) + "px solid var(--signal)", borderRightColor: "transparent", transform: "rotate(-45deg)" }}></span>;

/* ---------- A: Liste mit Linie, Vorschaubildern und Glasfeld ---------- */
const vDach = (pos) => <VLeb bild="dachterrasse" genau pos={pos || "62% center"} stil={{ position: "absolute", inset: -3 }} />;
const V_LEB_KLEIN = (n) => "../../assets/video/leb-" + n + ".jpg";
const V_A = [
  ["interessenten", "Interessenten", [
    { t: "Der richtige Preis", p: "NOVA", s: "Die kostenlose Bewertung zeigt dir, was deine Immobilie am echten Markt wert ist.", ziel: ["Immobilie bewerten", window.UNIO_BEWERTUNG_URL], klein: V_PFAD + "haus.jpg", bild: (an) => <VBild name="haus" film an={an} pos="34% center" alt="Haus mit Pool in der Abendsonne" />, glas: (an, k) => <VGlas an={an} klein={k} punkte={["Lage", "Fläche", "Zustand", "Vergleich"]} /> },
    { t: "Alles an einem Ort", p: "SMART EXPOSÉ", s: "Besichtigung, Kaufanbot, Unterlagen und Präsentation zu deinem Objekt, immer auf dem aktuellen Stand.", ziel: ["Immobilien ansehen", "immobilien.html"], klein: V_PFAD + "expose.jpg", bild: () => <VBild name="expose" alt="Smart Exposé auf zwei Telefonen, mit Objekt und Grundriss" />, glas: (an, k) => <VSchilder an={an} klein={k} liste={[["Besichtigung", 8, 15], ["Grundriss", 58, 58], ["Kaufanbot", 14, 78]]} /> },
    { t: "Ein Mensch an deiner Seite", p: "CIRCLE", s: "Die Besten ihres Fachs begleiten dich persönlich, von der ersten Frage bis zum Notar.", ziel: ["Alle Partner ansehen", "partner.html"], klein: V_CIRCLE + ".jpg", bild: (an, k) => <VGesichter an={an} klein={k} /> },
    { t: "Sehen, was passiert", p: "LENS", s: "Beim Verkauf siehst du live, was passiert. Jede Anfrage, jeder Schritt, statt Blackbox.", ziel: ["Verkauf besprechen", "kontakt.html"], klein: V_LEB_KLEIN("dachterrasse"), bild: () => vDach(), glas: (an, k) => <VGlas an={an} klein={k} einmal punkte={["Anfrage", "Besichtigung", "Kaufanbot", "Notar"]} /> },
  ]],
  ["makler", "Makler", [
    { t: "Anfragen statt Kaltakquise", p: "LEAD ENGINE", s: "Qualifizierte Anfragen aus Kampagnen mit sauberem Tracking, geroutet direkt in deine Pipeline.", ziel: ["Werde UNIO Partner", "makler.html"], klein: V_LEB_KLEIN("cafe-circle"), bild: () => <VLeb bild="cafe" pos="center" stil={{ position: "absolute", inset: 0 }} />, glas: (an, k) => <VGlas an={an} klein={k} einmal punkte={["Anfrage", "Geprüft", "Zugeordnet", "Deine Pipeline"]} /> },
    { t: "Deine Marke gehört dir", p: "PERSONAL BRAND", s: "Content, Fotografie und Grafik unter deinem Namen, inklusive eigener Website.", ziel: ["Deine Marke ansehen", "makler.html"], klein: V_PFAD + "marke.jpg", bild: () => <VSchirm name="marke" ganz alt="Eigene Website von Marcus Anthofer-Weiss" /> },
    { t: "Unternehmer mit Rückhalt", p: "CIRCLE", s: "Die Community der besten Makler: exklusiver Dealflow und echte Beteiligung an dem, was du aufbaust.", ziel: ["CIRCLE entdecken", "makler.html"], klein: V_PFAD + "gruppe.jpg", bild: () => <VBild name="gruppe" pos="center 40%" alt="Die Founder von UNIO" /> },
    { t: "Steuern statt suchen", p: "LENS", s: "Leads, Termine und Performance in Echtzeit, auf einem Bildschirm.", ziel: ["Werde UNIO Partner", "makler.html"], klein: V_PFAD + "lens-makler.jpg", bild: () => <VSchirm name="lens-makler" alt="Ansicht der UNIO Plattform mit den eigenen Immobilien" /> },
  ]],
  ["bautraeger", "Bauträger", [
    { t: "Nachfrage mit Plan", p: "LEAD ENGINE", s: "Anfragen über die relevanten Kanäle, mit sauberem Tracking und kreativer Iteration.", ziel: ["Projekt prüfen lassen", "bautraeger.html"], klein: V_LEB_KLEIN("herbst-circle"), bild: () => <VLeb bild="herbst" pos="center" stil={{ position: "absolute", inset: 0 }} />, glas: (an, k) => <VGlas an={an} klein={k} einmal punkte={["Zielgruppe", "Anfrage", "Qualifiziert", "Makler"]} /> },
    { t: "Die stärksten Makler", p: "CIRCLE", s: "Sie verkaufen dein Projekt gemeinsam: kuratiert, gesteuert, mit vorgemerkten Käufern.", ziel: ["Projekt prüfen lassen", "bautraeger.html"], klein: V_CIRCLE + ".jpg", bild: (an, k) => <VGesichter an={an} klein={k} /> },
    { t: "Jeder Schritt sichtbar", p: "LENS", s: "Projekte, Leads und Vertrieb in Echtzeit, von der Planung bis zum Abschluss.", ziel: ["Projekt prüfen lassen", "bautraeger.html"], klein: V_PFAD + "lens-projekt.jpg", bild: () => <VSchirm name="lens-projekt" alt="Auswertung in der UNIO Plattform" /> },
    { t: "Wissen, bevor du baust", p: "NOVA, Zukunftsvision", s: "Zeigt, ob Projekt, Preis und Grundrisse den Nerv der Zielgruppe treffen.", ziel: ["Mehr erfahren", "bautraeger.html"], klein: V_PFAD + "plan.jpg", bild: () => <VBild name="plan" pos="center 40%" alt="Ein Plan wird gegen das Licht gehalten" />, glas: (an, k) => <VSchilder an={an} klein={k} liste={[["Projekt", 10, 20], ["Preis", 64, 66], ["Grundrisse", 30, 82]]} /> },
  ]],
];
const V_DAUER = 7500;
function useEng(grenze) {
  const [e, setE] = React.useState(() => innerWidth < grenze);
  React.useEffect(() => { const on = () => setE(innerWidth < grenze); addEventListener("resize", on); return () => removeEventListener("resize", on); }, []);
  return e;
}
/* wahr, solange das Element zu einem Teil im Bild ist */
function useSicht(schwelle) {
  const ref = React.useRef(null); const [s, setS] = React.useState(false);
  React.useEffect(() => { if (!ref.current || !window.IntersectionObserver) { setS(true); return; } const io = new IntersectionObserver(([e]) => setS(e.isIntersecting), { threshold: schwelle }); io.observe(ref.current); return () => io.disconnect(); }, []);
  return [ref, s];
}
function VorteileListe({ id = "produkte" }) {
  const mob = useEng(960);
  const [g, setG] = React.useState(0);
  const [i, setI] = React.useState(0);
  const [vor, setVor] = React.useState(null); /* die Lage darunter, solange sich die neue aufzieht */
  const [laeuft, setLaeuft] = React.useState(!V_RUHIG);
  const [halt, setHalt] = React.useState(false);
  const [buehne, sicht] = useSicht(0.35);
  const liste = V_A[g][2];
  const zeige = (gg, ii) => { if (gg === g && ii === i) return; setVor([g, i]); setG(gg); setI(ii); };
  const lagen = [vor, [g, i]].filter(Boolean).filter((x, k, a) => k === a.length - 1 || x[0] !== g || x[1] !== i);
  const zeilenH = mob ? 156 : 158;
  const titel = <span>Raum. Technologie.<br />Mensch<span style={{ color: "var(--signal)" }}>.</span></span>;
  const kopf = { margin: 0, fontFamily: VG, fontWeight: 500, fontSize: mob ? "clamp(34px, 9.4vw, 44px)" : "clamp(30px, 3vw, 56px)", lineHeight: 1.03, letterSpacing: "-0.035em", color: "var(--ink)", whiteSpace: "nowrap" };
  return (
    <section id={id} data-screen-label="Produkte" style={{ background: "var(--paper)", padding: mob ? "100px 6vw 110px" : "120px 6vw 140px" }}>
      {mob && <h2 style={{ ...kopf, marginBottom: 28 }}>{titel}</h2>}
      <div style={{ display: "grid", gridTemplateColumns: mob ? "1fr" : `${vSp(5)} minmax(0, 1fr)`, gap: mob ? 16 : 24, alignItems: "stretch" }}>
        {/* Buehne: das Bild zum gewaehlten Vorteil zieht sich von unten auf */}
        <div ref={buehne} style={{ order: mob ? 1 : 2, position: "relative", height: mob ? "clamp(280px, 38svh, 460px)" : "clamp(640px, 80svh, 860px)", borderRadius: mob ? 18 : 22, overflow: "hidden", isolation: "isolate", background: "var(--paper-2)" }}>
          {lagen.map(([lg, li]) => { const v = V_A[lg][2][li]; const oben = lg === g && li === i; const an = oben && sicht; const neu = oben && vor && !V_RUHIG; return (
            <div key={lg + "-" + li} aria-hidden={!oben} style={{ position: "absolute", inset: 0, zIndex: oben ? 2 : 1, overflow: "hidden", animation: neu ? `vAuf 900ms ${V_KURVE} both` : "none" }} onAnimationEnd={(e) => { if (e.target === e.currentTarget) setVor(null); }}>
              <div style={{ position: "absolute", inset: 0, animation: neu ? `vHoch 1100ms ${V_KURVE} both` : "none" }}>{v.bild(an, mob)}</div>
              {v.glas && v.glas(an, mob)}
            </div>); })}
          {!V_RUHIG && (
            <button type="button" className="v-knopf v-glas" aria-label={laeuft ? "Automatischen Wechsel anhalten" : "Automatischen Wechsel starten"} onClick={() => setLaeuft((x) => !x)}
              style={{ position: "absolute", bottom: mob ? 12 : 20, right: mob ? 12 : 20, zIndex: 3, width: 44, height: 44, borderRadius: "50%", border: 0, cursor: "pointer", display: "grid", placeItems: "center", background: "rgba(27,26,22,0.4)" }}>
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="currentColor">{laeuft ? <React.Fragment><rect x="2.5" y="2" width="3" height="10" rx="1" /><rect x="8.5" y="2" width="3" height="10" rx="1" /></React.Fragment> : <path d="M3.5 1.8v10.4l8.6-5.2z" />}</svg>
            </button>
          )}
        </div>
        <div style={{ order: mob ? 2 : 1, position: "relative", display: "flex", flexDirection: "column", justifyContent: "space-between", minWidth: 0 }}>
          {!mob && <h2 style={kopf}>{titel}</h2>}
          {/* Vorschaubilder: das aktive in Farbe, die anderen blass */}
          {!mob && (
            <div aria-hidden="true" style={{ position: "absolute", right: 0, top: 0, display: "grid", gap: 8 }}>
              {liste.map((v, k) => <button key={g + "-" + k} type="button" tabIndex={-1} onClick={() => { setLaeuft(false); zeige(g, k); }} style={{ display: "block", width: 58, height: 74, padding: 0, border: 0, borderRadius: 10, overflow: "hidden", cursor: "pointer", background: "var(--paper-3)" }}><img src={vEd(v.klein)} alt="" loading="lazy" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", opacity: k === i ? 1 : 0.28, filter: k === i ? "none" : "grayscale(1)", transition: "opacity 600ms ease, filter 600ms ease" }} /></button>)}
            </div>
          )}
          <div onMouseEnter={() => setHalt(true)} onMouseLeave={() => setHalt(false)}>
            <div role="tablist" aria-label="Vorteile nach Zielgruppe" style={{ display: "flex", gap: mob ? 22 : 28, marginBottom: mob ? 14 : 22 }}>
              {V_A.map(([k, t], gi) => { const an = g === gi; return (
                <button key={k} type="button" role="tab" aria-selected={an} className="v-knopf" onClick={() => zeige(gi, 0)} style={{ position: "relative", height: 44, padding: 0, border: 0, background: "none", cursor: "pointer", font: `500 ${mob ? 15.5 : 16.5}px ` + VG, whiteSpace: "nowrap", color: an ? "var(--ink)" : "var(--text-muted)", transition: "color var(--dur-fast) var(--ease-unio)" }}>
                  {t}<span aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, bottom: 4, height: 2, borderRadius: 2, background: "var(--ink)", transformOrigin: an ? "left" : "right", transform: an ? "scaleX(1)" : "scaleX(0)", transition: V_RUHIG ? "none" : `transform 450ms ${V_KURVE}` }}></span>
                </button>); })}
            </div>
            {/* Liste an der senkrechten Linie. Beim offenen Punkt fuellt sie sich, dann kommt der naechste */}
            <div style={{ position: "relative", paddingLeft: mob ? 20 : 26 }}>
              <span aria-hidden="true" style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 1, background: "var(--hairline-dark)" }}></span>
              {liste.map((v, k) => { const an = k === i; const extern = /^http/.test(v.ziel[1] || ""); return (
                <div key={g + "-" + k} style={{ position: "relative" }}>
                  {an && <span aria-hidden="true" key={g + "-" + i + "-" + laeuft} onAnimationEnd={() => laeuft && zeige(g, (i + 1) % liste.length)}
                    style={{ position: "absolute", left: mob ? -20 : -26, top: 8, bottom: 8, width: 2, borderRadius: 2, background: "var(--signal)", transformOrigin: "top", animation: laeuft ? `vFuellY ${V_DAUER}ms linear both` : "none", animationPlayState: sicht && !halt ? "running" : "paused" }}></span>}
                  <h3 style={{ margin: 0 }}>
                    <button type="button" className="v-zeile" aria-expanded={an} aria-controls={id + "-" + g + "-" + k} onClick={() => { setLaeuft(false); zeige(g, k); }}
                      style={{ display: "block", width: "100%", padding: mob ? "9px 0" : "10px 0", border: 0, background: "none", cursor: "pointer", textAlign: "left" }}>
                      <span className="v-titel" style={{ display: "block", font: `500 ${mob ? "23px" : "clamp(23px, 2.1vw, 38px)"}/1.12 ` + VG, letterSpacing: "-0.028em", whiteSpace: "nowrap", color: an ? "var(--ink)" : "var(--text-muted)", transition: "color 450ms ease" }}>{v.t}</span>
                    </button>
                  </h3>
                  <div id={id + "-" + g + "-" + k} aria-hidden={!an} style={{ height: an ? zeilenH : 0, overflow: "hidden", opacity: an ? 1 : 0, transition: V_RUHIG ? "none" : `height 700ms ${V_KURVE}, opacity 420ms ease ${an ? 180 : 0}ms` }}>
                    <span className="u-label" style={{ display: "block", paddingTop: 6, fontSize: 10, color: "var(--text-muted)" }}>{v.p}</span>
                    <p style={{ margin: "9px 0 0", maxWidth: 390, font: "400 16px/1.5 " + VG, color: "var(--text-muted)", textWrap: "pretty" }}>{v.s}</p>
                    <a href={v.ziel[1]} tabIndex={an ? 0 : -1} target={extern ? "_blank" : undefined} rel={extern ? "noopener" : undefined} style={{ display: "inline-flex", alignItems: "center", height: 44, textDecoration: "none", font: "500 15px " + VG }}><span className="v-link">{v.ziel[0]}</span></a>
                  </div>
                </div>); })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- B: Reihe mit kleinen Szenen ---------- */
/* Glasleiste mit Sprache: vier Striche schlagen aus, die Woerter erscheinen nacheinander, dann der naechste Satz */
function VSprechen({ saetze, an, hoehe = "74%" }) {
  const [k, setK] = React.useState(0);
  React.useEffect(() => { if (!an || V_RUHIG) return; setK(0); const t = setInterval(() => setK((x) => (x + 1) % saetze.length), 4200); return () => clearInterval(t); }, [an]);
  return (
    <div className="v-glas" style={{ position: "absolute", left: "50%", top: hoehe, translate: "-50% -50%", width: "78cqw", minHeight: "16.5cqh", boxSizing: "border-box", padding: "2.4cqh 5cqw", borderRadius: 999, background: "rgba(27,26,22,0.36)", display: "grid", gridTemplateColumns: "auto minmax(0, 1fr)", alignItems: "center", gap: "3.4cqw" }}>
      <span aria-hidden="true" style={{ display: "inline-flex", alignItems: "center", gap: "0.65cqw", height: "4.4cqw" }}>{[0, 1, 2, 3].map((n) => <span key={n} style={{ width: "0.6cqw", minWidth: 2, height: "100%", borderRadius: 4, background: "var(--signal)", animation: V_RUHIG || !an ? "none" : `vTon ${0.9 + n * 0.17}s ease-in-out ${n * 0.12}s infinite` }}></span>)}</span>
      <span key={k} style={{ font: "500 clamp(14px, 3.4cqw, 26px)/1.28 " + VG, letterSpacing: "-0.01em", textWrap: "balance" }}>{saetze[k].split(" ").map((w, n) => <span key={n} style={{ display: "inline-block", whiteSpace: "pre", animation: V_RUHIG || !an ? "none" : `vWort 460ms ease-out ${180 + n * 85}ms both` }}>{w + " "}</span>)}</span>
    </div>
  );
}
/* Bausteine: Foto, Text und Grundriss kommen verstreut herein und fuegen sich zu einem Expose zusammen */
function VBausteine({ an }) {
  const lauf = (n) => (V_RUHIG || !an ? "none" : `${n} 7.5s ${V_KURVE} infinite both`);
  const teil = { flex: "none", height: "17cqw", borderRadius: "3.6cqw", background: "var(--surface-raised)", overflow: "hidden", position: "relative", boxShadow: "0 1.4cqw 4cqw -2cqw rgba(11,10,9,0.28)" };
  return (
    <div style={{ position: "absolute", inset: 0, background: "var(--paper-3)" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: "36%", display: "flex", justifyContent: "center", gap: "1.1cqw" }}>
        <div style={{ ...teil, width: "25cqw", zIndex: 2, animation: lauf("vTeilA") }}><img src={vEd(V_PFAD + "klein-3.jpg")} alt="" loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover" }} /></div>
        <div style={{ ...teil, width: "35cqw", animation: lauf("vTeilB") }}>
          <span style={{ position: "absolute", left: "3.2cqw", top: "3cqw", width: "3.4cqw", height: "3.4cqw", boxSizing: "border-box", borderRadius: "50%", border: "0.55cqw solid var(--signal)", borderRightColor: "transparent", transform: "rotate(-45deg)" }}></span>
          <span style={{ position: "absolute", left: "9.4cqw", right: "3.6cqw", top: "4cqw", display: "grid", gap: "1.5cqw" }}>{[100, 100, 100, 46].map((b, n) => <span key={n} style={{ height: "1.15cqw", width: b + "%", borderRadius: 9, background: "linear-gradient(90deg, var(--paper-3), rgba(231,226,216,0.5))", transformOrigin: "left", animation: V_RUHIG || !an ? "none" : `vZeilen 7.5s ${V_KURVE} ${n * 0.09}s infinite both` }}></span>)}</span>
        </div>
        <div style={{ ...teil, width: "17cqw", zIndex: 1, animation: lauf("vTeilC") }}>
          <svg aria-hidden="true" viewBox="0 0 40 40" fill="none" stroke="var(--ink)" strokeWidth="1.3" strokeLinejoin="round" strokeLinecap="round" style={{ position: "absolute", inset: "22%", width: "56%", height: "56%" }}><path d="M3 4h34v32H3zM3 20h13M21 20h16M21 4v9M21 27v9M16 20a5 5 0 0 1 5-5" /></svg>
        </div>
      </div>
      <span style={{ position: "absolute", left: "50%", top: "70%", translate: "-50% 0", display: "inline-flex", alignItems: "center", gap: "1.6cqw", height: "8.4cqw", padding: "0 3.6cqw 0 3cqw", borderRadius: 999, background: "var(--signal)", color: "var(--on-signal)", font: "500 clamp(12.5px, 2.9cqw, 21px) " + VG, whiteSpace: "nowrap", animation: lauf("vFertig") }}>
        <svg aria-hidden="true" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" style={{ width: "3cqw", height: "3cqw" }}><path d="M2.4 6.4l2.5 2.4 4.8-5.2" /></svg>Exposé fertig
      </span>
    </div>
  );
}
/* Meldungen: eine Rolle, die mittlere Karte tritt nach links heraus. Auf Beige statt auf Schwarz (Hausregel) */
const V_MELD = [["Neue Anfrage", "Heute", "klein-1"], ["Besichtigung bestätigt", "Termin", "klein-2"], ["Unterlagen geöffnet", "Smart Exposé", "klein-3"], ["Finanzierung geprüft", "Kaufanbot", "klein-4"], ["Kaufanbot liegt vor", "Entscheidung bei dir", "klein-5"], ["Vertrag vorbereitet", "Unterlagen", "klein-6"], ["Termin beim Notar", "Abschluss", "klein-1"]];
function VMeldungen({ an }) {
  const [i, setI] = React.useState(0); const n = V_MELD.length, h = Math.floor(n / 2);
  React.useEffect(() => { if (!an || V_RUHIG) return; const t = setInterval(() => setI((x) => (x + 1) % n), 1900); return () => clearInterval(t); }, [an]);
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: "var(--paper-3)" }}>
      {V_MELD.map(([t, s, b], k) => { const d = ((k - i + n + h) % n) - h, a = Math.abs(d); return (
        <div key={t} aria-hidden={d !== 0} style={{ position: "absolute", left: "17%", width: "66%", height: "23%", top: "38.5%", boxSizing: "border-box", padding: "2.2cqw", display: "flex", alignItems: "center", gap: "3.6cqw", borderRadius: "3.4cqw", background: d === 0 ? "var(--surface-raised)" : "rgba(253,252,250,0.62)", boxShadow: d === 0 ? "0 3cqw 7cqw -3cqw rgba(11,10,9,0.35)" : "none", opacity: a === 0 ? 1 : a === 1 ? 0.62 : a === 2 ? 0.28 : 0, transform: `translate(${d === 0 ? "-5cqw" : "0"}, ${d * 25.5}cqh)`, transition: V_RUHIG || a === h ? "none" : `transform 820ms ${V_KURVE}, opacity 700ms ease, background 500ms ease, box-shadow 700ms ease` }}>
          <img src={vEd(V_PFAD + b + ".jpg")} alt="" loading="lazy" style={{ flex: "none", height: "100%", aspectRatio: "1", objectFit: "cover", borderRadius: "2cqw" }} />
          <span style={{ minWidth: 0, color: "var(--ink)" }}>
            <span style={{ display: "block", font: "500 clamp(14px, 3.5cqw, 26px)/1.15 " + VG, letterSpacing: "-0.015em", whiteSpace: "nowrap" }}>{t}</span>
            <span style={{ display: "flex", alignItems: "center", gap: "1.3cqw", marginTop: "1.3cqw", font: "400 clamp(11.5px, 2.5cqw, 18px) " + VG, color: "var(--text-muted)", whiteSpace: "nowrap" }}><span style={{ width: "1.3cqw", height: "1.3cqw", borderRadius: "50%", background: d === 0 ? "var(--signal)" : "var(--paper-3)", transition: "background 500ms ease" }}></span>{s}</span>
          </span>
        </div>); })}
    </div>
  );
}
const V_B = [
  { t: "Der richtige Preis", s: "NOVA zeigt dir kostenlos, was deine Immobilie am echten Markt wert ist.", szene: (an) => <React.Fragment><VBild name="paar" alt="Ein Paar am Abend auf der Terrasse" pos="center 40%" /><VSprechen an={an} saetze={["Was ist unsere Wohnung heute wert?", "NOVA vergleicht Lage, Fläche und Zustand mit dem echten Markt."]} /></React.Fragment> },
  { t: "Aus Unterlagen wird ein Exposé", s: "Fotos, Texte und Grundriss hineinziehen. Die KI macht daraus ein fertiges Exposé.", szene: (an) => <VBausteine an={an} /> },
  { t: "Der Termin steht", s: "Besichtigungen entstehen direkt aus der Anfrage, abgestimmt mit dem Kalender.", szene: (an) => <React.Fragment>{vDach("center")}<VSprechen an={an} saetze={["Wann können wir die Terrasse sehen?", "Samstag um 10 ist frei. Passt das?"]} /></React.Fragment> },
  { t: "Du weißt immer, was passiert", s: "LENS meldet dir jede Anfrage und jeden Schritt, live bis zum Notar.", szene: (an) => <VMeldungen an={an} /> },
  { t: "Ein Mensch an deiner Seite", s: "Die Besten ihres Fachs begleiten dich persönlich, von der ersten Frage bis zum Notar.", szene: (an) => <VGesichter an={an} klein /> },
];
function VReiheKarte({ v, breite }) {
  const [ref, an] = useSicht(0.4);
  return (
    <article ref={ref} style={{ flex: "none", width: breite, scrollSnapAlign: "start" }}>
      <div className="v-szene" style={{ position: "relative", aspectRatio: "4 / 3", borderRadius: 20, overflow: "hidden", isolation: "isolate", background: "var(--paper-3)" }}>{v.szene(an)}</div>
      <h3 style={{ margin: "18px 0 0", font: "500 19px/1.2 " + VG, letterSpacing: "-0.015em", color: "var(--ink)" }}>{v.t}</h3>
      <p style={{ margin: "6px 0 0", maxWidth: 400, font: "400 16px/1.5 " + VG, color: "var(--text-muted)", textWrap: "pretty" }}>{v.s}</p>
    </article>
  );
}
function VorteileReihe({ id = "produkte" }) {
  const mob = vMob();
  const frei = mob || V_RUHIG; /* Handy und reduzierte Bewegung: normale Reihe zum Wischen, nichts wird festgehalten */
  const huelle = React.useRef(null), spur = React.useRef(null), fenster = React.useRef(null);
  const [weg, setWeg] = React.useState(0);
  const [pos, setPos] = React.useState(0);
  React.useLayoutEffect(() => {
    if (frei) return;
    const miss = () => { const s = spur.current; if (s) setWeg(Math.max(0, s.scrollWidth - s.clientWidth)); };
    miss(); const ro = window.ResizeObserver ? new ResizeObserver(miss) : null; if (ro) ro.observe(spur.current);
    addEventListener("resize", miss); return () => { removeEventListener("resize", miss); if (ro) ro.disconnect(); };
  }, [frei]);
  const strecke = Math.round(weg * 1.2);
  React.useEffect(() => {
    let raf = 0, ist = 0;
    /* Die Reihe folgt dem Scrollen mit einer kleinen Traegheit, wie im Vorbild. Sie holt immer ganz auf */
    const lauf = () => {
      raf = 0;
      if (frei) { const s = fenster.current; if (s) setPos(Math.round(s.scrollLeft / Math.max(1, s.scrollWidth - s.clientWidth) * (V_B.length - 1))); return; }
      const h = huelle.current, s = spur.current; if (!h || !s || !strecke) return;
      const soll = Math.min(1, Math.max(0, -h.getBoundingClientRect().top / strecke));
      ist += (soll - ist) * 0.16; if (Math.abs(soll - ist) < 0.0004) ist = soll;
      s.style.transform = `translate3d(${-ist * weg}px,0,0)`;
      if (ist !== soll) raf = requestAnimationFrame(lauf);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(lauf); };
    if (!frei && huelle.current && strecke) ist = Math.min(1, Math.max(0, -huelle.current.getBoundingClientRect().top / strecke));
    lauf(); const ziel = frei ? fenster.current : window;
    ziel.addEventListener("scroll", on, { passive: true }); addEventListener("resize", on);
    return () => { ziel.removeEventListener("scroll", on); removeEventListener("resize", on); if (raf) cancelAnimationFrame(raf); };
  }, [frei, weg]);
  const geh = (k) => { const s = fenster.current; s.scrollTo({ left: k / (V_B.length - 1) * (s.scrollWidth - s.clientWidth), behavior: V_RUHIG ? "auto" : "smooth" }); };
  return (
    <section id={id} ref={huelle} data-screen-label="Vorteile" style={{ position: "relative", background: "var(--paper)", height: frei ? "auto" : `calc(100svh + ${strecke}px)` }}>
      <div style={{ position: frei ? "relative" : "sticky", top: 0, height: frei ? "auto" : "100svh", minHeight: frei ? 0 : 600, boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "center", overflow: "hidden", padding: mob ? "100px 0" : frei ? "150px 0" : "92px 0 24px" }}>
        <div style={{ padding: "0 6vw", textAlign: "center" }}>
          <h2 style={{ margin: 0, font: `500 ${mob ? "clamp(34px, 9.4vw, 44px)" : "clamp(36px, 4vw, 72px)"}/1.03 ` + VG, letterSpacing: "-0.035em", color: "var(--ink)" }}>Weniger Aufwand.{mob ? <br /> : " "}Mehr Zuhause.</h2>
          <p style={{ margin: mob ? "16px auto 0" : "18px auto 0", maxWidth: 430, font: `400 ${mob ? 15.5 : 17}px/1.5 ` + VG, color: "var(--text-muted)", textWrap: "balance" }}>Technologie übernimmt das Rechnen und Verwalten, Menschen übernehmen Beratung und Entscheidung.</p>
        </div>
        <div ref={fenster} className="v-reihe" style={{ marginTop: mob ? 36 : "clamp(28px, 6svh, 64px)", padding: "0 6vw", scrollPaddingLeft: "6vw", overflowX: frei ? "auto" : "visible", overflowY: frei ? "hidden" : "visible", scrollSnapType: frei ? "x mandatory" : "none" }}>
          <div ref={spur} style={{ display: "flex", gap: mob ? 14 : 24, width: frei ? "max-content" : "auto", willChange: frei ? "auto" : "transform" }}>
            {V_B.map((v) => <VReiheKarte key={v.t} v={v} breite={mob ? "82vw" : frei ? 500 : `min(${vSp(5)}, calc((100svh - 420px) * 1.36))`} />)}
          </div>
        </div>
        {frei && <div style={{ display: "flex", justifyContent: "center", marginTop: 14 }}>{V_B.map((v, k) => <button key={v.t} type="button" className="v-knopf" aria-label={v.t} aria-current={pos === k ? "step" : undefined} onClick={() => geh(k)} style={{ width: 28, height: 44, padding: 0, border: 0, background: "none", cursor: "pointer", display: "grid", placeItems: "center" }}><span style={{ width: pos === k ? 18 : 7, height: 7, borderRadius: 7, background: pos === k ? "var(--signal)" : "var(--paper-3)", transition: "width 300ms ease, background 300ms ease" }}></span></button>)}</div>}
      </div>
    </section>
  );
}

/* ---------- C: Das Netz ----------
   Ein Netz waechst aus der Mitte Wiens. Die Enden der Aeste liegen auf den echten Lagen von Objekten der Live-Suche
   (suche-daten.jsx, Stand 01.12.2026, auf 500 Meter genau). Impulse laufen von der Mitte nach aussen; kommt einer an,
   erscheint das Schild des Objekts. Ein Klick darauf fuehrt in die Suche dieses Bezirks. */
const V_ORTE = [["Wohnung in Leopoldstadt", "1020", 48.219, 16.407], ["Wohnung in Landstraße", "1030", 48.195, 16.407], ["Wohnung in Margareten", "1050", 48.189, 16.365], ["RUBAN in Neubau", "1070", 48.201, 16.341], ["Wohnung in Favoriten", "1100", 48.171, 16.377], ["Zinshaus in Meidling", "1120", 48.189, 16.341], ["Dachgeschoss in Hietzing", "1130", 48.189, 16.257], ["Dachgeschoss in Penzing", "1140", 48.195, 16.281], ["Wohnung in Rudolfsheim", "1150", 48.195, 16.335], ["Doppelhaus in Ottakring", "1160", 48.219, 16.293], ["Wohnung in Hernals", "1170", 48.225, 16.317], ["Wohnung in Währing", "1180", 48.231, 16.335], ["Penthouse in Döbling", "1190", 48.255, 16.341], ["Wohnung in Brigittenau", "1200", 48.231, 16.365], ["Wohnung in Donaustadt", "1220", 48.225, 16.455], ["Wohnung in Liesing", "1230", 48.141, 16.275]];
function vNetzBau() {
  let saat = 41; const zuf = () => { saat |= 0; saat = (saat + 0x6D2B79F5) | 0; let t = Math.imul(saat ^ (saat >>> 15), 1 | saat); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const um = (w) => (zuf() - 0.5) * 2 * w;
  /* Kilometer von der Kartenmitte, geteilt durch 7,6: Wien fuellt dann etwa -1 bis 1 */
  const lage = (lat, lng) => ({ x: ((lng - 16.353) * 74.1) / 7.6, y: (-(lat - 48.2) * 111.2) / 7.6 });
  const mitte = { ...lage(48.2085, 16.3731), z: 0 };
  const kanten = [];
  const ast = (a, b, d0, krumm) => {
    const dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy) || 0.001, k = um(krumm) * l, cx = (a.x + b.x) / 2 - (dy / l) * k, cy = (a.y + b.y) / 2 + (dx / l) * k, p = [];
    const N = 8; for (let i = 0; i <= N; i++) { const t = i / N, u = 1 - t, r = i && i < N ? 0.006 : 0; p.push({ x: u * u * a.x + 2 * u * t * cx + t * t * b.x + um(r), y: u * u * a.y + 2 * u * t * cy + t * t * b.y + um(r), z: a.z + (b.z - a.z) * t }); }
    let s = d0; const w = [s]; for (let i = 1; i <= N; i++) { s += Math.hypot(p[i].x - p[i - 1].x, p[i].y - p[i - 1].y); w.push(s); }
    const e = { p, w, ende: s }; kanten.push(e); return e;
  };
  /* Zweige ohne Schild, damit das Netz dicht und lebendig wirkt */
  const zweig = (a, winkel, d0, tief) => { const l = 0.1 + zuf() * 0.2, w = winkel + um(0.95), b = { x: a.x + Math.cos(w) * l, y: a.y + Math.sin(w) * l, z: a.z + um(0.4) }; const e = ast(a, b, d0, 0.3); if (tief > 0) { zweig(b, w, e.ende, tief - 1); if (zuf() > 0.45) zweig(b, w, e.ende, tief - 1); } };
  const ziele = V_ORTE.map(([t, plz, la, ln]) => { const p = lage(la, ln); return { t, plz, x: p.x + um(0.02), y: p.y + um(0.02), z: um(0.7), w: Math.atan2(p.y - mitte.y, p.x - mitte.x), r: Math.hypot(p.x - mitte.x, p.y - mitte.y) }; }).sort((a, b) => a.w - b.w);
  const gruppen = []; ziele.forEach((z) => { const g = gruppen[gruppen.length - 1]; if (g && z.w - g[0].w < 0.62 && g.length < 3) g.push(z); else gruppen.push([z]); });
  gruppen.forEach((g) => {
    const mx = g.reduce((s, z) => s + z.x, 0) / g.length, my = g.reduce((s, z) => s + z.y, 0) / g.length, f = 0.36 + zuf() * 0.1;
    const s1 = { x: mitte.x + (mx - mitte.x) * f + um(0.05), y: mitte.y + (my - mitte.y) * f + um(0.05), z: um(0.35) }, k1 = ast(mitte, s1, 0, 0.2);
    g.forEach((z) => {
      const s2 = { x: s1.x + (z.x - s1.x) * 0.52 + um(0.05), y: s1.y + (z.y - s1.y) * 0.52 + um(0.05), z: (s1.z + z.z) / 2 }, k2 = ast(s1, s2, k1.ende, 0.22), k3 = ast(s2, z, k2.ende, 0.22);
      z.pfad = [k1, k2, k3]; zweig(s2, z.w + um(1), k2.ende, 1); if (zuf() > 0.25) zweig(z, z.w, k3.ende, 1);
    });
  });
  for (let i = 0; i < 5; i++) zweig(mitte, i * 1.3 + 0.4, 0, 2); /* kurze Aeste rund um die Mitte */
  return { mitte, kanten, ziele, weit: Math.max(...kanten.map((k) => k.ende)) };
}
function VorteileNetz({ id = "produkte" }) {
  const mob = vMob();
  const [feld, sicht] = useSicht(0.05);
  const lw = React.useRef(null), schilder = React.useRef([]), ring = React.useRef(null);
  const netz = React.useMemo(vNetzBau, []);
  React.useEffect(() => {
    const c = lw.current, box = feld.current; if (!c || !box || !sicht) return;
    const x = c.getContext("2d"); let b = 0, h = 0, raf = 0, alt = performance.now(), zeit = netz.zeit || 0, gross = netz.gross || (V_RUHIG ? 1 : 0), neu = 0, maus = 0, mausSoll = 0;
    const impulse = [], an = new Map();
    const miss = () => { const d = Math.min(2, devicePixelRatio || 1); b = box.clientWidth; h = box.clientHeight; c.width = b * d; c.height = h * d; x.setTransform(d, 0, 0, d, 0, 0); };
    miss(); const ro = new ResizeObserver(miss); ro.observe(box);
    const bewegt = (e) => { mausSoll = (e.clientX / innerWidth - 0.5) * 0.3; }; addEventListener("pointermove", bewegt, { passive: true });
    if (V_RUHIG) [3, 6, 9, 12, 15].forEach((k) => an.set(k, Infinity));
    const bild = (t) => {
      const dt = Math.min(60, t - alt) / 1000; alt = t; zeit += dt;
      /* waechst mit dem Scrollen, geht aber nicht zurueck */
      const r = box.getBoundingClientRect(), soll = V_RUHIG ? 1 : Math.min(1, Math.max(0, (innerHeight * 0.92 - r.top) / (innerHeight * 0.85)));
      if (soll > gross) gross += (soll - gross) * Math.min(1, dt * 2.6); netz.gross = gross; netz.zeit = zeit;
      maus += (mausSoll - maus) * Math.min(1, dt * 3);
      const wink = V_RUHIG ? 0 : Math.sin(zeit * 0.22) * 0.13 + maus, co = Math.cos(wink), si = Math.sin(wink), m = Math.min(b / 2.5, h / 2.12), mx = b / 2, my = h / 2 + h * 0.01;
      const auf = (p) => { const px = p.x * co + p.z * si * 0.55, tief = -p.x * si + p.z * co; return [mx + px * m, my + p.y * m, tief]; };
      const bis = gross * netz.weit * 1.02;
      x.clearRect(0, 0, b, h); x.lineCap = "round"; x.lineJoin = "round";
      netz.kanten.forEach((k) => {
        if (k.w[0] >= bis) return;
        for (let i = 1; i < k.p.length; i++) {
          if (k.w[i - 1] >= bis) break;
          const a = auf(k.p[i - 1]); let e = auf(k.p[i]); if (k.w[i] > bis) { const f = (bis - k.w[i - 1]) / (k.w[i] - k.w[i - 1]); e = [a[0] + (e[0] - a[0]) * f, a[1] + (e[1] - a[1]) * f, e[2]]; }
          const hell = Math.max(0.1, Math.min(0.42, 0.24 + e[2] * 0.22));
          x.strokeStyle = `rgba(11,10,9,${hell})`; x.lineWidth = mob ? 1.1 : 1.5; x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(e[0], e[1]); x.stroke();
          if (i % 2 === 0 || i === k.p.length - 1) { x.fillStyle = `rgba(11,10,9,${hell + 0.14})`; x.beginPath(); x.arc(e[0], e[1], (i === k.p.length - 1 ? 2.1 : 1.2) * (mob ? 0.68 : 1), 0, 7); x.fill(); }
        }
      });
      /* Impulse */
      if (!V_RUHIG && gross > 0.72) {
        neu -= dt; if (neu <= 0) { const frei = netz.ziele.map((z, k) => k).filter((k) => !an.has(k) && !impulse.some((q) => q.k === k) && ![...an.keys(), ...impulse.map((q) => q.k)].some((j) => Math.abs(netz.ziele[j].y - netz.ziele[k].y) < 0.17 && Math.abs(netz.ziele[j].x - netz.ziele[k].x) < (mob ? 1.1 : 0.85))); if (frei.length) impulse.push({ k: frei[Math.floor(Math.random() * frei.length)], s: 0 }); neu = mob ? 1.15 : 0.7; }
        for (let n = impulse.length - 1; n >= 0; n--) {
          const q = impulse[n], z = netz.ziele[q.k], ende = z.pfad[2].ende; q.s += dt * 0.46;
          z.pfad.forEach((k) => { for (let i = 1; i < k.p.length; i++) { const v = Math.max(k.w[i - 1], q.s - 0.17), w = Math.min(k.w[i], q.s); if (w <= v) continue; const l = k.w[i] - k.w[i - 1], a = auf(k.p[i - 1]), e = auf(k.p[i]), f1 = (v - k.w[i - 1]) / l, f2 = (w - k.w[i - 1]) / l; x.strokeStyle = `rgba(255,170,9,${Math.max(0.15, 1 - (q.s - w) / 0.17)})`; x.lineWidth = mob ? 2.4 : 3.2; x.beginPath(); x.moveTo(a[0] + (e[0] - a[0]) * f1, a[1] + (e[1] - a[1]) * f1); x.lineTo(a[0] + (e[0] - a[0]) * f2, a[1] + (e[1] - a[1]) * f2); x.stroke(); } });
          if (q.s >= ende && !q.da) { q.da = true; an.set(q.k, zeit + (mob ? 2.6 : 3.4)); }
          if (q.s > ende + 0.17) impulse.splice(n, 1);
        }
      }
      an.forEach((bisZeit, k) => { if (zeit > bisZeit) an.delete(k); });
      /* Schilder und Ring sitzen auf ihren Punkten */
      netz.ziele.forEach((z, k) => { const el = schilder.current[k]; if (!el) return; const p = auf(z), da = an.has(k), br = el.offsetWidth / 2 + 8; el.style.transform = `translate(${Math.min(b - br, Math.max(br, p[0] + Math.cos(z.w) * br * 0.62))}px, ${p[1] + (Math.sin(z.w) > 0.2 ? 26 : -26)}px) translate(-50%, -50%)`; el.style.opacity = da ? 1 : 0; el.style.pointerEvents = da ? "auto" : "none"; });
      if (ring.current) { const p = auf(netz.mitte); ring.current.style.transform = `translate(${p[0]}px, ${p[1]}px) translate(-50%, -50%) scale(${Math.min(1, gross * 5)})`; }
      if (!V_RUHIG) raf = requestAnimationFrame(bild);
    };
    raf = requestAnimationFrame(bild);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); removeEventListener("pointermove", bewegt); };
  }, [sicht, mob]);
  return (
    <section id={id} data-screen-label="Netz" style={{ background: "var(--paper)", padding: mob ? "80px 0 110px" : "90px 0 150px", overflow: "hidden" }}>
      <div ref={feld} style={{ position: "relative", height: mob ? "min(108vw, 60svh)" : "clamp(460px, 68svh, 820px)" }}>
        <canvas ref={lw} role="img" aria-label="Netz aus Linien über Wien, an den Enden stehen Objekte der Suche" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}></canvas>
        <span ref={ring} aria-hidden="true" style={{ position: "absolute", left: 0, top: 0, width: mob ? 26 : 34, height: mob ? 26 : 34, boxSizing: "border-box", borderRadius: "50%", background: "var(--paper)", display: "grid", placeItems: "center" }}><VRing s={mob ? 20 : 26} /></span>
        {netz.ziele.map((z, k) => (
          <a key={z.t} ref={(el) => (schilder.current[k] = el)} href={"immobilien.html?bez=" + z.plz} tabIndex={-1} aria-hidden="true" style={{ position: "absolute", left: 0, top: 0, display: "inline-flex", alignItems: "center", gap: 8, height: mob ? 30 : 36, padding: mob ? "0 12px 0 10px" : "0 16px 0 13px", borderRadius: 999, background: "var(--surface-raised)", boxShadow: "0 0 0 1px var(--hairline-dark), 0 10px 26px -12px rgba(11,10,9,0.3)", font: `500 ${mob ? 12.5 : 14.5}px ` + VG, color: "var(--ink)", textDecoration: "none", whiteSpace: "nowrap", opacity: 0, transition: "opacity 420ms ease" }}><span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--signal)" }}></span>{z.t}</a>
        ))}
      </div>
      <div style={{ padding: "0 6vw", marginTop: mob ? 26 : 34, textAlign: "center" }}>
        <h2 style={{ margin: 0, font: `500 ${mob ? "clamp(34px, 9.4vw, 44px)" : "clamp(38px, 4.4vw, 80px)"}/1.03 ` + VG, letterSpacing: "-0.035em", color: "var(--ink)", textWrap: "balance" }}>Ganz Wien in einem Netz</h2>
        <p className="u-label" style={{ margin: mob ? "18px 0 0" : "24px 0 0", fontSize: mob ? 10 : 11, color: "var(--ink)" }}>Objekte, Menschen, Anfragen</p>
        <p style={{ margin: "14px auto 0", maxWidth: 500, font: `400 ${mob ? 16 : 18}px/1.55 ` + VG, color: "var(--text-muted)", textWrap: "balance" }}>Jede Anfrage sucht ihren Weg: zum passenden Objekt und zu dem Menschen, der es betreut.</p>
        <div style={{ marginTop: 26, display: "flex", justifyContent: "center" }}><VBtn variant="signal" size="lg" knob onClick={() => location.assign("immobilien.html")}>Immobilie finden</VBtn></div>
      </div>
    </section>
  );
}

/* ---------- D: Vier Fragen ---------- */
const V_D = [
  { wort: "Wert", f: "Was ist meine Immobilie wert?", p: "NOVA", a: "Die kostenlose Bewertung zeigt dir den richtigen Preis, gemessen am echten Markt.", ziel: ["Immobilie bewerten", window.UNIO_BEWERTUNG_URL], bild: (an) => <VBild name="haus" film an={an} pos="center 60%" /> },
  { wort: "Mensch", f: "Wer kümmert sich darum?", p: "CIRCLE", a: "Ein Mensch, der sein Fach liebt. Persönlich, von der ersten Frage bis zum Notar.", ziel: ["Alle Partner ansehen", "partner.html"], bild: () => <VLeb bild="dachterrasse" genau stil={{ position: "absolute", inset: 0 }} /> },
  { wort: "Unterlagen", f: "Wo finde ich alles?", p: "SMART EXPOSÉ", a: "Besichtigung, Kaufanbot und Dokumente an einem Ort, immer auf dem aktuellen Stand.", ziel: ["Immobilien ansehen", "immobilien.html"], dunkel: 0.3, bild: () => <VBild name="unterlagen" stil={{ filter: "blur(5px)", inset: "-12px" }} /> },
  { wort: "Stand", f: "Wie weit sind wir?", p: "LENS", a: "Du siehst live jede Anfrage und jeden Schritt. Keine Blackbox.", ziel: ["Verkauf besprechen", "kontakt.html"], bild: () => <VBild name="abend" /> },
];
function VorteileFragen() {
  const mob = vMob();
  const huelle = React.useRef(null), punkt = React.useRef(null), bogen = React.useRef(null);
  const [i, setI] = React.useState(0);
  const [da, setDa] = React.useState(false);
  const N = V_D.length;
  React.useEffect(() => {
    if (V_RUHIG) return; let raf = 0;
    const lauf = () => {
      raf = 0; const h = huelle.current; if (!h) return; const r = h.getBoundingClientRect(), weg = r.height - innerHeight;
      setDa(r.top < innerHeight * 0.45);
      const p = Math.min(0.9999, Math.max(0, -r.top / weg));
      if (punkt.current) punkt.current.style.transform = `rotate(${p * 360}deg)`;
      if (bogen.current) bogen.current.style.strokeDashoffset = String(1 - p);
      setI(Math.min(N - 1, Math.floor(p * N)));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(lauf); };
    lauf(); addEventListener("scroll", on, { passive: true }); addEventListener("resize", on);
    return () => { removeEventListener("scroll", on); removeEventListener("resize", on); if (raf) cancelAnimationFrame(raf); };
  }, []);
  const geh = (k) => { const h = huelle.current, r = h.getBoundingClientRect(); scrollTo({ top: r.top + scrollY + (r.height - innerHeight) * ((k + 0.5) / N), behavior: "smooth" }); };
  /* Reduzierte Bewegung: die vier Fragen stehen als ruhige Liste untereinander */
  if (V_RUHIG) return (
    <section id="produkte" data-screen-label="Produkte" style={{ background: "var(--paper)", padding: mob ? "100px 6vw" : "150px 6vw" }}>
      <window.Chapter title="Vier Fragen, ein System." style={{ marginBottom: 48 }} />
      <div style={{ display: "grid", gridTemplateColumns: mob ? "1fr" : "1fr 1fr", gap: 24 }}>
        {V_D.map((v) => <article key={v.f} style={{ position: "relative", height: 420, borderRadius: 20, overflow: "hidden", color: "var(--text-inverse)" }}>{v.bild(false)}<div aria-hidden="true" style={{ position: "absolute", inset: 0, background: "rgba(11,10,9,0.5)" }}></div><div style={{ position: "absolute", left: 28, right: 28, bottom: 28 }}><h3 style={{ margin: 0, font: "500 30px/1.1 " + VG, letterSpacing: "-0.025em" }}>{v.f}</h3><p style={{ margin: "12px 0 0", font: "400 16px/1.55 " + VG }}>{v.a}</p></div></article>)}
      </div>
    </section>
  );
  const kreis = mob ? "min(86vw, 52svh)" : "min(calc(74svh - var(--wahl, 0px) * 1.7), 60vw, 780px)";
  return (
    <section id="produkte" ref={huelle} data-screen-label="Produkte" style={{ position: "relative", height: `${100 + N * 85}svh`, background: "var(--ink)" }}>
      <div style={{ position: "sticky", top: 0, height: "100svh", overflow: "hidden", color: "var(--text-inverse)" }}>
        {V_D.map((v, k) => (
          <div key={v.f} aria-hidden="true" style={{ position: "absolute", inset: 0, opacity: k === i ? 1 : 0, transform: k === i ? "scale(1)" : "scale(1.05)", transition: `opacity 1100ms ease, transform 2200ms ${V_KURVE}` }}>{Math.abs(k - i) <= 1 && v.bild(k === i)}{v.dunkel && <span style={{ position: "absolute", inset: 0, background: `rgba(11,10,9,${v.dunkel})` }}></span>}</div>
        ))}
        <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(11,10,9,0.42), rgba(11,10,9,0) 26%, rgba(11,10,9,0) 78%, rgba(11,10,9,0.4)), radial-gradient(circle at center, rgba(11,10,9,0.62), rgba(11,10,9,0.36) 62%, rgba(11,10,9,0.44))" }}></div>
        <h2 style={{ position: "absolute", left: "6vw", right: "6vw", top: mob ? 104 : 112, margin: 0, font: `500 ${mob ? 17 : 19}px/1.2 ` + VG, letterSpacing: "-0.01em", textAlign: mob ? "center" : "left" }}>Vier Fragen, ein System.</h2>
        {/* Der Ring: vier Stationen, ein wandernder Punkt */}
        <div style={{ position: "absolute", left: "50%", top: mob ? "50%" : "53%", width: kreis, height: kreis, transform: `translate(-50%, -50%) scale(${da ? 1 : 0.9})`, opacity: da ? 1 : 0, transition: `transform 1200ms ${V_KURVE}, opacity 700ms ease` }}>
          <svg aria-hidden="true" viewBox="0 0 200 200" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible", transform: "rotate(-90deg)" }}>
            <circle cx="100" cy="100" r="99" fill="none" stroke="rgba(247,245,241,0.28)" strokeWidth="0.4" />
            <circle ref={bogen} cx="100" cy="100" r="99" fill="none" stroke="var(--signal)" strokeWidth="0.8" pathLength="1" strokeDasharray="1" strokeDashoffset="1" strokeLinecap="round" />
          </svg>
          <div ref={punkt} aria-hidden="true" style={{ position: "absolute", inset: 0 }}><span style={{ position: "absolute", left: "50%", top: "0.5%", width: 14, height: 14, margin: "-7px 0 0 -7px", borderRadius: "50%", background: "var(--signal)", boxShadow: "0 0 0 6px rgba(255,170,9,0.22)" }}></span></div>
          <div aria-live="polite" style={{ position: "absolute", inset: mob ? "8%" : "13%", display: "grid", placeItems: "center", textAlign: "center" }}>
            {V_D.map((v, k) => { const an = k === i; return (
              <div key={v.f} aria-hidden={!an} style={{ gridArea: "1 / 1", maxWidth: 540, pointerEvents: an ? "auto" : "none" }}>
                <p style={{ margin: 0, font: `500 ${mob ? "clamp(27px, 7.6vw, 34px)" : "clamp(34px, 3.6vw, 60px)"}/1.06 ` + VG, letterSpacing: "-0.03em", textWrap: "balance", opacity: an ? 1 : 0, filter: an ? "blur(0)" : "blur(10px)", transform: an ? "none" : `translateY(${k < i ? -22 : 22}px)`, transition: `opacity 620ms ease ${an ? 180 : 0}ms, filter 620ms ease ${an ? 180 : 0}ms, transform 900ms ${V_KURVE} ${an ? 120 : 0}ms` }}>{v.f}</p>
                <div style={{ marginTop: mob ? 18 : 26, opacity: an ? 1 : 0, transform: an ? "none" : "translateY(12px)", transition: `opacity 620ms ease ${an ? 620 : 0}ms, transform 900ms ${V_KURVE} ${an ? 560 : 0}ms` }}>
                  <span className="u-label" style={{ display: "inline-flex", alignItems: "center", gap: 9, fontSize: 10.5, color: "var(--text-inverse)" }}><VRing />{v.p}</span>
                  <p style={{ margin: "12px auto 0", maxWidth: 400, font: `400 ${mob ? 15.5 : 17.5}px/1.55 ` + VG, color: "rgba(247,245,241,0.9)", textWrap: "balance" }}>{v.a}</p>
                  <a href={v.ziel[1]} tabIndex={an ? 0 : -1} target={/^http/.test(v.ziel[1]) ? "_blank" : undefined} rel={/^http/.test(v.ziel[1]) ? "noopener" : undefined} style={{ display: "inline-flex", alignItems: "center", height: 44, marginTop: 6, textDecoration: "none", font: "500 15.5px " + VG }}><span className="v-link" style={{ color: "var(--text-inverse)" }}>{v.ziel[0]}</span></a>
                </div>
              </div>); })}
          </div>
        </div>
        {/* Die vier Stationen als Woerter, anklickbar */}
        <div style={{ position: "absolute", left: "6vw", right: "6vw", bottom: `calc(${mob ? 22 : 30}px + var(--wahl, 0px))`, display: "flex", justifyContent: mob ? "space-between" : "center", gap: mob ? 8 : 44 }}>
          {V_D.map((v, k) => <button key={v.wort} type="button" className="v-knopf" aria-current={k === i ? "step" : undefined} onClick={() => geh(k)} style={{ height: 44, padding: 0, border: 0, background: "none", cursor: "pointer", font: `500 ${mob ? 14 : 15.5}px ` + VG, color: k === i ? "var(--text-inverse)" : "rgba(247,245,241,0.6)", transition: "color 400ms ease" }}>{v.wort}</button>)}
        </div>
      </div>
    </section>
  );
}

/* ---------- Umschalter, nur in der Vorschau ---------- */
const vLies = () => (location.search.match(/[?&]vorteile=([abcds])(&|$)/) || [])[1] || null;
const V_WAHL = { a: VorteileListe, b: VorteileReihe, c: VorteileNetz, d: VorteileFragen };
function VorteileWahl({ heute }) {
  const mob = vMob();
  const [w, setW] = React.useState(vLies);
  const [da, setDa] = React.useState(false);
  React.useEffect(() => {
    const on = () => { const s = document.getElementById("v-wahl"); if (!s) return; const r = s.getBoundingClientRect(); setDa(r.top < innerHeight * 0.7 && r.bottom > innerHeight * 0.3); };
    on(); addEventListener("scroll", on, { passive: true }); addEventListener("resize", on); return () => { removeEventListener("scroll", on); removeEventListener("resize", on); };
  }, [w]);
  const springe = (k) => { const s = document.getElementById("v-wahl"); if (s) scrollTo({ top: s.getBoundingClientRect().top + scrollY + (k === "a" && !mob ? 30 : 0) }); };
  const wechsel = (k) => {
    const u = new URLSearchParams(location.search); u.set("vorteile", k); const neu = location.pathname + "?" + u.toString() + "#produkte";
    /* "Alle drei" ersetzt auch das System-Raster darunter, dafuer laedt die Seite neu */
    if ((k === "s") !== (w === "s")) { location.href = neu; location.reload(); return; }
    history.replaceState(null, "", neu); setW(k); requestAnimationFrame(() => requestAnimationFrame(() => springe(k)));
  };
  /* Der Link mit #produkte springt erst, wenn die Bilder darueber ihren Platz haben */
  React.useEffect(() => { if (location.hash !== "#produkte") return; if ("scrollRestoration" in history) history.scrollRestoration = "manual"; const t = setTimeout(() => springe(vLies()), 500); return () => clearTimeout(t); }, []);
  const Eins = V_WAHL[w];
  return (
    <React.Fragment>
      <style dangerouslySetInnerHTML={{ __html: V_STIL + "#v-wahl{--wahl:58px}" }} />
      <div id="v-wahl">{w === "s" ? <React.Fragment><VorteileNetz id="netz" /><VorteileListe /><VorteileReihe id="vorteile" /></React.Fragment> : Eins ? <Eins /> : heute}</div>
      <div role="radiogroup" aria-label="Entwurf wählen" style={{ position: "fixed", left: "50%", bottom: 12, transform: "translateX(-50%)", opacity: da ? 1 : 0, pointerEvents: da ? "auto" : "none", transition: "opacity 300ms ease", zIndex: 90, display: "flex", gap: 2, padding: 4, borderRadius: 14, background: "var(--surface-raised)", boxShadow: "0 0 0 1px var(--hairline-dark), 0 12px 34px rgba(11,10,9,0.22)" }}>
        {[["a", "Liste"], ["b", "Reihe"], ["c", "Netz"], ["d", "Fragen"], ["s", mob ? "Alle" : "Alle drei"], ["x", "Heute"]].map(([k, t], n) => { const an = (w || "x") === k; return <button key={k} type="button" role="radio" aria-checked={an} onClick={() => wechsel(k)} style={{ height: 36, padding: mob ? "0 9px" : "0 14px", border: 0, borderRadius: 10, cursor: "pointer", font: `500 ${mob ? 12.5 : 13}px ` + VG, whiteSpace: "nowrap", background: an ? "var(--ink)" : "transparent", color: an ? "var(--paper)" : "var(--ink)" }}>{!mob && n < 4 ? k.toUpperCase() + " " : ""}{t}</button>; })}
      </div>
    </React.Fragment>
  );
}
Object.assign(window, { VorteileWahl, VorteileListe, VorteileReihe, VorteileNetz, VorteileFragen });
