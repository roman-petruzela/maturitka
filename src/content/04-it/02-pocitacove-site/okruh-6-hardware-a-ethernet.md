---
title: "Okruh 6 – Hardware počítačových sítí a Ethernet"
order: -0.4
---

Celá odpověď k maturitnímu okruhu 6 na jednom místě, v pořadí bodů zadání: přenosová média, pasivní prvky, aktivní prvky a MAC adresa, Ethernet v provedení TP/UTP, přístupová metoda CSMA/CD a CSMA/CA, rámce a označování Ethernetu. Navazuje [okruh 5 – informace v sítích](/it/pocitacove-site/okruh-5-informace-v-pocitacovych-sitich/).

## Přenosová média

**Přenosové médium** je „cesta“, po které putuje signál s daty mezi zařízeními. Každé médium má své parametry: **šířku pásma**, **útlum** (omezuje délku), odolnost proti rušení, maximální délku segmentu a cenu.

| Médium | Jak přenáší | Použití |
| --- | --- | --- |
| **kroucená dvoulinka** | elektrické signály po měděných párech | dnešní LAN (hvězda, max. 100 m) |
| **koaxiální kabel** | elektrický signál, jádro + stínění | historické LAN (sběrnice), kabelová televize |
| **optický kabel** | světelné impulzy ve skle | páteře, propojení budov, rychlé sítě (až desítky km) |
| **bezdrátově** | rádiové vlny, mikrovlny, infračervené záření | Wi-Fi, Bluetooth, mobilní sítě, satelity |

### Kroucená dvoulinka (TP)

Obvykle **4 páry** měděných vodičů, každý pár je **zkroucený**. Zkroucení omezuje **rušení** a **přeslechy** (vliv sousedního páru). Dvoulinka umí jen spojení **bod–bod**, k rozvětvení je potřeba aktivní prvek (switch) → topologie **hvězda**. Maximální délka segmentu je **100 m** (90 m pevný rozvod + 10 m propojovací kabely). Konektor je **RJ-45** (RJ = registered jack).

| Typ | Stínění | Vlastnosti |
| --- | --- | --- |
| **UTP** (Unshielded) | žádné | nejlevnější, nejběžnější, citlivější na rušení |
| **FTP / ScTP** | fólie kolem všech párů | lepší odolnost |
| **STP** (Shielded) | stínění každého páru i celého kabelu | nejlepší ochrana, tužší, musí být správně uzemněno |

| Kategorie | Pásmo | Použití |
| --- | --- | --- |
| Cat 5 | 100 MHz | 100 Mb/s |
| **Cat 5e** | 100 MHz | 1 Gb/s, nejrozšířenější |
| Cat 6 | 250 MHz | 1 Gb/s (10 Gb/s do 55 m) |
| Cat 6A | 500 MHz | 10 Gb/s na 100 m |

**Zapojení konektoru RJ-45.** Páry mají barvy oranžová, zelená, modrá a hnědá; druhý vodič páru je vždy bílý s proužkem odpovídající barvy (celkem 8 vodičů). Pořadí určuje norma **EIA/TIA-568**: **T568A** a **T568B** se liší prohozením oranžového a zeleného páru, u nás se používá spíš **T568B**.

| Pin | T568A | T568B |
| --- | --- | --- |
| 1 | bílo-zelený | bílo-oranžový |
| 2 | zelený | oranžový |
| 3 | bílo-oranžový | bílo-zelený |
| 4 | modrý | modrý |
| 5 | bílo-modrý | bílo-modrý |
| 6 | oranžový | zelený |
| 7 | bílo-hnědý | bílo-hnědý |
| 8 | hnědý | hnědý |

![Zapojení T-568A a T-568B v konektoru RJ-45: piny 1 až 8, pin 1 vlevo, západka od pozorovatele](/images/content/it/pocitacove-site/pasivni-sitove-prvky-a-kabelaz/02.webp)

- **Přímý kabel** – na obou koncích stejné zapojení (A–A nebo B–B); spojuje **různá** zařízení (počítač – switch).
- **Křížený kabel** – na jednom konci A, na druhém B; spojuje **stejná** zařízení (počítač – počítač, switch – switch). Dnešní zařízení se přizpůsobí sama (**Auto-MDI-X**), křížený kabel proto většinou netřeba.
- Fast Ethernet (100 Mb/s) používá jen **dva páry** (piny 1, 2, 3, 6), gigabit **všechny čtyři**.

### Koaxiální a optický kabel

**Koaxiální kabel** má uprostřed měděné jádro, izolaci, vnější vodič (stínění) a plášť. Tlustý (10BASE5, až 500 m) a tenký (10BASE2, 185 m, konektory **BNC**, odbočky T-konektory, na koncích **terminátory** 50 Ω) tvořil **sběrnici**. V LAN je zastaralý, zůstal v kabelové televizi.

**Optický kabel** přenáší **světlo** (LED nebo laser) skleněným jádrem, které drží světlo uvnitř **totálním odrazem**. Je imunní vůči rušení, má velkou rychlost i dosah a těžko se odposlouchává; je dražší a citlivý na ohyb.

- **Jednovidové vlákno (SM)** – tenké jádro (asi 9 µm), jedna dráha světla, laser, desítky km (WAN).
- **Mnohovidové vlákno (MM)** – silnější jádro (50/62,5 µm), více drah, LED, stovky metrů až kilometry (LAN, budovy).
- Konektory **SC, LC, ST**; vlákna se svařují.

## Pasivní prvky sítě

**Pasivní prvky** signál jen **vedou**, nezesilují ho, nezpracovávají a nepotřebují napájení: kabely, konektory, zásuvky, patch panely, rozvaděče (racky).

**Strukturovaná kabeláž** je univerzální rozvod budovy podle norem (ISO/IEC 11801, TIA-568):

![Kanál strukturované kabeláže: počítač – patch kabel – zásuvka – horizontální kabeláž max. 90 m – patch panel v rozvaděči – patch kabel – switch, celkem max. 100 m](/images/content/it/pocitacove-site/pasivni-prvky/kabelaz.webp)

- **datová zásuvka** u uživatele (obvykle dvojitá, 2× RJ-45),
- **horizontální kabeláž** – kabel od zásuvky do rozvaděče na patře, max. 90 m,
- **patch panel** v rozvaděči – každý port odpovídá jedné zásuvce,
- **patch kabely** (z lanka, krátké) – propojují panel se switchem a počítač se zásuvkou,
- **páteřní (vertikální) kabeláž** – mezi rozvaděči a budovami, obvykle optika,
- **rack** – skříň o šířce **19″**, výška se udává v **U** (1 U = 44,45 mm).

![Rack se switchi a propojovacími kabely](/images/content/it/pocitacove-site/okruh-6/rack-se-switchi.webp)

## Aktivní prvky sítě a MAC adresa

**Aktivní prvky** se na komunikaci **podílejí** – obnovují signál, zkoumají rámce a pakety a rozhodují, kam je poslat. Potřebují napájení.

| Prvek | Vrstva | Rozhoduje podle | Co dělá |
| --- | --- | --- | --- |
| **síťová karta (NIC)** | 1 + 2 | MAC | připojuje počítač k síti |
| **opakovač (repeater)** | 1 | – | obnoví a zesílí signál; většinou 2 porty |
| **hub (rozbočovač)** | 1 | – | opakovač s více porty: signál rozešle **všem**; jedna kolizní doména; dnes se nepoužívá |
| **bridge (most)** | 2 | MAC | spojuje segmenty, učí se, kde které MAC adresy jsou |
| **switch (přepínač)** | 2 | MAC | rámec pošle **jen na port adresáta**; víc dvojic komunikuje najednou |
| **router (směrovač)** | 3 | IP | propojuje různé sítě podle směrovací tabulky; odděluje broadcast |
| **brána (gateway)** | až 7 | obsah | převádí mezi odlišnými protokoly |
| **přístupový bod (AP)** | 1 + 2 | MAC | připojuje bezdrátová zařízení do kabelové sítě |

![Hub s několika porty RJ-45](/images/content/it/pocitacove-site/okruh-6/hub.webp)

Hub rozesílá všem, switch si ze zdrojové MAC adresy přijatých rámců sestaví **tabulku MAC adres** (která adresa je na kterém portu). Pro neznámou cílovou adresu nebo broadcast rozešle rámec na všechny porty kromě příchozího. Router má porty v různých sítích a každá strana je samostatná **broadcastová doména**.

![Zadní strana domácího routeru: čtyři porty LAN, port WAN, napájení a tlačítko Reset](/images/content/it/pocitacove-site/okruh-6/router-zezadu.webp)

**Kolizní doména** je místo, kde se mohou srazit dvě vysílání (hub ji nedělí, každý port switche je samostatná doména). **Broadcastová doména** je oblast, kam dojde broadcast (switch ji nedělí, router ano).

![Router se dvěma sítěmi: za switchem každý port samostatná kolizní doména, za hubem celý segment jedna kolizní doména; každá strana routeru je jedna broadcastová doména](/images/content/it/pocitacove-site/aktivni-prvky/domeny.webp)

**Síťová karta (NIC)** připojuje počítač k síti. Pracuje na fyzické a linkové vrstvě: převádí data na sériový signál, sestavuje a kontroluje rámce, řídí přístup k médiu a vyjedná rychlost a duplex. Dnes bývá součástí základní desky (nebo karta PCIe, USB adaptér, Wi-Fi karta).

**MAC adresa** (Media Access Control) je **fyzická adresa** síťového rozhraní, kterou se rámce doručují v rámci jedné LAN.

![MAC adresa 00-1A-2B-3C-4D-5E: první tři bajty OUI výrobce přidělené IEEE, další tři bajty číslo karty od výrobce](/images/content/it/pocitacove-site/aktivni-prvky/mac.webp)

- **48 bitů (6 bajtů)** zapsaných šestnáctkově: `00-1A-2B-3C-4D-5E` (nebo s dvojtečkami).
- První tři bajty jsou **OUI** – identifikátor výrobce přidělený organizací IEEE; zbylé tři bajty přiděluje výrobce každé kartě, takže je **celosvětově jedinečná**.
- **Broadcast** = `FF-FF-FF-FF-FF-FF` (všem v síti).
- Dnes ji lze programově změnit; zjištění: Windows `ipconfig /all` nebo `getmac`, Linux `ip link`.

Podrobněji: [pasivní prvky](/it/pocitacove-site/06-pasivni-sitove-prvky-a-kabelaz/), [aktivní prvky a MAC](/it/pocitacove-site/07-aktivni-sitove-prvky-a-sitova-karta/).

## Ethernet v provedení TP/UTP

**Ethernet** je dnes nejrozšířenější technologie **lokálních sítí**. Popisuje **fyzickou** a **linkovou** vrstvu (v TCP/IP vrstvu síťového rozhraní). Spojení se nenavazuje, všechna zařízení původně sdílela jeden přenosový prostředek. Vznikl v Xeroxu (návrh 1973), 10 Mb/s specifikace DEC, Intel a Xerox se objevila 1980 a IEEE ji normalizovalo jako **802.3** (1983). Později přibyl tenký koax (1985), optika (1987), kroucená dvoulinka (1990), Fast Ethernet (1995), plný duplex (1997) a Gigabit Ethernet (1998).

**Ethernet na UTP** má tuto podobu:

- **Topologie hvězda:** každá stanice má vlastní kabel do **switche** (dříve hubu); switche se spojují do stromu.
- **Kabeláž:** UTP, konektory **RJ-45**, max. **100 m** na segment; Cat 5e pro gigabit, Cat 6A pro 10 Gb/s.
- **Vodiče:** 10BASE-T a 100BASE-TX používají **dva páry** (jeden vysílá, druhý přijímá), 1000BASE-T všechny **čtyři páry** obousměrně.
- **Přepínaný Ethernet:** switch dává každému portu vlastní kolizní doménu; stanice pracuje v **plném duplexu** (vysílá i přijímá současně), kolize nevznikají.
- **PoE** (Power over Ethernet) – switch napájí zařízení (IP telefon, kamera, přístupový bod) po datovém kabelu.

## Přístupová metoda CSMA/CD a CSMA/CA

**Přístupová metoda** určuje, kdo smí zrovna vysílat po sdíleném médiu.

**CSMA/CD** (Carrier Sense Multiple Access with **Collision Detection**) se používala v klasickém Ethernetu (sběrnice, hub):

![Průběh CSMA/CD: naslouchání, vysílání, kolize, signál jam, náhodné čekání a nový pokus](/images/content/it/pocitacove-site/definice-site/csma-cd.webp)

1. Stanice **naslouchá**, jestli někdo nevysílá.
2. Je-li kanál volný, **vysílá** a zároveň poslouchá.
3. Vysílají-li dvě stanice naráz, nastane **kolize**: obě přestanou a pošlou signál **jam** (aby o kolizi věděli všichni).
4. Každá počká **náhodnou dobu** (po každé další kolizi delší) a zkusí to znovu; po 16 pokusech rámec zahodí.

Proto má Ethernet **minimální velikost rámce 64 B**: vysílání musí trvat dost dlouho, aby stanice stihla kolizi zaznamenat. Ve **full duplexu** se switchem se CSMA/CD nepoužívá.

**CSMA/CA** (with **Collision Avoidance**) se používá ve **Wi-Fi**, kde stanice při vysílání neslyší ostatní, takže kolizi nepozná. Snaží se jí proto **předejít**: počká náhodnou dobu, volitelně si médium „zamluví“ zprávami **RTS** (žádost o vysílání) a **CTS** (povolení), a příjemce potvrdí příjem zprávou **ACK**. Bez ACK se rámec pošle znovu. Podrobněji: [CSMA/CD a CSMA/CA](/it/pocitacove-site/01-pocitacove-site-definice-pojmy-deleni-topologie-pristupove-metody/#přístupové-metody).

## Typy rámců a struktura rámce

**Rámec** je blok dat, který linková vrstva posílá po síti: **záhlaví** (adresy, typ) + **data** + **zápatí** (kontrolní součet).

**Druhy rámců:**

- **Ethernet II (DIX)** – nejběžnější, pole **typu** udává protokol vyšší vrstvy;
- **IEEE 802.3** s podvrstvou **LLC (802.2)** – místo typu je pole **délky**;
- **raw 802.3** (Novell) a **802.3 SNAP** – méně časté varianty.

![Ethernetový rámec: preambule 7 B, SFD 1 B, cílová MAC 6 B, zdrojová MAC 6 B, typ 2 B, data 46 až 1 500 B, FCS 4 B; vlastní rámec má 64 až 1 518 B](/images/content/it/pocitacove-site/ethernet/ramec.webp)

| Pole | Délka | Význam |
| --- | --- | --- |
| **preambule + SFD** | 7 + 1 B | střídavé 0 a 1 pro synchronizaci; poslední bajt `10101011` (SFD) označuje začátek rámce |
| **cílová MAC** | 6 B | komu rámec patří (stanice, skupina nebo broadcast) |
| **zdrojová MAC** | 6 B | kdo ho odeslal |
| **typ / délka** | 2 B | `0x0800` IPv4, `0x0806` ARP, `0x86DD` IPv6 |
| **data** | 46–1 500 B | vložený paket; kratší se doplní výplní |
| **FCS** | 4 B | kontrolní součet CRC-32 (bez preambule); při chybě se rámec zahodí |

Rámec (bez preambule) má **64 až 1 518 B**; největší data, 1 500 B, jsou **MTU**.

## Druhy a označování Ethernetu

Označení má tvar **rychlost – BASE – médium**: číslo je rychlost v Mb/s (nebo `G` = Gb/s), **BASE** znamená přenos v základním pásmu, přípona je médium (**T** = kroucená dvoulinka, **F/S/L** = optika, u nejstarších číslo = délka segmentu ve stovkách metrů).

| Varianta | Rychlost | Médium | Max. délka |
| --- | --- | --- | --- |
| 10BASE5 | 10 Mb/s | tlustý koax | 500 m |
| 10BASE2 | 10 Mb/s | tenký koax, BNC | 185 m |
| 10BASE-T | 10 Mb/s | UTP, 2 páry | 100 m |
| 100BASE-TX (Fast Ethernet) | 100 Mb/s | UTP Cat 5, 2 páry | 100 m |
| 100BASE-FX | 100 Mb/s | optika | 412 m (MM) |
| 1000BASE-T (Gigabit) | 1 Gb/s | UTP Cat 5e, 4 páry | 100 m |
| 1000BASE-SX | 1 Gb/s | mnohovidová optika | stovky metrů |
| 1000BASE-LX | 1 Gb/s | jednovidová optika | až 5 km |
| 10GBASE-T | 10 Gb/s | UTP Cat 6A | 100 m |

Podrobněji: [Ethernet a LAN](/it/pocitacove-site/08-ethernet-a-lan/).

## Otázky k opakování

1. Jaká přenosová média znáte a jaké mají vlastnosti? ||kroucená dvoulinka (levná, 100 m), koaxiální kabel (zastaralý), optika (rychlost, dosah, imunita vůči rušení), bezdrátově (rádio)||
2. Proč jsou vodiče dvoulinky zkroucené a jaká je největší délka segmentu? ||omezí rušení a přeslechy; 100 m||
3. Napište pořadí barev vodičů T568B. ||bílo-oranžová, oranžová, bílo-zelená, modrá, bílo-modrá, zelená, bílo-hnědá, hnědá||
4. Čím se liší T568A a T568B, přímý a křížený kabel? ||prohozený oranžový a zelený pár; přímý má na obou koncích stejné zapojení (různá zařízení), křížený A a B (stejná zařízení)||
5. Které prvky patří mezi pasivní? ||kabely, konektory, zásuvky, patch panely, rozvaděče||
6. Čím se liší hub, switch a router a na které vrstvě pracují? ||hub 1. vrstva, rozešle všem; switch 2. vrstva, podle MAC jen adresátovi; router 3. vrstva, podle IP propojuje sítě||
7. Co je MAC adresa a z čeho se skládá? ||48bitová fyzická adresa síťové karty; 3 bajty OUI výrobce + 3 bajty číslo karty||
8. Popište Ethernet na UTP. ||topologie hvězda se switchem, RJ-45, max. 100 m, dva (nebo čtyři) páry, přepínaný full duplex||
9. Popište průběh CSMA/CD a řekněte, kde se používá CSMA/CA. ||naslouchání, vysílání, kolize, jam, náhodné čekání, opakování; CSMA/CA ve Wi-Fi (RTS/CTS, ACK)||
10. Jak vypadá ethernetový rámec a jak velký je? ||preambule + SFD, cílová a zdrojová MAC (6 B), typ, data 46–1 500 B, FCS 4 B; 64–1 518 B||
11. Co znamená označení 100BASE-TX a 1000BASE-LX? ||100 Mb/s, základní pásmo, kroucená dvoulinka; 1 Gb/s, jednovidová optika (až 5 km)||
