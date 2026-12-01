/* Projekte der Live-Plattform app.unio.at fuer die Projektseite in Variante 2 bis 4, Stand 01.12.2026.
   Quelle: oeffentliche Schnittstelle /api/listing/search (Projekt, Preisrahmen, Einheiten mit Top, Zimmer, Flaeche, Preis, Status)
   und die jeweilige Seite /project/{slug} (Galerie, Texte, Lage, Umgebung, Ansprechperson).
   Texte unveraendert, nur Striche und senkrechte Striche durch Kommas ersetzt. Umgebung: die vier Werte und je Gruppe
   Anzahl und naechste Entfernung in Metern, wie auf der Live-Seite ausgewiesen.
   mk verweist auf MAKLER_DB, mkName steht bei Ansprechpersonen, die dort nicht gefuehrt sind.
   Nicht von Hand bearbeiten: im Betrieb kommen die Daten direkt aus der Plattform. */
window.PROJEKT_DATEN = {
"ruban": {
"id": "p7",
"slug": "ruban",
"name": "RUBAN",
"art": "Wohnbau",
"plz": "1070",
"kurz": "Wo historischer Charme aus dem Biedermeier auf zeitgemäßen Wohnkomfort trifft, entsteht im begehrten 7. Wiener Gemeindebezirk eine exklusive Rückzugsoase. RUBAN vereint traditionelle Architektur-Eleganz mit innovativer Smart-Home-Technologie zu einem einzigartigen urbanen Lebensgefühl.",
"zeile": null,
"text": [
"Das Ensemble RUBAN verwandelt ein denkmalwürdiges Biedermeierjuwel durch eine sorgfältige Generalsanierung und eine moderne Dachaufstockung in ein einmaliges Wohnrefugium im Herzen von Neubau. Die Wohneinheiten sowie flexibel nutzbare Gewerbeflächen verbinden klassische Details wie Fischgrätparkett und Flügelfenster nahtlos mit neuster Haustechnik. Für maximalen Wohnkomfort sorgen app-gesteuerte Klimatisierungs- und Sonnenschutzsysteme, hochwertige Ausstattungslinien sowie durchdachte Raumschnitte. Ruhige Innenhof-Freiflächen, sonnige Balkone und weitläufige Dachterrassen schaffen grüne Freiräume mitten im pulsierenden Stadtleben. Dank der zentralen Lage in der Kaiserstraße genießen Sie hier eine erstklassige Infrastruktur gepaart mit einer geschützten, privaten Atmosphäre."
],
"punkte": [
"Wohnungsgrößen und -typen mit Außenbereichen, für jede Lebenssituation",
"Dachterrassen mit optionalen Outdoor-Küchen und Whirlpools",
"Kellerabteile und Fahrradraum",
"Aufzug"
],
"lage": "Zentrale Innenstadtlage in 1070 Wien mit Innenhof und großflächigen Dachterrassen; gute Anbindung an die innerstädtische Infrastruktur.",
"bilder": [
"https://fra1.digitaloceanspaces.com/unio-prod/project-draft-upload/2192a495-75de-48d5-8392-0be1b3fbb3ad/media/fcffb350-bf78-4f85-b27a-429b18b79823-c_2023-zoomvp_crownd-kaiserstrasse-52_c01.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/project-draft-upload/2192a495-75de-48d5-8392-0be1b3fbb3ad/media/8aab4f51-8fa5-4073-9343-fcfd8697a42a-c_2023-zoomvp_crownd-kaiserstrasse-52_c02.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/project-draft-upload/2192a495-75de-48d5-8392-0be1b3fbb3ad/media/c3ce9416-641e-4e76-a238-e3f7aff52d93-c_2023-zoomvp_crownd-kaiserstrasse-52_c03.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/project-draft-upload/2192a495-75de-48d5-8392-0be1b3fbb3ad/media/247e899e-de2f-496a-bb05-df4c289fe9fb-c_2023-zoomvp_crownd-kaiserstrasse-52_c05_drone.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/project-draft-upload/2192a495-75de-48d5-8392-0be1b3fbb3ad/media/d8309e6e-e691-4959-a5dd-bfcb37150b9d-c_2023-zoomvp_crownd-kaiserstrasse-52_c04_drone.jpg"
],
"gesamt": 17,
"frei": 17,
"reserviert": 0,
"preis": [
197000,
3250000
],
"qm": [
40.22,
197.54
],
"zi": [
1,
5
],
"einheiten": [
{
"slug": "exklusive-3-etagen-familienoase-in-1070-wien-mit-eiegenem-weinkeller-privatem-freibereich-top-1",
"top": "Top 1",
"art": "Wohnung",
"zi": 4,
"qm": 191.51,
"preis": 2249000,
"status": "frei",
"img": "https://fra1.digitaloceanspaces.com/unio-prod/draft-upload/2192a495-75de-48d5-8392-0be1b3fbb3ad-property-0/media/a7c28ab5-f503-403e-882c-ebbe160563ba-c_2023-zoomvp_crownd-kaiserstrasse-52_top01_c01.jpg",
"t": "Exklusive 3-Etagen-Familienoase in 1070 Wien mit eiegenem Weinkeller & Privatem Freibereich"
},
{
"slug": "spektakulaere-4-zimmer-gartenwohnung-ueber-2-ebenen-mit-grossem-eigengarten-balkon-in-1070-top-2",
"top": "Top 2",
"art": "Wohnung",
"zi": 4,
"qm": 127.61,
"preis": 1589000,
"status": "frei",
"img": "https://fra1.digitaloceanspaces.com/unio-prod/draft-upload/2192a495-75de-48d5-8392-0be1b3fbb3ad-property-1/media/e2054df5-02d8-4e1d-bf77-da1652e18d10-c_2023-zoomvp_crownd-kaiserstrasse-52_top02_c02.jpg",
"t": "Spektakuläre 4-Zimmer-Gartenwohnung über 2 Ebenen mit großem Eigengarten & Balkon in 1070 Wien"
},
{
"slug": "grosszuegige-4-zimmer-altbauwohnung-mit-3-en-suite-baedern-loggia-balkon-in-1070-wien-apt-3-4",
"top": "Apt. 3+4",
"art": "Wohnung",
"zi": 4,
"qm": 135.94,
"preis": 1349000,
"status": "frei",
"img": "https://fra1.digitaloceanspaces.com/unio-prod/draft-upload/2192a495-75de-48d5-8392-0be1b3fbb3ad-property-2/media/31a6a0e8-9aa6-43e9-8c90-3544a2817b0c-c_2023-zoomvp_crownd-kaiserstrasse-52_top03_c02.jpg",
"t": "Großzügige 4-Zimmer-Altbauwohnung mit 3 En-Suite-Bädern, Loggia & Balkon in 1070 Wien"
},
{
"slug": "stilvolle-3-zimmer-altbauwohnung-mit-2-baedern-balkon-loggia-im-begehrten-1070-wien-top-5",
"top": "Top 5",
"art": "Wohnung",
"zi": 3,
"qm": 79.9,
"preis": 798000,
"status": "frei",
"img": "https://fra1.digitaloceanspaces.com/unio-prod/draft-upload/2192a495-75de-48d5-8392-0be1b3fbb3ad-property-4/media/ed7b4975-f7b4-495c-969f-fcf8bed1e517-c_2023-zoomvp_crownd-kaiserstrasse-52_2_.jpg",
"t": "Stilvolle 3-Zimmer-Altbauwohnung mit 2 Bädern, Balkon & Loggia im begehrten 1070 Wien"
},
{
"slug": "stilvolle-3-zimmer-altbauwohnung-mit-balkon-loggia-im-begehrten-1070-wien-top-6",
"top": "Top 6",
"art": "Wohnung",
"zi": 3,
"qm": 78.49,
"preis": 945000,
"status": "frei",
"img": "https://fra1.digitaloceanspaces.com/unio-prod/draft-upload/2192a495-75de-48d5-8392-0be1b3fbb3ad-property-5/media/8c0d23cd-e491-47c4-98c2-0cfe634df99e-c_2023-zoomvp_crownd-kaiserstrasse-52_c05_drone.jpg",
"t": "Stilvolle 3-Zimmer-Altbauwohnung mit Balkon & Loggia im begehrten 1070 Wien"
},
{
"slug": "elegante-2-zimmer-altbauwohnung-im-begehrten-1070-wien-top-7",
"top": "Top 7",
"art": "Wohnung",
"zi": 2,
"qm": 53.62,
"preis": 599000,
"status": "frei",
"img": "https://fra1.digitaloceanspaces.com/unio-prod/draft-upload/2192a495-75de-48d5-8392-0be1b3fbb3ad-property-6/media/8e37dd68-f725-4e95-937b-0dace9aa0723-c_2023-zoomvp_crownd-kaiserstrasse-52_top03_c03.jpg",
"t": "Elegante 2-Zimmer-Altbauwohnung im begehrten 1070 Wien"
},
{
"slug": "elegante-2-zimmer-wohnung-mit-balkon-loggia-in-1070-wien-top-8",
"top": "Top 8",
"art": "Wohnung",
"zi": 2,
"qm": 57.5,
"preis": 685000,
"status": "frei",
"img": "https://fra1.digitaloceanspaces.com/unio-prod/draft-upload/2192a495-75de-48d5-8392-0be1b3fbb3ad-property-7/media/95f96e48-8a88-4d11-9d11-d2bb9de13293-c_2023_zoomvp_crownd_kaiserstrasse_52_top03_c02.jpg",
"t": "Elegante 2-Zimmer-Wohnung mit Balkon & Loggia in 1070 Wien"
},
{
"slug": "exklusives-1-zimmer-studio-im-begehrten-1070-wien-top-9",
"top": "Top 9",
"art": "Wohnung",
"zi": 1,
"qm": 44.94,
"preis": 455000,
"status": "frei",
"img": "https://fra1.digitaloceanspaces.com/unio-prod/draft-upload/2192a495-75de-48d5-8392-0be1b3fbb3ad-property-8/media/bb4f4262-93cc-4d42-8eef-d185d12b2c19-c_2023_zoomvp_crownd_kaiserstrasse_52.jpg",
"t": "Exklusives 1-Zimmer-Studio im begehrten 1070 Wien"
},
{
"slug": "kompaktes-1-zimmer-studio-im-begehrten-1070-wien-top-10",
"top": "Top 10",
"art": "Wohnung",
"zi": 1,
"qm": 40.22,
"preis": 415000,
"status": "frei",
"img": "https://fra1.digitaloceanspaces.com/unio-prod/draft-upload/2192a495-75de-48d5-8392-0be1b3fbb3ad-property-9/media/5b4bf8ae-3699-4322-af83-cbaf02cc8c62-c_2023_zoomvp_crownd_kaiserstrasse_52.jpg",
"t": "Kompaktes 1-Zimmer-Studio im begehrten 1070 Wien"
},
{
"slug": "traumhafte-2-zimmer-altbauwohnung-mit-balkon-loggia-in-1070-wien-top-11",
"top": "Top 11",
"art": "Wohnung",
"zi": 2,
"qm": 69.74,
"preis": 835000,
"status": "frei",
"img": "https://fra1.digitaloceanspaces.com/unio-prod/draft-upload/2192a495-75de-48d5-8392-0be1b3fbb3ad-property-10/media/64355aab-de76-49e5-a7d1-fbeae823295d-c_2023-zoomvp_crownd-kaiserstrasse-52_c04_drone.jpg",
"t": "Traumhafte 2-Zimmer-Altbauwohnung mit Balkon & Loggia in 1070 Wien"
},
{
"slug": "exklusive-2-zimmer-dachgeschosswohnung-mit-balkon-terrasse-in-1070-wien-top-12",
"top": "Top 12",
"art": "Wohnung",
"zi": 2,
"qm": 64.52,
"preis": 898000,
"status": "frei",
"img": "https://fra1.digitaloceanspaces.com/unio-prod/draft-upload/2192a495-75de-48d5-8392-0be1b3fbb3ad-property-11/media/b974681f-82b6-472e-a4b4-cf7484fde71a-c_2023-zoomvp_crownd-kaiserstrasse-52_top12_c01.jpg",
"t": "Exklusive 2-Zimmer-Dachgeschosswohnung mit Balkon & Terrasse in 1070 Wien"
},
{
"slug": "exklusives-4-zimmer-penthouse-mit-dachterrasse-pool-option-in-1070-wien-top-13",
"top": "Top 13",
"art": "Wohnung",
"zi": 4,
"qm": 147.43,
"preis": 2450000,
"status": "frei",
"img": "https://fra1.digitaloceanspaces.com/unio-prod/draft-upload/2192a495-75de-48d5-8392-0be1b3fbb3ad-property-12/media/4b9ba07c-5c8d-4df4-96ea-e037cb1f0ee7-c_2023-zoomvp_crownd-kaiserstrasse-52_top15_c02.jpg",
"t": "Exklusives 4-Zimmer-Penthouse mit Dachterrasse & Pool-Option in 1070 Wien"
},
{
"slug": "exklusive-3-zimmer-penthousewohnung-in-1070-wien-top-14",
"top": "Top 14",
"art": "Wohnung",
"zi": 3,
"qm": 117.85,
"preis": 1889000,
"status": "frei",
"img": "https://fra1.digitaloceanspaces.com/unio-prod/draft-upload/2192a495-75de-48d5-8392-0be1b3fbb3ad-property-13/media/8a1e3048-082b-413f-b1d8-4a54fbfb110e-c_2023-zoomvp_crownd-kaiserstrasse-52_top14_c04.jpg",
"t": "Exklusive 3-Zimmer-Penthousewohnung in 1070 Wien"
},
{
"slug": "spektakulaeres-5-zimmer-penthouse-mit-rooftop-pool-option-in-1070-wien-top-15",
"top": "Top 15",
"art": "Wohnung",
"zi": 5,
"qm": 197.54,
"preis": 3250000,
"status": "frei",
"img": "https://fra1.digitaloceanspaces.com/unio-prod/draft-upload/2192a495-75de-48d5-8392-0be1b3fbb3ad-property-14/media/a640e665-930e-4d58-8edd-eed544414a66-c_2023-zoomvp_crownd-kaiserstrasse-52_top15_c01.jpg",
"t": "Spektakuläres 5-Zimmer-Penthouse mit Rooftop-Pool-Option in 1070 Wien"
},
{
"slug": "top-3-4-ge2",
"top": "Top 3+4+GE2",
"art": "Wohnung",
"zi": 4,
"qm": 135.94,
"preis": 1818000,
"status": "frei",
"img": "https://fra1.digitaloceanspaces.com/unio-prod/draft-upload/8f1f3bd3-f430-4ba1-89c9-990a6c34a545/media/3af26764-e03a-4ede-9303-5339c059dad3-c_2023-zoomvp_crownd-kaiserstrasse-52_top03_c03.jpg",
"t": null
},
{
"slug": "moderne-gewerbeflaeche-geschaeftslokal-in-bester-lage-in-1070-wien",
"top": null,
"art": "Gewerbe",
"zi": 2,
"qm": 35.27,
"preis": 197000,
"status": "frei",
"img": "https://fra1.digitaloceanspaces.com/unio-prod/project-draft-upload/2192a495-75de-48d5-8392-0be1b3fbb3ad/media/fcffb350-bf78-4f85-b27a-429b18b79823-c_2023-zoomvp_crownd-kaiserstrasse-52_c01.jpg",
"t": "Moderne Gewerbefläche / Geschäftslokal in bester Lage in 1070 Wien"
},
{
"slug": "grosszuegige-gewerbeflaeche-geschaeftslokal-in-bester-lage-in-1070-wien",
"top": null,
"art": "Gewerbe",
"zi": 3,
"qm": 98.01,
"preis": 469000,
"status": "frei",
"img": "https://fra1.digitaloceanspaces.com/unio-prod/project-draft-upload/2192a495-75de-48d5-8392-0be1b3fbb3ad/media/fcffb350-bf78-4f85-b27a-429b18b79823-c_2023-zoomvp_crownd-kaiserstrasse-52_c01.jpg",
"t": "Großzügige Gewerbefläche / Geschäftslokal in bester Lage in 1070 Wien"
}
],
"umgebung": {
"werte": [
[
"Zu Fuß",
"99",
"Sehr gut zu Fuß"
],
[
"Öffentlicher Verkehr",
"25",
"Wenige Treffer"
],
[
"Alltag",
"99",
"Sehr gute Nahversorgung"
],
[
"Schulen",
"5/10",
"Solides Angebot"
]
],
"orte": [
[
"Gesundheit",
7,
0
],
[
"Gastronomie",
8,
0
],
[
"Einkaufen",
3,
0
],
[
"Bildung",
1,
100
],
[
"Parken",
1,
100
]
]
},
"mail": "johannes@unio.at",
"tel": "+43 676 5027473",
"mk": "johannes-lindner"
},
"erstbezug-in-1030-wien-ihr-neues-zuhause-wartet-auf-sie": {
"id": "p11",
"slug": "erstbezug-in-1030-wien-ihr-neues-zuhause-wartet-auf-sie",
"name": "Erstbezug in 1030 Wien: Ihr neues Zuhause wartet auf Sie!",
"art": "Wohnbau",
"plz": "1030",
"kurz": null,
"zeile": "Erstbezug in der Schlachthausgasse 13: 27 Wohnungen zwischen Prater und Innenstadt",
"text": [
"Die Schlachthausgasse 13 liegt dort, wo der 3. Bezirk aufhört, laut zu sein. Die U3-Station liegt direkt vor dem Haus, der Stephansplatz ist in acht Minuten erreicht, der Prater in wenigen Gehminuten. Nahversorger, Kaffeehäuser und kurze Wege gehören zum Grätzel dazu.",
"Das Haus ist ein Neubau mit acht Geschossen, davon zwei Dachgeschosse. Auf den Etagen liegen 27 Wohnungen mit zwei bis vier Zimmern und 41 bis 141 m² Wohnfläche: kompakte 2-Zimmer-Wohnungen, 3-Zimmer-Wohnungen, die so geschnitten sind, dass wirklich drei Räume nutzbar bleiben, und im Dachgeschoß zwei Maisonetten mit Dachterrassen bis 54 m² und freiem Blick über die Dächer Richtung Prater. Viele Wohnungen haben Balkon, Loggia oder Terrasse, ein Teil ist zum ruhigen Innenhof orientiert.",
"Geheizt und gekühlt wird über Bauteilaktivierung in Kombination mit einer Luftwärmepumpe. Das heißt: im Sommer angenehme Temperaturen ohne Klimagerät, im Winter niedrige Betriebskosten. Der Heizwärmebedarf liegt bei 25,3 kWh/m²a, Energieklasse B, fGEE-Klasse A.",
"Innen sorgen Eichenparkett und Feinsteinzeug im Bad für Materialien, die man nicht nach fünf Jahren tauschen will. Ein Personenaufzug erschließt alle Geschosse, die Tiefgarage liegt im Haus. Dazu kommt ein gewölbter Weinkeller, den die Bewohner für private Abende nutzen können.",
"Fertigstellung 2026. Wer Wert auf modernes Wohnen legt, ohne dafür aus der Stadt hinauszufahren, findet hier den passenden Erstbezug."
],
"punkte": [],
"lage": "Die Schlachthausgasse 13 liegt dort, wo der 3. Bezirk aufhört, laut zu sein: zwischen Prater und Innenstadt, in einem Grätzel mit Nahversorgern, Kaffeehäusern und kurzen Wegen. Der Prater ist in wenigen Gehminuten erreicht, Laufrunden, Radwege und Grünraum liegen praktisch vor der Haustür, ohne dass man dafür aus der Stadt hinausfahren muss. Öffentliche Anbindung: U-Bahn: Die U3-Station \"Schlachthausgasse\" liegt direkt vor dem Haus, Stephansplatz in acht Minuten. Bus: Die Linien 77A und 80A ergänzen das Netz in die angrenzenden Grätzel. Straßenbahn: Die Linie 18 wird verlängert und verbindet Schlachthausgasse künftig direkt mit der U2 am Stadion und weiter Richtung U6. Damit sind ab Eröffnung drei U-Bahn-Linien ohne Umsteigen erreichbar.",
"bilder": [
"https://fra1.digitaloceanspaces.com/unio-prod/project/11/media/justimmo/d297fe4a6274fe42-vorabzug_shg13_exteriorhof_06022026.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/project/11/media/justimmo/ab69d7a2f9ea3766-vorabzug_shg13_exterior1_06022026.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/project/11/media/justimmo/0048037f53c5b5dd-vorabzug_shg13_top23_dt_06022026.jpg"
],
"gesamt": 27,
"frei": 13,
"reserviert": 3,
"preis": [
349800,
1596300
],
"qm": [
41.23,
141.17
],
"zi": [
2,
4
],
"einheiten": [
{
"slug": "cityloft-erstbezug-in-ruhelage-top-3",
"top": "Top 3",
"art": "Wohnung",
"zi": 3,
"qm": 62.8,
"preis": 529000,
"status": "frei",
"img": "https://fra1.digitaloceanspaces.com/unio-prod/property/150/media/justimmo/b6ab39bffdc45ed4-shg13_top04_loft_fin_kopie.jpg",
"t": "Cityloft! Erstbezug in Ruhelage"
},
{
"slug": "3-zimmer-mit-durchgehender-freiflaeche-ruhig-zum-innenhof-in-1030-u3-vor-der-tuer-kuehlung-top-8",
"top": "Top 8",
"art": "Wohnung",
"zi": 3,
"qm": 63.6,
"preis": 494800,
"status": "frei",
"img": "https://fra1.digitaloceanspaces.com/unio-prod/property/156/media/justimmo/61a57ee34d3ffdd2-wohnzimmer.jpg",
"t": "3 ZIMMER MIT DURCHGEHENDER FREIFLÄCHE, RUHIG ZUM INNENHOF IN 1030, U3 VOR DER TÜR, KÜHLUNG INKLUSIVE"
},
{
"slug": "3-zimmer-im-3-liftstock-freiflaeche-ruhige-innenhoflage-erstbezug-mit-kuehlung-1030-wien-top-12",
"top": "Top 12",
"art": "Wohnung",
"zi": 3,
"qm": 63.6,
"preis": 506600,
"status": "reserviert",
"img": "https://fra1.digitaloceanspaces.com/unio-prod/property/160/media/justimmo/5ffb7ed168a8ccfd-wohnzimmer.jpg",
"t": "3 ZIMMER IM 3. LIFTSTOCK, FREIFLÄCHE, RUHIGE INNENHOFLAGE, ERSTBEZUG MIT KÜHLUNG, 1030 WIEN"
},
{
"slug": "3-zimmer-im-3-liftstock-freiflaeche-ruhige-innenhoflage-erstbezug-mit-kuehlung-1030-wien-top-13",
"top": "Top 13",
"art": "Wohnung",
"zi": 3,
"qm": 62.94,
"preis": 502400,
"status": "frei",
"img": "https://fra1.digitaloceanspaces.com/unio-prod/property/161/media/justimmo/f2f441b818b959bf-wohnzimmer_detailled.jpg",
"t": "3 ZIMMER IM 3. LIFTSTOCK, FREIFLÄCHE, RUHIGE INNENHOFLAGE, ERSTBEZUG MIT KÜHLUNG, 1030 WIEN"
},
{
"slug": "2-zimmer-im-4-liftstock-viel-licht-eigene-loggia-erstbezug-mit-kuehlung-1030-wien-top-15",
"top": "Top 15",
"art": "Wohnung",
"zi": 2,
"qm": 42.81,
"preis": 353900,
"status": "reserviert",
"img": "https://fra1.digitaloceanspaces.com/unio-prod/property/163/media/justimmo/5efe4e383c0143c2-wohnzommer.jpg",
"t": "2 ZIMMER IM 4. LIFTSTOCK, VIEL LICHT, EIGENE LOGGIA, ERSTBEZUG MIT KÜHLUNG, 1030 WIEN"
},
{
"slug": "3-zimmer-im-4-liftstock-durchgehende-freiflaeche-ruhig-zum-innenhof-kuehlung-inklusive-top-16",
"top": "Top 16",
"art": "Wohnung",
"zi": 3,
"qm": 63.6,
"preis": 518400,
"status": "frei",
"img": "https://fra1.digitaloceanspaces.com/unio-prod/property/164/media/justimmo/632035f91d6b535e-wohnzimmer_detailled.jpg",
"t": "3 ZIMMER IM 4. LIFTSTOCK, DURCHGEHENDE FREIFLÄCHE, RUHIG ZUM INNENHOF, KÜHLUNG INKLUSIVE"
},
{
"slug": "3-zimmer-im-4-liftstock-durchgehende-freiflaeche-ruhig-zum-innenhof-kuehlung-inklusive-top-17",
"top": "Top 17",
"art": "Wohnung",
"zi": 3,
"qm": 62.94,
"preis": 514000,
"status": "frei",
"img": "https://fra1.digitaloceanspaces.com/unio-prod/property/165/media/justimmo/09764b3ced5636e6-wohnzimmer.jpg",
"t": "3 ZIMMER IM 4. LIFTSTOCK, DURCHGEHENDE FREIFLÄCHE, RUHIG ZUM INNENHOF, KÜHLUNG INKLUSIVE"
},
{
"slug": "gekuehlte-2-zimmer-im-obersten-regelgeschoss-hell-loggia-erstbezug-direkt-an-der-u3-top-19",
"top": "Top 19",
"art": "Wohnung",
"zi": 2,
"qm": 42.81,
"preis": 361900,
"status": "reserviert",
"img": "https://fra1.digitaloceanspaces.com/unio-prod/property/167/media/justimmo/43941a34356164fe-wohnzommer.jpg",
"t": "GEKÜHLTE 2 ZIMMER IM OBERSTEN REGELGESCHOSS, HELL, LOGGIA, ERSTBEZUG DIREKT AN DER U3"
},
{
"slug": "3-zimmer-im-obersten-regelgeschoss-ruhig-zum-innenhof-kuehlung-inklusive-top-20",
"top": "Top 20",
"art": "Wohnung",
"zi": 3,
"qm": 63.6,
"preis": 562700,
"status": "frei",
"img": "https://fra1.digitaloceanspaces.com/unio-prod/property/168/media/justimmo/a3b0a029bf9d0d4e-wohnzimmer.jpg",
"t": "3 ZIMMER IM OBERSTEN REGELGESCHOSS, RUHIG ZUM INNENHOF, KÜHLUNG INKLUSIVE"
},
{
"slug": "3-zimmer-im-obersten-regelgeschoss-ruhig-zum-innenhof-kuehlung-inklusive-top-21",
"top": "Top 21",
"art": "Wohnung",
"zi": 3,
"qm": 62.94,
"preis": 548800,
"status": "frei",
"img": "https://fra1.digitaloceanspaces.com/unio-prod/property/169/media/justimmo/32ae139ff499d0f6-wohnzimmer.jpg",
"t": "3 ZIMMER IM OBERSTEN REGELGESCHOSS, RUHIG ZUM INNENHOF, KÜHLUNG INKLUSIVE"
},
{
"slug": "gekuehlte-2-zimmer-im-obersten-regelgeschoss-hell-loggia-erstbezug-direkt-an-der-u3-top-22",
"top": "Top 22",
"art": "Wohnung",
"zi": 2,
"qm": 41.23,
"preis": 349800,
"status": "frei",
"img": "https://fra1.digitaloceanspaces.com/unio-prod/property/170/media/justimmo/520a4f82b0b86cc8-wohnzimmer_belebt.jpg",
"t": "GEKÜHLTE 2 ZIMMER IM OBERSTEN REGELGESCHOSS, HELL, LOGGIA, ERSTBEZUG DIREKT AN DER U3"
},
{
"slug": "erstbezug-modernes-dachgeschoss-im-ruhigen-innenhof-top-24",
"top": "Top 24",
"art": "Wohnung",
"zi": 2,
"qm": 59.44,
"preis": 569800,
"status": "frei",
"img": "https://fra1.digitaloceanspaces.com/unio-prod/property/171/media/justimmo/ba11841da4dce32f-shg13_top8_sz_fin.jpg",
"t": "Erstbezug! Modernes Dachgeschoss im ruhigen Innenhof"
},
{
"slug": "2-zimmer-dachgeschoss-raritaet-in-1030-erstbezug-ruhige-innenhoflage-mit-weitblick-privatem-top-25",
"top": "Top 25",
"art": "Wohnung",
"zi": 2,
"qm": 58.38,
"preis": 557600,
"status": "frei",
"img": "https://fra1.digitaloceanspaces.com/unio-prod/property/172/media/justimmo/edefa53de3536669-shg13_top23_wk_fin-4.jpg",
"t": "2-Zimmer-Dachgeschoss-Rarität in 1030, Erstbezug, ruhige Innenhoflage mit Weitblick & privatem Weinkeller"
},
{
"slug": "dachgeschoss-maisonette-mit-54-m2-dachterrasse-3-schlafzimmer-buero-fernblick-ueber-den-top-23",
"top": "Top 23",
"art": "Wohnung",
"zi": 4,
"qm": 133.28,
"preis": 1595500,
"status": "frei",
"img": "https://fra1.digitaloceanspaces.com/unio-prod/property/173/media/justimmo/31da9fc7ebdbcd3e-dachterrasse.jpg",
"t": "DACHGESCHOSS-MAISONETTE MIT 54 m² DACHTERRASSE, 3 SCHLAFZIMMER, BÜRO, FERNBLICK ÜBER DEN PRATER"
},
{
"slug": "privater-aufzug-direkt-in-die-wohnung-141-m2-maisonette-3-schlafzimmer-buero-41-m2-top-26",
"top": "Top 26",
"art": "Wohnung",
"zi": 4,
"qm": 141.17,
"preis": 1596300,
"status": "frei",
"img": "https://fra1.digitaloceanspaces.com/unio-prod/property/174/media/justimmo/007bd13d5d2f1206-dachview.jpg",
"t": "PRIVATER AUFZUG DIREKT IN DIE WOHNUNG, 141 m² MAISONETTE, 3 SCHLAFZIMMER, BÜRO, 41 m² DACHTERRASSE"
},
{
"slug": "cityloft-freistehende-wohnung-mit-privater-terrasse-im-gruenen-innenhof-top-4",
"top": "Top 4",
"art": "Wohnung",
"zi": 3,
"qm": 62.8,
"preis": 525000,
"status": "frei",
"img": "https://fra1.digitaloceanspaces.com/unio-prod/property/151/media/justimmo/818eff314f4ded74-shg13_top04_loft_fin-2_kopie.jpg",
"t": "Cityloft! Freistehende Wohnung mit privater Terrasse im grünen Innenhof"
}
],
"umgebung": {
"werte": [
[
"Zu Fuß",
"99",
"Sehr gut zu Fuß"
],
[
"Öffentlicher Verkehr",
"99",
"Sehr gute Anbindung"
],
[
"Alltag",
"99",
"Sehr gute Nahversorgung"
],
[
"Schulen",
"5/10",
"Solides Angebot"
]
],
"orte": [
[
"Öffentlicher Verkehr",
6,
0
],
[
"Einkaufen",
3,
0
],
[
"Gastronomie",
10,
0
],
[
"Bildung",
1,
100
]
]
},
"mail": "philipp.trattner.ext@unio.at",
"tel": "+43 650 2235005",
"mk": "philipp-trattner"
},
"charaktervoller-jahrhundertwende-altbau-mit-klassischer-wiener-architektur-nahe-schoenbrunn-1130": {
"id": "p6",
"slug": "charaktervoller-jahrhundertwende-altbau-mit-klassischer-wiener-architektur-nahe-schoenbrunn-1130",
"name": "Charaktervoller Jahrhundertwende-Altbau mit klassischer Wiener Architektur, nahe Schönbrunn, 1130 Wien",
"art": "Wohnbau",
"plz": "1130",
"kurz": "Ruhige Wohnlage in Hietzing",
"zeile": null,
"text": [
"Das Gebäude präsentiert sich als charaktervoller Jahrhundertwende-Altbau mit klassischer Wiener Architektur und massiver Bauweise. Im Zuge der Aufwertung wurden allgemeine Bereiche, insbesondere das Stiegenhaus, modernisiert, wodurch sich die Liegenschaft heute in einem gepflegten Erscheinungsbild präsentiert. Der historische Charme des Hauses bleibt dabei erhalten und verbindet sich mit attraktiven Entwicklungsmöglichkeiten für zukünftige Eigentümer.",
"Im Rahmen des Projekts stehen mehrere Wohneinheiten mit Wohnflächen zwischen rund 74 m² und 160 m² zur Verfügung. Diese Flexibilität eröffnet sowohl Eigennutzern als auch Familien vielfältige Möglichkeiten zur individuellen Wohnraumgestaltung.",
"Die Wohnungen verfügen über gut nutzbare Grundrisse mit großzügigen Raumstrukturen, wie sie für klassische Wiener Altbauten typisch sind. Die Einheiten bieten eine solide Grundlage für persönliche Adaptierungen und individuelle Wohnkonzepte.",
"Technisch wird die Liegenschaft über Gas-Etagenheizungen beheizt.",
"Insgesamt bietet sich hier die Möglichkeit, Wohnungen in einem stilvollen Altbauensemble mit Entwicklungspotenzial zu erwerben. Die Kombination aus historischem Flair, großzügigen Grundrissen, bereits renovierten Einheiten und möglichen Wohnungszusammenlegungen macht dieses Projekt für Eigennutzer besonders interessant."
],
"punkte": [
"Klassischer Wiener Altbau mit historischem Charakter",
"Neu ausgemaltes Stiegenhaus",
"Bereits parifizierte Wohneinheiten",
"Wohnungen von ca. 70 m² bis ca. 160 m² Wohnfläche",
"Mögliche Zusammenlegungsvarianten mit bis zu ca. 162 m² Wohnfläche",
"Großzügige Altbaugrundrisse und attraktive Raumhöhen",
"Gute Infrastruktur und öffentliche Verkehrsanbindung",
"Attraktive Kombination aus Altbaucharme und Entwicklungspotenzial"
],
"lage": "Gelegen in einer der begehrtesten Wohngegenden des 13. Bezirks, vereint diese Liegenschaft eine außergewöhnlich ruhige, grüne Umgebung mit hoher Lebensqualität. Die Nähe zu weitläufigen Parkanlagen und historischen Grünflächen schafft ein Wohngefühl, das Erholung und urbanes Leben harmonisch verbindet. Die Infrastruktur lässt keine Wünsche offen: Einkaufsmöglichkeiten für den täglichen Bedarf, charmante Cafés sowie Restaurants befinden sich in angenehmer Reichweite. Schulen, Kindergärten und medizinische Einrichtungen unterstreichen die Attraktivität des Standorts zusätzlich. Auch die öffentliche Anbindung ist ausgezeichnet, Straßenbahn- und Buslinien sowie nahegelegene U-Bahn-Stationen ermöglichen eine rasche Verbindung in die Wiener Innenstadt und andere Bezirke.",
"bilder": [
"https://fra1.digitaloceanspaces.com/unio-prod/uploads/50961f5d-0c8f-48f7-86e1-f31f80c82745-cam04241g0-pr0308-still001.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/uploads/4c99b47a-b52a-421a-aaca-7e6ac783a919-cam04241g0-pr0308-still006.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/uploads/069a4a24-994a-4a33-b441-1767c99f5677-cam04241g0-pr0308-still004.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/project/6/media/45b36f15-51a7-4c08-9335-9ba349006007-e3de9617974b4b5da229a8accddf8370_100_cam04241g0-pr0351-still012.jpg"
],
"gesamt": 7,
"frei": 7,
"reserviert": 0,
"preis": [
297500,
671500
],
"qm": [
74.63,
162.09
],
"zi": [
3,
6
],
"einheiten": [
{
"slug": "charaktervoller-jahrhundertwende-altbau-mit-klassischer-wiener-architektur-nahe-schoenbrunn-top-3",
"top": "Top 3",
"art": "Wohnung",
"zi": 3,
"qm": 74.63,
"preis": 297500,
"status": "frei",
"img": "https://fra1.digitaloceanspaces.com/unio-prod/property/19/media/4d424f09-5bcd-44c2-a2d3-cbfc062e8ea9-cam01894g0-pr0320-still001.jpg",
"t": null
},
{
"slug": "charaktervoller-jahrhundertwende-altbau-mit-klassischer-wiener-architektur-nahe-schoenbrunn-top-4",
"top": "Top 4",
"art": "Wohnung",
"zi": 4,
"qm": 87.64,
"preis": 378250,
"status": "frei",
"img": "https://fra1.digitaloceanspaces.com/unio-prod/property/20/media/28442eab-e242-4700-a6f3-3fa62269bbed-cam04241g0-pr0351-still001.jpg",
"t": null
},
{
"slug": "charaktervoller-jahrhundertwende-altbau-mit-klassischer-wiener-architektur-nahe-schoenbrunn-top-5-6",
"top": "Top 5+6",
"art": "Wohnung",
"zi": 6,
"qm": 152.79,
"preis": 658750,
"status": "frei",
"img": "https://fra1.digitaloceanspaces.com/unio-prod/property/21/media/2c6d298e-94f9-4024-bd07-d77d2e2eea13-cam01894g0-pr0319-still001.jpg?v=1786022619482",
"t": null
},
{
"slug": "charaktervoller-jahrhundertwende-altbau-mit-klassischer-wiener-architektur-nahe-schoenbrunn-top-7",
"top": "Top 7",
"art": "Wohnung",
"zi": 3,
"qm": 76.25,
"preis": 301750,
"status": "frei",
"img": "https://fra1.digitaloceanspaces.com/unio-prod/draft-upload/6a84dd4c-4ddf-4cb9-b449-5303d307e717/media/8a59923e-4b36-4df3-8e2f-5a8a16459f43-cam04241g0-pr0307-still003.jpg",
"t": null
},
{
"slug": "charaktervoller-jahrhundertwende-altbau-mit-klassischer-wiener-architektur-nahe-schoenbrunn-top-8",
"top": "Top 8",
"art": "Wohnung",
"zi": 3,
"qm": 75.95,
"preis": 314500,
"status": "frei",
"img": "https://fra1.digitaloceanspaces.com/unio-prod/draft-upload/2a234d43-70ca-43f3-948b-38f59d1618ec/media/cb1d5248-c2b7-4c68-8d5c-2fc14522069d-cam04241g0-pr0306-still001.jpg",
"t": null
},
{
"slug": "charaktervoller-jahrhundertwende-altbau-mit-klassischer-wiener-architektur-nahe-schoenbrunn-top-3-4",
"top": "Top 3-4",
"art": "Wohnung",
"zi": 6,
"qm": 162.09,
"preis": 671500,
"status": "frei",
"img": "https://fra1.digitaloceanspaces.com/unio-prod/draft-upload/1ef43d34-9483-4994-b1a3-6ac07b7e4058/media/be01e157-e1b9-456d-8980-b25db4621b99-cam04241g0-pr0307-still004.jpg",
"t": null
},
{
"slug": "charaktervoller-jahrhundertwende-altbau-mit-klassischer-wiener-architektur-nahe-schoenbrunn-top-7-8",
"top": "Top 7-8",
"art": "Wohnung",
"zi": 6,
"qm": 152.2,
"preis": 586500,
"status": "frei",
"img": "https://fra1.digitaloceanspaces.com/unio-prod/draft-upload/b7c5740c-6546-454c-9670-7fd8dbd1176d/media/bdf7321c-3fb7-40b7-a0e7-0ed6602d1be7-cam04241g0-pr0306-still001.jpg",
"t": null
}
],
"umgebung": {
"werte": [
[
"Zu Fuß",
"99",
"Sehr gut zu Fuß"
],
[
"Öffentlicher Verkehr",
"69",
"Gute Anbindung"
],
[
"Alltag",
"59",
"Gute Nahversorgung"
],
[
"Schulen",
"4/10",
"Wenige Treffer"
]
],
"orte": [
[
"Parken",
3,
100
],
[
"Öffentlicher Verkehr",
2,
200
],
[
"Freizeit",
4,
200
],
[
"Gastronomie",
1,
200
],
[
"Gesundheit",
9,
300
],
[
"Einkaufen",
1,
300
]
]
},
"mail": "laurenz.horn.ext@unio.at",
"tel": "+43 650 8822048",
"mkName": "Dipl.-Ing. Laurenz Horn"
},
"wiener-jahrhundertwende-altbau-in-gruener-hietzinger-lage-nahe-schoenbrunn": {
"id": "p5",
"slug": "wiener-jahrhundertwende-altbau-in-gruener-hietzinger-lage-nahe-schoenbrunn",
"name": "Wiener Jahrhundertwende-Altbau in grüner Hietzinger Lage nahe Schönbrunn",
"art": "Wohnbau",
"plz": "1130",
"kurz": "Charaktervoller Wiener Jahrhundertwende-Altbau in ruhiger, grüner Lage des 13. Bezirks: Vier parifizierte Wohneinheiten mit großzügigen, klassischen Altbaugrundrissen bieten Wohnflächen von rund 74 bis 160 m² und Raum für individuelle Gestaltung. Das neu ausgemalte Stiegenhaus unterstreicht das gepflegte Erscheinungsbild; die gute Infrastruktur und öffentliche Anbindung ergänzen die hohe Wohnqualität.",
"zeile": null,
"text": [
"Das Gebäude präsentiert sich als charaktervoller Jahrhundertwende-Altbau mit klassischer Wiener Architektur und massiver Bauweise. Im Zuge der Aufwertung wurden allgemeine Bereiche, insbesondere das Stiegenhaus, modernisiert, wodurch sich die Liegenschaft heute in einem gepflegten Erscheinungsbild präsentiert. Der historische Charme des Hauses bleibt dabei erhalten und verbindet sich mit attraktiven Entwicklungsmöglichkeiten für zukünftige Eigentümer.",
"Im Rahmen des Projekts stehen mehrere Wohneinheiten mit Wohnflächen zwischen rund 74 m² und 160 m² zur Verfügung. Diese Flexibilität eröffnet sowohl Eigennutzern als auch Familien vielfältige Möglichkeiten zur individuellen Wohnraumgestaltung.",
"Die Wohnungen verfügen über gut nutzbare Grundrisse mit großzügigen Raumstrukturen, wie sie für klassische Wiener Altbauten typisch sind. Die Einheiten bieten eine solide Grundlage für persönliche Adaptierungen und individuelle Wohnkonzepte.",
"Technisch wird die Liegenschaft über Gas-Etagenheizungen beheizt.",
"Insgesamt bietet sich hier die Möglichkeit, Wohnungen in einem stilvollen Altbauensemble mit Entwicklungspotenzial zu erwerben. Die Kombination aus historischem Flair, großzügigen Grundrissen, bereits renovierten Einheiten und möglichen Wohnungszusammenlegungen macht dieses Projekt für Eigennutzer besonders interessant."
],
"punkte": [
"Klassischer Wiener Altbau mit historischem Charakter",
"Neu ausgemaltes Stiegenhaus",
"Bereits parifizierte Wohneinheiten",
"Wohnungen von ca. 70 m² bis ca. 160 m² Wohnfläche",
"Mögliche Zusammenlegungsvarianten mit bis zu ca. 162 m² Wohnfläche",
"Großzügige Altbaugrundrisse und attraktive Raumhöhen",
"Gute Infrastruktur und öffentliche Verkehrsanbindung",
"Attraktive Kombination aus Altbaucharme und Entwicklungspotenzial"
],
"lage": "Gelegen in einer der begehrtesten Wohngegenden des 13. Bezirks, vereint diese Liegenschaft eine außergewöhnlich ruhige, grüne Umgebung mit hoher Lebensqualität. Die Nähe zu weitläufigen Parkanlagen und historischen Grünflächen schafft ein Wohngefühl, das Erholung und urbanes Leben harmonisch verbindet. Die Infrastruktur lässt keine Wünsche offen: Einkaufsmöglichkeiten für den täglichen Bedarf, charmante Cafés sowie Restaurants befinden sich in angenehmer Reichweite. Schulen, Kindergärten und medizinische Einrichtungen unterstreichen die Attraktivität des Standorts zusätzlich. Auch die öffentliche Anbindung ist ausgezeichnet, Straßenbahn- und Buslinien sowie nahegelegene U-Bahn-Stationen ermöglichen eine rasche Verbindung in die Wiener Innenstadt und andere Bezirke.",
"bilder": [
"https://fra1.digitaloceanspaces.com/unio-prod/project-draft-upload/2611c3f8-0b3c-44c5-a65b-14d411cc56ec/media/aa2f10d9-76e2-4082-9670-fec658757d2c-c9cd19042c0746c8b77238c65d6e150b_100_cam04241g0-pr0313-still006.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/project-draft-upload/2611c3f8-0b3c-44c5-a65b-14d411cc56ec/media/217f551e-1dfd-4932-b387-d871a27f7e75-58d7c102b1aa4fc69526d58e4876bce8_100_cam04241g0-pr0308-still004.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/project/5/media/5ca8b462-4374-4c92-a7eb-823d98a0fa4b-f8b8716373db443f878d881622a2fbfa_100_cam04241g0-pr0310-still001.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/project/5/media/a90fe60f-35ab-4725-a742-d15b12657f64-e825cb010df64c009e03dce7add5018e_100_cam04241g0-pr0310-still012.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/project/5/media/48018c07-e347-4f2b-9bb4-97bb6178d523-474691cc343c4a658e68c3c640e27693_100_cam04241g0-pr0311-still002.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/project/5/media/77477996-4001-47b6-af75-c4f57e38e77f-f628a7e3915e4ebd9def079d7b1ab64a_100_cam04241g0-pr0311-still006.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/project/5/media/3255b33b-6fa9-4301-ae7d-989fbf8b448d-f79cd6a4c7a44c67a0328c89f805050e_100_cam04241g0-pr0309-still013.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/project/5/media/99e6ebf6-81f9-4300-906e-a5e49c268bcc-40c1bc8ddda44bd0ab0106392d7aa589_100_cam04241g0-pr0312-still008.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/project/5/media/679abd93-ff3b-4d19-ac53-3cc2275d5122-47fe7130eebf4f59938dcf528065c70b_100_cam04241g0-pr0351-still013.jpg"
],
"gesamt": 4,
"frei": 4,
"reserviert": 0,
"preis": [
357000,
391000
],
"qm": [
72.84,
76.67
],
"zi": [
3,
3
],
"einheiten": [
{
"slug": "wiener-jahrhundertwende-altbau-in-gruener-hietzinger-lage-nahe-schoenbrunn-top-3",
"top": "Top 3",
"art": "Wohnung",
"zi": 3,
"qm": 73.34,
"preis": 357000,
"status": "frei",
"img": "https://fra1.digitaloceanspaces.com/unio-prod/draft-upload/1ab41cdd-b07e-47c1-97cf-380ff8fe944e/media/d04040fd-d0b7-44d3-a2f1-832a5f186d86-cam04241g0-pr0309-still001.jpg",
"t": null
},
{
"slug": "wiener-jahrhundertwende-altbau-in-gruener-hietzinger-lage-nahe-schoenbrunn-top-4",
"top": "Top 4",
"art": "Wohnung",
"zi": 3,
"qm": 76.67,
"preis": 391000,
"status": "frei",
"img": "https://fra1.digitaloceanspaces.com/unio-prod/draft-upload/fdfc3c92-50e0-4015-970a-5e384ba119c3/media/6ee398ea-4657-4bce-9496-12fbfef118dc-cam04241g0-pr0310-still003.jpg",
"t": null
},
{
"slug": "wiener-jahrhundertwende-altbau-in-gruener-hietzinger-lage-nahe-schoenbrunn-top-5",
"top": "Top 5",
"art": "Wohnung",
"zi": 3,
"qm": 72.84,
"preis": 374000,
"status": "frei",
"img": "https://fra1.digitaloceanspaces.com/unio-prod/draft-upload/57961298-6614-4028-b7b2-d690b14e6da2/media/953c3124-b6dd-45ed-8d84-fae52f9bb2e8-cam04241g0-pr0311-still002.jpg",
"t": null
},
{
"slug": "wiener-jahrhundertwende-altbau-in-gruener-hietzinger-lage-nahe-schoenbrunn-top-8",
"top": "Top 8",
"art": "Wohnung",
"zi": 3,
"qm": 76.31,
"preis": 391000,
"status": "frei",
"img": "https://fra1.digitaloceanspaces.com/unio-prod/draft-upload/b2f53a77-9f9e-478b-ac22-f2d26ad9a1e0/media/67bb2261-e302-4a29-be90-2e815691b5d7-cam04241g0-pr0312-still001.jpg",
"t": null
}
],
"umgebung": {
"werte": [
[
"Zu Fuß",
"99",
"Sehr gut zu Fuß"
],
[
"Öffentlicher Verkehr",
"69",
"Gute Anbindung"
],
[
"Alltag",
"59",
"Gute Nahversorgung"
],
[
"Schulen",
"4/10",
"Wenige Treffer"
]
],
"orte": [
[
"Parken",
3,
100
],
[
"Öffentlicher Verkehr",
2,
200
],
[
"Freizeit",
4,
200
],
[
"Gastronomie",
1,
200
],
[
"Gesundheit",
9,
300
],
[
"Einkaufen",
1,
300
]
]
},
"mail": "laurenz.horn.ext@unio.at",
"tel": "+43 650 8822048",
"mkName": "Dipl.-Ing. Laurenz Horn"
}
};
