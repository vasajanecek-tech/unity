# UNITY – Barber & Tattoo (Pardubice)

Demo webu pro Unity (Štrossova 123, Pardubice). Zatím neoficiální návrh.

- Živě: https://vasajanecek-tech.github.io/unity/
- Stack: čisté HTML + GSAP + ScrollTrigger + Lenis, WebGL kouřové pozadí, fonty a knihovny v `assets/` (nic se nenačítá z cizích serverů)
- Flow: intro s nápisem UNITY → rozcestí Barber | Tattoo → svět (tým, rezervace, práce, kontakt)
- Vizuál (v3, 13. 12. 2026): černá + kostová + červená, chromové gotické písmo (Manufacturing Consent), plovoucí menu, naklápěcí karty týmu, galerie s paralaxou, kontakt jako dlaždice se stavem „právě otevřeno“
- Obsah (tým, služby, ceny, otevírací doba) je na jednom místě nahoře ve skriptu v `index.html`

## Stav 13. 12. 2026 večer (v5 — nové rozložení)
- Úvod: logo Unity (vektor, `assets/img/logo.svg`) před černobílou fotkou vchodu (člověk z fotky odmazán), pod ním dvě karty s fotkami práce: Barber | Tattoo
- Svět: úvod s fotkami a pruhem informací → 01 Tým → 02 Ceník a rezervace → 03 Práce → 04 Kontakt
- Písmo: Unbounded (nadpisy) + Manrope (text)
- Tým potvrzený Václavem: barbeři Martin Zey (@martinzey_), Adin (@proste_ad1n), Neky (@neky_love), Kristian Pazdera (@kristian_pazdera), Mtheew (@mtheew.c); tatéři Jiří Viesner (@nero.ink), Luuna (@luuna.ink)
- Ceny: Martin Zey z Reservia, Mtheew z IG (550 / 850 / 420), ostatní „na dotaz“
- Fotky v `assets/img/` jsou náhledy z Instagramu (360–544 px), do ostrého webu vyměnit za originály

## Stav 16. 12. 2026 (kontrola, opravy, animace, telefon)
Prošla se hlavní verze (tmavá, `index.html`). Verze 2 ve složce `v2/` zůstala beze změny.

Opraveno:
- tlačítko „Přeskočit“ v úvodu bylo schované pod hlavičkou a nešlo na něj kliknout
- „Ceny a objednání“ u zvětšené fotky sjelo o pár set px vedle ceníku (když měl vybraný člověk jiný počet řádků ceníku)
- po zavření zvětšené fotky ještě 0,3 s nešlo kliknout na stránku
- na telefonu tlačítka po ťuknutí „zůstávala svítit“ (hover) – hover je teď jen pro myš
- na telefonu a tabletu chybělo menu (Tým, Ceník, Práce, Kontakt) – je tam spodní lišta
- trnitý rám nadpisu BARBER / TATTOO se na telefonu a tabletu ořezával o okraj – teď se vždy vejde celý
- Tattoo: dvě malé karty tatérů v rohu → dvě široké karty přes celou šířku
- telefon: tým jako seznam (fotka vlevo), žádná osamocená karta
- karta „Chceš termín?“ byla napůl prázdná → rychlý výběr člověka (fotky)
- chyběla ikona stránky (favicon) a barva lišty prohlížeče

Nové:
- opona s logem při přechodu úvod → Barber/Tattoo a mezi nimi
- vějíř fotek v úvodu jde protáčet (klik na boční kartu, na telefonu tah prstem)
- zvětšená fotka: počítadlo, tah prstem do stran / dolů, tlačítko Zpět v telefonu ji zavře
- tlačítko Zpět v telefonu vrací ze světa na úvodní výběr
- běžící pás mezi galerií a Instagramem, nadpisy vyjíždějí zpod linky, ceny naskakují od nuly, linka postupu nahoře, zvýrazněná sekce v menu
- počítač: tlačítka se lehce táhnou za myší, kolečko „+“ nad fotkami v galerii

Testy (Playwright, počítač 1440 px i telefon 390 px): všechna tlačítka a odkazy, filtry, galerie, rezervace, přepínání, Zpět/Vpřed – bez chyb v konzoli.

## Tři nové verze na výběr (16. 12. 2026 večer)
Martinova připomínka: úvod „nemíří“ a neříká, proč jít zrovna do Unity, web působí suše. Proto tři nově rozložené verze s textem o Unity. Hlavní web (`index.html`) a `v2/` zůstaly beze změny.

- **A – Příběh** (`a/`): úvod s fotkou vchodu a heslem „Vlasy i kůže. Jedna adresa.“, čtyři důvody proč Unity, připnuté kapitoly BARBER a TATTOO, kde fotky letí kolem nadpisu, tým, ceník, postup objednání, galerie, kontakt.
- **B – Dvě křídla** (`b/`): velký nápis „V Unity si nevybíráš termín. Vybíráš si člověka.“ s fotkami uvnitř, dvě křídla Barber | Tattoo, skládané karty s důvody, lidi jako rozbalovací řádky (práce + ceny + objednání u každého), galerie ve sloupcích.
- **C – Mozaika** (`c/`): úvod z dlaždic (nadpisy, stav, adresa, fotky), manifest, který se rozsvěcuje při čtení, důvody jako dlaždice, Barber a Tattoo každý se svými lidmi a prací, ceník, kontakt.

### Verze A, 2. úprava (16. 12. 2026 pozdě večer) – Václavův výběr
Václav vybral A. B a C zůstávají jen pro srovnání. Co se v A změnilo podle jeho připomínek:
- sekce „Proč Unity“ pryč, místo ní jen pruh s čísly pod úvodem (5 barberů, 2 tatéři, 1 adresa, střih od 480 Kč)
- plochá černá pryč: přes celý web jemný kouř (v kapitole Tattoo zčervená), světlo a trny v sekcích, ceník na světlém listu
- tým = výběr člověka: jména vlevo, vpravo karta s portrétem, jeho prací, cenou od a tlačítkem; na telefonu řada fotek + tah kartou
- ceník jako světlá cedule s velkými cenami, tmavá karta s objednáním
- galerie = stěna fotek, která jede sama (sloupce proti sobě), filtr Barber/Tattoo, tlačítko Zamíchat
- konec (kontakt) beze změny

### Verze A, 3. úprava (16. 12. 2026, 20:30) – zjednodušení
Václavovi vadily letící fotky kolem nadpisů a samostatný světlý ceník, web působil chaoticky. Teď má A jeden styl:
- pořadí: úvod → BARBER (nadpis v trnitém rámu, pod ním vějíř pěti fotek, pak karty) → TATTOO (totéž) → práce → kontakt
- ceník a přehled lidí jsou jedna věc: každý má kartu s fotkou, třemi ukázkami práce, svými cenami a tlačítkem na objednání; nic se nepřepíná
- pryč: připnuté kapitoly s letícími fotkami, výběr člověka se střídáním, světlý list s ceníkem
- zůstává: kouřové pozadí, stěna fotek, kontakt
- animace: všude stejný nájezd zdola

### Verze D – Plakát (16. 12. 2026, 21:00) – úplně jiné pojetí
Václavovi vadilo, že předchozí verze působí lacině / jako šablona, fotky jsou malé a neostré a sekce na sebe nenavazují. Jako vzor poslal visionbarber.cz (líbí se mu propracovanost, ne web jako celek). Verze D je ve složce `d/`:
- písmo: úzké vysoké plakátové (Big Shoulders Display), hranatější tlačítka, tenké linky místo bublin
- jedno pozadí pod celým webem: černobílé fotky (vchod, pás střihů, pás tetování do červena), které se prolínají podle toho, kde zrovna jsi
- úvod: nápis „V Unity si nevybíráš termín. Vybíráš si člověka.“ s fotkami uvnitř, pod ním pruh s čísly a navigací
- lidi = rozevírací pásy: zavřený pás je fotka a jméno, otevřený ukáže ceny, tři ukázky práce a objednání (na počítači stačí najet myší, na telefonu ťuknout)
- sekce jsou číslované 01–04 se stejnou hlavičkou; na velkých obrazovkách je po straně linka, která ukazuje, kde jsi
- fotky: ostřejší dvojnásobné verze ve složce `assets/hd/` (jen zvětšení a doostření, nové detaily z nich nevzniknou). Zkoušel jsem i chytřejší zvětšení, rozdíl byl malý a trvalo by to 2 hodiny.
- až Unity dodá vlastní fotky: vyměnit portréty v `assets/img/p3_*.jpg` (ideálně na výšku, aspoň 1000 px) a pozadí `bg_*.jpg`

### Verze D, 2. úprava (16. 12. 2026, 21:40) – otočný volič místo pásů
Václavovi u rozevíracích pásů vadilo: velké rozmazané fotky, otravné přepínání najetím myši a že se do pásu nevejde ceník i fotky. Pásy jsou pryč, místo nich:
- otočný volič (kolo): malé kulaté fotky lidí na kruhu, vybraný je u červené značky (na počítači vpravo, na telefonu dole)
- ovládání: klik na fotku, šipky, tažení myší dokola, na telefonu tah prstem do stran, na klávesnici šipky; nic se nepřepíná samo ani najetím
- vedle kola je panel s cenami, třemi ukázkami práce a objednáním; má pevnou výšku podle nejdelšího ceníku, takže se obsah vždy vejde a stránka neskáče (kdo má kratší ceník, má větší fotky práce)
- opraveno: otočený čtverec kola na telefonu roztahoval stránku do šířky (teď je oříznutý)

### Verze D, 3. úprava (16. 12. 2026, 22:10) – poukazy, Instagram v telefonu, jednotné sekce
Václav chtěl: telefon, který se otáčí při scrollování a ukazuje jejich Instagram, nabídku vánočních poukazů, třetí fotku u Nekyho a rozložení, do kterého jde snadno přidat další věc.
- každá sekce má teď stejnou hlavičku na střed (číslo + název, velký nadpis, jedna věta). Nová sekce = zkopírovat hlavičku, dát další číslo a přidat řádek do menu (`U.chrome`) a do boční linky (`#rail`)
- nová sekce 04 Poukazy: dvě karty (Barber, Tattoo), při scrollu se naklání, klik je prohodí, tlačítko vede na Instagram Unity. TEXTY JSOU ZÁSTUPNÉ: hodnoty, platnost a způsob předání poukazů musí dodat Unity (zatím nevíme, jestli poukazy vůbec prodávají)
- nová sekce 05 Instagram: telefon se při scrollu otáčí, vedle něj seznam účtů (Unity + 7 lidí); klik na účet telefon otočí a ukáže jeho profil a fotky. Fotky v telefonu jsou ty, co už na webu máme, není to živé napojení na Instagram
- Kontakt je teď 06; místo seznamu Instagramů (přesunul se do sekce 05) je tam dlaždice „Chceš termín?“
- pruh s čísly v úvodu má čtyři stejné buňky
- Neky: třetí fotku nemáme (v podkladech jsou od něj jen dvě), takže jeho dvě fotky teď vyplní celý řádek. Až dodá třetí, stačí ji přidat do `WORK.barber` v `assets/core.js`
- opraveno: výška panelu s ceníkem někdy o pár pixelů poskočila podle toho, jak rychle se načetly fotky

Společné věci (data týmu, ceny, fotky, logo, nadpisy v trnitém rámu, ceník, zvětšení fotek, spodní lišta) jsou v `assets/core.js` a `assets/core.css`. Změna ceny nebo člověka se dělá jen tam.

Texty jsou složené jen z ověřených údajů (počet lidí, adresa, ceny, Adinovo 1. místo, Luuna tetuje od 2018, Reservio u Martina). Unity by je měla potvrdit a doplnit vlastní příběh (jak dlouho fungují, čím jsou jiní).

## Chybí
- čistá ostrá fotka vchodu od Václava (teď upravený náhled z IG)
- ověřit adresu Luuny (v biu má Na Staré poště 2880)
- ceny ostatních barberů a tatérů
- originály fotek a souhlas Unity / lidí na fotkách s použitím
- otevírací doba za celý shop (teď jen Martin Zey z Reservia)
- vložený kalendář Reservio (zatím odkaz na martin-zey2.reservio.com)
- administrace pro majitele
