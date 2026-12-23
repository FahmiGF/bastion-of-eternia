# Master Plan: Bastion of Eternia
**Game Tower Defense 2D bertema Medieval, gameplay ala Bloons TD, dengan Lobby, Gacha, PvP, dan Online Multiplayer.**

*(Working Title: Bastion of Eternia)*

---

## 1. Ringkasan Visi
- **Konsep satu kalimat**: Tower defense 2D yang cepat dan strategis, di mana pemain mengoleksi pasukan medieval fantasy (Squire sampai Champion, Archer, Mage, Elf, Demon, dst.) lewat sistem gacha, lalu memakainya untuk bertahan di campaign, co-op, dan bertarung head-to-head di PvP.
- **Platform target**: Web browser (utama, bisa langsung main tanpa install) lalu dibungkus jadi aplikasi Android/iOS dari codebase yang sama. PC/desktop lewat browser atau wrapper.
- **Target pemain**: Fans Bloons TD, Kingdom Rush, dan game strategi ringan; usia 12+; sesi main 5 sampai 20 menit.
- **Catatan orisinalitas**: Kita meniru mekanik dan rasa genre BTD (path, wave, upgrade bercabang, hero, ability), bukan aset, karakter, atau nama dari Bloons. Semua aset, nama, dan lore dibuat orisinal.

### Pilar Desain
1. **Mudah dipelajari, dalam untuk dikuasai.** Satu menit paham cara main, ratusan jam untuk menguasai kombinasi upgrade.
2. **Koleksi yang bermakna.** Setiap tower punya peran unik, bukan sekadar angka lebih besar.
3. **Fair di PvP.** Skill dan strategi menang atas dompet. Kekuatan gacha dibatasi di mode kompetitif.
4. **Sesi singkat, progres terasa.** Setiap match memberi sesuatu: resource, XP, atau shard.
5. **Sosial.** Co-op, guild, dan PvP membuat pemain kembali setiap hari.

---

## 2. Core Gameplay (ala Bloons TD)

### 2.1 Loop Pertandingan
1. Pemain memilih map, mode, dan tingkat kesulitan.
2. Pemain membawa Loadout (deck) tower yang sudah dikoleksi, ditambah satu Hero.
3. Wave musuh berjalan menyusuri jalur. Pemain membeli dan menempatkan tower memakai Gold di dalam match.
4. Tower yang dibuat bisa di-upgrade lewat 3 jalur (path) bercabang, tiap jalur 5 tier.
5. Musuh yang lolos mengurangi Nyawa (Lives) kastil. Nyawa habis berarti kalah.
6. Menyelesaikan semua wave memberi kemenangan dan reward meta (Silver, XP, Shard, kesempatan drop Scroll).

### 2.2 Fitur Inti yang Wajib Ada (parity dengan genre)
- **Placement bebas di area non-jalur** (grid longgar, bukan kotak kaku), dengan radius jangkauan terlihat saat memilih.
- **Upgrade 3 jalur dengan aturan seperti BTD**: satu jalur boleh sampai tier 5, jalur kedua maksimal tier 2, jalur ketiga terkunci.
- **Targeting priority**: First, Last, Strong, Close.
- **Fast-forward** (1x, 2x, 3x), pause, auto-start wave.
- **Sell tower** (refund sebagian), rotate/reposisi terbatas.
- **Ability aktif per tower dan hero** (cooldown), contoh: Rally Cry, Meteor Strike.
- **Hero** dengan level naik selama match.
- **Rintangan di map**: pohon, sungai, jembatan, benteng yang memblokir penempatan.
- **Mode kesulitan**: Easy (Squire's Trial), Medium (Knight's Oath), Hard (Champion's Burden), dan Nightmare (Demon's Gauntlet).

### 2.3 Musuh (pengganti balon)
Sistem musuh berlapis seperti balon: musuh kuat pecah menjadi musuh lebih lemah saat dikalahkan.
- **Tier 1 - Goblin**: Dasar, cepat sedikit.
- **Tier 2 - Skeleton**: Pecah jadi Goblin.
- **Tier 3 - Orc**: HP tinggi, pecah jadi Skeleton.
- **Tier 4 - Dark Knight**: Armor tebal, kebal sebagian serangan fisik, pecah jadi Orc.
- **Tier 5 - Wraith**: Hantu, hanya terkena sihir atau serangan khusus, pecah jadi Dark Knight/Orc.
- **Spesial - Shadow Rogue**: Stealth (seperti Camo), butuh detektor.
- **Spesial - Wyvern**: Terbang, tidak bisa diserang tower melee.
- **Spesial - Shieldbearer**: Menjadi pelindung musuh di sekitarnya.
- **Spesial - Necromancer**: Membangkitkan Skeleton kembali.
- **Boss**: Troll King, Lich Lord, Dragon Tyrant, Archdemon.
- **Sifat kebal & Sinergi**: Physical, Magic, Fire, Holy, True. Kombo Frost + Fire = Shatter bonus damage!

---

## 3. Roster Tower & Hero
- **Barracks (Melee)**: Squire, Knight, Paladin, Champion.
- **Ranged**: Archer, Crossbowman, Ranger Elf, Elven Sniper.
- **Arcane**: Mage, Frost Witch, Elf Druid, Archmage.
- **Infernal**: Imp Caller, Demon Warlock, Demon Lord.
- **Siege & Support**: Catapult, Ballista, Cleric, Alchemist, Bard, Dragon Tamer, Gold Merchant.
- **Heroes**: Lord Commander, Sorceress Queen, Ranger Captain.

---

## 4. Lobby dan Alur Menu
- **Peta Navigasi**: Splash -> Lobby -> Play, Collection, Summon, Shop, Kingdom, Leaderboard, Settings.
- **UI Lobby**: Header profil & mata uang, diorama 2D kastil hidup, tombol PLAY besar.
- **Loadout**: 8 slot (PvE/Co-op), 6 slot (PvP) + 1 Slot Hero.

---

## 5. Sistem Gacha (Summon)
- **Mata Uang**: Gold (match only), Silver Coins, Royal Gems, Summon Scrolls, Shards, Honor.
- **Rates**: Common 58%, Rare 30%, Epic 9%, Legendary 2.7%, Mythic 0.3%.
- **Pity**: 10-pull $\ge$ Rare, 20-pull $\ge$ Epic, 80-pull Legendary hard pity (50/50 banner), 200-pull Mythic hard pity.

---

## 6. Multiplayer dan PvP
- **Siege Duel (1v1 ala BTD Battles)**: Masing-masing di map identik. Mengirim Raiders memakai Gold menambah Income pengirim.
- **Co-op Siege**: Bertahan bersama di map terkoordinasi.
- **Ranked MMR**: Bronze, Silver, Gold, Platinum, Diamond, Grandmaster.

---

## 7. 26 Chapters Campaign Saga & Boss Trailers
- **Struktur 6 Babak (Acts)**:
  1. **Act I: The Gathering Shadows** (Chapters 1-4) &mdash; Boss: Troll King Grendel (Ch 4)
  2. **Act II: The Blighted Woodlands** (Chapters 5-8) &mdash; Boss: Yggdras the Blighted Ancient (Ch 8)
  3. **Act III: The Frostpeak Siege** (Chapters 9-13) &mdash; Boss: Lich Lord Malakor (Ch 13)
  4. **Act IV: Descent into Infernum** (Chapters 14-18) &mdash; Boss: Ignis the Dragon Tyrant (Ch 18)
  5. **Act V: The Abyssal Maelstrom** (Chapters 19-22) &mdash; Boss: Tiamat Deep Leviathan (Ch 22)
  6. **Act VI: The Apex of Eternity** (Chapters 23-26) &mdash; Boss: Archdemon Baalor (Ch 26)
- **Sistem Dialog Visual Novel**: Karakter pembuka (prologue) dan perayaan kemenangan (victory) dengan portrait avatar hero/boss.
- **Boss Trailer Cutscene (Setiap Wave Boss / 10 Wave)**:
  * Kartu sinematik darurat berkedip merah.
  * Klasifikasi ancaman resmi (`CLASS IV TITAN`, `CLASS V APOCALYPSE`, `CLASS VI EXTINCTION`).
  * Kutipan ancaman boss dan aba-aba bertahan hero.
  * Tombol aksi "ENGAGE TITAN".
- **Procedural Boss Background Music (BGM)**:
  * Generator musik synth Web Audio API otomatis aktif saat boss muncul: bassline ritmis 130 BPM sawtooth dan hentakan kick war drum.

---

## 8. Tipe Serangan, Fraksi, Ras, & Kombo Elemen
- **Tipe Serangan Baru**:
  * `lightning` : Melompat berantai ke target sekitar (Chain Lightning) dengan efek visual sambaran kilat biru/kuning.
  * `water` : Mendorong musuh mundur (knockback) dan mengaplikasikan status Drenched Wet selama 6 detik.
  * `flash` : Sinar radiasi suci yang memicu Stun/Kebutaan selama 1.2 - 1.5 detik.
- **Kombo Elemen**:
  * **Electrocute Combo (Wet + Lightning)**: Menghasilkan **2.5x Critical Damage** dan **Stun 2 detik**!
  * **Shatter Combo (Freeze + Fire)**: Menghasilkan **2.0x Area Critical Damage** dan memecahkan es.
- **Fraksi & Ras Baru**:
  * **Tideborne** (Ras: Merfolk) &mdash; Tower: Abyssal Harpooner, Tide Caller, Tempest Siren.
  * **Stormforged** (Ras: Dwarf, Golem) &mdash; Tower: Runic Golem, Thunder Cannoneer.

---

## 9. Toko Skin & Kustomisasi (Wardrobe)
- **Kategori Kustomisasi**:
  * **Hero Skins**: Solar Sovereign Vance, Astral Empress Valora, Tidal Huntress Lyra, Redeemed Archangel Mordred, Netherflame Kaelen.
  * **Tower Skins**: Storm Fletcher Archer, Platinum Templar Knight, Cosmic Rift Mage, Overcharged Golem, Coral Hunter.
  * **Castle Crests**: Lambang kebesaran Solaris, Sylvan, Stormforged, Tideborne.
- **Mata Uang Pembelian**: Royal Gems dan PvP Honor Coins.

---

## 10. Cara Menjalankan & Verifikasi
- Jalankan launcher otomatis:
  ```bash
  Buka_BastionOfEternia.bat
  ```
- Membuka Vite client di `http://localhost:5174` dan WebSocket server di port `3002`.
