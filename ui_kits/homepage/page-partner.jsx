/* Uebersicht aller Menschen bei UNIO auf einer Seite (nur Variante 2), Makler zuerst.
   Ein Raster grosser Portraets im Format 4:5, Name im Bild. Karte fuehrt zur Partnerseite. */
const { SiteNav: NavP, SiteFooter: FootP, MAKLER_DB: DBP, CirclePortraet: PortraetP, useMobile: useMobP } = window;

function PartnerSeite() {
  const mob = useMobP();
  const liste = Object.keys(DBP).map((slug) => ({ slug, ...DBP[slug] })).filter((m) => m.ed);
  /* Unter 1100 Pixel drei Spalten, damit kein Name abgeschnitten wird */
  const [weite, setWeite] = React.useState(() => window.innerWidth);
  React.useEffect(() => { const on = () => setWeite(window.innerWidth); addEventListener("resize", on); return () => removeEventListener("resize", on); }, []);
  const sp = mob ? 2 : weite < 1100 ? 3 : 4;
  const rest = sp - (liste.length % sp) || sp;
  const breit = !mob && rest >= 3; /* Einladung als Band ueber die Reihe, sonst als Karte im Raster */
  const BtnP = window.UNIODesignSystem_b6216a.Button;
  return (
    <div style={{ fontFamily: "var(--font-display)", background: "var(--paper)" }}>
      <NavP active="makler.html" />
      <main id="main" className="u-grain" style={{ position: "relative", padding: mob ? "150px 6vw 96px" : "220px 6vw 150px" }}>
        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{ display: "grid", gridTemplateColumns: mob ? "1fr" : `${window.spalten(7)} minmax(0, 1fr)`, gap: mob ? 16 : 24, alignItems: mob ? "start" : "end", marginBottom: mob ? 40 : 72 }}>
            <h1 style={{ margin: 0, font: `500 ${mob ? "clamp(38px, 11vw, 52px)" : "clamp(48px, 5.4vw, 92px)"}/1 var(--font-display)`, letterSpacing: "-0.03em", color: "var(--ink)" }}>
              Die Menschen<br />bei UNIO<span style={{ color: "var(--signal)" }}>.</span>
            </h1>
            <div style={{ maxWidth: 440 }}>
              <p style={{ margin: 0, font: `400 ${mob ? 15.5 : 17}px/1.7 var(--font-display)`, color: "var(--text-muted)" }}>
                Makler, Vertrieb, Marketing und Technologie: alle, die UNIO heute ausmachen. Bei den Maklern führt ein Klick zur eigenen Seite mit allen Objekten.
              </p>
              <span className="u-label" style={{ display: "block", marginTop: 18, fontSize: 10, color: "var(--text-muted)" }}>{liste.length} Menschen, Wien und Umgebung</span>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: `repeat(${sp}, minmax(0, 1fr))`, gap: mob ? 10 : 24 }}>
            {liste.map((m) => <PortraetP key={m.slug} m={m} breite="100%" />)}
            {/* Die letzte Reihe wird immer voll: der freie Platz ist die Einladung.
                Als Band: Aussage links, Knopf rechts, beides auf einer Linie. Als Karte: Pluszeichen oben, Aussage unten. */}
            {breit ? (
              <div style={{ gridColumn: "span " + rest, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 32, minHeight: 200, padding: "40px clamp(28px, 3.4vw, 56px)", boxSizing: "border-box", borderRadius: "var(--r-card)", background: "var(--signal)", color: "#1A1305" }}>
                <div style={{ minWidth: 0 }}>
                  <span className="u-label" style={{ display: "block", fontSize: 10, color: "rgba(26,19,5,0.72)" }}>Für Makler</span>
                  <p style={{ margin: "12px 0 0", font: "500 clamp(34px, 3.6vw, 60px)/1.02 var(--font-display)", letterSpacing: "-0.03em", whiteSpace: "nowrap" }}>Dein Platz im CIRCLE.</p>
                  <p style={{ margin: "12px 0 0", maxWidth: 520, font: "400 17px/1.55 var(--font-display)", color: "rgba(26,19,5,0.8)" }}>Die Community für Makler, die ihren Beruf lieben.</p>
                </div>
                <div style={{ flex: "none" }}><BtnP size="lg" variant="solid" knob reveal={false} data-track="partner_einladung" onClick={() => location.assign("makler.html#bewerben")}>Jetzt bewerben</BtnP></div>
              </div>
            ) : (
              <a href="makler.html#bewerben" data-track="partner_einladung" style={{ gridColumn: "span " + rest, minHeight: mob ? 200 : 0, borderRadius: "var(--r-card)", background: "var(--signal)", color: "#1A1305", textDecoration: "none", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: mob ? "20px 18px" : "28px 28px 26px" }}>
                <span aria-hidden="true" style={{ font: "300 44px/1 var(--font-display)" }}>+</span>
                <span>
                  <span style={{ display: "block", font: `500 ${mob ? "22px" : "clamp(26px, 2.6vw, 40px)"}/1.08 var(--font-display)`, letterSpacing: "-0.025em" }}>Dein Platz im CIRCLE.</span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 8, marginTop: 14, font: "500 15px var(--font-display)", borderBottom: "1px solid currentColor", paddingBottom: 3 }}>Jetzt bewerben <span aria-hidden="true" style={{ font: "13px var(--font-display)" }}>→</span></span>
                </span>
              </a>
            )}
          </div>
        </div>
      </main>
      <FootP />
    </div>
  );
}
ReactDOM.createRoot(document.getElementById("root")).render(<PartnerSeite />);
