---
title: "Okruh 2 – Síťový model"
order: -0.8
---

Celá odpověď k maturitnímu okruhu 2 na jednom místě, v pořadí bodů zadání: standardizace, model ISO/OSI a TCP/IP, protokoly, druhy datagramu a rozbor paketu. Navazuje [okruh 1 – počítačová síť](/it/pocitacove-site/okruh-1-pocitacova-sit/).

## Standardizace ve světě počítačových sítí

Aby si rozuměla síťová karta jednoho výrobce se switchem jiného výrobce, musí obě dodržovat stejná pravidla. Ta pravidla jsou sepsaná ve **standardech**.

**Standard (norma)** je veřejný dokument, který přesně popisuje technologii – tvar konektoru, napětí, formát rámce, postup komunikace.

- **De jure** – standard vydaný normalizační organizací po schválení (ISO/OSI, IEEE 802.3).
- **De facto** – standard, který se prosadil tím, že ho všichni používají (TCP/IP).
- **Otevřený** standard může použít kdokoli, **proprietární** patří jedné firmě (Cisco EIGRP).

| Organizace | Čím se zabývá | Příklad |
| --- | --- | --- |
| **ISO** | mezinárodní normy obecně | model **OSI** (norma ISO 7498) |
| **IEEE** | lokální sítě, řada **802** | **802.3** Ethernet, **802.11** Wi-Fi, 802.1Q VLAN |
| **IETF** | protokoly Internetu, dokumenty **RFC** | IP, TCP, HTTP |
| **IANA / ICANN** | přidělování IP adres, čísel portů, domén | port 80 = HTTP |
| **ITU-T** | telekomunikace | modemy, telefonní sítě |
| **EIA/TIA** | kabeláž | zapojení T568A / T568B |

Podrobněji: [standardizace, ISO/OSI a TCP/IP](/it/pocitacove-site/02-standardizace-model-iso-osi-a-tcp-ip/).

## RM ISO/OSI a TCP/IP

Komunikace po síti je složitá, proto se rozděluje do **vrstev**. Každá vrstva řeší jen svou část úkolu, **využívá služeb vrstvy pod sebou** a **nabízí služby vrstvě nad sebou**. Díky tomu lze jednu vrstvu vyměnit a ostatní to nepoznají – webový prohlížeč funguje stejně přes kabel, optiku i Wi-Fi.

Stejné vrstvy dvou počítačů spolu „mluví“ podle společných pravidel – **protokolu**.

### Referenční model ISO/OSI

**RM ISO/OSI** (Reference Model, Open Systems Interconnection) přijala organizace ISO v roce **1984** jako normu ISO 7498. Je to jen **model** – popisuje sedm vrstev, jejich funkce a služby, ale nepředepisuje konkrétní protokoly ani jejich realizaci. Používá se k popisu a výuce sítí.

![Sedm vrstev ISO/OSI vedle čtyř vrstev TCP/IP s datovou jednotkou, adresou a zařízením každé vrstvy](/images/content/it/pocitacove-site/iso-osi/osi-tcpip.webp)

| Č. | Vrstva | Co dělá (jednoduše) | Jednotka dat | Zařízení |
| --- | --- | --- | --- | --- |
| 7 | **aplikační** | zpřístupní síť programům (web, pošta, přenos souborů) | data | brána, firewall |
| 6 | **prezentační** | převede data do tvaru, kterému rozumí aplikace: kódování znaků, komprese, šifrování | data | – |
| 5 | **relační** | naváže, udržuje a ukončí relaci (dialog) mezi aplikacemi | data | – |
| 4 | **transportní** | přenos mezi **koncovými** počítači; dělí data na části, hlídá ztráty (TCP, UDP) | segment | firewall |
| 3 | **síťová** | **logické adresy (IP)** a **směrování** přes cizí sítě | paket | router |
| 2 | **linková** | přenos mezi **sousedními** zařízeními, **MAC adresy**, kontrola chyb | rámec | switch, bridge |
| 1 | **fyzická** | přenos **bitů** jako signálu: napětí, světlo, rádiové vlny; konektory, kabely | bit | hub, opakovač, kabel |

**Pomůcka zdola:** **F**yzická, **L**inková, **S**íťová, **T**ransportní, **R**elační, **P**rezentační, **A**plikační.

### Model TCP/IP

**TCP/IP** je skutečná sada protokolů, na které běží **Internet**. Vznikla pro americkou síť ARPANET – nejdřív byly protokoly, vrstvy se popsaly až potom. Je to standard **de facto**, popsaný v dokumentech RFC. Název je podle dvou hlavních protokolů: **TCP** (Transmission Control Protocol) a **IP** (Internet Protocol).

| Vrstva TCP/IP | Odpovídá OSI | Co dělá | Protokoly |
| --- | --- | --- | --- |
| **aplikační** | 7, 6, 5 | programy pro uživatele; aplikace se rozlišují **porty** | HTTP, DNS, DHCP, FTP, SMTP, SSH |
| **transportní** | 4 | jen v koncových zařízeních; spolehlivý (TCP) nebo rychlý (UDP) přenos | TCP, UDP |
| **síťová (internetová)** | 3 | adresování a směrování datagramů; ve všech zařízeních včetně routerů | IP, ICMP, ARP |
| **síťového rozhraní** | 2, 1 | přístup k médiu; liší se podle typu sítě | Ethernet, Wi-Fi, PPP |

**Princip TCP/IP:** síť uprostřed je „hloupá“, ale rychlá – IP doručuje **nespolehlivě a nespojovaně** („best effort“, jak to půjde). O spolehlivost se starají až **koncové počítače** protokolem TCP. Aplikace si tak vybírá: spolehlivě (TCP), nebo rychle (UDP).

### Porovnání

| | ISO/OSI | TCP/IP |
| --- | --- | --- |
| počet vrstev | 7 | 4 |
| vznik | nejdřív model, protokoly k němu se neujaly | nejdřív protokoly, model popsán podle nich |
| druh standardu | de jure (ISO) | de facto (RFC) |
| použití | popis a výuka sítí | skutečný Internet |

### Zapouzdření

Když počítač posílá data, každá vrstva přidá na začátek svou **hlavičku** (záhlaví) s údaji pro svou protistranu – jako když se dopis vloží do obálky a ta do další obálky. Tomu se říká **zapouzdření**. Příjemce obálky postupně „rozbaluje“ – **odpouzdření**.

![Zapouzdření: k datům se přidá hlavička TCP (segment), pak hlavička IP (paket) a nakonec hlavička a zápatí Ethernetu (rámec)](/images/content/it/pocitacove-site/iso-osi/zapouzdreni.webp)

Odesílatel: **data → segment → paket → rámec → bity**. Ve zkratce **PDU** (Protocol Data Unit) = jednotka dat dané vrstvy.

- **Port** (transportní vrstva) určuje **aplikaci** v počítači (443 = web přes HTTPS).
- **IP adresa** (síťová vrstva) určuje **počítač a jeho síť**; zůstává stejná po celé cestě.
- **MAC adresa** (linková vrstva) určuje **síťovou kartu v jedné LAN**; mění se na každém routeru.

**Linkový broadcast** = rámec pro všechna zařízení v místní síti, s cílovou MAC adresou `FF-FF-FF-FF-FF-FF`. Patří k **linkové (2.) vrstvě**. **Switch** ho rozešle na všechny porty, **router** ho dál nepustí – router je proto hranicí tzv. **broadcastové domény**. Broadcast používá například ARP („kdo má tuto IP adresu?“) nebo DHCP, když počítač ještě nemá adresu.

## Protokoly TCP/IP – stručný popis

**Protokol** = dohodnutá pravidla komunikace: v jakém formátu a v jakém pořadí si zařízení posílají zprávy.

### Transportní vrstva: TCP a UDP

| | **TCP** | **UDP** |
| --- | --- | --- |
| celým názvem | Transmission Control Protocol | User Datagram Protocol |
| spojení | **spojovaný** – nejdřív naváže spojení | **nespojovaný** – rovnou posílá |
| spolehlivost | **spolehlivý** – příjemce každou část potvrdí, ztracené se pošlou znovu, pořadí se dodrží | **nespolehlivý** – co se ztratí, to se ztratí |
| rychlost | pomalejší (potvrzování) | rychlý, malá režie |
| použití | web, e-mail, přenos souborů – nesmí chybět ani bajt | DNS, videohovory, streamování, online hry, DHCP – zdržení vadí víc než ztráta |

**Navázání spojení TCP (three-way handshake):** klient pošle **SYN** („chci se spojit“), server odpoví **SYN+ACK** („souhlasím a potvrzuji“), klient pošle **ACK** („potvrzuji“). Zkratka **ACK** (acknowledgement) znamená potvrzení přijetí.

![Three-way handshake: klient posílá SYN, server odpovídá SYN-ACK, klient potvrzuje ACK](/images/content/it/pocitacove-site/protokoly-tcp-ip/handshake.webp)

### Síťová vrstva

- **IP** (Internet Protocol) – adresuje a doručuje datagramy přes routery; nespolehlivý a nespojovaný.
- **ICMP** (Internet Control Message Protocol) – chybová a diagnostická hlášení; používá ho **ping** a **tracert**.
- **ARP** (Address Resolution Protocol) – zjistí **MAC adresu** k známé IP adrese v místní síti („kdo má 192.168.1.1? Pošli mi svou MAC“).

### Aplikační vrstva

| Protokol | Celým názvem | K čemu slouží | Port / transport |
| --- | --- | --- | --- |
| **HTTP / HTTPS** | Hypertext Transfer Protocol (Secure) | webové stránky; HTTPS šifrovaně | 80 / 443, TCP |
| **DNS** | Domain Name System | překládá jména (`seznam.cz`) na IP adresy | 53, UDP i TCP |
| **DHCP** | Dynamic Host Configuration Protocol | automaticky přidělí počítači IP adresu, masku, bránu a DNS | 67/68, UDP |
| **FTP** | File Transfer Protocol | přenos souborů | 20/21, TCP |
| **SSH** | Secure Shell | šifrovaná vzdálená správa (příkazová řádka) | 22, TCP |
| **Telnet** | – | nešifrovaná vzdálená správa (zastaralé) | 23, TCP |
| **SMTP** | Simple Mail Transfer Protocol | odesílání pošty | 25, TCP |
| **POP3 / IMAP** | Post Office Protocol / Internet Message Access Protocol | stahování pošty (POP3) / práce s poštou na serveru (IMAP) | 110 / 143, TCP |

Podrobněji: [protokoly TCP/IP](/it/pocitacove-site/03-protokoly-tcp-ip/), [DNS](/it/pocitacove-site/17-dns-system-domenovych-jmen/).

## Druhy datagramu

**Datagram** = paket protokolu IP: **hlavička** s adresami a řídicími údaji + **data** (náklad). Každý datagram putuje sítí samostatně, sám si „hledá cestu“, a nemusí dorazit ve stejném pořadí, v jakém byl odeslán.

Datagramy se rozlišují podle několika hledisek:

| Hledisko | Druhy |
| --- | --- |
| **podle verze IP** | **IPv4** – adresy 32 bitů, hlavička 20–60 B; **IPv6** – adresy 128 bitů, pevná hlavička 40 B |
| **podle adresáta** | **unicast** – jednomu zařízení; **broadcast** – všem v síti (jen IPv4); **multicast** – skupině přihlášených zařízení; **anycast** – nejbližšímu z více zařízení (IPv6) |
| **podle obsahu** (pole Protocol) | nese **TCP** segment (6), **UDP** datagram (17) nebo **ICMP** zprávu (1) |
| **celý / fragment** | když je datagram větší než **MTU** linky (Ethernet 1 500 B), router ho rozdělí na **fragmenty**, cíl je složí zpět |

**Nejdůležitější položky hlavičky IPv4:**

![Hlavička IPv4 po 32bitových řádcích: Version, IHL, ToS, Total Length; Identification, Flags, Fragment Offset; TTL, Protocol, Checksum; zdrojová a cílová adresa; volby](/images/content/it/pocitacove-site/ipv4-datagram/hlavicka.webp)

- **Version** – verze protokolu (4).
- **Total Length** – délka celého datagramu.
- **Identification, Flags, Fragment Offset** – číslo datagramu a údaje pro skládání fragmentů.
- **TTL** (Time to Live) – kolik routerů smí datagram ještě projít; každý router ho sníží o 1, při 0 se datagram zahodí. Brání nekonečnému kroužení v síti.
- **Protocol** – co je uvnitř (TCP, UDP, ICMP).
- **Header Checksum** – kontrolní součet hlavičky.
- **Source / Destination Address** – IP adresa odesílatele a příjemce.

Podrobněji: [IP protokol a IPv4 datagram](/it/pocitacove-site/11-ip-protokol-a-ipv4-datagram/).

## Rozbor paketu

Pakety se zachytávají a rozebírají programem **Wireshark** (analyzátor síťového provozu). Okno má tři části:

1. **nahoře** seznam zachycených paketů v čase (číslo, čas, zdrojová a cílová IP adresa, protokol, délka, informace),
2. **uprostřed** vybraný paket rozložený po vrstvách – každá hlavička zvlášť,
3. **dole** surová data paketu v šestnáctkové soustavě.

Příklad: zachycený `ping` na webový server školy. Nahoře je vidět dotaz **DNS** (počítač si nejdřív zjistí IP adresu serveru) a pak dvojice **ICMP Echo request / Echo reply**:

![Wireshark: dotaz DNS a odpověď, potom ICMP Echo request a reply mezi 192.168.1.180 a 81.95.99.79; uprostřed rozbalená hlavička ICMP, dole bajty paketu šestnáctkově](/images/content/it/pocitacove-site/okruh-2/wireshark-ping.webp)

**Rozbor vybraného paketu** (74 B, ping request). Bajty z dolní části okna rozdělené podle vrstev:

| Vrstva | Bajty (hex) | Pole | Význam |
| --- | --- | --- | --- |
| Ethernet | `d0 17 c2 9e ae 60` | cílová MAC | síťová karta výchozí brány (routeru) |
| Ethernet | `b4 2e 99 c0 20 a6` | zdrojová MAC | síťová karta odesílatele |
| Ethernet | `08 00` | EtherType | uvnitř je IPv4 |
| IPv4 | `45` | Version, IHL | verze 4, hlavička 5 × 4 = 20 B |
| IPv4 | `00 3c` | Total Length | 60 B (20 B hlavička IP + 40 B ICMP) |
| IPv4 | `40` | TTL | 64 |
| IPv4 | `01` | Protocol | ICMP |
| IPv4 | `c0 a8 01 b4` | zdrojová IP | 192.168.1.180 (privátní adresa v LAN) |
| IPv4 | `51 5f 63 4f` | cílová IP | 81.95.99.79 (veřejný server) |
| ICMP | `08 00` | Type, Code | 8 = Echo request |
| ICMP | `00 01 00 27` | Identifier, Sequence | číslo pingu 39 |
| data | `61 62 63 …` | 32 B | text `abcdefgh…` – výplň, kterou posílá Windows |

**Jak převádět:** každý bajt jsou dvě šestnáctkové číslice, `c0` = 12 · 16 + 0 = 192, `a8` = 10 · 16 + 8 = 168, `b4` = 11 · 16 + 4 = 180.

**Co z toho plyne:** rámec = 14 B hlavičky Ethernetu + 20 B IP + 8 B ICMP + 32 B dat = 74 B. Odpověď (reply) přišla s **TTL 56**: pokud ji server odeslal s TTL 64 (výchozí hodnota Linuxu), cestou ho snížilo 8 routerů. Cílová MAC patří routeru, ne serveru – MAC platí jen v místní síti, IP adresa až do cíle.

**Pozn.:** Kontrolní součet IP je u odchozího paketu ve Wiresharku `00 00`, protože ho dopočítává až síťová karta.

## Otázky k opakování

1. Co je standard a jaký je rozdíl mezi de jure a de facto? ||veřejný dokument popisující technologii; de jure vydá normalizační organizace (ISO, IEEE), de facto se prosadí používáním (TCP/IP)||
2. Které organizace vydávají standardy pro sítě? ||ISO, IEEE (802.3, 802.11), IETF (RFC), IANA/ICANN, ITU-T, EIA/TIA||
3. Vyjmenujte vrstvy ISO/OSI od nejnižší a přiřaďte k nim vrstvy TCP/IP. ||fyzická a linková = síťového rozhraní; síťová = síťová; transportní = transportní; relační, prezentační, aplikační = aplikační||
4. Na které vrstvě pracuje hub, switch a router a s jakou adresou? ||hub fyzická (žádná), switch linková (MAC), router síťová (IP)||
5. Co je zapouzdření? ||každá vrstva přidá k datům svou hlavičku; data → segment → paket → rámec → bity||
6. Jaký je rozdíl mezi TCP a UDP a kde se který používá? ||TCP spojovaný a spolehlivý (web, e-mail, FTP); UDP nespojovaný, rychlý, bez záruk (DNS, video, hry)||
7. K čemu slouží ARP, ICMP, DNS a DHCP? ||ARP zjistí MAC k IP; ICMP chybová hlášení a ping; DNS převádí jména na IP; DHCP přiděluje IP adresu, masku, bránu a DNS||
8. Jaké druhy datagramů rozlišujeme? ||podle verze (IPv4, IPv6), adresáta (unicast, broadcast, multicast, anycast), obsahu (TCP, UDP, ICMP), celý × fragment||
9. Co je TTL a proč existuje? ||počet routerů, které datagram ještě smí projít; každý ho sníží o 1, při 0 se zahodí – brání nekonečnému kroužení||
10. Ve Wiresharku má IP hlavička bajty `45 … 40 06 … c0 a8 00 01`. Co z nich zjistíte? ||IPv4 s hlavičkou 20 B, TTL 64, uvnitř TCP, zdrojová adresa 192.168.0.1||
