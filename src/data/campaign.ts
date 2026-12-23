import { CampaignChapter } from '../types/game';

export const CAMPAIGN_CHAPTERS: CampaignChapter[] = [
  // ==================== ACT I: THE GATHERING SHADOWS ====================
  {
    id: 'ch_01',
    chapterNumber: 1,
    actName: 'Act I: The Gathering Shadows',
    title: 'The Outskirts Patrol',
    mapId: 'kingdom_fields',
    description: 'Scouts report disorganized goblin bands testing the outer royal frontiers. Establish basic perimeter defenses.',
    recommendedLevel: 1,
    totalWaves: 10,
    startingGold: 650,
    prologueDialogues: [
      { speaker: 'Lord Commander Vance', avatar: '🛡️', side: 'left', text: 'Commander on deck! Keep your formations tight. Goblins are raiding peasant farms along the border.' },
      { speaker: 'Ranger Lyra', avatar: '🏹', side: 'left', text: 'Wind carries the stench of brimstone and greenblood. They march in numbers, but lack armor.' },
      { speaker: 'Lord Commander Vance', avatar: '🛡️', side: 'left', text: 'Deploy basic Barracks and Archers. Let them taste the steel of Eternia!' }
    ],
    victoryDialogues: [
      { speaker: 'Ranger Lyra', avatar: '🏹', side: 'left', text: 'The outskirts are secure. But these goblins carried branded iron medallions—someone is commanding them.' },
      { speaker: 'Lord Commander Vance', avatar: '🛡️', side: 'left', text: 'March toward the grain storehouses. We do not leave our subjects undefended.' }
    ],
    reward: { silver: 150, gems: 20, scrolls: 1 }
  },
  {
    id: 'ch_02',
    chapterNumber: 2,
    actName: 'Act I: The Gathering Shadows',
    title: 'Siege of the Granaries',
    mapId: 'kingdom_fields',
    description: 'Armored orcs and bone skeletons have joined the raid, seeking to starve the capital before winter.',
    recommendedLevel: 2,
    totalWaves: 12,
    startingGold: 700,
    prologueDialogues: [
      { speaker: 'Squire Arthur', avatar: '⚔️', side: 'left', text: 'Sire! The skeletons rise again even after our swords cleave them!' },
      { speaker: 'Queen Valora', avatar: '🔮', side: 'left', text: 'Skeletal frames fracture when struck, spilling vermin goblins. Use area arcane spells or heavy catapults to crush their bones.' },
      { speaker: 'Lord Commander Vance', avatar: '🛡️', side: 'left', text: 'Hold the roadway at all costs!' }
    ],
    victoryDialogues: [
      { speaker: 'Queen Valora', avatar: '🔮', side: 'left', text: 'The granaries stand unburned. The residual magic points toward the old Eastern Watchtower.' }
    ],
    reward: { silver: 200, gems: 25, scrolls: 1 }
  },
  {
    id: 'ch_03',
    chapterNumber: 3,
    actName: 'Act I: The Gathering Shadows',
    title: 'The Eastern Watchtower',
    mapId: 'royal_outpost',
    description: 'An abandoned stone redoubt overlooking the highway. Repel dark knights probing the citadel gate.',
    recommendedLevel: 3,
    totalWaves: 15,
    startingGold: 750,
    prologueDialogues: [
      { speaker: 'Lord Commander Vance', avatar: '🛡️', side: 'left', text: 'Heavily clad Dark Knights have been sighted! Ordinary arrows will bounce off their tempered plate.' },
      { speaker: 'Ranger Lyra', avatar: '🏹', side: 'left', text: 'Crossbowmen with armor-piercing bolts and Frost Witches will nullify their vanguard momentum.' }
    ],
    victoryDialogues: [
      { speaker: 'Squire Arthur', avatar: '⚔️', side: 'left', text: 'The ramparts are ours again! Look toward the crags—the mountain shakes!' },
      { speaker: 'Lord Commander Vance', avatar: '🛡️', side: 'left', text: 'Grendel has awakened. Sound the war horn!' }
    ],
    reward: { silver: 250, gems: 30, scrolls: 1 }
  },
  {
    id: 'ch_04',
    chapterNumber: 4,
    actName: 'Act I: The Gathering Shadows',
    title: 'Wrath of the Troll King',
    mapId: 'royal_outpost',
    description: 'The ancient Troll King Grendel marches to smash the fortress gates with colossal stone clubs.',
    recommendedLevel: 5,
    totalWaves: 20,
    startingGold: 850,
    bossInfo: {
      bossName: 'Troll King Grendel',
      bossTitle: 'Monarch of Crag & Club',
      bossIcon: '👑',
      introQuote: 'Puny stone men! Grendel smash your gates into gravel and feast on your banners!',
      heroResponse: 'Stand firm, soldiers of Eternia! Your shields are the bedrock of the realm!',
      threatLevel: 'CLASS IV TITAN'
    },
    prologueDialogues: [
      { speaker: 'Grendel the Troll King', avatar: '👑', side: 'right', text: 'ROOOAAARRR! Little flesh-worms build little towers! Grendel break all!' },
      { speaker: 'Lord Commander Vance', avatar: '🛡️', side: 'left', text: 'Form testudo shields! Focus fire on that monstrosity before he breaches our gates!' }
    ],
    victoryDialogues: [
      { speaker: 'Lord Commander Vance', avatar: '🛡️', side: 'left', text: 'The brute has fallen! The outskirts are liberated, but his dying whispers spoke of a rot in the Whispering Forest.' },
      { speaker: 'Queen Valora', avatar: '🔮', side: 'left', text: 'The ancient trees cry out in agony. We must march into the Sylvan lands immediately.' }
    ],
    reward: { silver: 500, gems: 80, scrolls: 2 }
  },

  // ==================== ACT II: THE BLIGHTED WOODLANDS ====================
  {
    id: 'ch_05',
    chapterNumber: 5,
    actName: 'Act II: The Blighted Woodlands',
    title: 'The Whispering Mist',
    mapId: 'whispering_forest',
    description: 'Enter the ancestral forest of the Elves. Shadow Rogues cloak themselves in the deep twilight mists.',
    recommendedLevel: 6,
    totalWaves: 15,
    startingGold: 750,
    prologueDialogues: [
      { speaker: 'Ranger Lyra', avatar: '🏹', side: 'left', text: 'Watch the shadows between the silverbarks. Rogues are moving through cloaked stealth.' },
      { speaker: 'Queen Valora', avatar: '🔮', side: 'left', text: 'Position Elven Snipers or Ranger Captains with hawk companions to reveal their presence.' }
    ],
    victoryDialogues: [
      { speaker: 'Ranger Lyra', avatar: '🏹', side: 'left', text: 'The mist recedes slightly, revealing dark roots choking the riverbeds.' }
    ],
    reward: { silver: 300, gems: 35, scrolls: 1 }
  },
  {
    id: 'ch_06',
    chapterNumber: 6,
    actName: 'Act II: The Blighted Woodlands',
    title: 'Canopy Ambush',
    mapId: 'whispering_forest',
    description: 'Enemies attack from twin river forks simultaneously. Coordinate defense on both northern and southern embankments.',
    recommendedLevel: 7,
    totalWaves: 16,
    startingGold: 800,
    prologueDialogues: [
      { speaker: 'Fallen Paladin Mordred', avatar: '⚔️', side: 'left', text: 'The smell of burnt sap and dark corruption... someone tore open an abyssal rift within the grove.' },
      { speaker: 'Lord Commander Vance', avatar: '🛡️', side: 'left', text: 'Deploy split defense lines. Do not let either river crossing fall!' }
    ],
    victoryDialogues: [
      { speaker: 'Fallen Paladin Mordred', avatar: '⚔️', side: 'left', text: 'Their line breaks. We advance deeper toward the heartwood sanctuary.' }
    ],
    reward: { silver: 350, gems: 40, scrolls: 1 }
  },
  {
    id: 'ch_07',
    chapterNumber: 7,
    actName: 'Act II: The Blighted Woodlands',
    title: 'Heartwood Sanctuary',
    mapId: 'sylvan_canopy',
    description: 'Defend the sacred glade against airborne wyverns and necromantic cultists attempting to defile the world tree.',
    recommendedLevel: 8,
    totalWaves: 18,
    startingGold: 850,
    prologueDialogues: [
      { speaker: 'Queen Valora', avatar: '🔮', side: 'left', text: 'Wyverns swoop above the treeline! Ground barricades cannot halt their flight!' },
      { speaker: 'Ranger Lyra', avatar: '🏹', side: 'left', text: 'Sky marksmen and ballistas primed! Bring those winged beasts down to earth!' }
    ],
    victoryDialogues: [
      { speaker: 'Queen Valora', avatar: '🔮', side: 'left', text: 'The sky is clear, but the ancient tree himself... he has been corrupted from within!' }
    ],
    reward: { silver: 400, gems: 45, scrolls: 1 }
  },
  {
    id: 'ch_08',
    chapterNumber: 8,
    actName: 'Act II: The Blighted Woodlands',
    title: 'The Blighted Ancient',
    mapId: 'sylvan_canopy',
    description: 'Yggdras, the venerable treant elder, has succumbed to abyssal blight. Sever his cursed roots to save the grove.',
    recommendedLevel: 10,
    totalWaves: 20,
    startingGold: 900,
    bossInfo: {
      bossName: 'Yggdras the Blighted Ancient',
      bossTitle: 'Corrupted Sovereign of the Canopy',
      bossIcon: '🌲',
      introQuote: 'The world burns... why should the forest survive? Return all flesh into ash and rot!',
      heroResponse: 'We shall purge the decay from your soul, noble guardian! Cleanse him with holy fire!',
      threatLevel: 'CLASS IV TITAN'
    },
    prologueDialogues: [
      { speaker: 'Yggdras', avatar: '🌲', side: 'right', text: 'FLESH LIES... METAL RUSTS... THE BLIGHT OFFERS EVERLASTING PEACE!' },
      { speaker: 'Fallen Paladin Mordred', avatar: '⚔️', side: 'left', text: 'Pity him not! Ignite his thick bark with Fire and Pyromancy, then shatter his petrified heart!' }
    ],
    victoryDialogues: [
      { speaker: 'Queen Valora', avatar: '🔮', side: 'left', text: 'The blight burns away! Yggdras slumbers in peace once more.' },
      { speaker: 'Shadow Prince Kaelen', avatar: '🗡️', side: 'left', text: 'A commendable victory. Yet as we speak, the Northern Frost Peaks have fallen silent under necrotic blizzards.' }
    ],
    reward: { silver: 600, gems: 100, scrolls: 2 }
  },

  // ==================== ACT III: THE FROSTPEAK SIEGE ====================
  {
    id: 'ch_09',
    chapterNumber: 9,
    actName: 'Act III: The Frostpeak Siege',
    title: 'Glacial Ascent',
    mapId: 'frozen_keep',
    description: 'Scale the treacherous howling cliffs of Mount Wintergarde. Armored revenants emerge from snowdrifts.',
    recommendedLevel: 11,
    totalWaves: 15,
    startingGold: 850,
    prologueDialogues: [
      { speaker: 'Shadow Prince Kaelen', avatar: '🗡️', side: 'left', text: 'Bitter cold slows the blood. Watch your flanks—the dead don’t shiver.' },
      { speaker: 'Lord Commander Vance', avatar: '🛡️', side: 'left', text: 'Bards, play a warm march! Keep the soldiers fighting fit!' }
    ],
    victoryDialogues: [
      { speaker: 'Lord Commander Vance', avatar: '🛡️', side: 'left', text: 'The vanguard reaches the frozen fortress plateau.' }
    ],
    reward: { silver: 450, gems: 50, scrolls: 1 }
  },
  {
    id: 'ch_10',
    chapterNumber: 10,
    actName: 'Act III: The Frostpeak Siege',
    title: 'Ramparts of Ice',
    mapId: 'frozen_keep',
    description: 'The outer walls of the fortress are encrusted with permafrost. Wraith phantoms float through solid rock.',
    recommendedLevel: 12,
    totalWaves: 18,
    startingGold: 900,
    prologueDialogues: [
      { speaker: 'Squire Arthur', avatar: '⚔️', side: 'left', text: 'My blade passed right through that ghostly specter! It did nothing!' },
      { speaker: 'Queen Valora', avatar: '🔮', side: 'left', text: 'Wraiths are ethereal. Only Arcane magic, Holy light, or True damage can rend their spirits!' }
    ],
    victoryDialogues: [
      { speaker: 'Queen Valora', avatar: '🔮', side: 'left', text: 'The spirits disperse into wailing wind.' }
    ],
    reward: { silver: 500, gems: 55, scrolls: 1 }
  },
  {
    id: 'ch_11',
    chapterNumber: 11,
    actName: 'Act III: The Frostpeak Siege',
    title: 'The Chasm Bridge',
    mapId: 'glacial_chasm',
    description: 'A perilous single bridge spanning a thousand-foot crevasse. Bottleneck enemy armies with artillery and barricades.',
    recommendedLevel: 13,
    totalWaves: 18,
    startingGold: 950,
    prologueDialogues: [
      { speaker: 'Lord Commander Vance', avatar: '🛡️', side: 'left', text: 'This chasm is an artilleryman’s paradise. Place Catapults and Ballistas at the overlook!' },
      { speaker: 'Fallen Paladin Mordred', avatar: '⚔️', side: 'left', text: 'Shieldbearer ogres lead the advance. Blast their shields into splinters!' }
    ],
    victoryDialogues: [
      { speaker: 'Lord Commander Vance', avatar: '🛡️', side: 'left', text: 'The bridge holds! The inner sanctum of Malakor lies just beyond the frozen gate.' }
    ],
    reward: { silver: 550, gems: 60, scrolls: 1 }
  },
  {
    id: 'ch_12',
    chapterNumber: 12,
    actName: 'Act III: The Frostpeak Siege',
    title: 'Citadel of Graves',
    mapId: 'glacial_chasm',
    description: 'Necromancers summon waves of skeletons to overwhelm your positions before their master reveals himself.',
    recommendedLevel: 14,
    totalWaves: 20,
    startingGold: 1000,
    prologueDialogues: [
      { speaker: 'Shadow Prince Kaelen', avatar: '🗡️', side: 'left', text: 'The air turns to black glass. Malakor draws on thousands of frozen souls.' },
      { speaker: 'Queen Valora', avatar: '🔮', side: 'left', text: 'Do not allow their necromancers to chant in rhythm. Strike them down with extreme prejudice!' }
    ],
    victoryDialogues: [
      { speaker: 'Queen Valora', avatar: '🔮', side: 'left', text: 'The runes of death begin to destabilize!' }
    ],
    reward: { silver: 600, gems: 65, scrolls: 1 }
  },
  {
    id: 'ch_13',
    chapterNumber: 13,
    actName: 'Act III: The Frostpeak Siege',
    title: 'The Frost Lich Sovereign',
    mapId: 'frozen_keep',
    description: 'Lich Lord Malakor rises from his crypt, wreathed in permafrost shielding and wielding forbidden cryomancy.',
    recommendedLevel: 15,
    totalWaves: 25,
    startingGold: 1100,
    bossInfo: {
      bossName: 'Lich Lord Malakor',
      bossTitle: 'Archon of the Frozen Crypt',
      bossIcon: '☠️',
      introQuote: 'Your kingdom is dust waiting for the frost. Breathe your last and take your place in my silent army.',
      heroResponse: 'Our fire will melt your cold throne, warlock! Break his frozen shield!',
      threatLevel: 'CLASS V APOCALYPSE'
    },
    prologueDialogues: [
      { speaker: 'Lich Lord Malakor', avatar: '☠️', side: 'right', text: 'Mortal warmth is an illusion. Feel the eternal silence of absolute zero!' },
      { speaker: 'Queen Valora', avatar: '🔮', side: 'left', text: 'Shatter his ice shell! Freeze him with Frost Witch and detonate with Meteor strike for massive Shatter damage!' }
    ],
    victoryDialogues: [
      { speaker: 'Queen Valora', avatar: '🔮', side: 'left', text: 'His phylactery is shattered! The blizzard ceases its relentless howl.' },
      { speaker: 'Fallen Paladin Mordred', avatar: '⚔️', side: 'left', text: 'Look south... the horizon glows blood crimson. The Hellgate has been unsealed!' }
    ],
    reward: { silver: 800, gems: 150, scrolls: 3 }
  },

  // ==================== ACT IV: DESCENT INTO INFERNUM ====================
  {
    id: 'ch_14',
    chapterNumber: 14,
    actName: 'Act IV: Descent into Infernum',
    title: 'The Scorched Barrens',
    mapId: 'ashen_hellgate',
    description: 'The earth cracks with rivers of boiling magma. Infernal Imps swarm from brimstone geysers.',
    recommendedLevel: 16,
    totalWaves: 18,
    startingGold: 1000,
    prologueDialogues: [
      { speaker: 'Lord Commander Vance', avatar: '🛡️', side: 'left', text: 'Boots on obsidian rock! The heat is oppressive, but our resolve must not waver!' },
      { speaker: 'Shadow Prince Kaelen', avatar: '🗡️', side: 'left', text: 'Imp Callers and Demon Warlocks thrive here. They sacrifice their own vitality to amplify hellfire.' }
    ],
    victoryDialogues: [
      { speaker: 'Lord Commander Vance', avatar: '🛡️', side: 'left', text: 'The forward imp swarm is extinguished. Advance toward the Brimstone Caldera.' }
    ],
    reward: { silver: 650, gems: 70, scrolls: 1 }
  },
  {
    id: 'ch_15',
    chapterNumber: 15,
    actName: 'Act IV: Descent into Infernum',
    title: 'Brimstone Crucible',
    mapId: 'ashen_hellgate',
    description: 'Dark Knights infused with hellish vitality march in phalanx formations alongside flying wyvern packs.',
    recommendedLevel: 17,
    totalWaves: 20,
    startingGold: 1050,
    prologueDialogues: [
      { speaker: 'Fallen Paladin Mordred', avatar: '⚔️', side: 'left', text: 'These knights gave their humanity to the underworld. Holy light will burn away their sins.' },
      { speaker: 'Ranger Lyra', avatar: '🏹', side: 'left', text: 'Wyverns circling high! Anti-air ballistas to the center!' }
    ],
    victoryDialogues: [
      { speaker: 'Fallen Paladin Mordred', avatar: '⚔️', side: 'left', text: 'The ash settles. The sulfur smell is suffocating.' }
    ],
    reward: { silver: 700, gems: 75, scrolls: 1 }
  },
  {
    id: 'ch_16',
    chapterNumber: 16,
    actName: 'Act IV: Descent into Infernum',
    title: 'The Molten Concourse',
    mapId: 'brimstone_pit',
    description: 'Cross an S-curve path carved through bubbling magma pits. Precision spatial positioning is mandatory.',
    recommendedLevel: 18,
    totalWaves: 22,
    startingGold: 1100,
    prologueDialogues: [
      { speaker: 'Queen Valora', avatar: '🔮', side: 'left', text: 'Magma pools prevent placement on the outer rims. Utilize the central ridge to maximize tower radius coverage!' },
      { speaker: 'Shadow Prince Kaelen', avatar: '🗡️', side: 'left', text: 'Necromancers are summoning charred bones from the fire pits. Drop them fast.' }
    ],
    victoryDialogues: [
      { speaker: 'Queen Valora', avatar: '🔮', side: 'left', text: 'The path is secured. Ahead lies the roost of Ignis.' }
    ],
    reward: { silver: 750, gems: 80, scrolls: 1 }
  },
  {
    id: 'ch_17',
    chapterNumber: 17,
    actName: 'Act IV: Descent into Infernum',
    title: 'Ashen Dragon Roost',
    mapId: 'brimstone_pit',
    description: 'Wave after wave of winged fire drakes herald the awakening of the Tyrant.',
    recommendedLevel: 19,
    totalWaves: 24,
    startingGold: 1150,
    prologueDialogues: [
      { speaker: 'Ranger Lyra', avatar: '🏹', side: 'left', text: 'The sky is bleeding fire! Dragon Tyrant Ignis stirs in the volcanic peak!' },
      { speaker: 'Lord Commander Vance', avatar: '🛡️', side: 'left', text: 'Load dragonbane arrows and prepare celestial shields! We slay the beast today!' }
    ],
    victoryDialogues: [
      { speaker: 'Ranger Lyra', avatar: '🏹', side: 'left', text: 'His wingbeats drown out the thunder... here he comes!' }
    ],
    reward: { silver: 800, gems: 85, scrolls: 1 }
  },
  {
    id: 'ch_18',
    chapterNumber: 18,
    actName: 'Act IV: Descent into Infernum',
    title: 'The Dragon Tyrant',
    mapId: 'brimstone_pit',
    description: 'Ignis the Dragon Tyrant descends in a tempest of brimstone. Soaring aerial boss requiring anti-air bombardment.',
    recommendedLevel: 20,
    totalWaves: 25,
    startingGold: 1250,
    bossInfo: {
      bossName: 'Ignis the Dragon Tyrant',
      bossTitle: 'Incarnation of Infernal Devastation',
      bossIcon: '🐲',
      introQuote: 'You crawl upon my ash like insects. Behold true majesty as your flesh turns to cinders!',
      heroResponse: 'Your flames cannot burn our resolve, drake! All archers, loose!',
      threatLevel: 'CLASS V APOCALYPSE'
    },
    prologueDialogues: [
      { speaker: 'Ignis', avatar: '🐲', side: 'right', text: 'I HAVE CONSUMED EMPIRES! WHAT ARE YOUR WOODEN TOWERS TO MY FLAME?!' },
      { speaker: 'Lord Commander Vance', avatar: '🛡️', side: 'left', text: 'Hold the line! Paladins, cast Divine Shielding! Archmages, unleash Chain Lightning!' }
    ],
    victoryDialogues: [
      { speaker: 'Ranger Lyra', avatar: '🏹', side: 'left', text: 'The dragon crashes into the molten chasm! The sky clears of smoke!' },
      { speaker: 'Shadow Prince Kaelen', avatar: '🗡️', side: 'left', text: 'Look into the rift his crash created... water? A submerged empire stirs beneath the realm.' }
    ],
    reward: { silver: 1000, gems: 200, scrolls: 3 }
  },

  // ==================== ACT V: THE ABYSSAL MAELSTROM ====================
  {
    id: 'ch_19',
    chapterNumber: 19,
    actName: 'Act V: The Abyssal Maelstrom',
    title: 'The Drowned Coast',
    mapId: 'tideborne_coast',
    description: 'Sunken ruins rise from the crashing ocean waves. Merfolk warriors and abyssal monstrosities emerge from the surf.',
    recommendedLevel: 21,
    totalWaves: 20,
    startingGold: 1100,
    prologueDialogues: [
      { speaker: 'Queen Valora', avatar: '🔮', side: 'left', text: 'The planetary convergence has unsealed the sunken domain of Tideborne. Merfolk defend their submerged relics!' },
      { speaker: 'Lord Commander Vance', avatar: '🛡️', side: 'left', text: 'Recruit Tideborne Harpooners and Stormforged Golems. Their water knockback and lightning synergy will dominate these shores!' }
    ],
    victoryDialogues: [
      { speaker: 'Queen Valora', avatar: '🔮', side: 'left', text: 'The first line of coral reefs is secured. Storm clouds gather overhead.' }
    ],
    reward: { silver: 850, gems: 90, scrolls: 1 }
  },
  {
    id: 'ch_20',
    chapterNumber: 20,
    actName: 'Act V: The Abyssal Maelstrom',
    title: 'The Coral Labyrinth',
    mapId: 'tideborne_coast',
    description: 'Armored sea horrors and stealth aquatic stalkers navigate winding coral shoals. Use stealth detection and slowing currents.',
    recommendedLevel: 22,
    totalWaves: 22,
    startingGold: 1150,
    prologueDialogues: [
      { speaker: 'Ranger Lyra', avatar: '🏹', side: 'left', text: 'The water obscures their footsteps. Station Tide Callers to swirl tidal vortexes and reveal them!' },
      { speaker: 'Fallen Paladin Mordred', avatar: '⚔️', side: 'left', text: 'Wet targets take 2.5x critical damage from lightning! Combine water push with electric shock!' }
    ],
    victoryDialogues: [
      { speaker: 'Fallen Paladin Mordred', avatar: '⚔️', side: 'left', text: 'Electrocute combos decimated their advance!' }
    ],
    reward: { silver: 900, gems: 95, scrolls: 1 }
  },
  {
    id: 'ch_21',
    chapterNumber: 21,
    actName: 'Act V: The Abyssal Maelstrom',
    title: 'The Thunder Bastion',
    mapId: 'storm_peaks',
    description: 'Climb the electrified crags of the Stormforged mountain where lightning strikes charge dwarven defense cannons.',
    recommendedLevel: 23,
    totalWaves: 24,
    startingGold: 1200,
    prologueDialogues: [
      { speaker: 'Lord Commander Vance', avatar: '🛡️', side: 'left', text: 'Dwarven master engineers built these conductive lightning coils! Harness their power against the horde!' },
      { speaker: 'Shadow Prince Kaelen', avatar: '🗡️', side: 'left', text: 'The Abyssal Leviathan rises from the trench below, summoned to swallow the mountain whole.' }
    ],
    victoryDialogues: [
      { speaker: 'Lord Commander Vance', avatar: '🛡️', side: 'left', text: 'The lightning towers are fully charged. The deep titan surfaces!' }
    ],
    reward: { silver: 950, gems: 100, scrolls: 2 }
  },
  {
    id: 'ch_22',
    chapterNumber: 22,
    actName: 'Act V: The Abyssal Maelstrom',
    title: 'The Deep Leviathan',
    mapId: 'tideborne_coast',
    description: 'Tiamat Deep Leviathan surfaces from the oceanic trench, wielding tidal waves and abyssal armor.',
    recommendedLevel: 24,
    totalWaves: 25,
    startingGold: 1300,
    bossInfo: {
      bossName: 'Tiamat Deep Leviathan',
      bossTitle: 'Primordial Terror of the Trench',
      bossIcon: '🦑',
      introQuote: 'The ocean gave birth to all mortal clay... and into the crushing depths, all shall sink!',
      heroResponse: 'Drench him in his own waters and strike with the thunder of the gods! Electrocute him!',
      threatLevel: 'CLASS V APOCALYPSE'
    },
    prologueDialogues: [
      { speaker: 'Tiamat', avatar: '🦑', side: 'right', text: 'FOOLISH SURFACE DWELLERS! THE OCEAN SWALLOWS ALL MOUNTAINS AND MEN!' },
      { speaker: 'Queen Valora', avatar: '🔮', side: 'left', text: 'Execute the Electrocute protocol! Drench with Tide Caller, then strike with Thunder Cannons for 2.5x critical stuns!' }
    ],
    victoryDialogues: [
      { speaker: 'Lord Commander Vance', avatar: '🛡️', side: 'left', text: 'The ocean beast sinks back into the abyss! The seas are calm once more!' },
      { speaker: 'Shadow Prince Kaelen', avatar: '🗡️', side: 'left', text: 'The celestial rift above has fully opened. Archdemon Baalor descends upon the Astral Spire.' }
    ],
    reward: { silver: 1200, gems: 250, scrolls: 3 }
  },

  // ==================== ACT VI: THE APEX OF ETERNITY ====================
  {
    id: 'ch_23',
    chapterNumber: 23,
    actName: 'Act VI: The Apex of Eternity',
    title: 'The Celestial Bridge',
    mapId: 'astral_nexus',
    description: 'Step into the dimensional void where reality fractures. Cosmic anomalies test your strategic mastery.',
    recommendedLevel: 25,
    totalWaves: 20,
    startingGold: 1250,
    prologueDialogues: [
      { speaker: 'Queen Valora', avatar: '🔮', side: 'left', text: 'We stand beyond the boundaries of mortal space. Every tower placement here resonates with cosmic ether.' },
      { speaker: 'Lord Commander Vance', avatar: '🛡️', side: 'left', text: 'Bring your greatest champions. There are no retreats from the Void.' }
    ],
    victoryDialogues: [
      { speaker: 'Queen Valora', avatar: '🔮', side: 'left', text: 'The void stabilises slightly under our defensive wards.' }
    ],
    reward: { silver: 1000, gems: 110, scrolls: 2 }
  },
  {
    id: 'ch_24',
    chapterNumber: 24,
    actName: 'Act VI: The Apex of Eternity',
    title: 'Echoes of the Fallen',
    mapId: 'astral_nexus',
    description: 'Phantom echoes of past bosses and elites manifest from void rifts. Master hybrid damage types to endure.',
    recommendedLevel: 26,
    totalWaves: 22,
    startingGold: 1300,
    prologueDialogues: [
      { speaker: 'Shadow Prince Kaelen', avatar: '🗡️', side: 'left', text: 'The void projects memories of our greatest trials. Grendel, Malakor, Ignis—their echoes march together!' },
      { speaker: 'Fallen Paladin Mordred', avatar: '⚔️', side: 'left', text: 'We conquered them once in blood and iron. We shall banish them forever into the ether!' }
    ],
    victoryDialogues: [
      { speaker: 'Fallen Paladin Mordred', avatar: '⚔️', side: 'left', text: 'The echoes shatter. Only the final gatekeeper remains.' }
    ],
    reward: { silver: 1100, gems: 120, scrolls: 2 }
  },
  {
    id: 'ch_25',
    chapterNumber: 25,
    actName: 'Act VI: The Apex of Eternity',
    title: 'The Gates of Oblivion',
    mapId: 'astral_nexus',
    description: 'The final barrier guarding the throne of Pandemonium. Unyielding onslaught of demonic legions.',
    recommendedLevel: 28,
    totalWaves: 25,
    startingGold: 1400,
    prologueDialogues: [
      { speaker: 'Lord Commander Vance', avatar: '🛡️', side: 'left', text: 'Men and women of Eternia! Today we write the ending of this long twilight! Hold the gate!' },
      { speaker: 'Ranger Lyra', avatar: '🏹', side: 'left', text: 'My quiver is full, my bow drawn. For Eternia!' }
    ],
    victoryDialogues: [
      { speaker: 'Lord Commander Vance', avatar: '🛡️', side: 'left', text: 'The gates are breached! Baalor himself descends upon the throne!' }
    ],
    reward: { silver: 1250, gems: 150, scrolls: 3 }
  },
  {
    id: 'ch_26',
    chapterNumber: 26,
    actName: 'Act VI: The Apex of Eternity',
    title: 'The Cataclysmic Finale',
    mapId: 'astral_nexus',
    description: 'Archdemon Baalor emerges with 24,000 HP, splitting into wraith phantoms upon death. The fate of Eternia is sealed here.',
    recommendedLevel: 30,
    totalWaves: 30,
    startingGold: 1600,
    bossInfo: {
      bossName: 'Archdemon Baalor',
      bossTitle: 'The Extinction Sovereign of Pandemonium',
      bossIcon: '👿',
      introQuote: 'I have consumed a thousand stars and crushed ten thousand realms. Your little kingdom ends now!',
      heroResponse: 'Eternia will never bow! Every stone, every blade, every heart stands united against you!',
      threatLevel: 'CLASS VI EXTINCTION'
    },
    prologueDialogues: [
      { speaker: 'Archdemon Baalor', avatar: '👿', side: 'right', text: 'WEEP, INSECTS! THE APEX OF ETERNITY SHALL BE YOUR TOMB!' },
      { speaker: 'Lord Commander Vance', avatar: '🛡️', side: 'left', text: 'ALL UNITS! ACTIVATE SIGNATURE ABILITIES! FOR THE GLORY OF ETERNIA!' },
      { speaker: 'Queen Valora', avatar: '🔮', side: 'left', text: 'Rain meteorites! Chain the lightning! Shatter his armor!' }
    ],
    victoryDialogues: [
      { speaker: 'Lord Commander Vance', avatar: '🛡️', side: 'left', text: 'HE IS VANQUISHED! THE BASTION OF ETERNIA HAS WITHSTOOD THE APOCALYPSE!' },
      { speaker: 'Queen Valora', avatar: '🔮', side: 'left', text: 'The realms are saved. The eternal song of peace echoes across the stars once more.' },
      { speaker: 'Ranger Lyra', avatar: '🏹', side: 'left', text: 'You did it, Commander. A legend etched into the annals of eternity!' }
    ],
    reward: { silver: 3000, gems: 1000, scrolls: 10 }
  },

  // ==================== ACT VII: TIDEBORNE & STORMFORGED TRIALS ====================
  {
    id: 'ch_27',
    chapterNumber: 27,
    actName: 'Act VII: Tideborne & Stormforged',
    title: 'Shoals of the Sunken Spire',
    mapId: 'tideborne_coast',
    description: 'Rogue oceanic sirens and abyssal raiders breach the southern shoals with crushing high-pressure waves.',
    recommendedLevel: 31,
    totalWaves: 22,
    startingGold: 1400,
    prologueDialogues: [
      { speaker: 'Nerida Tidecaller', avatar: '🧜‍♀️', side: 'left', text: 'The abyssal deep is stirred! The sunken leviathans have broken their ancient pact with the crown.' },
      { speaker: 'Lord Commander Vance', avatar: '🛡️', side: 'left', text: 'Establish shoreline defensive emplacements! Ready the lightning coils!' }
    ],
    victoryDialogues: [
      { speaker: 'Nerida Tidecaller', avatar: '🧜‍♀️', side: 'left', text: 'The coastal breakers hold. But the tides carry a deeper rumbling toward the storm mountains.' }
    ],
    reward: { silver: 1300, gems: 160, scrolls: 2 }
  },
  {
    id: 'ch_28',
    chapterNumber: 28,
    actName: 'Act VII: Tideborne & Stormforged',
    title: 'The Coral Bastion',
    mapId: 'tideborne_coast',
    description: 'Armored merfolk vanguards and coral golems push up the tide lines. Use water-push and lightning synergies.',
    recommendedLevel: 32,
    totalWaves: 24,
    startingGold: 1450,
    prologueDialogues: [
      { speaker: 'Queen Valora', avatar: '🔮', side: 'left', text: 'When enemies are wet, our lightning arcs deal 2.5x critical shock and stun them solid!' },
      { speaker: 'Lord Commander Vance', avatar: '🛡️', side: 'left', text: 'Deploy the Tideborne Flank formation! Electro-shock them all!' }
    ],
    victoryDialogues: [
      { speaker: 'Lord Commander Vance', avatar: '🛡️', side: 'left', text: 'Coral vanguards smashed! Forward to the abyssal shelf!' }
    ],
    reward: { silver: 1400, gems: 175, scrolls: 2 }
  },
  {
    id: 'ch_29',
    chapterNumber: 29,
    actName: 'Act VII: Tideborne & Stormforged',
    title: 'The Stormforged Ascent',
    mapId: 'storm_peaks',
    description: 'Scaling the lightning crags of the Dwarven citadel where thunderous elementals rain sparks.',
    recommendedLevel: 33,
    totalWaves: 25,
    startingGold: 1500,
    prologueDialogues: [
      { speaker: 'Thorgar Ironbeard', avatar: '🔨', side: 'left', text: 'BY MY ANVIL! The rogue spark elementals have hijacked the great blast furnaces!' },
      { speaker: 'Ranger Lyra', avatar: '🏹', side: 'left', text: 'High winds favor our arrows. Aim for the lightning conduits!' }
    ],
    victoryDialogues: [
      { speaker: 'Thorgar Ironbeard', avatar: '🔨', side: 'left', text: 'The lower crags are reclaimed! Now to face the behemoth lurking in the ocean rift!' }
    ],
    reward: { silver: 1500, gems: 190, scrolls: 3 }
  },
  {
    id: 'ch_30',
    chapterNumber: 30,
    actName: 'Act VII: Tideborne & Stormforged',
    title: 'Wrath of the Kraken Empress',
    mapId: 'tideborne_coast',
    description: 'Leviathan Queen Scylla surfaces with 32,000 HP and tentacle minions. Beware crushing whirlpools.',
    recommendedLevel: 35,
    totalWaves: 30,
    startingGold: 1700,
    bossInfo: {
      bossName: 'Leviathan Queen Scylla',
      bossTitle: 'Empress of the Abyssal Ocean',
      bossIcon: '🦑',
      introQuote: 'The ocean shall drown your kingdoms in black brine! Drown, surface dwellers!',
      heroResponse: 'Our bastion stands upon bedrock! The sea will break against our courage!',
      threatLevel: 'CLASS VII OCEANIC TITAN'
    },
    prologueDialogues: [
      { speaker: 'Leviathan Queen Scylla', avatar: '🦑', side: 'right', text: 'SURRENDER YOUR SHORES TO THE ABYSSAL DEEP!' },
      { speaker: 'Nerida Tidecaller', avatar: '🧜‍♀️', side: 'left', text: 'I invoke the ancient trident! Let water turn against water!' },
      { speaker: 'Lord Commander Vance', avatar: '🛡️', side: 'left', text: 'All batteries open fire! Focus fire on the Kraken mantle!' }
    ],
    victoryDialogues: [
      { speaker: 'Nerida Tidecaller', avatar: '🧜‍♀️', side: 'left', text: 'The Empress sinks into the abyssal trenches! The seas acknowledge our triumph!' },
      { speaker: 'Lord Commander Vance', avatar: '🛡️', side: 'left', text: 'Look to the sky! The high citadel of Eternia is opening its divine portals!' }
    ],
    reward: { silver: 3500, gems: 1200, scrolls: 8 }
  },
  {
    id: 'ch_31',
    chapterNumber: 31,
    actName: 'Act VII: Tideborne & Stormforged',
    title: 'The Great Dwarven Foundry',
    mapId: 'storm_peaks',
    description: 'Gigantic steam golems and magma automatons charge through the high bridges of the dwarven forge.',
    recommendedLevel: 36,
    totalWaves: 26,
    startingGold: 1600,
    prologueDialogues: [
      { speaker: 'Thorgar Ironbeard', avatar: '🔨', side: 'left', text: 'These runic automatons have thick titanium armor. Melee attacks bounce right off!' },
      { speaker: 'Queen Valora', avatar: '🔮', side: 'left', text: 'Concentrate Arcane and Hellfire smites. Melt their casing from the inside out!' }
    ],
    victoryDialogues: [
      { speaker: 'Thorgar Ironbeard', avatar: '🔨', side: 'left', text: 'The foundry cools. Only the Colossus Overlord remains on the peak.' }
    ],
    reward: { silver: 1650, gems: 200, scrolls: 3 }
  },
  {
    id: 'ch_32',
    chapterNumber: 32,
    actName: 'Act VII: Tideborne & Stormforged',
    title: 'Peak of the Lightning Spire',
    mapId: 'storm_peaks',
    description: 'Severe blizzard winds and lightning strikes. Fast flying wyverns and thunder spirits swarm together.',
    recommendedLevel: 37,
    totalWaves: 28,
    startingGold: 1700,
    prologueDialogues: [
      { speaker: 'Ranger Lyra', avatar: '🏹', side: 'left', text: 'Wyverns circling above the cloud layer! Ground barricades cannot reach them!' },
      { speaker: 'Brynhild Wyrmcaller', avatar: '🐉', side: 'left', text: 'Then let my dragon strike the heavens! Aerial marksmen, unleash heavy longbows!' }
    ],
    victoryDialogues: [
      { speaker: 'Brynhild Wyrmcaller', avatar: '🐉', side: 'left', text: 'The skies belong to Eternia once more.' }
    ],
    reward: { silver: 1750, gems: 220, scrolls: 3 }
  },
  {
    id: 'ch_33',
    chapterNumber: 33,
    actName: 'Act VII: Tideborne & Stormforged',
    title: 'Iron Colossus Overlord',
    mapId: 'storm_peaks',
    description: 'High Titan Stormlord Thorin descends with 38,000 HP, immune to physical attacks and reflecting projectiles.',
    recommendedLevel: 38,
    totalWaves: 30,
    startingGold: 1850,
    bossInfo: {
      bossName: 'Titan Stormlord Thorin',
      bossTitle: 'Architect of the Celestial Forges',
      bossIcon: '⚡',
      introQuote: 'I forged the mountains from stardust! What are your puny towers before the storm?',
      heroResponse: 'We are the bastions of will and blood! Fall before our unified fury!',
      threatLevel: 'CLASS VIII COLOSSAL TITAN'
    },
    prologueDialogues: [
      { speaker: 'Titan Stormlord Thorin', avatar: '⚡', side: 'right', text: 'KNEEL BEFORE THE UNMAKER OF WORLDS!' },
      { speaker: 'Thorgar Ironbeard', avatar: '🔨', side: 'left', text: 'NEVER! FOR THE STONE, FOR THE BROTHERHOOD, STRIKE HIM DOWN!' }
    ],
    victoryDialogues: [
      { speaker: 'Thorgar Ironbeard', avatar: '🔨', side: 'left', text: 'THE TITAN HAS CRUMBLED! The lightning spires now channel their power directly to our crown!' },
      { speaker: 'Queen Valora', avatar: '🔮', side: 'left', text: 'The path to the High Throne of Eternia is now unsealed!' }
    ],
    reward: { silver: 4000, gems: 1500, scrolls: 10 }
  },

  // ==================== ACT VIII: THE THRONE OF ETERNIA ====================
  {
    id: 'ch_34',
    chapterNumber: 34,
    actName: 'Act VIII: The Throne of Eternia',
    title: 'The Golden Citadel Perimeters',
    mapId: 'throne_of_eternia',
    description: 'Ascend to the ancient floating divine sanctum. Sacred angelic spirits and corrupted archons defend the holy road.',
    recommendedLevel: 39,
    totalWaves: 26,
    startingGold: 1800,
    prologueDialogues: [
      { speaker: 'Lord Commander Vance', avatar: '🛡️', side: 'left', text: 'Behold the Sanctum of Eternia. The birthplace of all magic, light, and steel.' },
      { speaker: 'Ignis Solar-Wing', avatar: '🔥', side: 'left', text: 'Corrupted golden seraphs guard the gates. Their divine armor deflects ordinary arrows.' }
    ],
    victoryDialogues: [
      { speaker: 'Lord Commander Vance', avatar: '🛡️', side: 'left', text: 'First courtyard secured. The inner sanctum glows with incandescent power.' }
    ],
    reward: { silver: 1900, gems: 250, scrolls: 4 }
  },
  {
    id: 'ch_35',
    chapterNumber: 35,
    actName: 'Act VIII: The Throne of Eternia',
    title: 'Courtyard of the Celestial Knights',
    mapId: 'throne_of_eternia',
    description: 'Armored divine juggernauts march in twin columns. Tight path intersections create optimal Catapult killzones.',
    recommendedLevel: 40,
    totalWaves: 28,
    startingGold: 1900,
    prologueDialogues: [
      { speaker: 'Queen Valora', avatar: '🔮', side: 'left', text: 'Two roads converge at the central altar. Deploy Siege Battery formation for maximum area destruction!' }
    ],
    victoryDialogues: [
      { speaker: 'Queen Valora', avatar: '🔮', side: 'left', text: 'Twin columns repelled! The gateway to the Genesis Pillar is within sight!' }
    ],
    reward: { silver: 2000, gems: 275, scrolls: 4 }
  },
  {
    id: 'ch_36',
    chapterNumber: 36,
    actName: 'Act VIII: The Throne of Eternia',
    title: 'The Hall of Ascended Kings',
    mapId: 'throne_of_eternia',
    description: 'Spectral statues of past Eternian monarchs animate to test your tactical mastery against wave after wave of elite phantoms.',
    recommendedLevel: 41,
    totalWaves: 30,
    startingGold: 2000,
    prologueDialogues: [
      { speaker: 'Mordred the Ashbringer', avatar: '⚔️', side: 'left', text: 'Kings of old... forgive me, for my blade shall not hesitate!' },
      { speaker: 'Lord Commander Vance', avatar: '🛡️', side: 'left', text: 'Hold the central nexus! Show the ancestors the might of this generation!' }
    ],
    victoryDialogues: [
      { speaker: 'Lord Commander Vance', avatar: '🛡️', side: 'left', text: 'The monarchs lower their swords in solemn respect. You are worthy, Commander.' }
    ],
    reward: { silver: 2200, gems: 300, scrolls: 4 }
  },
  {
    id: 'ch_37',
    chapterNumber: 37,
    actName: 'Act VIII: The Throne of Eternia',
    title: 'Convergence of Elements',
    mapId: 'throne_of_eternia',
    description: 'Elemental abominations of Ice, Fire, Void, and Water assault the line simultaneously. Rapid formation shifting required.',
    recommendedLevel: 42,
    totalWaves: 32,
    startingGold: 2100,
    prologueDialogues: [
      { speaker: 'Mordecai Plaguebinder', avatar: '🧪', side: 'left', text: 'All four primal elements clash! Trigger Shatter, Electrocute, and Catalytic bursts!' }
    ],
    victoryDialogues: [
      { speaker: 'Mordecai Plaguebinder', avatar: '🧪', side: 'left', text: 'Elemental harmony achieved. The throne room doors are swinging open.' }
    ],
    reward: { silver: 2400, gems: 350, scrolls: 5 }
  },
  {
    id: 'ch_38',
    chapterNumber: 38,
    actName: 'Act VIII: The Throne of Eternia',
    title: 'The Crucible of Creation',
    mapId: 'throne_of_eternia',
    description: 'The celestial core pulses with divine energy. Massive waves of high-speed Wyverns, stealth Rogues, and shielded Titans.',
    recommendedLevel: 43,
    totalWaves: 34,
    startingGold: 2200,
    prologueDialogues: [
      { speaker: 'Brynhild Wyrmcaller', avatar: '🐉', side: 'left', text: 'They attack from the sky and shadows simultaneously! Ranger Capt and Elven Snipers, watch the rear!' }
    ],
    victoryDialogues: [
      { speaker: 'Brynhild Wyrmcaller', avatar: '🐉', side: 'left', text: 'The crucible is stabilized. Only the Creator himself awaits us now.' }
    ],
    reward: { silver: 2600, gems: 400, scrolls: 5 }
  },
  {
    id: 'ch_39',
    chapterNumber: 39,
    actName: 'Act VIII: The Throne of Eternia',
    title: 'The Herald of Judgment',
    mapId: 'throne_of_eternia',
    description: 'The Divine Archangel of Retribution leads the penultimate guard. Over 500 enemies across 35 dense waves.',
    recommendedLevel: 44,
    totalWaves: 35,
    startingGold: 2400,
    prologueDialogues: [
      { speaker: 'Ignis Solar-Wing', avatar: '🔥', side: 'left', text: 'This is the final test before the divine throne. Burn away all fear!' },
      { speaker: 'Lord Commander Vance', avatar: '🛡️', side: 'left', text: 'For Eternia! Until our last breath!' }
    ],
    victoryDialogues: [
      { speaker: 'Lord Commander Vance', avatar: '🛡️', side: 'left', text: 'THE HERALD HAS FALLEN! The throne of the God-King stands revealed!' }
    ],
    reward: { silver: 3000, gems: 500, scrolls: 6 }
  },
  {
    id: 'ch_40',
    chapterNumber: 40,
    actName: 'Act VIII: The Throne of Eternia',
    title: 'The God-King of Eternity',
    mapId: 'throne_of_eternia',
    description: 'Primordial God-King Eternus awakens with 50,000 HP, cycling between elemental immunities, summoning boss phantoms, and shaking the throne room.',
    recommendedLevel: 45,
    totalWaves: 40,
    startingGold: 2800,
    bossInfo: {
      bossName: 'God-King Eternus',
      bossTitle: 'The Primordial Sovereign of Creation and Ruin',
      bossIcon: '👑',
      introQuote: 'I wove the tapestry of space, time, and life. You dare bring your petty towers before my throne?',
      heroResponse: 'We are not petty! We are the unyielding shield of every soul that breathes! TASTE THE BASTION OF ETERNIA!',
      threatLevel: 'CLASS IX PRIMORDIAL OMNIPRESENCE'
    },
    prologueDialogues: [
      { speaker: 'God-King Eternus', avatar: '👑', side: 'right', text: 'FALL INTO ASHES, MORTALS! YOUR CIVILIZATION SHALL BE RE-WRITTEN!' },
      { speaker: 'Lord Commander Vance', avatar: '🛡️', side: 'left', text: 'ALL HEROES! UNLEASH ULTIMATE POWERS SIMULTANEOUSLY!' },
      { speaker: 'Queen Valora', avatar: '🔮', side: 'left', text: 'BLIZZARDS! SUPERNOVAS! DRAGON BARRAGES! CRUSH HIS DIVINITY!' }
    ],
    victoryDialogues: [
      { speaker: 'God-King Eternus', avatar: '👑', side: 'right', text: 'Impossible... The unity of mortal strategy... surpasses divine decree...' },
      { speaker: 'Lord Commander Vance', avatar: '🛡️', side: 'left', text: 'IT IS FINISHED! ETERNIA HAS CONQUERED THE PRIMORDIAL GODS!' },
      { speaker: 'Queen Valora', avatar: '🔮', side: 'left', text: 'A golden epoch dawns across all realms. Your name shall be remembered for a thousand lifetimes, Supreme Commander!' },
      { speaker: 'Ranger Lyra', avatar: '🏹', side: 'left', text: 'Long live the Bastion of Eternia!' }
    ],
    reward: { silver: 10000, gems: 5000, scrolls: 25 }
  }
];
