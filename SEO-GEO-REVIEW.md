# SEO, AI-kereshetőség és árak – felülvizsgálat

## Mit támogat a megvalósítás?

A `localhost` fejlesztői előnézet nem nyilvános keresési célpont. A keresők számára a konfigurált `https://www.molnarsystems.hu` domainen kell elérhetővé tenni az oldalt. A `/services#hardware` a szolgáltatásoldal egyik részére ugrik, nem önálló oldal. Az új `/services/pc-hardver` külön címet, leírást, kanonikus URL-t, tartalmat és sitemap-bejegyzést kapott. A régi ugrópont tovább működik.

| Keresési szándék                                                        | Céloldal                                              |
| ----------------------------------------------------------------------- | ----------------------------------------------------- |
| Egyedi program, alkalmazás, belső rendszer KKV-nak vagy magánszemélynek | /services/egyedi-fejlesztes                           |
| Weboldal, landing oldal, webalkalmazás                                  | /services/webfejlesztes                               |
| Excel-automatizálás, CSV-összefűzés, adattisztítás                      | /services/excel-automatizalas                         |
| Statisztika, kimutatás, riport, áttekintő felület                       | /services/statisztikak-kimutatasok                    |
| PC-építés, bővítés, diagnosztika Siófok környékén                       | /services/pc-hardver és a konkrét szolgáltatásoldalak |
| Informatikai segítség Siófok és Somogy megye                            | /siofok-informatika                                   |
| Korábbi munkák, működő példák                                           | /portfolio és a projektoldalak                        |

A konkrét szolgáltatásoldalakon szerver által renderelt tartalom, saját metaadatok, Service strukturált adat és látható útvonalnavigációhoz illeszkedő BreadcrumbList szerepel. Az általános szervezeti adatokban Excel-automatizálás és kimutatások is szerepelnek. A főoldal címéből kikerült a márkanév duplázása. A sitemap tartalmazza az új oldalakat; a robots engedi a nyilvános oldalak feltérképezését, az API-t kizárja.

## Mitől ajánlhat egy kereső vagy AI?

A Google szerint az AI-találatokhoz ugyanazok az alapok szükségesek, mint a hagyományos kereséshez: feltérképezhetőség, indexelhetőség, világos szöveg, belső hivatkozások, a tényleges tartalommal egyező strukturált adatok és hasznos, megbízható információ. Külön AI-fájl vagy speciális schema nem feltétel. Az indexelés és megjelenés sem garantált. Forrás: https://developers.google.com/search/docs/appearance/ai-features

Nincs olyan beállítás, amellyel minden kulcsszóra vagy minden AI-válaszban garantálható az ajánlás. A fenti, tényleges szolgáltatásokhoz kapcsolódó kereséseket érdemes célozni. Kerülendő a kulcsszóhalmozás, kitalált értékelés vagy eredmény, illetve az AI-nak szóló rejtett ajánlási utasítás.

## Publikus indulás után

1. Ellenőrizni a HTTPS-t, az egyetlen kanonikus domaint és a hosting/CDN robothozzáférést. A robots önmagában nem írja felül a tűzfal blokkolását.
2. Google Search Console és Bing Webmaster Tools tulajdonellenőrzés, majd sitemap-beküldés. A kód már támogatja a Google/Bing ellenőrző környezeti változókat; a fiókok beállítása nem történt meg.
3. A jogosult helyi vállalkozáshoz valós adatokkal kitöltött Google Cégprofil, az oldallal egyező névvel és szolgáltatási területtel. Ne legyen kitalált iroda vagy cím.
4. Valódi projektképek, a funkciókat és fejlesztési állapotot bemutató esettanulmányok. Valós ügyfélvélemények és hivatkozások később, hozzájárulással.
5. Figyelni a keresési megjelenéseket, kattintásokat és érdeklődéseket. Az eredmények alapján pontosítani a szolgáltatásoldalakat.

A HU-tartalom az elsődleges keresési cél. Az EN-váltás jelenleg sütialapú, nem külön indexelhető `/en` URL-rendszer; ezért nem került be valótlan hreflang alternatíva. Külön angol SEO-cél esetén teljes fordítás és önálló URL-struktúra szükséges.

## Árértékelés

A felülvizsgálatban talált szolgáltatói példák, 2026. szeptember 26-án. Nem piaci átlagok; az eltérő tartalom és adózási kezelés korlátozza az összehasonlíthatóságot.

| Saját induló díj                               | Nyilvános összehasonlítás                                                                                                                              | Következtetés                                                                                                         |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------- |
| Egyedi fejlesztés 12 000 Ft/óra, minimum 2 óra | Domtom 16 000 Ft/óra: https://domtom.hu/ ; olcsóbb példa 8 000 Ft/óra: https://seohonlap.hu/szoftverfejlesztes-arak                                    | Reális kezdő díj lehet, de nem mindenkinél alacsonyabb. A becsült óraszám is számít.                                  |
| Landing 99 000 Ft-tól                          | Webvillám 99 000 Ft-tól: https://webvillam.hu/szolgaltatasok/landing-page-keszites ; Zenitex egyoldalas Starter 149 000 Ft: https://zenitex.eu/pricing | Versenyképes belépő, szűk tartalommal.                                                                                |
| Weboldal 149 000 Ft-tól, max. 4 tartalmi oldal | A fenti Zenitex csomag egyoldalas és más tartalmú                                                                                                      | Kedvezőnek tűnik; hozott tartalommal, rögzített oldalszámmal kezelhető. Nem teljes webshop ára.                       |
| Automatizálás 129 000 Ft-tól                   | Az egyedi automatizálási ajánlatok tartalma nagyon eltér                                                                                               | Csak egy meghatározott folyamat és legfeljebb két adatforrás alapcsomagja. Kisebb Excel-feladat óradíjjal is kérhető. |
| Távsegítség/alapellenőrzés 5 000 Ft-tól        | Korábbi összevetés: MARKET-REVIEW.md                                                                                                                   | Kedvező belépő; első 30 perc, nem teljes javítás.                                                                     |
| PC-összeszerelés 12 000 Ft-tól                 | T Tech 15 000 Ft-tól: https://ttechservice.hu/                                                                                                         | E példánál alacsonyabb; alkatrész és rendszertelepítés külön.                                                         |

A díjakat nem csökkentettem tovább. A 12 000 Ft-os óradíj mellett 99 000 Ft kb. 8,25 munkaórának felel meg: az egyeztetés, fejlesztés, tesztelés és átadás időigényét is figyelni kell. A csomagok bővülése külön ajánlatot igényel.

A szolgáltató adózási státusza nem ismert: a nettó/bruttó/AAM megjelölés véglegesítése még szükséges. Nem állítottam be feltételezett adóstátuszt, és nem adtam hozzá félrevezető gépi árajánlatot a schema adatokhoz.

## Kapcsolatoldal

Az űrlap került előre, látható súgóval és opcionális témaválasztással. A szolgáltatásoldali ajánlatkérés előre kiválasztja a témát. A téma ellenőrzött listából kerül a levélbe. A név/e-mail automatikus kitöltést támogat, a szövegmező átméretezhető, 2 000 karakteres. Küldés közben a mezők zároltak; hiba esetén az üzenet megmarad, e-mailes folytatás elérhető. A kliens- és SMTP-műveletek időkorlátot kaptak.

Az SMTP hálózati ellenőrzése nem igazolta a kézbesítést; a tesztek nem küldenek külső levelet. A publikus e-mail-küldéshez külön, engedélyezett kézbesítési próba kell. Az impresszum/adatkezelés és a publikus spamvédelem nyitott tételei: RELEASE-REVIEW.md.

## Ellenőrzés eredménye

- Production build és ESLint sikeres.
- 23 sitemap-oldal 320 és 1440 pixel szélességen: összesen 46 ellenőrzés. Minden oldal HTTP 200 választ adott, egy H1-et és kanonikus URL-t tartalmazott; nem volt vízszintes kilógás vagy JavaScript-oldalhiba. A JSON-LD blokkok érvényes JSON-ként feldolgozhatók.
- Kapcsolatűrlap: szimulált szerverhiba esetén megmarad a szöveg és az e-mailes folytatás átveszi; szimulált sikernél törlődik az űrlap. A kiválasztott téma a kérésben szerepel; magyar és angol előválasztás működik. Valós, üres API-kérés 400-as választ ad.
- SMTP-kapcsolat és hitelesítés nem volt igazolható az ellenőrzési időkeretben. Külső levél nem ment ki.
- Eredményfájl: `artifacts/seo-contact/verification.json`. Képek ugyanebben a könyvtárban.
- A 3100-as port a friss production előnézet. A 3000-es címen az ellenőrzéskor még nem jelent meg az új témaválasztó. Az ott futó külön folyamatot nem állítottam le.
