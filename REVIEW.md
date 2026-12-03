**Az első átdolgozás feljegyzése. A következő kör új designját és csökkentett árait a [DESIGN-REVIEW.md](./DESIGN-REVIEW.md) tartalmazza; az alábbi ármegőrzési megjegyzések a korábbi állapotra vonatkoznak.**

# Design-, tartalom- és SEO/GEO-áttekintés

## Elkészült

- Új, szerveroldalon renderelt nyitórész valódi ToyZumi-képpel, egyszerűbb szöveggel és két egyértelmű fő művelettel. A véletlenszerű, betöltés után változó főcím megszűnt.
- Rövidebb főoldal: projektek → szolgáltatások → induló árak → munkafolyamat → kérdések.
- Menutivo és Molnár Diagnostic bemutatóoldal, valamint kártyák a főoldalon és a portfólióban. A szövegek a helyi projektek README-je alapján készültek. Fejlesztési állapotuk és fontos korlátaik láthatók; letöltési vagy éles szolgáltatási linket nem találtam, ezért nincs kitalált célcím.
- Az árlistában elérhető az összes meglévő csomag: egyszeri fejlesztés, számítógépes segítség, havi szolgáltatás, tanácsadás és órakeret. A havi és órakeretes csoportok natív, JavaScript nélkül is használható lenyitható blokkok.
- Az összegek változatlanok. A díjtípusok és külső költségek magyarázata az árlista elejére került. A korábban bizonyíték nélkül szereplő „Legnépszerűbb” címke helyett a csomag bővíthetősége jelenik meg.
- ToyZumi: saját megosztási kép és adatok, CreativeWork strukturált adat, pontosított képernyőkép-verziójelölés, képnagyító fókuszkezelése és billentyűzetes bezárása.
- Saját canonical és közösségi megosztási adatok az aloldalakon; oldalanként egy h1; új projektcímek a sitemapben. A sitemap nem állít minden kérésnél új tartalmi módosítási dátumot.
- Organization / WebSite / Service strukturált adatok. A rejtett telefonszám nem kerül külön a strukturált adatokba. Az API-útvonalakat a robots kizárja a feltérképezésből.
- A bemutatkozás és a kapcsolati űrlap már az eredeti HTML-ben szerepel. A szekciók JavaScript nélkül is olvashatók. Ugrás a tartalomra hivatkozás, látható billentyűzetfókusz, csökkentett mozgás támogatása és osztályalapú sötét mód.

## Ellenőrzés

- ESLint és Next.js production build.
- Chromium: 11 publikus oldal HTTP 200, egy h1, saját canonical és Open Graph URL; JavaScript-hiba nélkül.
- 390 px mobilnézet: főoldal, árak, portfólió és a három projektoldal, világos és sötét módban; nincs vízszintes túlcsordulás.
- JavaScript kikapcsolva: főoldal, bemutatkozás, kapcsolat, árlista és az új projektoldalak olvashatók; a kapcsolati űrlap renderelődik. Az elküldés továbbra is JavaScriptet igényel.
- Angol cookie-val a főoldal, árlista és a két új projektoldal ellenőrizve.
- ToyZumi képnagyító: Tab a párbeszédablakon belül marad, Escape bezárja, a fókusz visszatér a nyitó gombra.
- A JSON-LD blokkok JSON-ként feldolgozhatók. Ismeretlen projektoldal noindex jelölést kap.
- Képernyőképek: `artifacts/design-review/`.

## Nyitott üzleti és tartalmi döntések

- Új árakat és adózási státuszt nem adtál meg. A jelenlegi árak adótartalmát az ajánlat tisztázza; a végleges bruttó/nettó/AAM megjelöléshez a tényleges számlázási státusz szükséges. Nem készült piaci ár-összehasonlítás.
- Az angol nyelv továbbra is cookie-alapú, nem külön indexelhető URL. Emiatt nincs mesterséges hreflang. A teljes angol SEO-hoz külön nyelvi útvonalak és teljes fordítás szükséges; a ToyZumi részletes esettanulmánya jelenleg nagyrészt magyar.
- A projektek bemutatását ellenőriztem; a Menutivo, Diagnostic és ToyZumi külön alkalmazásait nem módosítottam, és nem futtattam teljes termékauditot.
- Az e-mailküldést nem próbáltam ki valódi levéllel. A Search Console, az éles indexelés és az Analytics-fiók állapota nem volt ellenőrizhető helyi kódból. A meglévő Analytics komponens GA-azonosító esetén közvetlenül betölt; külön hozzájárulási folyamatot ebben a módosításban nem építettem hozzá.
- A módosítások helyben készültek, nem történt éles publikálás.

## SEO/GEO források

A GEO-fejlesztések a hasznos, jól azonosítható és feltérképezhető tartalomra épülnek; nem jelentenek garantált kereső- vagy AI-megjelenést.

- [Google: AI features and your website](https://developers.google.com/search/docs/appearance/ai-features)
- [Next.js: Metadata API](https://nextjs.org/docs/app/api-reference/functions/generate-metadata)
