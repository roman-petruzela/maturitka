---
title: "Okruh 1 – Počítačová síť"
order: -0.9
---

Celá odpověď k maturitnímu okruhu 1 na jednom místě, v pořadí bodů zadání: definice sítě, výpočtový model, členění sítí a technická dokumentace. Odkazy „Podrobněji“ vedou na tematické stránky, k odpovědi nejsou potřeba.

## Definice počítačové sítě

**Počítačová síť** je spojení dvou nebo více počítačů (a dalších zařízení) tak, aby spolu mohly komunikovat a sdílet prostředky – data, programy i zařízení, třeba tiskárnu nebo disk. Soustava vzájemně propojených sítí se nazývá **Internet** („síť sítí“).

Nejmenší síť tvoří dva počítače spojené jedním kabelem. Typická domácí nebo školní síť má uprostřed router (případně switch), ke kterému jsou připojené všechny počítače:

![Malá síť: tři počítače připojené kabely k routeru, který je připojený k Internetu a přiděluje jim adresy přes DHCP](/images/content/it/pocitacove-site/okruh-1/mala-sit-s-routerem.webp)

**Z čeho se každá síť skládá:**

| Část | Co to je | Příklady |
| --- | --- | --- |
| **propojené systémy (uzly)** | zařízení, která síť používají | počítače, servery, mobily, tiskárny |
| **propojovací software** | programy, které řídí posílání dat | síťová část operačního systému, ovladače, firmware síťové karty |
| **síťový hardware** | zařízení, která data předávají | síťové karty, switche, routery |
| **přenosová média** | „cesta“, po které jde signál | kabel (kroucená dvoulinka, optika), rádiové vlny (Wi-Fi) |

**Technické prostředky** se dělí na **pasivní prvky** (kabeláž, zásuvky, patch panely – jen vedou signál, nic nerozhodují), **aktivní prvky počítače** (síťová karta), **aktivní prvky sítě** (hub, switch) a **prvky propojení sítí** (router, bridge, gateway).

**Proč se sítě budují:** sdílení zařízení (jedna tiskárna pro celou kancelář), sdílení dat a programů (společná databáze), komunikace (e-mail, chat, videohovory) a centrální správa, zabezpečení a zálohování.

Podrobněji: [pasivní prvky](/it/pocitacove-site/06-pasivni-sitove-prvky-a-kabelaz/), [aktivní prvky](/it/pocitacove-site/07-aktivni-sitove-prvky-a-sitova-karta/).

## Výpočtový model

**Výpočtový (výpočetní) model** popisuje, **kde je uložený program, kde data a kde se zpracovávají** – tedy jak se uživatel dostane k výpočetnímu výkonu a k zařízením, které sám nemá. Modely se vyvíjely spolu s technikou a cenami počítačů; dnes se navzájem prolínají.

| Model | Kde je program a data | Jak to funguje |
| --- | --- | --- |
| **dávkové zpracování** | na sálovém počítači | nejstarší model; uživatel odevzdá úlohu (dávku), počítač ji zpracuje později a vrátí výsledek; žádná interaktivita |
| **host – terminál** | vše na jednom centrálním počítači (hostiteli) | uživatelé sedí u **terminálů** (obrazovka + klávesnice), které posílají jen stisky kláves a přijímají obraz; výkon hostitele se dělí mezi všechny |
| **izolovaný počítač** | každý má vše na svém PC | s příchodem osobních počítačů; data se přenášela jen na disketách – opačný extrém k host–terminál |
| **file server / pracovní stanice** | data na sdíleném disku, zpracování na PC | počítače jsou rovnocenné (**peer-to-peer**), jeden nabízí svůj disk ostatním; data se musí celá přenášet po síti |
| **klient – server** | data i zpracování na **serveru**, uživatelské rozhraní na **klientovi** | klient pošle dotaz, server ho zpracuje a vrátí jen výsledek; přenáší se málo dat |
| **terminálový server** | program i data na serveru | k serveru se připojuje **tenký klient** (malý program), typicky přes **Vzdálenou plochu** (RDP); obdoba host–terminál v moderní podobě |
| **cloud computing** | data i aplikace na serverech v Internetu | stačí připojení a prohlížeč (Google Docs, Microsoft 365); data jsou „někde v oblaku“ |
| **virtualizace desktopů a serverů** | na serveru běží celý operační systém | uživatel se připojí ke svému virtuálnímu počítači; OS běží v **hypervisoru** jako „obyčejný soubor“ |

**Výhody a nevýhody hlavních modelů:**

- **Host – terminál:** správa na jednom místě a malé nároky na přenos × uživatel má jen zlomek výkonu hostitele, výpadek hostitele zastaví všechny.
- **File server:** jednoduché sdílení i pro programy, které o síti „nevědí“ × zbytečně velký přenos dat, síť se snadno zahltí.
- **Klient – server:** data se zpracují tam, kde leží, přenáší se jen dotazy a odpovědi, funguje i přes Internet × server je jediné místo selhání. Novější varianta dělí aplikaci na **tři vrstvy**: prezentační (rozhraní), aplikační (logika) a datovou (databáze).
- **Peer-to-peer:** levné, bez serveru × slabá správa a bezpečnost, hodí se jen pro pár počítačů.

## Členění počítačových sítí

Sítě se dělí podle mnoha hledisek. U zkoušky stačí znát kritéria a ke každému příklady.

### Podle dosahu (velikosti)

| Síť | Celým názvem | Dosah | Příklad |
| --- | --- | --- | --- |
| **PAN** | Personal Area Network | jednotky metrů | mobil + sluchátka (Bluetooth), USB |
| **LAN** | Local Area Network | místnost, budova | školní nebo firemní síť; Ethernet, Wi-Fi |
| **CAN** | Campus Area Network | areál (cca 1 km) | univerzita, podnik s více budovami |
| **MAN** | Metropolitan Area Network | město (cca 10 km) | městská síť; přesná definice neexistuje |
| **WAN** | Wide Area Network | stát, kontinent | propojuje LAN na velké vzdálenosti; největší WAN je **Internet** |

**Vnitřní struktura WAN** má tři úrovně: **páteřní sítě** (propojují málo míst, velmi rychlé a spolehlivé), **sítě „střední míle“** (přechod mezi páteří a přístupem) a **přístupové sítě** („poslední míle“ – od poskytovatele až k zákazníkovi).

![Struktura Internetu: páteřní sítě propojené v uzlech NAP, pod nimi sítě poskytovatelů (ISP), mezi nimi peering a dole přípojky poslední míle k zákazníkům](/images/content/it/pocitacove-site/okruh-1/struktura-wan.webp)

### Podle topologie

**Topologie** = způsob, jak jsou uzly sítě propojené. **Fyzická topologie** je skutečné zapojení kabelů a zařízení, **logická topologie** popisuje, kudy tečou data (nemusí odpovídat fyzické).

![Základní topologie: sběrnice, hvězda se switchem uprostřed, kruh a mesh](/images/content/it/pocitacove-site/definice-site/topologie.webp)

- **Sběrnice** – všichni na jednom kabelu; přerušení = stojí celá síť. Dnes se nepoužívá.
- **Hvězda** – každé zařízení má vlastní kabel do switche uprostřed; porucha kabelu vyřadí jen jedno zařízení. Dnes nejběžnější.
- **Kruh** – zařízení spojená do kruhu, data obíhají; vysílá ten, kdo drží „pověření“ (token).
- **Strom (rozšířená hvězda)** – více hvězd spojených dalším switchem; typická budova.
- **Mesh (plné propojení)** – každý s každým nebo s více sousedy; více cest = odolnost, ale drahé. Páteř Internetu.

### Další hlediska

| Hledisko | Druhy |
| --- | --- |
| **role uzlů** | **klient – server** (vyhrazený server) × **peer-to-peer** (všichni rovni) |
| **přenosové médium** | **drátové** (kroucená dvoulinka, koaxiální kabel), **optické**, **bezdrátové** (Wi-Fi, satelit) |
| **přenosová technika** | **přepojování okruhů** (vyhrazená linka po celou dobu hovoru – klasický telefon) × **přepojování paketů** (data rozdělená na pakety sdílejí linky – Internet) |
| **navazování spojení** | **spojované** (nejdřív se domluví spojení, pak se přenáší) × **nespojované** (data se posílají bez domluvy) |
| **vlastnictví** | **privátní** (firemní), **veřejné** (poskytovatel), **VPN** – virtuální privátní síť, šifrovaný „tunel“ přes Internet |
| **způsob použití** | **intranet** (vnitřní síť firmy pro zaměstnance) × **extranet** (část firemní sítě zpřístupněná zákazníkům a partnerům) |
| **mobilita** | **fixní** × **mobilní** sítě (GSM, LTE, 5G) |
| **architektura** | Ethernet, Wi-Fi; historicky Token Ring, FDDI |

Podrobněji: [definice, dělení a topologie](/it/pocitacove-site/01-pocitacove-site-definice-pojmy-deleni-topologie-pristupove-metody/).

## Tvorba technické dokumentace sítě

**Technická dokumentace sítě** popisuje, jak je síť navržená, postavená a zapojená – aby ji mohl kdokoli udržovat, opravit nebo rozšířit. Pro zákazníka je to zároveň podklad k objednávce a k rozpočtu.

### Náležitosti dokumentace

1. **Obsah.**
2. **Zadání** – co zákazník požaduje: počty zásuvek v místnostech, kategorie kabeláže (Cat 5e, 6A), typ sítě (Ethernet, Wi-Fi), umístění rozvaděčů (racků) a jejich vybavení (router, switch, UPS, server). Norma požaduje minimálně 2 datové zásuvky na 10 m² plochy.
3. **Popis značení** – jak se jmenují zásuvky, patch panely, switche, routery a servery (viz níže).
4. **Popis propojení** – tabulky, která zásuvka vede na který port patch panelu a který port patch panelu na který port switche, s délkou kabelu.
5. **Popis montáže a zapojení** – kde a jak je co namontované: zásuvka na liště 60 cm nad zemí, kabel v trubce, průchodka v podlaze, rack 22U v rohu místnosti.
6. **Umístění prvků v racku** – nákres, na které pozici (U) je který patch panel, switch, server, UPS.
7. **Použitý materiál** – soupis pasivních prvků, aktivních prvků a materiálu pro uložení kabelů (lišty, trubky, krabice).
8. **Rozpočet** – ceny za kus a celkem, bez DPH i s DPH, zvlášť pro každou skupinu materiálu.
9. **Výkres (fyzické schéma)** – půdorys budovy se zakreslenými zásuvkami, kabelovými trasami a rozvaděči.
10. **Schéma zapojení (logické schéma)** – jak jsou zařízení propojená a jaké mají adresy.
11. **Závěr.**

Ve správě hotové sítě k tomu přibývá **plán IP adres a VLAN**, **inventář zařízení** (model, sériové číslo, MAC, umístění) a **zálohy konfigurací**. Dokumentace musí být **aktuální** (každá změna se hned zapíše), **srozumitelná** pro jiného správce a **důvěrná** – hesla do ní nepatří.

### Značení prvků

Každý prvek má jednoznačný název složený z **budovy, patra, (místnosti) a pořadí**:

| Prvek | Schéma názvu | Příklad |
| --- | --- | --- |
| zásuvka | budova + patro + číslo místnosti + číslo dvojzásuvky + konektor | `A201-a` |
| patch panel | „P“ + budova + patro – písmeno panelu (– port) | `PA2-A` |
| switch | „SW“ + budova + patro – písmeno switche (– port) | `SWA2-A` |
| router | „R“ + budova + patro – písmeno routeru | `RA2-A` |
| server | „SRV“ + budova + patro – písmeno serveru | `SRVA2-A` |

Tabulka propojení pak říká, kam vede každý kabel:

![Výřez tabulky propojení: port patch panelu, k němu připojená zásuvka a délka kabelu v metrech](/images/content/it/pocitacove-site/okruh-1/tabulka-propojeni.webp)

![Rozmístění prvků v racku po pozicích U1 až U22: vyvazovací panely, patch panely, switche, server a záložní zdroj](/images/content/it/pocitacove-site/okruh-1/rozmisteni-v-racku.webp)

### Schematické značky ve výkresu

Výkres je půdorys patra, do kterého se zakreslí síť (červeně):

![Vzorový výkres: půdorys dvou místností se zakreslenými datovými zásuvkami A201 až A205-6, kabelovou trasou s počty kabelů, průchodkou zdí, svislou průchodkou do jiného patra, rackem, přístupovým bodem AP1 a kamerou KA1](/images/content/it/pocitacove-site/okruh-1/vzorovy-vykres.webp)

| Značka | Význam |
| --- | --- |
| hranatá závorka „[“ u stěny s popiskem (A201) | **datová zásuvka** (dvojzásuvka) |
| čára s krátkou šikmou čárkou a číslem | **kabelová trasa**; číslo udává **počet kabelů** v daném úseku |
| čárkovaný obdélník ve zdi | **průchodka zdí** |
| kroužek se šipkou | **průchodka stropem / podlahou** – svislý prostup do jiného patra |
| obdélník s křížem | **rozvaděč (rack)** |
| oblouky („vlny“) | **přístupový bod Wi-Fi** (AP) |
| symbol kamery | **IP kamera** |

### Programy

**MS Visio**, **Dia**, **LucidChart** (logická schémata), **Cisco Packet Tracer** (schéma funkční sítě i s nastavením, viz [Packet Tracer](/it/pocitacove-site/22-cisco-packet-tracer/)), **Inkscape**, **LibreCAD**, **AutoCAD** (výkresy fyzické sítě), tabulkový procesor (propojení, materiál, rozpočet).

Podrobněji: [technická dokumentace sítě](/it/pocitacove-site/19-technicka-dokumentace-site/), [strukturovaná kabeláž](/it/pocitacove-site/06-pasivni-sitove-prvky-a-kabelaz/#strukturovaná-kabeláž).

## Otázky k opakování

1. Definujte počítačovou síť. ||spojení dvou a více počítačů a zařízení tak, aby mohly komunikovat a sdílet prostředky (data, programy, zařízení)||
2. Z jakých částí se skládá každá síť? ||propojené systémy (uzly), propojovací software, síťový hardware, přenosová média||
3. Co je výpočtový model a jaké modely znáte? ||kde je program, kde data a kde se zpracovávají; dávkové zpracování, host–terminál, izolované PC, file server, klient–server, terminálový server, cloud, virtualizace||
4. Čím se liší model host–terminál od klient–server? ||u host–terminál vše počítá hostitel a terminál jen zobrazuje; u klient–server má klient vlastní rozhraní a server zpracuje dotaz a vrátí výsledek||
5. Seřaďte sítě podle dosahu a ke každé dejte příklad. ||PAN (Bluetooth), LAN (škola), CAN (areál), MAN (město), WAN (Internet)||
6. Jaký je rozdíl mezi fyzickou a logickou topologií? ||fyzická je skutečné zapojení kabelů, logická popisuje cestu dat||
7. Podle jakých dalších hledisek se sítě dělí? ||role uzlů, médium, přepojování okruhů × paketů, spojované × nespojované, vlastnictví, intranet × extranet, mobilita||
8. Jaké náležitosti má technická dokumentace sítě? ||obsah, zadání, popis značení, popis propojení, popis montáže, rozmístění v racku, materiál, rozpočet, výkres, schéma zapojení, závěr||
9. Co znamená označení `SWA2-A` a `PA2-A`? ||switch A a patch panel A ve 2. patře budovy A||
10. Co ve výkresu znamená šikmá čárka s číslem 8 na kabelové trase? ||v tom úseku trasy vede 8 kabelů||
