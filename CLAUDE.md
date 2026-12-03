# UNIO Repo: Arbeitsregeln

## Gestaltungs-Prozess (gilt für jedes neue oder überarbeitete Element)

Vorgabe von Daniel, 20.11.2026: Bevor ein Element gestaltet wird, immer zuerst ansehen, wie es die Besten lösen.

1. Vorbilder prüfen: ausgezeichnete Seiten (Awwwards, Sites of the Day und die Element-Sammlungen dort) und die international besten Plattformen der jeweiligen Aufgabe (zum Beispiel Airbnb, Apple, Compass, Linear). Zwei bis drei konkrete Beispiele je Element, mit Quelle.
2. Leitfrage: Wie würde Apple das lösen? Weniger Ebenen, ein Element pro Aufgabe, nichts springt.
3. Raster: Alles sitzt auf demselben Raster (Rand 6vw, 12 Spalten, Abstand 24 Pixel). Kopfzeilen von Abschnitten nutzen das Spaltenmass der Komponente `Chapter`. Kontrolle mit `?raster=1` oder Taste G. Große Bildschirme (Vorgabe von Daniel, 02.12.2026): Ab 1920 Pixel Fensterbreite bleibt die Komposition gleich und steht mittig, der Inhalt wird nicht breiter als 1690 Pixel. Der Bau-Schritt stellt dafür in Variante 2 bis 4 Angaben in Fensterbreite um (`grosseSchirme` in `build/build.mjs`, Größen `--vw`, `--luft`, `--rand`). Jedes neue Element auch bei 2560 und 3840 Pixel Breite ansehen.
4. Text gehört in oder an das Element, nie lose darunter gestapelt. Namen brechen nicht um und werden nicht abgeschnitten.
5. Erst Vorschau, dann Abstimmung: Neues entsteht als Variante 2 (Adresse mit 2 am Ende, zum Beispiel `/2`, `/makler2`). Variante 1 bleibt unverändert, bis Daniel freigibt.
6. Jede Änderung wird in `docs/makler-praesenz/UEBERGABE_MARCIN.md` nachgezogen, damit Marcin sie in die Plattform übernehmen kann.

## Schreibregeln

- Keine Geviertstriche oder Halbgeviertstriche, auch nicht in Kommentaren.
- Keine Trennpunkte (Mittelpunkt als Trenner zwischen Angaben). Stattdessen Komma oder eigene Zeile. Vorgabe von Daniel, 22.11.2026. Der Bau-Schritt ersetzt sie in Variante 2 und 3 als Sicherheitsnetz, neue Texte kommen trotzdem ohne aus.
- Nur die Marken-Schriften Power Grotesk und Outfit (über `var(--font-display)` und `var(--font-mono)`), keine anderen Schriften. Symbole, die beiden fehlen, kommen in Variante 2 und 3 aus "UNIO Symbole" (`assets/fonts/symbole`). Knöpfe und Felder erben die Seitenschrift.
- Firmierung: Die Marke heißt UNIO (immer in Großbuchstaben). Das Unternehmen heißt laut Impressum UNIO-VERSE GmbH, Kärntner Straße 12/6-9, 1010 Wien, FN 678047 d. In Rechtstexten, im Cookie-Hinweis und überall, wo die Firma genannt wird, genau so schreiben (Quelle im Code: `UNIO_FIRMA` in `site-shared.jsx`).
- Founder tragen überall, wo sie bei den Maklern oder an einem Objekt gezeigt werden, nur die Bezeichnung "Founder", ohne Zusatz (keine Disziplin, kein Ort, kein "Makler"). Vorgabe von Daniel, 01.12.2026. Founder sind: Wenzel Wächter, Nikita Neznamov, Johannes Lindner, Florian Hörmann, Fabian Fuhrmann, Jacob Kapsch, Daniel Hayden, Marcin Fituch.
- Neue Gesichter (Makler und Partner, die dazukommen) erscheinen nur in der Übersicht hinter "Alle Partner ansehen" (`/partner2`), nicht im Gesichter-Streifen auf Startseite und CIRCLE-Seite. Im Register `MAKLER_DB` dafür `nurUebersicht: true` setzen. Vorgabe von Daniel, 02.12.2026.
- Karten und Kästen (Kontaktkarte, Störer, Teaser) bekommen nie einen schwarzen Hintergrund. Zur Wahl stehen das UNIO Beige (`var(--paper-2)`, dieselbe Fläche wie die hellen Abschnitte) und Orange (`var(--signal)`). Die Kontaktkarte der Ansprechperson ist beige, nicht orange. Keine Farbtöne, die es auf der Seite sonst nicht als Fläche gibt. Vorgabe von Daniel, 01.12.2026.
- Projekte in Listen: Nur ein kurzer Name (bis 28 Zeichen, zum Beispiel RUBAN) gilt als Projektname. Lange Werbezeilen der Plattform werden nicht als Titel gezeigt, stattdessen Art und Bezirk ("Wohnbau in Landstraße", `sUeberschrift` in `suche-neu.jsx`). Freie Einheiten eines Projekts stehen zusätzlich einzeln in der Objektliste. Vorgabe von Daniel, 01.12.2026.
- Gestaltung geht vor Portal-Logik: Maßstab sind ausgezeichnete Seiten (Awwwards Site of the Day), nicht Portale wie Zillow. Vorgabe von Daniel, 01.12.2026.
- Keine erfundenen Namen, Zahlen oder Stimmen. Echte Partner aus `MAKLER_DB` in `ui_kits/homepage/site-shared.jsx`.

## Bauen

`node build/build.mjs` erzeugt `dist/` (Varianten 1 bis 4). Varianten 3 und 4 (Adresse mit 3 bzw. 4 am Ende) entstehen automatisch aus Variante 2 und unterscheiden sich nur in den Filmen: 2 zeigt die ruhigen, 3 die schnelleren im Stil der Makler-Filme (seit 01.12.2026 auch in den Startscreens von Bauträger und Story; der Startscreen der Startseite zeigt seit 03.12.2026 nur in Variante 3 die Besichtigung auf der Dachterrasse, dort bleibt der Eckhaus-Film über `?hero=eckhaus`; Variante 2 und 4 zeigen das Eckhaus), 4 die Bewegung von 2 mit den warmen Farben von 3. Die Vorschau-Seite `unio-verse.vercel.app` zeigt den Stand von `main`.
