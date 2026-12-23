import { FormationDefinition } from '../types/game';

export const FORMATIONS_DATA: Record<string, FormationDefinition> = {
  standard: {
    id: 'standard',
    name: 'Royal Vanguard Line',
    icon: '⚔️',
    title: 'Balanced Stance',
    description: 'Disciplined military line of Eternia. Grants a balanced stat enhancement across all deployed towers.',
    color: '#eab308',
    buffs: {
      damageBoost: 0.10,
      rangeBoost: 0.10,
      attackSpeedBoost: 0.10,
      specialDescription: 'All deployed towers gain +10% Damage, +10% Range, and +10% Attack Speed.'
    }
  },
  phalanx: {
    id: 'phalanx',
    name: 'Iron Wall Phalanx',
    icon: '🛡️',
    title: 'Defensive Bastion Stance',
    description: 'Tight shield-wall formation. Maximizes Barracks durability, armor, and front-line soldier blocking capability.',
    color: '#3b82f6',
    buffs: {
      targetClasses: ['barracks', 'support'],
      damageBoost: 0.25,
      attackSpeedBoost: 0.20,
      specialDescription: 'Barracks soldiers gain +50% Max HP, +30% Armor, and towers attack 20% faster.'
    }
  },
  arcane_circle: {
    id: 'arcane_circle',
    name: 'Leyline Convergence',
    icon: '🔮',
    title: 'Arcane Focus Array',
    description: 'Channeled magical leylines empower spellcasters with wider splash radius and massive elemental burst potential.',
    color: '#a855f7',
    buffs: {
      targetClasses: ['arcane', 'infernal'],
      damageBoost: 0.25,
      splashBoost: 0.35,
      specialDescription: 'Arcane & Infernal towers gain +35% Splash Radius, +25% Magic Damage, and ignore 30% resistance.'
    }
  },
  marksman: {
    id: 'marksman',
    name: 'Highland Marksman Battery',
    icon: '🏹',
    title: 'Sniper High Ground',
    description: 'Elevated sighting perimeters allowing snipers and archers to strike from massive distances and spot stealth creeps.',
    color: '#10b981',
    buffs: {
      targetClasses: ['ranged'],
      rangeBoost: 0.35,
      critBoost: 0.20,
      specialDescription: 'Ranged towers gain +35% Range, +20% Critical Strike Chance, and ALL detect Stealth/Camo!'
    }
  },
  siege_battery: {
    id: 'siege_battery',
    name: 'Dwarven Heavy Battery',
    icon: '💣',
    title: 'Artillery Shock Line',
    description: 'Heavy artillery placement focused on decimation of armored bosses and giant monster swarms.',
    color: '#f97316',
    buffs: {
      targetClasses: ['siege'],
      damageBoost: 0.40,
      splashBoost: 0.30,
      specialDescription: 'Catapults, Ballistas, and Cannons deal +40% Explosion Damage and double damage against Bosses!'
    }
  },
  tideborne_flank: {
    id: 'tideborne_flank',
    name: 'Tideborne V-Formation',
    icon: '🌊',
    title: 'Abyssal Surge Array',
    description: 'Merfolk water tactics that empower Water and Lightning towers with extreme knockback and devastating electrocute combos.',
    color: '#06b6d4',
    buffs: {
      damageBoost: 0.20,
      attackSpeedBoost: 0.25,
      specialDescription: 'Water attacks knock back 50% farther, Lightning chains 2 extra targets, and Electrocute deals 3x critical!'
    }
  }
};
