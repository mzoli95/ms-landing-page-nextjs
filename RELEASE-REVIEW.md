# Élesítés előtti felülvizsgálat

## Elkészült

- A főmenüben külön **Projektek** pont; az URL továbbra is `/portfolio`, így a meglévő hivatkozások érvényesek.
- A projektoldalakon külön navigáció az összes projekthez, ToyZumihoz, Menutivóhoz és Molnár Diagnostichoz. A projektbemutatók saját oldalon jelennek meg.
- A ToyZumi demógombok a `https://staging.toyzumi.hu/` címre mutatnak, új böngészőfüllel és `noopener noreferrer` beállítással. A képernyőképes bemutató és a futó demó külön elérhető.
- A főoldalon külön KKV-/egyéni vállalkozói és magánszemélyes példák szerepelnek. Elsődleges irány a szoftverfejlesztés, web, Excel-automatizálás és kimutatások; a PC-s szolgáltatások kiegészítők.
- A kapcsolati űrlap 2 000 karaktert enged, a szerveroldali korláttal összhangban.
- Build és ESLint sikeres. A kanonikus URL-ek, sitemap és a szolgáltatásoldalak strukturált adatai rendelkezésre állnak.

## Élesítés előtt még tisztázandó

1. **Impresszum és adatkezelési tájékoztató:** a végleges szolgáltatói adatok és dokumentumok még hiányoznak. Nem készültek kitalált céges adatok vagy jogi vállalások. Az adatokat bekértem.
2. **Staging elérhetősége:** a webes eszköz nem érte el, a helyi böngésző `ERR_NETWORK_ACCESS_DENIED` hibát adott. Ez környezeti korlát is lehet; nem bizonyítja, hogy a staging hibás. A felhasználó böngészőjéből ellenőrizendő, hogy belépés nélkül is használható-e a demó. A staging tesztkörnyezet marad.
3. **E-mail-kézbesítés:** az SMTP-konfiguráció kulcsai jelen vannak, de ez nem igazolja az adatok érvényességét vagy a kézbesítést. A felülvizsgálat nem küldött külső levelet. Élesítéskor egy engedélyezett tesztüzenettel ellenőrizendő.
4. **Spamvédelem:** szerveroldali validáció, origin-ellenőrzés és honeypot van. Megosztott rate limit nincs igazolva. A jelenlegi űrlap nem kér Turnstile-tokent; önmagában a `TURNSTILE_SECRET_KEY` bekapcsolása elutasítaná az űrlapkéréseket. Nyilvános indulás előtt az infrastruktúrán request limit vagy teljes kliens–szerver spamvédelem állítandó be.
5. **Analitika:** a helyi konfigurációban nincs GA-azonosító. Aktiválás előtt az adatkezelés és a felhasználói választás kezelése is tisztázandó; a meglévő GA-komponens nem tartalmaz hozzájárulási felületet.
6. **Tartalmi korlátok:** a részletes ToyZumi-oldalon még vannak csak magyarul megírt technikai szakaszok. A Diagnostic két képe jelölt archív felvétel. Friss képigény: `SCREENSHOTS.md`.

## Navigációs döntés

Újabb általános főmenüpont nem szükséges. A szolgáltatások, projektek, megoldások, árak, rólam és kapcsolat lefedik a fő látogatói kérdéseket. A hivatalos tájékoztatók a láblécbe kerüljenek, amint a végleges tartalmuk rendelkezésre áll. Külön blogot csak rendszeresen frissülő saját tartalommal érdemes nyitni.

## Helyi indítás

`npm run build` után `npm run start -- --port 3100`. Az ellenőrzött előnézet: `http://localhost:3100`. Új build után a production előnézeti folyamatot újra kell indítani. A `localhost:3000` másik, korábban elindított folyamat is lehet; annak tartalma nem feltétlenül azonos az ellenőrzött előnézettel.

Ez a dokumentum a feltárt állapotot rögzíti, nem állít sikeres publikus telepítést vagy teljes körű biztonsági auditot.
