/* Produktvorteile auf der Startseite, Entwuerfe nach dem Vorbild vonder.ai (Auftrag Daniel, 29.12.2026).
   Nur in Variante 2 bis 4 und nur mit ?vorteile=a, b, c, d oder s in der Adresse. Ohne die Angabe bleibt der bisherige
   Abschnitt "Raum. Technologie. Mensch." mit den Textkacheln stehen.

   Vorlage sind fuenf Bildschirmfotos von Daniel ("finde diese Elemente besonders cool"). Die Bewegungen sind aus dem
   Vergleich der Fotos abgelesen und selbst gebaut, nicht von der Seite uebernommen:
     A  VorteileListe   "What you will love": links eine senkrechte Linie, die sich beim aktiven Punkt fuellt, Vorschaubilder
                        daneben, rechts ein grosses Bild mit einem Glasfeld, in dem die Auswahl von Feld zu Feld gleitet.
     B  VorteileReihe   "Less phone. More presence.": die Ueberschrift bleibt stehen, die Karten ziehen beim Scrollen quer durch.
                        Jede Karte ist eine kleine Szene: Glasleiste mit Sprache, Bausteine, die sich zusammenfuegen, Meldungen.
     C  VorteileNetz    "A living map of your mind": ein Baum im Raum, Impulse laufen durch die Aeste und teilen sich an den
                        Gabeln, am Ende erscheint ein Schild. Zweite Fassung, steht vor den Zahlen (homepage.jsx). Dichte
                        Fassung (VNetzDicht) in der Liste, Bautraeger, "Wissen, bevor du baust".
     D  VorteileFragen  "A day with VONDER": ein Kreis, ein wandernder Punkt, Frage und Antwort ueber einem Bild.
     s  Netz, Liste und Reihe zusammen, so wie sie auf der Startseite stehen koennten (Reihe statt des System-Rasters).

   CIRCLE-Seite: HebelListe zeigt "Fuenf Hebel, die dich skalieren lassen." als Liste mit eigenen Szenen (V_HEBEL).
   Unterseiten: ReiheProbe zeigt die Reihe mit eigenen Karten auf der CIRCLE- und der Bautraeger-Seite (?reihe=1).
   Auswertung der ganzen Vorlage: docs/makler-praesenz/ANALYSE_VONDER.md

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
/* Kalender: die Anfrage gleitet in den freien Termin. Schnittstellen: drei Ansprechpartner werden zu einem */
@keyframes vTermin{0%{opacity:0;transform:translate(-39cqw,31cqh) scale(1.12)}10%,24%{opacity:1;transform:translate(-39cqw,25cqh) scale(1.12)}46%,90%{opacity:1;transform:none}100%{opacity:0;transform:none}}
@keyframes vFarbe{0%,44%{background:var(--surface-raised);color:var(--ink)}54%,100%{background:var(--signal);color:var(--on-signal)}}
@keyframes vEinA{0%{opacity:0;transform:translate(-26cqw,-30cqh)}10%,30%{opacity:1;transform:translate(-26cqw,-23cqh)}50%,100%{opacity:0;transform:scale(.5)}}
@keyframes vEinB{0%{opacity:0;transform:translate(25cqw,-14cqh)}14%,30%{opacity:1;transform:translate(25cqw,-7cqh)}50%,100%{opacity:0;transform:scale(.5)}}
@keyframes vEinC{0%{opacity:0;transform:translate(-11cqw,18cqh)}18%,30%{opacity:1;transform:translate(-11cqw,25cqh)}50%,100%{opacity:0;transform:scale(.5)}}
@keyframes vEins{0%,37%{opacity:0;transform:scale(.72)}49%,90%{opacity:1;transform:none}100%{opacity:0;transform:scale(.98)}}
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
  const laeuft = film && an && !V_RUHIG, datei = /\//.test(name) ? name : V_PFAD + name;
  React.useEffect(() => { if (laeuft) setWar(true); }, [laeuft]);
  React.useEffect(() => { const v = ref.current; if (!v) return; if (laeuft) { const q = v.play(); if (q && q.catch) q.catch(() => {}); } else v.pause(); }, [laeuft, war]);
  /* zwei Pixel groesser als der Rahmen: manche Filme haben am Rand eine dunkle Zeile */
  const voll = { position: "absolute", left: -2, top: -2, width: "calc(100% + 4px)", height: "calc(100% + 4px)", maxWidth: "none", objectFit: "cover", objectPosition: pos || "center" };
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: "var(--paper-2)", ...stil }}>
      <img src={vEd(datei + ".jpg")} alt={alt} loading="lazy" decoding="async" style={voll} />
      {film && war && <video ref={ref} src={vEd(datei + ".mp4")} muted loop playsInline preload="auto" aria-hidden="true" onPlaying={() => setDa(true)} style={{ ...voll, opacity: da ? 1 : 0, transition: "opacity 300ms ease" }} />}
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
function VGesichterFilm({ klein, ohneName }) {
  const { leute, i, vid } = window.useCircleSchnitt();
  const m = leute[i] || leute[0], voll = { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 18%" };
  return (
    <React.Fragment>
      <video ref={vid} src={vEd(V_CIRCLE + ".mp4")} poster={vEd(V_CIRCLE + ".jpg")} muted loop playsInline preload="auto" aria-hidden="true" style={voll} />
      {!ohneName && <div className="v-glas" style={{ position: "absolute", left: "50%", bottom: klein ? 18 : "9%", translate: "-50% 0", display: "inline-flex", alignItems: "baseline", gap: 10, padding: klein ? "11px 20px" : "17px 30px", borderRadius: 999, background: "rgba(27,26,22,0.34)", whiteSpace: "nowrap" }}>
        <span style={{ font: `500 ${klein ? 15 : 19}px ` + VG, letterSpacing: "-0.01em" }}>{m.name}</span>
        {m.region && <span style={{ font: `400 ${klein ? 13 : 15}px ` + VG, color: "rgba(247,245,241,0.75)" }}>{m.region}</span>}
      </div>}
    </React.Fragment>
  );
}
const V_CIRCLE = "../../assets/team/editorial/circle-schnitt";
function VGesichter({ an, klein, ohneName }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "var(--paper-2)" }}>
      <img src={vEd(V_CIRCLE + ".jpg")} alt="Porträts der Menschen im CIRCLE" loading="lazy" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 18%" }} />
      {an && !V_RUHIG && <VGesichterFilm klein={klein} ohneName={ohneName} />}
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
    { t: "Wissen, bevor du baust", p: "NOVA, Zukunftsvision", s: "Zeigt, ob Projekt, Preis und Grundrisse den Nerv der Zielgruppe treffen.", ziel: ["Mehr erfahren", "bautraeger.html"], klein: V_PFAD + "netz.jpg", bild: (an, k) => <VNetzDicht an={an} klein={k} /> },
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
/* gruppen: Reiter mit ihren Punkten (bei einer Gruppe ohne Reiter). zeilen, unter: Ueberschrift und Satz darunter.
   rahmen, davor, spur: Angaben fuer den Abschnitt, in dem die Liste steht (CIRCLE-Seite) */
function VorteileListe({ id = "produkte", gruppen = V_A, zeilen, unter, rahmen, davor, spur, name = "Produkte" }) {
  const mob = useEng(960);
  const [g, setG] = React.useState(0);
  const [i, setI] = React.useState(0);
  const [vor, setVor] = React.useState(null); /* die Lage darunter, solange sich die neue aufzieht */
  const [laeuft, setLaeuft] = React.useState(!V_RUHIG);
  const [halt, setHalt] = React.useState(false);
  const [buehne, sicht] = useSicht(0.35);
  const liste = gruppen[g][2];
  const zeige = (gg, ii) => { if (gg === g && ii === i) return; setVor([g, i]); setG(gg); setI(ii); };
  const lagen = [vor, [g, i]].filter(Boolean).filter((x, k, a) => k === a.length - 1 || x[0] !== g || x[1] !== i);
  const zeilenH = mob ? 156 : 158;
  const viele = liste.length > 4;
  const titel = zeilen ? <span>{zeilen[0]}<br />{zeilen[1]}</span> : <span>Raum. Technologie.<br />Mensch<span style={{ color: "var(--signal)" }}>.</span></span>;
  const kopf = { margin: 0, fontFamily: VG, fontWeight: 500, fontSize: mob ? "clamp(34px, 9.4vw, 44px)" : "clamp(30px, 3vw, 56px)", lineHeight: 1.03, letterSpacing: "-0.035em", color: "var(--ink)", whiteSpace: "nowrap" };
  return (
    <section id={id} data-track={spur} data-screen-label={name} className={rahmen ? "u-grain" : undefined} style={{ background: "var(--paper)", padding: mob ? "100px 6vw 110px" : "120px 6vw 140px", ...rahmen }}>
      {davor}
      {mob && <h2 style={{ ...kopf, marginBottom: unter ? 14 : 28 }}>{titel}</h2>}
      {mob && unter && <p style={{ margin: "0 0 28px", font: "400 16px/1.5 " + VG, color: "var(--text-muted)", textWrap: "pretty" }}>{unter}</p>}
      <div style={{ display: "grid", gridTemplateColumns: mob ? "1fr" : `${vSp(5)} minmax(0, 1fr)`, gap: mob ? 16 : 24, alignItems: "stretch" }}>
        {/* Buehne: das Bild zum gewaehlten Vorteil zieht sich von unten auf */}
        <div ref={buehne} style={{ order: mob ? 1 : 2, position: "relative", height: mob ? "clamp(280px, 38svh, 460px)" : "clamp(640px, 80svh, 860px)", borderRadius: mob ? 18 : 22, overflow: "hidden", isolation: "isolate", background: "var(--paper-2)" }}>
          {lagen.map(([lg, li]) => { const v = gruppen[lg][2][li]; const oben = lg === g && li === i; const an = oben && sicht; const neu = oben && vor && !V_RUHIG; return (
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
          {!mob && <div><h2 style={kopf}>{titel}</h2>{unter && <p style={{ margin: "18px 0 0", maxWidth: "min(330px, calc(100% - 90px))", font: "400 16px/1.5 " + VG, color: "var(--text-muted)", textWrap: "pretty" }}>{unter}</p>}</div>}
          {/* Vorschaubilder: das aktive in Farbe, die anderen blass */}
          {!mob && (
            <div aria-hidden="true" style={{ position: "absolute", right: 0, top: 0, display: "grid", gap: 8 }}>
              {liste.map((v, k) => <button key={g + "-" + k} type="button" tabIndex={-1} onClick={() => { setLaeuft(false); zeige(g, k); }} style={{ display: "block", width: 58, height: viele ? "clamp(40px, 5.2svh, 58px)" : 74, padding: 0, border: 0, borderRadius: 10, overflow: "hidden", cursor: "pointer", background: "var(--paper-3)" }}><img src={vEd(v.klein)} alt="" loading="lazy" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", objectPosition: v.kleinPos, opacity: k === i ? 1 : 0.28, filter: k === i ? "none" : "grayscale(1)", transition: "opacity 600ms ease, filter 600ms ease" }} /></button>)}
            </div>
          )}
          <div onMouseEnter={() => setHalt(true)} onMouseLeave={() => setHalt(false)}>
            {gruppen.length > 1 && <div role="tablist" aria-label="Vorteile nach Zielgruppe" style={{ display: "flex", gap: mob ? 22 : 28, marginBottom: mob ? 14 : 22 }}>
              {gruppen.map(([k, t], gi) => { const an = g === gi; return (
                <button key={k} type="button" role="tab" aria-selected={an} className="v-knopf" onClick={() => zeige(gi, 0)} style={{ position: "relative", height: 44, padding: 0, border: 0, background: "none", cursor: "pointer", font: `500 ${mob ? 15.5 : 16.5}px ` + VG, whiteSpace: "nowrap", color: an ? "var(--ink)" : "var(--text-muted)", transition: "color var(--dur-fast) var(--ease-unio)" }}>
                  {t}<span aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, bottom: 4, height: 2, borderRadius: 2, background: "var(--ink)", transformOrigin: an ? "left" : "right", transform: an ? "scaleX(1)" : "scaleX(0)", transition: V_RUHIG ? "none" : `transform 450ms ${V_KURVE}` }}></span>
                </button>); })}
            </div>}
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
                      <span className="v-titel" style={{ display: "block", font: `500 ${mob ? (viele ? "clamp(18px, 5.4vw, 23px)" : "23px") : viele ? "clamp(20px, 2.1vw, 38px)" : "clamp(23px, 2.1vw, 38px)"}/1.12 ` + VG, letterSpacing: "-0.028em", whiteSpace: "nowrap", color: an ? "var(--ink)" : "var(--text-muted)", transition: "color 450ms ease" }}>{v.t}</span>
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

/* ---------- Fuenf Hebel (CIRCLE-Seite): die Liste mit eigenen Szenen ----------
   Texte, Werte und Reihenfolge aus PILLARS_MK (page-makler.jsx), auf eine Zeile Titel und zwei Saetze gekuerzt. */
/* Die Werte eines Hebels: grosse Angabe, darunter ein kurzer Text. Glas auf Bildern und Filmen, hell auf Beige */
function VWerte({ werte, an, klein, hell }) {
  return (
    <div className={hell ? undefined : "v-glas"} style={{ position: "absolute", left: klein ? 12 : 20, bottom: klein ? 12 : 20, maxWidth: `calc(100% - ${klein ? 80 : 104}px)`, boxSizing: "border-box", display: "flex", gap: klein ? 18 : 34, padding: klein ? "11px 16px" : "18px 26px", borderRadius: klein ? 16 : 20, ...(hell ? { background: "var(--surface-raised)", color: "var(--ink)", boxShadow: "0 0 0 1px var(--hairline-dark), 0 18px 44px -22px rgba(11,10,9,0.3)" } : { background: "rgba(27,26,22,0.4)" }), animation: an && !V_RUHIG ? `vDa 800ms ${V_KURVE} 500ms both` : "none" }}>
      {werte.map(([w, s]) => (
        <span key={w} style={{ display: "block", minWidth: 0 }}>
          <span style={{ display: "block", font: `500 ${klein ? 21 : 32}px/1 ` + VG, letterSpacing: "-0.03em", whiteSpace: "nowrap" }}>{w}</span>
          <span style={{ display: "block", marginTop: klein ? 5 : 8, maxWidth: (klein ? 128 : 190) * (werte.length > 1 ? 1 : 1.35), font: `400 ${klein ? 11.5 : 14}px/1.3 ` + VG, textWrap: "balance", opacity: hell ? 0.66 : 0.86 }}>{s}</span>
        </span>))}
    </div>
  );
}
/* Anteil: Die orange Flaeche steht bei 85 Prozent der Hoehe und fuellt sich dann ganz, die Zahl zaehlt mit */
function VAnteil({ an }) {
  const [voll, setVoll] = React.useState(V_RUHIG), [zahl, setZahl] = React.useState(V_RUHIG ? 100 : 85);
  React.useEffect(() => {
    if (!an || V_RUHIG) return;
    let raf = 0; setVoll(false); setZahl(85);
    const t = setTimeout(() => { setVoll(true); const ab = performance.now(); const lauf = (jetzt) => { const f = Math.min(1, (jetzt - ab) / 1100); setZahl(Math.round(85 + 15 * (1 - Math.pow(1 - f, 3)))); if (f < 1) raf = requestAnimationFrame(lauf); }; raf = requestAnimationFrame(lauf); }, 3000);
    return () => { clearTimeout(t); cancelAnimationFrame(raf); };
  }, [an]);
  const satz = (da) => ({ gridArea: "1 / 1", opacity: da ? 1 : 0, transform: da || V_RUHIG ? "none" : "translateY(8px)", transition: V_RUHIG ? "none" : `opacity 420ms ease ${da ? 240 : 0}ms, transform 620ms ${V_KURVE} ${da ? 240 : 0}ms` });
  return (
    <div className="v-szene" role="img" aria-label="85 Prozent Provision bis 150.000 Euro im Jahr, 100 Prozent ab 150.000 Euro im Jahr" style={{ position: "absolute", inset: 0, background: "var(--paper-3)", color: "var(--on-signal)" }}>
      <span style={{ position: "absolute", inset: 0, background: "var(--signal)", transformOrigin: "bottom", transform: voll ? "none" : "scaleY(0.85)", transition: V_RUHIG ? "none" : `transform 1200ms ${V_KURVE}` }}></span>
      <div aria-hidden="true" style={{ position: "absolute", left: "7cqw", bottom: "8.5cqh" }}>
        <span style={{ display: "block", font: "500 23cqw/0.9 " + VG, letterSpacing: "-0.055em", whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" }}>{zahl} %</span>
        <span style={{ display: "grid", marginTop: "3cqh", font: "500 clamp(14px, 3cqw, 23px)/1.3 " + VG, letterSpacing: "-0.015em", whiteSpace: "nowrap" }}><span style={satz(!voll)}>Provision bis 150.000 Euro im Jahr</span><span style={satz(voll)}>Provision ab 150.000 Euro im Jahr</span>{V_RUHIG && <span>Darunter 85 %</span>}</span>
      </div>
    </div>
  );
}
/* Stapel: Das vorderste Projekt geht nach links hinaus, das naechste rueckt nach */
const V_STAPEL = [["Das Albrecht", "Wien 1170, Hernals", "projekt-albrecht"], ["ObenZwei", "Wien 1020, Leopoldstadt", "projekt-obenzwei"], ["Das Beheim", "Wien 1170, Hernals", "projekt-beheim"], ["Albrechts Townhouses", "Wien", "projekt-townhouses"]];
function VStapel({ an, klein }) {
  const [k, setK] = React.useState(0), n = V_STAPEL.length;
  React.useEffect(() => { if (!an || V_RUHIG) return; const t = setInterval(() => setK((x) => x + 1), 2300); return () => clearInterval(t); }, [an]);
  const lage = ["none", "translateY(-8.5cqh) scale(0.9)", "translateY(-16cqh) scale(0.8)", "translateX(-104cqw) rotate(-7deg)"];
  return (
    <div className="v-szene" style={{ position: "absolute", inset: 0, background: "var(--paper-3)" }}>
      <div style={{ position: "absolute", left: "13cqw", right: "13cqw", top: klein ? "17cqh" : "23cqh", height: klein ? "46cqh" : "50cqh" }}>
        {V_STAPEL.map(([name, ort, bild], i) => { const p = ((i - k) % n + n) % n; return (
          <div key={bild} aria-hidden={p !== 0} style={{ position: "absolute", inset: 0, zIndex: p === 3 ? 9 : 5 - p, overflow: "hidden", borderRadius: klein ? 14 : 20, background: "var(--paper-2)", transformOrigin: "50% 0", transform: lage[p], opacity: p === 3 ? 0 : 1, boxShadow: "0 24px 60px -30px rgba(11,10,9,0.45)", transition: V_RUHIG ? "none" : p === 2 ? "opacity 600ms ease 120ms" : p === 3 ? `transform 900ms ${V_KURVE}, opacity 420ms ease 200ms` : `transform 900ms ${V_KURVE}` }}>
            <img src={vEd(V_PFAD + bild + ".jpg")} alt={name} loading="lazy" decoding="async" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }} />
            <span className="v-glas" style={{ position: "absolute", left: klein ? 10 : 18, bottom: klein ? 10 : 18, display: "inline-flex", alignItems: "baseline", gap: klein ? 7 : 9, padding: klein ? "8px 12px" : "12px 20px", borderRadius: 999, background: "rgba(27,26,22,0.42)", whiteSpace: "nowrap", opacity: p === 0 || p === 3 ? 1 : 0, transition: V_RUHIG ? "none" : "opacity 500ms ease 250ms" }}><span style={{ font: `500 ${klein ? 12.5 : 17}px ` + VG, letterSpacing: "-0.01em" }}>{name}</span><span style={{ font: `400 ${klein ? 11 : 14}px ` + VG, opacity: 0.8 }}>{ort}</span></span>
          </div>); })}
      </div>
    </div>
  );
}
/* Marke: die eigene Website, davor der eigene Film derselben Person */
function VMarke({ an, klein }) {
  return (
    <div className="v-szene" style={{ position: "absolute", inset: 0, background: "var(--paper-3)", overflow: "hidden" }}>
      <img src={vEd(V_PFAD + "marke.jpg")} alt="Eigene Website von Marcus Anthofer-Weiss" loading="lazy" decoding="async" style={{ position: "absolute", left: "6cqw", top: klein ? "7cqh" : "13cqh", width: klein ? "72cqw" : "78cqw", borderRadius: klein ? 9 : 14, boxShadow: "0 0 0 1px var(--hairline-dark), 0 30px 80px -24px rgba(11,10,9,0.35)" }} />
      <div style={{ position: "absolute", right: "6cqw", top: klein ? "17cqh" : "34cqh", width: klein ? "26cqw" : "30cqw", aspectRatio: "4 / 5", borderRadius: klein ? 12 : 18, overflow: "hidden", boxShadow: "0 30px 70px -26px rgba(11,10,9,0.6)", animation: an && !V_RUHIG ? `vDa 900ms ${V_KURVE} 650ms both` : "none" }}>
        <VBild name="../../assets/team/editorial/marcus-anthofer-weiss" film an={an} pos="center 20%" alt="Marcus Anthofer-Weiss im Film" />
      </div>
    </div>
  );
}
const V_HEBEL = [["hebel", "Hebel", [
  { t: "Ownership statt Abhängigkeit", p: "Provision", s: "Deine Kunden, deine Marke, deine Provision. Du baust dein Unternehmen auf, nicht das eines anderen.", ziel: ["Was bleibt für dich?", "#rechner"], klein: V_PFAD + "hebel-anteil.jpg", bild: (an) => <VAnteil an={an} /> },
  { t: "Infrastruktur & Technologie", p: "UNIO Plattform", s: "Technologie übernimmt die Routine, damit du dich auf Menschen konzentrieren kannst.", ziel: ["So läuft ein Objekt", "#objektanlage"], klein: V_LEB_KLEIN("herbst-circle"), bild: () => <VLeb bild="herbst" pos="center" stil={{ position: "absolute", inset: 0 }} />, glas: (an, k) => <React.Fragment><div style={{ position: "absolute", inset: k ? "0 0 58px" : "0 0 84px" }}><VGlas an={an} klein={k} punkte={["Lead-Management", "Smart Matching", "Exposés", "Closing"]} /></div><VWerte an={an} klein={k} werte={[["8+", "Tech-Module"], ["~80 %", "weniger Admin"]]} /></React.Fragment> },
  { t: "Unternehmertum mit Community", p: "CIRCLE", s: "Bleib unabhängig, aber niemals allein. Wer die Community wachsen lässt, verdient mit.", ziel: ["Alle Partner ansehen", "partner.html"], klein: V_CIRCLE + ".jpg", bild: (an, k) => <VGesichter an={an} klein={k} ohneName />, glas: (an, k) => <VWerte an={an} klein={k} werte={[["25 %", "von UNIOs Anteil an geworbenen Deals"], ["49 %", "der Anteile für Top-Performer"]]} /> },
  { t: "Pipeline statt Zufall", p: "Dealflow", s: "Kuratierte Objekte, exklusiv für dich bei UNIO, vorbereitet und bereit für die Vermarktung.", ziel: ["Jetzt bewerben", "#bewerben"], klein: V_PFAD + "projekt-albrecht.jpg", bild: (an, k) => <VStapel an={an} klein={k} />, glas: (an, k) => <VWerte hell an={an} klein={k} werte={[["Exklusiv", "kuratierter Dealflow aus dem UNIO Akquise-Team"]]} /> },
  { t: "Deine authentische Marke", p: "Personal Brand", s: "Wir entwickeln deine Positionierung und produzieren Content unter deinem Namen, für deine Zielgruppe.", ziel: ["Deine Marke ansehen", "#marke"], klein: V_PFAD + "marke.jpg", bild: (an, k) => <VMarke an={an} klein={k} />, glas: (an, k) => <VWerte hell an={an} klein={k} werte={[["Content", "Video, Foto, Grafik unter deinem Namen"], ["Website", "Personal Brand und Funnel inklusive"]]} /> },
]]];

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
function VMeldungen({ an, liste = V_MELD }) {
  const [i, setI] = React.useState(0); const n = liste.length, h = Math.floor(n / 2);
  React.useEffect(() => { if (!an || V_RUHIG) return; const t = setInterval(() => setI((x) => (x + 1) % n), 1900); return () => clearInterval(t); }, [an]);
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: "var(--paper-3)" }}>
      {liste.map(([t, s, b], k) => { const d = ((k - i + n + h) % n) - h, a = Math.abs(d); return (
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
/* Szenen fuer die Reihen auf den Unterseiten */
function VKalender({ an }) {
  const tage = ["Mo", "Di", "Mi", "Do", "Fr"], belegt = [[0, 0, 1], [0, 2, 2], [1, 1, 1], [2, 0, 2], [2, 3, 1], [4, 1, 2]]; /* Spalte, Zeile, Hoehe */
  const lauf = (n) => (V_RUHIG || !an ? "none" : `${n} 7s ${V_KURVE} infinite both`);
  const feld = (s, z, l) => ({ position: "absolute", left: s * 20 + 1.2 + "%", width: "17.6%", top: z * 25 + 2 + "%", height: l * 25 - 4 + "%", borderRadius: "1.5cqw" });
  return (
    <div style={{ position: "absolute", inset: 0, background: "var(--paper-3)" }}>
      <div style={{ position: "absolute", left: "11%", right: "11%", top: "15%", bottom: "15%", borderRadius: "3.4cqw", background: "var(--surface-raised)", boxShadow: "0 3cqw 7cqw -4cqw rgba(11,10,9,0.3)", padding: "3.4cqw 3cqw 3cqw", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "2.2cqw" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)" }}>{tage.map((d) => <span key={d} style={{ textAlign: "center", font: "500 clamp(11px, 2.5cqw, 18px) " + VG, color: d === "Do" ? "var(--ink)" : "var(--text-muted)" }}>{d}</span>)}</div>
        <div style={{ position: "relative", flex: 1 }}>
          {[0, 1, 2, 3, 4].map((z) => <span key={z} style={{ position: "absolute", left: 0, right: 0, top: z * 25 + "%", height: 1, background: "var(--hairline-dark)" }}></span>)}
          {belegt.map(([s, z, l]) => <span key={s + "-" + z} style={{ ...feld(s, z, l), background: "var(--paper-2)" }}></span>)}
          <span style={{ ...feld(3, 1, 2), display: "grid", placeItems: "center", boxShadow: "0 1.6cqw 4cqw -1.6cqw rgba(11,10,9,0.4)", background: "var(--signal)", color: "var(--on-signal)", font: "500 clamp(9.5px, 1.95cqw, 15px)/1.2 " + VG, textAlign: "center", animation: V_RUHIG || !an ? "none" : `vTermin 7s ${V_KURVE} infinite both, vFarbe 7s ease infinite both` }}>Termin</span>
        </div>
      </div>
    </div>
  );
}
function VEinheiten({ an }) {
  /* Haus mit Einheiten: frei, reserviert, verkauft. Reihenfolge fest, keine echte Preisliste */
  const folge = [9, 4, 14, 1, 11, 6, 16, 3, 12, 8, 18, 0]; const [k, setK] = React.useState(V_RUHIG ? 9 : 2);
  React.useEffect(() => { if (!an || V_RUHIG) return; const t = setInterval(() => setK((x) => (x >= folge.length + 2 ? 0 : x + 1)), 800); return () => clearInterval(t); }, [an]);
  const farbe = (n) => { const i = folge.indexOf(n); return i < 0 || i >= k ? "var(--paper-2)" : i >= k - 2 ? "rgba(255,170,9,0.42)" : "var(--signal)"; };
  return (
    <div style={{ position: "absolute", inset: 0, background: "var(--paper-3)" }}>
      <div style={{ position: "absolute", left: "26%", right: "26%", top: "12%", bottom: 0, borderRadius: "3.2cqw 3.2cqw 0 0", background: "var(--surface-raised)", boxShadow: "0 3cqw 7cqw -4cqw rgba(11,10,9,0.35)", padding: "3.4cqw 3.4cqw 0", boxSizing: "border-box", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gridAutoRows: "11.2cqh", gap: "1.7cqw", alignContent: "start" }}>
        {Array.from({ length: 20 }, (_, n) => <span key={n} style={{ borderRadius: "1.2cqw", background: farbe(n), transition: "background 700ms ease" }}></span>)}
      </div>
      <div className="v-glas" style={{ position: "absolute", left: "50%", bottom: "9%", translate: "-50% 0", display: "flex", gap: "3.4cqw", padding: "0 4cqw", height: "8.6cqw", alignItems: "center", borderRadius: 999, background: "rgba(27,26,22,0.62)", font: "500 clamp(11.5px, 2.5cqw, 18px) " + VG, whiteSpace: "nowrap" }}>
        {[["Frei", "var(--paper-2)"], ["Reserviert", "rgba(255,170,9,0.55)"], ["Verkauft", "var(--signal)"]].map(([w, f]) => <span key={w} style={{ display: "inline-flex", alignItems: "center", gap: "1.3cqw" }}><span style={{ width: "1.7cqw", height: "1.7cqw", borderRadius: "50%", background: f }}></span>{w}</span>)}
      </div>
    </div>
  );
}
function VFormate({ an }) {
  /* Dasselbe Projekt in drei Formaten: der Rahmen wechselt seine Form, das Bild bleibt */
  const f = [["Website", 76, 60], ["Anzeige", 46, 61], ["Story", 28, 66]]; const [k, setK] = React.useState(0);
  React.useEffect(() => { if (!an || V_RUHIG) return; setK(0); const t = setInterval(() => setK((x) => (x + 1) % f.length), 2300); return () => clearInterval(t); }, [an]);
  return (
    <div style={{ position: "absolute", inset: 0, background: "var(--paper-3)" }}>
      <div style={{ position: "absolute", left: "50%", top: "43%", translate: "-50% -50%", width: f[k][1] + "%", height: f[k][2] + "%", borderRadius: "3cqw", overflow: "hidden", isolation: "isolate", boxShadow: "0 3cqw 7cqw -3cqw rgba(11,10,9,0.4)", transition: V_RUHIG ? "none" : `width 900ms ${V_KURVE}, height 900ms ${V_KURVE}` }}>
        <div style={{ position: "absolute", left: "50%", top: "50%", translate: "-50% -50%", width: "78cqw", height: "68cqh" }}><VBild name="haus" film an={an} pos="38% center" alt="Haus mit Pool in der Abendsonne" /></div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: "7.5%", display: "flex", justifyContent: "center", gap: "1.4cqw" }}>
        {f.map(([w], n) => <span key={w} style={{ height: "7.6cqw", padding: "0 3.4cqw", display: "inline-flex", alignItems: "center", borderRadius: 999, font: "500 clamp(11.5px, 2.5cqw, 18px) " + VG, background: n === k ? "var(--signal)" : "transparent", color: n === k ? "var(--on-signal)" : "var(--text-muted)", transition: "background 400ms ease, color 400ms ease" }}>{w}</span>)}
      </div>
    </div>
  );
}
function VEiner({ an }) {
  const lauf = (n) => (V_RUHIG ? "none" : an ? `${n} 7s ${V_KURVE} infinite both` : "none");
  const karte = { gridArea: "1 / 1", display: "inline-flex", alignItems: "center", gap: "2cqw", height: "13cqw", padding: "0 5cqw", borderRadius: "3.4cqw", background: "var(--surface-raised)", boxShadow: "0 2cqw 5cqw -2.4cqw rgba(11,10,9,0.35)", font: "500 clamp(14px, 3.5cqw, 26px) " + VG, letterSpacing: "-0.015em", color: "var(--ink)", whiteSpace: "nowrap" };
  return (
    <div style={{ position: "absolute", inset: 0, background: "var(--paper-3)", display: "grid", placeItems: "center" }}>
      {!V_RUHIG && [["Agentur", "vEinA"], ["Makler", "vEinB"], ["Portale", "vEinC"]].map(([w, n]) => <span key={w} style={{ ...karte, opacity: 0, animation: lauf(n) }}>{w}</span>)}
      <span style={{ ...karte, height: "15cqw", padding: "0 6cqw 0 4.6cqw", gap: "3cqw", animation: lauf("vEins") }}><span style={{ width: "5.4cqw", height: "5.4cqw", boxSizing: "border-box", borderRadius: "50%", border: "0.85cqw solid var(--signal)", borderRightColor: "transparent", transform: "rotate(-45deg)" }}></span>Ein Ansprechpartner</span>
    </div>
  );
}
const V_SCHRITTE = [["Rückruf vereinbaren", "Jetzt", "klein-2"], ["Termin vorschlagen", "Heute", "klein-3"], ["Exposé nachsenden", "Heute", "klein-4"], ["Kaufanbot vorbereiten", "Morgen", "klein-5"], ["Unterlagen anfordern", "Diese Woche", "klein-6"]];
const V_PROJEKT = [["Neue Anfrage", "Aus der Kampagne", "klein-1"], ["Besichtigung bestätigt", "Termin", "klein-2"], ["Einheit reserviert", "Preisliste", "klein-3"], ["Kaufanbot liegt vor", "Entscheidung bei dir", "klein-4"], ["Anzeige angepasst", "Marketing", "klein-5"]];
const V_B = [
  { t: "Der richtige Preis", s: "NOVA zeigt dir kostenlos, was deine Immobilie am echten Markt wert ist.", szene: (an) => <React.Fragment><VBild name="paar" alt="Ein Paar am Abend auf der Terrasse" pos="center 40%" /><VSprechen an={an} saetze={["Was ist unsere Wohnung heute wert?", "NOVA vergleicht Lage, Fläche und Zustand mit dem echten Markt."]} /></React.Fragment> },
  { t: "Aus Unterlagen wird ein Exposé", s: "Fotos, Texte und Grundriss hineinziehen. Die KI macht daraus ein fertiges Exposé.", szene: (an) => <VBausteine an={an} /> },
  { t: "Der Termin steht", s: "Besichtigungen entstehen direkt aus der Anfrage, abgestimmt mit dem Kalender.", szene: (an) => <React.Fragment>{vDach("center")}<VSprechen an={an} saetze={["Wann können wir die Terrasse sehen?", "Samstag um 10 ist frei. Passt das?"]} /></React.Fragment> },
  { t: "Du weißt immer, was passiert", s: "LENS meldet dir jede Anfrage und jeden Schritt, live bis zum Notar.", szene: (an) => <VMeldungen an={an} /> },
  { t: "Ein Mensch an deiner Seite", s: "Die Besten ihres Fachs begleiten dich persönlich, von der ersten Frage bis zum Notar.", szene: (an) => <VGesichter an={an} klein /> },
];
const V_CIRCLE_REIHE = [
  { t: "Frag einfach", s: "Such in normaler Sprache nach Objekten oder Käufern. Das System findet die passenden Treffer.", szene: (an) => <React.Fragment><VLeb bild="cafe" pos="center" stil={{ position: "absolute", inset: 0 }} /><VSprechen an={an} saetze={["Wer sucht ein Dachgeschoss mit Terrasse?", "Diese Suchprofile passen zu deinem Objekt."]} /></React.Fragment> },
  { t: "Der Termin steht im Kalender", s: "Besichtigungen buchst du direkt aus der Anfrage, abgestimmt mit deinem Kalender.", szene: (an) => <VKalender an={an} /> },
  { t: "Du weißt, was als Nächstes zählt", s: "Das System schlägt dir den nächsten Schritt vor, sortiert nach Wirkung.", szene: (an) => <VMeldungen an={an} liste={V_SCHRITTE} /> },
  { t: "Deine Marke steht vorne", s: "Content, Fotografie und eigene Website laufen unter deinem Namen.", szene: () => <VSchirm name="marke" ganz alt="Eigene Website von Marcus Anthofer-Weiss" /> },
  { t: "Aus Unterlagen wird ein Exposé", s: "Die KI liest deine Dokumente und baut daraus Exposé, Inserat und Suchprofil.", szene: (an) => <VBausteine an={an} /> },
];
const V_PROJEKT_REIHE = [
  { t: "Ein Projekt, jedes Format", s: "Kampagnen von Menschen, die nur Immobilien vermarkten. Laufend getestet und verbessert.", szene: (an) => <VFormate an={an} /> },
  { t: "Die stärksten Makler der Stadt", s: "Eine kuratierte Community verkauft dein Projekt gemeinsam, gesteuert statt gehofft.", szene: (an) => <VGesichter an={an} klein /> },
  { t: "Einheit für Einheit", s: "Vorgemerkte Käufer aus dem CIRCLE. Du siehst jederzeit, was frei, reserviert und verkauft ist.", szene: (an) => <VEinheiten an={an} /> },
  { t: "Du siehst alles, live", s: "Jede Anfrage und jeder Schritt in LENS. Entscheidungen statt Reporting-Meetings.", szene: (an) => <VMeldungen an={an} liste={V_PROJEKT} /> },
  { t: "Ein Ansprechpartner statt drei", s: "Agentur, Makler und Portale fallen in ein System. Keine Abstimmungsrunden.", szene: (an) => <VEiner an={an} /> },
];
/* Die Reihe je Seite: Ueberschrift in zwei Teilen, ein Satz, fuenf Karten */
const V_REIHEN = {
  start: { titel: ["Weniger Aufwand.", "Mehr Zuhause."], text: "Technologie übernimmt das Rechnen und Verwalten,\nMenschen übernehmen Beratung und Entscheidung.", karten: V_B },
  makler: { titel: ["Weniger Büro.", "Mehr Begegnung."], text: "Das System erledigt die Routine.\nDu berätst, begleitest und baust Vertrauen auf.", karten: V_CIRCLE_REIHE },
  bautraeger: { lang: true, titel: ["Weniger Abstimmung.", "Mehr Abverkauf."], text: "Marketing, Makler und Zahlen laufen in einem System zusammen.\nDie Entscheidungen bleiben bei dir.", karten: V_PROJEKT_REIHE },
};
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
function VorteileReihe({ id = "produkte", art = "start" }) {
  const { titel, text, karten, lang } = V_REIHEN[art];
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
      if (frei) { const s = fenster.current; if (s) setPos(Math.round(s.scrollLeft / Math.max(1, s.scrollWidth - s.clientWidth) * (karten.length - 1))); return; }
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
  const geh = (k) => { const s = fenster.current; s.scrollTo({ left: k / (karten.length - 1) * (s.scrollWidth - s.clientWidth), behavior: V_RUHIG ? "auto" : "smooth" }); };
  return (
    <section id={id} ref={huelle} data-screen-label="Vorteile" style={{ position: "relative", background: "var(--paper)", height: frei ? "auto" : `calc(100svh + ${strecke}px)` }}>
      <div style={{ position: frei ? "relative" : "sticky", top: 0, height: frei ? "auto" : "100svh", minHeight: frei ? 0 : 600, boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "center", overflow: "hidden", padding: mob ? "100px 0" : frei ? "150px 0" : "92px 0 24px" }}>
        <div style={{ padding: "0 6vw", textAlign: "center" }}>
          <h2 style={{ margin: 0, font: `500 ${mob ? (lang ? "clamp(27px, 8.2vw, 40px)" : "clamp(34px, 9.4vw, 44px)") : "clamp(36px, 4vw, 72px)"}/1.03 ` + VG, letterSpacing: "-0.035em", color: "var(--ink)" }}>{titel[0]}{mob ? <br /> : " "}{titel[1]}</h2>
          <p style={{ margin: mob ? "16px auto 0" : "18px auto 0", maxWidth: 580, font: `400 ${mob ? 15.5 : 17}px/1.5 ` + VG, color: "var(--text-muted)", textWrap: "balance", whiteSpace: mob ? "normal" : "pre-line" }}>{text}</p>
        </div>
        <div ref={fenster} className="v-reihe" style={{ marginTop: mob ? 36 : "clamp(28px, 6svh, 64px)", padding: "0 6vw", scrollPaddingLeft: "6vw", overflowX: frei ? "auto" : "visible", overflowY: frei ? "hidden" : "visible", scrollSnapType: frei ? "x mandatory" : "none" }}>
          <div ref={spur} style={{ display: "flex", gap: mob ? 14 : 24, width: frei ? "max-content" : "auto", willChange: frei ? "auto" : "transform" }}>
            {karten.map((v) => <VReiheKarte key={v.t} v={v} breite={mob ? "82vw" : frei ? 500 : `min(${vSp(5)}, calc((100svh - 420px) * 1.36))`} />)}
          </div>
        </div>
        {frei && <div style={{ display: "flex", justifyContent: "center", marginTop: 14 }}>{karten.map((v, k) => <button key={v.t} type="button" className="v-knopf" aria-label={v.t} aria-current={pos === k ? "step" : undefined} onClick={() => geh(k)} style={{ width: 28, height: 44, padding: 0, border: 0, background: "none", cursor: "pointer", display: "grid", placeItems: "center" }}><span style={{ width: pos === k ? 18 : 7, height: 7, borderRadius: 7, background: pos === k ? "var(--signal)" : "var(--paper-3)", transition: "width 300ms ease, background 300ms ease" }}></span></button>)}</div>}
      </div>
    </section>
  );
}

/* ---------- C: Das Netz (zweite Fassung, 29.12.2026) ----------
   Daniel: "soll mehr wie beim Original aussehen und mehr in Bezug auf Daten platziert werden". Am Bildschirmfoto nachgemessen:
   wenige Hauptaeste, jeder gabelt sich mehrmals; glatte, helle Linien mit kleinen Punkten; der Baum steht im Raum und dreht
   sich langsam (vorne dunkler, hinten blasser); in der Mitte kein Zeichen; schwarze Impulse mit langem Schweif laufen nach
   aussen und teilen sich an jeder Gabel; am Ende erscheint ein graues Schild mit einem Punkt.
   Bei UNIO ist jeder Hauptast eine Art von Daten, die Schilder an den Enden sind echte Werte aus der Live-Suche
   (suche-daten.jsx, Stand 01.12.2026), dazu die Nachfrage. Die Karte von Wien aus der ersten Fassung ist entfallen. */
const V_DATEN = [
  ["Penthouse in Döbling", "Villa in Hietzing", "Wohnung in Neubau"],
  ["154 Quadratmeter", "31 Quadratmeter", "323 Quadratmeter"],
  ["Neue Anfrage", "Suchprofil gespeichert", "Besichtigung bestätigt"],
  ["Baujahr 1877", "Baujahr 1914", "Baujahr 2025"],
  ["Mit Loggia", "Mit Garten", "Mit Terrasse"],
  ["Zwei Zimmer", "Fünf Zimmer", "Sieben Zimmer"],
  ["Zinshaus in Meidling", "Dachgeschoss in Penzing", "Doppelhaus in Ottakring"],
];
/* Drehen um die senkrechte Achse, leicht von oben gesehen, mit Fluchtpunkt */
const V_NEIGUNG = [Math.cos(0.16), Math.sin(0.16)];
const vSicht = (p, co, si) => { const x = p[0] * co + p[2] * si, z1 = -p[0] * si + p[2] * co, y = p[1] * V_NEIGUNG[0] - z1 * V_NEIGUNG[1], z = p[1] * V_NEIGUNG[1] + z1 * V_NEIGUNG[0], k = 3.2 / (3.2 - z); return [x * k, y * k, z]; };
function vBaum({ saat, aeste, tiefe, laenge = 0.34, stueck = 6 }) {
  const zuf = () => { saat |= 0; saat = (saat + 0x6D2B79F5) | 0; let t = Math.imul(saat ^ (saat >>> 15), 1 | saat); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const norm = (v) => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
  /* Richtung d um den Winkel w kippen, in eine zufaellige Seite */
  const kipp = (d, w) => { const r = [zuf() - 0.5, zuf() - 0.5, zuf() - 0.5], s = r[0] * d[0] + r[1] * d[1] + r[2] * d[2], q = norm([r[0] - s * d[0], r[1] - s * d[1], r[2] - s * d[2]]), c = Math.cos(w), n = Math.sin(w); return norm([d[0] * c + q[0] * n, d[1] * c + q[1] * n, d[2] * c + q[2] * n]); };
  const kanten = [], spitzen = [];
  const ast = (a, d, l, w0, stufe, haupt) => {
    const ziel = kipp(d, 0.18 + zuf() * 0.5), p = [a]; let q = a, r = d;
    for (let i = 1; i <= stueck; i++) { const f = i / stueck; r = norm([d[0] + (ziel[0] - d[0]) * f, d[1] + (ziel[1] - d[1]) * f, d[2] + (ziel[2] - d[2]) * f]); q = [q[0] + r[0] * l / stueck, q[1] + r[1] * l / stueck, q[2] + r[2] * l / stueck]; p.push(q); }
    kanten.push({ p, w0, l, haupt, ende: stufe >= tiefe });
    if (stufe >= tiefe) { spitzen.push({ p: q, w: w0 + l, haupt, r: Math.hypot(q[0], q[1]) }); return; }
    const n = zuf() < 0.14 ? 1 : 2;
    for (let i = 0; i < n; i++) { const kurz = zuf() < 0.16; ast(q, kipp(r, (0.3 + zuf() * 0.55) * (n > 1 ? 1 : 0.6)), l * (kurz ? 0.28 + zuf() * 0.2 : 0.7 + zuf() * 0.4), w0 + l, kurz ? tiefe : stufe + 1, haupt); }
  };
  for (let i = 0; i < aeste; i++) { /* gleichmaessig auf einer Kugel verteilt, leicht verschoben */
    const y = 1 - (2 * (i + 0.5)) / aeste, r = Math.sqrt(1 - y * y), w = i * 2.39996 + 0.6; ast([0, 0, 0], kipp(norm([Math.cos(w) * r, y, Math.sin(w) * r]), zuf() * 0.3), laenge * (0.8 + zuf() * 0.5), 0, 1, i);
  }
  /* groesste Ausdehnung ueber eine ganze Drehung: so passt der Baum in jeder Lage in sein Feld */
  let mx = 0, my = 0, oben = 0, unten = 0; for (let g = 0; g < 24; g++) { const co = Math.cos(g * Math.PI / 12), si = Math.sin(g * Math.PI / 12); spitzen.forEach(({ p }) => { const [a, b] = vSicht(p, co, si); mx = Math.max(mx, Math.abs(a)); oben = Math.min(oben, b); unten = Math.max(unten, b); }); } my = (unten - oben) / 2;
  return { kanten, spitzen, weit: Math.max(...spitzen.map((s) => s.w)), aeste, mx, my, schwer: (unten + oben) / 2 };
}
/* Zeichnet einen Baum. farbe: "r,g,b" der Linien, hell: Deckkraft hinten und vorne, schilder: Texte je Hauptast,
   fest: dauerhafte Schilder mit Wunschstelle (dichte Fassung, pendelt statt zu kreisen), wuchs: waechst beim ersten Erscheinen aus der Mitte */
function VNetzBild({ baum, texte, an, farbe = "11,10,9", hell = [0.09, 0.27], linie = 1.4, punkt = 1, impuls = "11,10,9", takt = 1, gross = 1, tempo = 0.06, gleichzeitig = 1, wellenMax = 4, fest, schild, beschreibung }) {
  const mob = vMob();
  const feld = React.useRef(null), lw = React.useRef(null), els = React.useRef([]), merk = React.useRef({ zeit: 0, wuchs: V_RUHIG ? 1 : 0 });
  /* Jeder Text bekommt eine Spitze seines Hauptastes, die weit aussen liegt */
  const ziele = React.useMemo(() => {
    if (fest) { const co = Math.cos(0.35), si = Math.sin(0.35); return fest.map(([t, x, y]) => { let q = null, nah = 9; baum.spitzen.forEach((s) => { const [a, b] = vSicht(s.p, co, si), d = Math.hypot(a / baum.mx * gross / 2 + 0.5 - x, (b - baum.schwer) / baum.my * gross / 2 + 0.5 - y); if (d < nah) { nah = d; q = s; } }); return { t, q }; }); }
    const z = []; texte.forEach((gr, j) => { const s = baum.spitzen.filter((q) => q.haupt % texte.length === j).sort((a, b) => b.r - a.r); gr.forEach((t, n) => { const q = s[Math.floor(n * Math.max(1, s.length * 0.7) / gr.length)]; if (q && !z.some((o) => o.q === q)) z.push({ t, q }); }); }); return z;
  }, [baum]);
  React.useEffect(() => {
    const c = lw.current, box = feld.current; if (!c || !box || !an) return;
    const x = c.getContext("2d"), M = merk.current; let b = 0, h = 0, raf = 0, alt = performance.now(), maus = 0, mausSoll = 0;
    const wellen = [], naechste = Array.from({ length: baum.aeste }, (_, i) => ((i * 0.618) % 1) * 4 / takt), zeigt = new Map(), S = 0.42;
    const miss = () => { const d = Math.min(2, devicePixelRatio || 1); b = box.clientWidth; h = box.clientHeight; c.width = Math.round(b * d); c.height = Math.round(h * d); x.setTransform(d, 0, 0, d, 0, 0); if (V_RUHIG) bild(performance.now()); };
    const bewegt = (e) => { mausSoll = (e.clientX / innerWidth - 0.5) * 0.35; };
    if (fest) ziele.forEach((z, k) => zeigt.set(k, Infinity));
    /* ruhige Bewegung: drei Schilder, die weit genug auseinander liegen */
    else if (V_RUHIG) { const da = []; ziele.forEach((z, k) => { const [a, b] = vSicht(z.q.p, Math.cos(0.35), Math.sin(0.35)), r = Math.hypot(a, b); if (da.length < 3 && r > 0.45 && !da.some((o) => Math.abs(o[1] - b) < 0.3)) { da.push([a, b]); zeigt.set(k, Infinity); } }); }
    const bild = (t) => {
      const dt = Math.min(50, t - alt) / 1000; alt = t; M.zeit += dt; if (M.wuchs < 1) M.wuchs = Math.min(1, M.wuchs + dt / 2.8);
      maus += (mausSoll - maus) * Math.min(1, dt * 2.5);
      const wi = 0.35 + (V_RUHIG ? 0 : fest ? Math.sin(M.zeit * tempo * 2.4) * 0.3 : M.zeit * tempo) + maus, co = Math.cos(wi), si = Math.sin(wi), m = Math.min(b * 0.5 / baum.mx, h * 0.5 / baum.my) * gross, mx = b / 2, my = h / 2 - baum.schwer * m;
      const auf = (p) => { const v = vSicht(p, co, si); return [mx + v[0] * m, my + v[1] * m, v[2]]; };
      const bis = (1 - Math.pow(1 - M.wuchs, 2.2)) * baum.weit * 1.001, N = 7, bahn = Array.from({ length: N }, () => new Path2D()), punkte = Array.from({ length: N }, () => new Path2D());
      const stufe = (z) => Math.max(0, Math.min(N - 1, Math.round((z / 0.95 * 0.5 + 0.5) * (N - 1)))), deck = (n) => hell[0] + (hell[1] - hell[0]) * n / (N - 1);
      x.clearRect(0, 0, b, h); x.lineCap = "round"; x.lineJoin = "round";
      baum.kanten.forEach((k) => {
        if (k.w0 >= bis) { k.s = null; return; } const n = k.p.length - 1; k.s = k.p.map(auf);
        for (let i = 1; i <= n; i++) {
          const w1 = k.w0 + k.l * (i - 1) / n; if (w1 >= bis) break; const f = Math.min(1, (bis - w1) / (k.l / n)), a = k.s[i - 1], e = k.s[i], q = stufe((a[2] + e[2]) / 2);
          bahn[q].moveTo(a[0], a[1]); bahn[q].lineTo(a[0] + (e[0] - a[0]) * f, a[1] + (e[1] - a[1]) * f);
          if (f === 1 && punkt) { const g = i === n ? 1.75 : i % 2 ? 0 : 0.95; if (g) { punkte[q].moveTo(e[0] + g * punkt, e[1]); punkte[q].arc(e[0], e[1], g * punkt, 0, 7); } }
        }
      });
      for (let n = 0; n < N; n++) { x.strokeStyle = `rgba(${farbe},${deck(n)})`; x.lineWidth = linie * (0.8 + 0.4 * n / (N - 1)); x.stroke(bahn[n]); x.fillStyle = `rgba(${farbe},${Math.min(1, deck(n) * 1.7)})`; x.fill(punkte[n]); }
      /* Wellen: Von der Mitte laeuft ein Impuls in einen Hauptast und teilt sich an jeder Gabel */
      if (!V_RUHIG && M.wuchs > 0.6) {
        for (let i = 0; i < naechste.length; i++) { naechste[i] -= dt; if (naechste[i] <= 0 && wellen.length < wellenMax) { wellen.push({ haupt: i, s: 0 }); naechste[i] = (5 + ((i * 0.37 + M.zeit) % 1) * 4) / takt; } }
        const schweif = 0.42;
        for (let j = wellen.length - 1; j >= 0; j--) {
          const w = wellen[j], vor = w.s; w.s += dt * S;
          baum.kanten.forEach((k) => {
            if (k.haupt !== w.haupt || !k.s || k.w0 > w.s || k.w0 + k.l < w.s - schweif) return; const n = k.p.length - 1;
            for (let i = 0; i < n * 2; i++) { const l = k.l / (n * 2), v = Math.max(k.w0 + l * i, w.s - schweif), u = Math.min(k.w0 + l * (i + 1), w.s); if (u <= v) continue; const p = (g) => { const o = (g - k.w0) / k.l * n, q = Math.min(n - 1, Math.floor(o)), f = o - q; return [k.s[q][0] + (k.s[q + 1][0] - k.s[q][0]) * f, k.s[q][1] + (k.s[q + 1][1] - k.s[q][1]) * f]; }, a = p(v), e = p(u), kraft = Math.pow(Math.max(0, 1 - (w.s - u) / schweif), 2.4); x.strokeStyle = `rgba(${impuls},${(0.04 + 0.92 * kraft).toFixed(3)})`; x.lineWidth = linie * (1 + 0.75 * kraft); x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(e[0], e[1]); x.stroke(); }
          });
          if (!fest && zeigt.size < gleichzeitig) ziele.forEach((z, k) => { if (zeigt.size >= gleichzeitig || z.q.haupt !== w.haupt || z.q.w <= vor || z.q.w > w.s || M.letzt === k) return; const p = auf(z.q.p); if (p[0] < b * 0.12 || p[0] > b * 0.88 || p[1] < h * 0.04 || p[1] > h * 0.96 || Math.hypot(p[0] - mx, p[1] - my) < h * 0.2 || [...zeigt.keys()].some((q) => { const o = auf(ziele[q].q.p); return Math.abs(o[1] - p[1]) < 60 && Math.abs(o[0] - p[0]) < 280; })) return; zeigt.set(k, M.zeit + 2.9); M.letzt = k; });
          if (w.s > baum.weit + schweif) wellen.splice(j, 1);
        }
      }
      zeigt.forEach((e, k) => { if (M.zeit > e) zeigt.delete(k); });
      ziele.forEach((z, k) => { const el = els.current[k]; if (!el) return; const p = auf(z.q.p), da = zeigt.has(k) && M.wuchs > 0.85, br = el.offsetWidth / 2 + 10; el.style.transform = `translate(${Math.min(b - br, Math.max(br, p[0]))}px, ${Math.min(h - 26, Math.max(26, p[1]))}px) translate(-50%, -50%)`; el.style.opacity = da ? 1 : 0; });
      if (!V_RUHIG) raf = requestAnimationFrame(bild);
    };
    miss(); const ro = new ResizeObserver(miss); ro.observe(box); addEventListener("pointermove", bewegt, { passive: true });
    if (!V_RUHIG) raf = requestAnimationFrame(bild);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); removeEventListener("pointermove", bewegt); };
  }, [an, mob, baum]);
  const form = { position: "absolute", left: 0, top: 0, display: "inline-flex", alignItems: "center", gap: 9, height: mob ? 26 : 30, padding: mob ? "0 12px 0 10px" : "0 16px 0 13px", borderRadius: 999, background: "var(--paper-3)", color: "var(--ink)", fontSize: mob ? 9.5 : 11, whiteSpace: "nowrap", opacity: 0, transition: "opacity 420ms ease", ...schild };
  return (
    <div ref={feld} style={{ position: "absolute", inset: 0 }}>
      <canvas ref={lw} role="img" aria-label={beschreibung} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}></canvas>
      {ziele.map((z, k) => <span key={z.t} ref={(el) => (els.current[k] = el)} aria-hidden="true" className="u-label" style={form}><span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--signal)" }}></span>{z.t}</span>)}
    </div>
  );
}
/* Zarte Fassung als eigener Abschnitt: steht direkt vor den Zahlen ("Das UNIO-Versprechen") */
function VorteileNetz({ id = "daten" }) {
  const mob = vMob();
  const [feld, sicht] = useSicht(0.15);
  const baum = React.useMemo(() => vBaum({ saat: 9, aeste: 7, tiefe: 3, laenge: 0.4 }), []);
  return (
    <section id={id} data-screen-label="Daten" style={{ position: "relative", background: "var(--paper)", padding: mob ? "70px 0 100px" : "100px 0 150px", overflow: "hidden" }}>
      <div ref={feld} style={{ position: "relative", height: mob ? "min(112vw, 62svh)" : "clamp(460px, 70svh, 880px)", maxWidth: 1690, margin: "0 auto" }}>
        <VNetzBild baum={baum} texte={V_DATEN} an={sicht} linie={mob ? 1.1 : 1.5} punkt={mob ? 0.75 : 1} gross={mob ? 0.94 : 1} beschreibung="Ein Netz aus feinen Linien. An den Enden stehen Daten zu Objekten: Lage, Fläche, Baujahr, Ausstattung und Nachfrage" />
      </div>
      <div style={{ padding: "0 6vw", marginTop: mob ? 24 : 30, textAlign: "center" }}>
        <h2 style={{ margin: 0, font: `500 ${mob ? "clamp(34px, 9.4vw, 44px)" : "clamp(38px, 4.4vw, 80px)"}/1.03 ` + VG, letterSpacing: "-0.035em", color: "var(--ink)", textWrap: "balance" }}>Echte Deals durch echte Daten</h2>
        <p className="u-label" style={{ margin: mob ? "18px 0 0" : "26px 0 0", fontSize: mob ? 10 : 11.5, color: "var(--ink)" }}>Lage, Fläche, Zustand, Nachfrage</p>
        <p style={{ margin: "14px auto 0", maxWidth: 560, font: `400 ${mob ? 16 : 18}px/1.55 ` + VG, color: "var(--text-muted)", textWrap: "balance" }}>Jedes Objekt, jede Anfrage und jede Besichtigung schärft das Bild vom Markt. So wird aus Bauchgefühl ein realistischer Preis.</p>
        <div style={{ marginTop: 28, display: "flex", justifyContent: "center" }}><VBtn variant="signal" size="lg" knob onClick={() => window.open(window.UNIO_BEWERTUNG_URL, "_blank", "noopener")}>Immobilie bewerten</VBtn></div>
      </div>
    </section>
  );
}
/* Dichte Fassung als Bild in der Liste (Vorbild: "Organize Your Thoughts"). Nicht auf Schwarz, sondern auf Orange oder Beige */
function VNetzDicht({ an, klein, fest = klein ? [["Zielgruppe", 0.72, 0.2], ["Preisband", 0.24, 0.42], ["Grundriss", 0.6, 0.8]] : [["Zielgruppe", 0.76, 0.18], ["Preisband", 0.2, 0.4], ["Grundriss", 0.56, 0.84]], orange = true }) {
  const baum = React.useMemo(() => vBaum({ saat: 19, aeste: klein ? 24 : 42, tiefe: 4, laenge: 0.36 }), [klein]);
  return (
    <div style={{ position: "absolute", inset: 0, background: orange ? "var(--signal)" : "var(--paper-3)" }}>
      <VNetzBild baum={baum} texte={[]} fest={fest} an={an} farbe={orange ? "255,255,255" : "11,10,9"} hell={orange ? [0.16, 0.92] : [0.08, 0.5]} linie={klein ? 0.8 : 1.05} punkt={klein ? 0.5 : 0.7} impuls={orange ? "255,255,255" : "11,10,9"} takt={0.5} gross={klein ? 2.1 : 1.62} wellenMax={9} tempo={0.05} beschreibung="Ein dichtes Netz aus Daten zum Markt"
        schild={{ background: "var(--ink)", color: "var(--text-inverse)" }} />
    </div>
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
const V_WAHL = { a: VorteileListe, b: VorteileReihe, d: VorteileFragen };
/* Leiste unten, nur in der Vorschau: sichtbar, solange einer der Abschnitte (ids) im Bild ist */
function VLeiste({ ids, punkte, aktiv, waehle, unten = 12 }) {
  const mob = vMob();
  const [da, setDa] = React.useState(false);
  React.useEffect(() => {
    const on = () => setDa(ids.some((id) => { const s = document.getElementById(id); if (!s) return false; const r = s.getBoundingClientRect(); return r.top < innerHeight * 0.7 && r.bottom > innerHeight * 0.3; }));
    on(); addEventListener("scroll", on, { passive: true }); addEventListener("resize", on); return () => { removeEventListener("scroll", on); removeEventListener("resize", on); };
  }, [aktiv]);
  return (
    <div role="radiogroup" aria-label="Entwurf wählen" style={{ position: "fixed", left: "50%", bottom: mob ? unten : 12, transform: "translateX(-50%)", opacity: da ? 1 : 0, pointerEvents: da ? "auto" : "none", transition: "opacity 300ms ease", zIndex: 90, display: "flex", gap: 2, padding: 4, borderRadius: 14, background: "var(--surface-raised)", boxShadow: "0 0 0 1px var(--hairline-dark), 0 12px 34px rgba(11,10,9,0.22)" }}>
      {punkte.map(([k, w]) => <button key={k} type="button" role="radio" aria-checked={aktiv === k} onClick={() => waehle(k)} style={{ height: 36, padding: mob ? "0 9px" : "0 14px", border: 0, borderRadius: 10, cursor: "pointer", font: `500 ${mob ? 12.5 : 13}px ` + VG, whiteSpace: "nowrap", background: aktiv === k ? "var(--ink)" : "transparent", color: aktiv === k ? "var(--paper)" : "var(--ink)" }}>{w}</button>)}
    </div>
  );
}
const vSpring = (id, dazu = 0) => { const s = document.getElementById(id); if (s) scrollTo({ top: s.getBoundingClientRect().top + scrollY + dazu }); };
/* Der Link mit # springt erst, wenn die Bilder darueber ihren Platz haben */
function vSprungNachLaden(ids) { React.useEffect(() => { const id = location.hash.slice(1); if (!ids.includes(id)) return; if ("scrollRestoration" in history) history.scrollRestoration = "manual"; const t = setTimeout(() => vSpring(id === "produkte" ? "v-wahl" : id), 500); return () => clearTimeout(t); }, []); }
/* Startseite. Das Netz steht vor den Zahlen (homepage.jsx), hier folgen Liste, Reihe oder Fragen */
function VorteileWahl({ heute }) {
  const mob = vMob();
  const [w, setW] = React.useState(vLies);
  vSprungNachLaden(["produkte", "daten"]);
  const wechsel = (k) => {
    const mitNetz = (q) => q === "c" || q === "s", u = new URLSearchParams(location.search); u.set("vorteile", k);
    const neu = location.pathname + "?" + u.toString() + (mitNetz(k) ? "#daten" : "#produkte");
    /* Netz und "Alle drei" veraendern auch andere Abschnitte, dafuer laedt die Seite neu */
    if (mitNetz(k) || mitNetz(w)) { if (k !== w) location.assign(neu); return; }
    history.replaceState(null, "", neu); setW(k); requestAnimationFrame(() => requestAnimationFrame(() => vSpring("v-wahl", k === "a" && !mob ? 30 : 0)));
  };
  const Eins = V_WAHL[w];
  return (
    <React.Fragment>
      <style dangerouslySetInnerHTML={{ __html: V_STIL + "#v-wahl{--wahl:58px}" }} />
      <div id="v-wahl">{w === "s" ? <React.Fragment><VorteileListe /><VorteileReihe id="vorteile" /></React.Fragment> : Eins ? <Eins /> : heute}</div>
      <VLeiste ids={["v-wahl", "daten"]} aktiv={w || "x"} waehle={wechsel} punkte={[["a", "Liste"], ["b", "Reihe"], ["c", "Netz"], ["d", "Fragen"], ["s", mob ? "Alle" : "Alle drei"], ["x", "Heute"]]} />
    </React.Fragment>
  );
}
/* Unterseiten: ?reihe=1 zeigt die Reihe, ?reihe=0 den heutigen Stand mit Umschalter, ohne Angabe bleibt alles wie es ist */
const V_REIHE_AN = (/[?&]reihe=([01])/.exec(location.search) || [])[1];
function ReiheProbe({ art, heute }) {
  vSprungNachLaden(["reihe"]);
  if (V_REIHE_AN === undefined) return heute || null;
  return (
    <React.Fragment>
      <style dangerouslySetInnerHTML={{ __html: V_STIL }} />
      {V_REIHE_AN === "1" ? <VorteileReihe id="reihe" art={art} /> : <div id="reihe">{heute}</div>}
      <VLeiste ids={["reihe"]} unten={art === "bautraeger" ? 90 : 12} aktiv={V_REIHE_AN} waehle={(k) => { if (k !== V_REIHE_AN) { const u = new URLSearchParams(location.search); u.set("reihe", k); location.assign(location.pathname + "?" + u.toString() + "#reihe"); } }} punkte={[["1", "Reihe"], ["0", "Heute"]]} />
    </React.Fragment>
  );
}
/* CIRCLE-Seite, "Fuenf Hebel": Die Liste ist in Variante 2 bis 4 eingebaut (Vorgabe Daniel, 29.12.2026).
   ?hebel=0 zeigt die fruehere Fassung, mit ?hebel=0 oder 1 erscheint der Umschalter zum Vergleichen */
const V_HEBEL_AN = (/[?&]hebel=([01])/.exec(location.search) || [])[1];
function HebelListe({ heute, kapitel }) {
  const mob = vMob();
  vSprungNachLaden(["hebel"]);
  return (
    <React.Fragment>
      <style dangerouslySetInnerHTML={{ __html: V_STIL }} />
      {V_HEBEL_AN === "0" ? <div id="hebel">{heute}</div> : <VorteileListe id="hebel" name="Vorteile" spur="chapter_view_02" gruppen={V_HEBEL} zeilen={["Fünf Hebel, die dich", "skalieren lassen."]} unter="Für bessere Beziehungen, mehr Freiheit und nachhaltiges Wachstum." davor={kapitel}
        rahmen={{ position: "relative", zIndex: 2, padding: mob ? "96px 6vw 100px" : "130px 6vw 140px", borderRadius: "28px 28px 0 0", marginTop: "-4vh", boxShadow: "0 -30px 60px -30px rgba(11,10,9,0.4)" }} />}
      {V_HEBEL_AN !== undefined && <VLeiste ids={["hebel"]} aktiv={V_HEBEL_AN} waehle={(k) => { if (k !== V_HEBEL_AN) { const u = new URLSearchParams(location.search); u.set("hebel", k); location.assign(location.pathname + "?" + u.toString() + "#hebel"); } }} punkte={[["1", "Liste"], ["0", "Bisher"]]} />}
    </React.Fragment>
  );
}
Object.assign(window, { HebelListe, VorteileWahl, VorteileListe, VorteileReihe, VorteileNetz, VorteileFragen, ReiheProbe, REIHE_AN: V_REIHE_AN === "1" });
