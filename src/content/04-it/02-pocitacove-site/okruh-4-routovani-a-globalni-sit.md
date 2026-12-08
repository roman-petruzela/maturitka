---
title: "Okruh 4 – Routování mezi sítěmi, provoz globální sítě"
order: -0.6
---

Celá odpověď k maturitnímu okruhu 4 na jednom místě, v pořadí bodů zadání: propojení více sítí, routovací tabulka, druhy překladu adres, systém domén a DNS, Internet věcí. Navazuje [okruh 3 – IP adresace](/it/pocitacove-site/okruh-3-ip-adresace/).

## Propojení více sítí

Jedna síť (LAN) se dá rozšířit nebo spojit s jinou na několika úrovních. Čím vyšší vrstva ISO/OSI, tím „chytřejší“ je spojovací zařízení:

| Zařízení | Vrstva | Co dělá |
| --- | --- | --- |
| **opakovač (repeater)**, **hub** | 1. fyzická | zesílí a zopakuje signál na všech portech; propojuje úseky **jedné** sítě, nerozlišuje adresy |
| **bridge**, **switch** | 2. linková | spojuje sítě stejného typu (např. dvě Ethernet LAN); podle **MAC adres** předává rámce jen tam, kam patří; pro vyšší vrstvy je neviditelný, výsledek se tváří jako jedna síť |
| **router (směrovač)** | 3. síťová | spojuje **různé sítě** s vlastním adresním schématem; podle **IP adresy** a **směrovací tabulky** přeposílá datagramy; broadcast dál nepustí |
| **brána (gateway)** | 4.–7. | převádí mezi sítěmi s odlišnými protokoly nebo službami; ve zkratce i označení pro výchozí router sítě |

**Router** je aktivní prvek se dvěma a více rozhraními, každé je v jiné síti a má v ní IP adresu. Ve srovnání s bridgem má menší zátěž sítě (broadcast se nešíří) a menší tabulky. Malé domácí routery spojují LAN s Internetem a mívají i funkci switche, Wi-Fi a NAT. Směrovat může i počítač nebo firewall, pokud má směrovací tabulku.

**Vnitřní struktura Internetu** má tři úrovně: **páteřní sítě** (propojují málo míst, velmi rychlé; navzájem se propojují v uzlech **NAP/IX** a mezi poskytovateli je tzv. **peering**), sítě **„střední míle“** a **přístupové sítě** (tzv. poslední míle – DSL, optika, kabelová televize, Wi-Fi, mobilní sítě), které končí u zákazníka. Podrobněji [WAN technologie](/it/pocitacove-site/18-wan-technologie/).

![Struktura Internetu: páteřní sítě propojené v uzlech NAP, pod nimi sítě poskytovatelů (ISP), mezi nimi peering a dole přípojky poslední míle k zákazníkům](/images/content/it/pocitacove-site/okruh-1/struktura-wan.webp)

## Routovací tabulka

**Směrování (routing)** je určení nejvhodnější cesty, kudy má datagram putovat od odesílatele k příjemci. Provádí ho router **krok za krokem**: přečte cílovou IP adresu, ve **směrovací tabulce** najde, kterým rozhraním a ke kterému sousednímu routeru (**next hop**) ji poslat, a předá ji dál.

- **Přímé směrování** – příjemce je ve **stejné síti** jako odesílatel, datagram se doručí přímo.
- **Nepřímé směrování** – příjemce je v **jiné síti**, datagram jde přes router (výchozí bránu).

**Záznam ve směrovací tabulce** obsahuje:

| Údaj | Význam | Příklad |
| --- | --- | --- |
| **cíl** | adresa cílové (pod)sítě | `10.0.0.0` |
| **maska** | spolu s cílem určuje rozsah adres, pro které záznam platí | `255.255.255.0` |
| **brána (next hop)** | IP adresa dalšího routeru; u přímo připojené sítě prázdná | `192.168.1.2` |
| **rozhraní** | kterým portem se datagram odešle | `Gi0/1` |
| **metrika, AD** | „cena“ cesty a důvěryhodnost zdroje trasy | 1, 110 |

Tabulku mají všechna zařízení (u Windows `route print`, u Linuxu `ip route`). Záznamy se řadí od **nejkonkrétnějších** (nejdelší maska) po nejobecnější. Vyhovuje-li cíli více záznamů, vybere se ten s **nejdelším prefixem**. Nevyhovuje-li žádný, použije se **výchozí trasa** `0.0.0.0/0` (typicky směr k poskytovateli), bez ní se datagram zahodí.

![Router R1 se třemi trasami: výchozí 0.0.0.0/0 k poskytovateli, 172.16.0.0/16 k R2 a 172.16.5.0/24 k R3; adresa 172.16.5.9 jde k R3, 172.16.9.1 k R2, 8.8.8.8 k poskytovateli](/images/content/it/pocitacove-site/smerovani/longest-match.webp)

### Jak se tabulka naplní

- **Statické směrování** – trasy zapíše **ručně** správce: `ip route 192.168.2.0 255.255.255.0 10.0.0.2`. Bez zátěže a bezpečné, ale pracné a při výpadku se samo nepřizpůsobí. Vhodné pro malé sítě a pro výchozí trasu.
- **Dynamické směrování** – routery si trasy **vyměňují samy** pomocí směrovacího protokolu, počítají nejlepší cestu a při výpadku najdou jinou. Šetří práci, ale zatěžuje router i linky.

**Metrika** porovnává cesty uvnitř jednoho protokolu (počet skoků, šířka pásma, zpoždění). **Administrativní vzdálenost (AD)** rozhoduje mezi různými zdroji téže trasy – vyhrává nižší: přímo připojená 0, statická 1, OSPF 110, RIP 120.

### Směrovací protokoly

**Autonomní systém (AS)** = sítě pod jednou správou (poskytovatel, velká firma). Protokoly **uvnitř** AS se jmenují **IGP** (RIP, OSPF, EIGRP), **mezi** AS **EGP** (dnes jen **BGP**).

| Protokol | Typ | Jak funguje | Metrika |
| --- | --- | --- | --- |
| **RIP** | vektor vzdálenosti | každých **30 s** pošle sousedům **celou tabulku** (UDP 520); nejstarší, jednoduchý, pomalá konvergence | **počet skoků, max. 15** (16 = nedostupné) |
| **OSPF** | stav linek | router zná **celou topologii**, výměnu zajišťují pakety **Hello** a **LSA**, z databáze spočítá cesty **Dijkstrovým algoritmem (SPF)**; rychlá konvergence | **cena** podle šířky pásma |
| **EIGRP** | pokročilý vektor vzdálenosti | protokol Cisco, aktualizace jen při změně | pásmo + zpoždění |
| **BGP** | cestový vektor | mezi poskytovateli (AS), řídí se **politikou**, TCP 179 | cesta přes AS |

**Konvergence** = stav, kdy mají všechny routery správné a úplné informace o síti; čím rychlejší, tím lépe. Slabinou RIP jsou **směrovací smyčky**; brání se jim pravidla **split horizon** (informace se nevrací rozhraním, ze kterého přišla), **poison reverse** a **triggered updates** (okamžitá aktualizace při změně).

**OSPF** se ve velkých sítích dělí na **oblasti (area)** kolem páteřní **oblasti 0**; mezi oblastmi se šíří jen souhrnné informace, takže změna v jedné oblasti nevyvolá přepočet v ostatních. **ABR** je router na hranici oblastí, **ASBR** na hranici s jiným protokolem nebo AS.

![OSPF oblasti: páteřní Area 0, oblasti 1, 2 a 20 propojené routery ABR, router ASBR na hranici se sítí s protokolem RIP](/images/content/it/pocitacove-site/okruh-4/ospf-oblasti.webp)

Podrobněji: [směrování a routovací tabulka](/it/pocitacove-site/16-smerovani-a-routovaci-tabulka/).

## Druhy překladu adres (NAT)

**NAT** (Network Address Translation) je překlad adres, který provádí router na hranici sítě. Používá se ze dvou důvodů: **omezit počet potřebných veřejných adres** (privátní adresy se v Internetu nesměrují) a **skrýt vnitřní síť**. Router si vede **překladovou tabulku**.

Adresy při překladu se rozlišují:

| Pojem | Význam |
| --- | --- |
| **inside local** | privátní adresa zařízení ve vnitřní síti |
| **inside global** | veřejná adresa, pod kterou je vnitřní zařízení vidět v Internetu |
| **outside global** | veřejná adresa vzdáleného serveru |
| **outside local** | adresa vzdáleného zařízení, jak ji vidí vnitřní síť |

**Podle toho, co se překládá:**

- **SNAT (Source NAT)** – mění **zdrojovou** adresu (a port) odchozích paketů: privátní → veřejná.
- **DNAT (Destination NAT)** – mění **cílovou** adresu (a port) příchozích paketů: veřejná → privátní; využívá se pro přesměrování portů (port forwarding), aby byl server uvnitř dostupný z Internetu.
- **Maškaráda (masquerade)** – zvláštní případ SNAT: všechna zařízení vnitřní sítě vystupují pod **jednou veřejnou adresou** vnějšího rozhraní routeru, i když se mění (dynamická adresa od poskytovatele). Odpovědi router přepíše zpět na původní zařízení.

**Podle způsobu párování adres:**

- **Statický NAT** – 1 privátní adresa = 1 veřejná, pevně.
- **Dynamický NAT** – adresy se půjčují z **poolu** veřejných adres.
- **PAT (NAT overload)** – mnoho privátních adres → **jedna veřejná**, spojení se rozliší **čísly portů**. Takto funguje domácí router.

![PAT: dva počítače s privátními adresami posílají ze stejného portu 51000, router je přeloží na jednu veřejnou adresu s různými porty 40001 a 40002](/images/content/it/pocitacove-site/nat/pat.webp)

**Výhody:** šetří veřejné adresy, skrývá vnitřní síť. **Nevýhody:** narušuje přímou komunikaci (servery, hry, VoIP zvenku nedostupné bez přesměrování portů), zatěžuje router. V IPv6 se NAT nepoužívá, adres je dost. Podrobněji [NAT](/it/pocitacove-site/14-nat-preklad-adres/).

## Systém domén, DNS

Počítače se mezi sebou dorozumívají IP adresami, ale lidé si pamatují **jména** (`seznam.cz`). Převod zajišťuje **DNS** (Domain Name System) – celosvětová **distribuovaná databáze**, která převádí **jména na IP adresy** (přímý překlad) i naopak (reverzní překlad). Běží na portu **53** (dotazy přes UDP, přenosy zón přes TCP).

**Doména** je jednoznačné jméno počítače nebo sítě v Internetu. Jmenný prostor je **strom** a jméno se čte **zprava doleva**:

| Část jména `www.seznam.cz.` | Úroveň |
| --- | --- |
| `.` (tečka na konci) | **kořen**; 13 logických kořenových serverů (A–M) |
| `cz` | doména **1. úrovně** (TLD – národní `.cz`, generická `.com`, `.org`) |
| `seznam` | doména **2. úrovně** – registruje se u registrátora |
| `www` | doména **3. úrovně** (nejčastěji jméno služby nebo počítače) |

Strom má výhodu, že každou část spravuje jiný server – **správa je distribuovaná**, výpadek jednoho uzlu nevyřadí celý systém. Kořen a TLD spravuje **ICANN/IANA**, doménu `.cz` sdružení **CZ.NIC**.

**Servery:** **autoritativní** (mají platná data o doméně; primární a sekundární záloha) a **rekurzivní (rezolvující)** u poskytovatele nebo veřejné (1.1.1.1, 8.8.8.8), které mají **cache**.

**Jak překlad probíhá:**

![Překlad jména DNS: klient pošle rekurzivní dotaz rezolveru, ten se iterativně ptá kořenového serveru, serveru .cz a autoritativního serveru a výsledek vrátí klientovi](/images/content/it/pocitacove-site/dns/preklad.webp)

1. Počítač se podívá do své cache a souboru `hosts`, pak pošle **rekurzivní dotaz** („zjisti mi to celé“) rezolveru.
2. Rezolver se **iterativně** ptá: kořenový server odkáže na servery `.cz`, ty na autoritativní server domény, ten vrátí adresu.
3. Rezolver odpoví klientovi a uloží výsledek do cache na dobu **TTL**.

**Typy záznamů:**

| Typ | Význam | Příklad |
| --- | --- | --- |
| **A** | IPv4 adresa | `www.example.cz. A 192.0.2.10` |
| **AAAA** | IPv6 adresa | `www.example.cz. AAAA 2001:db8::10` |
| **CNAME** | alias (přezdívka) jiného jména | `web.example.cz. CNAME www.example.cz.` |
| **MX** | poštovní server domény | `example.cz. MX 10 mail.example.cz.` |
| **NS** | autoritativní jmenný server | `example.cz. NS ns1.example.cz.` |
| **PTR** | reverzní překlad IP → jméno | `10.2.0.192.in-addr.arpa. PTR www.example.cz.` |

Nástroje: `nslookup`, `dig`, `ipconfig /flushdns`. DNS lze zneužít (**spoofing**, **tunneling**); proti podvržení chrání **DNSSEC**. Podrobněji [DNS](/it/pocitacove-site/17-dns-system-domenovych-jmen/).

## Internet věcí

**Internet věcí (IoT, Internet of Things)** je síť fyzických zařízení – spotřebičů, vozidel, senzorů a strojů – vybavených elektronikou, softwarem, senzory a síťovým připojením, které jim umožňuje **vyměňovat si data** a být **vzdáleně ovládána** přes existující síťovou infrastrukturu. Každé zařízení je jednoznačně identifikovatelné.

- **Příklady:** chytrá domácnost (termostat, žárovky, kamery, zámky), chytrá města a energetické sítě, auta, nositelná elektronika, průmysl (senzory na strojích), zemědělství.
- **Princip:** zařízení sbírá data senzory, posílá je přes Wi-Fi, Bluetooth, Zigbee, mobilní síť nebo LPWAN (LoRaWAN, NB-IoT) do **cloudu**, kde se zpracují; uživatel je vidí a ovládá v aplikaci.
- **Souvislost s IP adresací:** miliardy zařízení potřebují adresy, proto je pro IoT zásadní [IPv6](/it/pocitacove-site/15-ipv6-adresovani/).
- **Rizika:** slabé zabezpečení (výchozí hesla, chybějící aktualizace) → zneužití zařízení v **botnetech** (DDoS útoky), sběr citlivých dat o uživatelích.

Podrobněji: [Internet a Internet věcí](/it/pocitacove-site/04-internet/#internet-věcí-iot).

## Otázky k opakování

1. Jak lze propojit více sítí a na které vrstvě pracuje opakovač, switch a router? ||opakovač/hub na fyzické, bridge/switch na linkové (MAC), router na síťové (IP), brána na vyšších vrstvách||
2. Který aktivní prvek propojuje sítě a jaké má vlastnosti? ||router; 3. vrstva, rozhraní v různých sítích, směruje podle IP a směrovací tabulky, nepropouští broadcast||
3. Jaké údaje obsahuje routovací tabulka? ||cílová síť, maska, brána (next hop), rozhraní, metrika a AD||
4. Co je výchozí trasa a podle čeho se vybírá záznam? ||0.0.0.0/0, pro neznámé cíle; vybírá se nejdelší vyhovující prefix||
5. Čím se liší statické a dynamické směrování? ||statické ručně, dynamické vyměňují routery samy pomocí protokolu (RIP, OSPF)||
6. Porovnejte RIP a OSPF. ||RIP vektor vzdálenosti, metrika skoky max. 15, každých 30 s celá tabulka; OSPF stav linek, zná topologii, SPF, oblasti, rychlejší||
7. Co znamenají zkratky NAT a PAT, jaké jsou varianty? Uveďte příklad. ||překlad adres a překlad s porty; SNAT, DNAT, maškaráda, statický, dynamický; domácí router překládá mnoho privátních adres na jednu veřejnou||
8. Jaký je rozdíl mezi SNAT a DNAT? ||SNAT mění zdrojovou adresu odchozích paketů, DNAT cílovou adresu příchozích (přesměrování portů)||
9. Co znamená DNS, jak funguje a jaké jsou typy záznamů? Uveďte příklad. ||Domain Name System, převádí jména na IP adresy přes hierarchii kořen – TLD – autoritativní server; A, AAAA, CNAME, MX, NS, PTR; např. `www.example.cz. A 192.0.2.10`||
10. Rozeberte jméno `mail.firma.cz`. ||kořen → TLD `cz` → doména 2. úrovně `firma` → 3. úroveň `mail` (služba)||
11. Jak chápete pojem Internet věcí? ||běžná zařízení se senzory a síťovým připojením, která si vyměňují data a lze je ovládat na dálku; rizika: slabé zabezpečení, botnety||
