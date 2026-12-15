export type CardEffect = 'strike' | 'ward' | 'mend' | 'rewrite' | 'insight' | 'bind';

export interface RoleCard {
  id: string;
  name: string;
  epithet: string;
  fate: string;
  ability: string;
  description: string;
  effect: CardEffect;
  power: number;
}

export const cards: RoleCard[] = [
  { id: 'apollo', name: 'Apollo', epithet: 'The Clear Sight', fate: 'A truth revealed can still wound the one who sees it.', ability: 'Unclouded Sight', description: 'Read the enemy’s next intent. Draw a card and gain 1 Favor.', effect: 'insight', power: 1 },
  { id: 'athena', name: 'Athena', epithet: 'The Measured Hand', fate: 'Wisdom is the shape of a choice made before the blade falls.', ability: 'Aegis of Counsel', description: 'Raise a ward that absorbs 4 damage from the next enemy turn.', effect: 'ward', power: 4 },
  { id: 'aphrodite', name: 'Aphrodite', epithet: 'The Tender Bond', fate: 'Love binds as surely as law, and sometimes more gently.', ability: 'Golden Thread', description: 'Restore 4 Will and soften the burden carried by the party.', effect: 'mend', power: 4 },
  { id: 'hades', name: 'Hades', epithet: 'The Quiet Gate', fate: 'What is lost is not always gone; what returns is never unchanged.', ability: 'Open the Gate', description: 'Deal 3 damage to a chosen foe. Gain 1 Favor if it falls.', effect: 'strike', power: 3 },
  { id: 'oedipus', name: 'Oedipus', epithet: 'The Unveiled King', fate: 'The answer waits behind the question you fear to ask.', ability: 'Name the Riddle', description: 'Deal 2 damage and expose a weakness: the next hit against that foe deals +2.', effect: 'insight', power: 2 },
  { id: 'medea', name: 'Medea', epithet: 'The Unbound Flame', fate: 'A life remade carries the heat of every bridge it burns.', ability: 'Rewrite the Vow', description: 'Spend 1 Thread to deal 6 damage. Without Thread, deal 3 and gain 1 Burden.', effect: 'rewrite', power: 6 },
  { id: 'persephone', name: 'Persephone', epithet: 'The Returning Spring', fate: 'Every descent keeps the shape of a way home.', ability: 'Pomegranate Bloom', description: 'Restore 3 Will and return one discarded card to your hand.', effect: 'mend', power: 3 },
  { id: 'zeus', name: 'Zeus', epithet: 'The Storm Crown', fate: 'Authority can command the sky, but not the weather within.', ability: 'Thunder Decree', description: 'Deal 4 damage to a chosen foe. The Chorus also loses 1 Resolve.', effect: 'strike', power: 4 },
  { id: 'poseidon', name: 'Poseidon', epithet: 'The Unquiet Sea', fate: 'A tide pushed aside will return with another name.', ability: 'Undertow', description: 'Deal 3 damage and delay the target’s next attack.', effect: 'bind', power: 3 },
  { id: 'artemis', name: 'Artemis', epithet: 'The Wild Moon', fate: 'The forest remembers every path taken in haste.', ability: 'Moonlit Arrow', description: 'Deal 4 damage to a foe that has not acted this round.', effect: 'strike', power: 4 },
  { id: 'dionysus', name: 'Dionysus', epithet: 'The Open Mask', fate: 'A role performed long enough can become a second self.', ability: 'Unmask the Chorus', description: 'Reveal the enemy plan, draw a card, and gain 1 Favor.', effect: 'insight', power: 1 },
  { id: 'ajax', name: 'Ajax', epithet: 'The Last Shield', fate: 'Even the strongest arm must choose what it stands between.', ability: 'Shield of Salamis', description: 'Deal 3 damage and gain a ward for 2 incoming damage.', effect: 'strike', power: 3 },
  { id: 'cassandra', name: 'Cassandra', epithet: 'The Unbelieved', fate: 'A warning is still a gift, even when no one takes it.', ability: 'Foretell the Blow', description: 'Cancel one enemy attack and draw a card.', effect: 'bind', power: 2 },
  { id: 'demeter', name: 'Demeter', epithet: 'The Patient Harvest', fate: 'Grief can leave the earth barren; care can bring it back.', ability: 'Harvest of Ash', description: 'Restore 3 Will and gain 1 Favor.', effect: 'mend', power: 3 },
  { id: 'hermes', name: 'Hermes', epithet: 'The Crossroads', fate: 'Every road is a promise to meet another version of yourself.', ability: 'Mercury’s Passage', description: 'Draw 2 cards. The next card played this round costs no Thread.', effect: 'insight', power: 2 },
  { id: 'ares', name: 'Ares', epithet: 'The Red Answer', fate: 'Violence resolves a question and leaves the answer behind.', ability: 'Spear of Enyo', description: 'Deal 5 damage and gain 1 Burden.', effect: 'strike', power: 5 },
  { id: 'hestia', name: 'Hestia', epithet: 'The Kept Hearth', fate: 'A refuge is not an escape; it is a place to begin again.', ability: 'Hearthfire', description: 'Restore 2 Will and raise a ward for 2 damage.', effect: 'mend', power: 2 },
  { id: 'odysseus', name: 'Odysseus', epithet: 'The Long Return', fate: 'A clever detour may still lead to the shore you left.', ability: 'Borrowed Wind', description: 'Deal 2 damage, draw a card, and reduce Burden by 1.', effect: 'insight', power: 2 },
  { id: 'penelope', name: 'Penelope', epithet: 'The Unfinished Loom', fate: 'To wait can be a craft; to unravel can be an answer.', ability: 'Day’s Weaving', description: 'Gain a ward for 5 damage. Keep one card in hand through the next reshuffle.', effect: 'ward', power: 5 },
  { id: 'hera', name: 'Hera', epithet: 'The Oath-Keeper', fate: 'A vow can shelter a household or close around it like a cage.', ability: 'Sanctuary of Hera', description: 'Gain a ward for 4 damage and 1 Favor.', effect: 'ward', power: 4 },
  { id: 'hephaestus', name: 'Hephaestus', epithet: 'The Patient Forge', fate: 'What is broken can be shaped again, though the seam remains.', ability: 'Bronze Recasting', description: 'Deal 3 damage and restore 2 Will.', effect: 'strike', power: 3 },
  { id: 'heracles', name: 'Heracles', epithet: 'The Burden-Bearer', fate: 'Strength is measured by what you refuse to pass onward.', ability: 'Labour of Atlas', description: 'Deal 5 damage. If the target survives, gain a ward for 2.', effect: 'strike', power: 5 },
  { id: 'iphigenia', name: 'Iphigenia', epithet: 'The Offered Name', fate: 'The price demanded by the powerful is not the same as consent.', ability: 'Unspent Offering', description: 'Restore 4 Will; gain 1 Thread if Will was below half.', effect: 'mend', power: 4 },
  { id: 'electra', name: 'Electra', epithet: 'The House of Memory', fate: 'The past may ask to be witnessed without being obeyed.', ability: 'Remember the House', description: 'Deal 2 damage and expose the target for +2 damage from the next hit.', effect: 'strike', power: 2 },
  { id: 'orpheus', name: 'Orpheus', epithet: 'The Second Song', fate: 'A song can lead you through the dark; looking back is still a choice.', ability: 'Song Below', description: 'Deal 2 damage, recover a discarded card, and gain 1 Favor.', effect: 'insight', power: 2 },

  // Second cast: the house below, the dead who owe, Knossos roads, the strange circle.
  { id: 'zagreus', name: 'Zagreus', epithet: 'The First Blood', fate: 'A son may inherit a kingdom without inheriting its verdict.', ability: 'Blood of the House', description: 'Deal 3 damage to a chosen foe. Every ending sends him back to the fight.', effect: 'strike', power: 3 },
  { id: 'nyx', name: 'Nyx', epithet: 'The Night Made Mother', fate: 'The dark that shelters you is the same dark that hides your enemy.', ability: 'Cloak of Night', description: 'Raise a ward that absorbs 5 damage from the next enemy turn.', effect: 'ward', power: 5 },
  { id: 'thanatos', name: 'Thanatos', epithet: 'The Gentle End', fate: 'Mercy and death can arrive in the same hand.', ability: 'The Debt Collected', description: 'Deal 4 damage and delay the target\'s next attack.', effect: 'bind', power: 4 },
  { id: 'megaera', name: 'Megaera', epithet: 'The First Fury', fate: 'A punishment repeated often enough becomes a habit of the punisher.', ability: 'Whip of the Erinyes', description: 'Deal 4 damage to a chosen foe.', effect: 'strike', power: 4 },
  { id: 'hypnos', name: 'Hypnos', epithet: 'The Soft Sleep', fate: 'Forgetting is a kindness until someone asks you to remember.', ability: 'River of Lethe', description: 'Restore 3 Will and let the party set down some of its weariness.', effect: 'mend', power: 3 },
  { id: 'chaos', name: 'Chaos', epithet: 'The First Void', fate: 'Before the first law there was room for anything, including a different ending.', ability: 'Unmake the Shape', description: 'Spend 1 Thread to deal 5 damage. Without Thread, deal 3 and gain 1 Burden.', effect: 'rewrite', power: 5 },
  { id: 'achilles', name: 'Achilles', epithet: 'The Swift-Heeled', fate: 'The one place you refuse to guard is the place that will be found.', ability: 'Spear of Phthia', description: 'Deal 4 damage to a chosen foe.', effect: 'strike', power: 4 },
  { id: 'patroclus', name: 'Patroclus', epithet: 'The Other Half', fate: 'To be remembered well is to be mourned twice.', ability: 'The Kind Hand', description: 'Restore 4 Will and steady the party\'s nerve.', effect: 'mend', power: 4 },
  { id: 'sisyphus', name: 'Sisyphus', epithet: 'The Returning Stone', fate: 'Repetition is not defeat while the will to lift remains.', ability: 'The Weight and the Hill', description: 'Raise a ward that absorbs 4 damage from the next enemy turn.', effect: 'ward', power: 4 },
  { id: 'charon', name: 'Charon', epithet: 'The Ferryman\'s Due', fate: 'Every crossing has a price, and the price is never the one you planned.', ability: 'The Coin and the Pole', description: 'Deal 3 damage and delay the target\'s next attack.', effect: 'bind', power: 3 },
  { id: 'eurydice', name: 'Eurydice', epithet: 'The Grove\'s Song', fate: 'What grows in the dark still grows toward something.', ability: 'Green and Low', description: 'Restore 4 Will.', effect: 'mend', power: 4 },
  { id: 'cerberus', name: 'Cerberus', epithet: 'The Three-Jawed Watch', fate: 'A guard that never sleeps forgets what it is guarding.', ability: 'The Gate Holds', description: 'Raise a ward that absorbs 5 damage from the next enemy turn.', effect: 'ward', power: 5 },
  { id: 'theseus', name: 'Theseus', epithet: 'The Certain Crown', fate: 'Certainty is a wall, and walls decide who is inside.', ability: 'Wall of Athens', description: 'Raise a ward that absorbs 4 damage from the next enemy turn.', effect: 'ward', power: 4 },
  { id: 'asterius', name: 'Asterius', epithet: 'The Horned Name', fate: 'A name given by enemies can outlast the one given at birth.', ability: 'Labyrinth Charge', description: 'Deal 5 damage to a chosen foe.', effect: 'strike', power: 5 },
  { id: 'ariadne', name: 'Ariadne', epithet: 'The Given Thread', fate: 'A way out is only useful to someone who intends to return.', ability: 'Follow the Line', description: 'Read the enemy\'s next intent. Draw a card and gain 1 Favor.', effect: 'insight', power: 1 },
  { id: 'icarus', name: 'Icarus', epithet: 'The Near Sun', fate: 'The height is real. So is the fall, and it costs the same.', ability: 'Wax and Feather', description: 'Deal 5 damage to a chosen foe.', effect: 'strike', power: 5 },
  { id: 'medusa', name: 'Medusa', epithet: 'The Gaze Unasked', fate: 'A face that cannot be looked at is still a face that wants witness.', ability: 'Turn the Eye', description: 'Deal 3 damage and delay the target\'s next attack.', effect: 'bind', power: 3 },
  { id: 'scylla', name: 'Scylla', epithet: 'The Six-Necked Name', fate: 'The sea keeps no record of which side of the strait was right.', ability: 'The Strait\'s Teeth', description: 'Deal 4 damage to a chosen foe.', effect: 'strike', power: 4 },
  { id: 'hecate', name: 'Hecate', epithet: 'The Threefold Lamp', fate: 'A door is a question, and every key is an answer with a price.', ability: 'Crossroads and Keys', description: 'Read the enemy\'s next intent. Draw a card.', effect: 'insight', power: 2 },
  { id: 'melinoe', name: 'Melinoë', epithet: 'The Night-Born', fate: 'The dead may be honoured without being obeyed.', ability: 'Two Hands, One Vow', description: 'Restore 4 Will.', effect: 'mend', power: 4 },
  { id: 'nemesis', name: 'Nemesis', epithet: 'The Owed Blade', fate: 'Justice and revenge share a scale and never share a verdict.', ability: 'Measure and Repay', description: 'Deal 4 damage to a chosen foe.', effect: 'strike', power: 4 },
  { id: 'eris', name: 'Eris', epithet: 'The Golden Apple', fate: 'A gift that divides is still a gift, and it is never free.', ability: 'Disharmony', description: 'Spend 1 Thread to deal 5 damage. Without Thread, deal 3 and gain 1 Burden.', effect: 'rewrite', power: 5 },
  { id: 'circe', name: 'Circe', epithet: 'The Cup That Binds', fate: 'Being changed is not the same as being less.', ability: 'The Second Shape', description: 'Deal 2 damage and delay the target\'s next attack.', effect: 'bind', power: 2 },
  { id: 'echo', name: 'Echo', epithet: 'The Voice Remaining', fate: 'What remains of a voice can still answer for it.', ability: 'The Last Word', description: 'Restore 3 Will.', effect: 'mend', power: 3 },
];

export interface MinorArcana {
  id: string;
  name: string;
  suit: 'Wands' | 'Cups' | 'Swords' | 'Pentacles';
  image: string;
  upright: string;
  reversed: string;
}

export const minorArcana: MinorArcana[] = [
  { id: 'ace-wands', name: 'Ace of Wands', suit: 'Wands', image: './minor/ace-wands.png', upright: 'A first spark asks for courage and a beginning.', reversed: 'The flame is real, but its direction is not yet clear.' },
  { id: 'two-cups', name: 'Two of Cups', suit: 'Cups', image: './minor/two-cups.png', upright: 'Trust grows through a mutual and honest exchange.', reversed: 'A bond needs balance before it can be relied upon.' },
  { id: 'three-swords', name: 'Three of Swords', suit: 'Swords', image: './minor/three-swords.png', upright: 'A difficult truth can open the way to healing.', reversed: 'Grief is loosening; do not mistake tenderness for weakness.' },
  { id: 'four-pentacles', name: 'Four of Pentacles', suit: 'Pentacles', image: './minor/four-pentacles.png', upright: 'Protect what matters, but leave room for it to grow.', reversed: 'A guarded hand may be holding too tightly.' },
  { id: 'six-cups', name: 'Six of Cups', suit: 'Cups', image: './minor/six-cups.png', upright: 'Memory offers comfort when it is welcomed, not obeyed.', reversed: 'The past is ready to be seen from a new distance.' },
  { id: 'seven-wands', name: 'Seven of Wands', suit: 'Wands', image: './minor/seven-wands.png', upright: 'Stand by the choice you have made; your ground can hold.', reversed: 'You need not defend every battle to keep your conviction.' },
];

// The Ancient Echoes DLC. A power older than the gods: minor arcana cards that
// join the oracle reading and the archive, never the run's draft.
export type EchoHouseId = 'lights' | 'signs';

export interface EchoCard {
  id: string;
  name: string;
  house: EchoHouseId;
  image: string;
  upright: string;
  reversed: string;
}

export const echoHouses: { id: EchoHouseId; title: string; blurb: string }[] = [
  { id: 'lights', title: 'The Twelve Lights', blurb: 'I to XII. The sky the gods were born beneath.' },
  { id: 'signs', title: 'The Twelve Signs', blurb: 'The circle the sky turns through, older than any calendar.' },
];

export const ancientEchoes: EchoCard[] = [
  { id: 'the-sun', name: 'The Sun', house: 'lights', image: './echoes/the-sun.png', upright: 'What you kept in the dark has nowhere left to stand.', reversed: 'A light this fierce can become a glare no one is allowed to look into.' },
  { id: 'the-moon', name: 'The Moon', house: 'lights', image: './echoes/the-moon.png', upright: 'Not every shape that walks at night is what it looks like. Walk slowly.', reversed: 'The tide under your fear is older than the fear, and it is turning.' },
  { id: 'mercury', name: 'Mercury', house: 'lights', image: './echoes/mercury.png', upright: 'A message is a door, and it opens on both sides.', reversed: 'A word travels faster than its meaning. Let the meaning catch up.' },
  { id: 'venus', name: 'Venus', house: 'lights', image: './echoes/venus.png', upright: 'What you love tells you what you are willing to lose.', reversed: 'Beauty kept behind glass feeds nobody, least of all its keeper.' },
  { id: 'mars', name: 'Mars', house: 'lights', image: './echoes/mars.png', upright: 'The edge is honest. Only the hand that raises it can lie.', reversed: 'A war kept warm indoors becomes the only fire you know how to tend.' },
  { id: 'jupiter', name: 'Jupiter', house: 'lights', image: './echoes/jupiter.png', upright: 'A throne is only a chair until someone swears by it.', reversed: 'Abundance that never rests is only another kind of hunger.' },
  { id: 'saturn', name: 'Saturn', house: 'lights', image: './echoes/saturn.png', upright: 'Time takes its share before you feel the loss. Measure before you promise.', reversed: 'The wall you built against the pain is now the thing you are leaning on.' },
  { id: 'uranus', name: 'Uranus', house: 'lights', image: './echoes/uranus.png', upright: 'The sky breaks open, and nobody who watched it stays the same.', reversed: 'A change that arrives too fast still arrives. Let it land before you name it.' },
  { id: 'neptune', name: 'Neptune', house: 'lights', image: './echoes/neptune.png', upright: 'The sea keeps no memory of what it promised yesterday.', reversed: 'The mist will lift without your permission. Stand on a stone you have touched.' },
  { id: 'pluto', name: 'Pluto', house: 'lights', image: './echoes/pluto.png', upright: 'What was buried still owns the ground above it.', reversed: 'You can come back from below carrying the dark, or being carried by it.' },
  { id: 'the-star', name: 'The Star', house: 'lights', image: './echoes/the-star.png', upright: 'The light you steer by was there before you learned its name.', reversed: 'A wish is a direction before it is a fate. Keep the road, and let the wish change.' },
  { id: 'the-comet', name: 'The Comet', house: 'lights', image: './echoes/the-comet.png', upright: 'A sign that comes once should be read while it is still moving.', reversed: 'Some signs are sent to open the sky, not to stay in it.' },

  { id: 'aries', name: 'Aries', house: 'signs', image: './echoes/aries.png', upright: 'The first step goes to whoever takes it before the road is sure.', reversed: 'Do not charge a second time until you know what you are charging into.' },
  { id: 'taurus', name: 'Taurus', house: 'signs', image: './echoes/taurus.png', upright: 'What is made slowly keeps its shape in the hand.', reversed: 'Hold what you have loosely enough to set it down.' },
  { id: 'gemini', name: 'Gemini', house: 'signs', image: './echoes/gemini.png', upright: 'Two answers wait in the same breath. For now you may keep both.', reversed: 'Say it out loud long enough and the road will pick one for you.' },
  { id: 'cancer', name: 'Cancer', house: 'signs', image: './echoes/cancer.png', upright: 'Home is a shore the tide keeps coming back to.', reversed: 'A shelter held too long becomes a shell.' },
  { id: 'leo', name: 'Leo', house: 'signs', image: './echoes/leo.png', upright: 'The fire you are was meant to be seen, not least by you.', reversed: 'A crown worn only for the crowd hides the face beneath it.' },
  { id: 'virgo', name: 'Virgo', house: 'signs', image: './echoes/virgo.png', upright: 'Small things kept faithfully turn into a harvest.', reversed: 'Not every flaw is worth your hands. Spend the skill on what matters.' },
  { id: 'libra', name: 'Libra', house: 'signs', image: './echoes/libra.png', upright: 'Weigh both pans, then choose. The scales will not choose for you.', reversed: 'Balance is a way of walking, not a place you arrive at.' },
  { id: 'scorpio', name: 'Scorpio', house: 'signs', image: './echoes/scorpio.png', upright: 'What has ended is still asking to be buried properly.', reversed: 'The sting you keep in the dark is waiting only for leave to heal.' },
  { id: 'sagittarius', name: 'Sagittarius', house: 'signs', image: './echoes/sagittarius.png', upright: 'Aim past the target you can see, and walk toward the one you cannot.', reversed: 'The road will tell you who you are, if you keep walking without asking it to.' },
  { id: 'capricorn', name: 'Capricorn', house: 'signs', image: './echoes/capricorn.png', upright: 'The mountain does not care how long it takes. Only the climb makes a summit.', reversed: 'A promise to climb is worth nothing if you never meant to start.' },
  { id: 'aquarius', name: 'Aquarius', house: 'signs', image: './echoes/aquarius.png', upright: 'What you pour out returns to the world in a shape you did not plan.', reversed: 'Keep back some of the water. A cup that empties itself cracks.' },
  { id: 'pisces', name: 'Pisces', house: 'signs', image: './echoes/pisces.png', upright: 'Two currents pull from opposite sides. Let both of them carry you a while.', reversed: 'Not every feeling is a tide. Some of them are only weather.' },
];

export const echoHouse = (id: EchoHouseId) => echoHouses.find((house) => house.id === id)!;

export const chapters = [
  {
    title: 'The Unburied',
    place: 'THEBES · EASTERN GATE',
    subtitle: 'A city has mistaken silence for peace.',
    opening: 'At dusk, Antigone kneels beside a body the city has forbidden the earth to receive. Creon’s order is carved into the gate. The Chorus watches from the steps, waiting to learn what obedience costs.',
    objective: 'Break the decree’s hold before the last light leaves the gate.',
    omen: 'Enemies pursue a marked life. They strike for the Will damage shown beside their portrait only when adjacent; otherwise they advance.',
    enemies: [
      { id: 'guard', name: 'Palace Guard', hp: 11, damage: 3, cell: 3, intent: 'ADVANCE · 3' },
      { id: 'decree', name: 'King’s Decree', hp: 13, damage: 3, cell: 5, intent: 'ADVANCE · 3' },
    ],
    choiceTitle: 'What shall the city remember?',
    choices: [
      { title: 'Bury the dead', text: 'Let grief become a law the living can keep.', kind: 'mercy' },
      { title: 'Read the decree aloud', text: 'Make every citizen hear the price of obedience.', kind: 'defiance' },
    ],
  },
  {
    title: 'The Red Vow',
    place: 'CORINTH · THE BRIDAL HALL',
    subtitle: 'An oath has outlived the love that made it.',
    opening: 'Medea stands beyond the wedding torches. Jason’s new promise is being celebrated inside, while an older vow burns in the courtyard. No god speaks first. The cards wait for a witness.',
    objective: 'Unmake the oath’s violence without surrendering your own voice.',
    omen: 'Enemies pursue a marked life. They strike for the Will damage shown beside their portrait only when adjacent; otherwise they advance.',
    enemies: [
      { id: 'vow', name: 'Broken Vow', hp: 15, damage: 4, cell: 2, intent: 'ADVANCE · 4' },
      { id: 'bride', name: 'Golden Bride', hp: 13, damage: 3, cell: 4, intent: 'ADVANCE · 3' },
    ],
    choiceTitle: 'What will you offer Medea?',
    choices: [
      { title: 'Give her a road out', text: 'No promise is worth a life taken in its name.', kind: 'mercy' },
      { title: 'Let the oath answer itself', text: 'A broken vow must be seen in the light it made.', kind: 'reckoning' },
    ],
  },
  {
    title: 'The Labyrinth’s Echo',
    place: 'KNOSSOS · THE BRONZE MAZE',
    subtitle: 'A monster is what remains when a name is taken away.',
    opening: 'Beneath the palace at Knossos, the old maze opens again. The Minotaur guards a secret the court buried with him; a bronze sentinel keeps the way sealed. Ariadne’s thread trembles in your hand.',
    objective: 'Enter the maze, face what was made monstrous, and choose what may leave it.',
    omen: 'The Minotaur hunts the nearest ally. The Sentinel protects the maze and punishes anyone who approaches.',
    enemies: [
      { id: 'labyrinth-minotaur', name: 'The Minotaur', hp: 20, damage: 4, cell: 2, intent: 'ADVANCE · 4' },
      { id: 'labyrinth-sentinel', name: 'Bronze Sentinel', hp: 15, damage: 3, cell: 4, intent: 'ADVANCE · 3' },
    ],
    choiceTitle: 'What name will you give the monster?',
    choices: [
      { title: 'Open the gate', text: 'Let the one called monster choose a life beyond the maze.', kind: 'mercy' },
      { title: 'Carry the truth into daylight', text: 'The court must answer for the labyrinth it built.', kind: 'defiance' },
    ],
  },
  {
    title: 'The Fates’ Loom',
    place: 'DELPHI · THE INNER SANCTUARY',
    subtitle: 'The final thread is already in your hand.',
    opening: 'The sanctuary opens beneath the mountain. Clotho spins, Lachesis measures, and Atropos holds the shears. The cards you carried here are no longer predictions. They are testimony.',
    objective: 'Face the last measure, then choose what the loom may keep.',
    omen: 'Enemies pursue a marked life. They strike for the Will damage shown beside their portrait only when adjacent; otherwise they advance.',
    enemies: [
      { id: 'atropos', name: 'Atropos', hp: 18, damage: 4, cell: 2, intent: 'ADVANCE · 4' },
      { id: 'chorus', name: 'Chorus of Threads', hp: 15, damage: 4, cell: 4, intent: 'ADVANCE · 4' },
    ],
    choiceTitle: 'How will you answer the Fates?',
    choices: [
      { title: 'Cut the thread', text: 'A future that cannot change is only another prison.', kind: 'rewrite' },
      { title: 'Carry the thread forward', text: 'Accept the cost. Refuse to pass it on unchanged.', kind: 'accept' },
    ],
  },
];

export const cardById = (id: string) => cards.find((card) => card.id === id)!;
