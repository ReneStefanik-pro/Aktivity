/* =====================================================================
   AKTIVITY — KARTIČKY (SK + EN)
   =====================================================================
   Súbor musí ležať v tom istom priečinku ako aktivity_hra.html a volať
   sa presne: aktivity_karticky.js

   AKO TO FUNGUJE
   • Kartičky sú rozdelené podľa jazyka: sk = slovenské, en = anglické.
     Hra použije tie, ktoré zodpovedajú zvolenému jazyku.
   • Každá kartička je jedno slovo alebo slovné spojenie v úvodzovkách.
   • Číslo skupiny = počet bodov: 3 = ľahké ... 7 = najťažšie.
   • Hra vyberie kartičku náhodne, v jednej hre sa žiadna neopakuje.

   AKO PRIDAŤ KARTIČKU
   Napíš ju na koniec zoznamu v správnom jazyku a správnej skupine
   (pred znak ]). Za predchádzajúcu kartičku patrí čiarka, za poslednú nie:
        "posledná stará kartička", "moja nová kartička"

   PRAVIDLÁ
   • Každá kartička je v úvodzovkách "" a medzi kartičkami je čiarka.
   • V každom jazyku nemaž skupiny 3 až 7 a nepridávaj ďalšie.
   • Duplicity nevadia: hra ich pri štarte odstráni (ostane tá
     v najťažšej skupine). Slovenské kartičky sú už od duplicít vyčistené.
   • Ak sa hra po úprave nespustí, chyba je v čiarke alebo úvodzovke.
   ===================================================================== */

const KARTICKY = {

/* ===================== SLOVENSKÉ KARTIČKY ===================== */
sk: {

 /* 3 BODY — ĽAHKÉ: bežné predmety a každodenné činnosti. Každý ich pozná a dajú sa hneď ukázať.
    Počet kartičiek: 154 */
 3: [
  "bublifuk", "kolotoč", "zmrzlinár", "budík", "snehuliak", "akvárium", "zubná kefka",
  "lietajúci drak", "žonglér", "výťah", "hasičské auto", "narodeninová torta", "stanovanie",
  "strašiak v poli", "zaváraninový pohár", "plážový volejbal", "kuchárska zástera",
  "školská tabuľa", "pretekárska dráha", "ranná rozcvička", "umývať okná", "skákať cez švihadlo",
  "piecť koláč", "kŕmiť kačice", "strieľať na bránku", "stavať snehuliaka", "fúkať sviečky",
  "jazdiť na kolobežke", "triediť odpad", "hrať na bubon", "papuče", "kuchynská utierka",
  "zubná pasta", "školská taška", "vreckovka", "kvetináč", "šarkan", "hojdacia sieť",
  "bicyklová prilba", "termoska", "šijací stroj", "kosačka", "poštová schránka",
  "kuchynská váha", "svietnik", "záhradná hadica", "detská postieľka", "plážový uterák",
  "rukavice", "budík na nočnom stolíku", "krájať chlieb", "lúpať zemiaky", "umývať riad",
  "vešať bielizeň", "zametať podlahu", "vysávať koberec", "polievať kvety", "kosiť trávu",
  "sadiť strom", "maľovať plot", "hrať šach", "skákať na trampolíne", "sánkovať sa",
  "korčuľovať sa", "jazdiť na koni", "hrať stolný tenis", "púšťať šarkana",
  "stavať hrad z piesku", "fúkať bubliny", "hádzať žabky do vody", "krájať zeleninu",
  "miešať cesto", "šľahať smotanu", "otvárať konzervu", "zatvárať žalúzie", "zalievať čaj",
  "pražiť vajíčka", "krmiť domáce zviera", "čistiť si topánky", "zaväzovať šnúrky",
  "hľadať okuliare", "zabaliť darček", "rozbaľovať balík", "fotiť rodinu",
  "telefonovať kamarátovi", "posielať pohľadnicu", "čítať noviny", "počúvať rádio",
  "pozerať rozprávku", "hrať spoločenskú hru", "nosiť nákupné tašky", "čakať na autobus",
  "nastupovať do vlaku", "umývať auto", "tankovať benzín", "parkovať auto", "prezerať mapu",
  "baliť kufor", "hľadať cestu", "prechádzať cez priechod", "venčiť psa", "česať mačku",
  "kúpať psa", "kŕmiť sliepky", "zbierať jablká", "trhať čerešne", "hrabať lístie",
  "odhŕňať sneh", "stavať snehovú pevnosť", "robiť snehových anjelov", "smažiť palacinky",
  "piecť pizzu", "krájať tortu", "lízať zmrzlinu", "piť cez slamku", "otvárať šampanské",
  "sfukovať sviečky", "umývať si vlasy", "sušiť si vlasy", "holiť si bradu", "lakovať si nechty",
  "obúvať si topánky", "skúšať si oblečenie", "žehliť košeľu", "skladať ponožky",
  "ustlať posteľ", "schovať sa pod deku", "zaspávať pri televízii", "zobudiť sa na budík",
  "zívať od únavy", "kýchať do vreckovky", "kašľať do lakťa", "smiať sa na vtipe",
  "plakať od dojatia", "mrkať jedným okom", "krútiť hlavou", "podávať si ruky",
  "objímať kamaráta", "mávať na rozlúčku", "tlieskať po predstavení", "tancovať na diskotéke",
  "hrať na gitaru", "fúkať do trúbky", "bubnovať na stole", "spievať v sprche",
  "dirigovať orchester", "maľovať obraz", "kresliť portrét", "strúhať ceruzku", "lepiť papier",
  "strihať papier nožnicami", "skladať papierové lietadlo", "písať domácu úlohu",
  "zdvíhať činku"
 ],

 /* 4 BODY — MIERNE ĽAHKÉ: situácie, miesta a známe pojmy (cesta, škola, práca, príroda, oslavy).
    Počet kartičiek: 159 */
 4: [
  "pokazený automat", "poštový holub", "nočná mora", "blší trh", "stratený kufor",
  "knižničný preukaz", "záchranné koleso", "tajná skrýša", "pohyblivé schody", "ranná hmla",
  "búrka na mori", "falošný poplach", "rodinná fotografia", "mestský strážnik",
  "zabudnuté heslo", "kempingový varič", "prvý sneh", "sklenený strop", "susedova kosačka",
  "zmeškaný autobus", "pokazený výťah", "preplnená čakáreň", "stratený kľúč",
  "nečakaná návšteva", "rozbitá váza", "nočný kuriér", "výpredaj v obchode",
  "zabudnutý narodeninový darček", "hľadanie pokladu", "starý gramofón", "zamknuté dvere",
  "prázdna nádrž", "núdzový východ", "opustená chata", "zabudnutý dáždnik", "dopravná zápcha",
  "pokazený semafor", "železničné priecestie", "letisková kontrola", "stratená batožina",
  "palubný lístok", "cestovný pas", "turistická mapa", "horská lanovka", "záchranná služba",
  "požiarny poplach", "policajná hliadka", "súdna sieň", "volebná urna", "školský výlet",
  "triedna fotografia", "rodičovské združenie", "školský zvonček", "záverečná skúška",
  "vysvedčenie", "stratená učebnica", "ťahák na skúške", "školská jedáleň",
  "riaditeľská kancelária", "školský maskot", "domáci miláčik", "zvieracia ambulancia",
  "psí salón", "akváriová rybička", "vtáčie hniezdo", "včelí úľ", "pavúčia sieť", "mravenisko",
  "ježko v záhrade", "líška v kuríne", "kŕmidlo pre vtáky", "zvieracia stopa", "lesná čistinka",
  "horský potok", "zamrznuté jazero", "vodopád v lese", "blížiaca sa búrka", "dúha po daždi",
  "polárna žiara", "zatmenie slnka", "padajúca hviezda", "sopka pred výbuchom", "zemetrasenie",
  "lavína v horách", "lesný požiar", "povodeň v dedine", "sucho na poli", "zber úrody",
  "vinobranie", "farmársky trh", "dojenie kravy", "kosenie lúky", "oranie poľa", "traktorista",
  "kováčska dielňa", "sklárska pec", "hrnčiarsky kruh", "šperkárska dielňa", "hodinár",
  "kominár", "čalúnnik", "zlatník", "kadernícky salón", "reštauračný kuchár",
  "cukrárska vitrína", "čašník s táckou", "hotelová recepcia", "izbová služba",
  "upratovacia služba", "nočný vrátnik", "pouličný muzikant", "cestujúci kúzelník",
  "bábkové divadlo", "pouličný festival", "karnevalový sprievod", "ohňostroj na námestí",
  "pouličný predavač", "živá socha", "cirkusový stan", "klaun na chodúľoch",
  "akrobatické vystúpenie", "žonglovanie s kužeľmi", "tanečná súťaž", "karaoke večer",
  "súťaž krásy", "svadobná hostina", "rozlúčka so slobodou", "výročie svadby", "rodinná oslava",
  "prekvapivá párty", "vianočné trhy", "veľkonočná oblievačka", "mikulášska nádielka",
  "silvestrovský prípitok", "novoročné predsavzatie", "darčeková poukážka", "tajný obdivovateľ",
  "prvý deň v práci", "pracovný pohovor", "porada vedenia", "nečakaná výpoveď",
  "pracovná prestávka", "meškajúci kolega", "šéfova kancelária", "služobná cesta",
  "pracovná uniforma", "výplatná páska", "pokazená tlačiareň", "vybitý mobil", "slabý signál",
  "zabudnutá nabíjačka", "nesprávne telefónne číslo", "plná pamäť telefónu", "počítačový vírus",
  "stratené internetové pripojenie", "videohovor s rodinou", "nevyžiadaná pošta",
  "internetový obchod", "online rezervácia"
 ],

 /* 5 BODY — STREDNÉ: obrazné pomenovania, záhady, príbehy, príroda a technika; chce to fantáziu.
    Počet kartičiek: 170 */
 5: [
  "čierna skrinka", "kolotoč výhovoriek", "časová kapsula", "labutie jazero", "reťazová reakcia",
  "zlatá stredná cesta", "mŕtvy bod", "papierový tiger", "slepá ulička", "improvizované divadlo",
  "zberateľská vášeň", "zrkadlový labyrint", "tichá domácnosť", "prevratný vynález",
  "posledná kvapka", "múzeum voskových figurín", "nečakané dedičstvo", "šepkanda",
  "polnočný expres", "tanečný maratón", "kríza stredného veku", "rodinné tajomstvo",
  "stratený čas", "horúca novinka", "zlatá horúčka", "domino efekt", "bludný kruh",
  "ranný vtáčik", "zakázané ovocie", "detektor lži", "úniková miestnosť", "neviditeľný atrament",
  "časová slučka", "tajný agent", "falošná identita", "podvodný telefonát", "svedok nehody",
  "policajný portrét", "miesto činu", "forenzný technik", "odtlačky prstov", "tajný vchod",
  "šifrovaná správa", "zašifrovaný dokument", "skrytá kamera", "bezpečnostný systém",
  "bankový trezor", "krádež identity", "únik informácií", "podozrivý balík", "výsluch svedka",
  "súdny proces", "falošné alibi", "stratený rukopis", "zakázaná kniha", "archeologický nález",
  "staroveká civilizácia", "podzemné mesto", "zabudnutý chrám", "múzejný exponát",
  "historická rekonštrukcia", "stredoveký rytier", "kráľovská koruna", "trónna sála",
  "rytiersky turnaj", "hradná hladomorňa", "tajná chodba", "strašidelný zámok",
  "prekliaty predmet", "krištáľová guľa", "čarovný prsteň", "lietajúci koberec", "zaklínadlo",
  "elixír nesmrteľnosti", "magický portál", "neviditeľný plášť", "premena na zviera",
  "drak strážiaci poklad", "morská panna", "obrovská chobotnica", "stratená expedícia",
  "opustený ostrov", "pirátska loď", "zakopaný poklad", "maják počas búrky", "stroskotanie lode",
  "ponorka na dne mora", "potápačský výstroj", "korálový útes", "hlbokomorský prieskum",
  "vesmírna stanica", "mesačná krajina", "pristátie na Marse", "astronaut v beztiaži",
  "zatmenie mesiaca", "meteorický roj", "čierna diera", "mimozemská civilizácia",
  "neznámy signál z vesmíru", "robotický vysávač", "umelá inteligencia", "samojazdiace auto",
  "virtuálna realita", "holografická projekcia", "3D tlačiareň", "digitálna stopa",
  "rozpoznávanie tváre", "hlasový asistent", "elektronický podpis", "solárna elektráreň",
  "veterná turbína", "jadrová elektráreň", "geotermálny prameň", "recyklačná linka",
  "čistička odpadových vôd", "ekologická katastrofa", "ohrozený živočíšny druh",
  "prírodná rezervácia", "záchrana dažďového pralesa", "klimatická zmena", "topiaci sa ľadovec",
  "invázny druh", "prírodná samoregulácia", "genetický výskum", "laboratórny experiment",
  "mikroskopický organizmus", "skúmavka s krvou", "vedecký objav", "chemická reakcia",
  "magnetické pole", "gravitačná sila", "elektrický výboj", "optický klam", "zvuková vlna",
  "liek na predpis", "transplantácia orgánu", "umelé oplodnenie", "lekárska diagnóza",
  "chirurgická operácia", "rehabilitačné cvičenie", "záchvat štikútky", "porucha spánku",
  "pamäťová strata", "placebo efekt", "alergická reakcia", "krvný tlak", "darovanie krvi",
  "lekárska pohotovosť", "psychologický test", "hypnóza", "fóbia z výšok", "záchvat paniky",
  "snový denník", "svedomie", "žiarlivosť", "nostalgia", "tréma pred vystúpením",
  "generačný konflikt", "stádový efekt", "Midasov dotyk", "vlčí hlad", "horúca kaša",
  "ľadový pokoj", "medvedia služba", "čierna ovca rodiny", "hodiť flintu do žita",
  "mať hlavu v oblakoch", "kúpiť mačku vo vreci", "ťahať za kratší koniec",
  "strčiť hlavu do piesku"
 ],

 /* 6 BODY — ŤAŽKÉ: metafory, veda, vesmír, technológie a abstraktné pojmy.
    Počet kartičiek: 194 */
 6: [
  "Pyrrhovo víťazstvo", "Pandorina skrinka", "labyrint paragrafov", "púštny prelud",
  "tichý spoločník", "kameň úrazu", "Sizyfovská práca", "efekt motýlích krídel",
  "začarovaný kruh", "slon v porceláne", "akustická ozvena", "morálna dilema",
  "stratená generácia", "zdanlivý pokoj", "časový paradox", "domček z karát",
  "neviditeľná ruka trhu", "bumerangový efekt", "daň za úspech", "snehová guľa problémov",
  "dvojsečná zbraň", "falošná skromnosť", "začarovaný les", "kráľovstvo bez kráľa",
  "tienistá stránka úspechu", "posledný mohykán", "labyrint myšlienok", "pohár trpezlivosti",
  "spálené mosty", "tichá revolúcia", "Bermudský trojuholník", "Lochnesská príšera",
  "Stonehenge", "stratená Atlantída", "záhadné kruhy v obilí", "nevyriešená záhada",
  "paralelný vesmír", "alternatívna realita", "cestovanie v čase", "motýlí efekt",
  "kvantová fyzika", "teória relativity", "Schrödingerova mačka", "kvantové prepojenie",
  "nekonečno", "temná hmota", "veľký tresk", "expanzia vesmíru", "gravitačná šošovka",
  "supernova", "pulzujúca hviezda", "medzihviezdny prach", "vesmírny teleskop", "kozmický odpad",
  "terraformácia Marsu", "kolonizácia vesmíru", "kryogénny spánok", "teleportácia", "telekinéza",
  "telepatia", "premena hmoty", "nesmrteľnosť", "klonovanie človeka", "genetická mutácia",
  "evolučná adaptácia", "prirodzený výber", "vyhynutý druh", "fosilizácia", "praveký človek",
  "neandertálec", "mamutia kostra", "doba ľadová", "kontinentálny drift", "tektonické platne",
  "podmorská sopka", "gejzír", "krasová jaskyňa", "stalaktit a stalagmit", "podzemná rieka",
  "ľadová jaskyňa", "sopečný popol", "polárny vír", "tornádo", "supercela", "monzúnové obdobie",
  "skleníkový efekt", "ozónová diera", "kyslý dážď", "dezertifikácia", "ekologická stopa",
  "uhlíková neutralita", "potravinový reťazec", "symbiotický vzťah", "parazitický organizmus",
  "bioluminiscencia", "kamufláž zvierat", "mimikry", "migrácia motýľov",
  "orientácia podľa hviezd", "echolokácia netopierov", "jazyk delfínov",
  "inteligencia chobotníc", "kolónia mravcov", "včelí tanec", "spoločenská hierarchia",
  "púštna oáza", "mangrovový les", "korálové bielenie", "hlbokomorská priekopa",
  "hydrotermálny prieduch", "podmorský vulkán", "ľadovec v pohybe", "lavínová predpoveď",
  "záchranná výprava", "extrémna expedícia", "prežitie v divočine", "orientačný beh",
  "polárna expedícia", "výstup na osemtisícovku", "zostup do jaskyne", "prechod cez púšť",
  "plavba okolo sveta", "sólová plavba", "potopený vrak", "čierna skrinka lietadla",
  "letecký simulátor", "núdzové pristátie", "autopilot", "letecký dispečer", "sonický tresk",
  "nadzvukové lietadlo", "lietadlová loď", "ponorkový sonar", "satelitná navigácia",
  "vesmírny výťah", "kvantový počítač", "neurónová sieť", "strojové učenie",
  "digitálna singularita", "kybernetická bezpečnosť", "šifrovací algoritmus", "blockchain",
  "kryptomena", "digitálna mena", "deepfake video", "rozšírená realita", "metaverzum",
  "autonómny robot", "bionická protéza", "kybernetický implantát", "exoskelet",
  "neurotechnológia", "mapovanie mozgu", "umelá synapsia", "kmeňové bunky",
  "regeneratívna medicína", "imunitná odpoveď", "autoimunitné ochorenie", "epigenetika",
  "mikrobióm", "génová terapia", "epidémia", "pandemická karanténa",
  "epidemiologické trasovanie", "placebo kontrola", "klinická štúdia", "etická dilema",
  "morálny paradox", "falošná spomienka", "kolektívne vedomie", "podvedomá motivácia",
  "filozofický paradox", "slobodná vôľa", "determinizmus", "utopická spoločnosť",
  "dystopická budúcnosť", "totalitný režim", "občianska neposlušnosť", "diplomatický konflikt",
  "mierová dohoda", "geopolitická rovnováha", "ekonomická recesia", "hyperinflácia",
  "burzový krach", "monopol na trhu", "čierny trh", "daňový raj", "pyramídová hra",
  "investičná bublina", "konflikt záujmov", "tajná diplomacia", "historický prevrat",
  "archeologická anomália", "záhadný artefakt"
 ],

 /* 7 BODY — VEĽMI ŤAŽKÉ: filozofia, matematika, teórie a odborné výrazy; pre skúsených hráčov.
    Počet kartičiek: 199 */
 7: [
  "Achillova päta", "Damoklov meč", "kafkovská atmosféra", "kognitívna disonancia",
  "šiesty zmysel", "déjà vu", "Sisifovský osud", "Ockhamova britva", "paradox voľby",
  "tantalovské muky", "šalamúnske riešenie", "červená niť príbehu", "kolektívne podvedomie",
  "reťazec náhod", "metafora života", "biela vrana", "sladké ničnerobenie", "nekonečný regres",
  "trójsky kôň", "labutia pieseň", "alchýmia úspechu", "irónia osudu", "relativita času",
  "efekt placebo", "morálny relativizmus", "existenciálna kríza", "paradox tolerancie",
  "stratená identita", "bludisko vlastnej mysle", "nevyhnutnosť zmeny", "teória strún",
  "multiverzum", "holografický princíp", "kvantová superpozícia",
  "Heisenbergov princíp neurčitosti", "červia diera", "časopriestorové zakrivenie",
  "singularita čiernej diery", "Hawkingovo žiarenie", "kozmická inflácia",
  "tepelná smrť vesmíru", "antihmota", "temná energia", "kozmické mikrovlnné pozadie",
  "gravitačné vlny", "kvantová teleportácia", "teória všetkého", "paradox dvojčiat",
  "Fermiho paradox", "Olbersov paradox", "Boltzmannov mozog", "Démokritov atomizmus",
  "Platónova jaskyňa", "Descartovo cogito", "Kantov kategorický imperatív",
  "Nietzscheho večný návrat", "Sokratova metóda", "Gödelova veta o neúplnosti", "Turingov test",
  "Čínska izba", "problém vedomia", "ťažký problém vedomia", "filozofický zombie",
  "simulačná hypotéza", "antropický princíp", "deterministický vesmír", "emergentné vlastnosti",
  "ontologický argument", "epistemologický skepticizmus", "existencialistická úzkosť",
  "paradox lode Theseus", "väzňova dilema", "problém električky", "paradox holiča",
  "Russellov paradox", "Zénónov paradox", "Monty Hallov problém", "nekonečný hotel",
  "Poincarého domnienka", "Riemannova hypotéza", "Fermatova posledná veta",
  "Goldbachova domnienka", "Gödelovo číslo", "Mandelbrotova množina", "fraktálna geometria",
  "topológia", "neeuklidovská geometria", "Hilbertov priestor", "Eulerova identita",
  "komplexné čísla", "chaotický systém", "deterministický chaos", "Lorenzov atraktor",
  "teória katastrof", "celulárny automat", "Game of Life", "samoorganizácia", "synergetika",
  "teória komplexity", "nelineárna dynamika", "fraktálna dimenzia", "entropia informácie",
  "Shannonova entropia", "kompresia bez straty", "kvantová kryptografia",
  "postkvantová kryptografia", "homomorfné šifrovanie", "nulová znalosť",
  "distribuovaná účtovná kniha", "konsenzuálny algoritmus", "Byzantský problém generálov",
  "teória hier", "evolučná stratégia", "Nashova rovnováha", "mechanizmus aukcie",
  "trhová asymetria informácií", "morálny hazard", "negatívna externalita", "paradox úspor",
  "stagflácia", "menová politika", "kvantitatívne uvoľňovanie", "suverénny dlh",
  "fiškálna dominancia", "systémové riziko", "derivátový finančný nástroj", "hedžový fond",
  "arbitráž", "likviditná pasca", "trhová kapitalizácia", "kreatívna deštrukcia",
  "demografická tranzícia", "malthuziánska pasca", "civilizačný kolaps", "kultúrna difúzia",
  "kolektívna pamäť", "archetyp kolektívneho nevedomia", "kultúrny relativizmus",
  "sociálna stratifikácia", "symbolický kapitál", "kognitívne skreslenie",
  "Dunningov-Krugerov efekt", "konfirmačné skreslenie", "efekt falošného konsenzu",
  "Stockholmský syndróm", "naučená bezmocnosť", "disociatívna amnézia", "kognitívna flexibilita",
  "neuroplasticita", "zrkadlové neuróny", "synestézia", "prosopagnózia", "afantázia",
  "savantov syndróm", "placebo analgézia", "neuroendokrinná regulácia", "homeostáza",
  "alostatická záťaž", "mitochondriálna dedičnosť", "telomérové starnutie", "apoptóza",
  "epigenetické hodiny", "nesprávne skladanie proteínov", "priónové ochorenie",
  "horizontálny prenos génov", "endosymbiotická teória", "kambrická explózia",
  "konvergentná evolúcia", "genetický drift", "zakladateľský efekt", "hybridná sterilita",
  "symbiogenéza", "antropocén", "holocénne vymieranie", "paleoklimatológia",
  "oceánska acidifikácia", "termohalinná cirkulácia", "permafrost", "metánové klatráty",
  "geomagnetická inverzia", "slnečný vietor", "magnetosféra", "Van Allenove pásy",
  "reliktové žiarenie", "astrobiológia", "panspermia", "Drakeova rovnica", "Dysonova sféra",
  "Kardašovova škála", "von Neumannova sonda", "technologická singularita", "superinteligencia",
  "problém zarovnania umelej inteligencie", "morálny status umelej inteligencie",
  "transhumanizmus", "posthumanizmus", "kryonika", "upload vedomia", "digitálna nesmrteľnosť"
 ]
},

/* ===================== ANGLICKÉ KARTIČKY ===================== */
en: {

 /* 3 POINTS — EASY: everyday objects and actions that anyone can show right away.
    Počet kartičiek: 50 */
 3: [
  "toothbrush", "umbrella", "snowman", "birthday cake", "alarm clock", "ice cream cone",
  "swing set", "fire truck", "sunglasses", "skateboard", "backpack", "teddy bear",
  "washing machine", "shopping cart", "bicycle helmet", "garden hose", "lawn mower",
  "mailbox", "scarecrow", "treehouse", "brush your teeth", "ride a bike", "bake a cake",
  "walk the dog", "blow out candles", "jump rope", "build a sandcastle", "fly a kite",
  "wash the dishes", "play the drums", "take a selfie", "climb a ladder", "plant a tree",
  "pour a drink", "peel a banana", "carve a pumpkin", "roast marshmallows", "sneeze loudly",
  "tie your shoes", "make a bed", "vacuum the carpet", "paint a fence", "catch a fish",
  "sing in the shower", "iron a shirt", "pack a suitcase", "feed the ducks",
  "wrap a present", "swat a fly", "juggle balls"
 ],

 /* 4 POINTS — SITUATIONS: places, events and familiar moments.
    Počet kartičiek: 50 */
 4: [
  "missed bus", "broken elevator", "lost luggage", "traffic jam", "flea market",
  "surprise party", "job interview", "first day of school", "power outage", "rush hour",
  "airport security", "camping trip", "haunted house", "fire drill", "lost keys",
  "dead phone battery", "wedding toast", "garage sale", "bake sale", "carnival ride",
  "street performer", "fireworks show", "dentist's waiting room", "yoga class",
  "karaoke night", "pillow fight", "treasure hunt", "lighthouse keeper", "beekeeper",
  "farmers market", "movie premiere", "stage fright", "pizza delivery", "bad hair day",
  "slippery floor", "spilled coffee", "car wash", "water park", "snowball fight",
  "family reunion", "messy bedroom", "cooking disaster", "long queue", "overbooked flight",
  "sunburn at the beach", "midnight snack", "school talent show", "parking ticket",
  "rainy day picnic", "flat tire"
 ],

 /* 5 POINTS — MEDIUM: mysteries, stories, nature and technology; needs imagination.
    Počet kartičiek: 50 */
 5: [
  "time capsule", "escape room", "invisible ink", "secret agent", "fingerprint",
  "crystal ball", "flying carpet", "sunken treasure", "pirate ship", "message in a bottle",
  "magic wand", "sleepwalking", "witness protection", "lie detector", "vending machine",
  "domino effect", "chain reaction", "space station", "moon landing", "meteor shower",
  "solar eclipse", "robot vacuum", "self-driving car", "virtual reality", "3D printer",
  "voice assistant", "wind turbine", "recycling plant", "endangered species", "rainforest",
  "volcano eruption", "earthquake drill", "avalanche rescue", "deep-sea diver",
  "coral reef", "ancient ruins", "medieval knight", "royal crown", "secret passage",
  "cursed mirror", "mad scientist", "identity theft", "stolen painting", "bank vault",
  "courtroom drama", "midlife crisis", "stage magician", "writer's block",
  "sibling rivalry", "lost expedition"
 ],

 /* 6 POINTS — HARD: metaphors, science, society and abstract ideas.
    Počet kartičiek: 50 */
 6: [
  "Pandora's box", "butterfly effect", "vicious circle", "elephant in the room",
  "double-edged sword", "Pyrrhic victory", "glass ceiling", "snowball effect",
  "Bermuda Triangle", "Loch Ness monster", "lost city of Atlantis", "crop circles",
  "parallel universe", "time travel", "quantum physics", "theory of relativity",
  "black hole", "big bang", "supernova", "dark matter", "greenhouse effect", "ozone hole",
  "food chain", "natural selection", "mass extinction", "ice age", "tectonic plates",
  "northern lights", "tidal wave", "bioluminescence", "camouflage", "symbiosis",
  "hibernation", "echolocation", "carbon footprint", "artificial intelligence",
  "cryptocurrency", "cyber attack", "stock market crash", "black market", "tax haven",
  "hostile takeover", "conflict of interest", "moral dilemma", "identity crisis",
  "peer pressure", "culture shock", "brain drain", "civil disobedience", "pyramid scheme"
 ],

 /* 7 POINTS — VERY HARD: philosophy, mathematics, theories; for experienced players.
    Počet kartičiek: 50 */
 7: [
  "Plato's cave", "Occam's razor", "Pythagorean theorem", "Schrödinger's cat",
  "Turing test", "prisoner's dilemma", "ship of Theseus", "Zeno's paradox",
  "Fermi paradox", "cognitive dissonance", "confirmation bias", "Dunning-Kruger effect",
  "placebo effect", "Stockholm syndrome", "collective unconscious", "existential crisis",
  "categorical imperative", "trolley problem", "free will", "string theory", "multiverse",
  "wormhole", "event horizon", "Heisenberg uncertainty principle", "quantum entanglement",
  "Hawking radiation", "gravitational waves", "antimatter", "dark energy", "entropy",
  "fractal geometry", "Mandelbrot set", "golden ratio", "Fibonacci sequence",
  "Möbius strip", "infinite regress", "Gödel's incompleteness theorem",
  "Monty Hall problem", "Pascal's wager", "Pavlov's dog", "Nash equilibrium",
  "game theory", "invisible hand", "tragedy of the commons", "creative destruction",
  "survivorship bias", "mirror neurons", "synesthesia", "neuroplasticity",
  "technological singularity"
 ]
}

};
