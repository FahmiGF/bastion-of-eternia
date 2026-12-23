import { NPCDefinition } from '../types/game';

export const NPCS_DATA: Record<string, NPCDefinition> = {
  eldric_smith: {
    id: 'eldric_smith',
    name: 'Eldric',
    title: 'Master of the Anvil',
    role: 'blacksmith',
    icon: '⚒️',
    avatar: '👨‍🏭',
    greeting: 'Welcome to the royal forge, Commander. Steel and conviction are all that hold the demons back.',
    dialogues: [
      'Every hammer strike tempers the iron against demonic sorcery.',
      'Bring me enough dragon scales, and I can forge a balistraria that shatters titan armor.',
      'A true warrior never blames their blade, but a dull edge will get your castle razed.'
    ]
  },
  mira_alchemist: {
    id: 'mira_alchemist',
    name: 'Mira',
    title: 'Grand Alchemist of the Gilded Rose',
    role: 'alchemist',
    icon: '⚗️',
    avatar: '👩‍🔬',
    greeting: 'Watch where you step! That volatile vial took me three solar cycles to brew.',
    dialogues: [
      'Magic isn’t just words and wands; it is precise chemistry of leylines and crushed void petals.',
      'If you need a draught to push your archers beyond mortal limits, you came to the right atelier.',
      'Demons hate sulfur and sanctified ether. Lucky for us, I have plenty of both.'
    ]
  },
  kael_archivist: {
    id: 'kael_archivist',
    name: 'Kael',
    title: 'Keeper of the Forgotten Archives',
    role: 'archivist',
    icon: '📜',
    avatar: '🧙‍♂️',
    greeting: 'Greetings, seeker of truth. History holds the answers to defeating every ancient terror.',
    dialogues: [
      'The Nameless King was not always a specter. He was the bravest defender this continent ever crowned.',
      'I have deciphered fragments of the Celestial Starcharts. There are relics buried beneath the battlefield.',
      'Knowledge is sharper than any broadsword. Study your enemy before you sound the war horns.'
    ]
  },
  commander_valerius: {
    id: 'commander_valerius',
    name: 'High Commander Valerius',
    title: 'Marshal of the Iron Vanguard',
    role: 'commander',
    icon: '🛡️',
    avatar: '💂',
    greeting: 'Stand at attention! The outer walls are holding, but wave after wave tests our line.',
    dialogues: [
      'Formation is everything. A disciplined phalanx will hold against a hundred void orcs.',
      'I need field reports from Chapter 20. Do not let those Wyvern flights breach our rear line.',
      'Your command on the battlefield has earned the respect of the High Council.'
    ]
  },
  fenrick_merchant: {
    id: 'fenrick_merchant',
    name: 'Fenrick',
    title: 'The Shadowbroker Merchant',
    role: 'merchant',
    icon: '💰',
    avatar: '🧝',
    greeting: 'Pst! Over here, Commander. The finest black market scrolls, guaranteed not cursed... mostly.',
    dialogues: [
      'Silver opens doors, but Void Crystals open whole new dimensions of power.',
      'I found these tactical charms in the ruins of the Sunken Citadel. Interested?',
      'Discounts? For saving the world? My friend, saving the world is expensive business!'
    ]
  },
  seraphina_oracle: {
    id: 'seraphina_oracle',
    name: 'Seraphina',
    title: 'Oracle of the Dawn Goddess',
    role: 'oracle',
    icon: '✨',
    avatar: '🧕',
    greeting: 'The Dawn smiles upon our bastion, child. The shadows lengthen, but the light shall not falter.',
    dialogues: [
      'I have seen visions of three ancient leviathans waking from their slumber.',
      'Consecrate your towers with holy light, and the Nether lords will burn upon approach.',
      'Prayers strengthen the spirit, but steel and cannon fire resolve the physical realm.'
    ]
  },
  torvald_tinker: {
    id: 'torvald_tinker',
    name: 'Torvald',
    title: 'Master Clockwork Mechanist',
    role: 'tinker',
    icon: '⚙️',
    avatar: '🧑‍🔧',
    greeting: 'Clank, buzz, whir! Ah! Don’t touch that switch, it reverses localized gravity!',
    dialogues: [
      'Who needs ancient magic when you have hydraulic gears and pressurized steam cannons?',
      'If you fuse an Ember Cannon with a Stormcaller, the explosive resonance is magnificent!',
      'Gears never get exhausted, and constructs never flinch under demonic intimidation.'
    ]
  },
  sylas_wanderer: {
    id: 'sylas_wanderer',
    name: 'Sylas',
    title: 'The Shadow Wanderer',
    role: 'wanderer',
    icon: '🗡️',
    avatar: '🥷',
    greeting: 'Step lightly. The shadows have eyes, and the abyss has hungry ears.',
    dialogues: [
      'The demons use cloaking runes. Always keep a Scout Compass or a high-tier Ranger ready.',
      'I walked the Hollow Trenches and returned with this relic. Treat it with care.',
      'Honor won’t keep you alive when an assassin strikes from your blind spot.'
    ]
  },
  lyanna_druid: {
    id: 'lyanna_druid',
    name: 'Archdruid Lyanna',
    title: 'Guardian of the Whispering Roots',
    role: 'oracle',
    icon: '🌿',
    avatar: '🧝‍♀️',
    greeting: 'The forest weeps from the corruption, but the ancient roots still remember their strength.',
    dialogues: [
      'Nature is patient, but when provoked, its wrath is more devastating than any siege engine.',
      'Plant your towers where the soil is rich with ley energy to amplify their regeneration.',
      'The beasts of the wild fight beside us as long as we protect the sacred hearth.'
    ]
  },
  moros_gravedigger: {
    id: 'moros_gravedigger',
    name: 'Moros',
    title: 'Cryptkeeper of the Ashen Gate',
    role: 'archivist',
    icon: '💀',
    avatar: '🧟',
    greeting: 'Hehehe... so many corpses, so little graveyard space. Another battle won, Commander?',
    dialogues: [
      'The dead don’t stay buried when the Blood Moon rises over Chapter 30.',
      'Necromancy is misunderstood. It’s just recycling fallen matter for sovereign defense!',
      'Mind the bones near the southern trench. Some still have teeth.'
    ]
  }
};
