/* =====================================================================
   AKTIVITY — KARTIČKY
   Súbor musí byť v tom istom priečinku ako aktivity_hra.html
   a volať sa presne: aktivity_karticky.js

   AKO TO FUNGUJE
   Každá kartička je jedno slovo alebo slovné spojenie v úvodzovkách.
   Číslo skupiny je počet bodov (3 = ľahké ... 7 = najťažšie).
   Hra vyberie kartičku náhodne a v jednej hre sa žiadna neopakuje.

   AKO PRIDAŤ KARTIČKU
   Nájdi skupinu s bodmi, ktoré chceš, a na jej koniec (pred znak ])
   pridaj čiarku a novú kartičku v úvodzovkách:

        ..., "posledná stará kartička", "moja nová kartička"

   PRAVIDLÁ
   • Každá kartička je v úvodzovkách "" a medzi kartičkami je čiarka.
   • Za poslednou kartičkou v skupine čiarka NEJDE.
   • Skupiny 3 až 7 nemaž a nepridávaj ďalšie.
   • Ak sa hra po úprave nespustí, chyba je v čiarke alebo úvodzovke.
   ===================================================================== */

const KARTICKY={

 /* 3 BODY — ľahké: bežné veci a činnosti */
 3:[
  "pes","mačka","stôl","vlak","chlieb","dom","auto","strom","lopta","slnko",
  "ryba","kvet","kniha","lyžica","topánka","dáždnik","jablko","okno","kreslo","mesiac",
  "umývať si zuby","piť vodu","spievať pieseň","čítať knihu","česať sa","jesť polievku",
  "hrať futbal","plávať v mori","kŕmiť vtáky","kopať do lopty","spať","bežať"
 ],

 /* 4 BODY — o niečo ťažšie predmety a činnosti */
 4:[
  "bicykel","komín","kufor","banán","klobúk","balón","kľúč","zrkadlo","ponožka","hrniec",
  "lampa","telefón","čln","sveter","hrebeň","kačka","žaba","motýľ","svietnik","kolotoč",
  "ísť na nákup","piecť koláč","fúkať bubliny","stavať snehuliaka","chytať ryby","vešať bielizeň",
  "opekať špekáčiky","písať list","zubár vŕta zub","hrať na klavír","zametať dvor","variť guláš"
 ],

 /* 5 BODOV — povolania, stroje a malé situácie */
 5:[
  "vysávač","mikrofón","maják","kaktus","zmrzlinár","lietadlo","kuchár","hasič","traktor","žirafa",
  "pavúk","trampolína","korytnačka","stan","gitara","fotoaparát","vlajka","mlyn","lekár","upratovač",
  "stratiť kľúče","zaspať na prednáške","uviaznuť vo výťahu","maľovať izbu","skákať cez kaluže",
  "tancovať v daždi","vytiahnuť zub","sfúknuť sviečky na torte","stihnúť vlak na poslednú chvíľu",
  "jazdiť na koni","lyžovať po svahu","fotiť selfie"
 ],

 /* 6 BODOV — zložité veci a dobrodružstvá */
 6:[
  "parník","detektor","skafander","akvárium","žonglér","kaskadér","ventilátor","kalendár","sopka","meteorológ",
  "chobotnica","plachetnica","výťah","mikroskop","kozmonaut","maliar","pirát","cirkus","vodopád","dirigent",
  "bojovať s drakom","hľadať poklad","vyšetrovať vraždu","lietať balónom","zachrániť mačku zo stromu",
  "stavať domček z karát","natáčať film","skúška z jazdy","dirigovať orchester","prvé rande",
  "hasiť požiar","pristáť na Mesiaci"
 ],

 /* 7 BODOV — najťažšie: abstraktné pojmy a city */
 7:[
  "kompas","planetárium","harmonogram","labyrint","archeológ","gravitácia","nostalgia","inflácia","diplomat","horoskop",
  "tornádo","filozof","pochybnosť","revolúcia","predsudok","spomienka","mierenie","tajomstvo","kamufláž","kompromis",
  "zlomené srdce","byť v siedmom nebi","vzdušné zámky","hrať na city","vrátiť čas","hádať sa pre maličkosť",
  "novoročné predsavzatie","tajná schôdzka","zablúdiť v cudzom meste","mať dobrý deň","byť v časovej tiesni",
  "zahrať si na schovávačku s duchmi"
 ]
};
