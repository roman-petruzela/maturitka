---
title: "Okruh 5 – Informace v počítačových sítích"
order: -0.5
---

Celá odpověď k maturitnímu okruhu 5 na jednom místě, v pořadí bodů zadání: informace a data, spojitá a diskrétní informace, signály, přenos sériový a paralelní, přepojování, multiplex, přenosový kanál a modulace. Navazuje [okruh 4 – routování a globální síť](/it/pocitacove-site/okruh-4-routovani-a-globalni-sit/).

## Informace a data, jednotky a prefixy

- **Data** jsou jednotlivé údaje zpracovávané počítačem, samy o sobě bez významu. Například číslo `120/80`.
- **Informace** jsou data, která mají **smysl a význam** a snižují nejistotu příjemce. Když víme, že `120/80` je dnešní ranní krevní tlak pacienta v mm Hg, je to informace.
- **Nosičem informace** je **signál** (elektrický impuls, světlo, rádiová vlna). Signál může být rušen **šumem**.

V počítači se data zapisují **bity**: **bit** je jedna hodnota 0 nebo 1, **bajt** (B) je 8 bitů. Malé **b** = bit, velké **B** = bajt (rychlost 100 Mb/s je 12,5 MB/s).

**Jednotky a prefixy** (násobky) existují ve dvou soustavách:

| Soustava | Předpony | Násobek | Kde se používá |
| --- | --- | --- | --- |
| **SI (desítková)** | k, M, G, T | $10^{3}$, $10^{6}$, $10^{9}$, $10^{12}$ (1 kB = 1 000 B) | přenosové rychlosti, kapacity disků |
| **binární** | Ki, Mi, Gi, Ti | $2^{10}$, $2^{20}$, $2^{30}$, $2^{40}$ (1 KiB = 1 024 B) | paměť RAM, velikosti souborů v systému |

Proto operační systém u disku „1 TB“ ukáže méně než 1 000 GB: $10^{12}$ B děleno $2^{30}$ je přibližně 931 GiB.

**Příklad – doba přenosu.** Soubor o velikosti 100 MB (= 800 Mb) se přes linku 50 Mb/s přenese za

$$t = \frac{100 \cdot 8\ \text{Mb}}{50\ \text{Mb/s}} = 16\ \text{s}$$

(skutečně o něco déle, část kapacity zabírají hlavičky protokolů).

## Diskrétní a spojitá informace

- **Spojitá informace** může nabývat **libovolné hodnoty** v nějakém intervalu; je **měřitelná**. Příklad: teplota, délka, hlasitost zvuku.
- **Diskrétní informace** má hodnoty **oddělené, spočitatelné**. Příklad: hod kostkou (1–6), počet osob, písmena.

Počítač umí zpracovat jen **diskrétní** informaci. Spojitou musí nejdřív **digitalizovat** (viz A/D převod níže).

## Analogový a digitální signál

**Signál** je fyzikální veličina, jejíž průběh v čase nese informaci: napětí v kabelu, světlo ve vlákně, elektromagnetická vlna ve vzduchu.

![Vlevo spojitý analogový signál, vpravo tentýž signál vzorkovaný v pravidelných okamžicích a zaokrouhlený na úrovně](/images/content/it/pocitacove-site/signaly/ad-prevod.webp)

| | **Analogový signál** | **Digitální signál** |
| --- | --- | --- |
| hodnoty | **spojitá křivka**, nekonečně mnoho hodnot | **omezený počet** úrovní, v počítači dvě (0 a 1) |
| rušení | šum se přimíchá a už se nedá oddělit; zesílením roste i zkreslení | i mírně zkreslený signál se správně rozpozná a opakovač ho **obnoví** |
| příklad | mikrofon, rozhlas, telefonní linka | Ethernet, USB, optika |

**A/D převod** (analogový → digitální) má tři kroky: **vzorkování** (pravidelné měření hodnoty), **kvantování** (zaokrouhlení na nejbližší úroveň) a **kódování** (zápis čísla binárně). Vzorkovací kmitočet musí být aspoň dvojnásobek nejvyššího kmitočtu signálu (CD: 44,1 kHz, ucho slyší do asi 20 kHz). Opačně převádí **D/A převodník**.

## Sériový a paralelní přenos

![Paralelní přenos posílá osm bitů najednou osmi vodiči, sériový posílá bity postupně jedním vodičem](/images/content/it/pocitacove-site/signaly/seriovy-paralelni.webp)

- **Paralelní přenos** – **několik bitů najednou** po více souběžných vodičích (například osm bitů = bajt). Dříve: paralelní port tiskárny, sběrnice PCI, disky ATA.
- **Sériový přenos** – bity se posílají **jeden po druhém** po jednom vodiči. Používá se na dálkových linkách a ve většině sítí (Ethernet, USB, SATA, PCI Express), kde by mnoho vodičů bylo drahé.

Paralelně to vypadá jako osmkrát rychlejší, ale při vysokých rychlostech jednotlivé bity dorazí **v různý čas** a vodiče se navzájem ruší (**přeslechy**), takže je potřeba je synchronizovat. Proto dnes vyhrává rychlý sériový přenos.

**Směr přenosu:** **simplex** (jen jedním směrem, rozhlas), **half duplex** (oběma směry, ale střídavě, vysílačka) a **full duplex** (oběma směry naráz, telefon, Ethernet se switchem).

## Přepínání paketů a okruhů

**Přepojování** určuje, jak síť dopraví data přes mezilehlé uzly.

- **Přepojování okruhů** (circuit switching) – před přenosem se **sestaví okruh** a jeho kapacita se **vyhradí** po celou dobu spojení, i když se zrovna nemluví. Zpoždění je stálé, ale linka se plýtvá a výpadek spojení ukončí. Klasické **telefonní sítě**.
- **Přepojování paketů** (packet switching) – data se rozdělí na malé části (**pakety, rámce**), každá nese adresu cíle a síť ji doručuje **samostatně**; linky se sdílejí. Při výpadku jde další paket jinou cestou. Používá se v **Internetu**: na síťové vrstvě IP, na transportní TCP zpětně složí původní zprávu.
- **Přepojování zpráv** (message switching) – celá zpráva se uloží v uzlu a pošle dál (telegraf).

| | **Okruhy** | **Pakety** |
| --- | --- | --- |
| sestavení spojení | nutné před přenosem | není nutné (datagramy) |
| kapacita | vyhrazená | sdílená |
| zpoždění | stálé | proměnlivé |
| využití linek | nízké | vysoké |
| výpadek linky | spojení se přeruší | paket jde jinou cestou |
| příklad | telefon | Internet |

## Multiplexing

**Multiplexing** (multiplex) = **více signálů nebo datových toků najednou přes jedno médium**. Cílem je co nejlépe využít drahý kabel nebo vlákno. Zařízení, které signály spojuje, je **multiplexor**, zařízení, které je na druhém konci zase rozdělí, **demultiplexor**.

![Frekvenční multiplex: kanály A, B, C současně každý na jiné frekvenci; časový multiplex: kanály se střídají v časových úsecích A B C A B C](/images/content/it/pocitacove-site/signaly/multiplex.webp)

| Druh | Princip | Příklad |
| --- | --- | --- |
| **frekvenční (FDM)** | každý signál dostane svou část frekvenčního pásma a vysílají všechny **současně** | rozhlas, kabelová televize, ADSL; v optice **vlnový (WDM)** – různé barvy světla |
| **časový (TDM)** | čas se rozdělí na krátké **časové sloty**, každý signál má svůj pevný slot | telefonní sítě |
| **statistický (STDM)** | sloty se přidělují **podle potřeby** tomu, kdo zrovna vysílá, data nesou adresu | základ přepojování paketů |
| **kódový (CDM)** | všichni ve stejném pásmu, každý s jiným kódem | mobilní sítě 3G |

## Vlastnosti přenosového kanálu

**Přenosový kanál** je cesta signálu od vysílače k přijímači (kabel, vlákno, rádiový prostor).

| Vlastnost | Význam | Jednotka |
| --- | --- | --- |
| **šířka pásma** | rozsah frekvencí, které kanál přenese; větší pásmo = vyšší rychlost | Hz |
| **přenosová rychlost** | kolik bitů se přenese za sekundu | b/s |
| **modulační rychlost** | kolikrát za sekundu se signál změní | Bd (baud) |
| **propustnost** | skutečně dosažená rychlost, vždy nižší než maximální | b/s |
| **útlum** | **zeslabení signálu** průchodem kabelem; roste s délkou a frekvencí | dB |
| **odolnost vůči rušení** | vliv okolí (spotřebiče, motory) na signál | – |
| **přeslech** | signál z jednoho kabelu (páru) ovlivňuje druhý | dB |
| **zkreslení** | důsledek útlumu a rušení, příjem jiných dat než odeslaných | – |
| **zpoždění a jitter** | doba cesty signálu a její kolísání (vadí hovoru a videu) | ms |
| **chybovost (BER)** | podíl chybně přenesených bitů | – |

Pokud jeden signální stav nese $n$ bitů, je počet stavů $M = 2^{n}$ a přenosová rychlost je

$$v_p = v_m \cdot \log_2 M$$

Například 2 400 Bd a 16 stavů (4 bity na stav) dává 9 600 b/s.

Největší možnou rychlost kanálu omezuje šířka pásma $B$ a poměr signálu k šumu S/N, popisuje ji **Shannonův vzorec**:

$$C = B \cdot \log_2\left(1 + \frac{S}{N}\right)$$

Chyby způsobené šumem se hlídají přidanými bity: **parita**, **kontrolní součet**, **CRC** (v Ethernetu pole FCS); samoopravné kódy chybu dokonce opraví.

## Modulace

Signál lze poslat kabelem **přímo** (**základní pásmo**, Ethernet), nebo ho přenést na vyšší kmitočty (**přeložené pásmo**: rozhlas, televize, ADSL, Wi-Fi), takže se vedle sebe vejde více signálů a rádiový signál se dostane vzduchem.

**Modulace** je proces, při kterém se podle **modulačního signálu** (nese informaci) mění některá vlastnost **nosného signálu** (sinusovky o vysoké frekvenci). Výsledkem je **modulovaný signál**. Zařízení pro modulaci je **modulátor**, pro zpětný převod **demodulátor**; obojí v jednom je **modem** (modulátor + demodulátor).

| Měněná vlastnost nosné | Analogová modulace | Digitální modulace (klíčování) |
| --- | --- | --- |
| **amplituda** (velikost) | **AM** | **ASK** |
| **frekvence** (kmitočet) | **FM** | **FSK** |
| **fáze** | **PM** | **PSK** |

![Bity 10110010 zakódované linkovým kódem NRZ a Manchester a modulované jako ASK, FSK a PSK](/images/content/it/pocitacove-site/signaly/kodovani-modulace.webp)

- **QAM** mění amplitudu i fázi zároveň, a nese tak více bitů na jeden stav (16-QAM 4 bity, 256-QAM 8 bitů). Více stavů = vyšší rychlost, ale kanál musí mít lepší poměr S/N.
- **OFDM** rozdělí kanál na mnoho úzkých podnosných kmitočtů (Wi-Fi, LTE, 5G).
- **Linkové kódování** bez nosné: **NRZ** (dvě úrovně napětí, dlouhá řada stejných bitů ztratí synchronizaci) a **Manchester** (přechod uprostřed každého bitu nese hodiny; 10 Mb/s Ethernet).

Podrobněji: [informace, signály a přenosový kanál](/it/pocitacove-site/05-informace-signaly-a-prenosovy-kanal/).

## Otázky k opakování

1. Jaký je rozdíl mezi daty a informacemi? ||data jsou údaje bez významu, informace jsou data se smyslem; snižují nejistotu příjemce||
2. Kolik bajtů je 1 kB a 1 KiB a kde se které používá? ||1 000 B (SI: rychlosti, disky) a 1 024 B (binární: RAM, soubory)||
3. Jak dlouho trvá přenos 600 MB linkou 100 Mb/s? ||600 · 8 / 100 = 48 s||
4. Co je spojitá a diskrétní informace? Uveďte příklad. ||spojitá má libovolnou hodnotu v intervalu (teplota), diskrétní oddělené spočitatelné hodnoty (hod kostkou)||
5. Nakreslete a popište analogový a digitální signál. ||analogový spojitá křivka, digitální omezený počet úrovní (0 a 1), po vzorkování a kvantování||
6. Jak probíhá A/D převod? ||vzorkování, kvantování, kódování||
7. Popište nebo zakreslete paralelní a sériový přenos. ||paralelní více bitů najednou po více vodičích, sériový bity postupně po jednom vodiči||
8. Proč se dnes paralelní přenos nahrazuje sériovým? ||při vysokých rychlostech bity dorazí v různý čas a vodiče se ruší||
9. Porovnejte přepojování okruhů a paketů. ||okruhy: vyhrazená kapacita, stálé zpoždění, plýtvání (telefon); pakety: sdílené linky, efektivní a odolné, proměnlivé zpoždění (Internet)||
10. Jaké druhy multiplexingu znáte? Zakreslete frekvenční multiplex. ||frekvenční (FDM/WDM), časový (TDM), statistický, kódový; frekvenční: každý kanál své pásmo současně||
11. Vyjmenujte vlastnosti přenosového kanálu. ||šířka pásma, přenosová rychlost, útlum, rušení, přeslech, zkreslení, zpoždění, chybovost||
12. Co je modulace a jaké typy znáte? Zakreslete je. ||změna vlastnosti nosného signálu podle dat; amplitudová (AM, ASK), frekvenční (FM, FSK), fázová (PM, PSK), QAM||
