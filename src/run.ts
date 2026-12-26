export const difficulties = {
  Story: { will: 20, recovery: 5, health: 0.8, description: 'Gentler foes. An extra action every round.' },
  Oracle: { will: 16, recovery: 3, health: 1, description: 'Start with two actions. Reinforcements from Act II.' },
  Nemesis: { will: 14, recovery: 2, health: 1.1, description: 'An extra hunter in every act. Only one rescue per act.' },
};
export type Difficulty = keyof typeof difficulties;

export const gifts = {
  laurel: ['Laurel of Apollo', 'Your first round in each act grants an extra action.'],
  ash: ['Ash of Troy', 'Strikes deal 2 more damage against wounded enemies.'],
  scales: ['Golden Scales', 'Start each act with 4 Ward.'],
  spindle: ['Silver Spindle', 'Gain 2 Thread at the start of each act.'],
  flame: ['Sacred Flame', 'Mend grants 2 Ward, even at full Will.'],
  mirror: ['Mirror Shield', 'When a ward absorbs an entire blow, reflect 3 damage.'],
  owl: ['Ivory Owl', 'Insight exposes its target for 2 extra damage on the next hit.'],
  thorn: ['Crown of Thorns', 'Bind deals 2 extra damage to an exposed or stunned foe.'],
  bell: ['Funeral Bell', 'Every foe slain by a card restores 3 Will.'],
  ember: ['Last Ember', 'At half Will or below, your attacks deal 2 extra damage.'],
  seal: ['Royal Seal', 'Ward cards grant 1 Thread.'],
  blood: ['Blood Oath', 'Rewrite deals 3 extra damage when you spend Thread.'],
} as const;
export type Gift = keyof typeof gifts;

export const reinforcements = [
  { id: 'labyrinth-guard', name: 'Bow Guard', hp: 5, damage: 2, range: 2 },
  { id: 'labyrinth-warden', name: 'Iron Warden', hp: 8, damage: 2, range: 1 },
  { id: 'labyrinth-fury', name: 'Fury', hp: 4, damage: 4, range: 1 },
];
