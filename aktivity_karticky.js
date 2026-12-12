/* =====================================================================
   AKTIVITY — ČASŤ 2: KARTIČKY (slovná zásoba)
   =====================================================================
   Tento súbor obsahuje IBA slová. Hra (aktivity_hra.html) si ho
   načíta pri štarte, preto MUSÍ ležať v tom istom priečinku ako hra
   (aj na GitHub Pages) a musí sa volať presne: aktivity_karticky.js

   AKO HRA SLOVÁ SKLADÁ
   Pri každom ťahu sa náhodne zvolí jedna z troch možností:
     1) hotové slovné spojenie z PHRASES  (napr. "hľadať poklad")
     2) samotné podstatné meno z NOUNS     (napr. "pirát")
     3) náhodné spojenie ADJ + NOUNS        (napr. "veselý pirát")
   K tomu sa pridávajú vlastné slová, ktoré hráči zadajú v nastavení.
   Slovo sa v rámci jednej hry neopakuje.

   OBTIAŽNOSŤ = BODY
   Číslo 3 až 7 je zároveň počet bodov za uhádnuté slovo.
     3 = ľahké (každý pozná, ľahko sa ukáže)
     7 = ťažké (abstraktné pojmy, zložité na predvedenie)
   Čísla 3–7 NEMENIŤ ani nepridávať ďalšie — hra s nimi počíta.

   PRAVIDLÁ ÚPRAV (aby hra nespadla)
   • Každé slovo je v úvodzovkách "" a za ním je čiarka.
   • Neuvádzaj ani jednu čiarku či úvodzovku navyše.
   • Zoznamy nesmú byť prázdne (v každej obtiažnosti aspoň 1 slovo).
   • Ak sa po úprave hra nespustí, hlási chybu pri načítaní kartičiek —
     skontroluj poslednú vec, ktorú si zmenil (zvyčajne chýbajúca
     čiarka alebo úvodzovka).
   ===================================================================== */


/* ---------------------------------------------------------------------
   A) ADJ — PRÍDAVNÉ MENÁ
   Vždy v MUŽSKOM RODE, v tvare na -ý alebo -i (veselý, lietajúci).
   Hra ich sama ohne podľa rodu podstatného mena:
     veselý pes / veselá mačka / veselé slnko
   Preto sem nepíš ženský ani stredný rod a nepíš slová, ktoré sa
   neohýbajú ako „pekný" (napr. „krásny" je v poriadku, „bez" nie).
   S ADJ sa kombinujú všetky podstatné mená, takže pridať 1 prídavné
   meno = pridať desiatky nových zadaní. Radšej vtipné než nudné.
   Spolu ich je 81, čo dáva 81 × 100 podstatných mien = 8 100 spojení.
   --------------------------------------------------------------------- */
const ADJ=[
 /* nálady a pocity */
 "veselý","smutný","zvedavý","unavený","hladný","smädný","odvážny","bojazlivý","rozospatý","nahnevaný","prekvapený","popletený","zmätený","namosúrený","usmiaty","unudený","zaľúbený","podozrivý","vtipný","nešikovný","šikovný",
 /* rýchlosť, teplota a stav vecí */
 "rýchly","pomalý","obrovský","maličký","zamrznutý","horúci","studený","mokrý","suchý","hlasný","tichý","pokazený","rozbitý","čistý","špinavý","zamotaný","zabudnutý","slávny","starobylý","moderný",
 /* kúzla a záhady (vtipné s každým podstatným menom) */
 "tajomný","čarovný","kúzelný","zvláštny","záhadný","neviditeľný","lietajúci","plávajúci","skákajúci","spiaci",
 /* materiál, farba a tvar */
 "zlatý","strieborný","drevený","kovový","papierový","gumový","priehľadný","farebný","chlpatý","pruhovaný","bodkovaný","okrúhly","hranatý","krivý","rovný","mäkký","tvrdý",
 /* chuť a vôňa */
 "voňavý","smradľavý","sladký","kyslý","horký","slaný",
 /* miesto a štýl */
 "vesmírny","podmorský","lesný","mestský","dedinský","športový","umelecký"
];


/* ---------------------------------------------------------------------
   B) NOUNS — PODSTATNÉ MENÁ
   Formát každého záznamu:  "slovo rod"  — presne jedna medzera a potom
   písmeno rodu:   m = mužský (pes)   f = ženský (mačka)   n = stredný (slnko)
   Rod je nutný, aby hra vedela povedať „veselá mačka" a nie „veselý mačka".
   Pridávaj iba jednoslovné podstatné mená (bez medzier vo vnútri).
   Každá obtiažnosť má 20 slov, čo dáva 20 × 81 = 1 620 spojení na úroveň.
   --------------------------------------------------------------------- */
const NOUNS={
 /* 3 body — bežné veci a zvieratá z domu a záhrady, hneď sa dajú ukázať */
 3:["pes m","mačka f","stôl m","vlak m","chlieb m","dom m","auto n","strom m","lopta f","slnko n","ryba f","kvet m","kniha f","lyžica f","topánka f","dáždnik m","jablko n","okno n","kreslo n","mesiac m"],
 /* 4 body — o niečo menej bežné predmety a drobné zvieratká */
 4:["bicykel m","komín m","kufor m","banán m","klobúk m","balón m","kľúč m","zrkadlo n","ponožka f","hrniec m","lampa f","telefón m","čln m","sveter m","hrebeň m","kačka f","žaba f","motýľ m","svietnik m","kolotoč m"],
 /* 5 body — povolania, stroje a väčšie zvieratá; chce to trochu fantázie */
 5:["vysávač m","mikrofón m","maják m","kaktus m","zmrzlinár m","lietadlo n","kuchár m","hasič m","traktor m","žirafa f","pavúk m","trampolína f","korytnačka f","stan m","gitara f","fotoaparát m","vlajka f","mlyn m","lekár m","upratovač m"],
 /* 6 body — zložitejšie veci, povolania a javy, ktoré sa ťažko kreslia */
 6:["parník m","detektor m","skafander m","akvárium n","žonglér m","kaskadér m","ventilátor m","kalendár m","sopka f","meteorológ m","chobotnica f","plachetnica f","výťah m","mikroskop m","kozmonaut m","maliar m","pirát m","cirkus m","vodopád m","dirigent m"],
 /* 7 bodov — abstraktné pojmy a ťažké slová; tu sa hráči poriadne zapotia */
 7:["kompas m","planetárium n","harmonogram m","labyrint m","archeológ m","gravitácia f","nostalgia f","inflácia f","diplomat m","horoskop m","tornádo n","filozof m","pochybnosť f","revolúcia f","predsudok m","spomienka f","mierenie n","tajomstvo n","kamufláž f","kompromis m"]
};


/* ---------------------------------------------------------------------
   C) PHRASES — HOTOVÉ SLOVNÉ SPOJENIA A ČINNOSTI
   Tieto zadania sa NEOHÝBAJÚ, hra ich zobrazí presne tak, ako sú
   napísané. Hodia sa najmä na pantomímu (činnosti, situácie), ale
   fungujú aj pri opise a kreslení. Píš ich v infinitíve alebo ako
   krátku scénku. Nepíš príliš dlhé vety — musia sa zmestiť na kartičku.
   Do každej obtiažnosti sa hodí 12 spojení (viac môže byť, menej nie).
   --------------------------------------------------------------------- */
const PHRASES={
 /* 3 body — jednoduché každodenné činnosti */
 3:["umývať si zuby","piť vodu","spievať pieseň","čítať knihu","česať sa","jesť polievku","hrať futbal","plávať v mori","kŕmiť vtáky","kopať do lopty","spať","bežať"],
 /* 4 body — činnosti s jedným predmetom alebo miestom */
 4:["ísť na nákup","piecť koláč","fúkať bubliny","stavať snehuliaka","chytať ryby","vešať bielizeň","opekať špekáčiky","písať list","zubár vŕta zub","hrať na klavír","zametať dvor","variť guláš"],
 /* 5 body — malé príbehy; ostatní musia uhádnuť celú situáciu */
 5:["stratiť kľúče","zaspať na prednáške","uviaznuť vo výťahu","maľovať izbu","skákať cez kaluže","tancovať v daždi","vytiahnuť zub","sfúknuť sviečky na torte","stihnúť vlak na poslednú chvíľu","jazdiť na koni","lyžovať po svahu","fotiť selfie"],
 /* 6 body — dobrodružstvá a výjavy z filmov */
 6:["bojovať s drakom","hľadať poklad","vyšetrovať vraždu","lietať balónom","zachrániť mačku zo stromu","stavať domček z karát","natáčať film","skúška z jazdy","dirigovať orchester","prvé rande","hasiť požiar","pristáť na Mesiaci"],
 /* 7 bodov — citové a abstraktné situácie; najťažšie na predvedenie */
 7:["zlomené srdce","byť v siedmom nebi","vzdušné zámky","hrať na city","vrátiť čas","hádať sa pre maličkosť","novoročné predsavzatie","tajná schôdzka","zablúdiť v cudzom meste","mať dobrý deň","byť v časovej tiesni","zahrať si na schovávačku s duchmi"]
};
