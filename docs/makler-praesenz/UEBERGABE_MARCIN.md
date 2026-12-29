# Makler-Präsenz: Übergabe an die Plattform

Für: Marcin, Von: Daniel (Ad Boutique), Laufendes Dokument

| | |
|---|---|
| Stand dieses Dokuments | 29.12.2026, Version 38 (zusätzlich: Liste mit Bild ruhiger und mit mehr Weißraum, davor "Fünf Hebel" auf der CIRCLE-Seite als Liste mit Bild, Netz im Bezug auf Daten, Reihe auf Unterseiten, Analyse vonder.ai) |
| Verglichener Live-Stand | www.unio.at am 20.11.2026, Deployment `dpl_CjXtyb5bsAm9Vs9dmkvNDpfTyuJ7` |
| Repo-Stand | Branch `claude/vibrant-edison-th7jx0`, aufbauend auf `bf80781` |
| Plan dazu | [PLAN.md](PLAN.md) |
| Zur Umsetzung | [UMSETZUNG_MARCIN.md](UMSETZUNG_MARCIN.md): alle Änderungen im aktuellen Stand, nach Seiten geordnet, ohne Verworfenes |

**Wichtig: Nichts aus diesem Dokument ist zur Umsetzung freigegeben, solange in der Spalte Status nicht "freigegeben" steht.** Die Vorschauen im Repo sind Entwürfe. Auf den öffentlichen Seiten des Repos ist die Makler-Zeile per Schalter abgeschaltet (Abschnitt 7).

## 1. So wird dieses Dokument gepflegt

- Jede Änderung hat eine feste Nummer (`MP-01`, `MP-02`, ...). Nummern werden nie neu vergeben.
- Status je Paket: `Entwurf` (wird noch abgestimmt), `freigegeben` (kann umgesetzt werden), `in Umsetzung`, `auf Test`, `live`, `verworfen`.
- Bei jeder Runde: Datum und Version oben anpassen, Live-Stand neu prüfen, Abschnitt 2 (Vergleich) und Abschnitt 9 (Protokoll) aktualisieren.
- Die Vorschau im Repo ist die Referenz für Aussehen und Verhalten. Die Plattform muss den Code nicht übernehmen, nur das Ergebnis.
- Rückfragen bitte in Abschnitt 8 eintragen.

## 2. Vergleich: Live, Repo, Ziel

| Thema | Live heute | Repo-Vorschau | Ziel | Paket |
|---|---|---|---|---|
| Makler-Daten in der Suche | Feld `agents` vorhanden, immer leer | Demo-Register mit 4 echten Partnern | `agents` gefüllt | MP-01 |
| Porträt des Maklers | Zwei getrennte Quellen (Firmenprofil und Maklerseite), dadurch teils nur Initialen | ein Bild je Person | eine Quelle für alle Flächen | MP-01 |
| Objektkarte Startseite | ohne Person | ein Kreis rechts oben im Bild | Kreis im Bild | MP-02 |
| Objektkarte Suche `/listing` | ohne Person | ein Kreis rechts oben im Bild | Kreis im Bild | MP-02 |
| Link Objektseite zur Maklerseite | fehlt | auf Karten gebaut, auf der Objektseite noch offen (Wenzel Wächter hat keine Maklerseite) | vorhanden | MP-03 |
| Person auf der Objektseite | Feld "Kontaktdaten" in der Spalte, mobil ganz unten | eine randlose Zeile unter dem Titel | eine Zeile unter dem Titel, "Kontaktdaten" entfällt | MP-04 |
| Objektseite mobil, feste Leiste | "Kontakt & Anfrage" ohne Gesicht | unverändert | Leiste mit Gesicht | MP-06 |
| Wording | "Kontaktdaten", "Details anfordern" | Berater-Wording | Berater-Wording | MP-07 |
| CIRCLE-Gesichter Startseite | fehlt | gebaut | Bereich nach der Objekt-Vorschau | MP-14 |
| CIRCLE-Gesichter CIRCLE-Seite `/makler` | fehlt | gebaut | Bereich mit freiem Platz | MP-14 |
| Kurzprofil am Kreis | fehlt | fehlt | geplant | MP-08 |
| Chat am Objekt | fehlt (Formular) | vorhanden | geplant | MP-09 |
| Termin bei der Person | fehlt | Besichtigung mit 3 Vorschlägen vorhanden, noch nicht an die Person gebunden | geplant | MP-10 |
| Persönliche Einschätzung | fehlt | fehlt | geplant | MP-11 |
| Maklerseite: Rückweg, Fakten, Verkauftes | fehlt | fehlt | geplant | MP-12 |
| Mein Makler im Konto | fehlt | Logik im Endkunden-Portal beschrieben | geplant | MP-13 |

## 3. Was ich über die Live-Plattform beobachtet habe

Nur von außen gesehen, ohne Zugang zum Code. Bitte korrigieren, wo es nicht stimmt.

Seiten:

- `/` Startseite, `/makler`, `/bautraeger`, `/story`, `/kontakt`, `/wissen`
- `/listing` Suche mit Karte
- `/property/{slug}` Objektseite, `/project/{slug}` Projektseite
- `/{slug}` Maklerseite: `/marcus-weiss`, `/lara-jonas`, `/alexander-maurer`

Schnittstellen und Bildquellen:

- `GET /api/listing/search?listingType=SALE&bbox=...&page=0&size=50&projects=1` liefert `properties.content[]` und `projects[]`. Jedes Objekt hat `agents: []`, bei allen 28 geprüften Objekten leer.
- Makler-Foto auf der Objektseite: `https://unio-prod.fra1.digitaloceanspaces.com/company/agents/{id}/{datei}.jpg` (bei Lara Jonas vorhanden, bei Marcus Anthofer-Weiss und Wenzel Wächter nicht, dort Initialen).
- Porträt auf der Maklerseite: `/api/agent-brand/public/media/{id}?w=1200`
- Objektbild auf der Maklerseite: `/api/agent-brand/public/{slug}/properties/{id}/image`

Zuordnung, die ich gesehen habe:

| Makler | Maklerseite | Foto auf Objektseite |
|---|---|---|
| Marcus Anthofer-Weiss | `/marcus-weiss` | nein, Initialen "MA" |
| Lara Jonas | `/lara-jonas` | ja |
| Alexander Maurer | `/alexander-maurer` | nicht geprüft |
| Wenzel Wächter | keine | nein, Initialen "WW" |
| Nikita Neznamov, Laurenz Horn | keine gefunden | nicht geprüft |

## 4. Datenvertrag (Vorschlag)

Ein kleines Objekt je Makler, das in Suche, Objektseite und Projektseite gleich aussieht.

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
  "focus": "Altbau und Familienwohnungen",
  "areas": ["Hietzing", "Penzing"],
  "languages": ["Deutsch", "Englisch"],
  "activeListings": 9,
  "responseTimeMinutes": null,
  "phone": "+43 677 63945424",
  "email": "lara.jonas.ext@unio.at"
}
```

Regeln:

- `profileUrl` ist `null`, wenn die Person keine Maklerseite hat. Die Oberfläche zeigt dann keinen Link und keinen Pfeil.
- `avatarUrl` ist `null`, wenn es kein Foto gibt. Die Oberfläche zeigt dann Initialen.
- `responseTimeMinutes` ist `null`, solange nicht gemessen wird. Die Oberfläche zeigt dann einen neutralen Satz.
- In der Suche reichen: `slug`, `displayName`, `avatarUrl`, `profileUrl`, `isPrimary`.
- Genau ein Eintrag je Objekt hat `isPrimary: true`. Die Karte zeigt nur diesen.
- Avatar bitte quadratisch in festen Größen ausliefern (zum Beispiel 80, 160, 320), nicht das Original verkleinern.

## 5. Änderungspakete

### MP-01 Makler-Daten bereitstellen

Status: Entwurf, Aufwand: klein bis mittel, Voraussetzung für alles Weitere

- `agents` in der Such-Antwort füllen (Felder siehe Abschnitt 4).
- Eine Bildquelle je Person für Objektseite, Karte und Maklerseite.
- Ein hauptverantwortlicher Makler je Objekt.

Abnahme:
1. Jedes aktive Objekt in `/api/listing/search` hat mindestens einen Eintrag in `agents`, genau einer ist `isPrimary`.
2. Marcus Anthofer-Weiss erscheint auf seinen Objektseiten mit demselben Foto wie auf `/marcus-weiss`.
3. `profileUrl` ist nur gesetzt, wenn die Seite erreichbar ist.

### MP-02 Makler-Kreis auf der Objektkarte

Status: Entwurf, Aufwand: klein, Referenz gebaut (Version 2)

Wo live: Karten auf der Startseite (Abschnitt "Finde dein nächstes Zuhause") und in `/listing`. Später auch Merkliste und Objekte auf Projektseiten.

Referenz im Repo:
- Komponenten `MaklerKreis` und `MaklerMarke` in `ui_kits/homepage/site-shared.jsx`
- Einbau in `PropCard` (dieselbe Datei) und in `SucheHighlights` in `ui_kits/homepage/homepage.jsx`
- Feed und Liste: `maklerKreis()` und die CSS-Klasse `.mkr` in `ui_kits/explore/index.html`
- Bilder: [Karte in Ruhe und beim Überfahren](bilder/v2-objektkarte-ruhe-und-hover.jpg), [Startseite](bilder/v2-startseite-vorschau.jpg), [Feed](bilder/v2-explore-feed.jpg), [Liste und Objektseite mobil](bilder/v2-liste-und-objektseite-mobil.jpg)

Aufbau:
- Ein Kreis, 40 Pixel, rechts oben im Objektbild, 12 Pixel Abstand zur Bildkante. Heller Rand 2 Pixel, weicher Schatten.
- Kein Text in Ruhe. Am Desktop gleitet beim Überfahren oder bei Tastaturfokus der Name als dunkle Glasfläche links aus dem Kreis heraus, das Foto wächst auf 112 Prozent. Dauer 450 Millisekunden, Kurve `cubic-bezier(0.32, 0.72, 0, 1)`.
- Eigener Link zur Maklerseite, liegt als eigenes Element über der Karte. Kein Link im Link.
- Liste mit kleinem Vorschaubild: Kreis 28 Pixel an der rechten unteren Ecke des Bilds.
- Vertikaler Feed: Kreis 52 Pixel als oberster Punkt der Aktionsleiste, Vorname als Beschriftung.

Zustände:
- Kein Foto: Initialen hell auf dunklem Kreis.
- Keine Maklerseite: Kreis ohne Link, Name beim Überfahren bleibt.
- Kein Makler am Objekt: kein Kreis.

Zu klären: Der Kreis teilt sich die Ecke mit dem Merken-Herz (auf Maklerseiten heute rechts oben). Vorschlag: Herz links oben oder in die Textzeile.

Abnahme:
1. Am Handy öffnet ein Tipp auf den Kreis die Maklerseite, ein Tipp auf den Rest der Karte das Objekt.
2. Mit Tastatur sind beide Links getrennt erreichbar. Beschriftung des Makler-Links: "{Name}, betreut dieses Objekt. Profil ansehen".
3. Die Trefferfläche des Kreises ist mindestens 44 mal 44 Pixel groß.
4. Alle drei Zustände sehen sauber aus.

### MP-20 Objektkarte: Status und Projekt (Version 5)

Status: Entwurf, Referenz gebaut: `/immobilien2` (`PropCard` in `ui_kits/homepage/site-shared.jsx`)

Rückmeldung Daniel: Die Marke "Aktiv" mit Punkt wirkt wie aus einem Baukasten, die Nachfrage-Zahl soll vorerst weg, und ein Projekt muss sofort als Projekt erkennbar sein.

- Kein Status-Abzeichen, kein Punkt, keine Nachfrage-Zahl.
- Einzelobjekt: Datenzeile beginnt mit dem Status als schlichtem Wort ("Verfügbar", "Reserviert"), dann Fläche und Zimmer, rechts der Preis.
- Projekt: dunkle Marke "Projekt" links oben im Bild, Datenzeile nennt die Einheiten ("9 Einheiten", wenn bekannt auch "4 verfügbar"), der Preis beginnt mit "ab".
- Titel einzeilig, keine Symbole in der Datenzeile.
- Die endgültige Form der Karte (mit Rahmen, ohne Rahmen oder als Zeile) wählt Daniel auf der Auswahlseite.

### MP-21 Auswahl für Animationen und Darstellung (Version 5)

Status: wartet auf Auswahl durch Daniel

Bestandsaufnahme aller Animationen und Vorschläge je Element liegen als Auswahlseite vor (Hero, Erscheinen der Abschnitte, Objektkarte, Makler auf der Objektseite, Navigation, festgehaltene Abschnitte, Dauerbewegung). Nach der Auswahl werden die gewählten Wege in Variante 2 gebaut und hier als Pakete beschrieben. Wichtigste Befunde: Überschriften blenden doppelt und bei jedem Scrollen neu ein, die Navigation ändert beim Scrollen ihre Maße, festgehaltene Abschnitte sind bis zu 8,2 Bildschirmhöhen lang, zehn Animationen laufen im System-Bereich endlos.

### MP-22 Hero Startseite und Hero CIRCLE (Version 6)

Status: Entwurf, Referenz gebaut: `/2` und `/makler2` (`ui_kits/homepage/hero-neu.jsx`). Der bisherige Hero bleibt zum Vergleich unter `/2?hero=alt` und `/makler2?hero=alt`.

Vorbilder, am 20.11.2026 selbst im Browser angesehen: rivian.com (Bild als eingerückte Karte mit runden Ecken), apple.com/macbook-air (eine ruhige große Zeile, Inhalte in Karten), aman.com (ein Bild, kaum Text), landonorris.com (der Mensch als Hero, Porträt wird beim Scrollen zur Karte), linear.app (Zeilen steigen aus einer Maske).

Startseite:
- Der Film füllt fast den ganzen Bildschirm (10 Pixel Rand, runde Ecken). Beim Laden öffnet sich der Rahmen einmal von der Mitte, die zwei Zeilen der Überschrift steigen nacheinander aus einer Maske auf, Absatz und Knöpfe blenden ein. Keine Unschärfe.
- Beim Scrollen schrumpft der Rahmen auf eine Karte im Raster (Rand 6vw, Platz für die Navigation oben). Darunter erscheint eine ruhige Zeile "Raum. Technologie. Mensch.". Danach läuft die Seite normal weiter.
- Die Seite wird dabei nicht festgehalten: Der Abschnitt ist 1,7 Bildschirme hoch, der Inhalt klebt, der Scroll bleibt beim Nutzer.
- Text sitzt auf dem Raster: Überschrift über sieben Spalten, Absatz und Knöpfe ab Spalte acht.
- Technik: nur `clip-path`, `transform`, `opacity`. Standbild sofort, Film lädt nach. Bei reduzierter Bewegung: stehendes Bild, ein Bildschirm hoch.

CIRCLE-Seite:
- Links über sieben Spalten Überschrift, Absatz, Knöpfe und drei Aussagen als Zeile mit Haarlinien (kein Glas mehr).
- Rechts über fünf Spalten eine Karte im Format 4:5, in der die Makler nacheinander als Film erscheinen (alle fünf Sekunden, weiche Überblendung), mit Name, Region und Zähler im Bild.

### MP-46 "Fünf Hebel" als Liste mit Bild (Version 38)

Status: in der Vorschau eingebaut (Variante 2 bis 4), Freigabe durch Daniel offen. Auftrag Daniel vom 29.12.2026: Der Abschnitt "Fünf Hebel, die dich skalieren lassen." auf der CIRCLE-Seite bekommt die Fassung mit der Liste aus MP-44. Zweite Runde am selben Tag: mehr Weißraum, eleganter und hochwertiger, näher am Original. Die Fassung aus Version 37 ist damit ersetzt.

Vorschau: `/makler3#hebel`. Vergleich mit Umschalter: `/makler3?hebel=1#hebel` (Liste) und `/makler3?hebel=0#hebel` (bisherige Fassung). Dieselbe Gestaltung gilt für die Liste auf der Startseite (`/3?vorteile=a#produkte`). Variante 1 ist unverändert.

Maße, nach Daniels Bildschirmfoto des Originals (bei 1440 Pixel Fensterbreite):

| Teil | Version 37 | Jetzt |
|---|---|---|
| Aufteilung | 5 zu 7 Spalten | zwei gleiche Hälften, Abstand 24 |
| Überschrift | 43 Pixel, zwei Zeilen, dazu ein Satz | eine kleine Zeile in Versalien, 12 Pixel, Outfit 500, Laufweite 0.07em (bleibt im Quelltext eine `h2`) |
| Titel der Punkte | 30 Pixel, Schnitt 500, Zeile 56 hoch | `clamp(20px, 1.7vw, 33px)`, Schnitt 400, Zeile 41 hoch, geschlossen in 48 % Schwarz |
| Offener Text | Beschriftung, Text, Link, dazu Werte im Bild | nur Text (Breite 22.5vw, höchstens 440) und Link mit Plus |
| Linie | nur neben der Liste, orange | über die ganze Höhe, 1 Pixel, der offene Punkt füllt sie in Schwarz |
| Vorschaubilder | 58 breit | 44 mal 56, Rundung 5, Abstand 7, geschlossen 24 % Deckkraft und ohne Farbe |
| Bild | 80 % der Fensterhöhe | `clamp(600px, 77svh, 900px)`, Rundung 18 |
| Abstand oben und unten | 120 und 140 | 168 und 180 (Handy 110 und 120) |
| Anhalten | Glasknopf im Bild | kleines Zeichen unten rechts neben der Liste, Trefferfläche 44 |

Regel für die Bilder: genau ein Element im Bild, nie zwei.

| Hebel | Szene im Bild | Werte | Link |
|---|---|---|---|
| Ownership statt Abhängigkeit | Beige Fläche, der offene Ring aus dem UNIO Zeichen steht bei 85 % und schließt sich dann, die Zahl zählt mit | 85 % bis, 100 % ab 150.000 Euro im Jahr | Rechner |
| Infrastruktur & Technologie | Ruhiges Interieur (`assets/img/int-bath.jpg`) mit Glasfeld: Leads, Matching, Exposés, Closing | 8+ Module und ~80 % weniger Admin stehen im Text | Objektanlage |
| Unternehmertum mit Community | Film mit den Gesichtern aus dem CIRCLE, eine Glasleiste mit zwei wechselnden Aussagen | 25 % von UNIOs Anteil an geworbenen Deals, 49 % der Anteile für Top-Performer | Alle Partner |
| Pipeline statt Zufall | Vier Projekte bildfüllend, alle 2,5 Sekunden überblendet, Glasleiste mit Name und Bezirk | Exklusiver Dealflow aus der UNIO Akquise | Bewerben |
| Deine authentische Marke | Website von Marcus Anthofer-Weiss, an derselben Stelle danach der eigene Film | Content und Website | Abschnitt Marke |

Technik: `VorteileListe`, `HebelListe`, `V_HEBEL`, `VAnteil`, `VPille`, `VProjekte`, `VBeteiligt`, `VMarke`, `useTakt` in `vorteile-neu.jsx`. Entfallen sind `VWerte` und `VStapel`. Bei nur einer Gruppe entfallen die Reiter. Wechsel nach 7,5 Sekunden, hält beim Zeigen mit der Maus an und stoppt nach einem Klick. Das Textfeld hat eine feste Höhe, deshalb bleibt der Abschnitt beim Wechsel gleich hoch. Bei reduzierter Bewegung wechselt nichts von selbst, die Anteil-Szene zeigt 100 %. Der Abschnitt Marke hat in Variante 2 bis 4 die Sprungmarke `#marke`.

Texte: Titel auf eine Zeile und Texte auf ein bis zwei Sätze gekürzt. Weggefallen ist im Text der Zusatz, dass die 25 % dauerhaft gelten, solange der empfohlene Partner Teil der Community bleibt. Die Bedingung gehört in die Fragen oder in die Vertragsunterlagen. In der Liste auf der Startseite entfallen die Produktnamen über den Texten.

Im Betrieb: Die vier Projekte durch aktuelle Objekte aus der Schnittstelle ersetzen.

### MP-45 Netz im Bezug auf Daten, Reihe auf Unterseiten (Version 36)

Status: Entwürfe zur Abstimmung, **noch nicht umsetzen**. Auftrag Daniel vom 29.12.2026: Das Netz soll mehr wie das Original aussehen und im Bezug auf Daten stehen, die Reihe soll auf Unterseiten geprüft werden. Vollständige Auswertung der Vorlage: `ANALYSE_VONDER.md`.

| Was | Vorschau | Umsetzung |
|---|---|---|
| Netz, zarte Fassung (`VorteileNetz`, `VNetzBild`, `vBaum`) | `/3?vorteile=c#daten` | Steht vor "Das UNIO-Versprechen" (den Zahlen), Überschrift "Echte Deals durch echte Daten". Baum im Raum: sieben Hauptäste, drei Ebenen, langsame Drehung, vorne dunkler. Schwarze Impulse teilen sich an jeder Gabel, am Ende erscheint ein Schild. Die Schilder sind echte Werte aus der Live-Suche, Stand 01.12.2026, dazu die Nachfrage. Die Fassung mit der Karte von Wien aus MP-44 ist entfallen |
| Netz, dichte Fassung (`VNetzDicht`) | `/3?vorteile=a#produkte`, Bauträger, "Wissen, bevor du baust" | Weiß auf UNIO Orange, drei feste Schilder (Zielgruppe, Preisband, Grundriss), pendelt statt zu kreisen |
| Reihe auf der CIRCLE-Seite | `/makler3?reihe=1#reihe` | "Weniger Büro. Mehr Begegnung." statt des System-Rasters. Die Karten zur Pipeline stehen dann vor der Objektanlage, damit nicht zwei festgehaltene Abschnitte aufeinander folgen |
| Reihe auf der Bauträger-Seite | `/bautraeger3?reihe=1#reihe` | "Weniger Abstimmung. Mehr Abverkauf." statt "Was du davon hast.", nach den Ausgangslagen und direkt vor dem Formular |

Neue Szenen: Kalender (Anfrage gleitet in den freien Termin), Formate (dasselbe Bild als Website, Anzeige, Story), Einheiten (frei, reserviert, verkauft), drei Ansprechpartner werden zu einem. Meldungen und Glasleiste aus MP-44 mit eigenen Texten.

Technik: `vorteile-neu.jsx` wird jetzt auch auf der CIRCLE- und der Bauträger-Seite geladen (nur Variante 2 bis 4). `V_REIHEN` enthält Überschrift, Satz und Karten je Seite. Ohne `?reihe=` ändert sich nichts, `?reihe=0` zeigt den heutigen Stand mit Umschalter. `useCircleSchnitt` (Film mit den Gesichtern) ist von `hero-neu.jsx` nach `site-shared.jsx` gewandert, damit jede Seite ihn nutzen kann. Bei reduzierter Bewegung steht das Netz still, die Reihe wird zur normalen Reihe.

Im Betrieb: Die Werte im Netz aus der Schnittstelle der Suche laden. Die Szene "Einheiten" ist ein Schaubild, keine echte Preisliste.

### MP-44 Produktvorteile auf der Startseite, Entwürfe nach vonder.ai (Version 35)

Status: Entwürfe zur Abstimmung, **noch nicht umsetzen**. Auftrag Daniel vom 29.12.2026. Vorschau: `/3?vorteile=a#produkte` (Liste), `b` (Reihe), `c` (Netz), `d` (Fragen), `s` (Netz, Liste und Reihe zusammen). Unten ein Umschalter, auch zum heutigen Stand (`x`). Ohne die Angabe in der Adresse bleibt die Startseite, wie sie ist. Variante 1 unverändert.

Anlass: Die heutigen Produktkacheln bestehen nur aus Text und stellen den Produktnamen vor den Nutzen. Vorbild ist [vonder.ai](https://www.vonder.ai), Daniel hat fünf Bildschirmfotos der gewünschten Elemente geschickt. Was dort gut funktioniert: Der Vorteil ist die Überschrift, ein großes Bild zeigt ihn im Einsatz, es kommt ein Gedanke nach dem anderen.

Quelle der Bewegungen: Die Seite weist automatisierte Browser mit einer Sicherheitsprüfung ab. Aufbau und Texte stammen aus dem Quelltext des ersten Aufrufs, die Bewegungen sind aus dem Vergleich der Bildschirmfotos abgelesen und selbst gebaut. Dauer und Kurven sind deshalb unsere eigenen Werte. Code, Bilder und Filme von Vonder werden nicht verwendet.

| Entwurf | Vorbild | Umsetzung für UNIO |
|---|---|---|
| A Liste (`VorteileListe`) | "What you will love" | Links Überschrift, Zielgruppe (Interessenten, Makler, Bauträger) und vier Vorteile an einer senkrechten Linie. Beim offenen Punkt füllt sie sich in 7,5 Sekunden, dann kommt der nächste. Daneben Vorschaubilder, rechts ein großes Bild. Darauf ein Glasfeld, in dem die Auswahl von Feld zu Feld gleitet (Lage, Fläche, Zustand, Vergleich), oder kleine Schilder. Klick oder Knopf hält den Wechsel an, die Höhe bleibt immer gleich |
| B Reihe (`VorteileReihe`) | "Less phone. More presence." | "Weniger Aufwand. Mehr Zuhause." bleibt stehen, fünf Karten (4:3) ziehen beim Scrollen quer durch, mit leichter Trägheit. Jede Karte ist eine kleine Szene: Glasleiste mit Frage und Antwort Wort für Wort, Foto, Text und Grundriss fügen sich zum Exposé, eine Rolle mit Meldungen, der Film mit den Gesichtern und Namen. Handy: Reihe zum Wischen |
| C Netz (`VorteileNetz`) | "A living map of your mind" | Ersetzt durch die Fassung in MP-45 |
| D Fragen (`VorteileFragen`) | "A day with VONDER" | Vier Fragen über bildschirmfüllenden Bildern (Was ist meine Immobilie wert? Wer kümmert sich darum? Wo finde ich alles? Wie weit sind wir?), ein Punkt wandert dabei um einen Ring, die Form aus dem UNIO Zeichen |

Bewusst anders als das Vorbild: keine schwarze Karte (die Meldungen stehen auf Beige), Rundungen, Schriften und Raster von UNIO, Orange als einziger Akzent. Keine erfundenen Zahlen. Echten Personen werden keine Sätze in den Mund gelegt, Fragen und Antworten in den Glasleisten sind Beispiele ohne Namen.

Technik: `vorteile-neu.jsx`, nur in Variante 2 bis 4 geladen (Bau-Schritt 3a). Material in `assets/vorteile`. Bei reduzierter Bewegung stehen alle Szenen still, B wird zur normalen Reihe, D zu vier ruhigen Karten. Filme und Netz laufen nur, solange sie zu sehen sind.

Vor einer Umsetzung zu klären: ob die Aussagen zur KI-Objektanlage ("Fotos, Texte und Grundriss hineinziehen") und zur Terminbuchung aus der Anfrage dem Stand der Plattform entsprechen, und die Objekte im Netz aus der Schnittstelle zu laden.

### MP-43 Galerie näher an Instagram, Feed Version 2 mit Beiträgen (Version 34)

Status: Galerie Entwurf zur Umsetzung, Feed Version 2 nur zur Abstimmung. Vorgabe Daniel vom 04.12.2026: „Mir geht's vor allem um die Galerie. Den Feed gerne in einer Version zwei herzeigen.“ Dazu: „Die Galerie-Seite muss noch viel unregelmäßiger sein vom Look, sonst sieht sie nicht so aus wie Instagram“ und „mobil nur 3 Spalten“. Vorschau: `/immobilien3?ansicht=explore`, Feed Version 2: `/immobilien3?ansicht=explore&feed=2`.

| Teil | Vorher (MP-42) | Jetzt |
|---|---|---|
| Abstand und Ecken | 24 Pixel, Rundung 16 | 4 Pixel (Handy 2), keine Rundung je Kachel, außen 12 Pixel |
| Verteilung | Je Block eine hohe Kachel, abwechselnd links und rechts | Unregelmäßig: klein, hoch (rund ein Drittel) und am Schreibtisch groß 2 mal 2 (etwa jede zwölfte), fest aus der Kachel abgeleitet, dicht gepackt ohne Lücken |
| Spalten | Schreibtisch 4, unter 1100 Pixel 3, Handy 3 | Unverändert, Handy immer genau 3 |
| Bewegung | Hohe Kachel zoomt langsam | Hohe und große Kacheln zeigen alle Bilder des Objekts nacheinander wie Reels, nur solange sichtbar |
| Symbol | Keins | Oben rechts: Bildfolge, Projekt oder mehrere Bilder |
| Überfahren | Preis und Bezeichnung unten links, Makler oben rechts | Dunkle Fläche, Werte in der Mitte: Preis, Zimmer und Fläche mit Symbol |
| Feed | Version 1 (ein Objekt je Bildschirm, dunkel) | Version 1 bleibt Standard. Version 2 mit `?feed=2`: Beiträge wie bei Instagram, der Makler als Konto, Bild zum Wischen, Herz, Frage, Teilen, Merken. Details in UMSETZUNG_MARCIN.md, 4.5b |

Keine Zahlen für Likes, Kommentare oder Aufrufe, weil es sie nicht gibt. Symbole und Schriften bleiben die eigenen, übernommen wird der Aufbau.

Geprüft bei 390, 1040, 1440 und 2560 Pixel Breite: kein seitlicher Überlauf, keine Lücken im Raster, keine Fehler in der Konsole, Variante 1 unverändert.

### MP-42 Explore mit zwei Ansichten: Galerie (endlos) und Feed (Version 33)

Status: Entwurf, Vorgabe Daniel vom 04.12.2026. Vorschau: `/immobilien3?ansicht=explore` (Galerie), `/immobilien3?ansicht=feed` (Feed). Variante 1 unverändert.

Vorgabe: „Bei Explore hätte ich auch gerne zwei Ansichten, einmal eine Art Explore-Page wie bei Instagram, die infinit geht, und einmal den scrollbasierten Feed, zum Hin- und Herwechseln.“

Vorbilder:

| Vorbild | Was wir übernehmen | Quelle |
|---|---|---|
| Instagram Explore | Drei Spalten, hochformatige Kacheln (Instagram seit 2025 im Format 3:4), große Kacheln über zwei Reihen, endlos | [Instagram Search and Explore](https://about.instagram.com/features/search&explore/), [Kapwing zum neuen Raster](https://www.kapwing.com/resources/instagrams-new-grid-layout-size-and-dimensions-2025/) |
| Pinterest | Endloses Raster, das Öffnen eines Bildes legt sich über das Raster, das Raster bleibt stehen und behält die Stelle | [Pinterest-Raster, Systementwurf](https://www.techinterview.org/post/3233475025/frontend-system-design-pinterest-grid/?format=md) |
| Apple Fotos | Bild zuerst, in Ruhe kein Text, Tippen öffnet das Bild groß | |

Wie Apple es lösen würde: Explore bekommt dieselbe zweite Ebene wie die Suche, an derselben Stelle (Schreibtisch letztes Segment der Leiste, Handy schwebend unten). Oben bleibt die Wahl Suche oder Explore, darunter zeigt der Umschalter immer die zwei Ansichten des gewählten Wegs. Kein zusätzliches Element.

| Teil | Umsetzung in der Vorschau |
|---|---|
| Galerie | Jede Kachel ein Bild eines Objekts (4:5). Je Block zwei Reihen mit einer großen Kachel über beide Reihen, abwechselnd links und rechts. Schreibtisch vier Spalten auf dem Raster (24 Pixel Abstand), unter 1100 Pixel drei, Handy drei Spalten randlos mit 2 Pixel Abstand. Beim Überfahren Preis, Bezeichnung und Makler im Bild |
| Reihenfolge und endlos | Lernlogik des Feeds: erst die Titelbilder in der Reihenfolge des Profils, dann die zweiten Bilder und so weiter. Nach allen Bildern (heute 154) eine beige Kachel "Alle 154 Bilder gesehen. Es geht weiter, neu gemischt nach dem, was dir gefällt.", dann die nächste Runde. So endet die Galerie nie, ohne Wiederholungen zu verstecken |
| Tippen | Öffnet den Feed bei genau diesem Objekt und Bild, zählt als Interesse (+1). Zurück (Umschalter, Leiste am Handy oder Escape) an dieselbe Stelle der Galerie |
| Feed | Unverändert, Kopf und Handy-Leiste zeigen jetzt Galerie, Feed (und Filter) |
| Reiter Explore | Symbol jetzt ein Kompass (das Telefon mit Abspielzeichen steht für den Feed) |
| Adresse | `?ansicht=explore` Galerie, `?ansicht=feed` Feed |
| Fehlende Bilder | Zwei Bilder von Objekt 235 liefert die Plattform nicht mehr aus (404). Die Galerie lässt solche Bilder weg. Befund in UMSETZUNG_MARCIN.md, Abschnitt 11, Punkt 15 |

Geprüft bei 390, 1040, 1440 und 2560 Pixel Breite: kein seitlicher Überlauf, keine Fehler in der Konsole, Nachladen über mehr als 300 Kacheln, Variante 1 unverändert.

### MP-41 Suche oder Explore, Startseite führt zur eigenen Suche (Version 32)

Status: Entwurf, Vorgabe Daniel vom 04.12.2026. Vorschau: `/immobilien3`, `/immobilien3?ansicht=explore`, `/3`. Variante 1 unverändert.

Vorgabe: „Auf der Startseite soll man nicht zur Plattform, sondern zur Suche auf der Seite von den Immobilien kommen. Bei Immobilien soll es generell die Auswahl von Suche und Explore geben. Bei Explore gibt es den Feed, bei Suche die Liste sowie die Karte.“

Vorbilder:

| Vorbild | Was wir übernehmen | Quelle |
|---|---|---|
| Airbnb, Neugestaltung Sommer 2025 | Die Art zu suchen als Reiter ganz oben über der Suchleiste (Homes, Experiences, Services), die Werkzeuge darunter | [Airbnb 2025 Summer Release](https://news.airbnb.com/product-releases/airbnb-2025-summer-release/) |
| Instagram, Search and Explore | Gezielt suchen und sich treiben lassen als zwei Wege an einem Ort, Explore empfiehlt nach dem, was man angesehen hat | [Instagram Search and Explore](https://about.instagram.com/features/search&explore/) |
| Apple Human Interface Guidelines | Segmented Control nur für wenige, eng verwandte Wahlmöglichkeiten, Felder gleich breit | [Segmented controls](https://developer.apple.com/design/human-interface-guidelines/segmented-controls) |

Wie Apple es lösen würde: zwei Ebenen, jede mit genau einem Element. Oben die Wahl Suche oder Explore, darunter in der Suche die Wahl Liste oder Karte. Vorher standen Karte, Liste und Feed gleichrangig in einem Umschalter, obwohl der Feed eine ganz andere Art zu suchen ist.

| Teil | Umsetzung in der Vorschau |
|---|---|
| Reiter Suche, Explore | Direkt über der Filterleiste, links auf dem Raster, Schreibtisch 19 Pixel, Handy 17 Pixel. Symbol und Wort, gewählt in Tinte mit Linie darunter (2 Pixel, gleitet in 450 Millisekunden), sonst gedämpft. Andere Form als die Leiste, damit die erste Ebene klar über den Werkzeugen steht. `SModusReiter` in `suche-neu.jsx` |
| Liste, Karte | Schreibtisch: letztes Segment der Leiste (3 Spalten), Reihenfolge Liste, Karte, voreingestellt Karte. Handy: schwebend unten mittig wie bisher, die Leiste oben trägt nur Suchfeld und Filter. Ein erster Entwurf mit Liste und Karte in der Handy-Leiste wurde verworfen: das Suchfeld wurde abgeschnitten, zwei schwarze Knöpfe standen nebeneinander |
| Explore | Der bisherige Feed, unverändert in Inhalt und Lernlogik. Kopf am Schreibtisch "Explore" mit Zähler, Filter und Umschalter Suche, Explore (das Kreuz entfällt, "Suche" und Escape führen zurück in die zuletzt gewählte Ansicht). Am Handy unten die Leiste Suche, Explore, Filter |
| Adresse | `?ansicht=liste`, `?ansicht=explore`, ohne Angabe Karte. `?ansicht=feed` gilt weiter |
| Startseite | "Immobilie finden" führt direkt zur Suche. Abschnitt "Finde dein nächstes Zuhause.": neuer Text, Knopf "Alle Immobilien" statt "Alle Objekte in der App", das Projekt Maxingstraße 72 öffnet seine Projektseite auf der Website. Die Einzelobjekte Villa Ecoluxe und ObenZwei öffnen weiter die Objektseite der Plattform, weil es Objektseiten auf der Website noch nicht gibt. Beide stehen nicht in der Live-Suche vom 01.12.2026 |

Geprüft bei 390, 1040, 1440 und 2560 Pixel Breite: kein seitlicher Überlauf, keine Fehler in der Konsole, Variante 1 unverändert.

### MP-40 Startscreen-Film: Besichtigung auf einer Dachterrasse mit Blick auf die Votivkirche (Version 30)

Status: Entwurf, von Daniel ausgewählt, seit Version 30b nur in Variante 3 (Wahl Daniel: „nur bei der unio verse Seite 3“), 03.12.2026. Vorschau: `/3`. Variante 2 und 4 zeigen wieder den Film mit dem Eckhaus. Auf `/3` bleibt das Eckhaus über `?hero=eckhaus` erreichbar, die ruhigere Eckhaus-Fassung über `?hero=langsam`. Der Bau-Schritt setzt auf `/3` auch das vorgerenderte Standbild auf die Dachterrasse, damit vor dem Start des Skripts nicht kurz das Eckhaus erscheint. Quelle: `HeroWahl` in `hero-neu.jsx`, `HeroFilm` und `LebBild` in `site-shared.jsx`, Film `assets/video/leb-dachterrasse.mp4` mit Standbild `.jpg`.

**Auftrag (Daniel, 03.12.2026):** Im Stil des bisherigen Films eine große Penthouse-Dachterrasse mit Blick auf die Votivkirche, angelehnt an das ursprüngliche Startvisual. Auf der Terrasse eine Besichtigung mit Makler, in Tonalität, Bewegung und Unschärfe wie im bisherigen Film. Look wie mit einer ARRI Alexa gefilmt, natürliche, haptische Materialien. In der Abstimmung dazu: Zeitraffer, bei dem sich alle durchgehend bewegen, auch der Makler, auf verschiedenen Wegen wie bei einer echten Besichtigung, nur hin und wieder bleibt jemand zum Schauen stehen. Farben passend zum ursprünglichen Startvisual.

**Ablauf.**

| Schritt | Was gemacht wurde |
|---|---|
| Vorbilder | Start-Filme von ERA Residence, Springs und Silver Pinewood Residences (alle Awwwards Site of the Day): kurze, ruhige, stumme Schleifen. Eine Besichtigung auf einer Terrasse zeigt keine davon |
| Erste Runde | Neun Szenen zur Auswahl (Standbild per Bild-KI mit dem ursprünglichen Startvisual und einem Bild des bisherigen Films als Vorlage, Film per Film-KI). Daniel wählte die Szene mit Passanten links und rechts und freier Kirche in der Mitte |
| Materialien | Standbild mit einem Bildmodell überarbeitet, das den Ausschnitt unverändert lässt: Stein mit Poren und leichten Farbunterschieden, Fugen und Spiegelungen im Glas, Struktur in Stoffen. Danach Farben wieder an das Original angeglichen |
| Film | Zeitraffer, acht Sekunden, Start- und Endbild gleich. Von mehreren Fassungen die mit den meisten Wegen und durchgehender Bewegung gewählt: Besucher kommen aus der Wohnung, gehen zur Brüstung, an der Lounge vorbei und wieder hinaus, die Maklerin geht mit den Gruppen mit |
| Schleife | Ausschnitt von 5,3 Sekunden zwischen zwei ähnlichen Bildern, die Naht mit 16 Bildern weich überblendet |
| Langzeitbelichtung | Mittel über vier Bilder: Was steht, bleibt scharf, wer geht, wird zur weichen Schliere wie im bisherigen Film |
| Farbe | An das ursprüngliche Startvisual angeglichen (`assets/img/hero-poster.jpg`): gemessen war das Startvisual heller in den Mitten, weniger gesättigt und mit kühlerem, lavendelgrauem Himmel. Abgleich der Helligkeitsverteilung und der Farbwerte, eine feste Einstellung für alle Bilder |
| Film-Finish | Weich auslaufende Lichter, leichtes Glühen um helle Stellen, feines Korn |
| Hintergrund wie in Wien (Version 30a, in 30c zurückgenommen, seit 30d wieder eingebaut) | Auf Wunsch von Daniel realitätsnah: Die Film-KI hatte eine Kirche mit nur einem großen Turm, ein glattes graues Dach ohne Muster und ein erfundenes Hochhaus am Horizont gezeigt. Vorlage jetzt echte Fotos von Wikimedia Commons (Votivkirche Südseite, Blick vom Ringturm, Blick aufs Rathaus und die Votivkirche): zwei gleich hohe durchbrochene Türme, schlanker Dachreiter, steiles Dach mit Rautenmuster aus glasierten Ziegeln, davor der Sigmund-Freud-Park, ringsum Gründerzeit- und Ringstraßenbauten mit Blech- und Ziegeldächern, am Horizont der Wienerwald mit Kahlenberg. Umsetzung: Hintergrund als Standbild ohne Menschen neu erzeugt, deckungsgleich auf den Film gelegt (Restabweichung rund 1 Pixel) und in jedem Bild eingesetzt, außer dort, wo Menschen davor stehen oder gehen. Die Bewegung der Besichtigung ist unverändert |
| Ohne Rand um die Personen (Version 30d) | In Version 30a blieb um Köpfe und Schultern ein heller Ring vom alten Abendhimmel stehen (Daniel: „Heiligenschein“), weil die Personen mit einem breiten Sicherheitsrand ausgespart waren. Jetzt ohne Sicherheitsrand: Wo eine Person deutlich vom leeren Hintergrund abweicht, deckt ihr Inneres voll (15 Pixel nach innen versetzt). An den Kanten wird aus der Farbe der Person in der Nähe berechnet, wie viel Hintergrund durchscheint. Neues Bild = Film + (1 minus Deckkraft) mal (neuer Hintergrund minus alter Hintergrund). So bekommen auch unscharfe und verwischte Personen den neuen Hintergrund sauber durch sich hindurch. Ohne neue KI-Erzeugung, nur mit Bildverarbeitung |
| Format | 1920 x 1080, 24 Bilder je Sekunde, 1,43 MB (der bisherige Film: 1280 x 720, 0,55 MB). Am Handy Bildausschnitt bei 56 Prozent der Breite, damit die Kirche im schmalen Rahmen bleibt |

Der Film hat nur eine Fassung, er läuft in Variante 3 ohne die Unterscheidung ruhig, schnell und warm. Die Filme und Standbilder unter `assets/video/leb-*` tragen seit Version 30a dieselbe Versionsangabe aus ihrem Inhalt wie die Porträts (`window.UNIO_ED`), damit ein ersetzter Film sofort erscheint. Die Filme in Störern und Bildbändern bleiben wie bisher.

**Offen:** Die Menschen im Film sind von der KI erzeugt, niemand Reales. Für die Plattform: Film und Standbild sind fertig und können übernommen werden, Text und Knöpfe des Startscreens sind unverändert.

### MP-39 Große Bildschirme: ab 1920 Pixel bleibt die Komposition gleich und steht mittig (Version 29)

Status: Entwurf, gebaut in den Varianten 2 bis 4, 02.12.2026. Vorschau: jede Seite der Varianten in einem Fenster ab 2000 Pixel Breite. Quelle: Funktion `grosseSchirme` und Stilblock `GROSS_STIL` in `build/build.mjs`, dazu `GridLines` in `bt-system.jsx` und die Navigation in `site-shared.jsx`.

**Anlass (Daniel, 02.12.2026):** Die Seite soll auch auf besonders großen Bildschirmen zusammenpassen und wie aus einem Guss wirken.

![Vorher und nachher bei 3840 und 2560 Pixel](bilder/v29-grosse-bildschirme.jpg)

**Befund.** Geprüft bei 1440, 1920, 2560 und 3840 Pixel Fensterbreite, alle Seiten der Variante 2. Überschriften, Texte, Knöpfe und Kartenhöhen hören bei rund 1900 Pixel auf zu wachsen (Obergrenzen in `clamp()`, feste Pixelwerte). Seitenrand und Raster wuchsen aber mit der Fensterbreite weiter (6 Prozent Rand, Spalten in Prozent). Bei 2560 Pixel wurden Karten dadurch breit und flach, bei 3840 Pixel wirkten Texte winzig: eine Überschrift von 108 Pixel stand in einer Spalte von 1961 Pixel, bei 1440 Pixel sind es 86 in 729.

**Vorbilder, gemessen bei 1440, 2560 und 3840 Pixel.**

| Seite | Verhalten |
|---|---|
| ERA Residence (Awwwards Site of the Day, era-residence.com) | Alles wächst mit: Grundgröße der Schrift genau 1 Prozent der Fensterbreite (14,4, 25,6 und 38,4 Pixel), Überschrift 173, 307 und 461 Pixel |
| Horizonte Village (Awwwards Site of the Day, horizonte-village.com) | Ebenso: Grundgröße 16, 28,4 und 42,7 Pixel |
| Apple (apple.com/at) | Größen bleiben fest (Überschrift 56 Pixel bei allen drei Breiten), der Inhalt steht mittig, der Rand wächst |
| Linear (linear.app) | Wie Apple: Überschrift 72 Pixel bei allen drei Breiten |

**Entscheidung: der Weg von Apple und Linear.** Ab 1920 Pixel Fensterbreite bleibt die Komposition genau so, wie sie bei 1920 Pixel aussieht, und steht mittig. Nur Flächen und Bilder, die bis zum Rand reichen (Startscreens, Bildband, Hintergründe), wachsen weiter, ihr Text sitzt auf dem Raster. Der Inhalt ist damit höchstens 1690 Pixel breit. Unter 1920 Pixel ändert sich nichts. Der Weg der beiden Awwwards-Seiten (alles wächst mit) wäre hier nur über eine Vergrößerung der ganzen Seite zu haben. Dabei rechnen Browser Maße unterschiedlich, die Abschnitte mit Scroll-Abläufen müssten auf echten Geräten geprüft werden, vor allem in Safari. Das ist als Ausbaustufe möglich, aber nicht ungeprüft.

**Technik.** Der Bau-Schritt stellt in Variante 2 bis 4 alle Angaben in Fensterbreite auf drei Größen um:

| Größe | Bedeutung |
|---|---|
| `--vw` | 1 Prozent der Fensterbreite, höchstens 19,2 Pixel (1 Prozent von 1920) |
| `--luft` | der zusätzliche Rand links und rechts ab 1920 Pixel (halbe Mehrbreite) |
| `--rand` | der Seitenrand des Rasters: 6 mal `--vw` plus `--luft` |

Unverändert bleiben Schriftgrößen in `clamp()` und Breiten in `min()` (eigene Obergrenzen), Breiten ab 100 Prozent der Fensterbreite, Höchstbreiten von Aufklappern und die Bildergalerie der Projektseite (sie liegt über dem ganzen Fenster). Mittig gesetzte Blöcke mit eigener Höchstbreite nutzen den Rand nur als Mindestabstand.

**Nachgezogen.**

| Stelle | Änderung |
|---|---|
| Navigation | wächst ab 1920 Pixel nicht mehr weiter (1840 Pixel), bleibt mittig. Vorher wuchs sie bis 2200 Pixel und stand über den Inhalt hinaus |
| Senkrechte Hilfslinien (`GridLines`) | stehen ab 1920 Pixel dort, wo sie bei 1920 stehen, mittig mit dem Inhalt |
| Sechs Abschnitte auf Makler, Bauträger und Story | hatten in Variante 2 noch 7 statt 6 Prozent Rand, weil die Vereinheitlichung (`einRand`, MP-17) sie übersah, wenn davor ein `clamp()` für den Abstand oben stand. Sie sitzen jetzt auf dem Raster. Das ist die einzige sichtbare Änderung unter 1920 Pixel (14 Pixel bei 1440) |
| Story am Handy mit reduzierter Bewegung | Der Abschnitt "Wir kannten dieselben Probleme" ragte 75 Pixel über den Bildschirm hinaus (drei feste Spalten). Jetzt zwei Spalten, der Text steht unter dem Namen. Nebenbei gefunden |

**Geprüft.** Bei 1440 Pixel Bildpunkt für Bildpunkt gegen den Stand davor: fünf von acht Seiten unverändert, auf Makler und Bauträger nur die Rand-Korrektur, auf der Startseite nur die laufende Tipp-Animation. Bei 1920, 2560 und 3840 Pixel haben Überschriften und Spalten auf allen Seiten dieselben Maße, nur der Rand wächst (115, 435 und 1075 Pixel). Handy: keine Überbreite, keine Fehler.

**Offen.**

1. Die Filme und Standbilder der Startscreens liegen in 1280 mal 720 Pixel vor. Bei 2560 Pixel werden sie auf das 1,9-Fache gezogen, bei 3840 Pixel auf das 2,9-Fache, und wirken weich. Gebraucht werden Fassungen mit mindestens 2560 Pixel Breite. Dasselbe gilt für das Gruppenbild der Story-Seite (1853 Pixel breit).
2. Bei 3840 Pixel (selten, nur 4K ohne Skalierung) stehen die Texte klein in sehr großen Startscreens. Möglich wäre, die Startscreens dort auf 2560 Pixel Breite zu begrenzen.
3. Die Objektseite `/projekt2` hat seit jeher eine eigene, schmalere Breite (1100 Pixel) und ist davon nicht betroffen. Die Vorlagen-Seite `/vorlagen2` ist nicht umgestellt.
4. Entscheidung von Daniel: Reicht der Weg von Apple, oder soll die Seite auf großen Bildschirmen mitwachsen wie die Awwwards-Vorbilder (dann mit Test auf echten Geräten).

Für die Plattform: eine größte Inhaltsbreite festlegen (hier 1690 Pixel bei 6 Prozent Rand von 1920) und den Seitenrand als eine Größe führen, die darüber mitwächst.

### MP-38 Projektkarte nach ausgezeichneten Vorbildern, Projekttitel, Einheiten einzeln in der Objektliste (Version 25)

Status: Entwurf, gebaut in den Varianten 2 bis 4, 01.12.2026. Vorschau: `/immobilien2?ansicht=liste&k=projekte` (Projektkarten), `/immobilien2?ansicht=liste&sort=preis-auf` (Einheiten zwischen den Objekten). Quelle: `ProjektKarte` in `projekt-neu.jsx`, `sUeberschrift`, `SKachel`, `SKarteWien` in `suche-neu.jsx`, Daten `suche-daten.jsx`.

**Anlass (Daniel, 01.12.2026):** Die rechte Seite der Projektkarten wirkt nicht clean, sie soll high end aussehen, Maßstab sind ausgezeichnete Seiten und nicht Portale. Nur beim ersten Projekt stimmt der Titel, die anderen lesen sich wie Titel einzelner Einheiten. Einzelne Einheiten sollen auch in der Objektliste stehen, zusätzlich zum Projekt.

**Vorbilder** (beide selbst angesehen):

| Seite | Auszeichnung | Was sie tut |
|---|---|---|
| ERA Residence, `era-residence.com/apartments` | Awwwards Site of the Day, 31.08.2026 | Titel "Apartments" und daneben die Zahl 25 in derselben großen Schrift. Je Wohnung ein Feld mit Haarlinie: winziges Etikett in Versalien ("Nº 011, Block B1"), darunter eine große Zeile ("3 Bed / 132 m²"). Filter als eine dünne Leiste |
| Horizonte Village, `horizonte-village.com/selection` | Awwwards Site of the Day, 16.03.2025 | "Villas available" mit der Zahl 23 als riesige Ziffer. Raster nur aus Haarlinien, je Villa "No. 1" als Etikett und eine große Zeile mit Zimmern und Fläche. Eine Farbe, viel Weißraum |

Gemeinsames Muster: nur zwei Schriftstufen (winzige Etiketten, eine große Zeile je Aussage), die verfügbare Stückzahl als große Ziffer neben dem Titel, Haarlinien statt gefüllter Felder, jede Einheit mit Nummer.

**Rechte Seite der Projektkarte, neu.**

| Zeile | Inhalt |
|---|---|
| Etiketten | Links "Projekt 01 / 04", rechts die Lage |
| Titel und Ziffer | Links der Titel, rechts die Zahl der freien Einheiten als große Ziffer (bis 112 Pixel). Darunter je ein Etikett: Art und Zimmer ("Wohnbau, 1 bis 5 Zimmer"), "Einheiten, alle frei" oder "frei von 27" |
| Eckdaten | Haarlinie, dann zwei Werte mit Etikett: Preis ("ab € 197.000") und Wohnfläche |
| Wohnungen | Die drei günstigsten freien Wohnungen, je eine Zeile zwischen Haarlinien: Top als Etikett, Zimmer und Fläche, Preis. Beim Überfahren einer Zeile blendet das große Bild links weich auf diese Wohnung über und nennt sie unten im Bild. Klick führt zur Einheit |
| Aktion | Eine Zeile "Projekt ansehen" mit rundem Pfeil, der beim Überfahren der Karte orange wird. Die ganze Karte führt zur Projektseite |

Entfallen sind der Balken für die Verfügbarkeit, die dritte Schriftgröße und die gemischte Ausrichtung der Spalten.

**Projekttitel.** Nur ein kurzer Name (bis 28 Zeichen) gilt als Projektname, zum Beispiel RUBAN. Drei von vier Projekten tragen als Namen eine Werbezeile ("Erstbezug in 1030 Wien: Ihr neues Zuhause wartet auf Sie!"), die sich wie der Titel einer Einheit liest. Sie wird nicht mehr als Titel gezeigt. Stattdessen steht Art und Bezirk ("Wohnbau in Landstraße"), in der Liste, auf den Karten und als Überschrift der Projektseite. Die Werbezeile bleibt auf der Projektseite als Unterzeile. **Für die Plattform: ein eigenes Feld für den kurzen Projektnamen (zum Beispiel die Adresse, "Schlachthausgasse 13"), getrennt von der Werbezeile.** Ich habe keine Namen erfunden, deshalb heißen die beiden Hietzinger Projekte derzeit gleich.

**Einheiten in der Objektliste.** Die 41 freien Einheiten der vier Projekte stehen jetzt auch einzeln in der Suche (zusammen 75 Kaufobjekte statt 34), direkt nach ihrem Projekt, und lassen sich wie jedes Objekt nach Preis, Zimmern, Fläche und Bezirk filtern und sortieren.

- Karte: wie die Objektkarte, mit dem Etikett "Im Projekt RUBAN" (ohne Namen nur "Im Projekt"), Preis, Art, Titel der Einheit, Fläche, Zimmer und Top. Die Ansprechperson ist die des Projekts. Klick führt zur Einheit.
- Lagekarte: Einheiten haben die Lage ihres Projekts. Es gibt einen Pin je Projekt, nicht einen Stapel. Fällt das Projekt selbst durch einen Filter (zum Beispiel "ab 3 Zimmer"), vertritt die günstigste passende Einheit das Projekt, mit "ab" vor dem Preis.
- Feed: zeigt weiter nur das Projekt, nicht jede Einheit, sonst kämen 17 fast gleiche Bilder hintereinander.
- Reservierte Einheiten stehen nur auf der Projektseite.
- Grenze: Für Einheiten liefert die Schnittstelle keine Merkmale (Balkon, Terrasse, Lift). Mit einem Ausstattungsfilter fallen sie deshalb heraus. **Für die Plattform: `features` auch für Einheiten in `projects[].properties` liefern.**
- Neue Objektart "Gewerbe" im Filter (zwei Geschäftslokale in RUBAN).

### MP-37 Kontaktkarte: nie schwarz, mit "Weitere Immobilien von ...", auch auf Projektseiten (Version 24)

Status: Entwurf, gebaut in den Varianten 2 bis 4, 01.12.2026. Vorschau: `/immobilien2?projekt=ruban`. Entschieden am 01.12.2026 (Daniel): Beige, die orange Fassung ist wieder entfernt. Quelle: `PKontakt` und `PWeitere` in `ui_kits/homepage/projekt-neu.jsx`.

**Anlass (Daniel, 01.12.2026, mit Bildschirmfoto der Karte "Kontaktdaten" auf der Live-Objektseite):** Die Karte soll keinen schwarzen Hintergrund haben, sondern Orange oder Beige. Die Liste "Weitere Immobilien von ..." aus dieser Karte soll es auch bei Projekten geben.

| Teil | Gestaltung |
|---|---|
| Fläche | Das UNIO Beige (`--paper-2`, #F0EDE6, dieselbe Fläche wie die hellen Abschnitte der Seite) als Standard, Rundung wie die Objektkarte, ohne Rahmen. Orange (`--signal`) als zweite Fassung. Schwarz gibt es nicht mehr. Berichtigt in Version 25: zuerst stand hier das dunklere `--paper-3`, das die Seite sonst nirgends als Fläche nutzt (Daniel: konsistent in den UNIO Farben bleiben) |
| Person | Etikett "Deine Ansprechperson", Foto oder Initialen (60 Pixel), Name einzeilig, Bezeichnung (Founder nur "Founder", Partner ihr Haus) |
| Knöpfe | Ein Hauptknopf (auf der Projektseite "Unterlagen anfordern"). Auf Beige ist er orange, auf Orange dunkel, damit er sich abhebt. Darunter "Anrufen" und "E-Mail" als helle Pillen statt als Textzeilen mit Adresse und Nummer |
| Website | Nur wenn die Person eine eigene Seite hat: helle Zeile "Website von Philipp Trattner", darunter die Adresse ohne https und www, rechts ein runder Pfeil |
| Weitere Immobilien | Überschrift "Weitere Immobilien von Johannes Lindner" (der Name bricht nicht um). Ein Eintrag: Bild links, Preis und Ort rechts. Ab zwei Einträgen: seitliche Reihe, zwei sichtbar, mit Pfeil rechts und nach dem ersten Schieben auch links, am Handy zum Wischen. Je Eintrag Bild, Preis ("ab" bei Projekten, "pro Monat" bei Miete), Ort, bei Projekten der Zusatz "Projekt". Die Reihe lässt sich nicht senkrecht verschieben |
| Daten | Alle anderen Einträge derselben Person aus der Suche. Im Entwurf über die Zuordnung der Detailseiten, auf der Plattform über `agents[]` (MP-01) |

**Für die Plattform.** Dieselbe Karte auf der Objektseite (`/property/{slug}`, heute schwarz) und auf der Projektseite (`/project/{slug}`, heute ohne die Liste). Auf der Objektseite heißt der Hauptknopf wie bisher.

**Entschieden (Daniel, 01.12.2026):** Die Karte ist beige, nicht orange. So bleibt Orange dem einen Hauptknopf vorbehalten. Die Zeilen der Tabelle zu Orange gelten nicht mehr.

### MP-36 Projektseite: Galerie zuerst, Einheiten als Preisliste, Projekte in der Suche (Version 23)

Status: Entwurf, gebaut in den Varianten 2 bis 4, 01.12.2026. Vorschau: `/immobilien2?ansicht=liste&k=projekte`, von dort jede Projektkarte, zum Beispiel `/immobilien2?projekt=ruban`. Quelle: `ui_kits/homepage/projekt-neu.jsx` (`ProjektSeite`, `ProjektKarte`), Daten `projekt-daten.jsx`. Auf der Plattform entspricht die Seite `/project/{slug}`.

**Anlass (Daniel, 01.12.2026, mit Bildschirmaufnahme):** Auf der Live-Projektseite steht vor der Galerie ein Block, der dort keinen Sinn ergibt, die Seite ist insgesamt ungewohnt geordnet.

**Was live heute passiert** (gemessen auf `/project/ruban`, 1440 Pixel breit):

| Reihenfolge live | Befund |
|---|---|
| 1 Pfad, Etiketten "Wohnbau" und "Aktiv", Titel, Kurztext, drei Zahlenfelder, rechts Übersichtskarte mit denselben Zahlen, Ansprechperson und Formular mit fünf Feldern | Alles vor dem ersten Bild. Die Zahlen stehen dreimal auf der Seite (Zahlenfelder, Übersichtskarte, "Auf einen Blick") |
| 2 Galerie | Erst nach rund 1.100 Pixeln. Bei drei Bildern bleiben zwei Felder des Bildrasters leer (Projekt Erstbezug 1030) |
| 3 Über das Projekt, Lage, Auf einen Blick | Text in einer Karte, daneben noch einmal die Zahlen |
| 4 Einheiten | 17 große Karten mit Bild, langem Titel und Beschreibung, drei je Reihe. Kein Filter, keine Sortierung, Vergleich nur durch Scrollen |
| 5 Umgebung | Vier Werte, danach jede Arztpraxis und jedes Lokal einzeln mit Link zu Google Maps |
| Länge | 8.756 Pixel am Schreibtisch, rund 18.800 am Handy |

**Vorbilder** (Scripted-Browsing dieser Plattformen ist in meiner Umgebung gesperrt, daher aus Suchergebnissen und veröffentlichten Analysen):

| Element | Vorbild | Quelle |
|---|---|---|
| Bilder zuerst, alle direkt erreichbar, am Handy Zähler | Baymard: Vorschaubilder statt Punkten, keine abgeschnittene Bildleiste | baymard.com/blog/always-use-thumbnails-additional-images, baymard.com/blog/truncating-product-gallery-thumbnails |
| Bildraster oben, Karte mit dem einen Knopf haftet rechts, am Handy Leiste unten | Airbnb, Objektseite | baymard.com/ecommerce-design-examples/41-product-page/19299-airbnb |
| Gebäudeseite: Zahl der freien Einheiten im Kopf, Einheiten als Liste mit Zimmern, Fläche, Preis | StreetEasy, Gebäudeseiten | streeteasy.com/building/one-manhattan-square |

**Neue Reihenfolge** (die eines Menschen, der ein Projekt prüft):

| Nr. | Abschnitt | Gestaltung |
|---|---|---|
| 1 | Galerie | Direkt unter der Navigation, darüber nur "Alle Projekte" und "Teilen". Schreibtisch: ein großes Bild auf acht Spalten, daneben zwei auf vier, Knopf "Alle 5 Bilder". Bei einem oder zwei Bildern passt sich das Raster an, es bleibt nie ein Feld leer. Handy: randlos zum Wischen mit Zähler "1 / 5". Klick öffnet die Bildansicht (Pfeile, Tasten, Wischen, Escape) |
| 2 | Kopf | Etikett "Projekt, Wohnbau", Name (kurze Namen groß, lange Titel kleiner und ausgeglichen umbrochen, nie abgeschnitten), Lage, Kurztext |
| 3 | Eckdaten | Eine Zeile zwischen zwei Haarlinien, jede Zahl genau einmal: Preisrahmen, Einheiten (mit "13 frei, 3 reserviert"), Wohnfläche (mit Zimmern) |
| 4 | Einheiten | Preisliste statt Karten: eine Zeile je Einheit mit kleinem Bild, Top, Zimmer, Fläche, Preis, Status. Filter nach Zimmern mit Zahl, Gewerbe eigens. Sortieren über die Spaltenköpfe, am Handy über ein Auswahlfeld. Acht Zeilen, dann "Alle 17 Einheiten zeigen". Reservierte Einheiten bleiben sichtbar und gedämpft. Jede Zeile führt zur Einheit |
| 5 | Über das Projekt | Zwei Absätze, der Rest über "Weiterlesen" (steht trotzdem im Quelltext). Merkmale als zweispaltige Liste |
| 6 | Lage | Text, Karte mit Kreis von 500 Metern (nur mit Zustimmung "Externe Karten"), die vier Umgebungswerte, darunter je Gruppe nur Anzahl und nächste Entfernung ("Gastronomie, 8 Orte, unter 100 m") statt der Einzelliste |
| 7 | Weitere Projekte | Drei Karten, am Handy als seitliche Reihe |
| fix | Ansprechperson (Fläche und Liste seit Version 24 nach MP-37) | Schreibtisch: eine Karte in den rechten vier Spalten, sie haftet beim Scrollen. Foto, Name, Bezeichnung (Founder nur "Founder"), ein Knopf "Unterlagen anfordern", darunter "Anrufen" und "E-Mail". Handy: dieselbe Karte nach den Eckdaten, dazu unten eine feste Leiste mit "ab € 197.000", "17 von 17 frei" und "Anfragen" |
| auf Wunsch | Anfrage | Blatt von rechts, am Handy von unten. Dieselben Pflichtfelder wie live (Anrede, Vorname, Nachname, E-Mail, Telefon), Hinweistext der Plattform in Du-Form. In der Vorschau wird nichts versendet, das steht nach dem Absenden auch da |

Die Seite ist damit bei RUBAN 5.172 statt 8.756 Pixel lang (Schreibtisch) und 5.802 statt rund 18.800 (Handy), ohne dass eine Information fehlt außer der Einzelliste der Orte.

**Projekte in der Suche.**

- Der Satz über der Liste zählte Projekte als Objekte und nannte als Preisspanne nur die Ab-Preise ("4 Objekte, Kaufpreise von € 197.000 bis € 357.000"). Neu: "4 Projekte zum Kauf in 3 Wiener Bezirken. Zusammen 55 Einheiten, 41 davon frei. Kaufpreise von € 197.000 bis € 3.250.000." Auch der Zähler neben "Kaufen, Mieten" sagt dann "4 Projekte".
- Thema "Projekte" in der Liste (rechte Seite der Karte seit Version 25 neu, siehe MP-38): jedes Projekt als breite Karte (`ProjektKarte`). Links das Bild mit Status, Zahl der Bilder und Ansprechperson oben rechts, rechts Lage, Name, Preisrahmen, ein Balken für frei und reserviert, die drei günstigsten freien Wohnungen als Zeilen (direkt zur Einheit) und "Alle 17 Einheiten ansehen". Die ganze Karte führt zur Projektseite.
- In gemischten Ergebnissen und in der Kartenansicht bleibt die normale Objektkarte, mit "ab"-Preis, Einheiten, freien Einheiten und Wohnflächen. Das Wort "Projekt" steht nur noch einmal (im Bild), daneben die Art ("Wohnbau").
- Strukturierte Daten: Liste weiter als `ItemList`, die Projektseite als `ApartmentComplex` mit `AggregateOffer` (Preisrahmen, Zahl der freien Einheiten) und den Einheiten unter `containsPlace`.

**Für die Plattform.**

1. Reihenfolge der Abschnitte auf `/project/{slug}` wie oben, Zahlen nur einmal.
2. Bildraster ohne leere Felder (1, 2 oder ab 3 Bilder).
3. Einheiten als Liste mit Filter und Sortierung. Die Daten liefert `/api/listing/search` schon mit (`properties[]` mit `unitNumber`, `rooms`, `areaSqm`, `price.price`, `marketingStatus`, `coverMedia`). Verkaufte Einheiten fehlen dort (27 gesamt, 16 geliefert), daher der Satz "Hier stehen die, die gerade im Verkauf sind".
4. Die Anrede im Formular ist im Entwurf "Frau, Herr, Keine Angabe". Bitte mit den Werten des Auswahlfelds der Plattform abgleichen.
5. Titel der Einheiten: zwei Projekte geben jeder Einheit den Projekttitel. Der Entwurf zeigt den Titel einer Einheit nur, wenn er sich vom Projekt unterscheidet.

### MP-35 Cookie-Hinweis im UNIO Design, Firmierung, Einladung auf der Partner-Seite (Version 22)

Status: gebaut in den Varianten 2 bis 4, 01.12.2026. Quelle: `CookieHinweis`, `KarteGesperrt`, `useCookies` in `ui_kits/homepage/site-shared.jsx`.

**Cookie-Hinweis.** Inhalt und Kategorien wie heute auf der Plattform (Technisch notwendig, Präferenzen, Statistik, Externe Karten, Marketing inaktiv, Gültigkeit 180 Tage), Form im UNIO Design:

| Teil | Gestaltung |
|---|---|
| Erste Ebene | Karte unten links (468 Pixel breit, Rundung 24, helle Fläche mit Haarlinie und weichem Schatten), am Handy als Blatt von unten. Überschrift "Cookies auf unio.at", ein Absatz, darunter "Alle ablehnen" und "Alle akzeptieren" nebeneinander in exakt gleicher Größe (Designsystem-Knöpfe, ghost und solid, keine Akzentfarbe, damit keine Wahl bevorzugt wird). Darunter "Einstellungen" als Textlink, rechts Datenschutzerklärung und Impressum. Kein Abdunkeln, die Seite bleibt bedienbar |
| Zweite Ebene | Dialog "Cookie-Einstellungen" (600 Pixel, am Handy Blatt von unten): je Kategorie Titel, ein Satz und ein Schalter aus dem Designsystem, feste Kategorien mit Etikett "Immer aktiv" und "Inaktiv". Unten "Alle ablehnen" und "Auswahl speichern", wieder gleich groß. Schließen mit Kreuz, Escape oder Klick daneben |
| Fußzeile | "Cookie-Einstellungen" neben Impressum, Datenschutz, AGB öffnet die zweite Ebene |
| Anrede | Du, wie auf der ganzen Website. Die Plattform schreibt heute Sie: bitte einheitlich entscheiden |
| Firmierung | In der zweiten Ebene steht "Verantwortlich: UNIO-VERSE GmbH, Kärntner Straße 12/6-9, 1010 Wien" (laut Impressum, FN 678047 d). Im Repo steht an anderer Stelle noch "Real Unio GmbH" (Fußzeile der Dashboard-Bausteine im Designsystem-Bundle, LinkedIn-Adresse). Auf den Website-Seiten wird das nicht angezeigt, sollte aber bereinigt werden |

Wirkung in der Vorschau: Die Wahl liegt in `localStorage` (`unio_cookie_v1`, 180 Tage). "Externe Karten" schaltet die Lagekarten frei. Ohne Freigabe steht an ihrer Stelle der Platzhalter `KarteGesperrt` mit "Karte laden?" und einem Knopf (Zwei-Klick-Lösung), auch im Feed. "Präferenzen" entscheidet, ob das Gedächtnis des Feeds dauerhaft gespeichert wird, sonst gilt es nur bis zum Schließen des Fensters. Statistik und Marketing haben in der Vorschau keine Wirkung. Die statische Seite `/projekt2` und die geschützten UX-Vorschauen laden den Hinweis nicht.

**Einladung auf `/partner2`.** Die orange Fläche "Dein Platz im CIRCLE." war als flaches Band mit kleinem Etikett formatiert. Neu: Füllt sie die ganze Reihe, steht links Etikett, Aussage und ein Satz, rechts der Designsystem-Knopf "Jetzt bewerben", beides auf einer Linie. Füllt sie nur ein oder zwei Plätze, bleibt sie eine Karte mit Pluszeichen. Unter 1100 Pixel hat das Raster drei statt vier Spalten, damit kein Name abgeschnitten wird.

### MP-34 Suche: Makler im Objektbild, Liste als Kartenraster, Feed mit Lage und nativer Handy-Fassung (Version 21)

**Nachtrag Version 21a (01.12.2026).**

- Der Preis pro m² wird nirgends mehr gezeigt (Vorgabe Daniel): nicht auf den Karten, nicht im Feed, nicht als Sortierung. Die Abschnitte MP-32 und MP-33 nennen ihn noch, das gilt nicht mehr.
- Feed und Detailseite: Der ganze Textblock im Bild (Preis, Bezeichnung, Eckdaten, Pille "Objekt ansehen") ist ein Link auf die Detailseite. Am Handy öffnet sie im selben Fenster, am Desktop in einem neuen Reiter, dort auch über den Knopf rechts und die Enter-Taste. Wer zurückkommt, landet wieder beim selben Objekt (Position in `sessionStorage`, Schlüssel `unio_feed_pos`). Das Öffnen zählt einmal je Objekt als Interesse.

Status: Entwurf, gebaut auf `/immobilien2` (auch `/immobilien3`, `/immobilien4`), 01.12.2026. Quelle: `ui_kits/homepage/suche-neu.jsx`, Daten `suche-daten.jsx`.

**Makler oben rechts im Objektbild.** Jede Objektkarte (Karte, Liste) und der Feed zeigen den Makler als Kreis oben rechts im Bild (Baustein `MaklerMarke`, Name fährt beim Überfahren aus, Klick führt auf die Maklerseite). Die Zuordnung ist echt: Sie stammt aus dem Feld "Kontaktdaten" der jeweiligen Detailseite auf app.unio.at, weil die Such-Schnittstelle `agents: []` weiterhin leer liefert. 36 von 37 Einträgen haben so einen Makler, nur ein Objekt nennt live keinen. Berichtigt in Version 23: Projekte nennen ihre Person unter "Ihre Ansprechperson" (nicht unter "Kontaktdaten"), das hatte ich zuerst übersehen. RUBAN: Johannes Lindner, Erstbezug 1030: Philipp Trattner, die beiden Hietzinger Projekte: Laurenz Horn. Sieben Makler stehen in `MAKLER_DB` (mit Foto), drei weitere (David Schorr, Laurenz Horn, Amy Agboatwala) erscheinen als Kreis mit Initialen. **Für die Plattform: `agents[]` in `/api/listing/search` befüllen (MP-01), dann braucht es den Umweg über die Detailseite nicht.**

**Kauf und Miete.** Die Live-Suche hat auch drei Mietobjekte, der Entwurf lädt jetzt beide. Umschalter "Kaufen, Mieten" mit Zahl am Anfang der Zeile unter der Leiste (`?typ=miete`). Preisfilter und Verteilung beziehen sich auf die gewählte Art, bei Miete auf die Gesamtmiete brutto pro Monat. Karten tragen "Zum Verkauf" oder "Zur Miete".

**Liste als Kartenraster** (ersetzt die Tabelle aus MP-33, Vorgabe Daniel nach dem Muster der Live-Liste): drei Spalten, darunter zwei und eine. Je Objekt eine Karte in der Form der Objektkarte der Startseite: Bild mit Status links oben und Makler rechts oben, Preis und Art, Originaltitel als Überschrift (`h3`, höchstens zwei Zeilen), Lage mit Bezirk, Eckdaten (Fläche, Zimmer, Baujahr). Im Quelltext eine geordnete Liste (`ol`, `li`, `article`), darüber der Satz mit Anzahl, Bezirken, Preis- und Flächenspanne und Stand, dazu `ItemList` nach schema.org, jetzt mit Makler (`offeredBy`) und Kauf oder Miete (`businessFunction`). Dieselbe Karte nutzt auch die Ansicht "Karte" (zwei Spalten neben der Lagekarte).

**Feed am Desktop, linke Spalte.** Der Hinweis "Lernt mit jedem Objekt" und die Interessen-Balken sind entfernt (die Lern-Logik läuft unverändert weiter). Stattdessen:

| Block | Inhalt |
|---|---|
| Lage | Bezirk groß, darunter eine dunkle Karte, die beim Weiterscrollen zum nächsten Objekt fliegt. Kreis mit 500 Metern, so genau gibt die Plattform die Lage an |
| Preis im Vergleich | Verteilung aller Objekte derselben Art, der Balken dieses Objekts in Orange. Satz "Günstiger als 7 von 32 anderen Objekten", darunter die Preisspanne aller Objekte. Alles im Browser aus den echten Daten gerechnet |
| Gemerkt | Die letzten fünf gemerkten Objekte als kleine Bilder, Klick öffnet die Detailseite |

Rechts zusätzlich "Dein Makler" mit Kreis und Name.

**Feed am Handy, nativ.** Vollflächig, kein eigener Kopf. Oben bleibt die Navigation der Seite sichtbar und bedienbar (Menü öffnet über dem Feed). Rechts am Rand der Makler als Kreis, darunter Merken, Weniger davon, Link kopieren. Unten links Preis, Bezeichnung, Eckdaten, Originaltitel und "Objekt ansehen". Am unteren Rand eine Leiste wie in Feed-Apps: Karte, Liste, Feed, Filter.

### MP-33 Suche: eine Filterleiste, drei Ansichten, lernender Feed (Version 20)

Status: Entwurf, gebaut auf `/immobilien2` (auch `/immobilien3`, `/immobilien4`), 01.12.2026, ersetzt die Leiste und den Titel aus MP-32. Quelle: `ui_kits/homepage/suche-neu.jsx`.

**Rückmeldung Daniel und Umsetzung.**

| Rückmeldung | Umsetzung |
|---|---|
| Titel nicht "Immobilien in Wien" | Titel "Immobilien." |
| Mehr Weißraum | Mehr Abstand über dem Titel, zwischen Titel und Leiste, zwischen Leiste und Treffern, zwischen den Kartenreihen (48 statt 36 Pixel) |
| Objekte tauchen zwischen Navigation und Filter wieder auf, wirkt wie ein Fehler | Über der haftenden Leiste liegt eine deckende Fläche. Beim Scrollen nach unten gleitet die Navigation weg und die Leiste rückt ganz nach oben, es steht nur noch eine Ebene im Bild. Beim Scrollen nach oben kommt die Navigation zurück (Attribut `data-sitenav` an der Navigation, Klasse `u-nav-weg` am Dokument) |
| Verschieden große Pillen, drei Ebenen | Eine Leiste in der Form der Navigation (Rundung 16, Höhe 64), Segmente auf dem Seitenraster: Wo (3 Spalten), Objektart (2), Budget (2), Mehr Filter (2), Ansicht (3). Die Schnellfilter sind keine eigene Ebene mehr, sie stehen zusammen mit den aktiven Filtern in der Zeile der Trefferzahl. Rundungen jetzt einheitlich: 16 für Leisten, 12 für Segmente, rund nur für Chips |
| Strukturierte Liste ohne Karte, wählbar | Ansicht "Liste": echte Tabelle (`table`, Kopfzeile, eine Zeile je Objekt) mit Bild, Kurzbezeichnung, Originaltitel, Lage, Zimmer, Fläche, Preis pro m², Preis. Sortieren über die Spaltenköpfe. Darüber ein Satz mit Anzahl, Bezirken, Preis- und Flächenspanne und Stand. Dazu strukturierte Daten `ItemList` nach schema.org im Quelltext (je Objekt Art, Adresse, Fläche, Zimmer, Angebot mit Preis) |
| Reel-Funktion als dritte Art zu scrollen, lernt mit | Ansicht "Feed": ein Objekt je Bildschirm, senkrecht einrastend, Bilder laufen wie eine Story durch (bis zu fünf je Objekt von der Detailseite) |
| Zwischen den Darstellungen wählen | Umschalter Karte, Liste, Feed rechts in der Leiste, am Handy schwebend unten. Die Wahl steht in der Adresse (`?ansicht=liste`, `?ansicht=feed`) |

**Logik des Feeds** (übernommen und erweitert aus dem Explore-Prototyp `ui_kits/explore2`):

- Jedes Objekt hat Merkmale: Art, Bezirk, Ausstattung, Zimmerklasse, Preisklasse (bis 300.000, bis 700.000, darüber), Baualter.
- Signale ändern das Gewicht aller Merkmale des Objekts: Herz +3, Details geöffnet +2, länger als 5 Sekunden angesehen +1, in unter 1,5 Sekunden weitergescrollt -0,5, "Weniger davon" -3. Gewichte sind auf -6 bis 12 begrenzt.
- Das nächste Objekt ist das noch nicht gezeigte mit der höchsten Summe seiner Merkmal-Gewichte (geteilt durch die Wurzel der Merkmal-Anzahl, damit Objekte mit vielen Merkmalen nicht bevorzugt werden). Es wird immer nur ein Objekt vorausgeplant, ein Signal wirkt also sofort auf das nächste.
- Jeder vierte Platz zeigt bewusst etwas, dessen Merkmale bisher am seltensten vorkamen ("Zum Entdecken"), damit der Feed nicht einseitig wird. Ohne Signale läuft der ganze Feed so.
- Am Objekt steht der Grund ("Mehr davon: Dachgeschoss"). Links zeigt "Dein Feed" die stärksten Interessen als Balken, mit "Feed neu starten".
- Der Feed respektiert die gesetzten Filter. Gespeichert wird nur im Browser (`localStorage`, Schlüssel `unio_feed_v1`), nichts geht an einen Server.

**Für die Plattform.**

- Die Liste braucht eine eigene, vom Server gerenderte Adresse (zum Beispiel `/immobilien/liste` oder je Bezirk `/immobilien/1130-hietzing`), sonst sehen Suchmaschinen und KI-Dienste sie nicht verlässlich. Im Entwurf wird sie im Browser erzeugt, die strukturierten Daten stehen aber schon im vorgerenderten Quelltext der Seite.
- Der Feed kann die Signale später an die Plattform melden (angemeldete Nutzer), dann lernt er geräteübergreifend und LENS sieht, welche Merkmale gefragt sind.
- Bilder laufen im Entwurf über den Bild-Optimierer der Plattform (`/_next/image`), nicht über die Originale.

### MP-32 Neue Immobilien-Suche mit Filtern (Version 19)

Status: Entwurf, gebaut auf `/immobilien2` (auch `/immobilien3`, `/immobilien4`), 01.12.2026, bisherige Variante-2-Suche unter `/immobilien2?suche=alt`

**Ausgangslage live (`app.unio.at/listing`).** Links eine Formularspalte (Kaufen oder Mieten, Ort, Objekttyp als Auswahl, Preis von und bis als freie Felder, Zimmer mindestens, Fläche von und bis), in der Mitte die Google-Karte mit Preis-Pins und Sammel-Pin, rechts zwei Kartenspalten, Sortierung "Neueste". Am Handy öffnet "Filter" ein Blatt mit "34 Ergebnisse anzeigen". Funktional, aber formularlastig: Man sieht nicht, wo die Preise liegen, keine Schnellfilter, keine Zahlen an den Optionen, man kann in leere Ergebnisse laufen.

**Daten.** Der Entwurf nutzt die echten Objekte der Live-Suche (öffentliche Schnittstelle `/api/listing/search`, Stand 01.12.2026, 30 Objekte und 4 Projekte), als Datei `ui_kits/homepage/suche-daten.jsx`. Merkmale abgeleitet aus `balcony`, `terrace`, `loggia`, `garden`, `parkingSpace`, `cooling` und dem Eintrag Aufzug in `additionalFeatures`. Im Betrieb kommen die Daten direkt aus der Schnittstelle. Links führen auf die echten Detailseiten (`/property/{slug}`, `/project/{slug}`).

**Aufbau** (`ui_kits/homepage/suche-neu.jsx`):

| Teil | Verhalten | Vorbild |
|---|---|---|
| Suchleiste | Drei Felder in einer Pille: Wo (freie Eingabe mit Bezirks-Vorschlägen und Zahl), Objektart (Fenster mit Kacheln, Bild aus echtem Objekt, Trefferzahl), Budget (Fenster mit Preisverteilung). Rechts "Filter" mit Zahl der aktiven Filter. Bleibt beim Scrollen oben stehen, mit festem Grund und feiner Linie | Airbnb, Zillow |
| Schnellfilter | Reihe mit Bild und Zahl: Neu, Projekte, Mit Freifläche, Mit Garten, Dachgeschoss und Penthouse, Altbau, Neubau, Ab 4 Zimmern, Bis 2 Zimmer. Optionen ohne Treffer verschwinden | Airbnb |
| Preis und Fläche | Verteilung als Balken über dem Regler (Wurzel-Maßstab, damit die vielen Objekte unter 1 Mio nicht in einem Balken landen), Balken im gewählten Bereich orange, zwei Felder darunter nehmen auch "800k", "1,2 Mio" oder "1.200.000" | Airbnb |
| Zahlen an allen Optionen | Jede Option zeigt, wie viele Treffer sie mit den übrigen Filtern bringt. Optionen mit null sind gedämpft und nicht wählbar, es gibt keine Sackgassen | Facettensuche, Baymard |
| Filterblatt | Desktop von rechts, Handy von unten. Preis, Zimmer (Egal, 1+ bis 5+), Wohnfläche, Objektart, Bezirk, Außenbereich und Ausstattung, Baujahr. Unten "Alles zurücksetzen" und "12 Objekte anzeigen", die Zahl läuft beim Ändern mit | Airbnb |
| Aktive Filter | Chips mit Kreuz unter der Leiste, "Alle entfernen" ab zwei Filtern, daneben die Trefferzahl | Linear |
| Karte | Preis-Pins ("579 Tsd.", Projekte mit "ab" und orangem Rand). Pins, die näher als 54 Pixel liegen, werden zu "6 Objekte", Klick zoomt hinein. Nach jedem Filtern zoomt die Karte auf die Treffer. Karte in der Liste überfahren hebt den Pin hervor, Pin anklicken springt zur Karte | Airbnb, Zillow |
| Ergebniskarte | Bild 4:3, darunter Preis zuerst, daneben Preis pro m² (aus echten Werten berechnet), dann "Dachgeschoss in Hietzing", dann Fläche, Zimmer, PLZ. Projekte mit Einheiten und freien Einheiten. Die Original-Titel (oft in Großbuchstaben) stehen im Tooltip | Rightmove, Zillow |
| Keine Treffer | "Kein Objekt passt zu dieser Suche." mit bis zu drei Vorschlägen, welcher Filter zu lösen ist, samt Zahl ("Ohne Zimmerzahl 2") | Airbnb |
| Teilen | Alle Filter stehen in der Adresse (`?preis=200000-800000&zi=3&bez=1130,1190&m=Garten&sort=preis-auf`), "Suche teilen" kopiert den Link | |
| Bewegung | Karten gleiten beim Filtern an ihren neuen Platz, Fenster und Blatt gleiten ein, die Zahl läuft. Bei reduzierter Bewegung alles ohne Animation | |
| Handy | Leiste aus Wo und Filter-Knopf, Schnellfilter zum Wischen, Umschalter "Karte" und "Liste" unten mittig | Airbnb |

Störer: "Du willst verkaufen?" nach dem 4. Treffer (ab 7 Treffern), "Zuerst bei UNIO" nach dem 9. (ab 12).

**Für die Plattform.** Die Facetten-Zahlen braucht die Schnittstelle als Rückgabe (je Option die Anzahl bei den übrigen Filtern), sonst müsste der Browser alle Objekte laden. Die Verteilung für Preis und Fläche ebenso (Balken je Bereich). Kaufen und Mieten: der Entwurf zeigt nur Kauf, weil die Daten nur Kauf enthalten.

### MP-31 Zurückgenommen, Hero ohne Durchblitzen, Variante 4 (Version 18)

Status: umgesetzt, 23.11.2026

**Zurückgenommen.** Die verkürzten Bewegungsdauern aus MP-30 (180, 560 und 420 ms) und der stärkere Knopf-Druck (0,96) sind wieder raus. Laut Daniel liefen damit das Laufband im Abschnitt "Marke" der CIRCLE-Seite und der Reiterwechsel der Produkt-Karten auf der Startseite schlechter. Es gelten wieder 450, 800 und 1100 ms aus `tokens/materials.css`. Alles andere aus MP-30 bleibt (Klickflächen, Rütteln bei Fehlern, Suche, leerer Zustand, Karte).

**Kein Durchblitzen im Hero.** Feststehende Heroes (Bauträger und Story mit Film, CIRCLE-Seite, Bauträger "Bisher") werden unsichtbar, sobald der nächste Abschnitt sie ganz verdeckt, und ihr Film pausiert (`useHeroVerdeckt` in `site-shared.jsx`). Vorher lief der Film verdeckt weiter, Safari zeichnet ihn dann beim Scrollen gelegentlich kurz über den Inhalt. Außerdem:
- Variante 3 nutzt für die ruhigere Startscreen-Fassung dasselbe Standbild wie die schnelle, damit das vorgerenderte Bild beim Laden nicht getauscht wird.
- Wird per Adresse ein anderer Hero gewählt (`?hero=alt` usw.), bleibt der vorgerenderte Inhalt unsichtbar, bis die Seite den gewählten Hero gezeichnet hat (Klasse `u-hero-anders`, höchstens 3 Sekunden). Vorher blitzte kurz der voreingestellte Hero auf.

**Variante 4** (`/4`, `/makler4`, `/bautraeger4`, `/immobilien4`, `/story4` usw.): Bewegung der ruhigen Filme aus Variante 2, Farben und Lichtstimmung aus Variante 3. Die Filme `leb-<name>-warm` sind die Filme aus Variante 2, Bild für Bild gleich, per Farbabgleich (Kurven je Kanal, abgeleitet aus den Bildern der Variante 3, dazu leichte Vignette und Korn) warm eingefärbt. Gilt für Startscreens und Störer. Entsteht wie Variante 3 automatisch im Bau-Schritt aus Variante 2 (`window.UNIO_FILM = "warm"`).

### MP-30 Bewegung und Bedienung nach "20 Principles of UX & Animation" (Version 17)

Status: umgesetzt in Variante 2 und 3, Grundlage: Video von Daniel vom 23.11.2026 (charles.unemployed, "20 Principles of UX & Animation")

| Prinzip | Befund | Umsetzung |
|---|---|---|
| Snappy timing (UI unter 300 ms) | Kürzeste Bewegungsdauer im System 450 ms, sonst 800 und 1100 ms | Variante 2 und 3: `--dur-fast` 180 ms (Hover, Druck, Fokus), `--dur-base` 560 ms (Einblenden), `--dur-slow` 420 ms (Bild-Zoom) |
| Anticipation, Squash | Knopf gab beim Drücken kaum nach (0,985) | Knopf gibt auf 0,96 nach, in 180 ms |
| Fitts, größere Klickflächen (mind. 44 Pixel) | Navigation 20 Pixel hoch, Fuß 16 bis 18, kleine Knöpfe 30, Logo 18, Social-Icons 17, Kartenzoom 30 | Unsichtbare Klickfläche rund um Links in Navigation und Fuß, Logo, Partner-Link (`.u-ziel`), Knöpfe (7 Pixel rundum), Makler-Kreis (`.u-ziel-rund`), Filterfelder und Kartenzoom 44 Pixel. Sichtbar bleibt alles gleich. Gemessen: auf Startseite, Story, Kontakt, Partner keine zu kleine Fläche mehr |
| Exaggerated feedback | Fehlerhinweise erschienen still | Alles mit `role="alert"` erscheint mit einem kurzen Rütteln (360 ms), bei reduzierter Bewegung ohne |
| Postel's law | Suche fand nur exakte Teilstrings | Suche ignoriert Groß und klein, Umlaute (ä, ae, a), ß und ss, Satzzeichen, Reihenfolge und Mehrzahl: "1170 terrasse", "Gärten", "Maxingstrasse" finden ihr Objekt |
| Jakob's law | Knopf im Suchfeld hieß "Zur App" und sprang weg | Knopf heißt "Suchen" und führt zu den Treffern, Enter ebenso. Der Weg in die App steht unter der Liste. Die ganze Suchleiste setzt den Cursor ins Feld |
| Frequency of use | Trefferkarten blendeten bei jedem Filtern neu ein | Trefferliste ohne Einblenden |
| Doherty threshold | Suche filtert sofort, Formulare zeigen sofort "Wird gesendet" | erfüllt, keine Änderung |
| Miller's law | Zahlen schon gruppiert ("48 200", "€ 1,85 Mio"), Telefonnummer nur im Anruf-Link | erfüllt |
| Staging, Slow in and out, Follow through | Startscreens: Poster zuerst, Film blendet weich ein, Übergänge mit Abbrems-Kurve | erfüllt. Ein gestaffeltes Einblenden der Hero-Texte habe ich bewusst nicht gebaut, weil der vorgerenderte Text sonst kurz verschwindet und wieder erscheint |
| Squash and stretch, Arcs, 3D, Secondary action | betreffen vor allem Illustration und Spiele | keine Änderung nötig |

Technik: Stilblock `BEWEGUNG_STIL` in `build/build.mjs`, nur für die Homepage-Seiten der Varianten 2 und 3. Tolerante Suche in `page-immobilien.jsx` (`norm`, `flach`, `passt`). Für die Plattform: dieselben Dauern als Token, Klickflächen über Pseudo-Elemente oder Padding, dieselbe Normalisierung in der Suche von `/listing`.

**Ruhigere Startscreen-Filme in Variante 3.** Nachtrag Version 26 (01.12.2026): Daniel hat sich für die schnelle Fassung als Standard entschieden, die ruhigere bleibt über `?hero=langsam` (der sichtbare Umschalter ist seit Version 26a entfernt). Ursprünglicher Stand: Die schnellen Filme wirkten im Startscreen hektisch. Neu: `leb-fruehling-langsam`, `leb-herbst-langsam`, `leb-cafe-langsam` (gleiche Szene und gleicher Stil, 7,2 Sekunden Schleife statt 4,4, nur zwei bis drei Passanten im Schritttempo). Gemessene Bildunruhe: ein Viertel bis ein Fünftel der schnellen Fassung. Variante 3 zeigt sie in den Startscreens voreingestellt ("Ruhiger"), die schnelle Fassung bleibt über den Umschalter ("Schnell", `?hero=schnell`) erreichbar. Störer und übrige Elemente zeigen weiter die schnelle Fassung.

**Ergänzung aus vier weiteren Reels (Version 17a, 23.11.2026).** Daniel hat vier Reels desselben Autors nachgereicht. Ausgewertet wurden die Beschreibungen: "Design terms" (Dfh24cUh4KF) und "Age picker" (DfPruJSxggG) vollständig, "Unslop" (DfcssAvBG7L) enthält nur einen Satz ohne Inhalt, das vierte Reel (DfSbDWhR2bi) war von Instagram gesperrt. Die Videos selbst konnten nicht geladen werden.

| Prinzip | Umsetzung in Variante 2 und 3 |
|---|---|
| Orphan (einzelnes Wort oder Zeile am Absatzende) | Absätze mit `text-wrap: pretty`, Überschriften mit `text-wrap: balance` |
| Tinted neutral | Palette war schon warm getönt. Schatten und Verläufe aus reinem Schwarz (`rgba(0,0,0,…)`, 33 Stellen in Seiten und Designsystem) nehmen im Bau-Schritt den Tintenton `rgba(11,10,9,…)` an. Die Karte ist warm-grau getönt (`.u-kacheln`) |
| Skeleton screen | Bildfläche der Objektkarte zeigt beim Laden eine warme Fläche (`--paper-2`) in voller Höhe, nichts springt. Filme hatten schon ein Standbild |
| Ease-out für Eintretendes | war schon so (`--ease-unio`), neue Bewegungen nutzen dieselbe Kurve |
| Empty state | Suche ohne Treffer: eigene Fläche "Kein Objekt passt zu dieser Suche." mit "Alle Objekte zeigen" und "Suche beschreiben" statt einer grauen Textzeile |
| Object constancy, nur das Geänderte bewegen | Beim Filtern gleiten die verbleibenden Karten an ihren neuen Platz (260 ms), neue blenden kurz auf (200 ms), der Rest bleibt stehen. Umsetzung als FLIP mit `element.animate` in `page-immobilien.jsx` |
| Tabular figures | Etiketten (Outfit) mit gleich breiten Ziffern, damit "11 von 11 Objekten" beim Filtern nicht wackelt. Power Grotesk hat keine gleich breiten Ziffern, die großen Zahlen bleiben proportional |
| Visual cues, Fitts | siehe oben: Hover-Zustände an Karten und Kreisen bestehen, Klickflächen vergrößert, der Fokusrahmen liegt um die ganze Suchleiste |
| Von Restorff (eine Akzentfarbe) | Orange bleibt Handlungen vorbehalten. Hinweis: die orange Störer-Karte in der Suche war Daniels Wunsch und ist bewusst die einzige Ausnahme |
| Snapping, Inertia, Natural mapping | Reihen zum Schieben rasten ein, Pfeile zeigen in Bewegungsrichtung, keine Änderung |

**Karte.** CARTO liefert seit November 2026 ohne Schlüssel nur noch "API key required". Variante 2 und 3 nutzen deshalb für die Vorschau OpenStreetMap, warm-grau getönt. Variante 1 hat das Problem weiterhin. Für den Betrieb einen Kartenanbieter mit Schlüssel nehmen (CARTO, MapTiler oder Stadia), die OSM-Kacheln sind nur für geringe Last gedacht.

### MP-29 Schriften: nur Marken-Schriften, eigene Symbol-Schrift (Version 16)

Status: umgesetzt in Variante 2 und 3, geprüft am 22.11.2026

**Prüfung.** Daniel wollte wissen, ob irgendwo Claude- oder Anthropic-Schriften verwendet werden. Ergebnis: nein. Im Repo liegen nur Power Grotesk (`assets/fonts/PowerGrotesk-*`), Outfit (`assets/fonts/outfit/`) und eine alte, nicht mehr eingebundene JetBrains Mono. Keine Styrene, Tiempos, Copernicus, Anthropic Sans/Serif oder ähnliches, auch nicht über Google Fonts oder andere externe Quellen. Gemessen wurde im Browser über Chrome (`CSS.getPlatformFontsForNode`), welche Schrift je Textstelle wirklich gezeichnet wird: 32 Seitenzustände von Variante 2 und 3, rund 131.000 Zeichen.

**Befund.** 99,8 Prozent der Zeichen erschienen in Power Grotesk und Outfit. Der Rest waren einzelne Symbole, die beide Marken-Schriften nicht enthalten (✓ ✕ ▾ ✦ ♥ ▶ ▷ ⟳ ✳ und das Minuszeichen), dazu Knöpfe ohne Schriftangabe und die Kartensteuerung von Leaflet. Diese zeichnete der Browser mit der jeweiligen Systemschrift, also auf jedem Gerät anders.

**Lösung.** Eigene Symbol-Schrift "UNIO Symbole" (`assets/fonts/symbole/unio-symbole.woff2`, 47 KB, Ausschnitt aus DejaVu Sans mit Pfeilen, geometrischen Formen, Symbolen und Dingbats, umbenannt, Lizenz in `LIZENZ.txt`). Der Bau-Schritt fügt in Variante 2 und 3 einen Stilblock ein (`SYMBOL_STIL` in `build/build.mjs`):

- `@font-face` mit `unicode-range`, die Datei wird nur geladen, wenn ein solches Zeichen auf der Seite vorkommt
- Schrift-Stapel: `--font-display: "Power Grotesk", "UNIO Symbole", …` und `--font-mono: "Outfit", "UNIO Symbole", …`, die Symbol-Schrift springt also nur für Zeichen ein, die der Marken-Schrift fehlen
- Leaflet-Karte (Zoom-Knöpfe, Quellenangabe) auf `var(--font-mono)`
- `:where(button, input, select, textarea) { font-family: inherit }`, damit Knöpfe ohne eigene Angabe nicht die Systemschrift bekommen

Nach der Änderung: 0 Zeichen in Systemschrift. Für die Plattform: dieselbe Symbol-Schrift in den globalen Stilen einbinden und hinter die Marken-Schriften in den Stapel setzen, Knöpfe und Formularfelder auf `font-family: inherit`. Variante 1 ist unverändert.

### MP-28 Keine Trennpunkte, weitere Formen für Highlight-Objekte (Version 15)

Status: Trennpunkte umgesetzt in Variante 2 und 3, Highlight-Formen zur Auswahl auf `/vorlagen2`

**Keine Trennpunkte.** Vorgabe von Daniel vom 22.11.2026: Der Mittelpunkt als Trenner ("Verfügbar, 131 m², 4 Zi.") wird nirgends mehr verwendet. In Variante 2 und 3 ersetzt der Bau-Schritt ihn überall durch ein Komma ("Verfügbar, 131 m², 4 Zi."): Funktion `ohneStriche` in `build/build.mjs`, sie greift für Seiten, Skripte, das Designsystem-Bundle (eigene bereinigte Kopie unter `assets/js2/`) und die UX-Vorschauen `explore2` und `objekt2`. Seitentitel nutzen einen senkrechten Strich. Die Lagedaten der Objektseite (`assets/data/lage/*.json`) werden beim Laden bereinigt. Geprüft: 29 Seitenzustände im Browser, kein Fund. Für die Plattform heißt das: in allen Aufzählungen Komma oder eigene Zeile statt Mittelpunkt, auch in Karten, Etiketten, Fußzeile und Seitentiteln. Variante 1 ist unverändert.

**Highlight-Objekte auf der Startseite**, fünf weitere Formen (Vorlagen 1D bis 1H, Quelle `page-vorlagen.jsx`):

| Vorlage | Form | Vorbild |
|---|---|---|
| 1D | "Heute bei UNIO": ein Objekt groß (acht Spalten Bild, vier Spalten Text mit Makler und Knopf), darunter eine Reihe aus drei Kacheln ohne Kartenrahmen | themodernhouse.com |
| 1E | Vier Hochformat-Kacheln nach Thema, führen in die gefilterte Suche | plumguide.com |
| 1F | Großes Bild mit einer Liste von Objektnamen, das Bild wechselt beim Darüberfahren, unten rechts Preis, Lage, Makler und Knopf | onefinestay.com |
| 1G | Objektbild im Hochformat, das Porträt des Maklers sitzt unten links im Bild | themodernhouse.com, compass.com |
| 1H | Liste mit einer Zeile je Objekt: Bild, Name, Daten, Makler, Preis | inigo.com, linear.app |

### MP-27 Bewegte Bilder: Störer in der Suche, Startscreens, Teaser (Version 12)

Status: Störer gebaut auf `/immobilien2`, übrige Vorlagen zur Auswahl auf `/vorlagen2#effekt`, Aufwand: klein

Prinzip: echte Straßenansichten, in denen das Haus still steht und nur die Menschen gehen. Die erste Fassung mit künstlichen Gestalten (Version 10) ist verworfen und entfernt.

**Bausteine in `ui_kits/homepage/site-shared.jsx`**

| Baustein | Was | Verhalten |
|---|---|---|
| `LebBild` | `img` als Standbild, darüber `video` (stumm, Schleife, `playsInline`). Das Video wird erst eingehängt, wenn es gebraucht wird | `wann="sicht"`: läuft per `IntersectionObserver`, solange sichtbar. `wann="hover"`: läuft nur beim Darüberfahren. Bei `prefers-reduced-motion` nur das Standbild |
| `StoererBreit` | Breiter Störer über zwei Kartenplätze: "Du willst verkaufen?", Knopf "Immobilie kostenlos bewerten" (Designsystem-Knopf, Variante `signal` mit Knauf, öffnet die Bewertung) | Film läuft, solange sichtbar |
| `StoererKarte` | Störer im Format der Objektkarte auf Akzentfläche (`--signal`): "Zuerst bei UNIO", führt vorerst auf Kontakt | Film nur beim Darüberfahren |
| `StoererZeile` | Schmale Zeile über die Listenbreite: "Nichts Passendes dabei?", Knopf "Suche beschreiben", führt vorerst auf Kontakt | Film läuft, solange sichtbar |

**Einbau in der Suche** (`page-immobilien.jsx`, nur Variante 2, Stand Version 13): nur noch zwei Störer in der ganzen Liste. `StoererBreit` nach dem 4. Treffer, `StoererKarte` nach dem 9. `StoererZeile` ist nicht mehr eingebaut und bleibt als Baustein. Bei weniger Treffern entfallen die Störer. Für die Plattform: dieselbe Regel in `/listing`, je Ergebnisseite höchstens zwei Störer. Die Suche zeigt in Variante 2 elf statt sechs Beispielobjekte (`OBJEKT_MEHR` in `site-shared.jsx`, Fläche, Zimmer, Lage und Makler sind Demo-Werte). "Vormerken" und "Suche beschreiben" brauchen später eigene Ziele (Vormerkliste, Suchauftrag).

`/immobilien2` zeigt nur die Suche: kein Hero, kein Abschnitt "Ich verkaufe". Der Einstieg für Eigentümer ist `StoererBreit`.

**Startscreens mit Film in den Seiten (Version 13)**: Baustein `HeroFilm` in `site-shared.jsx` (Karte so breit wie die Navigation, Film über `LebBild`, Überschrift sieben Spalten, Text und Knöpfe fünf Spalten). Umschalter `HeroSchalter` unten links mit `?hero=film` (Voreinstellung) und `?hero=alt` (bisheriger Hero). Welche Film-Fassung läuft, bestimmt seit Version 14 die Variante: Adressen mit 2 zeigen die ruhigen Filme, Adressen mit 3 die schnelleren im Stil der Makler-Filme.

| Seite | Motiv | Adresse |
|---|---|---|
| `/bautraeger2`, `/bautraeger3` | Herbst | `?hero=film`, `alt` |
| `/story2`, `/story3` | Straße | `?hero=film`, `alt` |
| `/2`, `/3` (Test) | Eckhaus | `?hero=film`, dazu wie bisher `a`, `d`, `e`, `f`, `alt` |

Auf Bauträger und Story bleibt der Startscreen am Desktop stehen und der nächste Abschnitt schiebt sich darüber, auf der Startseite scrollt er normal mit.

**Variante 3 (Version 14)**: Jede Seite der Variante 2 gibt es zusätzlich unter einer Adresse mit 3 (`/3`, `/makler3`, `/bautraeger3`, `/immobilien3`, `/story3`, `/kontakt3`, `/projekt3`, `/partner3`, `/vorlagen3`). Einziger Unterschied sind die Filme: `leb-<name>-circle` statt `leb-<name>`. Technik: `build/build.mjs` kopiert am Ende die fertigen Seiten und Skripte der Variante 2 (Schritt 6, `assets/js3/`), schreibt die Links auf 3 um und setzt `window.UNIO_FILM = "circle"`. `LebBild` hängt dann `-circle` an den Filmnamen. Es gibt keine eigene Quelle für Variante 3, jede Änderung an Variante 2 gilt automatisch für beide.

**Störer auf der Startseite (Version 13, geändert in Version 15)**: `StoererBand` direkt nach dem Abschnitt "Das UNIO-Versprechen". Seit Version 15 läuft das Band über die ganze Seitenbreite, ohne Kasten und ohne runde Ecken (340 bis 460 Pixel hoch). Der Film sitzt unten bündig (`object-position: center 100%`), damit die Menschen auf dem Gehsteig im Ausschnitt bleiben. Satz und Knopf "Alle Immobilien" stehen seit Version 15a unten links untereinander auf dem Seitenraster (Rand 6vw), ein Verlauf von links macht sie lesbar, die rechte Bildhälfte bleibt frei für die Menschen. Führt auf die Immobilien-Seite.

**Filme**: `assets/video/leb-<name>.mp4` mit Standbild `leb-<name>.jpg` (erstes Bild des Films, deshalb springt beim Start nichts). Namen: `fruehling`, `herbst`, `cafe` (ruhig) und `fruehling-circle`, `herbst-circle`, `cafe-circle` (warmes Licht, große unscharfe Passanten vorn, wie die Makler-Filme). Erzeugt per Bild-KI aus drei Bildern von Daniel, 4,4 Sekunden, Schleife mit Überblendung, je 0,3 bis 0,6 MB. Für die Plattform: am Objekt optionale Felder `film` und `film_poster`.

**Vorlagen zur Auswahl** (`/vorlagen2#effekt`): Startscreens mit Film für Startseite, Bauträger und Story (H A bis H C, Stil und Motiv umschaltbar), Startseite ST A bis ST D, Bauträger BT A bis BT C, Story SY A und SY B. Die Bilder sind Beispiele ohne Projektnamen, darum stehen dort keine Namen, Adressen oder Preise.

### MP-26 Vorlagen-Seite und Seitenstruktur (Version 9)

Status: Entwurf, Auswahl durch Daniel offen, Referenz: `/vorlagen2` (`ui_kits/homepage/page-vorlagen.jsx`)

Alle zehn Vorschläge aus MP-25 sind als echte Bausteine gebaut, je in zwei bis drei Varianten, mit Kennungen wie 1A oder 3B. Reiter: Startseite, CIRCLE, Bauträger, Story, Struktur.

| Kennung | Baustein | Varianten |
|---|---|---|
| 1 | Objekte in Reihen | A drei Reihen mit Pfeilen, B eine Reihe mit Themen als Reiter, C ein großes und vier kleine Objekte |
| 2 | Zahlenzeile | A drei Spalten mit Linien, B Zeilen auf dem Raster, C ein Satz |
| 3 | Aussage-Abschnitt | A mittig mit Bild darunter, B Satz links, Bild rechts, C Satz im Bild |
| 4 | Objekt im Fokus | A helle, B dunkle, C Akzentfläche |
| 5 | System mit Reitern | A Reiter über dem Bild, B Liste links, Bild rechts |
| 6 | Navigation | A Form bleibt, Grund blendet ein, B volle Breite mit Linie, Alt wie heute |
| 7 | Verwaltung (CIRCLE) | A Tafeln zum Schieben, B Überschrift bleibt stehen, Schritte laufen |
| 8 | Zuerst bei UNIO | A dunkle Reihe, B Liste mit Vormerken |
| 9 und 10 | Schalter Bewegung, Fuß der Seite | A heller Fuß, Schalter als Text, B dunkler Fuß, Schalter als Schieber |
| BH, SH | Hero Bauträger, Hero Story | je A und B in der Form der neuen Startseite |

Hero-Auswahl der Startseite: B, C und G sind entfernt, es bleiben A, D, E, F und der bisherige Hero.

Seitenstruktur (Reiter Struktur): Gemessen bei 1440 Pixel Breite ist die Startseite rund 8.600, die CIRCLE-Seite rund 24.200, Bauträger 12.600 und Story 13.400 Pixel hoch. Vorschlag: Verkaufen als eigene Seite, Plattform als eigene Seite (System, LENS, Smart Exposé und NOVA stehen heute auf drei Seiten), Provisionsrechner und Internationalisierung als Unterseiten von Makler, Menschen als eigene Seite. Navigation: Immobilien, Verkaufen, Makler, Bauträger, Story.

### MP-25 Stand Version 8: Schnitt neu, Hero A bis G, Internationalisierung, Vorschläge

Status: Entwurf, Auswahl durch Daniel offen

**Geschnittener Film, zweite Fassung** (`assets/team/editorial/circle-schnitt.mp4`, 6,9 Sekunden, Schleife): zwölf Menschen statt sechs, je rund eine halbe Sekunde. Vor dem Schnitt wird in jedem Einzelfilm das Gesicht erkannt und auf dieselbe Größe und Lage gebracht (Gesichtsbreite 28 Prozent der Bildbreite, Gesichtsmitte auf 31 Prozent der Höhe), damit die Köpfe deckungsgleich liegen. Geschnitten wird an den Bildern, in denen ein Vorbeigehender das Gesicht verdeckt. Reihenfolge und Zeiten stehen in `CIRCLE_SCHNITT` in `hero-neu.jsx`.

**Hero Startseite, sieben Vorschläge** (`/2?hero=a` bis `g`):
- A: Film wird zur Karte. Knöpfe nebeneinander, keine Zeile mehr unter der Karte.
- D: Schrift zuerst, darunter drei Bilder.
- E: D und A zusammen. Große Schrift, darunter ein Film über zwölf Spalten, der beim Scrollen auf volle Breite wächst.
- F: wie A, mit einer Suchleiste im Film (Wo, Was, Budget, Suchen). Vorbild Compass und Airbnb.
- G: zweite Zeile der Überschrift in einem dunklen Balken, der sich von links öffnet. Vorbild thefold.news.
- B und C wie in MP-24.

**Internationalisierung** (`/makler2#international`, Komponente `InternationalMk` in `hero-neu.jsx`): dunkler Abschnitt nach den CIRCLE-Gesichtern. Links "Wien ist der Anfang." mit Absatz und der Zeile "Heute aktiv: Wien und Umgebung". Rechts ein Formular: zehn Städte zum Antippen (Mehrfachauswahl, nur Vorschläge), ein freies Feld für andere Städte oder Länder, E-Mail, Haken "Ich bin Makler und möchte dort selbst starten", Knopf "Stadt anfragen". Gesendet wird an den bestehenden Lead-Eingang mit dem Typ `international` und den Feldern `orte`, `email`, `makler`. Nach dem Senden steht eine Bestätigung an der Stelle des Formulars. Für die Plattform: Anfragen je Ort zählen, damit sichtbar wird, wo Nachfrage entsteht.

**Weitere Vorschläge für Darstellung und Bedienung**, jeweils mit Vorbild (am 20.11.2026 selbst angesehen):

| Nr. | Bereich | Heute | Vorschlag | Vorbild |
|---|---|---|---|---|
| 1 | Startseite, Objekte | drei Beispielkarten | mehrere Reihen zum seitlichen Schieben mit je einem Thema ("Neu", "Dachgeschoss", "Projekte"), Pfeile rechts oben | airbnb.com |
| 2 | Startseite, Versprechen | drei große Zahlen, die unscharf einzählen | eine ruhige Zahlenzeile mit Haarlinien, sofort lesbar | thefold.news |
| 3 | Aussage-Abschnitte | Text färbt sich Wort für Wort ein, dreimal je Seite, dabei wird die Seite festgehalten | je Seite ein großer, mittig gesetzter Satz mit einem einzigen Bild, ohne Festhalten | takumi.uno |
| 4 | Hervorgehobenes Objekt | gibt es nicht | ein Objekt allein auf einer farbigen Fläche über die volle Breite, mit Makler | lesintranquilles.com |
| 5 | System-Bereich | zehn kleine Animationen laufen gleichzeitig | ein großes Bild der Plattform, darüber drei bis vier Reiter, die den Ausschnitt wechseln | linear.app |
| 6 | Navigation | Leiste schrumpft zur Pille | Form bleibt, nur der Grund blendet ein | apple.com, rivian.com |
| 7 | CIRCLE, Verwaltung | 8,2 Bildschirme festgehalten | drei Tafeln zum seitlichen Schieben | airbnb.com |
| 8 | Vorab-Objekte | gibt es nicht | eigene Reihe "Zuerst bei UNIO" für Objekte vor der Veröffentlichung | compass.com (Exclusives) |
| 9 | Bewegung allgemein | keine Wahl für Besucher | kleiner Schalter "Bewegung an oder aus" im Fuß der Seite | thefold.news |
| 10 | Fuß der Seite | bewegte unscharfe Glut | ruhige Fläche | alle genannten |

### MP-24 Hero-Vorschläge Startseite und geschnittener Film (Version 7)

Status: Entwurf, Auswahl durch Daniel offen, Referenz: `/2?hero=a`, `d`, `e`, `f`, `alt` (`ui_kits/homepage/hero-neu.jsx`; der Umschalter unten links ist seit Version 26a entfernt, die Adressen gelten weiter)

- **A, Film wird zur Karte:** wie MP-22.
- **B, Mensch und Raum:** links Überschrift, Absatz und Knöpfe über sieben Spalten, rechts über fünf Spalten ein hoher Film, in dem der Makler selbst durch ein Objekt führt (Rundgang Wenzel Wächter, Jardin Hermes).
- **C, Mensch in der Mitte:** drei gleich breite Felder. Links "Real Estate" rechtsbündig, in der Mitte der geschnittene Makler-Film im Format 4:5, rechts "Finally Simple." mit dem Knopf.
- **D, Schrift zuerst:** sehr große Überschrift über die ganze Breite, darunter Knöpfe und Absatz, darunter drei Bilder auf dem Raster (sechs, drei und drei Spalten): Stadt, Mensch, Objekt.

Geschnittener Film (`assets/team/editorial/circle-schnitt.mp4`, 10,4 Sekunden, Schleife): Aus den sechs Einzelfilmen so geschnitten, dass die Person genau in dem Moment wechselt, in dem vorne jemand vorbeigeht und das Gesicht verdeckt. Reihenfolge und Startzeiten in Sekunden: Marcus Anthofer-Weiss 0, Lara Jonas 1,48, Wenzel Wächter 3,15, Nikita Neznamov 5,10, Philipp Trattner 7,02, Alexander Maurer 8,94. Name und Zähler im Bild folgen diesen Zeiten (`CIRCLE_SCHNITT`). Der Film ist der Hero der CIRCLE-Seite (`/makler2`). Kommt ein Makler dazu, muss der Film neu geschnitten werden. Für die Plattform wäre ein fester Ablauf sinnvoll: je Makler ein Einzelfilm mit markierten Wechselmomenten, der Schnitt entsteht daraus automatisch.

**Nachtrag Version 27 (02.12.2026): Philipp Trattner neu.** Sein bisheriges Porträt und sein Film kamen fertig aus dem Material-Ordner und wirkten im Gesicht künstlich (Daniel): Das Gesicht war schmaler und glatter als er selbst, bei 1,6 Sekunden blinzelte er mit schief hängenden Lidern, und die Züge verschoben sich von Bild zu Bild.

| Schritt | Was gemacht wurde |
|---|---|
| Vorlage | Das echte Porträt von seiner eigenen Website (`trattner-soehne.at/uploads/portrait-philipp.jpg`, schwarzweiß, lächelnd). Im Ordner lag kein echtes Foto, nur zwei KI-Fassungen |
| Standbild | Per Bild-KI neu im Stil der Serie, mit der Vorgabe, sein Gesicht genau zu übernehmen (Gesichtsform, Augen, Lachfalten, Haaransatz) und nichts zu verschönern. Ausdruck seit Version 27a: entspanntes, leichtes Lächeln, die Zähne nur leicht zu sehen. Die erste Fassung mit breitem Lächeln wie im Originalfoto wirkte über fünf Sekunden eingefroren gestellt und verkrampft (Daniel). Bildausschnitt wie die Serie (Gesicht rund 22 Prozent der Bildbreite), dafür ist das Bild 121 Punkte nach oben gerückt und der untere Rand aus der unscharfen Menge ergänzt. Sonst nichts retuschiert |
| Film | Seit Version 27b mit natürlicher Bewegung wie die übrigen Filme (Daniel: er soll sich leicht bewegen). Gemessen an den anderen: Die Kamera fährt dort in fünf Sekunden um 9 bis 17 Prozent heran, dazu kommen leichte Kopfbewegung und Blinzeln. Neu erzeugt aus dem Standbild als erstem Bild und demselben Standbild 13 Prozent näher als letztem Bild, mit der Vorgabe ruhiger Atmung, minimaler Kopfbewegung und natürlichem Blinzeln. Das Gesicht wird nicht mehr als Ganzes festgehalten (die erste Fassung war dadurch starr). Nur die Augenpartie kommt aus dem Standbild und fährt mit dem Kopf mit, weil die Film-KI die Augen dreimal für je eine Drittelsekunde schloss. Geblieben ist ein kurzes Blinzeln (4 Bilder). Das letzte Stück mit einem weiteren langen Augenschließen ist weggeschnitten, der Film dauert 4,3 statt 5 Sekunden |
| Bildfolge | Die Film-KI liefert zum Teil nur 12 verschiedene Bilder je Sekunde. Die doppelten Bilder sind durch Mischbilder der Nachbarn ersetzt, der Film läuft mit 24 Bildern wie die übrigen |
| CIRCLE-Film | Neu geschnitten mit dem neuen Abschnitt (15 Bilder der neuen Vorlage). Er beginnt dort, wo jemand vor dem Gesicht vorbeigeht. Am Ende ist sein Gesicht frei, dort trägt die Verdeckung im folgenden Abschnitt den Wechsel. Alle Längen und Schnittzeiten sind gleich geblieben, im Code ändert sich nichts |

Dateien: `assets/team/editorial/philipp-trattner.jpg` (928 x 1152), `philipp-trattner.mp4` (720 x 894, 5 Sekunden), `circle-schnitt.mp4` und `.jpg`. **Offen:** Die Vorlage ist schwarzweiß, Haut- und Haarfarbe sind daher geschätzt. Mit einem Farbfoto von Philipp wird es noch genauer. Und: Philipp sollte das neue Bild selbst freigeben.

**Nachtrag Version 28 (02.12.2026): Marianne.** Daniel hat ein Foto von Marianne geschickt, mit dem Auftrag, dasselbe wie bei Philipp zu machen. Seit Version 28a steht sie auf Wunsch von Daniel schon in den Vorschau-Varianten 2 bis 4, seit Version 28b nur in der Übersicht `/partner2` (hinter "Alle Partner ansehen"), nicht im Gesichter-Streifen. Das gilt als Regel für alle neuen Gesichter (Vorgabe Daniel): Der Streifen auf Startseite und CIRCLE-Seite bleibt die feste Auswahl, wer dazukommt, erscheint zuerst nur in der Übersicht (`nurUebersicht: true` in `MAKLER_DB`). Gezeigt wird nur der Vorname, weil Nachname, Rolle und Adresse ihrer Seite fehlen (im Repo, im Material-Ordner, im Agentur-Hub und auf der Plattform ist sie nicht zu finden). Es wird nichts erfunden: Die zweite Zeile unter dem Namen bleibt leer, ihr Platz bleibt frei, damit die Namen in der Reihe auf einer Linie stehen. Die Karte führt nirgends hin.

| Schritt | Was gemacht wurde |
|---|---|
| Vorlage | Ein Farbfoto von Daniel (Studioaufnahme, heller Hintergrund, lächelnd). Anders als bei Philipp sind Haut- und Haarfarbe damit nicht geschätzt |
| Standbild | Per Bild-KI im Stil der Serie, mit der Vorgabe, Gesicht, Alter und Haut genau wie im Foto zu übernehmen. Die erste Runde wirkte älter als das Foto und ist verworfen. Kleidung wie die Serie (dunkler Pullover), Schmuck des Fotos weggelassen. Bildausschnitt wie die Serie: Gesichtsmitte bei 50 Prozent der Breite und 30,5 Prozent der Höhe, Gesicht 21 Prozent der Bildbreite |
| Film | Wie bei Philipp aus dem Standbild als erstem Bild und demselben Standbild 13 Prozent näher als letztem Bild. Acht Fassungen, gewählt ist die flüssigste mit ruhigem Kopf (Bewegung rund 1 Prozent der Gesichtsbreite, Kamerafahrt 14 Prozent) |
| Bildfolge | Neu gemessen: Die Filme der Serie aus dem Material-Ordner haben 24 verschiedene Bilder je Sekunde. Die hier genutzte Film-KI (Seedance 2.5) liefert je nach Fassung nur 6 bis 12 und wiederholt sie. Gewählt ist eine Fassung mit 12, jedes zweite Bild ist ein Mischbild der Nachbarn. Zwischenbilder über gemessene Bewegung nachzurechnen bringt nichts, weil sich die unscharfe Menge von Bild zu Bild fast vollständig ändert. Ein zweites Modell (Hailuo 2.3) liefert zwar 24 echte Bilder, verlässt aber den Stil der Serie (Menge scharf statt verwischt, kein Orange, Kamera fährt bis 80 Prozent heran, das Gesicht verändert sich) und ist verworfen |
| Blinzeln | In der gewählten Fassung blieben die Augen 0,9 Sekunden zu. In diesen Bildern kommt die Augenpartie jetzt aus zwei Bildern desselben Films mit offenen Augen (kurz davor und kurz danach) und fährt mit dem Kopf mit. Geblieben ist ein Blinzeln von einer Viertelsekunde, zum Teil hinter einem Vorbeigehenden. Sonst ist am Gesicht nichts verändert |

Dateien: `assets/team/editorial/marianne.jpg` (928 x 1152), `marianne.mp4` (720 x 894, 5 Sekunden), dazu das Standbild in voller Größe unter `docs/makler-praesenz/portraits/marianne-gross.jpg` (1792 x 2240). Eintrag `marianne` in `MAKLER_DB` (`site-shared.jsx`). **Offen:** Nachname, Rolle oder Region und Adresse ihrer Seite. Mit dem Nachnamen bekommen Eintrag und Dateien den vollen Namen. Im geschnittenen CIRCLE-Film ist sie noch nicht: Dafür muss er neu geschnitten werden, und die Schnittzeiten in `CIRCLE_SCHNITT` ändern sich. Für die Plattform: Die Kachel muss ohne zweite Zeile und ohne Verweis sauber aussehen. Und: Marianne sollte das Bild selbst freigeben.

**Befund dazu (offen):** Die Filme von Philipp Trattner und Alexander Maurer stammen aus derselben Film-KI und haben nur 6 bis 8 verschiedene Bilder je Sekunde, die Menge läuft dort weniger flüssig als bei den übrigen (24). Mit je einer neuen Fassung mit 12 Bildern ließe sich das angleichen, danach müsste der CIRCLE-Film neu geschnitten werden.

### MP-23 Makler auf der Objektseite: Zeile und Karte (Version 6)

Status: Entwurf, von Daniel ausgewählt (Wege A und B zusammen), Referenz: `/projekt2` und `/ux/objekt2`

- Zeile unter dem Titel wie MP-04.
- Zusätzlich in der rechten Spalte direkt unter dem Preis eine Karte (`.mkk`): Kreis 56 mit dem natürlichen Foto, Name, "Immobilienberater, UNIO Partner", ein Satz in Ich-Form ("Ich kenne dieses Penthouse, das Haus und die Lage. Fragen zu Preis, Finanzierung und Ablauf beantworte ich persönlich, auch vor einer Besichtigung."), Knopf "Frag {Vorname}", darunter Textlinks Anrufen und E-Mail.
- Der Satz kommt je Objekt vom Makler (Feld in der Objektanlage). Ohne Satz entfällt der Absatz.

### MP-03 Link von der Objektseite zur Maklerseite

Status: Entwurf, Aufwand: sehr klein

Im heutigen Feld "Kontaktdaten" (später in der Makler-Zeile, MP-04) Name und Kreis mit `profileUrl` verlinken und eine Zeile "Profil und weitere Objekte" ergänzen. Nur wenn `profileUrl` gesetzt ist.

Abnahme: Von der Objektseite eines Objekts von Lara Jonas kommt man mit einem Klick auf `/lara-jonas`.

### MP-04 Makler-Zeile unter dem Titel (ersetzt "Kontaktdaten")

Status: Entwurf, Aufwand: klein, Referenz gebaut (Version 2)

Wo live: `/property/{slug}`, direkt unter Titel und Ortszeile, vor Preis und Kennzahlen. Das Feld "Kontaktdaten" in der rechten Spalte entfällt.

Referenz: `.mksig` in `ui_kits/objektseite/index.html`. Bild: [Zeile](bilder/v2-objektseite-zeile.jpg).

Aufbau: eine randlose Zeile ohne Hintergrund. Kreis 36, dann "{Name} berät zu diesem Objekt" (Name fett, Rest gedämpft), dann Textlink "Frage stellen" mit feiner Unterstreichung. Unter 520 Pixel Breite steht nur der Name, der Link rückt an den rechten Rand.

Verhalten: "Frage stellen" öffnet den Kontaktweg am Objekt. Solange es keinen Chat gibt (MP-09): zum Formular springen und das erste Feld fokussieren. Name und Kreis verlinken auf die Maklerseite, wenn es eine gibt (MP-03).

Abnahme:
1. Auf einem Handy mit 390 Pixel Breite ist die Zeile spätestens nach einem Bildschirm sichtbar.
2. Es gibt auf der Objektseite genau eine Stelle mit dem Makler (plus später die Leiste aus MP-06).
3. Die Überschrift "Kontaktdaten" kommt nicht mehr vor. Telefon und E-Mail sind über "Frage stellen" erreichbar.

### MP-05 Makler-Modul

Status: verworfen in Version 2 (zu viele Ebenen). Die Nummer bleibt reserviert.

### MP-06 Begleitende Leiste mobil

Status: Entwurf, Aufwand: klein, Referenz noch nicht gebaut

Die feste Leiste unten zeigt links Kreis 32 und Vorname, rechts den Hauptknopf "{Vorname} fragen". Ersetzt "Kontakt & Anfrage".

### MP-07 Wording

Status: Entwurf, Aufwand: sehr klein, Texte in [PLAN.md](PLAN.md), Abschnitt 7

Vor der Umsetzung offen: Du oder Sie, Rollenbezeichnung, juristische Prüfung.

### MP-14 CIRCLE-Gesichter

Status: Entwurf, Aufwand: klein bis mittel, Referenz gebaut (Fassung 3)

Wo live: Startseite direkt nach der Objekt-Vorschau, und `/makler` nach dem Abschnitt zur eigenen Marke.

Referenz: Komponenten `CircleGesichter` und `CirclePortraet` in `ui_kits/homepage/site-shared.jsx`, Einbau in `homepage.jsx` (`fuer="suchende"`) und `page-makler.jsx` (`fuer="makler"`). Ansehen: `/2` und `/makler2`. Bilder: [Startseite](bilder/v3-circle-startseite.jpg), [CIRCLE-Seite](bilder/v3-circle-seite.jpg), [mobil](bilder/v3-circle-mobil.jpg).

Aufbau:
- Kopfzeile: links die Überschrift, rechts ein Absatz und ein Knopf.
- Darunter ein Streifen aus Porträt-Karten im Format 4:5, vier nebeneinander am Desktop (Abstand 16 Pixel), am Handy 72 Prozent der Bildschirmbreite je Karte, seitlich schiebbar mit Einrasten.
- In der Karte: Standbild vollflächig, darüber ein Film gleicher Größe (unsichtbar, bis er läuft), unten ein dunkler Verlauf. Name einzeilig unten links (18 bis 22 Pixel), darunter die Region in kleinen Versalien. Rechts unten ein kleiner Pfeil, wenn es eine Maklerseite gibt.
- Kein Text außerhalb der Karte.

Verhalten:
- Desktop: Beim Überfahren oder Tastaturfokus blendet der Film ein und läuft in Schleife, das Bild wächst auf 103 Prozent. Beim Verlassen pausiert er.
- Handy: Der Film läuft, sobald mindestens 70 Prozent der Karte sichtbar sind.
- Bei eingestellter reduzierter Bewegung: nur Standbild.
- Film erst laden, wenn er gebraucht wird (`preload="none"`). Stumm, ohne Bedienelemente.

Dateien je Person: Standbild 928 mal 1152 Pixel (JPG, rund 70 KB) und Film 720 Pixel breit, 5 Sekunden, ohne Ton (MP4, rund 0,5 bis 0,7 MB). Vorlagen in `assets/team/editorial/`, Originale im Drive-Ordner von Daniel.

Texte:
- Startseite: "Hinter jedem Objekt steht ein Mensch.", "Die Makler im CIRCLE kennen ihre Objekte und ihr Grätzl. Sie beraten persönlich, von der ersten Frage bis zum Notar.", Knopf "CIRCLE entdecken"
- CIRCLE-Seite: "Der CIRCLE wächst.", "Im CIRCLE steht deine Person vorn: mit eigener Seite, eigenem Auftritt und sichtbar bei jedem deiner Objekte.", Knopf "Platz im CIRCLE anfragen"

Daten: Partner mit Editorial-Material und Freigabe für die öffentliche Darstellung. Reihenfolge nicht nach Leistung. Braucht je Makler die Felder Standbild, Film und "öffentlich zeigen".

Abnahme:
1. Kein Name bricht um oder wird abgeschnitten (längster heutiger Name: Marcus Anthofer-Weiss).
2. Ein neuer Partner mit Material erscheint ohne Code-Änderung, ab fünf Karten lässt sich der Streifen am Desktop seitlich schieben.
3. Partner ohne Maklerseite erscheinen ohne Link und ohne Pfeil.
4. Die Seite lädt keine Filme, solange niemand eine Karte berührt oder sieht.

### MP-15 Suchseite `/listing` beruhigen

Status: Entwurf, Aufwand: mittel, Referenz für die Karte: `/immobilien2`

Befund am Live-Stand (Bildschirmfoto von Daniel, 20.11.2026): Die Seite wirkt unruhig, weil gleichartige Dinge verschieden aussehen und Karten verschieden hoch sind.

| Stelle | Heute | Vorschlag |
|---|---|---|
| Kartenhöhe | Jede Karte ist so hoch wie ihr Text: mal mit Beschreibung, mal ohne, mal ein-, mal zweizeilig. Die Reihen springen | Feste Zeilen: Preis, Titel (eine Zeile), Ort, eine Datenzeile. Beschreibung raus aus der Karte |
| Preis | "€ 1.900.000 - € 1.950.000" und an anderer Stelle "€ 499.000,00" mit Cent | Ohne Cent. Bei Projekten "ab € 349.800" statt Spanne |
| Zusatzangaben | "2 EINHEITEN", "16/27 VERFÜGBAR", "7 EINHEITEN" stehen mal unter, mal neben dem Preis | Immer an derselben Stelle: eine Datenzeile unten, zum Beispiel "27 Einheiten, 16 verfügbar" |
| Marken im Bild | Zwei Marken nebeneinander: "Projekt" (dunkel) und "Zum Verkauf" (hell). "Zum Verkauf" ist durch den Filter Kaufen ohnehin klar | Nur noch eine Marke und nur, wenn sie etwas sagt ("Projekt", "Neu", "Reserviert") |
| Titel | Abgeschnitten mit drei Punkten, teils in Versalien | Eine Zeile, Schreibweise normalisieren, Länge schon bei der Anlage begrenzen |
| Karten-Pins | Drei Sorten: schwarze Preis-Pille, orange Preis-Pille, orange Sammel-Pille. Sie überlappen sich | Eine Form. Ruhe: hell mit dunklem Text. Aktiv oder überfahren: dunkel. Sammel-Pins als Kreis mit Zahl |
| Karte | Kräftig bunte Standardkarte | Entsättigter Kartenstil in den Farben der Seite, damit die Pins führen |
| Filter | Zahlenfelder mit kleinen Pfeiltasten, viele einzelne Kästen untereinander | Felder ohne Pfeiltasten, Preis und Fläche als je eine Zeile "von bis", Filter am Desktop als schmale Leiste über der Liste statt eigener Spalte. Das gibt der Karte und den Objekten mehr Raum |
| Kopf der Liste | "48 Objekte gefunden" und Sortierung in einem eigenen Kasten | Eine ruhige Zeile ohne Rahmen |
| Person | fehlt | Makler-Kreis rechts oben im Bild (MP-02) |

Vorbilder: Airbnb (Karte mit einer Pin-Form, feste Kartenzeilen, nur ein Abzeichen), Compass und Zillow (Filter als Leiste über der Liste).

Abnahme:
1. Alle Karten einer Reihe sind gleich hoch, unabhängig vom Inhalt.
2. Es gibt genau eine Pin-Form mit zwei Zuständen.
3. Kein Preis zeigt Cent-Stellen.

### MP-16 Übersicht aller Partner

Status: Entwurf, Aufwand: klein, Referenz gebaut: `/partner2` (`ui_kits/homepage/page-partner.jsx`)

Eine Seite mit allen Partnern als Raster großer Porträts (4:5, vier Spalten, mobil zwei), Name im Bild, Klick zur Maklerseite. Die letzte Reihe wird immer gefüllt: Der freie Rest ist eine orange Fläche "Dein Platz im CIRCLE." mit Link zur Bewerbung. Erreichbar über "Alle Partner ansehen" im CIRCLE-Bereich. Vorschlag für die Adresse in der Plattform: `/partner` oder `/circle`.

Offen: Alexander Maurer hat kein Porträt aus der Editorial-Serie, sein Bild fällt optisch heraus.

### MP-17 Raster und Seitenrand

Status: Entwurf, Aufwand: klein

Befund: Die Abschnitte der Marketingseiten nutzen gemischt 5, 6, 7 und 8 Prozent Seitenrand. Dadurch springen linke Kanten von Abschnitt zu Abschnitt. In Variante 2 sind alle auf 6 Prozent gezogen (im Build, Funktion `einRand` in `build/build.mjs`). Kopfzeilen neuer Abschnitte nutzen dasselbe Spaltenmaß wie die Komponente `Chapter`.

Prüfwerkzeug: `?raster=1` an jeder Seite oder Taste G blendet ein Raster mit 12 Spalten ein.

Für die Plattform: einen Rand und ein Spaltenmaß als feste Größen festlegen und in allen Abschnitten verwenden.

### MP-18 Story-Grafik

Status: Entwurf, Aufwand: sehr klein, Referenz: `/story2`

In der Grafik "wie UNIO sich zusammensetzt" steht die Beschriftung des untersten Knotens ("Technologie & Automation") jetzt unter dem Knoten. Darüber liefen die Linien durch den Text.

### MP-19 Makler im Bewegtbild

Status: Entwurf, Referenz: `/ux/explore2` (erster Film "Jardin Hermes")

Im Feed erscheinen Filme, in denen der Makler selbst durch das Objekt führt (Material von Daniel: Rundgang mit Wenzel Wächter). Derselbe Film gehört später auf die Objektseite direkt zur Makler-Zeile.

### MP-08 bis MP-13

Status: Entwurf, noch ohne Referenz. Beschreibung in [PLAN.md](PLAN.md), Abschnitt 6 (M3, M7 bis M11) und Abschnitt 9 (Schritte 3 bis 7). Werden hier ausgearbeitet, sobald die vorherigen Schritte abgestimmt sind.

## 6. Befunde auf der Live-Seite (nebenbei aufgefallen)

Nicht Teil der Makler-Präsenz, aber beim Prüfen gesehen:

1. Objektseite: "Verfügbar ab undefined.undefined.2026-05-11" (Preisblock und Ausstattung). Gesehen auf `/property/traum-penthouse-in-hernals`.
2. Preise mit Cent-Stellen: "€ 1.200.000,00". Ruhiger wäre "€ 1.200.000".
3. Titel in Versalien werden unverändert übernommen ("AUS ZWEI WOHNUNGEN WIRD EIN ZUHAUSE ..."). Auf der Serifen-Maklerseite wirkt das besonders laut.
4. Telefonnummern uneinheitlich: "+43 664 4160559" und "+4367763945424".
5. Die Karte lädt mit Region US (`gl=US` in den Kartenlinks). Vermutlich Standardwert.
6. Maklerseite Marcus: Titel "Villengrundstück ... mit Zwei Häusern4" (Tippfehler im Objekttitel), Claim "Verläßlich auf den Weg" (Rechtschreibung), Name im Kopf überlagert das Porträt bei 1440 Pixel Breite stark.
7. Verkaufte Objekte auf Maklerseiten haben keinen Link. Als Leistungsnachweis wären sie mit einer einfachen Ansicht wertvoller.
8. Objektseite: Fußzeile "© 2026 Unio" in gemischter Schreibweise, sonst "UNIO".
9. Projektseite RUBAN (Kaiserstraße, 1070): Umgebungswert "Transit Score 25, Wenige Treffer". In der Liste darunter fehlt die Gruppe "Öffentlicher Verkehr" ganz, die Abfrage liefert dort offenbar nichts. Der Wert wirkt dadurch falsch schlecht. Der Entwurf zeigt ihn unverändert.
10. Projektseite: Namen der Orte kommen ungeprüft aus der Quelle, darunter einer in arabischer Schrift, den die Marken-Schriften nicht enthalten (Ersatzschrift). Der Entwurf zeigt je Gruppe nur Anzahl und Entfernung.
11. Projektseite Erstbezug 1030: Bildraster mit zwei leeren Feldern (drei Bilder, fünf Plätze).
12. Projektseite: Telefonnummer einer Ansprechperson ohne Leerzeichen ("+436508822048"), die anderen mit.
13. Projekt "Charaktervoller Jahrhundertwende-Altbau ..." (1130): unter "Grundrisse" steht ein Dateiname ("Vermessungsplan Maxingstraße 72 (1).pdf") als Überschrift.
14. Drei von vier Projekten haben als Namen eine Werbezeile statt eines Projektnamens, zwei davon geben außerdem jeder Einheit denselben Titel wie dem Projekt. In Listen sind Projekt und Einheit so nicht zu unterscheiden (siehe MP-38).

## 7. Wo man die Entwürfe ansieht: Variante 2

Die Entwürfe liegen als Variante 2 auf der Vorschau-Seite des Repos, `unio-verse.vercel.app`. Jede Seite gibt es zweimal: die bisherige Fassung unter der gewohnten Adresse, die neue unter derselben Adresse mit einer 2 am Ende. Innerhalb von Variante 2 führen alle Links wieder auf Variante 2, man kann also komplett durchklicken.

| Fläche | Variante 1 (unverändert) | Variante 2 (neu) |
|---|---|---|
| Startseite mit Makler-Kreis und CIRCLE-Gesichtern | `/` | `/2` |
| CIRCLE-Seite mit Gesichtern | `/makler` | `/makler2` |
| Objektsuche mit Makler-Kreis auf den Karten | `/immobilien` (leitet in die App) | `/immobilien2` |
| Objektseite mit Makler-Zeile | `/projekt` | `/projekt2` |
| Projektseite (Bauprojekt mit Einheiten) | gibt es nicht (live: `app.unio.at/project/{slug}`) | `/immobilien2?projekt={slug}`, zum Beispiel `/immobilien2?projekt=ruban` |
| Explore-Feed (Passwort wie bisher) | `/ux/explore` | `/ux/explore2` |
| Objektseite mit Chat (Passwort wie bisher) | `/ux/objekt` | `/ux/objekt2` |
| Übersicht aller Partner | gibt es nicht | `/partner2` |
| Vorlagen zur Auswahl | gibt es nicht | `/vorlagen2` |
| Übrige Seiten | `/bautraeger`, `/story`, `/kontakt` | `/bautraeger2`, `/story2`, `/kontakt2` (inhaltlich gleich) |

Technik: Der Build (`build/build.mjs`) erzeugt die 2er-Seiten aus denselben Quellen, mit eigenem Skript-Satz unter `/assets/js2/` und dem Schalter `window.UNIO_V2`. Eigene Quelldateien für Variante 2 gibt es nur dort, wo ganze Seiten abweichen: `ui_kits/homepage/projekt2.html`, `ui_kits/explore2/`, `ui_kits/objektseite2/`. Die 2er-Seiten sind von Suchmaschinen ausgeschlossen und stehen nicht in der Sitemap.

Diese Vorschau-Seite ist nicht www.unio.at. Auf der Plattform ändert sich dadurch nichts. Empfehlung für die Plattform: jedes Paket hinter einem eigenen Schalter ausliefern und erst auf einer Testumgebung zeigen.

## 8. Offene Fragen an Marcin

1. Warum ist `agents` in der Suche leer: nicht befüllt oder für nicht angemeldete Besucher ausgeblendet?
2. Gibt es schon eine Verbindung zwischen dem Makler-Datensatz der Objektseite (`company/agents/{id}`) und der Maklerseite (`agent-brand`)?
3. Kann ein Objekt mehrere Makler haben, und gibt es einen hauptverantwortlichen?
4. Gibt es eine Testumgebung mit eigener Adresse, auf der Pakete vor dem Livegang gezeigt werden können?
5. Werden Anfragen heute schon mit Zeitstempel für die erste Antwort gespeichert (Grundlage für die Antwortzeit)?
6. Die Marketingseiten laufen jetzt in der Plattform. Ist dieses Repo weiter die Quelle für deren Gestaltung, und wie sollen Änderungen dort übergeben werden?

## 9. Rückfluss: Live in das Repo

| Live vorhanden | Im Repo nachgezogen? |
|---|---|
| Echte Makler mit Maklerseite | Ja: Register `MAKLER_DB` mit Marcus Anthofer-Weiss, Lara Jonas, Alexander Maurer, Wenzel Wächter. Fotos als einheitliche Ausschnitte in `assets/team/makler/` |
| Kreis mit Foto auf der Objektseite | Ja, als eine Zeile unter dem Titel (statt Platzhalter "[Makler-Name]") |
| Objektseite des Penthouse Hernals wird von Wenzel Wächter betreut | Ja, im Prototyp stand vorher ein erfundener Name |
| Startseite zeigt drei echte Objekte mit Slug-Adressen | Offen: Das Repo zeigt drei Beispielobjekte mit alten Nummern-Adressen auf app.unio.at |
| Text der Vorschau "Entdecke weitere Immobilien in unserer Suche", Knopf "Alle Immobilien" | Offen |
| Maklerseiten mit echten Objektdaten, Filter, Blättern | Offen: Das Repo hat nur die Vorlagen mit Demo-Daten |
| Umgebungs-Kennzahlen auf der Objektseite | Im Repo als "Lage und Infrastruktur" vorhanden, andere Darstellung |

## 10. Protokoll

| Datum | Version | Was |
|---|---|---|
| 20.11.2026 | 1 | Erste Fassung. Live-Stand geprüft. Im Repo gebaut: Makler-Register, Makler-Kreis, Makler-Zeile auf Objektkarte, Startseite, Explore-Feed und Liste. Makler-Signatur und Makler-Modul auf der Objektseite. Erfundene Maklernamen entfernt, Klickziel korrigiert (vorher Anwerbeseite `/makler`). Schalter `?makler=1` für öffentliche Seiten. Pakete MP-01 bis MP-07 beschrieben. |
| 20.11.2026 | 2 | Reduzierte Fassung nach Rückmeldung Daniel: ein Makler-Element pro Fläche. Karte: nur Kreis im Bild (MP-02 neu gefasst). Objektseite: eine randlose Zeile, Modul gestrichen (MP-04 neu, MP-05 verworfen). Explore: Kreis in der Aktionsleiste und am Vorschaubild. Neu: CIRCLE-Gesichter auf Startseite und CIRCLE-Seite (MP-14). Bilder ersetzt (`bilder/v2-*`). |
| 20.11.2026 | 3 | CIRCLE-Gesichter neu als Porträt-Streifen mit Name im Bild und Film beim Überfahren (MP-14 neu gefasst), Editorial-Material aus dem Drive eingebunden, Makler-Kreise aus derselben Serie. Variante 2 unter eigenen Adressen (`/2`, `/makler2`, `/immobilien2`, `/projekt2`, `/ux/explore2`, `/ux/objekt2`), Variante 1 unverändert. Der Schalter `?makler=1` gilt nur noch lokal. |
| 20.11.2026 | 4 | Makler-Kreise neutraler (weniger Orange). Neu: Partner-Übersicht `/partner2` (MP-16), einheitlicher Seitenrand und Raster-Werkzeug in Variante 2 (MP-17), Story-Grafik korrigiert (MP-18), Makler-Film im Feed (MP-19), Vorschläge für die Suchseite (MP-15). Kopfzeilen der neuen Abschnitte auf das Spaltenmaß von `Chapter` gelegt. |
| 20.11.2026 | 5 | Objektkarte ohne "Aktiv" und ohne Nachfrage, Projekte klar markiert (MP-20). Übersicht `/partner2` zeigt alle elf Menschen, Porträt Alexander Maurer per Bild-KI in den Editorial-Stil übertragen (von Daniel freigegeben). Innenkanten in Variante 2 auf dem 12-Spalten-Raster (Helfer `spalten(n)`). Versionskennung an v2-Skripten und Makler-Bildern: Ohne sie zeigte der Browser nach Änderungen den alten Stand, weil `/assets` ein Jahr gehalten wird. Gedankenstriche in den Texten von Variante 2 ersetzt. Auswahlseite für Animationen erstellt (MP-21). |
| 20.11.2026 | 6 | Kreise wieder mit natürlichen Originalfotos. Philipp Trattner ergänzt (verlinkt auf trattner-soehne.at), Film für Alexander Maurer erzeugt. Neue Heroes für Startseite und CIRCLE-Seite (MP-22). Objektseite mit Zeile und Karte (MP-23). Raster: zweispaltige Aufteilungen und Kartenreihen in allen Abschnitten von Variante 2 liegen auf ganzen Spalten (Funktion `aufRaster` im Build). Noch neben dem Raster: Hero Bauträger, Hero Story, die festgehaltenen Abschnitte Verwaltung und Bewegung auf der CIRCLE-Seite, die Listen Vorteile und Bewerbung. |
| 20.11.2026 | 7 | Hero der CIRCLE-Seite mit geschnittenem Film: Die Person wechselt, wenn vorne jemand vorbeigeht. Vier Hero-Vorschläge für die Startseite mit Umschalter (MP-24). Founder tragen im CIRCLE-Bereich die Position von der Story-Seite ("Founder, Vertrieb" usw.). Raster: Hero-Karten von Bauträger und Story auf dem Seitenrand, Liste Vorteile exakt in Spalte 2, Einzug der festgehaltenen Tafeln auf Spalte 2. |
| 20.11.2026 | 8 | Film neu geschnitten: zwölf Menschen, schneller, Gesichter deckungsgleich. Hero A angepasst (Knöpfe nebeneinander, Zeile darunter entfernt), neue Vorschläge E, F, G. Abschnitt Internationalisierung auf der CIRCLE-Seite. Zehn weitere Vorschläge mit Vorbildern (MP-25). |
| 20.11.2026 | 9 | Vorlagen-Seite `/vorlagen2` mit zehn Bausteinen in je zwei bis drei Varianten, dazu Vorlagen für CIRCLE, Bauträger und Story und ein Vorschlag zur Seitenstruktur (MP-26). Hero-Vorschläge B, C und G aus der Auswahl genommen. |
| 20.11.2026 | 9a | Mit dem bisherigen Hero (`/2?hero=alt`) stehen die CIRCLE-Gesichter weiter unten: nach dem System-Bereich, direkt vor den Zielgruppen. |
| 20.11.2026 | 9b | CIRCLE und Bauträger in Variante 2: Der Hero bleibt stehen, der zweite Abschnitt schiebt sich mit runden Ecken und Schatten darüber (wie auf der Startseite mit dem bisherigen Hero). Auf der CIRCLE-Seite sind die senkrechten Linien im zweiten Abschnitt entfernt. Am Handy und bei reduzierter Bewegung bleibt der Hero nicht stehen. |
| 20.11.2026 | 9c | Hero-Karten von Bauträger und Story sind wieder so breit wie die Navigation (40 Pixel Rand). Die Umstellung auf den Rasterrand hatte sie schmaler als die Navigation gemacht. Beides wandert gemeinsam aufs Raster, sobald die neue Navigation (Vorlage 6A) gewählt ist. |
| 20.11.2026 | 10 | Effekt-Studie: Der Effekt der Makler-Porträts als Baukasten für Objekte (MP-27). Neuer Reiter Effekt auf `/vorlagen2` mit sieben Vorlagen (Film, Ebene über jedem Foto, Galerie, Mensch und Objekt, Projektstart in drei Zuständen, Objektkarte, Seitenwechsel) und einer Liste von dreizehn Einsatzorten. Zwei Filme aus echten Projektbildern erzeugt. |
| 20.11.2026 | 11 | Fassung aus Version 10 verworfen und entfernt. Neu: bewegte Bilder aus echten Straßenansichten als Störer, Teaser und Karte, neun Vorlagen L1 A bis L4 A (MP-27). `/immobilien2` ohne Hero und ohne zweiten Abschnitt, nur die Suche. |
| 20.11.2026 | 12 | Störer in die Suche `/immobilien2` eingebaut: breit mit Designsystem-Knopf, Karte auf Akzentfläche statt dunkel, schmale Zeile (MP-27). Bausteine nach `site-shared.jsx` verschoben. Drei weitere Filme im Stil der Makler-Filme. Vorlagen: Startscreens mit Film für Startseite, Bauträger und Story, dazu je zwei bis vier Elemente pro Seite. |
| 20.11.2026 | 13 | Suche `/immobilien2`: nur noch zwei Störer, elf Beispielobjekte. Startseite: Störer-Band mit Film nach dem UNIO-Versprechen. Startscreens mit Film eingebaut und umschaltbar: Bauträger (Herbst), Story (Straße), Startseite zum Test (Eckhaus). Nebenbei behoben: Der Filter Objektart ließ die Suche abstürzen, weil den Objekten das Feld `tags` fehlt. |
| 20.11.2026 | 14 | Variante 3 angelegt: alle Seiten der Variante 2 unter Adressen mit 3, mit den Filmen im Stil der Makler-Filme. Variante 2 zeigt nur noch die ruhigen Filme, der Umschalter kennt nur noch Film und Bisher. |
| 20.11.2026 | 14a | Menüpunkt Immobilien führt in Variante 2 und 3 auf die neue Suche (`/immobilien2`, `/immobilien3`) statt in die App. Variante 1 unverändert. |
| 22.11.2026 | 15 | Trennpunkte in Variante 2 und 3 überall durch Kommas ersetzt (MP-28). Störer-Band der Startseite über die volle Breite, ohne Kasten, Film unten bündig. Fünf weitere Vorlagen für die Highlight-Objekte (1D bis 1H). |
| 22.11.2026 | 15a | Störer-Band: Text und Knopf unten links statt oben. |
| 22.11.2026 | 15b | Bauträger, Abschnitt "Projekte planbar und erfolgreich machen." (System): senkrechte Linien im Hintergrund entfernt, in Variante 2 und 3. |
| 22.11.2026 | 16 | Schriften geprüft: keine Claude- oder Anthropic-Schriften. Symbole, die Power Grotesk und Outfit fehlen, kommen in Variante 2 und 3 aus der eigenen Schrift "UNIO Symbole" statt aus der Systemschrift. Knöpfe und Kartensteuerung nutzen die Marken-Schrift (MP-29). |
| 23.11.2026 | 17 | Bewegung und Bedienung nach "20 Principles of UX & Animation": kürzere Reaktionszeiten, größere Klickflächen, Rütteln bei Fehlern, tolerante Suche, Suchknopf sucht (MP-30). Variante 3: ruhigere Startscreen-Filme, schnelle Fassung umschaltbar. |
| 23.11.2026 | 17a | Prinzipien aus vier weiteren Reels: ausgeglichene Zeilen, getönte Schatten, Platzhalter beim Laden, leerer Zustand der Suche, Karten gleiten beim Filtern, gleich breite Ziffern. Karte in Variante 2 und 3 auf OpenStreetMap, weil CARTO einen Schlüssel verlangt. |
| 23.11.2026 | 18 | Kürzere Bewegungsdauern und stärkerer Knopf-Druck zurückgenommen. Feststehende Heroes verschwinden, wenn sie verdeckt sind, ihr Film pausiert. Kein Bildtausch beim Laden in Variante 3, kein Aufblitzen des falschen Heros bei `?hero=`. Neu: Variante 4 mit Bewegung aus 2 und Farben aus 3 (MP-31). |
| 01.12.2026 | 19 | Neue Immobilien-Suche auf `/immobilien2` mit den echten Live-Objekten: Suchleiste mit Feldern, Schnellfilter mit Bild, Preis- und Flächenverteilung, Zahlen an allen Optionen, Filterblatt, Chips, Karte mit Preis-Pins und Gruppen, Vorschläge bei null Treffern, teilbare Adresse (MP-32). |
| 01.12.2026 | 20 | Suche überarbeitet: Titel "Immobilien.", mehr Weißraum, eine Filterleiste auf dem Raster statt drei Ebenen, Navigation gleitet beim Scrollen weg. Drei wählbare Ansichten: Karte, strukturierte Liste mit schema.org-Daten, lernender Feed (MP-33). |
| 01.12.2026 | 21 | Suche: Makler oben rechts im Objektbild mit echter Zuordnung von den Detailseiten, Mietobjekte ergänzt, Liste als Kartenraster statt Tabelle, Feed links mit Lagekarte und Preisvergleich statt Lern-Hinweis, Feed am Handy vollflächig mit Seitennavigation und unterer Leiste (MP-34). |
| 01.12.2026 | 21a | Suche: Preis pro m² überall entfernt. Feed: ganzer Textblock führt auf die Detailseite, nach dem Zurückgehen steht der Feed wieder beim selben Objekt. |
| 01.12.2026 | 22 | Cookie-Hinweis im UNIO Design mit Einstellungen, gleich großen Knöpfen und Karten-Platzhalter. Firmierung UNIO-VERSE GmbH laut Impressum. Einladung "Dein Platz im CIRCLE." auf `/partner2` neu formatiert, Raster dort unter 1100 Pixel dreispaltig (MP-35). |
| 01.12.2026 | 22a | Bezeichnung der Founder: überall nur "Founder", ohne Zusatz. Betrifft das Makler-Register `MAKLER_DB` (CIRCLE-Streifen, Übersicht `/partner2`, Film im Hero der CIRCLE-Seite), die Ansprechpartner-Kachel im System-Bereich und die Makler-Angaben zu Wenzel Wächter auf den Objektseiten `/projekt2` und `/ux/objekt2` samt Chat. Für die Plattform: bei Foundern als Rolle nur "Founder" ausgeben. Die Disziplinen (Vertrieb, Marketing, Technologie) stehen weiter nur auf der Story-Seite. |
| 01.12.2026 | 22b | Seitliche Scroll-Reihen (zuerst aufgefallen bei den Schnellfiltern der Suche am Handy) ließen sich beim Wischen 5 Pixel nach oben und unten schieben. Ursache: die unsichtbaren Klickflächen um Knöpfe (MP-30) ragen über die Reihe hinaus, und eine Reihe mit `overflow-x: auto` scrollt dann auch senkrecht. Behoben mit `overflow-y: hidden` an der Reihe und als allgemeine Regel für alle Reihen mit `overflow-x: auto` im Stilblock der Varianten 2 bis 4. Für die Plattform: seitliche Reihen immer mit `overflow-y: hidden` anlegen. |
| 01.12.2026 | 23 | Projektseite neu geordnet (MP-36): Galerie zuerst und ohne leere Felder, Kopf mit Preisrahmen und Eckdaten, Einheiten als Preisliste mit Filter und Sortierung, Ansprechperson als haftende Karte mit einem Knopf, Anfrage als Blatt, Lage mit Karte und Umgebungswerten. Suche: Projekte zählen als Projekte, Thema Projekte zeigt breite Projektkarten mit Preisrahmen, Verfügbarkeit und den günstigsten freien Wohnungen. Berichtigung: Projekte nennen live eine Ansprechperson, sie steht jetzt auf jeder Projektkarte. Fünf neue Befunde in Abschnitt 6. |
| 01.12.2026 | 24 | Kontaktkarte (MP-37): nie schwarz, Standard Beige, Orange zum Vergleich über `?karte=orange`. Neu in der Karte: Website der Person und "Weitere Immobilien von ..." als seitliche Reihe, jetzt auch auf den Projektseiten. Neue Regel in `CLAUDE.md`: Karten und Kästen ohne schwarzen Hintergrund. |
| 01.12.2026 | 25 | Projektkarte (MP-38): rechte Seite nach zwei Awwwards Sites of the Day neu gesetzt (zwei Schriftstufen, freie Stückzahl als große Ziffer, Haarlinien, Bildwechsel beim Überfahren einer Wohnung). Projekttitel: Werbezeilen sind keine Projektnamen mehr, stattdessen Art und Bezirk. 41 freie Einheiten stehen einzeln in der Objektliste, ein Pin je Projekt, neue Objektart Gewerbe. Kontaktkarte auf das UNIO Beige `--paper-2` berichtigt. Drei neue Regeln in `CLAUDE.md`. |
| 01.12.2026 | 26 | Variante 3: Die Startscreens zeigen jetzt die schnelle Film-Fassung als Standard (bisher die ruhigere), die ruhigere bleibt über `?hero=langsam` und im Umschalter erreichbar. Kontaktkarte: Entscheidung für Beige, die orange Fassung (`?karte=orange`) ist entfernt. |
| 01.12.2026 | 26a | Der Umschalter unten links (Hero-Fassungen auf Startseite, Bauträger und Story) ist in allen Varianten entfernt (Vorgabe Daniel). Die Fassungen bleiben über die Adresse erreichbar: `?hero=alt`, auf der Startseite zusätzlich `a`, `d`, `e`, `f`, in Variante 3 `?hero=langsam`. |
| 02.12.2026 | 27 | Philipp Trattner: Porträt und Film neu aus dem echten Foto von seiner Website, mit offenem Lächeln. Das Gesicht ist im Film auf dem Standbild festgehalten, damit die Film-KI es nicht verändert. CIRCLE-Film mit dem neuen Abschnitt neu geschnitten, Schnittzeiten unverändert. |
| 02.12.2026 | 27a | Philipp Trattner: Ausdruck entspannt. Das breite Lächeln der ersten Fassung wirkte eingefroren gestellt, neu ist ein leichtes, lockeres Lächeln mit nur leicht sichtbaren Zähnen. Standbild, Film und CIRCLE-Film ersetzt. Als zweite Wahl liegt eine ruhige Fassung mit geschlossenem Mund vor (nicht eingebaut). |
| 02.12.2026 | 27b | Philipp Trattner: Film mit natürlicher Bewegung wie die anderen (langsame Kamerafahrt um 11 Prozent, leichte Kopfbewegung, Lächeln verändert sich, ein kurzes Blinzeln). Nur die Augenpartie stammt aus dem Standbild und wird mitgeführt. Film 4,3 Sekunden. CIRCLE-Film erneut geschnitten, Schnittzeiten unverändert. |
| 02.12.2026 | 27c | Die neue Fassung von Philipp Trattner erschien auf der Startseite nicht, obwohl dort dieselben Dateien eingebunden sind: Die Vorschau liefert alles unter `/assets` mit einem Jahr Zwischenspeicher aus (`max-age=31536000, immutable`), Browser zeigten deshalb die alte Datei gleichen Namens. Neu: Porträt-Bilder und Filme (`assets/team/editorial`) tragen in Variante 2 bis 4 eine Versionsangabe aus ihrem Inhalt (`?v=2fa41a6c`), gesetzt vom Bau-Schritt (`window.UNIO_ED`, Helfer `edDatei` in `site-shared.jsx`). Für die Plattform gilt dasselbe: ersetzte Bilder brauchen eine neue Adresse oder kürzeren Zwischenspeicher. |
| 02.12.2026 | 28 | Marianne: Porträt und Film im Stil der Serie aus dem Foto von Daniel, gleicher Ablauf wie bei Philipp Trattner (Standbild, Film mit Kamerafahrt um 14 Prozent, ein kurzes Blinzeln). Gewählt ist die flüssigste von acht Fassungen (12 verschiedene Bilder je Sekunde, die Serie hat 24, Philipp Trattner und Alexander Maurer 6 bis 8). Die Dateien liegen in `docs/makler-praesenz/portraits/` und sind noch nicht eingebaut: Nachname, Rolle und Adresse ihrer Seite fehlen. Philipp Trattner: geprüft, dass die Vorschau in Variante 2 bis 4 die neue Fassung ausliefert (Prüfsummen von Bild, Film und CIRCLE-Film stimmen mit dem Repo überein). |
| 02.12.2026 | 28a | Marianne in den Vorschau-Varianten 2 bis 4 ergänzt (Vorgabe Daniel): Gesichter-Streifen auf Startseite und CIRCLE-Seite, Übersicht `/partner2` (jetzt 13 Menschen). Vorerst nur mit Vornamen, zweite Zeile leer, kein Verweis. Die Porträt-Kachel hält den Platz der zweiten Zeile frei, wenn sie fehlt. Dateien nach `assets/team/editorial/` verschoben. Nicht im geschnittenen CIRCLE-Film. |
| 02.12.2026 | 28b | Neue Gesichter nur in der Übersicht (Vorgabe Daniel): Marianne steht nicht mehr im Gesichter-Streifen auf Startseite und CIRCLE-Seite, nur noch auf `/partner2` hinter "Alle Partner ansehen". Neues Feld `nurUebersicht` in `MAKLER_DB`, Regel in `CLAUDE.md`. Für die Plattform: je Person ein Schalter, ob sie im Streifen der Startseite steht. |
| 02.12.2026 | 29 | Große Bildschirme (MP-39): Ab 1920 Pixel Fensterbreite bleibt die Komposition gleich und steht mittig, vorher wuchsen Raster und Karten weiter, während Schrift und Knöpfe stehen blieben. Umgesetzt im Bau-Schritt über die Größen `--vw`, `--luft` und `--rand`, unter 1920 Pixel unverändert. Navigation und Hilfslinien nachgezogen, sechs Abschnitte mit 7 statt 6 Prozent Rand berichtigt, Überbreite der Story-Seite am Handy (reduzierte Bewegung) behoben. Vorbilder gemessen: ERA Residence und Horizonte Village wachsen mit, Apple und Linear halten die Größe fest. Befund: Filme der Startscreens nur 1280 mal 720 Pixel. |
| 03.12.2026 | 30 | Startscreen-Film neu (MP-40): Besichtigung auf einer Penthouse-Dachterrasse mit Blick auf die Votivkirche, als Zeitraffer mit durchgehender Bewegung auf verschiedenen Wegen, Farben wie im ursprünglichen Startvisual, 1920 x 1080. Von Daniel gewählt, in den Varianten 2 bis 4 eingebaut. Der bisherige Eckhaus-Film bleibt über `?hero=eckhaus`. |
| 03.12.2026 | 30a | Startscreen-Film: Hintergrund wie in Wien nach echten Fotos (Votivkirche mit zwei gleich hohen Türmen und Rautendach, Sigmund-Freud-Park, Gründerzeitdächer, Wienerwald statt erfundenem Hochhaus). Bewegung unverändert. Bewegte Bilder `assets/video/leb-*` mit Versionsangabe. |
| 03.12.2026 | 30b | Dachterrassen-Film nur auf `/3` (Wahl Daniel), Variante 2 und 4 wieder mit dem Eckhaus. Vorgerendertes Startbild auf `/3` gleich auf die Dachterrasse gesetzt (kein Aufblitzen). Nebenbei berichtigt: In Variante 3 und 4 trugen die umbenannten Filme die Versionsangabe der Variante-2-Datei. |
| 03.12.2026 | 30c | Startscreen auf `/3` vorerst wieder mit dem Film vor dem Hintergrund-Tausch (Wunsch Daniel): Beim Einsetzen des neuen Hintergrunds blieb um die Personen ein heller Rand vom alten Hintergrund stehen. Die Korrektur entsteht lokal und kommt erst nach Daniels Freigabe auf die Seite. |
| 03.12.2026 | 30d | Startscreen auf `/3` wieder mit Wiener Hintergrund (Freigabe Daniel), jetzt ohne hellen Rand um die Personen: Personen ohne Sicherheitsrand ausgespart, an den Kanten anteilig nach der Farbe der Person. Ohne neue KI-Erzeugung. |
| 03.12.2026 | 31 | Neue Datei [UMSETZUNG_MARCIN.md](UMSETZUNG_MARCIN.md): alle Änderungen im aktuellen Stand zur Umsetzung, nach Seiten geordnet (Grundlagen, Daten, Startseite, Suche, Projektseite, Objektseite, CIRCLE-Seite, Partner-Übersicht, Bauträger und Story, Dateien, Live-Fehler, Offenes, Fragen). Verworfenes ist dort nicht mehr enthalten, die Geschichte bleibt hier. |
| 04.12.2026 | 32 | Suche oder Explore (MP-41): Die Immobilien-Seite bietet zuerst die Wahl Suche (Liste, Karte) oder Explore (der bisherige Feed), Reiter über der Filterleiste. Liste und Karte am Schreibtisch in der Leiste, am Handy schwebend unten. Adresse `?ansicht=explore`. Startseite: "Immobilie finden" und "Alle Immobilien" führen zur eigenen Suche, Maxingstraße 72 zur Projektseite auf der Website. [UMSETZUNG_MARCIN.md](UMSETZUNG_MARCIN.md) nachgezogen (3.6, 4.0). |
| 04.12.2026 | 33 | Explore mit Galerie und Feed (MP-42): Galerie als endloses Bildermosaik wie die Explore-Seite von Instagram, Tippen öffnet den Feed beim Objekt. Umschalter Galerie, Feed an derselben Stelle wie Liste, Karte. Adresse `?ansicht=explore` Galerie, `?ansicht=feed` Feed. [UMSETZUNG_MARCIN.md](UMSETZUNG_MARCIN.md) nachgezogen (4.0, 4.5a, Befund 15). |
| 04.12.2026 | 34 | Galerie näher an Instagram (MP-43): fast ohne Abstand, unregelmäßig mit hohen und großen Kacheln, dicht gepackt, Handy immer drei Spalten, Bildfolge in hohen Kacheln, Symbole, Werte beim Überfahren in der Mitte. Feed Version 2 mit Beiträgen zur Abstimmung (`?feed=2`). [UMSETZUNG_MARCIN.md](UMSETZUNG_MARCIN.md) nachgezogen (4.5a, 4.5b). |
| 29.12.2026 | 35 | Entwürfe für die Produktvorteile auf der Startseite nach vonder.ai (MP-44): Liste, Reihe, Netz, Fragen und alle drei zusammen, nur über `?vorteile=` sichtbar. Zur Abstimmung, noch nicht umsetzen. |
| 29.12.2026 | 36 | Netz neu gebaut und vor die Zahlen gesetzt, dichte Fassung bei NOVA. Reihe als Entwurf auf CIRCLE- und Bauträger-Seite (`?reihe=1`). Analyse von vonder.ai in `ANALYSE_VONDER.md` (MP-45). Zur Abstimmung, noch nicht umsetzen. |
| 29.12.2026 | 37 | "Fünf Hebel" auf der CIRCLE-Seite als Liste mit fünf eigenen Szenen (MP-46), `?hebel=0` zeigt die bisherige Fassung. |
| 29.12.2026 | 38 | Liste mit Bild überarbeitet: mehr Weißraum, kleine Überschrift, leichtere Titel, ein Element je Bild (MP-46). Gilt für "Fünf Hebel" und den Entwurf A der Startseite. |
