<div align="center">

# 🎲 Aktivity — Párty hra
### 🇸🇰 Slovensky · 🇬🇧 English

**Ukáž, opíš, nakresli!** *(Act it, describe it, draw it!)*  
Rýchla a moderná webová verzia obľúbenej spoločenskej párty hry, ktorú máte vždy vo vrecku. Teraz v slovenčine aj v angličtine.  
Žiadne sťahovanie, žiadne papieriky ani perá – stačí otvoriť v prehliadači a rozhýbať partiu!

<br>

### 👉 [▶ SPUSTIŤ HRU / PLAY NOW](https://renestefanik-pro.github.io/Aktivity/) 👈

</div>

---

## 📸 Ukážky z hry

<div align="center">

| Úvod | Nastavenia | Hranie |
| :---: | :---: | :---: |
| <img src="screenshots/uvod.png" alt="Úvod" width="250"/> | <img src="screenshots/nastavenia.png" alt="Nastavenia" width="250"/> | <img src="screenshots/hranie.png" alt="Hranie" width="250"/> |

</div>

---

## ✨ Hlavné funkcie

* **🌍 Dve jazykové verzie (SK / EN):**
  * Jazyk prepnete na úvodnej obrazovke klepnutím na vlajku 🇸🇰 alebo 🇬🇧, alebo v nastaveniach.
  * Prekladá sa celé rozhranie, názvy kategórií, pravidlá aj hlášky počas hry.
  * Každý jazyk má **vlastné, samostatne vytvorené kartičky**, nie doslovný preklad. Slovenské frazémy tak nestratia zmysel a obtiažnosť zostáva vyvážená.
  * Pri prvom spustení sa jazyk vyberie podľa zariadenia. Zvolený jazyk sa ukladá.
* **🃏 Veľká slovná zásoba:** takmer 900 slovenských a 250 anglických kartičiek (slová aj slovné spojenia) rozdelených do piatich obtiažností.
* **3 herné kategórie:**
  * 🎨 **Kreslenie:** Kreslenie prstom priamo na vstavané digitálne plátno (bez písmen a číslic).
  * 🗣 **Opis:** Vysvetľovanie pojmu bez použitia koreňa slova a odvodenín.
  * 🎭 **Pantomíma:** Predvádzanie bez jediného slova či zvuku.
* **⚡ 100 % Offline a bez inštalácie:** Funguje priamo v prehliadači aj na chate bez signálu. Priebeh hry sa automaticky ukladá priamo v zariadení (`LocalStorage`).
* **⚙️ Flexibilné pravidlá:**
  * Nastaviteľný časový limit na ťah (predvolene `60 s`).
  * Penalizácia za preskočenie slova (bez penalizácie, `−1 B`, `−2 B`).
  * Koniec hry podľa dosiahnutého skóre, počtu kôl alebo voľná hra.
  * Možnosť vlastnej voľby alebo náhodného losovania činnosti a obtiažnosti (`3` až `7` bodov).
* **✍️ Vlastné slová:** Pridajte do hry interné vtipy vašej partie a priraďte im vlastnú bodovú hodnotu. Slová sa ukladajú zvlášť pre každý jazyk.
* **🔒 Ochrana pred nakúkaním:** Slovo zostáva skryté a zobrazí sa iba vtedy, keď hráč podrží prst na kartičke.
* **🌓 Prispôsobiteľný dizajn:** Podpora svetlého, tmavého aj automatického režimu podľa systému, doplnená o zvukové efekty a vibrácie.

---

## 🎮 Pravidlá hry v skratke

1. **Zvoľte jazyk:** Na úvodnej obrazovke klepnite na 🇸🇰 alebo 🇬🇧.
2. **Pridajte hráčov:** Zadajte mená aspoň dvoch hráčov alebo tímov.
3. **Prispôsobte si hru:** Zvoľte dĺžku kola, povolené kategórie a podmienku ukončenia hry.
4. **Pripravte sa na ťah:** Hráč na rade si zvolí (alebo vylosuje) bodovú hodnotu a disciplínu.
5. **Tajné odhalenie:** Podržaním tlačidla si hráč tajne pozrie slovo a stlačí **▶ Štart ťahu**.
6. **Vyhodnotenie:** Po uhádnutí (`✓`), neuhádnutí (`✕`) alebo preskočení (`↷`) sa automaticky pripočítajú body (`B`) a hra pokračuje ďalším hráčom.

---

## 📁 Štruktúra projektu

| Súbor | Čo obsahuje |
| :--- | :--- |
| `index.html` / `aktivity_hra.html` | Hra: vzhľad, herná logika a slovník prekladov rozhrania (`I18N`) |
| `aktivity_karticky.js` | Kartičky rozdelené podľa jazyka (`sk`, `en`) a obtiažnosti (`3` až `7`) |
| `screenshots/` | Obrázky použité v tomto README |

Oba hlavné súbory musia ležať v **rovnakom priečinku**.

### ➕ Ako pridať kartičky

Kartičky sú v súbore `aktivity_karticky.js` v štruktúre `KARTICKY = { sk: {...}, en: {...} }`. Číslo skupiny je počet bodov (`3` = ľahké, `7` = najťažšie):

* Nájdite správny jazyk (`sk` alebo `en`) a skupinu.
* Pridajte kartičku do úvodzoviek na koniec zoznamu a nezabudnite na čiarku za predchádzajúcou.
* Duplicity hra pri štarte odstráni sama.

### 🌐 Ako pridať ďalší jazyk

1. V `aktivity_hra.html` pridajte do slovníka `I18N` novú vetvu s prekladmi všetkých textov.
2. V `aktivity_karticky.js` pridajte vetvu s kartičkami pre nový jazyk (skupiny `3` až `7`).
3. Pridajte tlačidlo s vlajkou na úvodnú obrazovku a možnosť do výberu v nastaveniach.

---

## 🛠 Použité technológie

Projekt je postavený na čistých webových technológiách bez externých frameworkov, vďaka čomu je extrémne rýchly a nenáročný:

* **HTML5** – sémantická štruktúra a `<canvas>` pre kreslenie
* **CSS3** – responzívny dizajn, CSS premenné pre tmavý/svetlý režim a plynulé animácie
* **Vanilla JavaScript (ES6+)** – herná logika, časovač, správa stavu, `LocalStorage` API a vlastný jednoduchý systém prekladov (slovník `I18N` s atribútmi `data-i18n`)

---

## 🇬🇧 English summary

**Activity** is a free party game that runs in your browser, no install needed. Act out a word, draw it or describe it without saying it, and let your friends guess.

* Available in **Slovak and English**: tap a flag on the home screen (or use the setting) to switch.
* Each language has its own hand-made card set, 5 difficulty levels (3–7 points).
* Three categories: drawing (on a built-in canvas), describing and mime.
* Works fully offline, saves your game on the device, supports light/dark mode, sound and vibration.
* Custom words, adjustable timer, skip penalty and game-end rules.

---

## 🤝 Prispievanie a nápady

Našli ste chybu alebo máte nápad na novú funkciu, ďalší jazyk či rozšírenie databázy slov? Neváhajte otvoriť **Issue** alebo poslať **Pull Request**.

<div align="center">
  <br>
  Vytvorené s ❤️ pre večery plné smiechu.
</div>
