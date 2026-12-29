# UNIO Website und Plattform: Änderungen zur Umsetzung

Für: Marcin
Von: Daniel (Ad Boutique)
Stand: 04.12.2026

Diese Datei fasst alle Änderungen zusammen, die gegenüber der heutigen Seite (www.unio.at und app.unio.at) neu sind, mit dem aktuellen Stand. Was in der Abstimmung verworfen oder zurückgenommen wurde, steht hier nicht mehr. Die ausführliche Geschichte mit Begründungen, Vorbildern und Messungen steht im laufenden Dokument [UEBERGABE_MARCIN.md](UEBERGABE_MARCIN.md). Die Kennungen in Klammern (zum Beispiel MP-36) verweisen auf die Abschnitte dort.

## So liest du diese Datei

- **Referenz ist die Vorschau, Variante 3:** `https://unio-verse.vercel.app/3` und alle Seiten mit einer 3 am Ende (`/makler3`, `/immobilien3`, `/projekt3`, `/partner3`, `/bautraeger3`, `/story3`, `/kontakt3`). Nur dort läuft der neue Startscreen mit der Dachterrasse. Die Varianten 2 und 4 unterscheiden sich nur in den Filmen (2 ruhiger, 4 mit den warmen Farben von 3).
- Die Seiten ohne Zahl auf `unio-verse.vercel.app` entsprechen dem heutigen Stand und bleiben zum Vergleich unverändert.
- Der Code der Vorschau (React mit JSX, statisch gebaut) ist eine Referenz für Aussehen und Verhalten. Die Plattform muss ihn nicht übernehmen, nur das Ergebnis. Quellen: `ui_kits/homepage/`, Bau-Schritt `build/build.mjs`, Repo `unio-gmbh/unio`.
- Daniel übergibt diese Liste zur Umsetzung. Ausgenommen ist, was in Abschnitt 12 steht: Das bitte **noch nicht** umsetzen.
- Fragen an dich stehen in Abschnitt 13. Bitte jede Änderung zuerst auf einer Testumgebung zeigen, bevor sie auf www.unio.at geht.

## Überblick

| Nr. | Bereich | Was neu ist | Vorschau |
|---|---|---|---|
| 1 | Überall | Raster, große Bildschirme, Schriften, Texte, Farben, Bedienung, Cookie-Hinweis | alle Seiten |
| 2 | Daten | Makler je Objekt, Projektname, Merkmale der Einheiten, Zahlen für Filter | Schnittstelle |
| 3 | Startseite | Neuer Startscreen mit Film, Makler im Objektbild, CIRCLE-Gesichter, Bildband zur Suche | `/3` |
| 4 | Immobilien-Suche | Komplett neu: Wahl "Suche" (Liste, Karte) oder "Explore" (Galerie, Feed), eine Filterleiste | `/immobilien3` |
| 5 | Projektseite | Neu geordnet: Galerie zuerst, Einheiten als Preisliste, Kontaktkarte | `/immobilien3?projekt=ruban` |
| 6 | Objektseite | Makler-Zeile unter dem Titel, Kontaktkarte ohne Schwarz | `/projekt3` |
| 7 | CIRCLE-Seite | Startscreen mit Makler-Film, CIRCLE-Gesichter, Abschnitt International | `/makler3` |
| 8 | Partner-Übersicht | Neue Seite mit allen Menschen bei UNIO | `/partner3` |
| 9 | Bauträger und Story | Startscreens mit Film, kleine Korrekturen | `/bautraeger3`, `/story3` |
| 10 | Dateien | Porträts, Filme, Symbol-Schrift zum Übernehmen | `assets/` |
| 11 | Live-Fehler | Nebenbei gefundene Fehler auf der heutigen Seite | www.unio.at |
| 12 | Noch offen | Nicht umsetzen, bis entschieden | |
| 13 | Fragen an dich | Was wir von der Plattform wissen müssen | |

---

## 1. Grundlagen (gelten auf allen Seiten)

### 1.1 Raster und Seitenrand (MP-17)

- Ein Seitenrand für alle Abschnitte: **6 Prozent der Fensterbreite**. Heute sind es gemischt 5, 6, 7 und 8 Prozent, dadurch springen die linken Kanten von Abschnitt zu Abschnitt.
- **12 Spalten, Abstand 24 Pixel.** Zweispaltige Aufteilungen liegen auf ganzen Spalten (zum Beispiel Überschrift über 7 Spalten, Text ab Spalte 8).
- Prüfwerkzeug in der Vorschau: `?raster=1` an jede Adresse hängen oder Taste G drücken.

### 1.2 Große Bildschirme (MP-39)

- Ab **1920 Pixel** Fensterbreite bleibt die Komposition genau so wie bei 1920 Pixel und steht mittig. Der Inhalt wird höchstens **1690 Pixel** breit, nur der Rand wächst. Unter 1920 Pixel ändert sich nichts.
- Flächen und Bilder, die bis zum Rand reichen (Startscreens, Bildband, Hintergründe), wachsen weiter mit, ihr Text bleibt auf dem Raster.
- Die Navigation wird ab 1920 Pixel nicht breiter (1840 Pixel) und bleibt mittig.
- Umsetzung in der Vorschau über drei Größen: `--vw` (1 Prozent der Fensterbreite, höchstens 19,2 Pixel), `--luft` (halbe Mehrbreite über 1920), `--rand` (6 mal `--vw` plus `--luft`).
- Für die Plattform: eine größte Inhaltsbreite festlegen und den Seitenrand als eine Größe führen, die darüber mitwächst.

### 1.3 Schriften (MP-29)

- Nur **Power Grotesk** und **Outfit**.
- Zeichen, die beiden fehlen (Häkchen, Kreuz, Pfeile, Herz, Dreiecke, Minuszeichen), kommen aus der eigenen Schrift **"UNIO Symbole"** (`assets/fonts/symbole/unio-symbole.woff2`, 47 KB, Lizenz in `LIZENZ.txt`). Sie steht im Schrift-Stapel direkt hinter der Marken-Schrift und wird per `unicode-range` nur geladen, wenn ein solches Zeichen vorkommt:
  ```css
  @font-face { font-family: "UNIO Symbole"; src: url("/assets/fonts/symbole/unio-symbole.woff2") format("woff2"); unicode-range: U+2190-21FF, U+2212, U+2215, U+2219, U+221E, U+2248, U+2260, U+2264-2265, U+2300-23FF, U+25A0-25FF, U+2600-27BF; }
  :root { --font-display: "Power Grotesk", "UNIO Symbole", "Helvetica Neue", sans-serif; --font-mono: "Outfit", "UNIO Symbole", system-ui, sans-serif; }
  :where(button, input, select, textarea) { font-family: inherit; }
  ```
  Die genaue Liste der Bereiche steht in `SYMBOL_STIL` in `build/build.mjs`.
- Knöpfe, Felder und die Kartensteuerung erben die Seitenschrift (sonst zeichnet jedes Gerät sie in seiner Systemschrift).

### 1.4 Texte

- **Keine Trennpunkte** (Mittelpunkt als Trenner). Stattdessen Komma oder eigene Zeile: "Verfügbar, 131 m², 4 Zi." (MP-28). Gilt auch für Etiketten, Fußzeile und Seitentitel. Seitentitel nutzen einen senkrechten Strich.
- **Keine Gedankenstriche** (Halbgeviert und Geviert). Zahlenspannen mit "bis".
- **Firmierung:** Die Marke heißt **UNIO**, immer in Großbuchstaben. Das Unternehmen heißt laut Impressum **UNIO-VERSE GmbH, Kärntner Straße 12/6-9, 1010 Wien, FN 678047 d**. In Rechtstexten und im Cookie-Hinweis genau so. Die Fußzeile der Objektseite schreibt heute "© 2026 Unio".
- **Founder** tragen überall, wo sie bei Maklern oder an einem Objekt erscheinen, nur die Bezeichnung "Founder", ohne Disziplin oder Ort. Founder sind Wenzel Wächter, Nikita Neznamov, Johannes Lindner, Florian Hörmann, Fabian Fuhrmann, Jacob Kapsch, Daniel Hayden und Marcin Fituch.
- **Anrede:** Die Website schreibt Du. Die Plattform schreibt heute zum Teil Sie (Cookie-Hinweis, Formulare). Bitte einheitlich auf Du, falls nichts dagegen spricht (siehe Abschnitt 13).
- **Preise** ohne Cent ("€ 1.200.000", nicht "€ 1.200.000,00"). Bei Projekten "ab € 197.000". Der **Preis pro m²** wird nirgends gezeigt.

### 1.5 Farben und Flächen

- Karten und Kästen (Kontaktkarte, Störer, Teaser) bekommen **nie einen schwarzen Hintergrund**. Zur Wahl stehen das UNIO Beige `--paper-2` (#F0EDE6, dieselbe Fläche wie die hellen Abschnitte) und Orange `--signal`. Keine Farbtöne, die die Seite sonst nicht als Fläche nutzt.
- **Orange ist Handlungen vorbehalten** (ein Hauptknopf je Fläche). Ausnahme ist die orange Störer-Karte "Zuerst bei UNIO" in der Suche, auf Wunsch von Daniel.
- Schatten und Verläufe nicht aus reinem Schwarz, sondern im warmen Tintenton: `rgba(11, 10, 9, …)` statt `rgba(0, 0, 0, …)`.
- Bildflächen zeigen beim Laden eine warme Fläche in voller Höhe (`--paper-2`), damit nichts springt.

### 1.6 Bewegung und Bedienung (MP-30, MP-31)

- Bewegungsdauern bleiben wie in den Tokens (`tokens/materials.css`): 450, 800 und 1100 Millisekunden, Kurve `--ease-unio`. Eine Kürzung wurde getestet und wieder zurückgenommen.
- **Klickflächen mindestens 44 mal 44 Pixel**, ohne das Aussehen zu ändern (unsichtbare Fläche per Pseudo-Element): Links in Navigation und Fuß, Logo, Knöpfe, Makler-Kreise, Filterfelder, Kartenzoom.
- Fehlerhinweise (`role="alert"`) erscheinen mit einem kurzen Rütteln (360 Millisekunden), bei reduzierter Bewegung ohne.
- `prefers-reduced-motion`: Filme zeigen nur das Standbild, festgehaltene Abschnitte laufen normal mit.
- Absätze mit `text-wrap: pretty`, Überschriften mit `text-wrap: balance`. Etiketten in Outfit mit gleich breiten Ziffern (`font-variant-numeric: tabular-nums`).
- Seitliche Scroll-Reihen immer mit `overflow-y: hidden`, sonst lassen sie sich beim Wischen ein paar Pixel senkrecht schieben.
- Feststehende Startscreens (Bauträger, Story, CIRCLE) werden unsichtbar und ihr Film pausiert, sobald der nächste Abschnitt sie ganz verdeckt. Sonst zeichnet Safari den Film beim Scrollen gelegentlich kurz über den Inhalt.
- Namen brechen nie um und werden nicht abgeschnitten.

### 1.7 Bilder und Filme

- Ersetzte Dateien brauchen eine neue Adresse. Die Seite liefert `/assets` mit einem Jahr Zwischenspeicher aus (`max-age=31536000, immutable`), sonst sehen Besucher weiter die alte Datei. In der Vorschau hängt der Bau-Schritt eine Versionsangabe aus dem Inhalt an (`?v=2fa41a6c`).
- Filme: stumm, Schleife, `playsInline`, Standbild sofort (erstes Bild des Films, damit beim Start nichts springt). Der Film wird erst geladen, wenn er gebraucht wird, und läuft nur, solange er sichtbar ist.

### 1.8 Cookie-Hinweis (MP-35)

Inhalt und Kategorien wie heute auf der Plattform (Technisch notwendig, Präferenzen, Statistik, Externe Karten, Marketing inaktiv, Gültigkeit 180 Tage), Form im UNIO Design. Quelle: `CookieHinweis`, `KarteGesperrt`, `useCookies` in `site-shared.jsx`.

| Teil | Gestaltung |
|---|---|
| Erste Ebene | Karte unten links (468 Pixel breit, Rundung 24, helle Fläche mit Haarlinie und weichem Schatten), am Handy als Blatt von unten. Überschrift "Cookies auf unio.at", ein Absatz, darunter "Alle ablehnen" und "Alle akzeptieren" nebeneinander **in exakt gleicher Größe** (keine Akzentfarbe, damit keine Wahl bevorzugt wird). Darunter "Einstellungen" als Textlink, rechts Datenschutzerklärung und Impressum. Kein Abdunkeln, die Seite bleibt bedienbar |
| Zweite Ebene | Dialog "Cookie-Einstellungen" (600 Pixel, am Handy Blatt von unten): je Kategorie Titel, ein Satz und ein Schalter, feste Kategorien mit Etikett "Immer aktiv" und "Inaktiv". Unten "Alle ablehnen" und "Auswahl speichern", gleich groß. Schließen mit Kreuz, Escape oder Klick daneben. Zeile "Verantwortlich: UNIO-VERSE GmbH, Kärntner Straße 12/6-9, 1010 Wien" |
| Fußzeile | "Cookie-Einstellungen" neben Impressum, Datenschutz, AGB öffnet die zweite Ebene |
| Karten | Lagekarten laden erst mit Zustimmung "Externe Karten". Bis dahin steht an ihrer Stelle ein Platzhalter "Karte laden?" mit Knopf (Zwei-Klick-Lösung) |

### 1.9 Kartenanbieter

CARTO liefert seit November 2026 ohne Schlüssel nur noch "API key required". Die Vorschau nutzt deshalb OpenStreetMap, warm-grau getönt (`filter: grayscale(1) sepia(0.14) brightness(1.05) contrast(0.88)`). Für den Betrieb bitte einen Anbieter mit Schlüssel nehmen (CARTO, MapTiler oder Stadia), die OSM-Kacheln sind nur für geringe Last gedacht. Die Startseite der heutigen Website (Variante 1) hat dasselbe Problem.

---

## 2. Daten (Voraussetzung für die Makler-Darstellung)

### 2.1 Makler je Objekt (MP-01)

`agents` in `GET /api/listing/search` ist heute bei allen geprüften Objekten leer. Die Vorschau holt die Zuordnung deshalb aus dem Feld "Kontaktdaten" der Detailseiten (Projekte: "Ihre Ansprechperson"). Vorschlag für ein Objekt je Makler, gleich in Suche, Objektseite und Projektseite:

```json
{
  "id": 56,
  "slug": "lara-jonas",
  "displayName": "Lara Jonas",
  "firstName": "Lara",
  "role": "Immobilienberaterin",
  "avatarUrl": "https://.../avatar-160.jpg",
  "profileUrl": "/lara-jonas",
  "isPrimary": true,
  "phone": "+43 677 63945424",
  "email": "lara.jonas.ext@unio.at"
}
```

- Genau ein Eintrag je Objekt hat `isPrimary: true`, die Karten zeigen nur diesen.
- `profileUrl` ist `null`, wenn es keine Maklerseite gibt: dann kein Link und kein Pfeil.
- `avatarUrl` ist `null` ohne Foto: dann Initialen.
- Eine Bildquelle je Person für Objektseite, Karte und Maklerseite. Heute gibt es zwei (`company/agents/{id}` auf der Objektseite und `agent-brand` auf der Maklerseite), deshalb erscheinen zum Beispiel Marcus Anthofer-Weiss und Wenzel Wächter auf der Objektseite nur mit Initialen.
- Avatar quadratisch in festen Größen ausliefern (zum Beispiel 80, 160, 320).
- Bei Foundern als Rolle nur "Founder".

### 2.2 Weitere Felder je Person

| Feld | Wofür |
|---|---|
| Standbild 4:5 und Film (5 Sekunden, stumm) | CIRCLE-Gesichter, Partner-Übersicht, Startscreen der CIRCLE-Seite |
| "öffentlich zeigen" | Nur freigegebene Personen erscheinen |
| "im Streifen zeigen" | Neue Gesichter erscheinen zuerst nur in der Partner-Übersicht, nicht im Streifen auf Startseite und CIRCLE-Seite (Vorgabe Daniel). In der Vorschau das Feld `nurUebersicht` in `MAKLER_DB` |
| Eigene Website | Zeile "Website von …" in der Kontaktkarte (zum Beispiel Philipp Trattner, trattner-soehne.at) |
| Satz in Ich-Form je Objekt | Optional in der Kontaktkarte der Objektseite (Abschnitt 6) |

### 2.3 Projekte und Einheiten (MP-36, MP-38)

- **Eigenes Feld für einen kurzen Projektnamen**, getrennt von der Werbezeile. Drei von vier Projekten tragen heute als Namen eine Werbezeile ("Erstbezug in 1030 Wien: Ihr neues Zuhause wartet auf Sie!"), die sich wie der Titel einer Einheit liest. Regel bis dahin: Nur ein Name bis 28 Zeichen gilt als Projektname (zum Beispiel RUBAN). Sonst steht Art und Bezirk ("Wohnbau in Landstraße"), die Werbezeile wird Unterzeile. Quelle: `sUeberschrift` in `suche-neu.jsx`.
- **`features` auch für Einheiten** in `projects[].properties` liefern (Balkon, Terrasse, Lift). Ohne sie fallen Einheiten aus jedem Ausstattungsfilter.
- Verkaufte Einheiten fehlen in der Schnittstelle (RUBAN: 27 gesamt, 16 geliefert). Die Projektseite schreibt deshalb "Hier stehen die, die gerade im Verkauf sind".

### 2.4 Suche (MP-32)

- **Zahlen an den Filtern:** je Option die Anzahl der Treffer bei den übrigen gesetzten Filtern, als Rückgabe der Schnittstelle. Sonst muss der Browser alle Objekte laden.
- **Verteilung für Preis und Fläche** (Balken je Bereich) ebenso.
- Kauf und Miete in einer Antwort oder umschaltbar (`listingType=SALE|RENT`).

### 2.5 Filme an Objekten (MP-27)

Optionale Felder `film` und `film_poster` am Objekt, für Störer, Teaser und später Objektseiten.

---

## 3. Startseite (`/3`)

Reihenfolge: Navigation, **Startscreen mit Film (neu)**, Objekte (mit Makler im Bild, neu), **CIRCLE-Gesichter (neu)**, "Das UNIO-Versprechen.", **Bildband zur Suche (neu)**, Produkte, Zielgruppen, Fuß.

### 3.1 Startscreen mit Film (MP-40)

Ersetzt den heutigen Startscreen mit dem Fenster-Film. Quelle: `HeroFilm` und `LebBild` in `site-shared.jsx`, Auswahl in `HeroWahl` (`hero-neu.jsx`).

| Teil | Gestaltung |
|---|---|
| Karte | Film als Karte mit runden Ecken, so breit wie die Navigation. Schreibtisch: 40 Pixel Rand seitlich, 98 Pixel oben, Höhe Fenster minus 120 Pixel (mindestens 520), Rundung 22. Handy: 14 Pixel Rand, Höhe 78 Prozent der Fensterhöhe (höchstens 620), Rundung 18 |
| Film | `assets/video/leb-dachterrasse.mp4`, Standbild `leb-dachterrasse.jpg` (siehe 3.2). Am Handy Bildausschnitt `object-position: 56% center`, damit die Kirche im schmalen Rahmen bleibt. Alternativtext "Besichtigung auf einer Penthouse-Dachterrasse mit Blick auf die Votivkirche" |
| Verlauf | Von oben leicht, nach unten kräftig dunkel, damit der Text lesbar ist |
| Überschrift | Unten links über 7 Spalten: "Real Estate" und "Finally Simple" mit orangem Punkt. Zeilen brechen am Schreibtisch nicht um |
| Text und Knöpfe | Rechts daneben: "Technologie, damit Menschen besser kaufen, verkaufen und beraten können. Damit du findest, was du wirklich suchst." Knöpfe "Immobilie finden" (hell, mit Pfeil-Knauf, führt direkt zur Suche auf der Immobilien-Seite, siehe 3.6) und "Wie es funktioniert" (Glas, führt zu den Produkten) |
| Verhalten | Scrollt normal mit, nichts wird festgehalten. Standbild sofort, Film läuft, solange sichtbar. Bei reduzierter Bewegung nur das Standbild |

### 3.2 Der Film (MP-40)

- Besichtigung auf einer Penthouse-Dachterrasse mit Blick auf die Votivkirche, angelehnt an das ursprüngliche Startvisual.
- Zeitraffer: Besucher kommen aus der Wohnung, gehen zur Brüstung, an der Lounge vorbei und wieder hinaus, die Maklerin geht mit. Wer geht, wird zur weichen Schliere, was steht, bleibt scharf.
- Der Hintergrund entspricht dem echten Wien (nach echten Fotos): Votivkirche mit zwei gleich hohen Türmen und Rautendach, davor der Sigmund-Freud-Park, am Horizont der Wienerwald.
- 1920 mal 1080 Pixel, 24 Bilder je Sekunde, 5,3 Sekunden nahtlose Schleife, 1,43 MB. Farben an das ursprüngliche Startvisual angeglichen.
- Die Menschen im Film sind von einer KI erzeugt, niemand Reales. **Film und Standbild sind fertig und können übernommen werden.**

### 3.3 Makler im Objektbild (MP-02, MP-20)

Gilt für alle Objektkarten (Startseite, Suche, später Merkliste). Quelle: `MaklerKreis`, `MaklerMarke`, `PropCard` in `site-shared.jsx`.

- Kreis 40 Pixel rechts oben im Bild, 12 Pixel Abstand zur Kante, heller Rand 2 Pixel, weicher Schatten. Kein Text in Ruhe.
- Am Schreibtisch gleitet beim Überfahren oder Tastaturfokus der Name als dunkle Glasfläche links aus dem Kreis, das Foto wächst auf 112 Prozent (450 Millisekunden, `cubic-bezier(0.32, 0.72, 0, 1)`).
- Eigener Link zur Maklerseite über der Karte, kein Link im Link. Beschriftung für Screenreader: "{Name}, betreut dieses Objekt. Profil ansehen".
- Zustände: kein Foto, dann Initialen hell auf dunklem Kreis. Keine Maklerseite, dann ohne Link. Kein Makler, dann kein Kreis.
- Karte selbst: kein Status-Abzeichen, kein Punkt, keine Nachfrage-Zahl. Datenzeile beginnt mit dem Status als Wort ("Verfügbar", "Reserviert"), dann Fläche und Zimmer, rechts der Preis. Projekte: dunkle Marke "Projekt" links oben im Bild, Datenzeile mit Einheiten ("9 Einheiten, 4 verfügbar"), Preis mit "ab". Titel einzeilig.
- Das Merken-Herz sitzt auf den heutigen Maklerseiten rechts oben, also dort, wo jetzt der Kreis ist. Vorschlag: Herz links oben oder in die Textzeile.

### 3.4 CIRCLE-Gesichter (MP-14)

Neuer Abschnitt direkt nach den Objekten. Quelle: `CircleGesichter`, `CirclePortraet` in `site-shared.jsx`.

- Kopfzeile: links "Hinter jedem Objekt steht ein Mensch.", rechts "Die Makler im CIRCLE kennen ihre Objekte und ihr Grätzl. Sie beraten persönlich, von der ersten Frage bis zum Notar.", Knopf "CIRCLE entdecken" und Link "Alle Partner ansehen" (zur Partner-Übersicht).
- Streifen aus Porträt-Karten im Format 4:5: am Schreibtisch vier nebeneinander (je drei Spalten, Abstand 24 Pixel), ab fünf Karten zwei Pfeile rechts darunter. Am Handy 72 Prozent der Bildschirmbreite je Karte, seitlich schiebbar mit Einrasten.
- In der Karte: Standbild vollflächig, darüber der Film (unsichtbar, bis er läuft), unten ein dunkler Verlauf. Name einzeilig unten links, darunter die Rolle in kleinen Versalien. Fehlt die zweite Zeile, bleibt ihr Platz frei, damit alle Namen auf einer Linie stehen. Rechts unten ein kleiner Pfeil, wenn es eine Maklerseite gibt. Kein Text außerhalb der Karte.
- Schreibtisch: Beim Überfahren oder Fokus blendet der Film ein und läuft, das Bild wächst auf 103 Prozent. Handy: Der Film läuft, sobald 70 Prozent der Karte sichtbar sind. Filme erst laden, wenn gebraucht (`preload="none"`).
- Heute im Streifen: Marcus Anthofer-Weiss, Lara Jonas, Wenzel Wächter, Nikita Neznamov, Alexander Maurer, Philipp Trattner. Reihenfolge nicht nach Leistung.

### 3.5 Bildband zur Suche (MP-27)

Nach "Das UNIO-Versprechen.": ein Band über die ganze Seitenbreite, ohne Kasten und ohne runde Ecken, 340 bis 460 Pixel hoch (Handy 400). Film einer Straßenszene (`leb-herbst-circle`, das Haus steht still, nur die Menschen gehen), unten bündig. Unten links auf dem Raster "Entdecke weitere Immobilien in unserer Suche" und Knopf "Alle Immobilien", ein Verlauf von links macht sie lesbar. Führt zur Suche. Quelle: `StoererBand` in `site-shared.jsx`.

### 3.6 Alle Wege führen zur eigenen Suche (Stand 04.12.2026)

Von der Startseite führt kein Weg mehr zur Suche der Plattform (`app.unio.at/listing`), sondern zur Suche auf der Immobilien-Seite der Website (Abschnitt 4). Vorgabe Daniel.

| Stelle | Ziel |
|---|---|
| Startscreen, Knopf "Immobilie finden" | Immobilien-Seite, Suche. Vorher sprang er zum Abschnitt mit den Beispielobjekten |
| Abschnitt "Finde dein nächstes Zuhause." | Text jetzt "Kuratierte Projekte und Einzelobjekte, live und transparent vermarktet. Such gezielt in Liste und Karte, oder entdecke in Explore, was dir gefällt. Explore lernt mit." Knopf "Alle Immobilien" (orange, mit Pfeil-Knauf) statt "Alle Objekte in der App" |
| Karten in diesem Abschnitt | Ein Projekt öffnet seine Projektseite auf der Website (Abschnitt 5), Beschriftung "Projekt ansehen" mit Pfeil nach rechts. Ein Einzelobjekt öffnet seine Objektseite (heute auf der Plattform, neuer Reiter), Beschriftung "Objekt ansehen" mit Pfeil schräg |
| Bildband nach "Das UNIO-Versprechen." | Knopf "Alle Immobilien" zur Suche (unverändert) |
| Navigation und Fuß | Menüpunkt "Immobilien" zur Suche (unverändert) |

Quelle: `SucheHighlights` in `homepage.jsx`, `HeroWahl` in `hero-neu.jsx`.

---

## 4. Immobilien-Suche (`/immobilien3`, MP-32, MP-33, MP-34, MP-38)

Ersetzt `app.unio.at/listing`. Der Menüpunkt "Immobilien" führt dorthin. Quelle: `ui_kits/homepage/suche-neu.jsx`, Daten `suche-daten.jsx` (echte Objekte der Live-Suche, Stand 01.12.2026).

### 4.0 Zwei Wege: Suche oder Explore (Stand 04.12.2026)

Die Immobilien-Seite bietet zuerst die Wahl, wie man suchen will (Vorgabe Daniel):

| Weg | Inhalt |
|---|---|
| **Suche** (Standard) | Gezielt mit Filtern, in zwei Ansichten: **Liste** (4.3) und **Karte** (Objektkarten neben der Lagekarte, 4.2). Voreingestellt ist Karte |
| **Explore** | Entdecken statt filtern, ebenfalls in zwei Ansichten: **Galerie** (Bildermosaik wie die Explore-Seite von Instagram, endlos, 4.5a) und **Feed** (ein Objekt je Bildschirm, 4.5). Voreingestellt ist Galerie. Beide lernen mit |

Gestaltung, eine Ebene je Aufgabe (Vorbilder: Airbnb mit den Reitern Homes, Experiences, Services über der Suchleiste, Instagram mit Search und Explore, Apple Human Interface Guidelines zu Segmented Controls):

| Teil | Schreibtisch | Handy |
|---|---|---|
| Suche oder Explore | Zwei Reiter direkt über der Filterleiste, links auf dem Raster: Symbol (Lupe, Kompass) und Wort, 19 Pixel. Der gewählte Reiter in Tinte mit einer Linie von 2 Pixel darunter, die zum gewählten Reiter gleitet (450 Millisekunden), der andere gedämpft. Bewusst eine andere Form als die Felder der Leiste, damit die erste Ebene klar über den Werkzeugen steht | Dieselben Reiter über der Leiste, 17 Pixel |
| Zweite Ebene: Liste oder Karte, Galerie oder Feed | Letztes Segment der Filterleiste (3 Spalten), zwei gleich breite Felder mit Symbol und Wort. Es zeigt immer die zwei Ansichten des gewählten Wegs | Schwebend unten mittig (dunkle Pille), damit die Leiste oben nur Suchfeld und Filter trägt |
| Im Feed | Eigener dunkler Kopf: "Explore", Zähler ("1 von 34"), Filter, Umschalter "Galerie, Feed". "Galerie" führt zurück an dieselbe Stelle der Galerie, ebenso Escape. Das Kreuz zum Schließen entfällt, weil "Galerie" dasselbe tut | Leiste am unteren Rand: Galerie, Feed, Filter |

- Jede Ebene merkt sich die zuletzt gewählte Ansicht: Wer von Explore zurück zur Suche wechselt, landet wieder in Liste oder Karte, je nachdem, was zuletzt offen war. In Explore entfällt die Sortierung (die Reihenfolge ist persönlich), die Zahl zeigt Objekte ohne einzelne Einheiten.

- Adresse: ohne Angabe die Karte, `?ansicht=liste` die Liste, `?ansicht=explore` die Galerie, `?ansicht=feed` der Feed.
- Satz unter dem Titel: "Jedes Objekt wird von einem Menschen aus dem CIRCLE betreut. Such gezielt in Liste und Karte, oder entdecke in Explore, was dir gefällt. Explore lernt mit."
- **Für die Plattform:** Jede Ansicht mit eigener Adresse anlegen, zum Beispiel `/immobilien` (Suche), `/immobilien/explore` (Galerie) und `/immobilien/explore/feed`, damit man jede direkt verlinken kann.

### 4.1 Kopf und Filterleiste

- Titel "Immobilien.", darunter ein Satz, dann die Reiter Suche und Explore (4.0). Viel Weißraum (Kartenreihen 48 Pixel Abstand).
- **Eine Filterleiste** in der Form der Navigation (Rundung 16, Höhe 64), Segmente auf dem Raster: Wo (3 Spalten, freie Eingabe mit Bezirks-Vorschlägen und Zahl), Objektart (2, Fenster mit Kacheln, Bild aus echtem Objekt, Trefferzahl), Budget (2, Fenster mit Preisverteilung), Mehr Filter (2), Ansicht (3: Liste, Karte). Rundungen: 16 für Leisten, 12 für Segmente, rund nur für Chips.
- Die Leiste haftet beim Scrollen oben. Darüber liegt eine deckende Fläche. Beim Scrollen nach unten gleitet die Navigation weg und die Leiste rückt ganz nach oben, beim Scrollen nach oben kommt die Navigation zurück.
- In der Zeile darunter: Umschalter "Kaufen, Mieten" mit Zahl, Trefferzahl, aktive Filter als Chips mit Kreuz ("Alle entfernen" ab zwei), Schnellfilter mit Zahl (Neu, Projekte, Mit Freifläche, Mit Garten, Dachgeschoss und Penthouse, Altbau, Neubau, Ab 4 Zimmern, Bis 2 Zimmer). Optionen ohne Treffer verschwinden.
- **Zahlen an allen Optionen:** jede Option zeigt die Treffer bei den übrigen Filtern, Optionen mit null sind gedämpft und nicht wählbar. Es gibt keine Sackgassen.
- Preis und Fläche: Verteilung als Balken über dem Regler (Wurzel-Maßstab), Balken im gewählten Bereich orange. Felder nehmen auch "800k", "1,2 Mio" oder "1.200.000".
- Filterblatt: am Schreibtisch von rechts, am Handy von unten. Preis, Zimmer (Egal, 1+ bis 5+), Wohnfläche, Objektart (mit "Gewerbe"), Bezirk, Außenbereich und Ausstattung, Baujahr. Unten "Alles zurücksetzen" und "12 Objekte anzeigen", die Zahl läuft mit.
- Alle Filter und die Ansicht stehen in der Adresse (`?preis=200000-800000&zi=3&bez=1130,1190&sort=preis-auf&ansicht=liste&typ=miete`), "Suche teilen" kopiert den Link.
- Keine Treffer: "Kein Objekt passt zu dieser Suche." mit bis zu drei Vorschlägen, welcher Filter zu lösen ist, samt Zahl ("Ohne Zimmerzahl 2").
- Suche im Freitext tolerant: Groß und klein, Umlaute (ä, ae, a), ß und ss, Satzzeichen, Reihenfolge und Mehrzahl ("1170 terrasse", "Gärten", "Maxingstrasse").
- Beim Filtern gleiten die verbleibenden Karten an ihren neuen Platz (260 Millisekunden), neue blenden kurz auf. Bei reduzierter Bewegung ohne Animation.

### 4.2 Ansicht Karte

- Lagekarte mit Preis-Pins ("579 Tsd.", Projekte mit "ab" und orangem Rand). Pins näher als 54 Pixel werden zu "6 Objekte", Klick zoomt hinein. Nach jedem Filtern zoomt die Karte auf die Treffer.
- **Ein Pin je Projekt.** Fällt das Projekt durch einen Filter, vertritt die günstigste passende Einheit das Projekt, mit "ab".
- Karte in der Liste überfahren hebt den Pin hervor, Pin anklicken springt zur Karte.
- Daneben die Objektkarten in zwei Spalten.

### 4.3 Ansicht Liste

- Kartenraster mit drei Spalten (darunter zwei und eine). Je Objekt eine Karte wie auf der Startseite: Bild mit Status links oben und Makler rechts oben, Preis und Art, Titel als `h3` (höchstens zwei Zeilen), Lage mit Bezirk, Eckdaten (Fläche, Zimmer, Baujahr), "Zum Verkauf" oder "Zur Miete".
- Im Quelltext eine geordnete Liste (`ol`, `li`, `article`), darüber ein Satz mit Anzahl, Bezirken, Preis- und Flächenspanne und Stand. Dazu `ItemList` nach schema.org mit Makler (`offeredBy`) und Kauf oder Miete (`businessFunction`).
- **Für die Plattform:** Die Liste braucht eine eigene, vom Server gerenderte Adresse (zum Beispiel `/immobilien/liste` oder je Bezirk `/immobilien/1130-hietzing`), damit Suchmaschinen und KI-Dienste sie verlässlich sehen.

### 4.4 Projekte in der Suche (MP-36, MP-38)

- Projekte zählen als Projekte: "4 Projekte zum Kauf in 3 Wiener Bezirken. Zusammen 55 Einheiten, 41 davon frei. Kaufpreise von € 197.000 bis € 3.250.000."
- **Freie Einheiten stehen zusätzlich einzeln** in der Objektliste, direkt nach ihrem Projekt, filter- und sortierbar wie jedes Objekt. Etikett "Im Projekt RUBAN" (ohne kurzen Namen nur "Im Projekt"), Top-Nummer, Ansprechperson des Projekts. Reservierte Einheiten stehen nur auf der Projektseite. Explore zeigt nur das Projekt.
- Thema "Projekte" in der Liste (`/immobilien3?ansicht=liste&k=projekte`): jedes Projekt als **breite Projektkarte** (`ProjektKarte` in `projekt-neu.jsx`). Links das Bild mit Status, Zahl der Bilder und Ansprechperson. Rechts nach dem Muster ausgezeichneter Seiten (ERA Residence, Horizonte Village):

| Zeile | Inhalt |
|---|---|
| Etiketten | Links "Projekt 01 / 04", rechts die Lage |
| Titel und Ziffer | Links der Titel, rechts die Zahl der freien Einheiten als große Ziffer (bis 112 Pixel). Darunter je ein Etikett: Art und Zimmer ("Wohnbau, 1 bis 5 Zimmer"), "Einheiten, alle frei" oder "frei von 27" |
| Eckdaten | Haarlinie, dann Preis ("ab € 197.000") und Wohnfläche mit Etikett |
| Wohnungen | Die drei günstigsten freien Wohnungen, je eine Zeile zwischen Haarlinien: Top als Etikett, Zimmer und Fläche, Preis. Beim Überfahren blendet das große Bild links auf diese Wohnung über und nennt sie unten im Bild. Klick führt zur Einheit |
| Aktion | "Projekt ansehen" mit rundem Pfeil, der beim Überfahren orange wird. Die ganze Karte führt zur Projektseite |

Nur zwei Schriftstufen (winzige Etiketten, eine große Zeile je Aussage), Haarlinien statt gefüllter Felder.

### 4.5a Explore, Ansicht Galerie (Stand 04.12.2026)

Eine Explore-Seite wie bei Instagram, die endlos weitergeht (Vorgabe Daniel). Quelle: `SGalerie`, `SGalerieKachel`, `sGalerieRunde` in `suche-neu.jsx`.

Vorbilder: Instagram Explore (drei Spalten, hochformatige Kacheln, unregelmäßig verteilte hohe Kacheln über zwei Reihen, fast ohne Abstand), Pinterest (endloses Raster, Tippen öffnet das Bild über dem Raster, das Raster behält die Stelle), Apple Fotos (Bild zuerst, in Ruhe kein Text).

| Teil | Gestaltung |
|---|---|
| Kachel | Ein Bild eines Objekts, Reihenhöhe aus der Spaltenbreite im Format 4:5. Drei Größen: klein (1 mal 1), hoch (1 mal 2) und am Schreibtisch groß (2 mal 2). Die Größe ist fest aus der Kachel abgeleitet (kein Springen beim Nachladen): rund ein Drittel hoch, am Schreibtisch etwa jede zwölfte groß, die erste Kachel immer groß (Handy hoch), nach einer hohen oder großen ein bis drei kleine. Das Raster packt dicht (`grid-auto-flow: row dense`), so stehen die hohen Kacheln unregelmäßig mal links, mal mittig, mal rechts, ohne Lücken. Ecken ohne Rundung |
| Bewegung | Hohe und große Kacheln laufen wie Reels: solange sie zur Hälfte sichtbar sind, zeigen sie alle Bilder des Objekts nacheinander (alle 2,6 Sekunden, weiche Überblendung, langsamer Zoom). Bei reduzierter Bewegung nur ein Bild |
| Symbol | Oben rechts in der Kachel ein kleines weißes Symbol mit Schatten wie bei Instagram: Bildfolge (hohe und große Kacheln), Haus (Projekt) oder Stapel (Objekt mit mehreren Bildern) |
| Raster | Schreibtisch: vier Spalten auf der Breite des Seitenrasters, 4 Pixel Abstand, außen 12 Pixel Rundung. Unter 1100 Pixel drei Spalten. Handy: immer genau drei Spalten, randlos, 2 Pixel Abstand. Abstand zur Leiste darüber 24 Pixel (Handy 14) |
| Text | In Ruhe keiner. Am Schreibtisch beim Überfahren oder Tastaturfokus eine dunkle Fläche (42 Prozent) mit den Werten in der Mitte wie bei Instagram: Preis (20 Pixel), darunter Zimmer und Fläche mit Symbol (bei Projekten die freien Einheiten). Keine Likes oder Aufrufe, diese Zahlen gibt es nicht |
| Reihenfolge | Nach derselben Lernlogik wie der Feed: zuerst das Titelbild jedes Objekts in der Reihenfolge, die zum Profil passt, dann die zweiten Bilder (leicht versetzt) und so weiter |
| Endlos | Nachgeladen wird, sobald das Ende näher als gut zwei Bildschirmhöhen ist. Sind alle Bilder gezeigt (heute 154 beim Kauf), steht eine beige Kachel "Runde 2, Alle 154 Bilder gesehen. Es geht weiter, neu gemischt nach dem, was dir gefällt." im Raster und die nächste Runde folgt, neu gemischt nach dem inzwischen gelernten Profil |
| Tippen | Öffnet den Feed bei genau diesem Objekt und Bild und zählt als Interesse (+1 auf die Merkmale des Objekts). Die Galerie bleibt darunter stehen, zurück geht es an dieselbe Stelle |
| Fehlende Bilder | Bilder, die die Plattform nicht mehr ausliefert, fallen aus dem Raster, statt eine leere Kachel zu zeigen (siehe Abschnitt 11, Befund 15) |

- Projekte stehen mit ihren Bildern in der Galerie, ihre einzelnen Einheiten nicht. Die Filter gelten auch hier.
- **Für die Plattform:** Die Galerie wächst beim Scrollen. Für den Betrieb die Kacheln weit außerhalb des Bildschirms wieder abbauen (Virtualisierung) und die Bilder in passender Größe ausliefern (heute klein 640 Pixel, hoch 1200, groß 1920, Handy 384 und 640). Wegen der dichten Packung weicht die sichtbare Reihenfolge leicht von der im Quelltext ab, für Screenreader bleibt die Reihenfolge der Lernlogik.

### 4.5 Explore, Ansicht Feed (Version 1, Standard)

- Ein Objekt je Bildschirm, senkrecht einrastend, bis zu fünf Bilder je Objekt laufen wie eine Story durch.
- **Lernt mit** (nur im Browser, `localStorage`, Schlüssel `unio_feed_v1`): Jedes Objekt hat Merkmale (Art, Bezirk, Ausstattung, Zimmerklasse, Preisklasse bis 300.000, bis 700.000, darüber, Baualter). Signale ändern das Gewicht aller Merkmale: Herz +3, Details geöffnet +2, länger als 5 Sekunden angesehen +1, in unter 1,5 Sekunden weitergescrollt -0,5, "Weniger davon" -3, Gewichte begrenzt auf -6 bis 12. Das nächste Objekt ist das mit der höchsten Summe der Gewichte, geteilt durch die Wurzel der Merkmal-Anzahl. Jeder vierte Platz zeigt bewusst etwas Seltenes ("Zum Entdecken"). Am Objekt steht der Grund ("Mehr davon: Dachgeschoss"). Der Feed respektiert die Filter.
- Schreibtisch, linke Spalte: Lage (Bezirk groß, Karte mit Kreis von 500 Metern, fliegt zum nächsten Objekt), Preis im Vergleich (Verteilung derselben Art, dieses Objekt orange, "Günstiger als 7 von 32 anderen Objekten"), Gemerkt (die letzten fünf). Rechts "Dein Makler" mit Kreis und Name.
- Handy: vollflächig, die Navigation der Seite bleibt oben bedienbar. Rechts am Rand der Makler als Kreis, darunter Merken, Weniger davon, Link kopieren. Unten links Preis, Bezeichnung, Eckdaten, Titel, "Objekt ansehen". Am unteren Rand eine Leiste: Suche, Explore, Filter.
- Der ganze Textblock führt zur Detailseite (Handy im selben Fenster, Schreibtisch in neuem Reiter). Wer zurückkommt, steht wieder beim selben Objekt (`sessionStorage`, Schlüssel `unio_feed_pos`).
- **Für die Plattform:** Signale später für angemeldete Nutzer an die Plattform melden, dann lernt der Feed geräteübergreifend und LENS sieht, welche Merkmale gefragt sind.

### 4.5b Explore, Feed Version 2: Beiträge wie bei Instagram (zur Abstimmung, noch nicht umsetzen)

Vorschau: `/immobilien3?ansicht=feed&feed=2`, aus der Galerie: `/immobilien3?ansicht=explore&feed=2`. Version 1 bleibt der Standard, bis Daniel entscheidet. Quelle: `SBeitraege`, `SBeitrag` in `suche-neu.jsx`.

| Teil | Gestaltung |
|---|---|
| Fläche | Hell (`--paper`) statt dunkel. Beiträge untereinander, frei scrollbar, Schreibtisch eine Spalte mit 470 Pixel in der Mitte, Handy volle Breite |
| Kopf | Der Makler wie ein Konto: Porträt (34 Pixel) im orangen Ring, Name (verlinkt auf die Maklerseite), darunter der Bezirk wie eine Ortsangabe ("Ottakring, Wien"). Rechts in kleinen Versalien der Grund aus der Lernlogik ("Mehr davon: Stellplatz") |
| Bild | 4:5, weitere Bilder durch Wischen (am Schreibtisch Pfeile beim Überfahren), Zähler "1/5" oben rechts. Doppeltippen = Gefällt mir, mit weißem Herz in der Mitte |
| Zeile | Herz (Gefällt mir, orange gefüllt), Sprechblase (Frage an den Makler, öffnet die Objektseite), Papierflieger (Link kopieren), in der Mitte Punkte für die Bilder, rechts Lesezeichen (Merken) |
| Text | Preis, dann wie eine Bildunterschrift: Name fett, Bezeichnung, Eckdaten. Darunter "Objekt ansehen" (gedämpft) und in kleinen Versalien "Zum Verkauf" oder "Zur Miete" an der Stelle, wo bei Instagram die Zeit steht |
| Lernen | Gefällt mir +3, Merken +2, Objektseite geöffnet +2, mindestens 5 Sekunden zur Hälfte im Bild +1 |
| Kopf und Leiste | Schreibtisch: heller Kopf mit "‹ Explore" (zurück zur Galerie), Filter und Umschalter Galerie, Feed. Handy: helle Leiste unten mit Galerie, Feed, Filter, oben eine deckende Fläche unter der Navigation |

### 4.6 Störer in der Liste (MP-27)

Höchstens zwei je Ergebnisseite: "Du willst verkaufen?" mit Knopf "Immobilie kostenlos bewerten" über zwei Kartenplätze nach dem 4. Treffer (ab 7 Treffern), Film läuft solange sichtbar. "Zuerst bei UNIO" als orange Karte nach dem 9. Treffer (ab 12), Film nur beim Überfahren, führt vorerst auf Kontakt. Quelle: `StoererBreit`, `StoererKarte` in `site-shared.jsx`.

---

## 5. Projektseite (`/immobilien3?projekt=ruban`, MP-36, MP-37)

Entspricht `/project/{slug}`. Heute steht dort vor dem ersten Bild ein Block mit allen Zahlen (dreimal auf der Seite), die Galerie kommt erst nach rund 1.100 Pixeln, bei drei Bildern bleiben zwei Felder leer. Quelle: `ProjektSeite` in `ui_kits/homepage/projekt-neu.jsx`, Daten `projekt-daten.jsx`.

### 5.1 Reihenfolge

| Nr. | Abschnitt | Gestaltung |
|---|---|---|
| 1 | Galerie | Direkt unter der Navigation, darüber nur "Alle Projekte" und "Teilen". Schreibtisch: ein großes Bild auf acht Spalten, daneben zwei auf vier, Knopf "Alle 5 Bilder". **Bei einem oder zwei Bildern passt sich das Raster an, nie ein leeres Feld.** Handy: randlos zum Wischen mit Zähler "1 / 5". Klick öffnet die Bildansicht (Pfeile, Tasten, Wischen, Escape) |
| 2 | Kopf | Etikett "Projekt, Wohnbau", Name (kurze Namen groß, lange Titel kleiner und ausgeglichen umbrochen, nie abgeschnitten), Lage, Kurztext |
| 3 | Eckdaten | Eine Zeile zwischen zwei Haarlinien, **jede Zahl genau einmal**: Preisrahmen, Einheiten ("13 frei, 3 reserviert"), Wohnfläche mit Zimmern |
| 4 | Einheiten | **Preisliste statt Karten:** eine Zeile je Einheit mit kleinem Bild, Top, Zimmer, Fläche, Preis, Status. Filter nach Zimmern mit Zahl, Gewerbe eigens. Sortieren über die Spaltenköpfe, am Handy über ein Auswahlfeld. Acht Zeilen, dann "Alle 17 Einheiten zeigen". Reservierte bleiben sichtbar und gedämpft. Jede Zeile führt zur Einheit. Den Titel einer Einheit nur zeigen, wenn er sich vom Projekt unterscheidet |
| 5 | Über das Projekt | Zwei Absätze, der Rest über "Weiterlesen" (steht trotzdem im Quelltext). Merkmale als zweispaltige Liste |
| 6 | Lage | Text, Karte mit Kreis von 500 Metern (nur mit Zustimmung "Externe Karten"), die vier Umgebungswerte, darunter je Gruppe nur Anzahl und nächste Entfernung ("Gastronomie, 8 Orte, unter 100 m") statt der Einzelliste mit Google-Links |
| 7 | Weitere Projekte | Drei Karten, am Handy als seitliche Reihe |
| fix | Ansprechperson | Schreibtisch: Kontaktkarte (5.2) in den rechten vier Spalten, sie haftet beim Scrollen. Handy: dieselbe Karte nach den Eckdaten, dazu unten eine feste Leiste mit "ab € 197.000", "17 von 17 frei" und "Anfragen" |
| auf Wunsch | Anfrage | Blatt von rechts, am Handy von unten. Pflichtfelder wie heute (Anrede, Vorname, Nachname, E-Mail, Telefon), Hinweistext der Plattform in Du-Form. Anrede im Entwurf "Frau, Herr, Keine Angabe", bitte mit den Werten der Plattform abgleichen |

Ergebnis bei RUBAN: 5.172 statt 8.756 Pixel lang am Schreibtisch, 5.802 statt rund 18.800 am Handy, ohne dass eine Information fehlt außer der Einzelliste der Orte.

Strukturierte Daten: `ApartmentComplex` mit `AggregateOffer` (Preisrahmen, Zahl der freien Einheiten), die Einheiten unter `containsPlace`.

### 5.2 Kontaktkarte (MP-37)

Dieselbe Karte auf Projektseite und Objektseite. Heute ist sie auf der Objektseite schwarz ("Kontaktdaten"), auf der Projektseite fehlt die Liste. Quelle: `PKontakt`, `PWeitere` in `projekt-neu.jsx`.

| Teil | Gestaltung |
|---|---|
| Fläche | **UNIO Beige** `--paper-2` (#F0EDE6), Rundung wie die Objektkarte, ohne Rahmen. Nie Schwarz, nicht Orange (Entscheidung Daniel) |
| Person | Etikett "Deine Ansprechperson", Foto oder Initialen (60 Pixel), Name einzeilig, Bezeichnung (Founder nur "Founder", Partner ihr Haus) |
| Knöpfe | Ein Hauptknopf in Orange (auf der Projektseite "Unterlagen anfordern", auf der Objektseite wie bisher). Darunter "Anrufen" und "E-Mail" als helle Pillen statt Textzeilen mit Nummer und Adresse |
| Website | Nur wenn die Person eine eigene Seite hat: helle Zeile "Website von Philipp Trattner", darunter die Adresse ohne https und www, rechts ein runder Pfeil |
| Weitere Immobilien | "Weitere Immobilien von Johannes Lindner" (der Name bricht nicht um). Ein Eintrag: Bild links, Preis und Ort rechts. Ab zwei: seitliche Reihe, zwei sichtbar, Pfeil rechts und nach dem ersten Schieben auch links, am Handy zum Wischen. Je Eintrag Bild, Preis ("ab" bei Projekten, "pro Monat" bei Miete), Ort, bei Projekten "Projekt". Daten: alle anderen Einträge derselben Person über `agents[]` |

---

## 6. Objektseite (`/projekt3`, MP-03, MP-04, MP-23, MP-37)

Entspricht `/property/{slug}`.

- **Makler-Zeile unter dem Titel** (direkt unter Titel und Ortszeile, vor Preis und Kennzahlen): eine randlose Zeile ohne Hintergrund. Kreis 36, dann "{Name} berät zu diesem Objekt" (Name fett, Rest gedämpft), dann Textlink "Frage stellen" mit feiner Unterstreichung. Unter 520 Pixel Breite steht nur der Name, der Link rückt an den rechten Rand. "Frage stellen" springt zum Formular und fokussiert das erste Feld. Name und Kreis verlinken auf die Maklerseite, wenn es eine gibt. Am Handy mit 390 Pixel Breite ist die Zeile spätestens nach einem Bildschirm sichtbar. Referenz: `.mksig` in `ui_kits/objektseite/index.html`.
- **Kontaktkarte rechts** wie in 5.2 (beige statt schwarz, mit "Weitere Immobilien von …"). Die Überschrift "Kontaktdaten" entfällt.
- Optional in der Karte ein Satz der Person in Ich-Form je Objekt ("Ich kenne dieses Penthouse, das Haus und die Lage. Fragen zu Preis, Finanzierung und Ablauf beantworte ich persönlich, auch vor einer Besichtigung."), Feld in der Objektanlage. Ohne Satz entfällt der Absatz. Die Vorschau `/projekt3` zeigt die Karte noch in der älteren Fassung mit diesem Satz und dem Knopf "Frag {Vorname}", die Fläche und Liste aus 5.2 gelten.
- Es gibt auf der Objektseite genau eine Stelle mit dem Makler, plus die Karte.

---

## 7. CIRCLE-Seite (`/makler3`)

Reihenfolge wie heute, mit drei Änderungen: neuer Startscreen, CIRCLE-Gesichter nach dem Abschnitt zur eigenen Marke, danach der neue Abschnitt "International".

### 7.1 Startscreen mit Makler-Film (MP-22, MP-24)

- Links über sieben Spalten Überschrift, Absatz, Knöpfe und drei Aussagen als Zeile mit Haarlinien.
- Rechts über fünf Spalten eine Karte im Format 4:5 mit dem geschnittenen Film `assets/team/editorial/circle-schnitt.mp4` (Standbild `.jpg`): zwölf Menschen nacheinander, je rund eine halbe Sekunde. Geschnitten wird genau in dem Moment, in dem vorne jemand vorbeigeht und das Gesicht verdeckt. Die Gesichter liegen deckungsgleich. Name, Rolle und Zähler im Bild folgen den Schnittzeiten (`CIRCLE_SCHNITT` in `hero-neu.jsx`).
- Kommt ein Makler dazu, muss der Film neu geschnitten werden. Für die Plattform wäre ein fester Ablauf sinnvoll: je Person ein Einzelfilm mit markierten Wechselmomenten, der Schnitt entsteht daraus.

### 7.2 CIRCLE-Gesichter

Wie auf der Startseite (3.4), mit eigenem Text: "Der CIRCLE wächst.", "Im CIRCLE steht deine Person vorn: mit eigener Seite, eigenem Auftritt und sichtbar bei jedem deiner Objekte.", Knopf "Platz im CIRCLE anfragen".

### 7.3 International (MP-25)

Abschnitt nach den CIRCLE-Gesichtern (Anker `#international`, Quelle `InternationalMk` in `hero-neu.jsx`). Links "Wien ist der Anfang." mit Absatz und "Heute aktiv: Wien und Umgebung". Rechts ein Formular: zehn Städte zum Antippen (Mehrfachauswahl), ein freies Feld für andere Städte oder Länder, E-Mail, Haken "Ich bin Makler und möchte dort selbst starten", Knopf "Stadt anfragen". Gesendet an den bestehenden Lead-Eingang mit Typ `international` und den Feldern `orte`, `email`, `makler`. Nach dem Senden steht eine Bestätigung an der Stelle des Formulars. Für die Plattform: Anfragen je Ort zählen.

---

## 8. Partner-Übersicht (`/partner3`, MP-16, MP-35)

Neue Seite, erreichbar über "Alle Partner ansehen". Vorschlag für die Adresse: `/partner` oder `/circle`. Quelle: `page-partner.jsx`.

- Überschrift "Die Menschen bei UNIO." mit Absatz und Anzahl.
- Raster großer Porträts im Format 4:5, vier Spalten (unter 1100 Pixel drei, am Handy zwei), Karte wie in 3.4, Klick zur Maklerseite.
- Heute 13 Menschen: die sechs aus dem Streifen, die acht Founder (darunter Wenzel Wächter und Nikita Neznamov, die auch im Streifen stehen) und Marianne.
- Die letzte Reihe ist immer voll: Der freie Rest ist die orange Fläche "Dein Platz im CIRCLE." mit Link zur Bewerbung. Füllt sie die ganze Reihe, steht links Etikett, Aussage und ein Satz, rechts der Knopf "Jetzt bewerben", beides auf einer Linie. Füllt sie ein oder zwei Plätze, bleibt sie eine Karte mit Pluszeichen.

---

## 9. Bauträger und Story (`/bautraeger3`, `/story3`)

- **Startscreens mit Film** (Baustein wie 3.1, `HeroFilm`): Bauträger mit Straßenszene im Herbst ("Makler und Marketing, verbunden zu einem System"), Story mit Straße ("Move as one"). Am Schreibtisch bleibt der Startscreen stehen und der nächste Abschnitt schiebt sich mit runden Ecken darüber.
- Bauträger, Abschnitt "Projekte planbar und erfolgreich machen.": senkrechte Linien im Hintergrund entfernt.
- Story, Grafik "wie UNIO sich zusammensetzt": Die Beschriftung des untersten Knotens ("Technologie & Automation") steht unter dem Knoten, darüber liefen die Linien durch den Text (MP-18).
- Story am Handy, Abschnitt "Wir kannten dieselben Probleme": zwei Spalten, der Text steht unter dem Namen. Mit drei festen Spalten ragte er 75 Pixel über den Bildschirm.

---

## 10. Dateien zum Übernehmen

| Datei | Inhalt |
|---|---|
| `assets/video/leb-dachterrasse.mp4`, `.jpg` | Startscreen der Startseite (3.1, 3.2) |
| `assets/video/leb-herbst-circle.mp4`, `.jpg` | Bildband der Startseite, Startscreen Bauträger |
| `assets/video/leb-fruehling-circle.mp4`, `.jpg` | Startscreen Story |
| `assets/video/leb-cafe-circle.mp4`, `.jpg` | Störer in der Suche |
| `assets/team/editorial/{name}.jpg` | Porträts 928 mal 1152 Pixel, rund 70 KB |
| `assets/team/editorial/{name}.mp4` | Filme 720 Pixel breit, 5 Sekunden, stumm, 0,3 bis 0,7 MB |
| `assets/team/editorial/circle-schnitt.mp4`, `.jpg` | Startscreen der CIRCLE-Seite |
| `assets/fonts/symbole/unio-symbole.woff2` | Symbol-Schrift (1.3) |

Personen mit Porträt und Film: Marcus Anthofer-Weiss, Lara Jonas, Wenzel Wächter, Nikita Neznamov, Alexander Maurer, Philipp Trattner, Johannes Lindner, Florian Hörmann, Fabian Fuhrmann, Jacob Kapsch, Daniel Hayden, Marcin Fituch, Marianne. Die Originale liegen im Drive-Ordner von Daniel.

---

## 11. Fehler auf der heutigen Seite (nebenbei gefunden)

1. Objektseite: "Verfügbar ab undefined.undefined.2026-05-11" (Preisblock und Ausstattung), gesehen auf `/property/traum-penthouse-in-hernals`.
2. Preise mit Cent-Stellen ("€ 1.200.000,00").
3. Titel in Versalien werden unverändert übernommen ("AUS ZWEI WOHNUNGEN WIRD EIN ZUHAUSE ..."). Schreibweise normalisieren, Länge bei der Anlage begrenzen.
4. Telefonnummern uneinheitlich ("+43 664 4160559" und "+4367763945424", "+436508822048").
5. Die Karte lädt mit Region US (`gl=US` in den Kartenlinks).
6. Maklerseite Marcus: Titel "Villengrundstück ... mit Zwei Häusern4", Claim "Verläßlich auf den Weg", der Name im Kopf überlagert das Porträt bei 1440 Pixel Breite stark.
7. Verkaufte Objekte auf Maklerseiten haben keinen Link. Als Leistungsnachweis wären sie mit einer einfachen Ansicht wertvoller.
8. Objektseite: Fußzeile "© 2026 Unio" statt "UNIO".
9. Projektseite RUBAN: "Transit Score 25, Wenige Treffer", die Gruppe "Öffentlicher Verkehr" fehlt in der Liste ganz. Die Abfrage liefert dort offenbar nichts, der Wert wirkt falsch schlecht.
10. Projektseite: Namen der Orte ungeprüft aus der Quelle, darunter einer in arabischer Schrift, den die Marken-Schriften nicht enthalten.
11. Projektseite Erstbezug 1030: Bildraster mit zwei leeren Feldern.
12. Projekt in 1130: Unter "Grundrisse" steht ein Dateiname als Überschrift ("Vermessungsplan Maxingstraße 72 (1).pdf").
13. Zwei Projekte geben jeder Einheit denselben Titel wie dem Projekt, Projekt und Einheit sind in Listen nicht zu unterscheiden.
14. Im Designsystem-Bundle und in der LinkedIn-Adresse steht noch "Real Unio GmbH". Auf den Seiten nicht sichtbar, sollte aber bereinigt werden.
15. Objekt 235 (Zinshaus in 1120): Zwei Galeriebilder (`media-files/public/property/235/7052` und `7055`) liefert die Plattform nicht mehr aus (404). Wo sie gezeigt werden, zum Beispiel im Feed, bleibt die Fläche leer. Die Galerie lässt sie weg.

---

## 12. Noch offen: bitte nicht umsetzen, bis entschieden

| Thema | Stand |
|---|---|
| Vorlagen-Seite `/vorlagen3` | Bausteine in mehreren Varianten zur Auswahl (Objekte in Reihen, Zahlenzeile, Aussage-Abschnitt, Objekt im Fokus, System mit Reitern, Navigation, Verwaltung, Zuerst bei UNIO, Highlight-Objekte 1D bis 1H, Seitenstruktur). Auswahl durch Daniel offen (MP-26, MP-28) |
| Weitere Startscreens | `/3?hero=a`, `d`, `e`, `f` und `alt` sind nur zum Vergleich da. Ebenso der Eckhaus-Film (`?hero=eckhaus`) |
| Animationen | Bestandsaufnahme und Vorschläge (MP-21), Auswahl offen |
| Produktvorteile auf der Startseite | Vier Entwürfe nach vonder.ai unter `/3?vorteile=a`, `b`, `c`, `d` und zusammen unter `s` (MP-44). Auswahl durch Daniel offen, bis dahin gelten die heutigen Produktkacheln |
| "Fünf Hebel" auf der CIRCLE-Seite | In Variante 2 bis 4 als Liste mit Bild eingebaut (`/makler3#hebel`, MP-46). Freigabe durch Daniel offen |
| Reihe auf CIRCLE- und Bauträger-Seite | Entwürfe unter `/makler3?reihe=1` und `/bautraeger3?reihe=1` (MP-45), weitere Vorschläge in `ANALYSE_VONDER.md`. Auswahl durch Daniel offen |
| Große Bildschirme | Umgesetzt ist der Weg von Apple (1.2). Ob die Seite stattdessen mitwachsen soll wie die Awwwards-Vorbilder, ist offen |
| Filme in höherer Auflösung | Die Straßenfilme liegen in 1280 mal 720 Pixel vor und wirken ab 2560 Pixel weich, ebenso das Gruppenbild der Story (1853 Pixel breit) |
| Marianne | Nur Vorname bekannt. Nachname, Rolle und Adresse ihrer Seite fehlen, bis dahin ohne zweite Zeile und ohne Link. Sie sollte ihr Bild selbst freigeben |
| Philipp Trattner | Porträt und Film neu aus seinem Website-Foto (schwarzweiß, Hautfarbe geschätzt). Er sollte das Bild selbst freigeben, ein Farbfoto würde es genauer machen |
| Filme Philipp Trattner und Alexander Maurer | Laufen mit 6 bis 8 verschiedenen Bildern je Sekunde weniger flüssig als die übrigen (24). Neue Fassungen möglich, danach neuer Schnitt des CIRCLE-Films |
| Feste Leiste mobil auf der Objektseite (MP-06) | Beschrieben (Kreis 32, Vorname, Knopf "{Vorname} fragen" statt "Kontakt & Anfrage"), noch nicht gebaut |
| Kurzprofil am Kreis, Chat am Objekt, Termin bei der Person, persönliche Einschätzung, Maklerseite mit Verkauftem, "Mein Makler" im Konto (MP-08 bis MP-13) | Geplant, noch ohne Referenz |
| Wording (MP-07) | Du oder Sie, Rollenbezeichnung, juristische Prüfung offen |
| Makler im Bewegtbild (MP-19) | Rundgang mit dem Makler als Film im Feed und auf der Objektseite, Referenz nur in der geschützten Vorschau `/ux/explore2` |

---

## 13. Fragen an dich

1. Warum ist `agents` in der Suche leer: nicht befüllt oder für nicht angemeldete Besucher ausgeblendet?
2. Gibt es eine Verbindung zwischen dem Makler-Datensatz der Objektseite (`company/agents/{id}`) und der Maklerseite (`agent-brand`)?
3. Kann ein Objekt mehrere Makler haben, und gibt es einen hauptverantwortlichen?
4. Gibt es eine Testumgebung, auf der wir Änderungen vor dem Livegang ansehen können? Empfehlung: jedes Paket hinter einem eigenen Schalter ausliefern.
5. Werden Anfragen mit Zeitstempel der ersten Antwort gespeichert (Grundlage für eine spätere Antwortzeit)?
6. Die Marketingseiten laufen jetzt in der Plattform. Ist dieses Repo weiter die Quelle für ihre Gestaltung, und wie sollen Änderungen übergeben werden?
7. Du oder Sie: Die Website schreibt Du, die Plattform zum Teil Sie. Spricht etwas gegen einheitlich Du?
8. Welche Werte hat das Auswahlfeld Anrede auf der Plattform?
9. Kann die Such-Schnittstelle Facetten-Zahlen und Verteilungen für Preis und Fläche liefern (2.4)?

---

## 14. Vorschau lokal ansehen

```bash
node build/build.mjs
```

Erzeugt `dist/` mit allen Varianten. Die Seite unter `unio-verse.vercel.app` zeigt den Stand des Zweigs `main` im Repo `unio-gmbh/unio`.
