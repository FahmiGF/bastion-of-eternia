/**
 * BASTION OF ETERNIA — MASTERPLAN EXPANSION VII
 * Limited-Time Tower Skins: Seasonal Collection 2.0 & Seasonal Event Gameplay
 * 
 * Includes: Eid al-Fitr, Christmas, Halloween, Summer, Winter, and 15+ Holiday Collections.
 * Pure cosmetic integrity: ZERO stat alterations.
 */

import {
  TowerSkinCollectionDefinition,
  TowerSkinCollectionItem,
  SeasonalEventV7Definition,
  Expansion7SeasonalTheme
} from '../types/game';

// 1. EID AL-FITR COLLECTION — MOONLIT CELEBRATION (6 Skins)
export const EID_AL_FITR_COLLECTION_VI: TowerSkinCollectionDefinition = {
  id: 'col_eid_moonlit',
  name: 'Moonlit Celebration (Eid al-Fitr)',
  type: 'event_exclusive',
  visualTheme: 'Festive crescent moons, glowing lanterns, golden minarets and illuminated silk banners',
  description: 'Celebratory festival skins honoring peace, joy and moonlit unity across Eternia.',
  completionRewardBadge: 'badge_eid_crescent_sovereign',
  completionTitle: 'Crescent Moon Sovereign',
  completionPortraitFrame: 'frame_eid_gold_crescent',
  completionShowcaseBg: 'bg_eid_lantern_palace',
  skins: [
    { id: 'skin_dawnlight_crescent', name: 'Crescent Guardian', towerId: 'dawnlight_archer', collectionId: 'col_eid_moonlit', rarity: 'Legendary', theme: 'Eid', visualEffect: 'Crescent-shaped bow firing shimmering golden starlight', isUnlocked: false },
    { id: 'skin_elderwood_harmony', name: 'Lantern of Harmony', towerId: 'elderwood_guardian', collectionId: 'col_eid_moonlit', rarity: 'Epic', theme: 'Eid', visualEffect: 'Decorative festival lantern branches glowing with emerald warmth', isUnlocked: false },
    { id: 'skin_thunderlord_festival', name: 'Festival Lights', towerId: 'thunderlord_spire', collectionId: 'col_eid_moonlit', rarity: 'Epic', theme: 'Eid', visualEffect: 'Colorful illuminated ornaments crackling with celebratory sparklers', isUnlocked: false },
    { id: 'skin_rune_moonlit', name: 'Moonlit Artificer', towerId: 'rune_cannon', collectionId: 'col_eid_moonlit', rarity: 'Rare', theme: 'Eid', visualEffect: 'Golden engraved arabesque machinery firing crescent glyphs', isUnlocked: false },
    { id: 'skin_worldseed_celebration', name: 'Garden of Celebration', towerId: 'worldseed_tower', collectionId: 'col_eid_moonlit', rarity: 'Legendary', theme: 'Eid', visualEffect: 'Festive floral jasmine decorations with floating crescent charms', isUnlocked: false },
    { id: 'skin_ballista_crescent', name: 'Golden Crescent', towerId: 'celestial_ballista', collectionId: 'col_eid_moonlit', rarity: 'Mythic', theme: 'Eid', visualEffect: 'Crescent-inspired divine lances with turquoise and gold trails', isUnlocked: false }
  ]
};

// 2. CHRISTMAS COLLECTION — WINTER'S ETERNAL GIFT (8 Skins)
export const CHRISTMAS_COLLECTION_VII: TowerSkinCollectionDefinition = {
  id: 'col_christmas_winter_gift',
  name: 'Winter\'s Eternal Gift (Christmas)',
  type: 'event_exclusive',
  visualTheme: 'Evergreen branches, snow, holiday ribbons, northern auroras and toymaker mechanisms',
  description: 'Festive winter solstice collection bringing holiday warmth to frozen bastions.',
  completionRewardBadge: 'badge_winter_solstice_king',
  completionTitle: 'Lord of the Winter Gift',
  completionPortraitFrame: 'frame_frost_holly_wreath',
  completionShowcaseBg: 'bg_snowy_village_night',
  skins: [
    { id: 'skin_frost_snowflake_monarch', name: 'Snowflake Monarch', towerId: 'frost_nova_tower', collectionId: 'col_christmas_winter_gift', rarity: 'Epic', theme: 'Christmas', visualEffect: 'Animated crystalline snowflake shockwaves', isUnlocked: false },
    { id: 'skin_dragon_winter', name: 'Winter Dragon', towerId: 'dragonfang_ballista', collectionId: 'col_christmas_winter_gift', rarity: 'Legendary', theme: 'Christmas', visualEffect: 'Frost-covered dragon head firing carved icicles', isUnlocked: false },
    { id: 'skin_elderwood_evergreen', name: 'Evergreen Guardian', towerId: 'elderwood_guardian', collectionId: 'col_christmas_winter_gift', rarity: 'Rare', theme: 'Christmas', visualEffect: 'Decorated pine branches with red ornaments and lights', isUnlocked: false },
    { id: 'skin_thunder_northern_lights', name: 'Northern Lights', towerId: 'thunderlord_spire', collectionId: 'col_christmas_winter_gift', rarity: 'Epic', theme: 'Christmas', visualEffect: 'Aurora borealis ribbons twisting in electrical arcs', isUnlocked: false },
    { id: 'skin_rune_toymaker', name: 'Toymaker\'s Workshop', towerId: 'rune_cannon', collectionId: 'col_christmas_winter_gift', rarity: 'Rare', theme: 'Christmas', visualEffect: 'Clockwork nutcracker bombard launching wrapped gift boxes', isUnlocked: false },
    { id: 'skin_worldtree_christmas', name: 'Christmas Worldtree', towerId: 'worldtree_beacon', collectionId: 'col_christmas_winter_gift', rarity: 'Mythic', theme: 'Christmas', visualEffect: 'Towering glowing evergreen shining with festive lights', isUnlocked: false },
    { id: 'skin_archer_star_winter', name: 'Star of Winter', towerId: 'celestial_archer', collectionId: 'col_christmas_winter_gift', rarity: 'Legendary', theme: 'Christmas', visualEffect: 'Snowy celestial arrows leaving glitter trails', isUnlocked: false },
    { id: 'skin_ironclad_holiday', name: 'Holiday Sentinel', towerId: 'ironclad_guardian', collectionId: 'col_christmas_winter_gift', rarity: 'Epic', theme: 'Christmas', visualEffect: 'Festive red-and-gold armored colossus with holiday bell', isUnlocked: false }
  ]
};

// 3. HALLOWEEN COLLECTION — CURSED ETERNIA (8 Skins)
export const HALLOWEEN_COLLECTION_VII: TowerSkinCollectionDefinition = {
  id: 'col_halloween_cursed',
  name: 'Cursed Eternia (Halloween)',
  type: 'event_exclusive',
  visualTheme: 'Jack-o\'-lanterns, haunted graveyards, spectral wisps and cursed autumn briars',
  description: 'Spooky All Hallows\' Eve aesthetic transforming towers into haunted structures.',
  completionRewardBadge: 'badge_pumpkin_overlord',
  completionTitle: 'The Pumpkin Sovereign',
  completionPortraitFrame: 'frame_carved_jack_o_lantern',
  completionShowcaseBg: 'bg_haunted_graveyard_moon',
  skins: [
    { id: 'skin_void_haunted', name: 'Haunted Piercer', towerId: 'voidpiercer', collectionId: 'col_halloween_cursed', rarity: 'Legendary', theme: 'Halloween', visualEffect: 'Spectral ghastly projectile trail wailing as it strikes', isUnlocked: false },
    { id: 'skin_lantern_jack', name: 'Jack-o\'-Lantern Keeper', towerId: 'phantom_lantern', collectionId: 'col_halloween_cursed', rarity: 'Rare', theme: 'Halloween', visualEffect: 'Carved flaming pumpkin projecting eerie grin shadows', isUnlocked: false },
    { id: 'skin_nightfall_graveyard', name: 'Graveyard Cannon', towerId: 'nightfall_cannon', collectionId: 'col_halloween_cursed', rarity: 'Epic', theme: 'Halloween', visualEffect: 'Tombstone mortar hurling cursed skull cannonballs', isUnlocked: false },
    { id: 'skin_thorn_woodsman', name: 'Cursed Woodsman', towerId: 'thornstorm_archer', collectionId: 'col_halloween_cursed', rarity: 'Rare', theme: 'Halloween', visualEffect: 'Twisted black wood bow firing necrotic spine needles', isUnlocked: false },
    { id: 'skin_rune_witchcraft', name: 'Witchcraft Artillery', towerId: 'rune_cannon', collectionId: 'col_halloween_cursed', rarity: 'Epic', theme: 'Halloween', visualEffect: 'Bubbling cauldron mortar firing flying witch bats', isUnlocked: false },
    { id: 'skin_monarch_pumpkin', name: 'Pumpkin Sovereign', towerId: 'shadow_monarch', collectionId: 'col_halloween_cursed', rarity: 'Mythic', theme: 'Halloween', visualEffect: 'Halloween royal regalia commanding glowing scarecrow thralls', isUnlocked: false },
    { id: 'skin_spore_harvest', name: 'Haunted Harvest', towerId: 'sporeburst_cannon', collectionId: 'col_halloween_cursed', rarity: 'Epic', theme: 'Halloween', visualEffect: 'Autumn harvest corn-husk bombard spewing burning embers', isUnlocked: false },
    { id: 'skin_wraith_ghostlight', name: 'Ghostlight Tower', towerId: 'wraith_beacon', collectionId: 'col_halloween_cursed', rarity: 'Legendary', theme: 'Halloween', visualEffect: 'Floating ethereal will-o\'-wisps encircling midnight steeple', isUnlocked: false }
  ]
};

// 4. SUMMER COLLECTION — ETERNAL SUMMER (8 Skins)
export const SUMMER_COLLECTION_VII: TowerSkinCollectionDefinition = {
  id: 'col_summer_eternal',
  name: 'Eternal Summer',
  type: 'event_exclusive',
  visualTheme: 'Tropical beaches, ocean waves, sunburst ornaments and tiki totems',
  description: 'Sunny midsummer festival collection keeping defensive lines vibrant.',
  completionRewardBadge: 'badge_summer_surf_master',
  completionTitle: 'Sunwave Champion',
  completionPortraitFrame: 'frame_tropical_hibiscus',
  completionShowcaseBg: 'bg_tropical_paradise_beach',
  skins: [
    { id: 'skin_thunder_summer_storm', name: 'Summer Storm', towerId: 'thunderlord_spire', collectionId: 'col_summer_eternal', rarity: 'Epic', theme: 'Summer', visualEffect: 'Tropical purple-pink lightning flashing with warm raindrops', isUnlocked: false },
    { id: 'skin_elderwood_beachside', name: 'Beachside Guardian', towerId: 'elderwood_guardian', collectionId: 'col_summer_eternal', rarity: 'Rare', theme: 'Summer', visualEffect: 'Palm frond elderwood adorned with tropical coconuts', isUnlocked: false },
    { id: 'skin_cloudbreaker_water_fest', name: 'Water Festival', towerId: 'stormbreaker_cannon', collectionId: 'col_summer_eternal', rarity: 'Epic', theme: 'Summer', visualEffect: 'Pressurized water balloon artillery exploding in aqua splash', isUnlocked: false },
    { id: 'skin_ballista_sunbeam', name: 'Sunbeam Vacation', towerId: 'celestial_ballista', collectionId: 'col_summer_eternal', rarity: 'Legendary', theme: 'Summer', visualEffect: 'Golden summer umbrella ballista launching surf javelins', isUnlocked: false },
    { id: 'skin_bloom_tropical', name: 'Tropical Paradise', towerId: 'bloomheart_shrine', collectionId: 'col_summer_eternal', rarity: 'Rare', theme: 'Summer', visualEffect: 'Plumeria flowers and ocean surf healing pulse', isUnlocked: false },
    { id: 'skin_dragon_summer_ember', name: 'Summer Ember', towerId: 'dragonfire_furnace', collectionId: 'col_summer_eternal', rarity: 'Epic', theme: 'Summer', visualEffect: 'Bonfire barbecue kiln spewing bright festive sparklers', isUnlocked: false },
    { id: 'skin_hawk_seabreeze', name: 'Seabreeze Aviary', towerId: 'stormhawk_nest', collectionId: 'col_summer_eternal', rarity: 'Legendary', theme: 'Summer', visualEffect: 'Coastal seagulls and pelican raptors patrolling sky', isUnlocked: false },
    { id: 'skin_mana_ocean_resort', name: 'Ocean Resort', towerId: 'mana_reactor', collectionId: 'col_summer_eternal', rarity: 'Mythic', theme: 'Summer', visualEffect: 'Luxury infinity pool reactor cycling crystal blue water', isUnlocked: false }
  ]
};

// 5. WINTER COLLECTION — FROZEN KINGDOM (8 Skins)
export const WINTER_COLLECTION_VII: TowerSkinCollectionDefinition = {
  id: 'col_winter_frozen_kingdom',
  name: 'Frozen Kingdom (Ancient Winter Myth)',
  type: 'event_exclusive',
  visualTheme: 'Glacial blue ice, rime frost runes, ancient Norse winter mythos',
  description: 'Ancient primordial winter mythology focused on the frost titans and glaciers.',
  completionRewardBadge: 'badge_frost_titan_slayer',
  completionTitle: 'Glacier Primordial',
  completionPortraitFrame: 'frame_rime_frost_glacier',
  completionShowcaseBg: 'bg_howling_glacial_peaks',
  skins: [
    { id: 'skin_ballista_frostwyrm', name: 'Frostwyrm', towerId: 'dragonfang_ballista', collectionId: 'col_winter_frozen_kingdom', rarity: 'Legendary', theme: 'Winter', visualEffect: 'Chiseled glacial wyrm firing sub-zero mountain ice', isUnlocked: false },
    { id: 'skin_ironclad_glacier', name: 'Glacier Armor', towerId: 'ironclad_guardian', collectionId: 'col_winter_frozen_kingdom', rarity: 'Epic', theme: 'Winter', visualEffect: 'Colossal frost-plated sentinel covered in adamantine icicles', isUnlocked: false },
    { id: 'skin_void_frozen_rift', name: 'Frozen Rift', towerId: 'voidpiercer', collectionId: 'col_winter_frozen_kingdom', rarity: 'Epic', theme: 'Winter', visualEffect: 'Black ice crystals collapsing into frozen anti-matter', isUnlocked: false },
    { id: 'skin_seed_winterwood', name: 'Winterwood', towerId: 'worldseed_tower', collectionId: 'col_winter_frozen_kingdom', rarity: 'Rare', theme: 'Winter', visualEffect: 'Frost-encrusted white birch trunk sparkling with hoarfrost', isUnlocked: false },
    { id: 'skin_archer_aurora', name: 'Aurora Hunter', towerId: 'dawnlight_archer', collectionId: 'col_winter_frozen_kingdom', rarity: 'Legendary', theme: 'Winter', visualEffect: 'Polar lights shimmering across composite bone bow', isUnlocked: false },
    { id: 'skin_rune_icebound', name: 'Icebound Rune', towerId: 'rune_cannon', collectionId: 'col_winter_frozen_kingdom', rarity: 'Rare', theme: 'Winter', visualEffect: 'Ancient Norse ice runes carved in glacier boulders', isUnlocked: false },
    { id: 'skin_thunder_frozen', name: 'Frozen Thunder', towerId: 'thunderlord_spire', collectionId: 'col_winter_frozen_kingdom', rarity: 'Epic', theme: 'Winter', visualEffect: 'Blue lightning crackling through solid frozen crystal', isUnlocked: false },
    { id: 'skin_ballista_polar_star', name: 'Polar Star', towerId: 'celestial_ballista', collectionId: 'col_winter_frozen_kingdom', rarity: 'Mythic', theme: 'Winter', visualEffect: 'North star constellation beam cutting across snowstorm', isUnlocked: false }
  ]
};

// 15+ Holiday / Seasonal Collections Array
export const ALL_EXPANSION7_SKIN_COLLECTIONS: TowerSkinCollectionDefinition[] = [
  EID_AL_FITR_COLLECTION_VI,
  CHRISTMAS_COLLECTION_VII,
  HALLOWEEN_COLLECTION_VII,
  SUMMER_COLLECTION_VII,
  WINTER_COLLECTION_VII,
  {
    id: 'col_lunar_new_year',
    name: 'Golden Dragon Dynasty (Lunar New Year)',
    type: 'event_exclusive',
    visualTheme: 'Red silk, imperial gold embroidery, paper lanterns and jade dragons',
    description: 'Imperial celebration of the new lunar cycle with radiant dragon artistry.',
    completionRewardBadge: 'badge_golden_dragon_dynasty',
    completionTitle: 'Dragon Emperor',
    completionPortraitFrame: 'frame_jade_dragon_coils',
    completionShowcaseBg: 'bg_lunar_palace_fireworks',
    skins: [
      { id: 'skin_lny_dragon_furnace', name: 'Imperial Wyrm Kiln', towerId: 'dragonfire_furnace', collectionId: 'col_lunar_new_year', rarity: 'Legendary', theme: 'Lunar New Year', visualEffect: 'Firecrackers and red-gold dragon breath', isUnlocked: false },
      { id: 'skin_lny_archer', name: 'Jade Archer', towerId: 'thornstorm_archer', collectionId: 'col_lunar_new_year', rarity: 'Epic', theme: 'Lunar New Year', visualEffect: 'Carved jade arrows with crimson tassel ribbons', isUnlocked: false }
    ]
  },
  {
    id: 'col_valentines',
    name: 'Heartbound Eternity (Valentine\'s)',
    type: 'event_exclusive',
    visualTheme: 'Rose petals, magenta heart runes, angelic harp strings and pink gold',
    description: 'Romantic festival of devotion celebrating unbreakable bastions.',
    completionRewardBadge: 'badge_heartbound_eternity',
    completionTitle: 'The Devoted Sentinel',
    completionPortraitFrame: 'frame_rose_gold_vines',
    completionShowcaseBg: 'bg_rose_garden_twilight',
    skins: [
      { id: 'skin_val_archer', name: 'Cupid\'s Starlight', towerId: 'dawnlight_archer', collectionId: 'col_valentines', rarity: 'Legendary', theme: 'Valentine\'s', visualEffect: 'Golden heart arrows trailing pink mist', isUnlocked: false },
      { id: 'skin_val_cathedral', name: 'Sanctuary of Roses', towerId: 'radiant_cathedral', collectionId: 'col_valentines', rarity: 'Epic', theme: 'Valentine\'s', visualEffect: 'Rose petal rain blessing all defense line towers', isUnlocked: false }
    ]
  },
  {
    id: 'col_spring_festival',
    name: 'Blooming Kingdom (Spring Festival)',
    type: 'event_exclusive',
    visualTheme: 'Cherry blossoms, fresh grass, spring breezes and floral pavilions',
    description: 'Rebirth of nature as winter gives way to lush blooming groves.',
    completionRewardBadge: 'badge_spring_blossom_lord',
    completionTitle: 'Harbinger of Spring',
    completionPortraitFrame: 'frame_cherry_blossom_branch',
    completionShowcaseBg: 'bg_blooming_sakura_grove',
    skins: [
      { id: 'skin_spring_bloomheart', name: 'Sakura Shrine', towerId: 'bloomheart_shrine', collectionId: 'col_spring_festival', rarity: 'Epic', theme: 'Spring', visualEffect: 'Pink sakura blossom vortex healing structures', isUnlocked: false }
    ]
  },
  {
    id: 'col_independence',
    name: 'Banner of Unity (Independence Day)',
    type: 'event_exclusive',
    visualTheme: 'Tri-color ceremonial banners, brass herald trumpets and starfire cannons',
    description: 'Honoring the historic founding and sovereignty of the Kingdom of Eternia.',
    completionRewardBadge: 'badge_banner_of_unity',
    completionTitle: 'Founding Sovereign',
    completionPortraitFrame: 'frame_ceremonial_brass_eagles',
    completionShowcaseBg: 'bg_capital_citadel_banner',
    skins: [
      { id: 'skin_ind_cannon', name: 'Starfire Salvo', towerId: 'stormbreaker_cannon', collectionId: 'col_independence', rarity: 'Legendary', theme: 'Independence', visualEffect: 'Tri-color fireworks exploding in salute', isUnlocked: false }
    ]
  },
  {
    id: 'col_pirate_festival',
    name: 'Seven Seas Raiders (Pirate Festival)',
    type: 'event_exclusive',
    visualTheme: 'Jolly Roger sails, brass culverins, sea chests and barnacle-encrusted timber',
    description: 'Swashbuckling naval collection from the lawless open waters.',
    completionRewardBadge: 'badge_seven_seas_dread',
    completionTitle: 'Dread Pirate King',
    completionPortraitFrame: 'frame_pirate_ship_helm',
    completionShowcaseBg: 'bg_corsair_bay_sunset',
    skins: [
      { id: 'skin_pirate_ballista', name: 'Harpoon Broadsider', towerId: 'celestial_ballista', collectionId: 'col_pirate_festival', rarity: 'Epic', theme: 'Pirate', visualEffect: 'Iron chained harpoons towing explosive powder kegs', isUnlocked: false }
    ]
  },
  {
    id: 'col_anniversary',
    name: 'First Sovereign (Anniversary)',
    type: 'event_exclusive',
    visualTheme: 'Original legendary kingdom regalia, platinum crowns and royal blue velvet',
    description: 'Celebration of the founding era of Bastion of Eternia.',
    completionRewardBadge: 'badge_first_sovereign_founder',
    completionTitle: 'First Sovereign',
    completionPortraitFrame: 'frame_platinum_eternity_crest',
    completionShowcaseBg: 'bg_throne_room_of_eternia',
    skins: [
      { id: 'skin_ann_sovereign', name: 'Founding King', towerId: 'emerald_sovereign', collectionId: 'col_anniversary', rarity: 'Mythic', theme: 'Anniversary', visualEffect: 'Pure platinum crowns hovering in royal majesty', isUnlocked: false }
    ]
  },
  {
    id: 'col_eclipse',
    name: 'Black Sun (Solar Eclipse)',
    type: 'event_exclusive',
    visualTheme: 'Dark solar flares, obsidian halos, void-gold coronas',
    description: 'When the dark moon blots out the celestial sun, dark sun towers awaken.',
    completionRewardBadge: 'badge_black_sun_herald',
    completionTitle: 'Eclipse Master',
    completionPortraitFrame: 'frame_black_sun_corona',
    completionShowcaseBg: 'bg_eclipse_over_eternia',
    skins: [
      { id: 'skin_ecl_radiance', name: 'Black Sun Radiance', towerId: 'eternal_radiance', collectionId: 'col_eclipse', rarity: 'Mythic', theme: 'Eclipse', visualEffect: 'Pitch black solar beam with violet blinding corona', isUnlocked: false }
    ]
  },
  {
    id: 'col_egypt',
    name: 'Pharaoh\'s Legacy (Ancient Egypt)',
    type: 'event_exclusive',
    visualTheme: 'Lapis lazuli, golden scarabs, sandstone obelisks and hieroglyphic curses',
    description: 'Ancient royal desert architecture from the golden necropolis.',
    completionRewardBadge: 'badge_pharaohs_immortal_seal',
    completionTitle: 'Pharaoh of the Sun',
    completionPortraitFrame: 'frame_golden_uraeus_cobra',
    completionShowcaseBg: 'bg_pyramids_of_avarra',
    skins: [
      { id: 'skin_egy_obelisk', name: 'Ra\'s Gilded Monolith', towerId: 'dragonheart_obelisk', collectionId: 'col_egypt', rarity: 'Legendary', theme: 'Egypt', visualEffect: 'Sun rays channeling through a floating pyramid capstone', isUnlocked: false }
    ]
  },
  {
    id: 'col_cyber',
    name: 'Neon Eternia (Cyber Fantasy)',
    type: 'event_exclusive',
    visualTheme: 'Cyberpunk neon cyan and magenta, holographic gridlines, synthwave coils',
    description: 'High-tech future fantasy redesign of kingdom artillery.',
    completionRewardBadge: 'badge_cyber_neon_overdrive',
    completionTitle: 'Cybernet Sovereign',
    completionPortraitFrame: 'frame_holographic_neon_wire',
    completionShowcaseBg: 'bg_synthwave_cyber_city',
    skins: [
      { id: 'skin_cyb_sniper', name: 'Railgun Plasma Sniper', towerId: 'volt_sniper', collectionId: 'col_cyber', rarity: 'Legendary', theme: 'Cyber', visualEffect: 'Neon laser targeting vector accelerating ion darts', isUnlocked: false }
    ]
  },
  {
    id: 'col_royal_ball',
    name: 'Crown of Eternity (Royal Ball)',
    type: 'event_exclusive',
    visualTheme: 'Crystal chandeliers, gilded marble pillars, ballroom masquerade masks',
    description: 'Elegance and noble grace brought to the defensive emplacements.',
    completionRewardBadge: 'badge_royal_ball_masquerade',
    completionTitle: 'Grand Masquerade Sovereign',
    completionPortraitFrame: 'frame_masquerade_gold_filigree',
    completionShowcaseBg: 'bg_imperial_ballroom_grand',
    skins: [
      { id: 'skin_bal_arcanum', name: 'Grand Ballroom Arcanum', towerId: 'grand_arcanum', collectionId: 'col_royal_ball', rarity: 'Mythic', theme: 'Royal Ball', visualEffect: 'Floating crystal ballroom dancers waltzing in arcane starlight', isUnlocked: false }
    ]
  }
];

// 10 Full Seasonal Events (Section 9)
export const SEASONAL_EVENTS_VII: SeasonalEventV7Definition[] = [
  {
    id: 'ev_eid_celebration',
    theme: 'Eid al-Fitr',
    title: 'Moonlit Celebration — Festival of the Crescent',
    description: 'Defend lantern-lit campaign stages and activate festival lanterns to earn Moonlit Tokens.',
    bossId: 'guardian_of_the_crescent',
    specialMapInteraction: 'Activate festival lanterns along the track to illuminate the path and blind creeps.',
    eventMapId: 'map_event_eid_crescent',
    stagesCount: 12,
    missionsCount: 8,
    eventCurrency: 'Crescent Moon Shards',
    skinsOffered: ['skin_dawnlight_crescent', 'skin_elderwood_harmony', 'skin_thunderlord_festival'],
    startDate: '2026-03-20',
    endDate: '2026-04-10',
    isActive: true,
    completionRewardSummary: 'Exclusive "Crescent Moon Sovereign" Title, 5,000 Gems, and Moonlit Avatar Frame'
  },
  {
    id: 'ev_christmas',
    theme: 'Christmas',
    title: 'Winter\'s Eternal Gift — Festival of Solstice',
    description: 'Restore the frozen village by defeating the Frostbound King and delivering seasonal gifts.',
    bossId: 'frostbound_king',
    specialMapInteraction: 'Restore the frozen village boilers to melt ice barriers and free trapped defenders.',
    eventMapId: 'map_event_christmas_village',
    stagesCount: 15,
    missionsCount: 10,
    eventCurrency: 'Holly Berry Medallions',
    skinsOffered: ['skin_frost_snowflake_monarch', 'skin_dragon_winter', 'skin_worldtree_christmas'],
    startDate: '2026-12-15',
    endDate: '2027-01-05',
    isActive: false,
    completionRewardSummary: 'Exclusive "Lord of the Winter Gift" Title, Toymaker Avatar, and 500 Mastery Seals'
  },
  {
    id: 'ev_halloween',
    theme: 'Halloween',
    title: 'Cursed Eternia — Night of the Hollow King',
    description: 'Survive haunted graveyard encounters and seal the evil Pumpkin King away.',
    bossId: 'the_hollow_pumpkin_king',
    specialMapInteraction: 'Activate haunted seals to trap ghostly spirits before they reach the castle.',
    eventMapId: 'map_event_halloween_graveyard',
    stagesCount: 14,
    missionsCount: 9,
    eventCurrency: 'Jack-o\'-Lantern Seeds',
    skinsOffered: ['skin_void_haunted', 'skin_nightfall_graveyard', 'skin_monarch_pumpkin'],
    startDate: '2026-10-20',
    endDate: '2026-11-05',
    isActive: false,
    completionRewardSummary: 'Exclusive "Pumpkin Sovereign" Title, Haunted Carriage Skin, and 100,000 Silver'
  },
  {
    id: 'ev_summer',
    theme: 'Summer',
    title: 'Eternal Summer — The Great Water Festival',
    description: 'Repel the Coastal Leviathan and enjoy tropical midsummer vacation defenses.',
    bossId: 'leviathan_of_the_coast',
    specialMapInteraction: 'Redirect water currents into water slides to wash enemy columns back to start.',
    eventMapId: 'map_event_summer_beach',
    stagesCount: 12,
    missionsCount: 8,
    eventCurrency: 'Sunburst Shells',
    skinsOffered: ['skin_thunder_summer_storm', 'skin_ballista_sunbeam', 'skin_mana_ocean_resort'],
    startDate: '2026-06-20',
    endDate: '2026-07-15',
    isActive: false,
    completionRewardSummary: 'Exclusive "Sunwave Champion" Title and Tropical Beach Lobby Theme'
  },
  {
    id: 'ev_winter',
    theme: 'Winter',
    title: 'Frozen Kingdom — Wrath of the Glacier Queen',
    description: 'Face the ancient Norse frost myths and activate rime mirrors to break ice shields.',
    bossId: 'queen_of_the_glacier',
    specialMapInteraction: 'Activate ancient frost mirrors to focus sunlight and melt ice shields.',
    eventMapId: 'map_event_winter_glacier',
    stagesCount: 13,
    missionsCount: 8,
    eventCurrency: 'Rime Shards',
    skinsOffered: ['skin_ballista_frostwyrm', 'skin_ironclad_glacier', 'skin_ballista_polar_star'],
    startDate: '2026-01-10',
    endDate: '2026-02-01',
    isActive: false,
    completionRewardSummary: 'Exclusive "Glacier Primordial" Title and Frost Wyrm Pet'
  },
  {
    id: 'ev_lunar_new_year',
    theme: 'Lunar New Year',
    title: 'Golden Dragon Dynasty — Imperial Dawn',
    description: 'Honor the imperial dragon ancestors and awaken ancient dragon monuments.',
    bossId: 'golden_wyrm',
    specialMapInteraction: 'Activate dragon monuments to trigger imperial fireworks across the screen.',
    eventMapId: 'map_event_lunar_palace',
    stagesCount: 12,
    missionsCount: 8,
    eventCurrency: 'Lucky Red Envelopes',
    skinsOffered: ['skin_lny_dragon_furnace', 'skin_lny_archer'],
    startDate: '2026-02-05',
    endDate: '2026-02-25',
    isActive: false,
    completionRewardSummary: 'Exclusive "Dragon Emperor" Title and Golden Dragon Wardrobe'
  },
  {
    id: 'ev_spring',
    theme: 'Spring Festival',
    title: 'Blooming Kingdom — Festival of the Rebirth',
    description: 'Help the Bloomheart Matriarch restore enchanted sakura gardens.',
    bossId: 'bloomheart_matriarch',
    specialMapInteraction: 'Restore enchanted gardens to release life pollen healing bastion lives.',
    eventMapId: 'map_event_spring_sakura',
    stagesCount: 11,
    missionsCount: 7,
    eventCurrency: 'Cherry Blossom Petals',
    skinsOffered: ['skin_spring_bloomheart'],
    startDate: '2026-04-15',
    endDate: '2026-05-05',
    isActive: false,
    completionRewardSummary: 'Exclusive "Harbinger of Spring" Title and Sakura Petal Trail'
  },
  {
    id: 'ev_anniversary',
    theme: 'Anniversary',
    title: 'The First Sovereign — Epoch of the Founders',
    description: 'Celebrate the royal anniversary of Bastion of Eternia with legendary challenges.',
    bossId: 'the_first_sovereign',
    specialMapInteraction: 'Activate ancient kingdom relics to call the founders\' spectral army.',
    eventMapId: 'map_event_anniversary_citadel',
    stagesCount: 15,
    missionsCount: 10,
    eventCurrency: 'Founders\' Medallions',
    skinsOffered: ['skin_ann_sovereign'],
    startDate: '2026-08-01',
    endDate: '2026-08-25',
    isActive: false,
    completionRewardSummary: 'Exclusive "First Sovereign" Title, Platinum Crest, and 1,000 Gems'
  },
  {
    id: 'ev_pirate',
    theme: 'Pirate Festival',
    title: 'Seven Seas Raiders — Legend of the Deep Captain',
    description: 'Man ship defenses and broadside the dreaded ghost armada in pirate bay.',
    bossId: 'captain_of_the_deep',
    specialMapInteraction: 'Operate ship broadside defenses to fire grape-shot across harbor lane.',
    eventMapId: 'map_event_pirate_bay',
    stagesCount: 12,
    missionsCount: 8,
    eventCurrency: 'Pieces of Eight',
    skinsOffered: ['skin_pirate_ballista'],
    startDate: '2026-09-10',
    endDate: '2026-09-30',
    isActive: false,
    completionRewardSummary: 'Exclusive "Dread Pirate King" Title and Corsair Galleon Skin'
  },
  {
    id: 'ev_eclipse',
    theme: 'Eclipse',
    title: 'The Black Sun — The Dark Zenith',
    description: 'Align celestial mirrors during the total solar eclipse to survive void invasion.',
    bossId: 'the_black_sun',
    specialMapInteraction: 'Align celestial mirrors to focus eclipse rays and strip enemy void shields.',
    eventMapId: 'map_event_eclipse_citadel',
    stagesCount: 12,
    missionsCount: 8,
    eventCurrency: 'Eclipse Coronas',
    skinsOffered: ['skin_ecl_radiance'],
    startDate: '2026-11-10',
    endDate: '2026-11-28',
    isActive: false,
    completionRewardSummary: 'Exclusive "Eclipse Master" Title and Black Sun Profile Background'
  }
];
