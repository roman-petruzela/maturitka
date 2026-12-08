---
title: "Okruh 3 – IP adresace IPv4 a IPv6"
order: -0.7
---

Celá odpověď k maturitnímu okruhu 3 na jednom místě, v pořadí bodů zadání: základní pojmy IPv4, statické adresování a DHCP, nedostatek adres a CIDR, vyhrazené a privátní adresy; nakonec IPv6. Navazuje [okruh 2 – síťový model](/it/pocitacove-site/okruh-2-sitovy-model/).

## Základní pojmy

**IP adresa** je logická adresa zařízení v síti. Podle ní se rozhoduje, kam datagram poslat – na rozdíl od MAC adresy, která je pevně „vypálená“ v síťové kartě, ji lze změnit. IPv4 adresa má **32 bitů**, zapisuje se jako čtyři čísla 0–255 (oktety) oddělená tečkou: `192.168.25.1`. Celkem existuje $2^{32}$ = 4 294 967 296 adres.

Každá adresa se skládá ze dvou částí:

- **NetID** (adresa sítě) – říká, v jaké síti zařízení je; mají ho společné všechna zařízení jedné sítě.
- **HostID** (adresa zařízení) – určuje konkrétní zařízení v té síti.

Jako u poštovní adresy: NetID je město a ulice, HostID číslo domu.

### Síťová maska

**Maska** je 32bitové číslo, které říká, **kolik bitů adresy patří síti**. Začíná souvislou řadou jedniček (síť) a pokračuje nulami (zařízení). Zapisuje se desítkově (`255.255.255.0`) nebo **prefixem** = počet jedniček (`/24`). Podle masky počítač pozná, jestli je cíl v jeho síti (pošle přímo), nebo jinde (pošle **výchozí bráně**, tj. routeru).

### Třídy adres

V původním (**třídním**) systému určovala masku už hodnota prvních bitů adresy:

![Třídy IP adres: u třídy A je 1 bajt síť a 3 bajty počítač, u B 2 + 2, u C 3 + 1; D je multicast, E výzkum; vpravo maska](/images/content/it/pocitacove-site/okruh-3/tridy-adres.webp)

| Třída | První bity | 1. oktet | Maska | Zařízení v síti | Použití |
| --- | --- | --- | --- | --- | --- |
| **A** | `0` | 1–126 | /8 (255.0.0.0) | $2^{24}-2$ = 16 777 214 | největší organizace |
| **B** | `10` | 128–191 | /16 (255.255.0.0) | $2^{16}-2$ = 65 534 | velké organizace |
| **C** | `110` | 192–223 | /24 (255.255.255.0) | $2^{8}-2$ = 254 | malé sítě, nejběžnější |
| **D** | `1110` | 224–239 | – | – | **multicast** |
| **E** | `1111` | 240–255 | – | – | výzkum, rezerva |

Síť **127.0.0.0/8** (z třídy A) je vyhrazená pro **loopback**.

### Adresa sítě a broadcast

- **Adresa sítě (NetID)** – v části zařízení jsou **samé nuly** (`192.168.25.0`). Označuje celou síť a nepřiděluje se.
- **Broadcast** – v části zařízení jsou **samé jedničky** (`192.168.25.255`). Je to adresa pro všechna zařízení v síti; také se nepřiděluje.
- Mezi nimi leží adresy **zařízení**; je jich $2^{n}-2$, kde $n$ je počet bitů zařízení (odečítá se adresa sítě a broadcast).

### Výpočet NetID a broadcastu

Postup: adresu i masku zapsat dvojkově, bity pod jedničkami masky opsat, zbytek doplnit **nulami** (= NetID) nebo **jedničkami** (= broadcast). Matematicky: NetID = IP **AND** maska.

**Třídní výpočet** – maska na celé bajty (192.168.25.1 / 255.255.255.0): NetID 192.168.25.0, broadcast 192.168.25.255.

![Výpočet pro 192.168.25.1 a masku 255.255.255.0 po bitech: IP, maska, NetID a broadcast; červeně část sítě, zeleně část zařízení](/images/content/it/pocitacove-site/okruh-3/vypocet-classful.webp)

**Beztřídní výpočet** – maska nekončí na hranici bajtu (192.168.25.1 / 255.255.255.192, tedy /26): v posledním oktetu patří síti jen 2 bity, zařízení 6 bitů.

![Výpočet pro 192.168.25.1 a masku 255.255.255.192 po bitech: NetID 192.168.25.0, broadcast 192.168.25.63](/images/content/it/pocitacove-site/okruh-3/vypocet-classless.webp)

Zkratka: **velikost bloku = 256 − hodnota masky** v „zlomeném“ oktetu. U /26 je blok 64, sítě začínají na .0, .64, .128, .192.

**Příklad ze zkoušky:** pro adresu 1.2.3.4 spočítejte masku, NetID a broadcast, má-li síť pojmout 129 počítačů. Sedm bitů zařízení dává jen $2^{7}-2$ = 126, osm bitů $2^{8}-2$ = 254 → **maska /24** (255.255.255.0), **NetID 1.2.3.0**, **broadcast 1.2.3.255**.

### Druhy vysílání

| Druh | Komu | Příklad | Existuje v |
| --- | --- | --- | --- |
| **unicast** | jednomu zařízení | 192.168.1.1 | IPv4 i IPv6 |
| **broadcast** | všem v síti (router ho nepropustí) | 192.168.1.255 | jen IPv4 |
| **multicast** | skupině přihlášených zařízení | 224.0.0.0 – 239.255.255.255 | IPv4 i IPv6 |
| **anycast** | nejbližšímu z více zařízení se stejnou adresou | kořenové servery DNS | jen IPv6 |

## Statické IP adresování a DHCP

Aby zařízení mohlo komunikovat, potřebuje **IP adresu**, **masku**, **výchozí bránu** (IP routeru v jeho síti) a adresu **DNS serveru** (překládá jména na adresy). Dá se to nastavit dvěma způsoby.

**Statické adresování** – správce zadá všechno **ručně** v každém zařízení.

- Hodí se pro **servery, routery, tiskárny** – adresa se nesmí měnit.
- Nevýhody: pracné, hrozí **konflikt** (dvě zařízení se stejnou adresou) a chaos při přidávání a vyřazování počítačů. Čím větší síť, tím méně vhodné.

**Dynamické adresování – DHCP** (Dynamic Host Configuration Protocol): server všechno přidělí **automaticky**, když se zařízení připojí. Používá **UDP**, server naslouchá na portu **67**, klient na **68**.

**Co musí být nastaveno na DHCP serveru:**

- **rozsah adres** (pool), které smí přidělovat, např. 192.168.1.100 – 192.168.1.200,
- **maska, výchozí brána a DNS server**, které se klientům předají,
- **doba zápůjčky** (lease) – na jak dlouho adresa platí; pak se musí obnovit,
- **vyloučené adresy** (statické zařízení v rozsahu) a případně **rezervace** – vždy stejná adresa pro danou MAC adresu.

**Průběh – čtyři zprávy (DORA):**

![DHCP DORA: klient broadcastem DISCOVER, server OFFER, klient REQUEST, server ACK](/images/content/it/pocitacove-site/protokoly-tcp-ip/dora.webp)

1. **DISCOVER** – klient ještě nemá adresu, proto pošle **broadcast** „je tu nějaký DHCP server?“.
2. **OFFER** – server nabídne adresu, masku, bránu, DNS a dobu zápůjčky.
3. **REQUEST** – klient nabídku přijme (a oznámí to i ostatním serverům).
4. **ACK** – server potvrdí; adresa platí.

Když DHCP server neodpoví, systém si sám přidělí adresu **169.254.x.x** (APIPA) a funguje jen v lokální síti.

**Bezpečnost:** DHCP je ze své podstaty nezabezpečené. Útočník může vyčerpat všechny adresy (**DHCP starvation**, útok DoS) nebo spustit podvržený DHCP server. Brání se **DHCP snoopingem** na switchi.

Podrobněji: [IPv4 adresování](/it/pocitacove-site/12-ipv4-adresovani/), [protokoly – DHCP](/it/pocitacove-site/03-protokoly-tcp-ip/#dhcp-dynamic-host-configuration-protocol).

## Nedostatek IP adres a jeho řešení (CIDR)

**Proč adresy došly:** IPv4 má jen asi 4,3 miliardy adres, ale zařízení jsou miliardy (počítače, mobily, chytrá zařízení). Navíc třídní systém **plýtval** – firma, která potřebovala 300 adres, dostala celou třídu B (65 534) a zbytek ležel ladem. Volné adresy IANA vyčerpala v roce 2011, evropský registr RIPE NCC v roce 2019.

**Řešení:**

1. **CIDR** (Classless Inter-Domain Routing, od 1993) – adresy se přidělují bez ohledu na třídy, v blocích **přesně podle potřeby**.
2. **Privátní adresy + NAT** – celá lokální síť sdílí jednu veřejnou adresu, viz [okruh 4](/it/pocitacove-site/okruh-4-routovani-a-globalni-sit/).
3. **DHCP** – adresy dostávají jen právě připojená zařízení.
4. **IPv6** – trvalé řešení s prakticky nevyčerpatelným počtem adres.

### CIDR

**CIDR** používá masku libovolné délky zapsanou **prefixem** (`/0` až `/32`): `203.0.113.0/27`. Předěl mezi NetID a HostID se tak může posunout na kterékoli místo:

- **doprava** (do části zařízení) = **podsíťování (subnetting)** – rozdělení velké sítě na několik menších. Půjčíme-li $s$ bitů, vznikne $2^{s}$ podsítí;
- **doleva** (do části sítě) = **agregace (supernetting)** – spojení více sousedních sítí do jedné, např. 192.168.0.0/24 až 192.168.3.0/24 → **192.168.0.0/22**. Směrovací tabulky se zmenší.

| Prefix | Maska | Zařízení |
| --- | --- | --- |
| /16 | 255.255.0.0 | 65 534 |
| /24 | 255.255.255.0 | 254 |
| /25 | 255.255.255.128 | 126 |
| /26 | 255.255.255.192 | 62 |
| /27 | 255.255.255.224 | 30 |
| /28 | 255.255.255.240 | 14 |
| /29 | 255.255.255.248 | 6 |
| /30 | 255.255.255.252 | 2 |

**Příklad:** síť 192.168.1.0/24 rozdělíme na 4 podsítě. $2^{2}$ = 4, půjčíme 2 bity → **/26**, blok 64: 192.168.1.0/26, .64/26, .128/26, .192/26, každá s 62 zařízeními.

**VLSM** (Variable Length Subnet Mask) = podsítě **různé velikosti** v jedné síti, aby se neplýtvalo. Přidělují se od největší: LAN se 100 zařízeními dostane /25, se 50 zařízeními /26, linka mezi dvěma routery stačí /30.

![Rozdělení 192.168.10.0/24 pomocí VLSM: LAN A /25 od .0, LAN B /26 od .128, LAN C /27 od .192, dvě linky /30 od .224 a .228, zbytek volný](/images/content/it/pocitacove-site/cidr-vlsm/vlsm.webp)

Podrobněji: [CIDR, podsíťování a VLSM](/it/pocitacove-site/13-cidr-podsitovani-a-vlsm/).

## Vyhrazené a privátní adresy

**Vyhrazené adresy** mají zvláštní význam a nepřidělují se běžným zařízením:

| Rozsah | Význam |
| --- | --- |
| adresa sítě (část zařízení samé nuly) | označuje celou síť |
| broadcast (část zařízení samé jedničky) | všem v síti |
| `127.0.0.0/8`, hlavně `127.0.0.1` | **loopback** (localhost) – test TCP/IP na vlastním počítači |
| `169.254.0.0/16` | **APIPA** – adresa, kterou si počítač přidělí sám, když nepřijde z DHCP |
| `224.0.0.0 – 239.255.255.255` | **multicast** (třída D) |
| `240.0.0.0 – 255.255.255.254` | rezerva, výzkum (třída E) |
| `0.0.0.0` | „neznámá adresa“; `0.0.0.0/0` je výchozí trasa |
| `255.255.255.255` | omezený broadcast – všem v lokální síti |

**Privátní adresy** (RFC 1918) se používají jen **uvnitř lokálních sítí**. V Internetu se nesměrují, a proto se mohou v různých sítích **opakovat**. Zařízení s privátní adresou se do Internetu dostane přes router, který adresu přeloží na veřejnou ([NAT](/it/pocitacove-site/14-nat-preklad-adres/)).

| Třída | Rozsah | Zápis s prefixem |
| --- | --- | --- |
| A | 10.0.0.0 – 10.255.255.255 | `10.0.0.0/8` |
| B | 172.16.0.0 – 172.31.255.255 | `172.16.0.0/12` |
| C | 192.168.0.0 – 192.168.255.255 | `192.168.0.0/16` |

**Veřejné adresy** musí být v celém Internetu **unikátní**. Přiděluje je IANA regionálním registrům (v Evropě RIPE NCC), ty poskytovatelům a poskytovatelé zákazníkům.

## IPv6

**IPv6** je nástupce IPv4. Hlavním důvodem je **vyčerpání adres**, dalšími jednodušší hlavička, **autokonfigurace**, povinná podpora zabezpečení (**IPsec**), lepší podpora mobility a kvality služeb (QoS). IPv4 a IPv6 nejsou vzájemně kompatibilní, dlouho poběží vedle sebe (**dual stack**, tunelování, překlad).

**Adresa** má **128 bitů**, tedy $2^{128}$ ≈ $3{,}4 \cdot 10^{38}$ adres. Zapisuje se **šestnáctkově** ve **8 skupinách po 4 číslicích** oddělených dvojtečkou: `2001:0db8:0000:0000:0000:ff00:0042:8329`.

**Zkracovací pravidla:**

1. v každé skupině se mohou vynechat **úvodní nuly** (`0db8` → `db8`),
2. **jednu** souvislou řadu nulových skupin lze nahradit `::` (jen jednou za adresu!).

Příklad: `1088:00F9:0000:0000:0000:AB0C:7C11:0800` → **`1088:F9::AB0C:7C11:800`**.

![Struktura globální IPv6 adresy: 48 bitů globální prefix, 16 bitů podsíť, 64 bitů identifikátor rozhraní](/images/content/it/pocitacove-site/ipv6-adresovani/struktura.webp)

- Síť a zařízení se rozlišují **prefixem** (`/64`), stejně jako u CIDR. Lokální síť má vždy **/64**: prvních 64 bitů je síť, zbylých 64 zařízení.
- **Typy adres:** **unicast** (jedno rozhraní), **multicast** (skupina) a **anycast** (nejbližší z více). **Broadcast neexistuje**, nahrazuje ho multicast.
- **Důležité adresy:** `::1` loopback, `fe80::/10` **link-local** (platí jen v jedné síti, každé rozhraní ji dostane automaticky), `2000::/3` veřejné (globální) adresy, `fc00::/7` privátní (ULA), `ff00::/8` multicast, `::` nedefinovaná adresa.
- **Hlavička** má pevně **40 B**, nemá kontrolní součet ani pole pro fragmentaci. Místo TTL má **Hop Limit**.
- **Konfigurace:** zařízení si adresu dokáže vytvořit samo (**SLAAC**): router oznámí prefix, zařízení doplní zbytek.

| | IPv4 | IPv6 |
| --- | --- | --- |
| adresa | 32 bitů, desítkově | 128 bitů, šestnáctkově |
| počet adres | $2^{32}$ ≈ 4,3 mld. | $2^{128}$ |
| hlavička | 20–60 B | pevně 40 B |
| broadcast | ano | ne (multicast) |
| konfigurace | ručně nebo DHCP | SLAAC nebo DHCPv6 |

Podrobněji: [IPv6 adresování](/it/pocitacove-site/15-ipv6-adresovani/).

## Otázky k opakování

1. Z jakých dvou částí se skládá IP adresa a co je maska? ||NetID (síť) a HostID (zařízení); maska říká, kolik bitů patří síti – jedničky síť, nuly zařízení||
2. Jaké jsou třídy IPv4 adres a jejich vlastnosti? ||A 1–126 (/8), B 128–191 (/16), C 192–223 (/24), D 224–239 multicast, E 240–255 rezerva||
3. Co je adresa sítě a co broadcast? ||adresa sítě má v části zařízení samé nuly, broadcast samé jedničky; žádnou z nich nelze přidělit zařízení||
4. Určete NetID a broadcast pro 192.168.10.77/26. ||blok 64: NetID 192.168.10.64, broadcast 192.168.10.127||
5. Čím se liší statické a dynamické přidělování adres? ||statické ručně (servery, routery), dynamické automaticky přes DHCP||
6. K čemu slouží DHCP, co se nastavuje a co znamená zkratka? ||Dynamic Host Configuration Protocol; přiděluje IP, masku, bránu a DNS; na serveru rozsah adres, doba zápůjčky, vyloučené adresy||
7. Popište průběh DHCP. ||DISCOVER (broadcast), OFFER, REQUEST, ACK||
8. Proč IPv4 adresy došly a jak se řeší nedostatek? ||plýtvání třídami a růst počtu zařízení; CIDR, privátní adresy s NAT, DHCP, IPv6||
9. Co je CIDR? Uveďte příklad adresy. ||beztřídní adresování s maskou libovolné délky zapsanou prefixem, např. 203.0.113.0/27||
10. Uveďte rozsahy privátních adres. ||10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16||
11. K čemu je 127.0.0.1 a co znamená adresa 169.254.x.x? ||loopback pro test vlastního TCP/IP; počítač nezískal adresu z DHCP a přidělil si ji sám (APIPA)||
12. Co znamená unicast, broadcast a anycast a ve které verzi IP existují? ||jednomu / všem / nejbližšímu z více; unicast v obou verzích, broadcast jen v IPv4, anycast v IPv6||
13. Uveďte příklad IPv6 adresy a zkraťte ji. ||`2001:0db8:0000:0000:0000:0000:0000:0001` → `2001:db8::1`||
14. Spočítejte masku, NetID a broadcast pro 1.2.3.4, má-li síť pojmout 129 počítačů. ||potřeba 8 bitů pro zařízení: /24, 255.255.255.0, NetID 1.2.3.0, broadcast 1.2.3.255||
