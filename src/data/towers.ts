import { TowerDefinition } from '../types/game';

export const TOWERS_DATA: Record<string, TowerDefinition> = {
  // ==================== BARRACKS (MELEE) ====================
  squire: {
    id: 'squire',
    name: 'Squire',
    title: 'Castle Militia Guard',
    class: 'barracks',
    faction: 'solaris',
    race: 'human',
    rarity: 'common',
    baseCost: 110,
    description: 'Deploys sturdy militia guards on the path to intercept, block, and strike marching enemies.',
    color: '#3b82f6',
    accentColor: '#1d4ed8',
    icon: '🛡️',
    baseStats: {
      range: 85,
      damage: 12,
      attackSpeed: 1.1,
      pierce: 2,
      damageType: 'physical',
    },
    upgradePaths: [
      [
        { id: 'sq_1_1', name: 'Reinforced Buckler', tier: 1, cost: 70, description: '+20% Soldier Max HP and +2 Armor', statBoosts: { damage: 2 } },
        { id: 'sq_1_2', name: 'Iron Plate', tier: 2, cost: 130, description: 'Soldiers gain +4 Armor and +30% HP', statBoosts: { damage: 4 } },
        { id: 'sq_1_3', name: 'Spiked Shields', tier: 3, cost: 300, description: 'Reflects 25% physical damage back to attackers', statBoosts: { damage: 8, pierce: 1 } },
        { id: 'sq_1_4', name: 'Bulwark Phalanx', tier: 4, cost: 750, description: 'Increases block count to 3 enemies per soldier', statBoosts: { damage: 16, pierce: 2 } },
        { id: 'sq_1_5', name: 'Immortal Bastion', tier: 5, cost: 2400, description: 'Soldiers become invulnerable for 5s upon critical health', statBoosts: { damage: 45, pierce: 3 } }
      ],
      [
        { id: 'sq_2_1', name: 'Honed Steel', tier: 1, cost: 80, description: '+4 Melee Strike Damage', statBoosts: { damage: 4 } },
        { id: 'sq_2_2', name: 'Cleaving Edge', tier: 2, cost: 150, description: 'Attacks strike +1 additional adjacent enemy', statBoosts: { pierce: 1, damage: 3 } },
        { id: 'sq_2_3', name: 'Whirlwind Slash', tier: 3, cost: 350, description: 'Periodic spin attack damaging all engaged creeps', statBoosts: { damage: 12, attackSpeed: 0.3 } },
        { id: 'sq_2_4', name: 'Executioner Blade', tier: 4, cost: 850, description: 'Deals 2.5x damage to enemies below 35% HP', statBoosts: { damage: 25 } },
        { id: 'sq_2_5', name: 'Bladestorm Master', tier: 5, cost: 2800, description: 'Soldiers slash with frantic speed, creating physical blade vortexes', statBoosts: { damage: 60, attackSpeed: 0.8, pierce: 2 } }
      ],
      [
        { id: 'sq_3_1', name: 'Quick Step', tier: 1, cost: 60, description: 'Expands deployment range & faster respawn', statBoosts: { range: 25 } },
        { id: 'sq_3_2', name: 'Combat Senses', tier: 2, cost: 120, description: 'Soldiers can detect and engage Stealth / Camo enemies', statBoosts: { camoDetection: true, range: 15 } },
        { id: 'sq_3_3', name: 'Rally Banner', tier: 3, cost: 320, description: 'Planting a banner buffs nearby towers attack speed by 10%', statBoosts: { range: 20 } },
        { id: 'sq_3_4', name: 'War Cry', tier: 4, cost: 700, description: 'Active Ability: War Cry - doubles soldier attack speed for 6s', statBoosts: { damage: 15 }, grantsAbility: { id: 'sq_war_cry', name: 'War Cry', description: 'Stuns engaged foes for 2.5s and doubles attack speed for 6s', cooldown: 30, icon: '📢' } },
        { id: 'sq_3_5', name: 'Grand Marshal', tier: 5, cost: 2600, description: 'Summons elite veteran royal guards and grants +25% damage aura', statBoosts: { damage: 50, range: 40 } }
      ]
    ]
  },

  knight: {
    id: 'knight',
    name: 'Knight',
    title: 'Heavy Vanguard',
    class: 'barracks',
    faction: 'solaris',
    race: 'human',
    rarity: 'rare',
    baseCost: 240,
    description: 'Armored heavy knight stationed on the road. Holds strong against monster swarms.',
    color: '#64748b',
    accentColor: '#475569',
    icon: '⚔️',
    baseStats: {
      range: 95,
      damage: 26,
      attackSpeed: 1.0,
      pierce: 3,
      damageType: 'physical',
    },
    upgradePaths: [
      [
        { id: 'kn_1_1', name: 'Full Plate Armor', tier: 1, cost: 140, description: '+40% Soldier durability', statBoosts: { damage: 6 } },
        { id: 'kn_1_2', name: 'Tower Shield', tier: 2, cost: 250, description: 'Can block 4 enemies simultaneously', statBoosts: { pierce: 1, damage: 10 } },
        { id: 'kn_1_3', name: 'Unbreakable Stance', tier: 3, cost: 600, description: 'Reduces incoming damage by 40%', statBoosts: { damage: 18 } },
        { id: 'kn_1_4', name: 'Titan Armor', tier: 4, cost: 1400, description: 'Immune to crowd-control and knockbacks', statBoosts: { damage: 38 } },
        { id: 'kn_1_5', name: 'Aegis of the Realm', tier: 5, cost: 3800, description: 'Generates a barrier protecting the road segment', statBoosts: { damage: 90, pierce: 3 } }
      ],
      [
        { id: 'kn_2_1', name: 'Greatsword Mastery', tier: 1, cost: 150, description: '+10 Heavy Slash Damage', statBoosts: { damage: 10 } },
        { id: 'kn_2_2', name: 'Armor Sunder', tier: 2, cost: 280, description: 'Attacks strip 30% enemy physical armor', statBoosts: { damage: 15 } },
        { id: 'kn_2_3', name: 'Ground Slam', tier: 3, cost: 650, description: 'Strikes the earth to damage and slow creeps', statBoosts: { damage: 30, splashRadius: 40 } },
        { id: 'kn_2_4', name: 'Giant Slayer', tier: 4, cost: 1500, description: 'Deals 2x damage against Orcs and Bosses', statBoosts: { damage: 55 } },
        { id: 'kn_2_5', name: 'Cataclysmic Breaker', tier: 5, cost: 4200, description: 'Unleashes devastating shockwaves with every strike', statBoosts: { damage: 120, pierce: 4, splashRadius: 60 } }
      ],
      [
        { id: 'kn_3_1', name: 'Extended Patrol', tier: 1, cost: 120, description: '+30 Deployment radius', statBoosts: { range: 30 } },
        { id: 'kn_3_2', name: 'True Sight Visor', tier: 2, cost: 220, description: 'Reveals Stealth creeps in aura', statBoosts: { camoDetection: true, range: 15 } },
        { id: 'kn_3_3', name: 'Valor Aura', tier: 3, cost: 550, description: '+15% Damage to all towers stationed near knight', statBoosts: { range: 25, damage: 12 } },
        { id: 'kn_3_4', name: 'Shield Bash', tier: 4, cost: 1300, description: 'Active Ability: Shield Bash - Knocks enemies back 100 distance', statBoosts: { damage: 35 }, grantsAbility: { id: 'kn_shield_bash', name: 'Shield Charge', description: 'Charges down the road knocking back enemies', cooldown: 25, icon: '🛡️' } },
        { id: 'kn_3_5', name: 'Lord of the Vanguard', tier: 5, cost: 4000, description: 'Doubles stats of all Barracks soldiers on screen', statBoosts: { damage: 85, range: 45 } }
      ]
    ]
  },

  paladin: {
    id: 'paladin',
    name: 'Paladin',
    title: 'Holy Crusader',
    class: 'barracks',
    faction: 'solaris',
    race: 'human',
    rarity: 'epic',
    baseCost: 450,
    description: 'Holy warrior of the Light. Smites undead, ghosts (Wraiths), and demons with radiant Holy damage.',
    color: '#eab308',
    accentColor: '#ca8a04',
    icon: '✨',
    baseStats: {
      range: 110,
      damage: 48,
      attackSpeed: 1.1,
      pierce: 3,
      damageType: 'holy',
      camoDetection: true,
    },
    upgradePaths: [
      [
        { id: 'pal_1_1', name: 'Consecrated Blade', tier: 1, cost: 220, description: '+15 Holy damage, extra vs Undead', statBoosts: { damage: 15 } },
        { id: 'pal_1_2', name: 'Righteous Judgment', tier: 2, cost: 400, description: 'Attacks burn targets with Holy flame', statBoosts: { damage: 25 } },
        { id: 'pal_1_3', name: 'Smite the Wicked', tier: 3, cost: 950, description: 'Instantly banishes lesser Undead below 25% HP', statBoosts: { damage: 50 } },
        { id: 'pal_1_4', name: 'Sunfire Vengeance', tier: 4, cost: 2200, description: 'Radiates continuous holy aura damaging nearby creeps', statBoosts: { damage: 90, splashRadius: 60 } },
        { id: 'pal_1_5', name: 'Wrath of the Heavens', tier: 5, cost: 5600, description: 'Calls down divine pillars of holy light', statBoosts: { damage: 210, splashRadius: 90 } }
      ],
      [
        { id: 'pal_2_1', name: 'Holy Sanctuary', tier: 1, cost: 200, description: 'Restores 1 Castle Life every 3 waves', statBoosts: { range: 15 } },
        { id: 'pal_2_2', name: 'Aura of Devotion', tier: 2, cost: 380, description: '+15% Armor to adjacent towers', statBoosts: { range: 20 } },
        { id: 'pal_2_3', name: 'Divine Blessing', tier: 3, cost: 900, description: 'Towers within range gain +20% damage', statBoosts: { pierce: 1, damage: 30 } },
        { id: 'pal_2_4', name: 'Lay on Hands', tier: 4, cost: 2000, description: 'Active Ability: Restores 5 Castle Lives', statBoosts: { damage: 60 }, grantsAbility: { id: 'pal_heal', name: 'Lay on Hands', description: 'Restores 5 Castle Lives and shields soldiers', cooldown: 60, icon: '💖' } },
        { id: 'pal_2_5', name: 'Avatar of Light', tier: 5, cost: 5200, description: 'Paladin ascends into a luminous angel form', statBoosts: { damage: 180, range: 50, attackSpeed: 0.4 } }
      ],
      [
        { id: 'pal_3_1', name: 'Zealous Step', tier: 1, cost: 180, description: '+25 Range', statBoosts: { range: 25 } },
        { id: 'pal_3_2', name: 'Luminous Aura', tier: 2, cost: 340, description: 'Permanently reveals all Camo / Stealth enemies', statBoosts: { camoDetection: true, range: 30 } },
        { id: 'pal_3_3', name: 'Hammer of Justice', tier: 3, cost: 850, description: 'Hurls thrown holy hammers that stun', statBoosts: { damage: 45, pierce: 2 } },
        { id: 'pal_3_4', name: 'Crusader Charge', tier: 4, cost: 1900, description: 'Charges rapidly between groups of enemies', statBoosts: { damage: 80, attackSpeed: 0.3 } },
        { id: 'pal_3_5', name: 'Divine Arbiter', tier: 5, cost: 5000, description: 'Judge, jury, and executioner: smites foes exiting track', statBoosts: { damage: 190, pierce: 4 } }
      ]
    ]
  },

  champion: {
    id: 'champion',
    name: 'Champion',
    title: 'Legendary Blademaster',
    class: 'barracks',
    faction: 'solaris',
    race: 'human',
    rarity: 'legendary',
    baseCost: 900,
    description: 'Peerless knight commander. Excels at dueling tough elites and bosses with devastating critical strikes.',
    color: '#f97316',
    accentColor: '#c2410c',
    icon: '👑',
    baseStats: {
      range: 120,
      damage: 110,
      attackSpeed: 1.4,
      pierce: 4,
      damageType: 'true',
      camoDetection: true,
    },
    upgradePaths: [
      [
        { id: 'ch_1_1', name: 'Duelist Stance', tier: 1, cost: 400, description: '+30 Damage vs single targets', statBoosts: { damage: 30 } },
        { id: 'ch_1_2', name: 'Precision Thrust', tier: 2, cost: 750, description: '25% chance to critically strike for 3x True damage', statBoosts: { damage: 50 } },
        { id: 'ch_1_3', name: 'Blade Waltz', tier: 3, cost: 1800, description: 'Strikes 4 times in rapid succession', statBoosts: { damage: 95, attackSpeed: 0.4 } },
        { id: 'ch_1_4', name: 'Boss Slayer', tier: 4, cost: 4200, description: 'Deals +150% damage against Boss tier enemies', statBoosts: { damage: 180 } },
        { id: 'ch_1_5', name: 'Last Stand Sovereign', tier: 5, cost: 11000, description: 'Champion cannot be reduced below 1 HP and slashes all foes', statBoosts: { damage: 450, attackSpeed: 0.6 } }
      ],
      [
        { id: 'ch_2_1', name: 'Iron Resolve', tier: 1, cost: 380, description: '+50% Health & Armor', statBoosts: { damage: 25 } },
        { id: 'ch_2_2', name: 'Parry & Riposte', tier: 2, cost: 700, description: 'Dodges 30% of incoming attacks and counters', statBoosts: { damage: 45 } },
        { id: 'ch_2_3', name: 'Intimidating Roar', tier: 3, cost: 1700, description: 'Enemies near Champion move 30% slower', statBoosts: { damage: 85 } },
        { id: 'ch_2_4', name: 'Rupturing Slash', tier: 4, cost: 3900, description: 'Inflicts heavy True Bleed damage over 6 seconds', statBoosts: { damage: 160 } },
        { id: 'ch_2_5', name: 'Eternia Vanguard', tier: 5, cost: 10500, description: 'Holds off entire armies single-handedly', statBoosts: { damage: 420, pierce: 5 } }
      ],
      [
        { id: 'ch_3_1', name: 'Swift Response', tier: 1, cost: 350, description: '+35 Deployment Range', statBoosts: { range: 35 } },
        { id: 'ch_3_2', name: 'Battle Commander', tier: 2, cost: 680, description: 'Buffs all towers within range with +15% attack speed', statBoosts: { range: 25, damage: 35 } },
        { id: 'ch_3_3', name: 'Whirlwind Flurry', tier: 3, cost: 1600, description: 'Hits up to 8 targets per swing', statBoosts: { pierce: 4, damage: 75 } },
        { id: 'ch_3_4', name: 'Oath of Victory', tier: 4, cost: 3700, description: 'Active Ability: Grants all towers in match +50% attack speed for 10s', statBoosts: { damage: 140 }, grantsAbility: { id: 'ch_oath', name: 'Oath of Victory', description: 'Increases entire army attack speed by 50% for 10s', cooldown: 45, icon: '⚔️' } },
        { id: 'ch_3_5', name: 'Immortal Conqueror', tier: 5, cost: 10000, description: 'Unleashes ultimate warrior aura, obliterating waves', statBoosts: { damage: 400, attackSpeed: 0.8, range: 50 } }
      ]
    ]
  },

  runic_golem: {
    id: 'runic_golem',
    name: 'Runic Golem',
    title: 'Galvanic Earth Titan',
    class: 'barracks',
    faction: 'stormforged',
    race: 'golem',
    rarity: 'epic',
    baseCost: 480,
    description: 'Electrified stone colossus stationed on the track. Discharges high-voltage lightning shocks that stun clusters of creeps.',
    color: '#6366f1',
    accentColor: '#4338ca',
    icon: '🗿',
    baseStats: {
      range: 100,
      damage: 55,
      attackSpeed: 0.9,
      pierce: 6,
      damageType: 'lightning',
      chainCount: 4,
    },
    upgradePaths: [
      [
        { id: 'rg_1_1', name: 'Conductive Basalt', tier: 1, cost: 220, description: '+30% HP and +15 Lightning damage', statBoosts: { damage: 15 } },
        { id: 'rg_1_2', name: 'Arcing Ground Plate', tier: 2, cost: 420, description: 'Shocks chain to +2 additional targets', statBoosts: { chainCount: 2, damage: 25 } },
        { id: 'rg_1_3', name: 'Thunderous Stomp', tier: 3, cost: 980, description: 'Ground smash stuns all engaged enemies for 1.8s', statBoosts: { damage: 60, splashRadius: 40 } },
        { id: 'rg_1_4', name: 'Voltaic Core Overload', tier: 4, cost: 2300, description: 'Continuous electric field zaps passing creeps', statBoosts: { damage: 120, splashRadius: 60 } },
        { id: 'rg_1_5', name: 'Colossus of the Storm King', tier: 5, cost: 5800, description: 'Calls down perpetual lightning storms obliterating armored hordes', statBoosts: { damage: 320, chainCount: 8 } }
      ],
      [
        { id: 'rg_2_1', name: 'Magnetic Barrier', tier: 1, cost: 200, description: 'Slows approaching metal-armored creeps by 30%', statBoosts: { slowEffect: { multiplier: 0.7, duration: 2.0 } } },
        { id: 'rg_2_2', name: 'Supercharged Dynamo', tier: 2, cost: 390, description: '+35% Attack Speed', statBoosts: { attackSpeed: 0.3 } },
        { id: 'rg_2_3', name: 'Kinetic Capacitor', tier: 3, cost: 920, description: 'Every hit taken charges an explosive shockwave release', statBoosts: { damage: 50 } },
        { id: 'rg_2_4', name: 'Electromagnetic EMP', tier: 4, cost: 2150, description: 'Active Ability: EMP blasts across track, shutting down all enemy shields', statBoosts: { damage: 95 }, grantsAbility: { id: 'rg_emp', name: 'Storm EMP', description: 'Stuns all enemies in range for 3s and strips shields', cooldown: 30, icon: '⚡' } },
        { id: 'rg_2_5', name: 'Perpetual Motion Titan', tier: 5, cost: 5400, description: 'Golem cannot be destroyed; unleashes non-stop chain lightning arcs', statBoosts: { damage: 280, attackSpeed: 0.6 } }
      ],
      [
        { id: 'rg_3_1', name: 'Extended Induction Coil', tier: 1, cost: 180, description: '+30 Range radius', statBoosts: { range: 30 } },
        { id: 'rg_3_2', name: 'Static Field Visor', tier: 2, cost: 360, description: 'Reveals all Camo creeps in electric aura', statBoosts: { camoDetection: true, range: 25 } },
        { id: 'rg_3_3', name: 'Galvanic Battery Share', tier: 3, cost: 880, description: 'Towers within range gain +20% attack speed from electric current', statBoosts: { range: 35, damage: 40 } },
        { id: 'rg_3_4', name: 'Chain Surge Battery', tier: 4, cost: 2050, description: 'Attacks on wet enemies trigger instant Electrocute Combos', statBoosts: { damage: 100 } },
        { id: 'rg_3_5', name: 'Avatar of the World Forge', tier: 5, cost: 5200, description: 'Grants entire defensive line chain lightning attacks and immense armor', statBoosts: { damage: 270, range: 60 } }
      ]
    ]
  },

  // ==================== RANGED CLASS ====================
  archer: {
    id: 'archer',
    name: 'Archer',
    title: 'Kingdom Bowman',
    class: 'ranged',
    faction: 'solaris',
    race: 'human',
    rarity: 'common',
    baseCost: 95,
    description: 'Rapid-firing bowman with solid range. Versatile core tower with 3 distinct upgrade paths.',
    color: '#22c55e',
    accentColor: '#15803d',
    icon: '🏹',
    baseStats: {
      range: 130,
      damage: 10,
      attackSpeed: 1.5,
      pierce: 1,
      damageType: 'physical',
      projectileSpeed: 520,
    },
    upgradePaths: [
      [
        { id: 'arc_1_1', name: 'Quicker Draw', tier: 1, cost: 65, description: '+25% Attack Speed', statBoosts: { attackSpeed: 0.4 } },
        { id: 'arc_1_2', name: 'Double Shot', tier: 2, cost: 130, description: 'Shoots two arrows simultaneously', statBoosts: { attackSpeed: 0.5, damage: 3 } },
        { id: 'arc_1_3', name: 'Triple Volley', tier: 3, cost: 320, description: 'Fires a fan of 3 arrows each attack cycle', statBoosts: { damage: 8, attackSpeed: 0.5, pierce: 1 } },
        { id: 'arc_1_4', name: 'Arrow Storm', tier: 4, cost: 850, description: 'Continuous barrage of arrows', statBoosts: { attackSpeed: 1.5, damage: 14 } },
        { id: 'arc_1_5', name: 'Rain of Arrows', tier: 5, cost: 2600, description: 'Active Ability: Apocalyptic arrow blizzard across the entire map', statBoosts: { attackSpeed: 2.0, damage: 35 }, grantsAbility: { id: 'arc_rain', name: 'Rain of Arrows', description: 'Rains 500 arrows across map over 6 seconds', cooldown: 35, icon: '🌧️' } }
      ],
      [
        { id: 'arc_2_1', name: 'Sharper Arrowheads', tier: 1, cost: 70, description: '+2 Pierce (hits 3 enemies total)', statBoosts: { pierce: 2, damage: 2 } },
        { id: 'arc_2_2', name: 'Armor Piercing', tier: 2, cost: 140, description: 'Ignores physical armor and +4 damage', statBoosts: { damage: 5, pierce: 1 } },
        { id: 'arc_2_3', name: 'Barbed Arrows', tier: 3, cost: 340, description: 'Arrows cause deep bleeding DoT to struck targets', statBoosts: { damage: 12, pierce: 2 } },
        { id: 'arc_2_4', name: 'Heavy Longbow', tier: 4, cost: 900, description: 'Massive piercing bolts with +25 Damage', statBoosts: { damage: 28, pierce: 3, range: 30 } },
        { id: 'arc_2_5', name: 'Dragonbane Arrow', tier: 5, cost: 2900, description: 'Gigantic dragon-slaying projectile tears through 20 enemies', statBoosts: { damage: 80, pierce: 15, range: 60 } }
      ],
      [
        { id: 'arc_3_1', name: 'Longer Range', tier: 1, cost: 60, description: '+35 Attack Range', statBoosts: { range: 35 } },
        { id: 'arc_3_2', name: 'Camo Detection', tier: 2, cost: 120, description: 'Reveals and targets Stealth / Shadow Rogue enemies', statBoosts: { camoDetection: true, range: 25 } },
        { id: 'arc_3_3', name: 'Hawk Companion', tier: 3, cost: 310, description: 'Pet hawk circles and reveals stealth in wide radius', statBoosts: { damage: 10, range: 35 } },
        { id: 'arc_3_4', name: 'Sky Marksman', tier: 4, cost: 800, description: '+100% damage to flying Wyverns', statBoosts: { damage: 24, range: 50 } },
        { id: 'arc_3_5', name: 'Spirit Hawk Army', tier: 5, cost: 2700, description: 'Summons mystical spirit eagles hunting across map', statBoosts: { damage: 65, range: 80 } }
      ]
    ]
  },

  crossbowman: {
    id: 'crossbowman',
    name: 'Crossbowman',
    title: 'Arbalest Specialist',
    class: 'ranged',
    faction: 'solaris',
    race: 'human',
    rarity: 'rare',
    baseCost: 210,
    description: 'Heavy crossbow armed with high-velocity steel quarrels. High pierce and armor shredding.',
    color: '#10b981',
    accentColor: '#047857',
    icon: '🎯',
    baseStats: {
      range: 150,
      damage: 28,
      attackSpeed: 0.9,
      pierce: 4,
      damageType: 'physical',
      projectileSpeed: 650,
    },
    upgradePaths: [
      [
        { id: 'cb_1_1', name: 'Steel Bolts', tier: 1, cost: 120, description: '+8 Damage & +1 Pierce', statBoosts: { damage: 8, pierce: 1 } },
        { id: 'cb_1_2', name: 'Dual Lever', tier: 2, cost: 230, description: '+30% Reload Speed', statBoosts: { attackSpeed: 0.3 } },
        { id: 'cb_1_3', name: 'Repeating Arbalest', tier: 3, cost: 580, description: 'Fires bursts of 3 heavy bolts', statBoosts: { damage: 18, attackSpeed: 0.4 } },
        { id: 'cb_1_4', name: 'Siege Crossbow', tier: 4, cost: 1400, description: 'Bolts pierce 10 targets with micro-explosions', statBoosts: { damage: 45, pierce: 6 } },
        { id: 'cb_1_5', name: 'Ballistic Cannonade', tier: 5, cost: 3900, description: 'Armor-shattering harpoons pin enemies to the ground', statBoosts: { damage: 130, pierce: 12 } }
      ],
      [
        { id: 'cb_2_1', name: 'Tungsten Tips', tier: 1, cost: 130, description: 'Completely ignores enemy armor', statBoosts: { damage: 10 } },
        { id: 'cb_2_2', name: 'Scatter Bolts', tier: 2, cost: 260, description: 'Splinters into shrapnel upon hitting first target', statBoosts: { pierce: 2, splashRadius: 30 } },
        { id: 'cb_2_3', name: 'Armor Smasher', tier: 3, cost: 620, description: 'Deals 2.5x damage against Dark Knights', statBoosts: { damage: 26 } },
        { id: 'cb_2_4', name: 'Piercing Lance', tier: 4, cost: 1550, description: 'Passes through 15 standard enemies', statBoosts: { damage: 55, pierce: 15 } },
        { id: 'cb_2_5', name: 'Doomsday Arbalest', tier: 5, cost: 4200, description: 'Massive depleted mythril enchanted bolts', statBoosts: { damage: 160, pierce: 25 } }
      ],
      [
        { id: 'cb_3_1', name: 'Sniper Scope', tier: 1, cost: 110, description: '+40 Range', statBoosts: { range: 40 } },
        { id: 'cb_3_2', name: 'Thermal Sight', tier: 2, cost: 210, description: 'Detects stealth creeps & extra damage', statBoosts: { camoDetection: true, range: 25 } },
        { id: 'cb_3_3', name: 'Eagle Eye', tier: 3, cost: 550, description: 'Critical strike chance +35%', statBoosts: { damage: 22, range: 35 } },
        { id: 'cb_3_4', name: 'Overwatch', tier: 4, cost: 1350, description: 'Active Ability: Overwatch - global targeting for 8s', statBoosts: { damage: 48 }, grantsAbility: { id: 'cb_overwatch', name: 'Overwatch', description: 'Global targeting with guaranteed crits for 8s', cooldown: 30, icon: '👁️' } },
        { id: 'cb_3_5', name: 'Godseye Sentinel', tier: 5, cost: 3800, description: 'One-shots non-boss creeps under 200 HP', statBoosts: { range: 250, damage: 140 } }
      ]
    ]
  },

  ranger_elf: {
    id: 'ranger_elf',
    name: 'Ranger Elf',
    title: 'Sylvan Scout',
    class: 'ranged',
    faction: 'sylvan',
    race: 'elf',
    rarity: 'epic',
    baseCost: 440,
    description: 'Swift forest scout. Natural Camo Detection, ultra-rapid draw rate, and nature poison.',
    color: '#16a34a',
    accentColor: '#14532d',
    icon: '🧝',
    baseStats: {
      range: 160,
      damage: 32,
      attackSpeed: 2.2,
      pierce: 2,
      damageType: 'physical',
      camoDetection: true,
      projectileSpeed: 600,
    },
    upgradePaths: [
      [
        { id: 're_1_1', name: 'Windrunner Bow', tier: 1, cost: 210, description: '+30% Attack Speed', statBoosts: { attackSpeed: 0.6 } },
        { id: 're_1_2', name: 'Split Shot', tier: 2, cost: 390, description: 'Fires at 2 separate targets simultaneously', statBoosts: { attackSpeed: 0.4, damage: 8 } },
        { id: 're_1_3', name: 'Gale Barrage', tier: 3, cost: 920, description: 'Fires 4 enchanted arrows with every attack', statBoosts: { attackSpeed: 0.8, damage: 20 } },
        { id: 're_1_4', name: 'Tempest Archer', tier: 4, cost: 2100, description: 'Wind gusts push small creeps back on track', statBoosts: { damage: 45, attackSpeed: 1.0 } },
        { id: 're_1_5', name: 'Storm of the Ancient Grove', tier: 5, cost: 5500, description: 'Fires relentless piercing mystical arrows', statBoosts: { damage: 130, attackSpeed: 1.8 } }
      ],
      [
        { id: 're_2_1', name: 'Viper Venom', tier: 1, cost: 220, description: 'Inflicts stacking poison DoT', statBoosts: { damage: 12 } },
        { id: 're_2_2', name: 'Entangling Vines', tier: 2, cost: 420, description: 'Roots target for 1.5s', statBoosts: { slowEffect: { multiplier: 0.5, duration: 2.0 } } },
        { id: 're_2_3', name: 'Nature Wrath', tier: 3, cost: 980, description: 'Roots spread to nearby creeps when target dies', statBoosts: { damage: 35, splashRadius: 35 } },
        { id: 're_2_4', name: 'Sylvan Curse', tier: 4, cost: 2250, description: 'Poisoned enemies take +40% bonus damage', statBoosts: { damage: 70 } },
        { id: 're_2_5', name: 'Heart of the Forest Avatar', tier: 5, cost: 5800, description: 'Roots throttle the path and poison dissolves armor', statBoosts: { damage: 190, splashRadius: 60 } }
      ],
      [
        { id: 're_3_1', name: 'Forest Camouflage', tier: 1, cost: 190, description: '+35 Range & allies gain Camo detection', statBoosts: { range: 35 } },
        { id: 're_3_2', name: 'Trueshot Aura', tier: 2, cost: 360, description: '+20% Range to all ranged towers nearby', statBoosts: { range: 30, damage: 10 } },
        { id: 're_3_3', name: 'Fey Guidance', tier: 3, cost: 890, description: 'Arrows never miss and bypass obstacle line of sight', statBoosts: { range: 45, damage: 30 } },
        { id: 're_3_4', name: 'Call of the Wild', tier: 4, cost: 2050, description: 'Active Ability: Summons a pack of spectral wolves', statBoosts: { damage: 65 }, grantsAbility: { id: 're_wolves', name: 'Spirit Wolves', description: 'Summons spirit wolves clearing track', cooldown: 35, icon: '🐺' } },
        { id: 're_3_5', name: 'Elven High Ranger', tier: 5, cost: 5400, description: 'Grants all friendly ranged units piercing True damage', statBoosts: { damage: 175, range: 60 } }
      ]
    ]
  },

  elven_sniper: {
    id: 'elven_sniper',
    name: 'Elven Sniper',
    title: 'Shadow Ghosthunter',
    class: 'ranged',
    faction: 'sylvan',
    race: 'elf',
    rarity: 'legendary',
    baseCost: 980,
    description: 'Supreme marksman with unlimited global range. Instantly terminates high-threat enemies from anywhere.',
    color: '#0d9488',
    accentColor: '#115e59',
    icon: '🔭',
    baseStats: {
      range: 9999,
      damage: 180,
      attackSpeed: 0.45,
      pierce: 1,
      damageType: 'true',
      camoDetection: true,
      projectileSpeed: 1500,
    },
    upgradePaths: [
      [
        { id: 'es_1_1', name: 'Depleted Mythril Round', tier: 1, cost: 450, description: '+60 Damage', statBoosts: { damage: 60 } },
        { id: 'es_1_2', name: 'Headshot Mastery', tier: 2, cost: 850, description: 'Deals 2.5x critical hit on strong targets', statBoosts: { damage: 90 } },
        { id: 'es_1_3', name: 'Railgun Caliber', tier: 3, cost: 2100, description: 'Shot pierces through 4 targets', statBoosts: { damage: 160, pierce: 3 } },
        { id: 'es_1_4', name: 'Annihilation Bullet', tier: 4, cost: 4800, description: 'Insta-kills non-boss enemy under 600 HP', statBoosts: { damage: 350 } },
        { id: 'es_1_5', name: 'Godslayer Apex', tier: 5, cost: 12500, description: 'Devastating shots deal 2,500 True damage to Bosses', statBoosts: { damage: 950 } }
      ],
      [
        { id: 'es_2_1', name: 'Speed Loader', tier: 1, cost: 420, description: '+35% Firing Speed', statBoosts: { attackSpeed: 0.2 } },
        { id: 'es_2_2', name: 'Semi-Auto Mech', tier: 2, cost: 800, description: 'Doubles base attack speed', statBoosts: { attackSpeed: 0.35 } },
        { id: 'es_2_3', name: 'Suppressive Fire', tier: 3, cost: 1950, description: 'Stuns hit targets for 1 second', statBoosts: { damage: 80, attackSpeed: 0.3 } },
        { id: 'es_2_4', name: 'Bouncing Shrapnel', tier: 4, cost: 4400, description: 'Bullet ricochets to 3 additional targets', statBoosts: { pierce: 3, damage: 140 } },
        { id: 'es_2_5', name: 'Elite Sniper Corps', tier: 5, cost: 11800, description: 'Rapid-fire explosive bullets with zero delay', statBoosts: { damage: 420, attackSpeed: 0.8 } }
      ],
      [
        { id: 'es_3_1', name: 'Spotter Scope', tier: 1, cost: 380, description: 'Increases attack speed of nearby towers by 15%', statBoosts: { damage: 40 } },
        { id: 'es_3_2', name: 'Supply Drop Request', tier: 2, cost: 780, description: 'Generates +80 Gold at end of each round', statBoosts: { goldPerWave: 80 } },
        { id: 'es_3_3', name: 'Supply Crate Master', tier: 3, cost: 1800, description: 'Generates +250 Gold per wave', statBoosts: { goldPerWave: 250, damage: 70 } },
        { id: 'es_3_4', name: 'Orbital Reconnaissance', tier: 4, cost: 4100, description: 'Active Ability: Supply drop of 600 Gold immediately', statBoosts: { damage: 150 }, grantsAbility: { id: 'es_supply', name: 'Royal Air Supply', description: 'Drops golden supply crate of 600 Gold', cooldown: 40, icon: '📦' } },
        { id: 'es_3_5', name: 'Grand Sovereign Overseer', tier: 5, cost: 11000, description: 'Generates 800 Gold/wave and coordinates all attacks', statBoosts: { goldPerWave: 800, damage: 400 } }
      ]
    ]
  },

  abyssal_harpooner: {
    id: 'abyssal_harpooner',
    name: 'Abyssal Harpooner',
    title: 'Merfolk Deep Hunter',
    class: 'ranged',
    faction: 'tideborne',
    race: 'merfolk',
    rarity: 'rare',
    baseCost: 230,
    description: 'Launches barbed tridents saturated in oceanic brine. Applies "Wet" status and reels in elusive enemies.',
    color: '#0891b2',
    accentColor: '#164e63',
    icon: '🔱',
    baseStats: {
      range: 155,
      damage: 26,
      attackSpeed: 1.2,
      pierce: 3,
      damageType: 'water',
      knockbackPower: 25,
      projectileSpeed: 620,
    },
    upgradePaths: [
      [
        { id: 'ah_1_1', name: 'Barbed Titanium Tines', tier: 1, cost: 120, description: '+8 Damage & +1 Pierce', statBoosts: { damage: 8, pierce: 1 } },
        { id: 'ah_1_2', name: 'Deep Sea Brine', tier: 2, cost: 240, description: 'Drenches creeps in corrosive salt brine', statBoosts: { damage: 14 } },
        { id: 'ah_1_3', name: 'Reeling Winch', tier: 3, cost: 600, description: 'Hooks lead creep and pulls it back 80 distance', statBoosts: { damage: 32, knockbackPower: 50 } },
        { id: 'ah_1_4', name: 'Leviathan Skewer', tier: 4, cost: 1450, description: 'Deals 2.5x damage against Bosses and large ogres', statBoosts: { damage: 75, pierce: 4 } },
        { id: 'ah_1_5', name: 'Neptune Impaler Sovereign', tier: 5, cost: 4100, description: 'Shoots colossal three-pronged divine tridents tearing columns of foes', statBoosts: { damage: 240, pierce: 12 } }
      ],
      [
        { id: 'ah_2_1', name: 'Whirlpool Netting', tier: 1, cost: 130, description: 'Nets slow creeps by 35% for 3s', statBoosts: { slowEffect: { multiplier: 0.65, duration: 3.0 } } },
        { id: 'ah_2_2', name: 'Tidal Splash Barbs', tier: 2, cost: 260, description: '+25 Water Splash Radius', statBoosts: { splashRadius: 25, damage: 10 } },
        { id: 'ah_2_3', name: 'Geyser Eruption', tier: 3, cost: 650, description: 'Impact causes geyser erupting underneath targets', statBoosts: { damage: 38, splashRadius: 35 } },
        { id: 'ah_2_4', name: 'Tsunami Harpoonade', tier: 4, cost: 1600, description: 'Launches waves washing entire rows back along the road', statBoosts: { damage: 85, knockbackPower: 80 } },
        { id: 'ah_2_5', name: 'Kraken Wrath Harpoon', tier: 5, cost: 4400, description: 'Kraken tentacles erupt from the water smashing all creeps', statBoosts: { damage: 260, splashRadius: 70 } }
      ],
      [
        { id: 'ah_3_1', name: 'Ocean Depth Sight', tier: 1, cost: 110, description: '+35 Range', statBoosts: { range: 35 } },
        { id: 'ah_3_2', name: 'Bioluminescent Flash', tier: 2, cost: 220, description: 'Reveals all Camo stealth units in a watery glow', statBoosts: { camoDetection: true, range: 25 } },
        { id: 'ah_3_3', name: 'Hydro-Current Volley', tier: 3, cost: 580, description: 'Fires 3 tridents simultaneously', statBoosts: { damage: 30, attackSpeed: 0.4 } },
        { id: 'ah_3_4', name: 'Riptide Vortex', tier: 4, cost: 1400, description: 'Active Ability: Creates whirlpool halting all enemies for 3s', statBoosts: { damage: 70 }, grantsAbility: { id: 'ah_riptide', name: 'Riptide Vortex', description: 'Halts and drenches all enemies in a swirling vortex for 3s', cooldown: 30, icon: '🌀' } },
        { id: 'ah_3_5', name: 'High Sea Admiral', tier: 5, cost: 3900, description: 'Commands all coastal waters; grants all ranged units wet drenching strikes', statBoosts: { damage: 210, range: 60 } }
      ]
    ]
  },

  // ==================== ARCANE CLASS ====================
  mage: {
    id: 'mage',
    name: 'Mage',
    title: 'Arcane Scholar',
    class: 'arcane',
    faction: 'arcane',
    race: 'human',
    rarity: 'rare',
    baseCost: 190,
    description: 'Weaves area-of-effect magical energy. Completely bypasses physical armor of Dark Knights and Golems.',
    color: '#8b5cf6',
    accentColor: '#6d28d9',
    icon: '🔮',
    baseStats: {
      range: 125,
      damage: 24,
      attackSpeed: 1.1,
      pierce: 3,
      damageType: 'magic',
      splashRadius: 35,
      projectileSpeed: 420,
    },
    upgradePaths: [
      [
        { id: 'mg_1_1', name: 'Fireball Spark', tier: 1, cost: 110, description: '+8 Damage & changes damage to Fire/Magic', statBoosts: { damage: 8, splashRadius: 10 } },
        { id: 'mg_1_2', name: 'Ignition Bloom', tier: 2, cost: 220, description: 'Sets struck enemies on fire', statBoosts: { damage: 14, splashRadius: 15 } },
        { id: 'mg_1_3', name: 'Pyromancer Core', tier: 3, cost: 560, description: 'Explosions trigger secondary fire blasts', statBoosts: { damage: 32, splashRadius: 25 } },
        { id: 'mg_1_4', name: 'Infernal Conflagration', tier: 4, cost: 1450, description: 'Fire melts enemy armor', statBoosts: { damage: 70, splashRadius: 35 } },
        { id: 'mg_1_5', name: 'Solar Flare Supernova', tier: 5, cost: 4100, description: 'Incinerates entire enemy clusters', statBoosts: { damage: 220, splashRadius: 60 } }
      ],
      [
        { id: 'mg_2_1', name: 'Arcane Focus', tier: 1, cost: 120, description: '+25 Range and +2 Pierce', statBoosts: { range: 25, pierce: 2 } },
        { id: 'mg_2_2', name: 'Mana Shimmer', tier: 2, cost: 240, description: 'Detects Camo & +2 targets', statBoosts: { camoDetection: true, pierce: 2 } },
        { id: 'mg_2_3', name: 'Arcane Chain Lightning', tier: 3, cost: 600, description: 'Magic bolts arc between 6 targets', statBoosts: { damage: 28, pierce: 3, chainCount: 4 } },
        { id: 'mg_2_4', name: 'Resonance Surge', tier: 4, cost: 1500, description: 'Every 3rd attack deals 3x damage', statBoosts: { damage: 65, attackSpeed: 0.3 } },
        { id: 'mg_2_5', name: 'Arch-Sorcery Singularity', tier: 5, cost: 4300, description: 'Black hole rift drags marching enemies', statBoosts: { damage: 200, splashRadius: 50, pierce: 8 } }
      ],
      [
        { id: 'mg_3_1', name: 'Chilled Touch', tier: 1, cost: 100, description: 'Slows targets by 30% for 2s', statBoosts: { slowEffect: { multiplier: 0.7, duration: 2.0 } } },
        { id: 'mg_3_2', name: 'Permafrost Ring', tier: 2, cost: 210, description: 'Slow affects all enemies in splash radius', statBoosts: { splashRadius: 20, damage: 6 } },
        { id: 'mg_3_3', name: 'Ice Lance', tier: 3, cost: 540, description: 'Frozen targets take 50% extra from Fire (Shatter Combo!)', statBoosts: { damage: 25, slowEffect: { multiplier: 0.5, duration: 3.0 } } },
        { id: 'mg_3_4', name: 'Glacial Prison', tier: 4, cost: 1380, description: 'Freezes targets solid for 2.5s', statBoosts: { damage: 55 } },
        { id: 'mg_3_5', name: 'Absolute Zero Vortex', tier: 5, cost: 3900, description: 'Freezes all non-boss creeps until shattered', statBoosts: { damage: 170, range: 45 } }
      ]
    ]
  },

  frost_witch: {
    id: 'frost_witch',
    name: 'Frost Witch',
    title: 'Cryomancer of the North',
    class: 'arcane',
    faction: 'sylvan',
    race: 'elf',
    rarity: 'rare',
    baseCost: 260,
    description: 'Ice sorceress specializing in crowd control, freezing creeps in place and enabling Shatter combos.',
    color: '#38bdf8',
    accentColor: '#0284c7',
    icon: '❄️',
    baseStats: {
      range: 135,
      damage: 18,
      attackSpeed: 1.2,
      pierce: 4,
      damageType: 'magic',
      slowEffect: { multiplier: 0.6, duration: 2.5 },
      splashRadius: 40,
    },
    upgradePaths: [
      [
        { id: 'fw_1_1', name: 'Frostbite', tier: 1, cost: 140, description: 'Slow increased to 50%', statBoosts: { damage: 6 } },
        { id: 'fw_1_2', name: 'Hoarfrost Blast', tier: 2, cost: 270, description: '+20 Splash Radius & +10 Damage', statBoosts: { damage: 10, splashRadius: 20 } },
        { id: 'fw_1_3', name: 'Flash Freeze', tier: 3, cost: 680, description: 'Freezes enemies solid for 2s', statBoosts: { damage: 24 } },
        { id: 'fw_1_4', name: 'Blizzard Tempest', tier: 4, cost: 1600, description: 'Continuous snowfall slows by 60%', statBoosts: { damage: 55, range: 30 } },
        { id: 'fw_1_5', name: 'Glacial Age Sovereign', tier: 5, cost: 4400, description: 'Freezes bosses and shatters minor creeps', statBoosts: { damage: 175, range: 50 } }
      ],
      [
        { id: 'fw_2_1', name: 'Ice Shard Volley', tier: 1, cost: 150, description: '+2 Pierce', statBoosts: { pierce: 2, damage: 8 } },
        { id: 'fw_2_2', name: 'Brittle Vulnerability', tier: 2, cost: 290, description: 'Frozen targets take +35% damage from all attacks', statBoosts: { damage: 14 } },
        { id: 'fw_2_3', name: 'Shatter Cascade', tier: 3, cost: 720, description: 'Fire hits on frozen targets trigger massive AoE Shatter', statBoosts: { damage: 32, splashRadius: 30 } },
        { id: 'fw_2_4', name: 'Frost Nova Spikes', tier: 4, cost: 1700, description: 'Impales 10 nearby foes', statBoosts: { damage: 75, pierce: 6 } },
        { id: 'fw_2_5', name: 'Crystal Avalanche', tier: 5, cost: 4600, description: 'Giant crystal avalanches deal massive crushing frost damage', statBoosts: { damage: 230, pierce: 10 } }
      ],
      [
        { id: 'fw_3_1', name: 'Winter Chill Aura', tier: 1, cost: 130, description: '+30 Range', statBoosts: { range: 30 } },
        { id: 'fw_3_2', name: 'Glacial Sight', tier: 2, cost: 250, description: 'Reveals stealth to all towers in chill radius', statBoosts: { camoDetection: true, range: 20 } },
        { id: 'fw_3_3', name: 'Hailstorm Sanctuary', tier: 3, cost: 650, description: 'Deflects 20% of incoming boss projectiles', statBoosts: { damage: 25 } },
        { id: 'fw_3_4', name: 'Deep Freeze Ritual', tier: 4, cost: 1550, description: 'Active Ability: Deep Freeze - stops all creeps for 4s', statBoosts: { damage: 60 }, grantsAbility: { id: 'fw_deep_freeze', name: 'Deep Freeze', description: 'Freezes all enemies across screen for 4s', cooldown: 40, icon: '🧊' } },
        { id: 'fw_3_5', name: 'Queen of the Tundra', tier: 5, cost: 4200, description: 'Turns the map into a frozen wasteland', statBoosts: { damage: 190, range: 60 } }
      ]
    ]
  },

  tide_caller: {
    id: 'tide_caller',
    name: 'Tide Caller',
    title: 'Hydromancer of the Deep',
    class: 'arcane',
    faction: 'tideborne',
    race: 'merfolk',
    rarity: 'rare',
    baseCost: 250,
    description: 'Channels oceanic torrents to drench enemies in surging water waves. Washes away armor and sets up deadly Electrocute Combos.',
    color: '#06b6d4',
    accentColor: '#0891b2',
    icon: '🌊',
    baseStats: {
      range: 140,
      damage: 28,
      attackSpeed: 1.1,
      pierce: 5,
      damageType: 'water',
      splashRadius: 45,
      knockbackPower: 30,
      projectileSpeed: 460,
    },
    upgradePaths: [
      [
        { id: 'tc_1_1', name: 'Crashing Wave', tier: 1, cost: 130, description: '+12 Water Damage & +15 Knockback', statBoosts: { damage: 12, knockbackPower: 15 } },
        { id: 'tc_1_2', name: 'Drenching Flood', tier: 2, cost: 260, description: 'Enemies remain Wet for 5s (takes 2.5x from Lightning)', statBoosts: { damage: 20, splashRadius: 15 } },
        { id: 'tc_1_3', name: 'Undertow Surge', tier: 3, cost: 640, description: 'Water rushes backward, pulling monsters away from exit', statBoosts: { damage: 45, knockbackPower: 45 } },
        { id: 'tc_1_4', name: 'Hydro Cannonade', tier: 4, cost: 1550, description: 'Continuous jet of pressurized water cutting through armor', statBoosts: { damage: 95, pierce: 8 } },
        { id: 'tc_1_5', name: 'Great Tidal Cataclysm', tier: 5, cost: 4300, description: 'Floods the entire battlefield with colossal tidal waves', statBoosts: { damage: 280, splashRadius: 80 } }
      ],
      [
        { id: 'tc_2_1', name: 'Soothing Spring', tier: 1, cost: 120, description: 'Heals nearby Barracks soldiers +25 HP per wave', statBoosts: { range: 20 } },
        { id: 'tc_2_2', name: 'Cleanse Ritual', tier: 2, cost: 250, description: 'Cleanses enemy shields and buffs', statBoosts: { damage: 15 } },
        { id: 'tc_2_3', name: 'Healing Mist', tier: 3, cost: 620, description: 'Restores +1 Castle Life every 2 waves', statBoosts: { range: 25, damage: 30 } },
        { id: 'tc_2_4', name: 'Sanctuary Geyser', tier: 4, cost: 1500, description: 'Erupts geysers under strongest creeps launching them in air', statBoosts: { damage: 80, splashRadius: 40 } },
        { id: 'tc_2_5', name: 'Fountain of Eternal Youth', tier: 5, cost: 4100, description: 'Restores 4 Castle Lives per wave and grants +35% attack speed to all water towers', statBoosts: { damage: 230, range: 60 } }
      ],
      [
        { id: 'tc_3_1', name: 'Riptide Current', tier: 1, cost: 110, description: '+30 Range and faster projectile wave', statBoosts: { range: 30, projectileSpeed: 120 } },
        { id: 'tc_3_2', name: 'Sonar Pulse', tier: 2, cost: 230, description: 'Sonar reveals all Camo creeps in water aura', statBoosts: { camoDetection: true, range: 20 } },
        { id: 'tc_3_3', name: 'Electrolyte Catalyst', tier: 3, cost: 590, description: 'Increases Electrocute combo damage by +50%', statBoosts: { damage: 35 } },
        { id: 'tc_3_4', name: 'Maelstrom Portal', tier: 4, cost: 1450, description: 'Active Ability: Maelstrom - drags all creeps into center vortex', statBoosts: { damage: 75 }, grantsAbility: { id: 'tc_maelstrom', name: 'Maelstrom Vortex', description: 'Drags all monsters into a spinning water vortex for 4s', cooldown: 35, icon: '🌊' } },
        { id: 'tc_3_5', name: 'Ocean Sovereign Apex', tier: 5, cost: 4000, description: 'Water elemental master summoning tidal tsunamis across all paths', statBoosts: { damage: 250, range: 70 } }
      ]
    ]
  },

  elf_druid: {
    id: 'elf_druid',
    name: 'Elf Druid',
    title: 'Keeper of the Ancient Grove',
    class: 'arcane',
    faction: 'sylvan',
    race: 'elf',
    rarity: 'epic',
    baseCost: 460,
    description: 'Binds nature spirits to entangle enemies with brambles, poison the earth, and buff adjacent towers.',
    color: '#059669',
    accentColor: '#065f46',
    icon: '🌿',
    baseStats: {
      range: 145,
      damage: 34,
      attackSpeed: 1.0,
      pierce: 5,
      damageType: 'magic',
      splashRadius: 40,
      camoDetection: true,
    },
    upgradePaths: [
      [
        { id: 'ed_1_1', name: 'Thorny Brambles', tier: 1, cost: 200, description: '+12 Damage & leaves thorns on track', statBoosts: { damage: 12 } },
        { id: 'ed_1_2', name: 'Creeping Vine Root', tier: 2, cost: 380, description: 'Roots up to 4 enemies in place for 2s', statBoosts: { pierce: 2, damage: 18 } },
        { id: 'ed_1_3', name: 'Grasp of Gaia', tier: 3, cost: 950, description: 'Giant tree trunks crush groups of monsters', statBoosts: { damage: 45, splashRadius: 25 } },
        { id: 'ed_1_4', name: 'Living Forest Guardians', tier: 4, cost: 2100, description: 'Spawns 2 Treant blockers onto the path', statBoosts: { damage: 85 } },
        { id: 'ed_1_5', name: 'Ancient of Lore Sovereign', tier: 5, cost: 5800, description: 'The entire battlefield sprouts crushing roots and healing springs', statBoosts: { damage: 240, splashRadius: 70 } }
      ],
      [
        { id: 'ed_2_1', name: 'Natural Fertilizer', tier: 1, cost: 180, description: '+15% Range & +10% Attack speed to adjacent towers', statBoosts: { range: 20 } },
        { id: 'ed_2_2', name: 'Sylvan Dew', tier: 2, cost: 360, description: 'Towers within range gain +1 Pierce', statBoosts: { range: 25 } },
        { id: 'ed_2_3', name: 'Oakheart Resurgence', tier: 3, cost: 900, description: 'Restores 1 Castle Life every 2 waves', statBoosts: { range: 30, damage: 30 } },
        { id: 'ed_2_4', name: 'Bounty of the Grove', tier: 4, cost: 2000, description: 'Generates +300 Gold per wave and heals castle', statBoosts: { goldPerWave: 300, damage: 60 } },
        { id: 'ed_2_5', name: 'Spirit of the World Tree', tier: 5, cost: 5400, description: 'All friendly towers gain +30% damage and regenerate 5 lives per wave', statBoosts: { damage: 180, goldPerWave: 600 } }
      ],
      [
        { id: 'ed_3_1', name: 'Spore Cloud', tier: 1, cost: 190, description: 'Toxic spores deal poison damage over time', statBoosts: { damage: 14 } },
        { id: 'ed_3_2', name: 'Pollen Blindness', tier: 2, cost: 370, description: 'Camo enemies are permanently revealed and slowed', statBoosts: { camoDetection: true, damage: 20 } },
        { id: 'ed_3_3', name: 'Swarm of Insects', tier: 3, cost: 920, description: 'Wasp swarm continuously tracks and stings lead creep', statBoosts: { damage: 40, attackSpeed: 0.4 } },
        { id: 'ed_3_4', name: 'Cyclone of Thorns', tier: 4, cost: 2150, description: 'Active Ability: Thrown cyclone sweeps 10 creeps backward on track', statBoosts: { damage: 90 }, grantsAbility: { id: 'ed_cyclone', name: 'Thorn Whirlwind', description: 'Blasts a whirlwind blowing creeps back 200 units', cooldown: 30, icon: '🌪️' } },
        { id: 'ed_3_5', name: 'Storm of Wrath Avatar', tier: 5, cost: 5600, description: 'Summons violent hurricanes of thorns tearing through armored waves', statBoosts: { damage: 260, pierce: 15 } }
      ]
    ]
  },

  archmage: {
    id: 'archmage',
    name: 'Archmage',
    title: 'Grand Magus of the Citadel',
    class: 'arcane',
    faction: 'arcane',
    race: 'human',
    rarity: 'legendary',
    baseCost: 1050,
    description: 'Legendary spellcaster wielding lightning, arcane meteors, and reality-bending portals.',
    color: '#a855f7',
    accentColor: '#7e22ce',
    icon: '⚡',
    baseStats: {
      range: 165,
      damage: 130,
      attackSpeed: 1.3,
      pierce: 6,
      damageType: 'lightning',
      chainCount: 5,
      splashRadius: 50,
      camoDetection: true,
      projectileSpeed: 600,
    },
    upgradePaths: [
      [
        { id: 'am_1_1', name: 'Grand Mana Reservoir', tier: 1, cost: 480, description: '+40 Damage', statBoosts: { damage: 40 } },
        { id: 'am_1_2', name: 'Plasma Orbs', tier: 2, cost: 920, description: 'Orbs orbit the tower and zap approaching enemies', statBoosts: { damage: 70, attackSpeed: 0.3 } },
        { id: 'am_1_3', name: 'Chain Thunderstorm', tier: 3, cost: 2300, description: 'Chain lightning bounces to 12 consecutive targets', statBoosts: { damage: 130, pierce: 6, chainCount: 4 } },
        { id: 'am_1_4', name: 'Cataclysmic Rift', tier: 4, cost: 5200, description: 'Rips dimensional rifts swallowing waves', statBoosts: { damage: 290, splashRadius: 40 } },
        { id: 'am_1_5', name: 'Meteor of the Cosmos', tier: 5, cost: 13500, description: 'Active Ability: Cosmic Meteor crashes down for massive area damage', statBoosts: { damage: 700, splashRadius: 80 }, grantsAbility: { id: 'am_meteor', name: 'Cosmic Meteor', description: 'Calls down a colossal meteor dealing 5,000 area damage', cooldown: 45, icon: '☄️' } }
      ],
      [
        { id: 'am_2_1', name: 'Prismatic Shield', tier: 1, cost: 450, description: '+20% Damage and +2 Pierce', statBoosts: { damage: 35, pierce: 2 } },
        { id: 'am_2_2', name: 'Time Dilation Field', tier: 2, cost: 880, description: 'Slows creeps in aura by 45%', statBoosts: { slowEffect: { multiplier: 0.55, duration: 3.0 } } },
        { id: 'am_2_3', name: 'Tri-Element Fusion', tier: 3, cost: 2200, description: 'Cycles Fire, Frost, and Lightning for continuous combos', statBoosts: { damage: 120 } },
        { id: 'am_2_4', name: 'Arcane Overcharge', tier: 4, cost: 5000, description: 'Nearby magic towers gain +40% attack speed & damage', statBoosts: { damage: 260 } },
        { id: 'am_2_5', name: 'Avatar of Eternity', tier: 5, cost: 13000, description: 'Channels raw ether; attacks pierce infinite targets', statBoosts: { damage: 680, pierce: 50 } }
      ],
      [
        { id: 'am_3_1', name: 'Astral Sight', tier: 1, cost: 420, description: '+50 Range', statBoosts: { range: 50 } },
        { id: 'am_3_2', name: 'Mana Font', tier: 2, cost: 820, description: 'Reduces cooldown of all abilities by 20%', statBoosts: { range: 30, damage: 30 } },
        { id: 'am_3_3', name: 'Teleport Warp', tier: 3, cost: 2050, description: 'Warps the lead enemy back 150 units on track every 8s', statBoosts: { damage: 100 } },
        { id: 'am_3_4', name: 'Ethereal Decimation', tier: 4, cost: 4700, description: 'Strikes 3 separate map lanes simultaneously', statBoosts: { damage: 240, attackSpeed: 0.4 } },
        { id: 'am_3_5', name: 'God of Magic', tier: 5, cost: 12500, description: 'Universal mastery over all magical schools', statBoosts: { damage: 650, range: 70 } }
      ]
    ]
  },

  // ==================== INFERNAL CLASS ====================
  imp_caller: {
    id: 'imp_caller',
    name: 'Imp Caller',
    title: 'Nether Imp Breeder',
    class: 'infernal',
    faction: 'infernal',
    race: 'demon',
    rarity: 'rare',
    baseCost: 220,
    description: 'Summons flying brimstone imps that swarm along the track, scratching and burning creeps.',
    color: '#f87171',
    accentColor: '#dc2626',
    icon: '😈',
    baseStats: {
      range: 130,
      damage: 16,
      attackSpeed: 1.6,
      pierce: 3,
      damageType: 'fire',
      projectileSpeed: 500,
    },
    upgradePaths: [
      [
        { id: 'ic_1_1', name: 'Flock of Imps', tier: 1, cost: 120, description: '+1 Imp in swarm and +4 damage', statBoosts: { damage: 4, pierce: 1 } },
        { id: 'ic_1_2', name: 'Searing Claws', tier: 2, cost: 240, description: 'Imps set creeps on fire for burn DoT', statBoosts: { damage: 8 } },
        { id: 'ic_1_3', name: 'Hellhound Companion', tier: 3, cost: 580, description: 'Summons a fiery hellhound patrolling the road', statBoosts: { damage: 24, pierce: 2 } },
        { id: 'ic_1_4', name: 'Gargoyle Vanguard', tier: 4, cost: 1400, description: 'Spawns 2 stone gargoyles that divebomb from the sky', statBoosts: { damage: 65 } },
        { id: 'ic_1_5', name: 'Pit of Pandemonium', tier: 5, cost: 3800, description: 'Hundreds of imps blacken the sky and strip all enemy resistances', statBoosts: { damage: 190, attackSpeed: 1.0 } }
      ],
      [
        { id: 'ic_2_1', name: 'Explosive Death', tier: 1, cost: 130, description: 'Imps explode on contact with high-tier foes', statBoosts: { damage: 6, splashRadius: 20 } },
        { id: 'ic_2_2', name: 'Volatile Brimstone', tier: 2, cost: 260, description: '+25 Splash Radius & +10 Damage', statBoosts: { damage: 10, splashRadius: 25 } },
        { id: 'ic_2_3', name: 'Lava Bombardment', tier: 3, cost: 620, description: 'Imps drop globes of molten magma melting armor', statBoosts: { damage: 28 } },
        { id: 'ic_2_4', name: 'Demonic Kamikaze', tier: 4, cost: 1550, description: 'Explosions deal 3x damage to armored Dark Knights', statBoosts: { damage: 70, splashRadius: 35 } },
        { id: 'ic_2_5', name: 'Superheated Hellfire Core', tier: 5, cost: 4200, description: 'Creates perpetual magma craters that vaporize incoming waves', statBoosts: { damage: 220, splashRadius: 60 } }
      ],
      [
        { id: 'ic_3_1', name: 'Dark Wings', tier: 1, cost: 110, description: '+35 Flight patrol range', statBoosts: { range: 35 } },
        { id: 'ic_3_2', name: 'Camo Hunter Imps', tier: 2, cost: 210, description: 'Imps hunt and reveal Camo / Stealth units', statBoosts: { camoDetection: true, range: 25 } },
        { id: 'ic_3_3', name: 'Soul Feast', tier: 3, cost: 550, description: 'Every 5 enemies slain grants +10 Gold', statBoosts: { goldPerWave: 80, damage: 18 } },
        { id: 'ic_3_4', name: 'Abyssal Swarm Command', tier: 4, cost: 1350, description: 'Active Ability: Directs 50 imps to divebomb the largest enemy on screen', statBoosts: { damage: 55 }, grantsAbility: { id: 'ic_swarm', name: 'Imp Swarm Attack', description: 'Directs massive swarm of imps onto lead enemy', cooldown: 25, icon: '🦇' } },
        { id: 'ic_3_5', name: 'Overlord of the Underworld', tier: 5, cost: 3900, description: 'Generates 500 Gold per wave and commands legions of nether drakes', statBoosts: { damage: 170, goldPerWave: 500 } }
      ]
    ]
  },

  demon_warlock: {
    id: 'demon_warlock',
    name: 'Demon Warlock',
    title: 'Hellfire Summoner',
    class: 'infernal',
    faction: 'infernal',
    race: 'demon',
    rarity: 'epic',
    baseCost: 520,
    description: 'Taps into dark forbidden arts. High True/Fire damage with risk-reward sacrifice mechanics.',
    color: '#ef4444',
    accentColor: '#b91c1c',
    icon: '🔥',
    baseStats: {
      range: 130,
      damage: 60,
      attackSpeed: 1.1,
      pierce: 3,
      damageType: 'fire',
      splashRadius: 35,
      projectileSpeed: 450,
    },
    upgradePaths: [
      [
        { id: 'dw_1_1', name: 'Hellfire Orbs', tier: 1, cost: 250, description: '+20 Fire damage', statBoosts: { damage: 20 } },
        { id: 'dw_1_2', name: 'Brimstone Conflagration', tier: 2, cost: 480, description: 'Ground burns for 4s where projectiles land', statBoosts: { damage: 35, splashRadius: 15 } },
        { id: 'dw_1_3', name: 'Soul Siphon', tier: 3, cost: 1100, description: 'Enemies slain grant +2 bonus gold', statBoosts: { damage: 70, goldPerWave: 150 } },
        { id: 'dw_1_4', name: 'Infernal Gate', tier: 4, cost: 2600, description: 'Spawns flying fire imps patrolling the road', statBoosts: { damage: 150 } },
        { id: 'dw_1_5', name: 'Avatar of the Abyss', tier: 5, cost: 6800, description: 'Melts all enemy armor into slag', statBoosts: { damage: 380, splashRadius: 60 } }
      ],
      [
        { id: 'dw_2_1', name: 'Dark Pact', tier: 1, cost: 240, description: 'Attacks deal True damage', statBoosts: { damage: 18 } },
        { id: 'dw_2_2', name: 'Curse of Frailty', tier: 2, cost: 460, description: 'Cursed enemies move 35% slower', statBoosts: { damage: 30 } },
        { id: 'dw_2_3', name: 'Blood Tithe', tier: 3, cost: 1050, description: 'Active Ability: Sacrifice 2 castle lives to gain 600 Gold immediately', statBoosts: { damage: 65 }, grantsAbility: { id: 'dw_pact', name: 'Blood Tithe', description: 'Sacrifices 2 Castle Lives to generate 600 Gold', cooldown: 35, icon: '🩸' } },
        { id: 'dw_2_4', name: 'Demon Possession', tier: 4, cost: 2500, description: 'Converts non-boss enemies under 20% HP into allied troops', statBoosts: { damage: 140 } },
        { id: 'dw_2_5', name: 'Lord of the Damned', tier: 5, cost: 6500, description: 'Enslaves fallen souls, creating marching armies of demon shadows', statBoosts: { damage: 360, attackSpeed: 0.5 } }
      ],
      [
        { id: 'dw_3_1', name: 'Nether Vision', tier: 1, cost: 220, description: 'Grants Camo detection & +30 Range', statBoosts: { camoDetection: true, range: 30 } },
        { id: 'dw_3_2', name: 'Chaos Bolt', tier: 2, cost: 430, description: 'Random chance to deal 4x damage', statBoosts: { damage: 32 } },
        { id: 'dw_3_3', name: 'Demonic Presence', tier: 3, cost: 980, description: 'Reduces cost of all adjacent Infernal towers by 20%', statBoosts: { range: 25, damage: 60 } },
        { id: 'dw_3_4', name: 'Abyssal Chains', tier: 4, cost: 2400, description: 'Hooks up to 4 strong enemies and drags them backward', statBoosts: { damage: 130, pierce: 4 } },
        { id: 'dw_3_5', name: 'Archdemon Sovereign', tier: 5, cost: 6300, description: 'Colossal True damage fire breath incinerates all tiers', statBoosts: { damage: 350, range: 60 } }
      ]
    ]
  },

  demon_lord: {
    id: 'demon_lord',
    name: 'Demon Lord',
    title: 'High Tyrant of Pandemonium',
    class: 'infernal',
    faction: 'infernal',
    race: 'demon',
    rarity: 'mythic',
    baseCost: 1600,
    description: 'The supreme demon monarch. Radiates apocalyptic hellfire aura, possesses boss enemies, and strikes with primordial True Chaos.',
    color: '#991b1b',
    accentColor: '#7f1d1d',
    icon: '👺',
    baseStats: {
      range: 170,
      damage: 260,
      attackSpeed: 1.2,
      pierce: 8,
      damageType: 'true',
      splashRadius: 65,
      camoDetection: true,
      projectileSpeed: 600,
    },
    upgradePaths: [
      [
        { id: 'dl_1_1', name: 'Nether Sovereign Reign', tier: 1, cost: 800, description: '+80 Damage', statBoosts: { damage: 80 } },
        { id: 'dl_1_2', name: 'Apocalyptic Fissure', tier: 2, cost: 1600, description: 'Splits open magma trenches along the track', statBoosts: { damage: 140, splashRadius: 25 } },
        { id: 'dl_1_3', name: 'Hellfire Cataclysm', tier: 3, cost: 3800, description: 'All burning creeps spread flames to nearby creeps', statBoosts: { damage: 280 } },
        { id: 'dl_1_4', name: 'Dominion of Fire', tier: 4, cost: 8500, description: 'Deals 3x damage against Bosses and Elites', statBoosts: { damage: 600, splashRadius: 40 } },
        { id: 'dl_1_5', name: 'Lord of the Burning Void', tier: 5, cost: 22000, description: 'Entire battlefield engulfed in permanent True Damage firestorm', statBoosts: { damage: 1500, splashRadius: 80 } }
      ],
      [
        { id: 'dl_2_1', name: 'Soul Feast Throne', tier: 1, cost: 750, description: 'Slain foes award double Gold', statBoosts: { goldPerWave: 200 } },
        { id: 'dl_2_2', name: 'Tormenting Chains', tier: 2, cost: 1500, description: 'Immobilizes 6 enemies permanently until destroyed', statBoosts: { damage: 120, pierce: 4 } },
        { id: 'dl_2_3', name: 'Grave Monarch', tier: 3, cost: 3600, description: 'Killed creeps rise as flaming spectral soldiers', statBoosts: { damage: 250 } },
        { id: 'dl_2_4', name: 'Reap the Damned', tier: 4, cost: 8000, description: 'Active Ability: Enslaves all creeps currently on screen to attack each other for 6s', statBoosts: { damage: 550 }, grantsAbility: { id: 'dl_enslave', name: 'Soul Enslavement', description: 'Enslaves all creeps to battle each other for 6s', cooldown: 50, icon: '💀' } },
        { id: 'dl_2_5', name: 'Absolute Dark Monarch', tier: 5, cost: 21000, description: 'Instantly executes any non-boss enemy entering range and absorbs their power', statBoosts: { damage: 1400, goldPerWave: 1000 } }
      ],
      [
        { id: 'dl_3_1', name: 'Void Eye', tier: 1, cost: 700, description: '+60 Range', statBoosts: { range: 60 } },
        { id: 'dl_3_2', name: 'Aura of Despair', tier: 2, cost: 1400, description: 'Enemies move 40% slower and have 0 Armor in range', statBoosts: { range: 40, damage: 100 } },
        { id: 'dl_3_3', name: 'Black Sun Eclipse', tier: 3, cost: 3400, description: 'Blinds all creeps, causing 50% of attacks to miss friendly soldiers', statBoosts: { damage: 220 } },
        { id: 'dl_3_4', name: 'Cosmic Singularity Gate', tier: 4, cost: 7800, description: 'Drags entire wave backward to spawn portal', statBoosts: { damage: 500, range: 60 } },
        { id: 'dl_3_5', name: 'Eternity Annihilator', tier: 5, cost: 20000, description: 'Strikes all lanes simultaneously with cosmic antimatter beams', statBoosts: { damage: 1300, range: 120 } }
      ]
    ]
  },

  // ==================== SIEGE & SUPPORT CLASS ====================
  catapult: {
    id: 'catapult',
    name: 'Catapult',
    title: 'Trebuchet Engine',
    class: 'siege',
    faction: 'solaris',
    race: 'human',
    rarity: 'common',
    baseCost: 145,
    description: 'Heavy artillery throwing giant boulders with massive area impact. Slow reload but devastating against tight hordes.',
    color: '#d97706',
    accentColor: '#92400e',
    icon: '☄️',
    baseStats: {
      range: 170,
      damage: 42,
      attackSpeed: 0.45,
      pierce: 8,
      damageType: 'physical',
      splashRadius: 55,
      projectileSpeed: 320,
    },
    upgradePaths: [
      [
        { id: 'cat_1_1', name: 'Heavy Granite Boulders', tier: 1, cost: 90, description: '+18 Damage & +10 Splash', statBoosts: { damage: 18, splashRadius: 10 } },
        { id: 'cat_1_2', name: 'Iron Core Shot', tier: 2, cost: 180, description: '+25 Damage & bonus vs Armored', statBoosts: { damage: 25 } },
        { id: 'cat_1_3', name: 'Explosive Gunpowder Shells', tier: 3, cost: 460, description: 'Adds explosive fire damage to boulder impact', statBoosts: { damage: 48, splashRadius: 20 } },
        { id: 'cat_1_4', name: 'Mega Trebuchet', tier: 4, cost: 1200, description: 'Launches colossal 500lb boulders stunning targets', statBoosts: { damage: 110, splashRadius: 35 } },
        { id: 'cat_1_5', name: 'Earthshaker Siege Cannon', tier: 5, cost: 3500, description: 'Artillery craters crack open the earth', statBoosts: { damage: 340, splashRadius: 60 } }
      ],
      [
        { id: 'cat_2_1', name: 'Counterweight Pulley', tier: 1, cost: 100, description: '+30% Attack Speed', statBoosts: { attackSpeed: 0.2 } },
        { id: 'cat_2_2', name: 'Dual Lever Mechanism', tier: 2, cost: 200, description: 'Cuts reload time in half', statBoosts: { attackSpeed: 0.3 } },
        { id: 'cat_2_3', name: 'Cluster Bomb Shells', tier: 3, cost: 500, description: 'Fractures into 6 smaller bomblets', statBoosts: { damage: 35, pierce: 6 } },
        { id: 'cat_2_4', name: 'Rapid Mortar Battery', tier: 4, cost: 1300, description: 'Fires 3 consecutive mortar rounds', statBoosts: { damage: 85, attackSpeed: 0.4 } },
        { id: 'cat_2_5', name: 'Ironstorm Battery', tier: 5, cost: 3800, description: 'Non-stop devastating bombardment of artillery', statBoosts: { damage: 260, attackSpeed: 0.6 } }
      ],
      [
        { id: 'cat_3_1', name: 'High Arc Trajectory', tier: 1, cost: 85, description: '+40 Range and shoots over obstacles', statBoosts: { range: 40 } },
        { id: 'cat_3_2', name: 'Flare Shells', tier: 2, cost: 170, description: 'Impact leaves illuminated zone revealing Camo', statBoosts: { camoDetection: true, range: 25 } },
        { id: 'cat_3_3', name: 'Tar Pitch Boulders', tier: 3, cost: 450, description: 'Covers track in burning tar that slows by 40%', statBoosts: { slowEffect: { multiplier: 0.6, duration: 4.0 }, damage: 30 } },
        { id: 'cat_3_4', name: 'Siege Commander Vision', tier: 4, cost: 1150, description: '+35% Range to all siege engines', statBoosts: { range: 60, damage: 70 } },
        { id: 'cat_3_5', name: 'Citadel Orbital Trebuchet', tier: 5, cost: 3400, description: 'Launches celestial burning meteors anywhere on map', statBoosts: { range: 200, damage: 280 } }
      ]
    ]
  },

  ballista: {
    id: 'ballista',
    name: 'Ballista',
    title: 'Heavy Spear Engine',
    class: 'siege',
    faction: 'mercenary',
    race: 'dwarf',
    rarity: 'rare',
    baseCost: 280,
    description: 'Launches high-tension steel spears in a straight piercing line through entire columns of enemies.',
    color: '#b45309',
    accentColor: '#78350f',
    icon: '🏹',
    baseStats: {
      range: 190,
      damage: 65,
      attackSpeed: 0.6,
      pierce: 12,
      damageType: 'physical',
      projectileSpeed: 750,
    },
    upgradePaths: [
      [
        { id: 'bal_1_1', name: 'Hardened Steel Harpoons', tier: 1, cost: 140, description: '+25 Damage & +4 Pierce', statBoosts: { damage: 25, pierce: 4 } },
        { id: 'bal_1_2', name: 'Barbed Quenched Tips', tier: 2, cost: 280, description: 'Causes bleed damage to all pierced targets', statBoosts: { damage: 35 } },
        { id: 'bal_1_3', name: 'Hydraulic Torsion Crank', tier: 3, cost: 700, description: '+40% Firing Speed', statBoosts: { attackSpeed: 0.3, damage: 45 } },
        { id: 'bal_1_4', name: 'Titan Harpoon Gun', tier: 4, cost: 1650, description: 'Harpoon pins up to 5 creeps to the earth for 2s', statBoosts: { damage: 110, pierce: 10 } },
        { id: 'bal_1_5', name: 'Colossus Impaler Cannon', tier: 5, cost: 4200, description: 'Fires gigantic railway spike lances that pierce infinite targets', statBoosts: { damage: 320, pierce: 40 } }
      ],
      [
        { id: 'bal_2_1', name: 'Armor Sunder Spears', tier: 1, cost: 150, description: 'Shreds 30% physical armor', statBoosts: { damage: 20 } },
        { id: 'bal_2_2', name: 'Twin Spear Rack', tier: 2, cost: 310, description: 'Fires 2 parallel spears every shot', statBoosts: { attackSpeed: 0.3, damage: 30 } },
        { id: 'bal_2_3', name: 'Explosive Spearheads', tier: 3, cost: 750, description: 'Spears explode as they pass through creeps', statBoosts: { damage: 55, splashRadius: 35 } },
        { id: 'bal_2_4', name: 'Gatling Ballista Turret', tier: 4, cost: 1800, description: 'Rapidly fires a chain-driven stream of spears', statBoosts: { attackSpeed: 0.8, damage: 95 } },
        { id: 'bal_2_5', name: 'Siege Master Dreadnought', tier: 5, cost: 4500, description: 'Automatic mechanical siege dreadnought wiping columns', statBoosts: { damage: 290, attackSpeed: 1.2 } }
      ],
      [
        { id: 'bal_3_1', name: 'Extended Guide Rail', tier: 1, cost: 130, description: '+40 Range and +150 Projectile Speed', statBoosts: { range: 40, projectileSpeed: 150 } },
        { id: 'bal_3_2', name: 'Spotter Beacon', tier: 2, cost: 260, description: 'Grants Camo detection & reveals hidden creeps to allies', statBoosts: { camoDetection: true, range: 25 } },
        { id: 'bal_3_3', name: 'Anti-Air Flak Bolts', tier: 3, cost: 680, description: 'Deals 3x damage against flying Wyverns and Drakes', statBoosts: { damage: 50, range: 35 } },
        { id: 'bal_3_4', name: 'Overwatch Intercept', tier: 4, cost: 1600, description: 'Active Ability: Fires 10 homing explosive harpoons at lead creeps', statBoosts: { damage: 100 }, grantsAbility: { id: 'bal_homing', name: 'Flak Barrage', description: 'Launches 10 homing spears at top threats', cooldown: 30, icon: '🎯' } },
        { id: 'bal_3_5', name: 'Grand Sovereign Railgun', tier: 5, cost: 4100, description: 'Map-wide electrified projectile tearing straight through all waves', statBoosts: { range: 150, damage: 310 } }
      ]
    ]
  },

  thunder_cannoneer: {
    id: 'thunder_cannoneer',
    name: 'Thunder Cannoneer',
    title: 'Stormforged Master Artificer',
    class: 'siege',
    faction: 'stormforged',
    race: 'dwarf',
    rarity: 'epic',
    baseCost: 460,
    description: 'Dwarven heavy lightning mortar launching high-voltage plasma shells that detonate and chain electricity to adjacent creeps.',
    color: '#818cf8',
    accentColor: '#4f46e5',
    icon: '⚡',
    baseStats: {
      range: 175,
      damage: 70,
      attackSpeed: 0.55,
      pierce: 8,
      damageType: 'lightning',
      chainCount: 5,
      splashRadius: 50,
      projectileSpeed: 380,
    },
    upgradePaths: [
      [
        { id: 'tc_c1_1', name: 'Tesla Shells', tier: 1, cost: 220, description: '+25 Lightning Damage', statBoosts: { damage: 25 } },
        { id: 'tc_c1_2', name: 'Overcharged Capacitor', tier: 2, cost: 440, description: 'Chains to +3 additional targets', statBoosts: { chainCount: 3, damage: 35 } },
        { id: 'tc_c1_3', name: 'Ball Lightning Mortar', tier: 3, cost: 1050, description: 'Shell hovers and zaps 5 times before exploding', statBoosts: { damage: 80, splashRadius: 20 } },
        { id: 'tc_c1_4', name: 'Gigawatt Rail-Mortar', tier: 4, cost: 2400, description: 'Instantly vaporizes non-boss enemies under 400 HP', statBoosts: { damage: 170, splashRadius: 35 } },
        { id: 'tc_c1_5', name: 'Storm God Megacannon', tier: 5, cost: 6200, description: 'Unleashes devastating apocalyptic lightning shockwaves across entire map', statBoosts: { damage: 450, chainCount: 12, splashRadius: 75 } }
      ],
      [
        { id: 'tc_c2_1', name: 'Steam-Powered Loader', tier: 1, cost: 200, description: '+30% Firing Speed', statBoosts: { attackSpeed: 0.25 } },
        { id: 'tc_c2_2', name: 'Twin Plasma Barrels', tier: 2, cost: 420, description: 'Fires 2 lightning shells per barrage', statBoosts: { attackSpeed: 0.35, damage: 30 } },
        { id: 'tc_c2_3', name: 'Galvanic Shrapnel', tier: 3, cost: 980, description: 'Shell fragments leave electrified minefield on the road', statBoosts: { damage: 65, splashRadius: 30 } },
        { id: 'tc_c2_4', name: 'Gatling Lightning Battery', tier: 4, cost: 2250, description: 'Continuous Gatling barrage of electric plasma bolts', statBoosts: { attackSpeed: 0.9, damage: 130 } },
        { id: 'tc_c2_5', name: 'Dwarven Sky Dominator', tier: 5, cost: 5800, description: 'Automatic battery fires non-stop high-frequency chain lightning', statBoosts: { attackSpeed: 1.5, damage: 380 } }
      ],
      [
        { id: 'tc_c3_1', name: 'High-Angle Mortar Mount', tier: 1, cost: 190, description: '+40 Range and shoots over obstacles', statBoosts: { range: 40 } },
        { id: 'tc_c3_2', name: 'Radar Ground Sensor', tier: 2, cost: 380, description: 'Detects Camo stealth and boosts range +30', statBoosts: { camoDetection: true, range: 30 } },
        { id: 'tc_c3_3', name: 'Electrocute Booster', tier: 3, cost: 900, description: 'Deals 3x damage to Wet/Drenched enemies', statBoosts: { damage: 55 } },
        { id: 'tc_c3_4', name: 'Ion Storm Orbital Call', tier: 4, cost: 2100, description: 'Active Ability: Calls down an ion lightning barrage across the screen', statBoosts: { damage: 120 }, grantsAbility: { id: 'tc_ion', name: 'Ion Storm', description: 'Calls massive ion lightning strikes stunning all creeps for 3s', cooldown: 35, icon: '⚡' } },
        { id: 'tc_c3_5', name: 'Master Artificer Grand Bastion', tier: 5, cost: 5500, description: 'Electrifies the entire map; all Stormforged towers gain +50% damage', statBoosts: { range: 80, damage: 340 } }
      ]
    ]
  },

  cleric: {
    id: 'cleric',
    name: 'Cleric',
    title: 'Sanctuary Priestess',
    class: 'support',
    faction: 'solaris',
    race: 'human',
    rarity: 'epic',
    baseCost: 380,
    description: 'Devout healer. Restores Castle Lives, cleanses debuffs, and blasts undead with radiant Holy Smite.',
    color: '#fde047',
    accentColor: '#ca8a04',
    icon: '⛪',
    baseStats: {
      range: 130,
      damage: 32,
      attackSpeed: 1.0,
      pierce: 4,
      damageType: 'holy',
      camoDetection: true,
    },
    upgradePaths: [
      [
        { id: 'cl_1_1', name: 'Holy Radiance', tier: 1, cost: 180, description: '+12 Holy Damage & smites Undead', statBoosts: { damage: 12 } },
        { id: 'cl_1_2', name: 'Purifying Light', tier: 2, cost: 350, description: 'Blinds creeps causing them to stumble backward', statBoosts: { damage: 22 } },
        { id: 'cl_1_3', name: 'Pillar of Consecration', tier: 3, cost: 850, description: 'Ground under Cleric glows, damaging passing monsters', statBoosts: { damage: 50, splashRadius: 40 } },
        { id: 'cl_1_4', name: 'Judgement of Solaris', tier: 4, cost: 2000, description: 'Instantly vaporizes Skeletons and lesser Wraiths', statBoosts: { damage: 110 } },
        { id: 'cl_1_5', name: 'High Inquisitor of the Sun', tier: 5, cost: 5200, description: 'Calls down perpetual orbital holy sunbeams that disintegrate evil', statBoosts: { damage: 310, splashRadius: 70 } }
      ],
      [
        { id: 'cl_2_1', name: 'Castle Life Mend', tier: 1, cost: 200, description: 'Restores +1 Castle Life at end of every wave', statBoosts: { range: 20 } },
        { id: 'cl_2_2', name: 'Sanctuary Ward', tier: 2, cost: 390, description: 'Creates a barrier absorbing up to 3 leaking monsters per wave', statBoosts: { range: 25 } },
        { id: 'cl_2_3', name: 'Mass Resurrection', tier: 3, cost: 950, description: 'Instantly revives all fallen Barracks soldiers in range with full HP', statBoosts: { range: 30, damage: 30 } },
        { id: 'cl_2_4', name: 'Grace of the Goddess', tier: 4, cost: 2200, description: 'Active Ability: Restores 8 Castle Lives and makes all soldiers invulnerable for 8s', statBoosts: { damage: 70 }, grantsAbility: { id: 'cl_divine_heal', name: 'Divine Restoration', description: 'Restores 8 Castle Lives immediately', cooldown: 60, icon: '💖' } },
        { id: 'cl_2_5', name: 'Saint of the Citadel', tier: 5, cost: 5600, description: 'Generates 5 Castle Lives per wave and buffs entire army armor by 50%', statBoosts: { damage: 180, range: 60 } }
      ],
      [
        { id: 'cl_3_1', name: 'Blessing of Might', tier: 1, cost: 170, description: '+15% Damage to all towers in aura', statBoosts: { range: 25 } },
        { id: 'cl_3_2', name: 'Holy Weaponry', tier: 2, cost: 340, description: 'Towers in aura deal Holy damage in addition to their own type', statBoosts: { range: 30 } },
        { id: 'cl_3_3', name: 'True Faith Zeal', tier: 3, cost: 880, description: '+25% Attack speed to all allied towers within range', statBoosts: { damage: 40, attackSpeed: 0.3 } },
        { id: 'cl_3_4', name: 'Martyrdom Chant', tier: 4, cost: 2100, description: 'When a soldier falls, it explodes in holy light dealing 500 damage', statBoosts: { damage: 95 } },
        { id: 'cl_3_5', name: 'Arch-Priestess Sovereign', tier: 5, cost: 5300, description: 'All friendly towers on screen gain +40% damage, Holy Pierce, and Camo vision', statBoosts: { damage: 250, range: 80 } }
      ]
    ]
  },

  alchemist: {
    id: 'alchemist',
    name: 'Alchemist',
    title: 'Transmutation Apothecary',
    class: 'support',
    faction: 'arcane',
    race: 'human',
    rarity: 'epic',
    baseCost: 390,
    description: 'Brews potent transmutation concoctions: corrosive acid against armored foes, buff brews for allies, and gold potions.',
    color: '#84cc16',
    accentColor: '#4d7c0f',
    icon: '🧪',
    baseStats: {
      range: 135,
      damage: 28,
      attackSpeed: 1.2,
      pierce: 6,
      damageType: 'magic',
      splashRadius: 40,
      goldPerWave: 60,
    },
    upgradePaths: [
      [
        { id: 'alc_1_1', name: 'Corrosive Acid', tier: 1, cost: 190, description: 'Acid dissolves 50% physical and magic armor', statBoosts: { damage: 12 } },
        { id: 'alc_1_2', name: 'Unstable Concoction', tier: 2, cost: 360, description: 'Acid flasks trigger volatile chain reactions', statBoosts: { damage: 24, splashRadius: 20 } },
        { id: 'alc_1_3', name: 'Toxic Catalyst', tier: 3, cost: 890, description: 'Acid DoT melts high-HP Orcs and Dark Knights', statBoosts: { damage: 55, splashRadius: 30 } },
        { id: 'alc_1_4', name: 'Lead to Gold Transmute', tier: 4, cost: 2100, description: 'Turns 10 non-boss enemies per wave directly into 50 Gold each', statBoosts: { goldPerWave: 350, damage: 100 } },
        { id: 'alc_1_5', name: 'Philosophers Stone Master', tier: 5, cost: 5500, description: 'Generates 1,200 Gold per wave and permanently transmutes metal monsters', statBoosts: { damage: 280, goldPerWave: 1200 } }
      ],
      [
        { id: 'alc_2_1', name: 'Berserker Brew', tier: 1, cost: 180, description: 'Throws strength potion buffing nearest tower +20% damage', statBoosts: { range: 20 } },
        { id: 'alc_2_2', name: 'Elixir of Haste', tier: 2, cost: 340, description: 'Buffed towers gain +30% attack speed', statBoosts: { range: 25 } },
        { id: 'alc_2_3', name: 'Potent Stimulant', tier: 3, cost: 850, description: 'Brews now buff up to 3 adjacent towers simultaneously', statBoosts: { range: 30, damage: 30 } },
        { id: 'alc_2_4', name: 'Permanent Brew', tier: 4, cost: 2300, description: 'Towers keep the stimulant buff permanently', statBoosts: { damage: 70 } },
        { id: 'alc_2_5', name: 'Total Transformation Sovereign', tier: 5, cost: 5800, description: 'Active Ability: Transforms 3 nearby towers into giant fire-breathing monsters for 15s', statBoosts: { damage: 220 }, grantsAbility: { id: 'alc_transform', name: 'Monster Transformation', description: 'Transforms 3 towers into monsters for 15s', cooldown: 45, icon: '🧪' } }
      ],
      [
        { id: 'alc_3_1', name: 'Sticky Glue Flask', tier: 1, cost: 170, description: 'Slows creeps in splash pool by 40%', statBoosts: { slowEffect: { multiplier: 0.6, duration: 3.0 } } },
        { id: 'alc_3_2', name: 'Smoke Bomb', tier: 2, cost: 330, description: 'Reveals all Camo creeps and blinds them', statBoosts: { camoDetection: true, range: 25 } },
        { id: 'alc_3_3', name: 'Gold Rust Potion', tier: 3, cost: 820, description: 'Enemies coated in rust take +30% damage from physical attacks', statBoosts: { damage: 45 } },
        { id: 'alc_3_4', name: 'Acidic Pool Master', tier: 4, cost: 1950, description: 'Covers entire road sections in permanent bubbling acid', statBoosts: { damage: 95, splashRadius: 50 } },
        { id: 'alc_3_5', name: 'Universal Solvent Apex', tier: 5, cost: 5200, description: 'Solvent dissolves all enemy shields, armor, and immunities completely', statBoosts: { damage: 260, splashRadius: 70 } }
      ]
    ]
  },

  bard: {
    id: 'bard',
    name: 'Bard',
    title: 'Minstrel of Valor',
    class: 'support',
    faction: 'mercenary',
    race: 'human',
    rarity: 'rare',
    baseCost: 210,
    description: 'Inspires nearby defensive towers with heroic melodies. Grants continuous attack speed and range buffs.',
    color: '#ec4899',
    accentColor: '#be185d',
    icon: '🪕',
    baseStats: {
      range: 135,
      damage: 6,
      attackSpeed: 1.0,
      pierce: 10,
      damageType: 'flash',
    },
    upgradePaths: [
      [
        { id: 'bd_1_1', name: 'Lively Tempo', tier: 1, cost: 120, description: '+12% Attack Speed to towers in aura', statBoosts: { range: 15 } },
        { id: 'bd_1_2', name: 'Song of Speed', tier: 2, cost: 240, description: 'Increases attack speed bonus to +25%', statBoosts: { range: 20 } },
        { id: 'bd_1_3', name: 'Anthem of the Realm', tier: 3, cost: 600, description: '+35% Attack Speed and +1 Pierce to affected towers', statBoosts: { range: 25, damage: 15 } },
        { id: 'bd_1_4', name: 'Frenzy Ballad', tier: 4, cost: 1450, description: 'Towers in aura have 20% chance to attack twice', statBoosts: { range: 30 } },
        { id: 'bd_1_5', name: 'Symphony of the Eternals', tier: 5, cost: 4100, description: 'All towers in match gain +40% attack speed permanently', statBoosts: { range: 80, damage: 50 } }
      ],
      [
        { id: 'bd_2_1', name: 'Dissonant Chord', tier: 1, cost: 110, description: 'Music pulses deal damage and slow by 20%', statBoosts: { damage: 12 } },
        { id: 'bd_2_2', name: 'Stunning Crescendo', tier: 2, cost: 230, description: 'Pulses periodically stun marching enemies for 1s', statBoosts: { damage: 22 } },
        { id: 'bd_2_3', name: 'Harmonic Resonance', tier: 3, cost: 580, description: 'Damages enemies based on buffed towers count', statBoosts: { damage: 45, splashRadius: 40 } },
        { id: 'bd_2_4', name: 'Siren Lullaby', tier: 4, cost: 1400, description: 'Enemies march backwards for 2 seconds', statBoosts: { damage: 90 } },
        { id: 'bd_2_5', name: 'Requiem of Ruin', tier: 5, cost: 3900, description: 'Plays catastrophic death ballad shattering waves', statBoosts: { damage: 240, splashRadius: 70 } }
      ],
      [
        { id: 'bd_3_1', name: 'Wide Acoustic Horn', tier: 1, cost: 100, description: '+35 Range radius', statBoosts: { range: 35 } },
        { id: 'bd_3_2', name: 'Inspiring Ballad', tier: 2, cost: 210, description: '+15% Gold earned from enemies in radius', statBoosts: { range: 25, goldPerWave: 40 } },
        { id: 'bd_3_3', name: 'Royal Patronage', tier: 3, cost: 550, description: 'Generates +120 Gold at end of each round', statBoosts: { goldPerWave: 120 } },
        { id: 'bd_3_4', name: 'Heroic Epic', tier: 4, cost: 1350, description: 'Hero units level up twice as fast in aura', statBoosts: { range: 40 } },
        { id: 'bd_3_5', name: 'Court Minstrel Legend', tier: 5, cost: 3700, description: 'Generates 400 Gold/wave and reduces cooldowns', statBoosts: { range: 60, goldPerWave: 400 } }
      ]
    ]
  },

  gold_merchant: {
    id: 'gold_merchant',
    name: 'Gold Merchant',
    title: 'Trade Guild Caravan',
    class: 'support',
    faction: 'mercenary',
    race: 'human',
    rarity: 'rare',
    baseCost: 280,
    description: 'Economic support tower. Generates Gold at the end of each wave and discounts nearby tower purchases.',
    color: '#eab308',
    accentColor: '#a16207',
    icon: '💰',
    baseStats: {
      range: 110,
      damage: 0,
      attackSpeed: 0,
      pierce: 0,
      damageType: 'physical',
      goldPerWave: 80,
    },
    upgradePaths: [
      [
        { id: 'gm_1_1', name: 'Bigger Caravan', tier: 1, cost: 150, description: '+40 Gold generated per wave', statBoosts: { goldPerWave: 40 } },
        { id: 'gm_1_2', name: 'Silk Route Cart', tier: 2, cost: 300, description: '+90 Gold generated per wave', statBoosts: { goldPerWave: 90 } },
        { id: 'gm_1_3', name: 'Trading Outpost', tier: 3, cost: 750, description: '+220 Gold per wave & 10% buy discount', statBoosts: { goldPerWave: 220 } },
        { id: 'gm_1_4', name: 'Bank of Eternia', tier: 4, cost: 1800, description: '+550 Gold generated per wave', statBoosts: { goldPerWave: 550 } },
        { id: 'gm_1_5', name: 'Royal Treasury Vault', tier: 5, cost: 4800, description: '+1,500 Gold per wave and auto-collects all rewards', statBoosts: { goldPerWave: 1500 } }
      ],
      [
        { id: 'gm_2_1', name: 'Tax Collector', tier: 1, cost: 140, description: '+1 Gold for every 5 enemies killed in range', statBoosts: { range: 25 } },
        { id: 'gm_2_2', name: 'Bribery', tier: 2, cost: 280, description: 'Weakens enemy armor by 15%', statBoosts: { range: 30 } },
        { id: 'gm_2_3', name: 'Smuggler Port', tier: 3, cost: 700, description: 'Active Ability: Gain 400 Gold on demand', statBoosts: { range: 20 }, grantsAbility: { id: 'gm_cash', name: 'Smuggler Bounty', description: 'Instantly grants 400 Gold', cooldown: 30, icon: '💎' } },
        { id: 'gm_2_4', name: 'Black Market Syndicate', tier: 4, cost: 1750, description: 'Cash In ability now grants 1,200 Gold', statBoosts: { range: 35 } },
        { id: 'gm_2_5', name: 'World Monopoly Trust', tier: 5, cost: 4600, description: 'Cash In grants 3,000 Gold and buffs all towers', statBoosts: { range: 50 } }
      ],
      [
        { id: 'gm_3_1', name: 'Guard Mercenaries', tier: 1, cost: 130, description: 'Hires 2 crossbow guards to defend the cart', statBoosts: { damage: 16, attackSpeed: 1.0, pierce: 2 } },
        { id: 'gm_3_2', name: 'Gilded Arrows', tier: 2, cost: 260, description: 'Mercenaries deal +15 damage and bonus vs elites', statBoosts: { damage: 15 } },
        { id: 'gm_3_3', name: 'Hired Heavy Knight', tier: 3, cost: 650, description: 'Deploys an armored knight on track', statBoosts: { damage: 35, pierce: 2 } },
        { id: 'gm_3_4', name: 'Private Army HQ', tier: 4, cost: 1650, description: 'Deploys squad of elite sellswords with stealth detection', statBoosts: { damage: 85, camoDetection: true } },
        { id: 'gm_3_5', name: 'Merchant Guild Fortress', tier: 5, cost: 4400, description: 'Converts into an impenetrable armed fortress with gold cannons', statBoosts: { damage: 240, range: 60 } }
      ]
    ]
  },

  tempest_siren: {
    id: 'tempest_siren',
    name: 'Tempest Siren',
    title: 'Voice of the Abyssal Depths',
    class: 'support',
    faction: 'tideborne',
    race: 'merfolk',
    rarity: 'legendary',
    baseCost: 920,
    description: 'Enchanting merfolk siren whose haunting oceanic melodies confuse, drown, and slow entire waves in swirling whirlpools.',
    color: '#0284c7',
    accentColor: '#0369a1',
    icon: '🧜‍♀️',
    baseStats: {
      range: 160,
      damage: 48,
      attackSpeed: 1.2,
      pierce: 8,
      damageType: 'water',
      splashRadius: 55,
      knockbackPower: 40,
      camoDetection: true,
    },
    upgradePaths: [
      [
        { id: 'ts_1_1', name: 'Tidal Aria', tier: 1, cost: 400, description: '+20 Water Damage & +20 Knockback', statBoosts: { damage: 20, knockbackPower: 20 } },
        { id: 'ts_1_2', name: 'Echoing Surf', tier: 2, cost: 800, description: 'Pulses drench all creeps in water', statBoosts: { damage: 35, splashRadius: 25 } },
        { id: 'ts_1_3', name: 'Maelstrom Song', tier: 3, cost: 1900, description: 'Whirlpools drag groups of creeps toward each other', statBoosts: { damage: 75 } },
        { id: 'ts_1_4', name: 'Tidal Wave Symphony', tier: 4, cost: 4200, description: 'Waves wash entire road segments backward', statBoosts: { damage: 160, knockbackPower: 70 } },
        { id: 'ts_1_5', name: 'Leviathan Anthem Sovereign', tier: 5, cost: 11000, description: 'Summons colossal ocean tsunamis sweeping all lanes simultaneously', statBoosts: { damage: 450, splashRadius: 90 } }
      ],
      [
        { id: 'ts_2_1', name: 'Siren Lure', tier: 1, cost: 380, description: 'Enemies march 30% slower due to enchanting song', statBoosts: { slowEffect: { multiplier: 0.7, duration: 3.0 } } },
        { id: 'ts_2_2', name: 'Mesmerizing Trance', tier: 2, cost: 750, description: 'Enemies occasionally turn around and walk backward', statBoosts: { damage: 30 } },
        { id: 'ts_2_3', name: 'Drowning Depth Curse', tier: 3, cost: 1800, description: 'Drenched enemies take +40% damage from all attacks', statBoosts: { damage: 65 } },
        { id: 'ts_2_4', name: 'Abyssal Geyser Burst', tier: 4, cost: 4000, description: 'Active Ability: Geysers launch all creeps on screen in the air, stunning them for 4s', statBoosts: { damage: 140 }, grantsAbility: { id: 'ts_geysers', name: 'Abyssal Geysers', description: 'Launches all creeps into the air for 4s stun', cooldown: 35, icon: '🌊' } },
        { id: 'ts_2_5', name: 'Queen of the Seven Seas', tier: 5, cost: 10500, description: 'Permanently entrances creeps entering range; drowns minor creeps instantly', statBoosts: { damage: 420, range: 60 } }
      ],
      [
        { id: 'ts_3_1', name: 'Bioluminescent Resonance', tier: 1, cost: 350, description: '+40 Range and reveals all stealth', statBoosts: { range: 40, camoDetection: true } },
        { id: 'ts_3_2', name: 'Oceanic Blessing', tier: 2, cost: 700, description: 'All friendly towers gain +20% attack speed and +1 Pierce', statBoosts: { range: 30 } },
        { id: 'ts_3_3', name: 'Pearl of the Deep', tier: 3, cost: 1700, description: 'Generates +300 Gold per wave from dredged pearls', statBoosts: { goldPerWave: 300, damage: 50 } },
        { id: 'ts_3_4', name: 'High Tide Command', tier: 4, cost: 3800, description: 'Reduces cooldown of all abilities by 25% and heals castle +3 lives', statBoosts: { range: 40, damage: 120 } },
        { id: 'ts_3_5', name: 'Voice of Eternity', tier: 5, cost: 10000, description: 'Echoes across reality; triples attack speed of all allied units for 10s', statBoosts: { damage: 380, range: 70 } }
      ]
    ]
  },

  dragon_tamer: {
    id: 'dragon_tamer',
    name: 'Dragon Tamer',
    title: 'Wyrmlord of the Peak',
    class: 'siege',
    faction: 'mercenary',
    race: 'beast',
    rarity: 'mythic',
    baseCost: 1550,
    description: 'Commands a massive red dragon that circles the sky and unleashes blazing fire breath runs across the entire track.',
    color: '#ea580c',
    accentColor: '#9a3412',
    icon: '🐉',
    baseStats: {
      range: 220,
      damage: 160,
      attackSpeed: 1.0,
      pierce: 10,
      damageType: 'fire',
      splashRadius: 60,
      camoDetection: true,
      projectileSpeed: 550,
    },
    upgradePaths: [
      [
        { id: 'dt_1_1', name: 'Blazing Breath', tier: 1, cost: 650, description: '+60 Fire Damage', statBoosts: { damage: 60 } },
        { id: 'dt_1_2', name: 'Napalm Breath', tier: 2, cost: 1350, description: 'Leaves track engulfed in burning napalm for 5s', statBoosts: { damage: 110, splashRadius: 25 } },
        { id: 'dt_1_3', name: 'Inferno Flight Strafe', tier: 3, cost: 3200, description: 'Dragon performs strafing runs covering entire road segments', statBoosts: { damage: 220, pierce: 6 } },
        { id: 'dt_1_4', name: 'Dragon Tempest', tier: 4, cost: 7500, description: 'Wings whip up fiery tornados that burn and blow creeps backward', statBoosts: { damage: 480 } },
        { id: 'dt_1_5', name: 'Ancient Dragon Monarch', tier: 5, cost: 19000, description: 'Dragon grows into a colossal Elder Wyrm incinerating all lanes', statBoosts: { damage: 1200, splashRadius: 90 } }
      ],
      [
        { id: 'dt_2_1', name: 'Dragon Scale Armor', tier: 1, cost: 600, description: 'Nearby towers gain +20% damage resistance', statBoosts: { range: 30 } },
        { id: 'dt_2_2', name: 'Intimidating Roar', tier: 2, cost: 1250, description: 'Roar stuns all flying Wyverns and small creeps for 2s', statBoosts: { damage: 80 } },
        { id: 'dt_2_3', name: 'Drakon Clutch', tier: 3, cost: 3000, description: 'Hatches 2 baby dragon whelps that attack independently', statBoosts: { damage: 190, attackSpeed: 0.4 } },
        { id: 'dt_2_4', name: 'Dragon Broodmother', tier: 4, cost: 7000, description: 'Dragon whelps multiply to 6 and hunt down Bosses', statBoosts: { damage: 420 } },
        { id: 'dt_2_5', name: 'Flight of the Dragon Kings', tier: 5, cost: 18500, description: 'Active Ability: Calls an armada of 5 dragons executing an apocalyptic fire run', statBoosts: { damage: 1100 }, grantsAbility: { id: 'dt_armada', name: 'Dragon Armada', description: '5 dragons carpet bomb entire battlefield', cooldown: 50, icon: '🐲' } }
      ],
      [
        { id: 'dt_3_1', name: 'Apex Altitude', tier: 1, cost: 550, description: '+60 Range and detects all stealth', statBoosts: { range: 60, camoDetection: true } },
        { id: 'dt_3_2', name: 'Tail Whip Shockwave', tier: 2, cost: 1150, description: 'Landing creates shockwave knocking back ground creeps', statBoosts: { damage: 90, splashRadius: 30 } },
        { id: 'dt_3_3', name: 'Draconic Hoard', tier: 3, cost: 2800, description: 'Generates +350 Gold per wave from plundered monster loot', statBoosts: { goldPerWave: 350, damage: 150 } },
        { id: 'dt_3_4', name: 'Molten Meteor Breath', tier: 4, cost: 6800, description: 'Spits molten meteor rocks with high True damage pierce', statBoosts: { damage: 390, pierce: 15 } },
        { id: 'dt_3_5', name: 'World Breaker Ignis', tier: 5, cost: 18000, description: 'Flies across the entire map striking every enemy without range limit', statBoosts: { range: 9999, damage: 1000, goldPerWave: 800 } }
      ]
    ]
  },

  celestial_valkyrie: {
    id: 'celestial_valkyrie',
    name: 'Celestial Valkyrie',
    title: 'Hand of the Sun Queen',
    class: 'support',
    faction: 'solaris',
    race: 'human',
    rarity: 'mythic',
    baseCost: 1100,
    description: 'Supreme solar warrior descending from Elysium. Directs radiant solar lasers across battlefield lanes and grants divine invulnerability to the bastion.',
    color: '#f59e0b',
    accentColor: '#fbbf24',
    icon: '👼',
    baseStats: {
      range: 175,
      damage: 85,
      attackSpeed: 1.1,
      pierce: 8,
      damageType: 'flash',
      splashRadius: 35,
      camoDetection: true,
      projectileSpeed: 600,
    },
    upgradePaths: [
      [
        { id: 'cv_1_1', name: 'Radiant Lances', tier: 1, cost: 450, description: '+35 Damage & +2 Pierce', statBoosts: { damage: 35, pierce: 2 } },
        { id: 'cv_1_2', name: 'Sunburst Prism', tier: 2, cost: 950, description: 'Lances explode in blinding solar bursts', statBoosts: { damage: 60, splashRadius: 25 } },
        { id: 'cv_1_3', name: 'Corona Ray', tier: 3, cost: 2400, description: 'Continuous radiant beam shredding all enemy shields', statBoosts: { damage: 140, attackSpeed: 0.3 } },
        { id: 'cv_1_4', name: 'Dawn of Judgment', tier: 4, cost: 5800, description: 'Solar rays pierce 20 enemies with lingering burn', statBoosts: { damage: 320, pierce: 12 } },
        { id: 'cv_1_5', name: 'Wrath of the Heavens', tier: 5, cost: 16000, description: 'Active Ability: Calls down an apocalyptic orbital solar lance smiting all creeps', statBoosts: { damage: 850 }, grantsAbility: { id: 'valk_wrath', name: 'Wrath of Heavens', description: 'Orbital solar bombardment wipes whole screen', cooldown: 45, icon: '☀️' } }
      ],
      [
        { id: 'cv_2_1', name: 'Aegis Wings', tier: 1, cost: 400, description: '+25 Range for divine protection', statBoosts: { range: 25 } },
        { id: 'cv_2_2', name: 'Sacred Fortitude', tier: 2, cost: 850, description: 'Increases Castle Max Lives by +15 and heals 5 lives', statBoosts: { range: 20 } },
        { id: 'cv_2_3', name: 'Elysian Sanctuary', tier: 3, cost: 2100, description: 'Allied towers in range gain +20% attack speed and +15% damage', statBoosts: { range: 30, damage: 70 } },
        { id: 'cv_2_4', name: 'Divine Intervention', tier: 4, cost: 5200, description: 'Heals 2 Castle Lives at the end of each wave and shields allies', statBoosts: { range: 40, goldPerWave: 250 } },
        { id: 'cv_2_5', name: 'Ascended Seraphim', tier: 5, cost: 15500, description: 'Transforms into Archangel Astraea; radiates holy light destroying wraiths instantly', statBoosts: { damage: 750, range: 60 } }
      ],
      [
        { id: 'cv_3_1', name: 'True Sight', tier: 1, cost: 350, description: '+35 Range and permanently reveals camo', statBoosts: { range: 35, camoDetection: true } },
        { id: 'cv_3_2', name: 'Blinding Flash', tier: 2, cost: 750, description: 'Attacks stun creeps for 1.8 seconds', statBoosts: { damage: 45 } },
        { id: 'cv_3_3', name: 'Smite the Wicked', tier: 3, cost: 1900, description: 'Deals 2.5x damage against Undead, Wraiths, and Bosses', statBoosts: { damage: 130 } },
        { id: 'cv_3_4', name: 'Supernova Spear', tier: 4, cost: 5000, description: 'Spear causes miniature stellar supernovae on impact', statBoosts: { damage: 300, splashRadius: 40 } },
        { id: 'cv_3_5', name: 'Eternal Sun Sovereignty', tier: 5, cost: 15000, description: 'The sun never sets; attacks strike with True holy damage across the entire map', statBoosts: { range: 9999, damage: 800 } }
      ]
    ]
  },

  chronos_weaver: {
    id: 'chronos_weaver',
    name: 'Chronos Weaver',
    title: 'Architect of Spacetime',
    class: 'arcane',
    faction: 'arcane',
    race: 'golem',
    rarity: 'mythic',
    baseCost: 1250,
    description: 'Cosmic entity capable of bending the flow of time. Rewinds leaking enemies backwards along paths, freezes time in stasis, and accelerates towers.',
    color: '#8b5cf6',
    accentColor: '#6d28d9',
    icon: '⏳',
    baseStats: {
      range: 160,
      damage: 65,
      attackSpeed: 1.2,
      pierce: 6,
      damageType: 'magic',
      splashRadius: 40,
      knockbackPower: 45,
      camoDetection: true,
      projectileSpeed: 520,
    },
    upgradePaths: [
      [
        { id: 'cw_1_1', name: 'Deceleration Field', tier: 1, cost: 420, description: 'Slows creeps passing through aura by 30%', statBoosts: { range: 25 } },
        { id: 'cw_1_2', name: 'Time Dilation Snare', tier: 2, cost: 880, description: '+40 Magic Damage and extends slow duration', statBoosts: { damage: 40, splashRadius: 20 } },
        { id: 'cw_1_3', name: 'Graviton Vortex', tier: 3, cost: 2300, description: 'Vortexes pull creeps backward towards the entrance', statBoosts: { damage: 110, knockbackPower: 35 } },
        { id: 'cw_1_4', name: 'Chrono Rift', tier: 4, cost: 5600, description: 'Rifts rip through spacetime, dealing True damage over time', statBoosts: { damage: 290, pierce: 10 } },
        { id: 'cw_1_5', name: 'Temporal Stasis Singularity', tier: 5, cost: 17500, description: 'Active Ability: Freezes all enemies on screen in complete stasis for 5s and rewinds them 20% back', statBoosts: { damage: 780 }, grantsAbility: { id: 'chronos_stasis', name: 'Temporal Stasis', description: 'Stops time on entire map and rewinds enemies', cooldown: 45, icon: '⏸️' } }
      ],
      [
        { id: 'cw_2_1', name: 'Haste Weave', tier: 1, cost: 400, description: 'Nearby towers gain +15% attack speed', statBoosts: { range: 20 } },
        { id: 'cw_2_2', name: 'Time Loop Echo', tier: 2, cost: 850, description: 'Every 4th attack fires a duplicate time echo', statBoosts: { attackSpeed: 0.3, damage: 35 } },
        { id: 'cw_2_3', name: 'Paradox Burst', tier: 3, cost: 2200, description: 'Collapsing timelines trigger cascading explosions', statBoosts: { damage: 120, splashRadius: 30 } },
        { id: 'cw_2_4', name: 'Future Echoes', tier: 4, cost: 5400, description: 'Towers in aura fire attacks from their future self (+35% attack speed)', statBoosts: { damage: 280, range: 40 } },
        { id: 'cw_2_5', name: 'Continuum Overload', tier: 5, cost: 16800, description: 'Overdrives the flow of time; allied towers attack 2.5x faster', statBoosts: { damage: 720, attackSpeed: 0.8 } }
      ],
      [
        { id: 'cw_3_1', name: 'Chrono Sight', tier: 1, cost: 350, description: '+40 Range and detects all stealth/camo creeps', statBoosts: { range: 40, camoDetection: true } },
        { id: 'cw_3_2', name: 'Phase Shift Quarrel', tier: 2, cost: 780, description: 'Bolts phase through armor and magical barriers', statBoosts: { damage: 50, pierce: 4 } },
        { id: 'cw_3_3', name: 'Tachyon Ray', tier: 3, cost: 2000, description: 'Fast tachyons hit targets instantly without travel time', statBoosts: { damage: 140, attackSpeed: 0.4 } },
        { id: 'cw_3_4', name: 'Reverse Entropy', tier: 4, cost: 5100, description: 'When lives are lost, rewinds castle lives back by 1 (max 5 per match)', statBoosts: { damage: 310, goldPerWave: 300 } },
        { id: 'cw_3_5', name: 'Grand Chronomaster', tier: 5, cost: 16500, description: 'Mastery over past, present, and future; erases lesser creeps from existence upon contact', statBoosts: { damage: 820, range: 60 } }
      ]
    ]
  }
};

import { EXPANSION_TOWERS } from './expansionTowers';
Object.assign(TOWERS_DATA, EXPANSION_TOWERS);

import { EXPANSION3_TOWERS } from './expansion3Towers';
Object.assign(TOWERS_DATA, EXPANSION3_TOWERS);

import { EXPANSION4_TOWERS } from './expansion4Towers';
Object.assign(TOWERS_DATA, EXPANSION4_TOWERS);

import { EXPANSION_5_TOWERS } from './expansion5Towers';
Object.assign(TOWERS_DATA, EXPANSION_5_TOWERS);

import { EXPANSION_6_TOWERS_MAP } from './expansion6Towers';
Object.assign(TOWERS_DATA, EXPANSION_6_TOWERS_MAP);

import { EXPANSION_7_TOWERS_MAP } from './expansion7Towers';
Object.assign(TOWERS_DATA, EXPANSION_7_TOWERS_MAP);




// Aliases for recipes & evolutions
TOWERS_DATA['ember_cannon'] = { ...TOWERS_DATA['catapult'], id: 'ember_cannon', name: 'Ember Cannon', icon: '💣' };
TOWERS_DATA['iron_golem'] = { ...TOWERS_DATA['runic_golem'], id: 'iron_golem', name: 'Iron Golem', icon: '🗿' };
TOWERS_DATA['necromancer'] = { ...TOWERS_DATA['demon_warlock'], id: 'necromancer', name: 'Necromancer', icon: '💀' };
TOWERS_DATA['sun_priestess'] = { ...TOWERS_DATA['cleric'], id: 'sun_priestess', name: 'Sun Priestess', icon: '☀️' };


