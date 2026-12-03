# Második design- és tartalmi átdolgozás

## Irány

Új főcím: **A te ötleted. Működésre tervezve.** Személyes fejlesztői portfólió, sötét nyitórésszel, lime kiemeléssel, nagy tipográfiával és rétegzett ToyZumi-előnézettel. A főoldal és a portfólió a munkákat és az üzleti feladatokat helyezi előre.

- Új navigáció és használható mobilmenü, közvetlen projektlinkekkel.
- Külön **Hibák és megoldások** menüpont és három önálló útmutató: kereslet és készlet, éttermi rendelés, lassú számítógép.
- ToyZumi vezetett, billentyűzettel is lapozható képernyőképes bemutató: felfedezés, visszatérés, döntés.
- A részletes ToyZumi-oldal elején üzleti probléma → megoldás → gyakorlati haszon, majd képernyők és technikai részletek. Külön fejezetlinkek segítik a hosszú oldal bejárását.
- A meglévő SEO-alapok megtartva; az új útmutatók saját canonical és megosztási adatokat, Article jelölést és sitemap-bejegyzést kaptak.

## Az új induló árak

Az összegek mindkét nyelven frissültek. Nincs mesterséges akció vagy visszaszámlálás: ezek az új kiinduló díjak, körülhatárolt tartalomhoz.

| Csomag | Korábban | Most |
|---|---:|---:|
| Folyamatfelmérés és célzott megoldás | 149 000 Ft-tól | 79 000 Ft-tól |
| Landing oldal | 199 000 Ft-tól | 99 000 Ft-tól |
| Bemutatkozó weboldal | 290 000 Ft-tól | 149 000 Ft-tól |
| Mini automatizálás | 229 000 Ft-tól | 129 000 Ft-tól |
| Belső rendszer, induló modul | 590 000 Ft-tól | 349 000 Ft-tól |
| Weboldal-karbantartás | 39 000 Ft/hótól | 19 000 Ft/hótól |
| Egyedi fejlesztés | 18 000 Ft/óra | 12 000 Ft/óra |
| 5 órás keret | 85 000 Ft | 55 000 Ft |
| 10 órás keret | 165 000 Ft | 105 000 Ft |
| PC-átvizsgálás | 9 900 Ft-tól | 7 900 Ft-tól |
| Távsegítség | 7 900 Ft-tól | 5 900 Ft-tól |

A többi csomag is csökkent. Az órakeretek 11 000, illetve 10 500 Ft-os effektív óradíjat adnak, így következetesek a 12 000 Ft-os eseti díjjal.

A landing legfeljebb 6 szekció, hozott tartalom és egy összevont módosítási kör. A bemutatkozó oldal legfeljebb 4 tartalmi oldal, egy nyelven. Az automatizálás egy folyamatot, legfeljebb két adatforrást fed le; az induló rendszer legfeljebb két szerepkört. A teljes ToyZumihoz hasonló platform nem tartozik a 349 000 Ft-os alapcsomagba.

Az adótartalom továbbra is a tényleges számlázási státusz alapján tisztázandó; ezt nem találtam ki. Külső szolgáltatások, licencek, hirdetési keret és alkatrészek külön tételek.

## Jó demó-e a ToyZumi?

**Részletes portfólió-demónak igen; nyilvánosan kipróbálható teljes webshopdemónak jelenleg nem igazolt.** A nyilvános [toyzumi.hu](https://www.toyzumi.hu/) az ellenőrzéskor nyitás előtti bemutatót szolgált ki. Ezért nem kapott félrevezető „Élő webshop kipróbálása” gombot. A portfólió vezetett bemutatója a helyi 1.1.5-ös staging képernyőképeket használja, és ezt jelzi.

Ellenőrzött források a helyi ToyZumi-projektben:

- `toyzumi-fe/src/app/core/api/admin-analytics.models.ts`: keresési szándékok, nulla találatok, kattintások, kosarak, kívánságlisták, készlet, beszerzési javaslatok.
- `toyzumi-be/Controllers/Admin/AdminAnalyticsController.cs`: a keresési és interakciós jelek pontozása, készlettel korrigált javasolt mennyiség, beszerzési prioritások.
- `toyzumi-be/Data/ProcurementQueries.cs`: magas érdeklődésű, kifogyott változatok lekérdezése.
- `toyzumi-be/Data/Seed/CommunityEventBlogSeeder.cs`: közösségi események tartalmi alapja. Ez nem bizonyít már megtartott eseményt vagy aktív közösségméretet.

A fő érték: a rendszer a vásárlás előtti érdeklődést is képes döntési jelzéssé alakítani. A „nincs felesleges rendelés” helyett a pontos állítás: **a beszerzési döntés több adatra támaszkodhat, ami segíthet csökkenteni a rosszul megválasztott készlet kockázatát**. Éles eredmény vagy megtakarítás nem lett kitalálva.

## Külső példák

- [WebCOSS portfólió](https://webcoss.com/projects): üzleti kihívás, megoldás és projektbizonyíték elkülönítése.
- [Ramotion e-commerce munkák](https://www.ramotion.com/work/e-commerce/): kiemelt projekt és mélyebb esettanulmány összekapcsolása.
- [Mikro weboldalcsomag, 149 000 Ft](https://amarketingese.hu/termek/wordpress-mikro-weboldal-csomag/): nyilvános belépő ajánlatként használt árviszonyítás; a teljes oldal lekérése hibázott, a kereső által megjelenített aktuális ajánlat volt hozzáférhető.
- [NetRaptor dokumentumárlista](https://netraptor.hu/dokumentum-arlista-2025-v1.pdf): a keresési kivonatban 80 000 Ft + áfától landing oldal. 2025-ös árlista, nem 2026-os teljes piackutatás.

Az árjavaslat saját csomaghatárokra épül; a külső ajánlatok nem azonos terjedelmű szolgáltatások.

## Ellenőrzés és korlátok

- ESLint, TypeScript és production build.
- Az új oldalak HTTP 200-at adnak, egy főcímmel és saját canonical címmel.
- Kattintásos és billentyűzetes demólapozás; mobilmenü és közvetlen projektlink ellenőrizve.
- Reszponzív ellenőrzés 320–1440 px között; a talált fejléc-túlcsordulás javítva.
- Képernyőképek: `artifacts/design-v2/`.
- Nem történt éles publikálás, rendelés, regisztráció vagy e-mailküldés. A ToyZumi backend teljes futásidejű auditja és a fizetési folyamat tesztelése nem része ennek a portfóliómódosításnak.
