/* Echte Objekte der Live-Suche app.unio.at (oeffentliche Schnittstelle /api/listing/search, Kauf und Miete), Stand 01.12.2026.
   Erzeugt fuer den Entwurf der neuen Suche in Variante 2. Titel unveraendert (nur Striche und senkrechte Striche durch
   Kommas ersetzt), Merkmale aus den Feldern balcony, terrace, loggia, garden, parkingSpace, cooling und additionalFeatures
   (Aufzug) abgeleitet. miete: Mietobjekt, preis ist dann die Gesamtmiete brutto pro Monat.
   bilder: bis zu fuenf Galeriebilder von der jeweiligen Detailseite (fuer den Feed).
   mk, mkName: der Makler laut Feld Kontaktdaten der Detailseite. mk verweist auf MAKLER_DB, mkName steht bei Maklern,
   die dort nicht gefuehrt sind. Bei Projekten ist es die Ansprechperson der Projektseite. Ein Objekt nennt live keinen Makler.
   Nicht von Hand bearbeiten: im Betrieb kommen die Daten direkt aus der Schnittstelle. */
window.SUCHE_DATEN = [
{
"id": 247,
"slug": "aus-zwei-wohnungen-wird-ein-zuhause-ca-111-m2-in-begehrter-villenlage",
"t": "AUS ZWEI WOHNUNGEN WIRD EIN ZUHAUSE, CA. 111 m² IN BEGEHRTER VILLENLAGE",
"kat": "Wohnung",
"typ": "Dachgeschoss",
"zi": 5,
"qm": 111,
"preis": 579000,
"plz": "1130",
"bez": "Hietzing",
"ll": [
48.189,
16.257
],
"img": "https://app.unio.at/api/media-files/public/property/247/7093",
"bj": 1962,
"stock": "DG",
"m": [],
"neu": true,
"bilder": [
"https://app.unio.at/api/media-files/public/property/247/7093",
"https://app.unio.at/api/media-files/public/property/247/7094",
"https://app.unio.at/api/media-files/public/property/247/7095",
"https://app.unio.at/api/media-files/public/property/247/7096",
"https://app.unio.at/api/media-files/public/property/247/7097"
],
"mk": "lara-jonas"
},
{
"id": 245,
"slug": "hell-ruhig-wunderschoen-saniert-in-begehrter-villenlage-von-ober-st-veit",
"t": "HELL, RUHIG, WUNDERSCHÖN SANIERT, IN BEGEHRTER VILLENLAGE VON OBER ST. VEIT",
"kat": "Wohnung",
"typ": "Dachgeschoss",
"zi": 2,
"qm": 54.46,
"preis": 299000,
"plz": "1130",
"bez": "Hietzing",
"ll": [
48.189,
16.257
],
"img": "https://app.unio.at/api/media-files/public/property/245/7103",
"bj": 1962,
"stock": "DG",
"m": [],
"neu": true,
"bilder": [
"https://app.unio.at/api/media-files/public/property/245/7103",
"https://app.unio.at/api/media-files/public/property/245/7104",
"https://app.unio.at/api/media-files/public/property/245/7105",
"https://app.unio.at/api/media-files/public/property/245/7106",
"https://app.unio.at/api/media-files/public/property/245/7107"
],
"mk": "lara-jonas"
},
{
"id": 242,
"slug": "ihr-zuhause-in-hietzing-4-zimmer-gartenwohnung-253-m2-eigengarten-terrasse-garage-optional",
"t": "Ihr Zuhause in Hietzing: 4-Zimmer-Gartenwohnung, 253 m² Eigengarten, Terrasse, Garage optional",
"kat": "Wohnung",
"typ": "Erdgeschoss",
"zi": 4,
"qm": 92.47,
"preis": 790000,
"plz": "1130",
"bez": "Hietzing",
"ll": [
48.177,
16.281
],
"img": "https://app.unio.at/api/media-files/public/property/242/6957",
"bj": 2003,
"stock": "EG",
"m": [
"Balkon",
"Terrasse",
"Loggia",
"Garten",
"Lift",
"Stellplatz"
],
"neu": true,
"bilder": [
"https://app.unio.at/api/media-files/public/property/242/6957",
"https://app.unio.at/api/media-files/public/property/242/6958",
"https://app.unio.at/api/media-files/public/property/242/6959",
"https://app.unio.at/api/media-files/public/property/242/6960",
"https://app.unio.at/api/media-files/public/property/242/6961"
],
"mk": "nikita-neznamov"
},
{
"id": 241,
"slug": "wohnen-wie-im-eigenen-haus-5-zimmer-privatgarten-pool",
"t": "WOHNEN WIE IM EIGENEN HAUS, 5 ZIMMER, PRIVATGARTEN & POOL",
"kat": "Wohnung",
"typ": "Erdgeschoss",
"zi": 5,
"qm": 138,
"preis": 1279999,
"plz": "1130",
"bez": "Hietzing",
"ll": [
48.177,
16.275
],
"img": "https://app.unio.at/api/media-files/public/property/241/6942",
"bj": 2010,
"stock": null,
"m": [
"Balkon",
"Terrasse",
"Garten",
"Lift",
"Stellplatz"
],
"neu": true,
"bilder": [
"https://app.unio.at/api/media-files/public/property/241/6942",
"https://app.unio.at/api/media-files/public/property/241/6943",
"https://app.unio.at/api/media-files/public/property/241/6944",
"https://app.unio.at/api/media-files/public/property/241/6945",
"https://app.unio.at/api/media-files/public/property/241/6946"
],
"mk": "nikita-neznamov"
},
{
"id": 235,
"slug": "zinshaus-mit-umwidmungspotenzial-12-einheiten-in-1120-wien-meidling",
"t": "Zinshaus mit Umwidmungspotenzial, 12 Einheiten in 1120 Wien-Meidling",
"kat": "Anlage",
"typ": "Zinshaus",
"zi": null,
"qm": 325.58,
"preis": 995000,
"plz": "1120",
"bez": "Meidling",
"ll": [
48.189,
16.341
],
"img": "https://app.unio.at/api/media-files/public/property/235/7052",
"bj": null,
"stock": null,
"m": [],
"neu": false,
"bilder": [
"https://app.unio.at/api/media-files/public/property/235/7052",
"https://app.unio.at/api/media-files/public/property/235/7055",
"https://app.unio.at/api/media-files/public/property/235/7056"
],
"mk": "marcus-weiss"
},
{
"id": 229,
"slug": "vom-winzerhaus-zum-architektenjuwel-exklusives-wohnen-mit-92-m2-suedterrasse-im-historischen",
"t": "Vom Winzerhaus zum Architektenjuwel, exklusives Wohnen mit 92 m² Südterrasse im historischen Grinzing",
"kat": "Wohnung",
"typ": "Penthouse",
"zi": 3,
"qm": 154,
"preis": 1295000,
"plz": "1190",
"bez": "Döbling",
"ll": [
48.255,
16.341
],
"img": "https://app.unio.at/api/media-files/public/property/229/6816",
"bj": 2009,
"stock": "EG / Hochpaterre/ OG",
"m": [
"Terrasse",
"Kühlung"
],
"neu": false,
"bilder": [
"https://app.unio.at/api/media-files/public/property/229/6816",
"https://app.unio.at/api/media-files/public/property/229/6815",
"https://app.unio.at/api/media-files/public/property/229/6840",
"https://app.unio.at/api/media-files/public/property/229/6836",
"https://app.unio.at/api/media-files/public/property/229/6837"
],
"mk": "marcus-weiss"
},
{
"id": 223,
"slug": "helle-2-zimmer-wohnung-mit-loggia-bezugsfertig-top-gepflegt",
"t": "Helle 2-Zimmer-Wohnung mit Loggia, bezugsfertig & top gepflegt",
"kat": "Wohnung",
"typ": "Wohnung",
"zi": 2,
"qm": 50.08,
"preis": 285000,
"plz": "1230",
"bez": "Liesing",
"ll": [
48.141,
16.275
],
"img": "https://fra1.digitaloceanspaces.com/unio-prod/property/223/media/d16c8fb1-c8ca-491e-8a40-48e9e3d147d2-wohnzimmer_3.jpg",
"bj": 2015,
"stock": "3. OG",
"m": [
"Loggia",
"Lift",
"Kühlung"
],
"neu": false,
"bilder": [
"https://fra1.digitaloceanspaces.com/unio-prod/property/223/media/d16c8fb1-c8ca-491e-8a40-48e9e3d147d2-wohnzimmer_3.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/223/media/4844c7e4-93ef-46ab-b4eb-e8cf373c68dd-schlafzimmer.jpg",
"https://app.unio.at/api/media-files/public/property/223/7112",
"https://fra1.digitaloceanspaces.com/unio-prod/property/223/media/2244472d-e4e0-4a5e-a865-46d669111b19-wohnzimmer.jpg"
],
"mk": "alexander-maurer"
},
{
"id": 219,
"slug": "2-zimmer-wohnung-in-waehring-mit-einem-besonderen-finanziellen-plus",
"t": "2-ZIMMER-WOHNUNG IN WÄHRING, MIT EINEM BESONDEREN FINANZIELLEN PLUS",
"kat": "Wohnung",
"typ": "Wohnung",
"zi": 2,
"qm": 59.11,
"preis": 259000,
"plz": "1180",
"bez": "Währing",
"ll": [
48.225,
16.335
],
"img": "https://fra1.digitaloceanspaces.com/unio-prod/property/219/media/staging-27/496cb6df-af79-4bbe-ba90-2069dd3c8973.jpg",
"bj": 1877,
"stock": "2",
"m": [],
"neu": false,
"bilder": [
"https://fra1.digitaloceanspaces.com/unio-prod/property/219/media/staging-27/496cb6df-af79-4bbe-ba90-2069dd3c8973.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/219/media/staging-28/37d74865-781d-40ae-a712-d43bcd65bd33.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/219/media/staging-29/0b51ab02-8b02-4667-bc4e-399de269a8d6.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/219/media/staging-30/fcab9465-48ff-4e77-b537-e1e99bf39805.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/219/media/staging-31/87178aee-5d6a-4dc7-9484-3952e94edc2e.jpg"
],
"mk": "lara-jonas"
},
{
"id": 218,
"slug": "klein-fein-bestens-angebunden-neubauwohnung-in-hernals",
"t": "KLEIN, FEIN & BESTENS ANGEBUNDEN, NEUBAUWOHNUNG IN HERNALS",
"kat": "Wohnung",
"typ": "Wohnung",
"zi": 1,
"qm": 31,
"preis": 199000,
"plz": "1170",
"bez": "Hernals",
"ll": [
48.225,
16.317
],
"img": "https://fra1.digitaloceanspaces.com/unio-prod/property/218/media/staging-26/8871eaf8-ded3-4e0a-837b-360057300c20.jpg",
"bj": 1998,
"stock": null,
"m": [
"Balkon",
"Lift"
],
"neu": false,
"bilder": [
"https://fra1.digitaloceanspaces.com/unio-prod/property/218/media/staging-26/8871eaf8-ded3-4e0a-837b-360057300c20.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/218/media/3b1104d2-167e-4743-936a-acf767a49a92-dsc04497_ohne_lampe_vorhang.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/218/media/69fd13a6-3fef-4d77-80ce-9dcdc2e22370-dsc04517.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/218/media/b77c6b0c-f954-478a-b5f6-bb7192745e6c-dsc04472.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/218/media/e4f40386-41df-481c-b0ac-38055377920e-dsc04542.jpg"
],
"mk": "lara-jonas"
},
{
"id": 216,
"slug": "hochwertige-3-zimmer-dachgeschosswohnung-mit-dachterrasse-in-wien-penzing",
"t": "Hochwertige 3-Zimmer-Dachgeschosswohnung mit Dachterrasse in Wien-Penzing",
"kat": "Wohnung",
"typ": "Dachgeschoss",
"zi": 3,
"qm": 90,
"preis": null,
"plz": "1140",
"bez": "Penzing",
"ll": [
48.195,
16.281
],
"img": "https://fra1.digitaloceanspaces.com/unio-prod/property/216/media/b3eac284-2155-411a-a7be-8b79ea975749-cam04241g0-pr0388-still001.jpg",
"bj": 1914,
"stock": "DG",
"m": [
"Stellplatz",
"Kühlung"
],
"neu": false,
"bilder": [
"https://fra1.digitaloceanspaces.com/unio-prod/property/216/media/b3eac284-2155-411a-a7be-8b79ea975749-cam04241g0-pr0388-still001.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/216/media/dd9c037c-b9b7-455a-a273-7853b6cbb526-cam04241g0-pr0388-still002.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/216/media/63e9a05f-a2f1-4a36-87b0-29762b22b3a0-cam04241g0-pr0388-still004.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/216/media/7f1359cb-9bee-4d83-abee-8ee140fc0ecc-cam04241g0-pr0388-still003.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/216/media/46abfbb9-1a72-4287-b18a-6b3827a719db-cam04241g0-pr0388-still007.jpg"
],
"mk": "nikita-neznamov"
},
{
"id": 211,
"slug": "einfach-gut-gelegen-frisch-saniert-zwischen-prater-donaukanal",
"t": "EINFACH GUT GELEGEN, FRISCH SANIERT ZWISCHEN PRATER & DONAUKANAL",
"kat": "Wohnung",
"typ": "Wohnung",
"zi": 1,
"qm": 40.9,
"preis": 229000,
"plz": "1020",
"bez": "Leopoldstadt",
"ll": [
48.201,
16.401
],
"img": "https://fra1.digitaloceanspaces.com/unio-prod/property/211/media/staging-25/ceb6194b-60e9-44ae-ab32-e494f59f9cc3.jpg",
"bj": null,
"stock": "EG",
"m": [],
"neu": false,
"bilder": [
"https://fra1.digitaloceanspaces.com/unio-prod/property/211/media/staging-25/ceb6194b-60e9-44ae-ab32-e494f59f9cc3.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/211/media/6568c13c-5578-4977-8247-91a4e72d8f63-leerzimmer_gross_hell_warm.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/211/media/9860d17d-80d5-48c1-bb3c-b832be529808-leerzimmer_klein_hell_warm.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/211/media/8f7fc301-ed73-4b5d-9a9f-f7a93988094b-eingang_flur_hell_warm.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/211/media/75372e1b-66ff-41ac-b85c-4496a1e23fc1-duschbad_hell_warm.jpg"
],
"mk": "lara-jonas"
},
{
"id": 210,
"slug": "stilvoller-erstbezug-zwischen-gruenem-prater-und-donaukanal",
"t": "DOPPELT GUT GELEGEN, FRISCH SANIERT ZWISCHEN PRATER & DONAUKANAL",
"kat": "Wohnung",
"typ": "Wohnung",
"zi": 2,
"qm": 60,
"preis": 329000,
"plz": "1020",
"bez": "Leopoldstadt",
"ll": [
48.201,
16.401
],
"img": "https://fra1.digitaloceanspaces.com/unio-prod/property/210/media/04543a95-72f7-4996-bd1b-04d00924ee9e-schlafzimmer_farbton_angepasst_1.jpg",
"bj": 1956,
"stock": "EG",
"m": [],
"neu": false,
"bilder": [
"https://fra1.digitaloceanspaces.com/unio-prod/property/210/media/04543a95-72f7-4996-bd1b-04d00924ee9e-schlafzimmer_farbton_angepasst_1.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/210/media/cd00181c-0b4e-468a-914b-ebadcff8ec35-foto_1_farbton_angepasst.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/210/media/8f79b775-1557-444b-b4d4-3da67c49b548-kueche_farbton_angepasst.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/210/media/45004807-fdd4-4799-8fbc-e37233660bf5-essplatz_durchgang_farbton_angepasst.jpg"
],
"mk": "lara-jonas"
},
{
"id": 204,
"slug": "1190-morgensonne-und-altbaucharme-auf-2-5-zimmern",
"t": "1190: Morgensonne und Altbaucharme auf 2,5 Zimmern",
"kat": "Wohnung",
"typ": "Wohnung",
"zi": 2.5,
"qm": 67.15,
"preis": 235000,
"plz": "1190",
"bez": "Döbling",
"ll": [
48.243,
16.359
],
"img": "https://fra1.digitaloceanspaces.com/unio-prod/property/204/media/8cfa6c8c-329f-42fc-8897-e7f6a6f909b8-wohnzimmer_ki_visualisierung.jpg",
"bj": 1900,
"stock": "1. Stock",
"m": [
"Stellplatz",
"Kühlung"
],
"neu": false,
"bilder": [
"https://fra1.digitaloceanspaces.com/unio-prod/property/204/media/8cfa6c8c-329f-42fc-8897-e7f6a6f909b8-wohnzimmer_ki_visualisierung.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/204/media/442e0a52-6a1f-44b2-820d-f4608a3e7791-wohnzimmer.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/204/media/a8408a48-f169-403c-968b-994dc83190f2-schlafzimmer_ki_visualisierung.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/204/media/83779ce3-3b27-4dcc-b92a-284b63aa2759-schlafzimmer.jpg"
],
"mk": "alexander-maurer"
},
{
"id": 198,
"slug": "wilhelminenberg-ihre-chance-auf-etwas-aussergewoehnliches",
"t": "Wilhelminenberg, Ihre Chance auf etwas Außergewöhnliches",
"kat": "Haus",
"typ": "Doppelhaus",
"zi": 4,
"qm": 85,
"preis": 610000,
"plz": "1160",
"bez": "Ottakring",
"ll": [
48.219,
16.293
],
"img": "https://fra1.digitaloceanspaces.com/unio-prod/property/198/media/76b0c80e-e8a5-47d3-a354-61bc03747b68-rot_umrandetes_grundstuck_im_grunen_vorort.png",
"bj": 1933,
"stock": null,
"m": [
"Garten",
"Stellplatz"
],
"neu": false,
"bilder": [
"https://fra1.digitaloceanspaces.com/unio-prod/property/198/media/76b0c80e-e8a5-47d3-a354-61bc03747b68-rot_umrandetes_grundstuck_im_grunen_vorort.png",
"https://fra1.digitaloceanspaces.com/unio-prod/property/198/media/4f3311da-9e23-4097-916a-de6f03f22cc6-cam01894g0-pr0339-still016.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/198/media/16c549e5-a370-42ef-ab7f-8a8f47d68864-cam01894g0-pr0339-still017.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/198/media/a96ee4d4-bc95-4f62-a29f-021e9235e578-sonniger_leerer_innenhof_mit_altbau.png",
"https://fra1.digitaloceanspaces.com/unio-prod/property/198/media/26a45727-0bbf-4c94-994e-27230769eac1-leerer_gartenweg_unter_blauem_himmel.png"
],
"mk": "lara-jonas"
},
{
"id": 193,
"slug": "besichtige-mich-leben-auf-zwei-ebenen-und-zwei-terrassen",
"t": "Zwei Ebenen. Zwei Terrassen. Ein Zuhause zum Verlieben.",
"kat": "Wohnung",
"typ": "Wohnung",
"zi": 3,
"qm": 153.02,
"preis": 695000,
"plz": "1150",
"bez": "Rudolfsheim-Fünfhaus",
"ll": [
48.195,
16.335
],
"img": "https://fra1.digitaloceanspaces.com/unio-prod/property/193/media/b299461a-da45-4b10-a1ec-783bdbb160af-terrasse2.png",
"bj": 2018,
"stock": "Dachgeschoss",
"m": [
"Terrasse",
"Stellplatz"
],
"neu": false,
"bilder": [
"https://fra1.digitaloceanspaces.com/unio-prod/property/193/media/b299461a-da45-4b10-a1ec-783bdbb160af-terrasse2.png",
"https://fra1.digitaloceanspaces.com/unio-prod/property/193/media/f9b2ee85-0713-4704-b4fa-366d86711e7a-terrasse1.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/193/media/baf20926-6aea-49be-85b6-3ca5450d47f4-wohnzimmer2.png",
"https://fra1.digitaloceanspaces.com/unio-prod/property/193/media/99ba100f-fc50-4382-a2fd-473de6f2091a-wohnzimmer1.png",
"https://fra1.digitaloceanspaces.com/unio-prod/property/193/media/9206d8b1-14ef-4cc6-9d78-2e6ebe6a1918-eingangsbereich3.png"
],
"mk": "marcus-weiss"
},
{
"id": 192,
"slug": "alles-neu-alles-bereit-ihr-neues-zuhause-in-wien-liesing",
"t": "Klein aber Fein, kernsaniert",
"kat": "Wohnung",
"typ": "Wohnung",
"zi": 2,
"qm": 56.75,
"preis": 190000,
"plz": "1230",
"bez": "Liesing",
"ll": [
48.135,
16.251
],
"img": "https://fra1.digitaloceanspaces.com/unio-prod/property/192/media/ff805d96-57bb-4219-b6d7-93688ca4f4ba-designer_ai3.png",
"bj": 1967,
"stock": "1",
"m": [
"Loggia",
"Stellplatz",
"Kühlung"
],
"neu": false,
"bilder": [
"https://fra1.digitaloceanspaces.com/unio-prod/property/192/media/ff805d96-57bb-4219-b6d7-93688ca4f4ba-designer_ai3.png",
"https://fra1.digitaloceanspaces.com/unio-prod/property/192/media/1ab5a7f8-0d64-4f74-b68c-dedc5437b4eb-designerai4.png",
"https://fra1.digitaloceanspaces.com/unio-prod/property/192/media/2871cf92-c424-4b20-a023-6682a9251f45-cam01894g0-pr0337-still012-aiedited-20261002204825.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/192/media/9a36d845-e922-4e8a-8cd3-f824bddedd0b-cam01894g0-pr0337-still002-aiedited-20261002205257.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/192/media/f3e10fe3-8765-4500-bf28-a23d036d75e3-designerai5.png"
],
"mk": "marcus-weiss"
},
{
"id": 111,
"slug": "5-bezirk-6-stock-parkblick-diese-adresse-wollen-sie-nicht-verpassen-helle-5-zimmer-wohnung-mit",
"t": "5. Bezirk, 6. Stock, Parkblick, diese Adresse wollen Sie nicht verpassen! Helle 5-Zimmer-Wohnung mit Loggia und seltenem Ruhefaktor",
"kat": "Wohnung",
"typ": "Wohnung",
"zi": 3,
"qm": 78,
"preis": 390000,
"plz": "1050",
"bez": "Margareten",
"ll": [
48.189,
16.365
],
"img": "https://fra1.digitaloceanspaces.com/unio-prod/property/111/media/2022dc77-dbfc-4f80-8c01-980d75baa275-copilot_20260924_200144.png",
"bj": 1969,
"stock": "6",
"m": [
"Loggia",
"Stellplatz",
"Kühlung"
],
"neu": false,
"bilder": [
"https://fra1.digitaloceanspaces.com/unio-prod/property/111/media/2022dc77-dbfc-4f80-8c01-980d75baa275-copilot_20260924_200144.png",
"https://fra1.digitaloceanspaces.com/unio-prod/property/111/media/af133873-969d-495d-90a1-736aa2af144b-balkon_hartmanngasse.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/111/media/c6ab26ff-ebd9-47d9-ba97-304734c67541-copilot_20260924_194850.png",
"https://fra1.digitaloceanspaces.com/unio-prod/property/111/media/505bfd45-c16a-40b6-a0a8-7c690fa71bdd-copilot_20260924_195900.png",
"https://fra1.digitaloceanspaces.com/unio-prod/property/111/media/4d4b1b42-3cfc-4a99-bb87-083c20bf23ed-ai-image-editor-2026-09-03_19-02-35.png"
],
"mk": "marcus-weiss"
},
{
"id": 102,
"slug": "maisonette-mit-wow-faktor-licht-innenhof-luxus",
"t": "Maisonette mit Wow-Faktor: Licht, Innenhof, Luxus.",
"kat": "Wohnung",
"typ": "Wohnung",
"zi": 3,
"qm": 87,
"preis": 345000,
"plz": "1100",
"bez": "Favoriten",
"ll": [
48.171,
16.365
],
"img": "https://fra1.digitaloceanspaces.com/unio-prod/property/102/media/133cbb44-e86f-486f-a255-1bc38a37d109-8c8b1e5d-4d9d-4d5e-90c3-e9926160d677.jpg",
"bj": 1991,
"stock": "4. Stock und DG",
"m": [
"Lift",
"Stellplatz"
],
"neu": false,
"bilder": [
"https://fra1.digitaloceanspaces.com/unio-prod/property/102/media/133cbb44-e86f-486f-a255-1bc38a37d109-8c8b1e5d-4d9d-4d5e-90c3-e9926160d677.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/102/media/ecaa91ec-a339-40ce-a867-20c3a6474757-copilot_image_1788205533590.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/102/media/48ea5213-2a97-4334-b5a3-6677228aadf5-8377ca56-d62a-4075-a5c9-bcefb1ff1da7.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/102/media/c68fa119-f010-46cb-a51e-f6438b65a0e9-cam01894g0-pr0332-still005.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/102/media/ef261c3b-b0ea-4a72-a4f1-1802c0cff3f6-cam01894g0-pr0332-still007.jpg"
],
"mk": "marcus-weiss"
},
{
"id": 81,
"slug": "sonnige-2-zimmer-traumwohnung-mit-balkon-stilvoll-kernsaniert-in-1190-wien",
"t": "Döbling-Lage trifft Neubau-Gefühl: 2 Zimmer, kernsaniert, Sonnenbalkon",
"kat": "Wohnung",
"typ": "Wohnung",
"zi": 2,
"qm": 40,
"preis": 220000,
"plz": "1190",
"bez": "Döbling",
"ll": [
48.249,
16.359
],
"img": "https://fra1.digitaloceanspaces.com/unio-prod/property/81/media/af4cb946-0671-48e4-9186-fb125099782c-wohnzimmer.png",
"bj": 1945,
"stock": "1",
"m": [
"Balkon"
],
"neu": false,
"bilder": [
"https://fra1.digitaloceanspaces.com/unio-prod/property/81/media/af4cb946-0671-48e4-9186-fb125099782c-wohnzimmer.png",
"https://fra1.digitaloceanspaces.com/unio-prod/property/81/media/05598afd-1b47-4d8c-91e6-63e6977bcabb-kuche.png",
"https://fra1.digitaloceanspaces.com/unio-prod/property/81/media/7b3abacb-ccb7-432d-9711-f8d5f4a9a367-eingang.png",
"https://fra1.digitaloceanspaces.com/unio-prod/property/81/media/957adbd4-ef37-4733-ae32-1f744acb0704-badezimmer.png"
],
"mk": "marcus-weiss"
},
{
"id": 79,
"slug": "tiefgaragenstellplaetze-in-der-wienerberg-city",
"t": "Tiefgaragenstellplätze in der Wienerberg City",
"kat": "Stellplatz",
"typ": "Stellplatz",
"zi": null,
"qm": null,
"preis": 29900,
"plz": "1100",
"bez": "10. Bezirk",
"ll": [
48.171,
16.341
],
"img": "https://fra1.digitaloceanspaces.com/unio-prod/property/79/media/314d8a26-24fe-4717-9bf2-22ae9619738b-2_startbild_garage.png",
"bj": null,
"stock": null,
"m": [],
"neu": false,
"bilder": [
"https://fra1.digitaloceanspaces.com/unio-prod/property/79/media/314d8a26-24fe-4717-9bf2-22ae9619738b-2_startbild_garage.png",
"https://fra1.digitaloceanspaces.com/unio-prod/property/79/media/e7b0352d-380d-4c89-a3dc-b26a5fcae6e5-1_startbild_einfahrt.png",
"https://fra1.digitaloceanspaces.com/unio-prod/property/79/media/44b8055c-011b-43b0-bb45-6f9e35acfbfd-au_enansicht.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/79/media/33a95b5b-a871-476d-b6d8-507b5ad268e8-garage_innen_abfahrt.jpg"
],
"mk": "alexander-maurer"
},
{
"id": 77,
"slug": "helle-3-zimmer-altbauwohnung-im-obersten-stock-mit-parkblick",
"t": "Helle 3-Zimmer-Altbauwohnung im obersten Stock mit Parkblick",
"kat": "Wohnung",
"typ": "Wohnung",
"zi": 3,
"qm": 72,
"preis": 219000,
"plz": "1100",
"bez": "Favoriten",
"ll": [
48.171,
16.377
],
"img": "https://fra1.digitaloceanspaces.com/unio-prod/property/77/media/02d467ce-3106-4839-9b2b-0d92f199c46c-cam01894g0-pr0322-still006.jpg",
"bj": 1936,
"stock": "3",
"m": [
"Lift",
"Kühlung"
],
"neu": false,
"bilder": [
"https://fra1.digitaloceanspaces.com/unio-prod/property/77/media/02d467ce-3106-4839-9b2b-0d92f199c46c-cam01894g0-pr0322-still006.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/77/media/a6a9b289-debb-45ca-b871-29a9d8f51d90-cam01894g0-pr0322-still007.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/77/media/8e04f903-ee2d-4894-b14a-2f61728d966f-cam01894g0-pr0322-still005.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/77/media/f56f6176-6814-472b-8539-9452f18333d9-cam01894g0-pr0322-still001.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/77/media/4c9e5900-3db4-44d3-a1e8-eeb52c4337ae-cam01894g0-pr0322-still003.jpg"
],
"mk": "johannes-lindner"
},
{
"id": 61,
"slug": "sanierungsprojekt-mit-5-zimmern-im-2-stock-in-1180-wien",
"t": "Maison Anna N°83, Generalsanierte 5-Zimmer-Wohnung vor Fertigstellung, mit Gestaltungsspielraum",
"kat": "Wohnung",
"typ": "Wohnung",
"zi": 5,
"qm": 129.34,
"preis": 1095000,
"plz": "1180",
"bez": "Währing",
"ll": [
48.231,
16.335
],
"img": "https://fra1.digitaloceanspaces.com/unio-prod/property/61/media/105d7a41-dadf-418a-9605-d98b6bd271b2-width_1536_8_.jpg",
"bj": 1894,
"stock": "2. Stock",
"m": [
"Stellplatz"
],
"neu": false,
"bilder": [
"https://fra1.digitaloceanspaces.com/unio-prod/property/61/media/105d7a41-dadf-418a-9605-d98b6bd271b2-width_1536_8_.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/61/media/008b71c1-0476-4089-a5c8-cb898ed15648-bad.png",
"https://fra1.digitaloceanspaces.com/unio-prod/property/61/media/ecf75d03-0b88-489d-9b3c-1fff97004509-esszimmer.png",
"https://fra1.digitaloceanspaces.com/unio-prod/property/61/media/1a05d734-7907-4fe3-9cfe-d228c4e13e78-wohnzimmer.png",
"https://fra1.digitaloceanspaces.com/unio-prod/property/61/media/ba917cf7-895a-4d73-9811-b04670920dcc-width_1536_7_.jpg"
],
"mkName": "David Schorr"
},
{
"id": 60,
"slug": "4-zimmer-eigentumswohnung-mit-loggia-im-20-bezirk",
"t": "4-Zimmer-Eigentumswohnung mit Loggia im 20. Bezirk",
"kat": "Wohnung",
"typ": "Wohnung",
"zi": 4,
"qm": 141.67,
"preis": 739000,
"plz": "1200",
"bez": "Brigittenau",
"ll": [
48.231,
16.365
],
"img": "https://fra1.digitaloceanspaces.com/unio-prod/property/60/media/99d24842-acdc-46c3-a55a-301b5aa83e38-cam04241g0-pr0094-still011_ki_generiert_ki_generiert.jpg",
"bj": 1968,
"stock": "5. OG",
"m": [
"Loggia",
"Lift"
],
"neu": false,
"bilder": [
"https://fra1.digitaloceanspaces.com/unio-prod/property/60/media/99d24842-acdc-46c3-a55a-301b5aa83e38-cam04241g0-pr0094-still011_ki_generiert_ki_generiert.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/60/media/546c0f66-3b19-489f-a3b1-342407e751e7-cam04241g0-pr0094-still015_ki_generiert.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/60/media/3c796ff9-848d-431e-bc15-af7e2024fb38-cam04241g0-pr0094-still017.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/60/media/staging-14/e8af2079-f38c-4fce-9ee3-66f3ffb0d098.jpg"
],
"mk": "nikita-neznamov"
},
{
"id": 116,
"slug": "klimatisierte-dg-maisonette-in-altstadlau-mit-kleinem-stehbalkon",
"t": "Klimatisierte DG-Maisonette in Altstadlau mit kleinem Stehbalkon",
"kat": "Wohnung",
"typ": "Wohnung",
"zi": 2,
"qm": 60,
"preis": 248000,
"plz": "1220",
"bez": "Donaustadt",
"ll": [
48.225,
16.455
],
"img": "https://fra1.digitaloceanspaces.com/unio-prod/property/116/media/justimmo/35ffaf2d6c9cf242-wien_wohnung-18.jpg",
"bj": 1995,
"stock": "4",
"m": [
"Balkon",
"Garten",
"Lift",
"Kühlung"
],
"neu": false,
"bilder": [
"https://fra1.digitaloceanspaces.com/unio-prod/property/116/media/justimmo/35ffaf2d6c9cf242-wien_wohnung-18.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/116/media/justimmo/328626dfe892c9c4-wien_wohnung-24.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/116/media/justimmo/9d806dca037902d8-wien_wohnung-14.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/116/media/justimmo/1c17a33ba756a7fb-wien_wohnung-1.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/116/media/justimmo/07dea4c2619e4cdb-wien_wohnung-13.jpg"
],
"mkName": "Dipl.-Ing. Laurenz Horn"
},
{
"id": 44,
"slug": "the-redhill-eine-liegenschaft-von-aussergewoehnlicher-seltenheit",
"t": "THE REDHILL Eine Liegenschaft von außergewöhnlicher Seltenheit",
"kat": "Haus",
"typ": "Villa",
"zi": 7,
"qm": 323,
"preis": 2850000,
"plz": "1130",
"bez": "Hietzing",
"ll": [
48.183,
16.275
],
"img": "https://fra1.digitaloceanspaces.com/unio-prod/property/44/media/61386193-a8a7-4c5b-9647-39fbef5059f9-titelbild.jpg",
"bj": 1936,
"stock": null,
"m": [
"Terrasse"
],
"neu": false,
"bilder": [
"https://fra1.digitaloceanspaces.com/unio-prod/property/44/media/61386193-a8a7-4c5b-9647-39fbef5059f9-titelbild.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/44/media/a45cfa02-c201-420c-b64c-b0abaf63597b-wohnzimmer_erdgescho_.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/44/media/4d4bd093-2ee0-4fa3-a533-5bf342f75582-dsc06817.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/44/media/6a80f878-1e21-425a-b7db-36cb4ab14ef5-dsc06821.jpg"
],
"mk": "marcus-weiss"
},
{
"id": 26,
"slug": "wiener-skyline-als-taegliche-kulisse-luxus-dachgeschoss-in-hernals",
"t": "Wiener Skyline als tägliche Kulisse, Luxus-Dachgeschoss in Hernals",
"kat": "Wohnung",
"typ": "Wohnung",
"zi": 3,
"qm": 140.95,
"preis": 1700000,
"plz": "1170",
"bez": "17",
"ll": [
48.219,
16.335
],
"img": "https://fra1.digitaloceanspaces.com/unio-prod/property/26/media/b1d6e48c-dfbb-4e6c-90d7-381eb68aaf4d-cam04241g0-pr0326-still018.jpg",
"bj": 2025,
"stock": "2. DG",
"m": [
"Terrasse",
"Stellplatz",
"Kühlung"
],
"neu": false,
"bilder": [
"https://fra1.digitaloceanspaces.com/unio-prod/property/26/media/b1d6e48c-dfbb-4e6c-90d7-381eb68aaf4d-cam04241g0-pr0326-still018.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/26/media/9acd9dc8-a102-4e77-b88b-868aeda74807-cam04241g0-pr0326-still001.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/26/media/3ee72548-a9c9-497e-8b58-08923644d116-cam04241g0-pr0326-still029.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/26/media/3ae041de-64e5-44c0-b13f-96493e4dc206-cam04241g0-pr0326-still028.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/26/media/1a37c817-0b15-4cbb-832d-3785227b016a-cam04241g0-pr0326-still027.jpg"
]
},
{
"id": 112,
"slug": "3-bezirk-beste-lage-und-trotzdem-ruhig-diese-wohnung-macht-s-moeglich-leicht-modernisierungsfaehig",
"t": "3. Bezirk, beste Lage, und trotzdem ruhig! Diese Wohnung macht's möglich (leicht modernisierungsfähig)",
"kat": "Wohnung",
"typ": "Wohnung",
"zi": 2,
"qm": 64.8,
"preis": 370000,
"plz": "1030",
"bez": "Landstraße",
"ll": [
48.189,
16.401
],
"img": "https://fra1.digitaloceanspaces.com/unio-prod/property/112/media/justimmo/84fcdb3cdcdea7ed-cam04241g0-pr0350-still001.jpg",
"bj": 1994,
"stock": "1. Etage",
"m": [
"Balkon",
"Loggia",
"Lift",
"Stellplatz"
],
"neu": false,
"bilder": [
"https://fra1.digitaloceanspaces.com/unio-prod/property/112/media/justimmo/84fcdb3cdcdea7ed-cam04241g0-pr0350-still001.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/112/media/justimmo/de5c169a8fb35eff-cam04241g0-pr0350-still011.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/112/media/justimmo/351b0feaf79f2865-cam04241g0-pr0350-still026.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/112/media/justimmo/c1a675c2cf2cbf1b-cam04241g0-pr0350-still021.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/112/media/justimmo/9c0041bc46399b6f-cam04241g0-pr0350-still013.jpg"
],
"mk": "marcus-weiss"
},
{
"id": 3,
"slug": "dg-maisonette-mit-3-freiflaechen-weitblick-137-m2-naehe-u1-u2-prater",
"t": "DG-Maisonette mit 3 Freiflächen & Weitblick, 137 m², Nähe U1/U2 & Prater",
"kat": "Wohnung",
"typ": "Wohnung",
"zi": 4,
"qm": 137.75,
"preis": 1190000,
"plz": "1020",
"bez": "Leopoldstadt",
"ll": [
48.219,
16.407
],
"img": "https://fra1.digitaloceanspaces.com/unio-prod/property/3/media/67445bcf-dad8-4e9a-ab07-4e10e61f2235-chatgpt_image_31._mai_2026_13_23_34.jpg",
"bj": 2022,
"stock": "DG-Maisonette",
"m": [
"Balkon",
"Terrasse",
"Stellplatz",
"Kühlung"
],
"neu": false,
"bilder": [
"https://fra1.digitaloceanspaces.com/unio-prod/property/3/media/67445bcf-dad8-4e9a-ab07-4e10e61f2235-chatgpt_image_31._mai_2026_13_23_34.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/3/media/9a3602fd-dfa4-4f21-9578-b48f4d816258-vorgartenstra_e-174-1.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/3/media/491870c0-7c68-4c62-b396-314b6fecdb3f-vorgartenstra_e-174-4.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/3/media/40ece3ec-8830-4697-aa1c-1ef3a53da287-cam04241g0-pr0327-still016.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/3/media/3bc5b403-c089-47eb-a704-6b23c7884611-chatgpt_image_1._juni_2026_12_55_59.jpg"
],
"mkName": "Amy Agboatwala"
},
{
"id": 2,
"slug": "traum-penthouse-in-hernals",
"t": "€300k PREISSENKUNG: Traum Penthouse in Hernals",
"kat": "Wohnung",
"typ": "Wohnung",
"zi": 3,
"qm": 140.95,
"preis": 1200000,
"plz": "1170",
"bez": "Hernals",
"ll": [
48.219,
16.335
],
"img": "https://fra1.digitaloceanspaces.com/unio-prod/property/2/media/b9247177-a95d-415b-885a-b8e189c274e9-beheimgasse-45-5_changed.jpg",
"bj": 2025,
"stock": "2. DG",
"m": [
"Balkon",
"Terrasse",
"Kühlung"
],
"neu": false,
"bilder": [
"https://fra1.digitaloceanspaces.com/unio-prod/property/2/media/b9247177-a95d-415b-885a-b8e189c274e9-beheimgasse-45-5_changed.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/2/media/be3ac31b-e773-4d0e-8c5f-63b175ed994d-beheimgasse-45-1_1_changed.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/2/media/3056a849-36d5-4e06-99e9-6988ad968f15-beheimgasse-45-6_changed.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/2/media/8d292509-86df-4075-920d-406565924e8a-beheimgasse-45-9_changed.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/2/media/4f4c3f1d-b454-4a20-b8c8-d95dcb4309e4-beheimgasse-45-8_changed.jpg"
],
"mk": "wenzel-waechter"
},
{
"id": 1,
"slug": "stilvoll-wohnen-nahe-rochusmarkt-3-zimmer-mit-hohem-komfort",
"t": "Stilvoll wohnen nahe Rochusmarkt, 3 Zimmer mit hohem Komfort",
"kat": "Wohnung",
"typ": "Wohnung",
"zi": 3,
"qm": 72,
"preis": 399000,
"plz": "1030",
"bez": "Landstraße",
"ll": [
48.201,
16.395
],
"img": "https://fra1.digitaloceanspaces.com/unio-prod/draft-upload/e50df6b3-f739-4a36-a97f-08d2c8435435/media/bfe49420-47c5-4a7c-aa09-da99f5a956f8-cam04241g0-pr0189-still001.jpg",
"bj": 1900,
"stock": "Hochparterre",
"m": [
"Stellplatz"
],
"neu": false,
"bilder": [
"https://fra1.digitaloceanspaces.com/unio-prod/draft-upload/e50df6b3-f739-4a36-a97f-08d2c8435435/media/bfe49420-47c5-4a7c-aa09-da99f5a956f8-cam04241g0-pr0189-still001.jpg"
],
"mk": "nikita-neznamov"
},
{
"id": "p7",
"slug": "ruban",
"t": "RUBAN",
"kat": "Projekt",
"typ": "Projekt",
"zi": null,
"qm": null,
"preis": 197000,
"preisBis": 3250000,
"plz": "1070",
"bez": "Neubau",
"ll": [
48.201,
16.341
],
"img": "https://fra1.digitaloceanspaces.com/unio-prod/project-draft-upload/2192a495-75de-48d5-8392-0be1b3fbb3ad/media/fcffb350-bf78-4f85-b27a-429b18b79823-c_2023-zoomvp_crownd-kaiserstrasse-52_c01.jpg",
"einheiten": 17,
"frei": 17,
"projekt": true,
"m": [],
"neu": false,
"bilder": [
"https://fra1.digitaloceanspaces.com/unio-prod/project-draft-upload/2192a495-75de-48d5-8392-0be1b3fbb3ad/media/fcffb350-bf78-4f85-b27a-429b18b79823-c_2023-zoomvp_crownd-kaiserstrasse-52_c01.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/project-draft-upload/2192a495-75de-48d5-8392-0be1b3fbb3ad/media/8aab4f51-8fa5-4073-9343-fcfd8697a42a-c_2023-zoomvp_crownd-kaiserstrasse-52_c02.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/project-draft-upload/2192a495-75de-48d5-8392-0be1b3fbb3ad/media/c3ce9416-641e-4e76-a238-e3f7aff52d93-c_2023-zoomvp_crownd-kaiserstrasse-52_c03.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/project-draft-upload/2192a495-75de-48d5-8392-0be1b3fbb3ad/media/247e899e-de2f-496a-bb05-df4c289fe9fb-c_2023-zoomvp_crownd-kaiserstrasse-52_c05_drone.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/project-draft-upload/2192a495-75de-48d5-8392-0be1b3fbb3ad/media/d8309e6e-e691-4959-a5dd-bfcb37150b9d-c_2023-zoomvp_crownd-kaiserstrasse-52_c04_drone.jpg"
],
"art": "Wohnbau",
"reserviert": 0,
"qmVon": 40.22,
"qmBis": 197.54,
"ziVon": 1,
"ziBis": 5,
"mk": "johannes-lindner"
},
{
"id": "p11",
"slug": "erstbezug-in-1030-wien-ihr-neues-zuhause-wartet-auf-sie",
"t": "Erstbezug in 1030 Wien: Ihr neues Zuhause wartet auf Sie!",
"kat": "Projekt",
"typ": "Projekt",
"zi": null,
"qm": null,
"preis": 349800,
"preisBis": 1596300,
"plz": "1030",
"bez": "Landstraße",
"ll": [
48.195,
16.407
],
"img": "https://fra1.digitaloceanspaces.com/unio-prod/project/11/media/justimmo/d297fe4a6274fe42-vorabzug_shg13_exteriorhof_06022026.jpg",
"einheiten": 27,
"frei": 13,
"projekt": true,
"m": [],
"neu": false,
"bilder": [
"https://fra1.digitaloceanspaces.com/unio-prod/project/11/media/justimmo/d297fe4a6274fe42-vorabzug_shg13_exteriorhof_06022026.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/project/11/media/justimmo/ab69d7a2f9ea3766-vorabzug_shg13_exterior1_06022026.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/project/11/media/justimmo/0048037f53c5b5dd-vorabzug_shg13_top23_dt_06022026.jpg"
],
"art": "Wohnbau",
"reserviert": 3,
"qmVon": 41.23,
"qmBis": 141.17,
"ziVon": 2,
"ziBis": 4,
"mk": "philipp-trattner"
},
{
"id": "p6",
"slug": "charaktervoller-jahrhundertwende-altbau-mit-klassischer-wiener-architektur-nahe-schoenbrunn-1130",
"t": "Charaktervoller Jahrhundertwende-Altbau mit klassischer Wiener Architektur, nahe Schönbrunn, 1130 Wien",
"kat": "Projekt",
"typ": "Projekt",
"zi": null,
"qm": null,
"preis": 297500,
"preisBis": 671500,
"plz": "1130",
"bez": "Hietzing",
"ll": [
48.177,
16.299
],
"img": "https://fra1.digitaloceanspaces.com/unio-prod/uploads/50961f5d-0c8f-48f7-86e1-f31f80c82745-cam04241g0-pr0308-still001.jpg",
"einheiten": 7,
"frei": 7,
"projekt": true,
"m": [],
"neu": false,
"bilder": [
"https://fra1.digitaloceanspaces.com/unio-prod/uploads/50961f5d-0c8f-48f7-86e1-f31f80c82745-cam04241g0-pr0308-still001.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/uploads/4c99b47a-b52a-421a-aaca-7e6ac783a919-cam04241g0-pr0308-still006.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/uploads/069a4a24-994a-4a33-b441-1767c99f5677-cam04241g0-pr0308-still004.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/project/6/media/45b36f15-51a7-4c08-9335-9ba349006007-e3de9617974b4b5da229a8accddf8370_100_cam04241g0-pr0351-still012.jpg"
],
"art": "Wohnbau",
"reserviert": 0,
"qmVon": 74.63,
"qmBis": 162.09,
"ziVon": 3,
"ziBis": 6,
"mkName": "Dipl.-Ing. Laurenz Horn"
},
{
"id": "p5",
"slug": "wiener-jahrhundertwende-altbau-in-gruener-hietzinger-lage-nahe-schoenbrunn",
"t": "Wiener Jahrhundertwende-Altbau in grüner Hietzinger Lage nahe Schönbrunn",
"kat": "Projekt",
"typ": "Projekt",
"zi": null,
"qm": null,
"preis": 357000,
"preisBis": 391000,
"plz": "1130",
"bez": "Hietzing",
"ll": [
48.177,
16.299
],
"img": "https://fra1.digitaloceanspaces.com/unio-prod/project-draft-upload/2611c3f8-0b3c-44c5-a65b-14d411cc56ec/media/aa2f10d9-76e2-4082-9670-fec658757d2c-c9cd19042c0746c8b77238c65d6e150b_100_cam04241g0-pr0313-still006.jpg",
"einheiten": 4,
"frei": 4,
"projekt": true,
"m": [],
"neu": false,
"bilder": [
"https://fra1.digitaloceanspaces.com/unio-prod/project-draft-upload/2611c3f8-0b3c-44c5-a65b-14d411cc56ec/media/aa2f10d9-76e2-4082-9670-fec658757d2c-c9cd19042c0746c8b77238c65d6e150b_100_cam04241g0-pr0313-still006.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/project-draft-upload/2611c3f8-0b3c-44c5-a65b-14d411cc56ec/media/217f551e-1dfd-4932-b387-d871a27f7e75-58d7c102b1aa4fc69526d58e4876bce8_100_cam04241g0-pr0308-still004.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/project/5/media/5ca8b462-4374-4c92-a7eb-823d98a0fa4b-f8b8716373db443f878d881622a2fbfa_100_cam04241g0-pr0310-still001.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/project/5/media/a90fe60f-35ab-4725-a742-d15b12657f64-e825cb010df64c009e03dce7add5018e_100_cam04241g0-pr0310-still012.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/project/5/media/48018c07-e347-4f2b-9bb4-97bb6178d523-474691cc343c4a658e68c3c640e27693_100_cam04241g0-pr0311-still002.jpg"
],
"art": "Wohnbau",
"reserviert": 0,
"qmVon": 72.84,
"qmBis": 76.67,
"ziVon": 3,
"ziBis": 3,
"mkName": "Dipl.-Ing. Laurenz Horn"
},
{
"id": 220,
"slug": "ruhige-1-zimmer-wohnung-mit-schlafnische-terrasse-und-garten",
"t": "1,5 Zimmer Gartenwohnung! Bad mit Fenster",
"kat": "Wohnung",
"typ": "Wohnung",
"zi": 1,
"qm": 46.07,
"preis": 1035.77,
"plz": "1120",
"bez": "Meidling",
"ll": [
48.183,
16.341
],
"img": "https://fra1.digitaloceanspaces.com/unio-prod/property/220/media/6b4927ab-02d8-4195-a7e2-01b7be1524a5-img_1254.jpg",
"bj": null,
"stock": "UG",
"m": [
"Terrasse",
"Loggia",
"Garten",
"Kühlung"
],
"neu": false,
"miete": true,
"bilder": [
"https://fra1.digitaloceanspaces.com/unio-prod/property/220/media/6b4927ab-02d8-4195-a7e2-01b7be1524a5-img_1254.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/220/media/941c4056-8647-48ac-ae25-68cab543602a-img_1249.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/220/media/a00c4830-5560-4d80-85ee-1942d50fb542-img_1248.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/220/media/b998afb2-655a-470b-adf1-61dead4cf1e4-img_1255.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/220/media/7e4a04d2-8577-41a7-98d4-f9e5404b75c6-img_1247.jpg"
],
"mk": "philipp-trattner"
},
{
"id": 200,
"slug": "repraesentative-altbauwohnung-in-absoluter-bestlage-direkt-beim-parlament",
"t": "Repräsentative Altbauwohnung in absoluter Bestlage, Direkt beim Parlament",
"kat": "Wohnung",
"typ": "Wohnung",
"zi": 5,
"qm": 150,
"preis": 2400,
"plz": "1010",
"bez": "Innere Stadt",
"ll": [
48.207,
16.353
],
"img": "https://fra1.digitaloceanspaces.com/unio-prod/property/200/media/06df17ae-2585-4143-9abe-2a6ab3f347de-foto1.jpg",
"bj": 1900,
"stock": "3",
"m": [],
"neu": false,
"miete": true,
"bilder": [
"https://fra1.digitaloceanspaces.com/unio-prod/property/200/media/06df17ae-2585-4143-9abe-2a6ab3f347de-foto1.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/200/media/4b1fd3fe-b4ed-462e-aa8f-7d0ee26c3464-foto_2.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/200/media/d58466cb-ef1b-4faf-bbcf-eeadde89f180-foto_3.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/200/media/a27b21d4-e2ba-42d4-b3d6-70bc655adb00-foto_4.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/200/media/3e7a8149-b9d8-4897-b900-6a331cb0f2cf-foto_5.jpg"
],
"mk": "lara-jonas"
},
{
"id": 194,
"slug": "grosszuegiger-frisch-sanierter-altbau-bei-der-schmelz",
"t": "Großzügiger, frisch sanierter Altbau bei der Schmelz",
"kat": "Wohnung",
"typ": "Wohnung",
"zi": 6,
"qm": 130,
"preis": 2100,
"plz": "1150",
"bez": "Rudolfsheim-Fünfhaus",
"ll": [
48.201,
16.323
],
"img": "https://fra1.digitaloceanspaces.com/unio-prod/property/194/media/staging-17/8c7584ac-7f7d-40a9-8d78-216a1f2f7cf5.jpg",
"bj": 1900,
"stock": null,
"m": [
"Stellplatz",
"Kühlung"
],
"neu": false,
"miete": true,
"bilder": [
"https://fra1.digitaloceanspaces.com/unio-prod/property/194/media/staging-17/8c7584ac-7f7d-40a9-8d78-216a1f2f7cf5.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/194/media/staging-18/2101fb3c-cae4-4307-ba46-a91092a4f944.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/194/media/ef983a32-0408-43f5-94af-236835a702a4-foto_2.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/194/media/e2318405-d4cf-4479-908c-0881a8ee25aa-foto_1.jpg",
"https://fra1.digitaloceanspaces.com/unio-prod/property/194/media/54e04881-c43f-4546-8d28-fce8339b3734-foto_3.jpg"
],
"mk": "lara-jonas"
}
];
