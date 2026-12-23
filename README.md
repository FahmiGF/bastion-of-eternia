# 🏰 Bastion of Eternia

> **A Strategic 2D Medieval Fantasy Tower Defense Game Inspired by Bloons TD Mechanics.**
>
> Features **3-Path Upgrades (Bloons 5-2-0 Rule)**, **Layered Popping Monsters**, **Active Hero Skills & Auras**, **Castle Hub Diorama**, **Transparent Gacha Summon Portal**, **Competitive 1v1 Siege Duel (BTD Battles Raider Economics)**, and **Kingdom Tech Knowledge Tree**.

---

## 🎮 Quick Start Guide

### 1. Launch with One-Click
Double-click the **`Buka_BastionOfEternia.bat`** file in the root workspace folder:
```powershell
.\Buka_BastionOfEternia.bat
```
This batch file will automatically:
1. Verify node modules installation.
2. Launch the **Realtime WebSocket Server** (`server/server.js`) on port `3002`.
3. Launch the **Vite Game Web Application** on `http://localhost:5174`.
4. Open your default web browser directly into the Castle Lobby!

### 2. Manual Development Commands
```bash
cd bastion-of-eternia
npm install
npm run dev        # Starts Vite Web Client at http://localhost:5174
npm run server     # Starts WebSocket Multiplayer Server at port 3002
npm run build      # Production TypeScript + Vite bundle
```

---

## ⚔️ Core Features & Bloons TD Mechanics

### 1. 3-Path Upgrades (Adheres to the Bloons 5-2-0 Rule)
- Every single tower features **3 independent upgrade branches** with 5 tiers each (15 total upgrades per tower).
- Following Bloons TD competitive balance:
  - **One Path** can reach **Tier 5** (Ultimate Ability / Sovereign Form).
  - A **Second Path** can reach at most **Tier 2**.
  - The **Third Path** is **locked** once two paths have been chosen!

### 2. Layered "Balloon-Popping" Monster Hierarchy
- Defeating higher-tier monsters splits them into lower-tier creeps at the exact same track progress:
  - **Tier 1: Goblin** (Fast basic scout).
  - **Tier 2: Skeleton** (Splits into 2 Goblins).
  - **Tier 3: Orc** (Heavily durable $\rightarrow$ splits into 2 Skeletons).
  - **Tier 4: Dark Knight** (Heavy Physical Armor $\rightarrow$ splits into 2 Orcs).
  - **Tier 5: Spectral Wraith** (Ethereal Ghost, immune to physical damage, only vulnerable to Magic/Holy/True $\rightarrow$ splits into 2 Dark Knights).
  - **Special - Shadow Rogue**: Stealth/Camo unit requiring Camo Detection.
  - **Special - Wyvern**: Flying aerial monster immune to melee ground blocking.
  - **Bosses**: Troll King (Wave 10), Lich Lord (Wave 20), Dragon Tyrant (Wave 30), and Archdemon (Wave 40)!

### 3. Elemental Shatter Combos
- Freezing enemies with Frost/Ice magic and striking them with Fire or Heavy Siege Boulders triggers an **Elemental Shatter Combo**, dealing **2x Critical Area Damage**!

### 4. Barracks Melee Deployment
- Unlike standard projectile towers, Barracks units (Squire, Knight, Paladin, Champion) station soldiers on the road to intercept, block, and clash with marching creeps.

### 5. Siege Duel (1v1 PvP Mode ala Bloons TD Battles)
- Dual-lane split battlefield where both players defend and attack simultaneously.
- Spend match Gold to dispatch **Raider Waves** (Goblins, Skeletons, Orcs, Shadow Rogues, Wyverns, Dark Knights, Bosses) onto your opponent's lane!
- Sending raiders **permanently boosts your Gold Income per wave/tick** (every 6 seconds), creating an intense risk-reward battle between defending and greedily building economy!
- Playable against an **Adaptive Smart Bot AI** or **Online via WebSocket Room Server**!

### 6. Transparent Gacha Summon Portal
- Complete rate disclosure: Common (58%), Rare (30%), Epic (9%), Legendary (2.7%), Mythic (0.3%).
- **Guarantees & Pity Safeguards**:
  - 10-pull: Guaranteed $\ge$ Rare.
  - 20-pull: Guaranteed $\ge$ Epic.
  - 80-pull: Hard Pity for Legendary with **50/50 Rate-Up protection**!
- Duplicate characters automatically convert into **Shards** for Star Ascension (1 ⭐ to 5 ⭐).

### 7. Kingdom Knowledge Tech Tree
- Invest match-earned Silver Coins into Citadel Masonry, Veteran Drills, Fletching Mastery, Arcane Leylines, and Royal Coffers for permanent PvE perks.

---

## 🏛️ Project Structure

```
bastion-of-eternia/
├── docs/
│   └── MASTER_PLAN.md          # Full Master Game Design Document
├── server/
│   └── server.js               # Node.js WebSocket Multiplayer Server
├── src/
│   ├── audio/
│   │   └── SoundEngine.ts      # Procedural Web Audio API sound synthesizer
│   ├── components/
│   │   ├── game/
│   │   │   ├── GameView.tsx    # Singleplayer Campaign & Endless Mode HUD
│   │   │   └── PvPDuelView.tsx # Dual-screen Siege Duel (1v1 PvP) Arena
│   │   └── lobby/
│   │       ├── CollectionModal.tsx     # Tower armory, leveling & deck builder
│   │       ├── KingdomTechTreeModal.tsx# Permanent kingdom perks
│   │       ├── LobbyDiorama.tsx        # 2D Castle scene with idle hero/towers
│   │       ├── LobbyHeader.tsx         # Currencies & profile header
│   │       ├── MainMenu.tsx            # Battle mode launcher & navigation
│   │       ├── PvPLeaderboardModal.tsx # Elo MMR, leagues, & rankings
│   │       ├── SettingsModal.tsx       # Audio sliders & language toggle
│   │       ├── ShopModal.tsx           # Daily free tributes & gem packs
│   │       └── SummonPortal.tsx        # Gacha banner draws with pity counters
│   ├── context/
│   │   └── GameContext.tsx     # Global game state & local storage save system
│   ├── data/
│   │   ├── enemies.ts          # Layered monster specs & split rules
│   │   ├── gacha.ts            # Banner drop tables & pity logic
│   │   ├── heroes.ts           # Hero definitions & signature abilities
│   │   ├── maps.ts             # 4 Kingdom battlefields & obstacles
│   │   ├── raiders.ts          # Offensive PvP raider choices & income
│   │   ├── techTree.ts         # Kingdom knowledge nodes
│   │   ├── towers.ts           # Complete 3-path upgrade trees for all classes
│   │   └── waves.ts            # Procedural wave curve generator
│   ├── engine/
│   │   ├── GameEngine.ts       # 60 FPS deterministic game loop & combat resolution
│   │   └── GameRenderer.ts     # HTML5 Canvas 2D medieval fantasy renderer
│   ├── types/
│   │   └── game.ts             # Full TypeScript game definitions
│   ├── App.tsx                 # Root screen routing
│   ├── index.css               # Tailwind & custom medieval styling
│   └── main.tsx                # React entry point
├── index.html                  # HTML5 shell with Google Fonts
├── package.json                # Project dependencies & scripts
├── tailwind.config.js          # Fantasy palette configuration
├── tsconfig.json               # TypeScript config
└── vite.config.ts              # Vite server config (Port 5174)
```

---

## 👑 Credits & Lore
Designed and built for *Master Plan: Bastion of Eternia* &bull; 2026.
