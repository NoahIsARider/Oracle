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

export const newcomers: RoleCard[] = [
  {"name":"Jason","id":"jason","epithet":"The Captain","fate":"A borrowed wind still has a price.","ability":"All Hands","effect":"strike","power":4,"description":"Deal 4 damage, plus 2 with at least four allies."},
  {"name":"Daedalus","id":"daedalus","epithet":"The Maker","fate":"A door is a promise made by the architect.","ability":"Hidden Hinge","effect":"ward","power":3,"description":"Gain 3 Ward and 1 Thread."},
  {"name":"Minos","id":"minos","epithet":"The Judge","fate":"The labyrinth had room for its maker.","ability":"Sentence","effect":"bind","power":2,"description":"Deal 2 damage, stun and expose the target."},
  {"name":"Helen","id":"helen","epithet":"The Witness","fate":"No one asked what I saw from the wall.","ability":"Two Shores","effect":"insight","power":1,"description":"Gain 1 Favor and remove 1 Burden."},
  {"name":"Clytemnestra","id":"clytemnestra","epithet":"The Waiting Queen","fate":"I kept the house exactly as he left it.","ability":"Homecoming","effect":"strike","power":5,"description":"Deal 5 damage, plus 3 below half Will."},
  {"name":"Andromache","id":"andromache","epithet":"The Survivor","fate":"I know the weight of an empty helmet.","ability":"Last Embrace","effect":"mend","power":4,"description":"Restore 4 Will and gain 2 Ward."},
  {"id":"cronus","name":"Cronus","epithet":"The Last Harvest","fate":"My father heard the same prophecy.","ability":"Sickle of Hours","effect":"bind","power":3,"description":"Deal 3 damage and stun."},
  {"id":"rhea","name":"Rhea","epithet":"The Hidden Child","fate":"A stone once cried in my arms.","ability":"Swaddled Stone","effect":"ward","power":5,"description":"Gain 5 Ward."},
  {"id":"prometheus","name":"Prometheus","epithet":"The Fire Thief","fate":"They counted the embers. They forgot the hands.","ability":"Stolen Flame","effect":"rewrite","power":8,"description":"Spend 1 Thread for 8 damage. Without it, deal 3 and gain 1 Burden."},
  {"id":"atlas","name":"Atlas","epithet":"The Bearing Sky","fate":"Let me put it down for one dawn.","ability":"Firmament","effect":"ward","power":6,"description":"Gain 6 Ward."},
  {"id":"gaia","name":"Gaia","epithet":"First Ground","fate":"Even the grave returns a seed.","ability":"Deep Roots","effect":"mend","power":5,"description":"Restore 5 Will."},
  {"id":"mnemosyne","name":"Mnemosyne","epithet":"Mother of Memory","fate":"Name the dead before you count them.","ability":"Recall","effect":"insight","power":1,"description":"Recover a discarded card and gain 1 Favor."},
  {"id":"perseus","name":"Perseus","epithet":"The Mirror","fate":"I survived by looking away.","ability":"Reflected Blade","effect":"strike","power":6,"description":"Deal 6 damage."},
  {"id":"hector","name":"Hector","epithet":"The Tamer of Horses","fate":"My son knows me better without the helm.","ability":"City Wall","effect":"ward","power":5,"description":"Gain 5 Ward."},
  {"id":"antigone","name":"Antigone","epithet":"The Sister","fate":"A handful of earth outranks a king.","ability":"Burial Rite","effect":"mend","power":5,"description":"Restore 5 Will."},
  {"id":"pandora","name":"Pandora","epithet":"The Keeper","fate":"I heard one more breath under the lid.","ability":"Open the Jar","effect":"rewrite","power":9,"description":"Spend 1 Thread for 9 damage. Without it, deal 3 and gain 1 Burden."},
  {"id":"atalanta","name":"Atalanta","epithet":"The Swift","fate":"I can hear the apple fall behind me.","ability":"Fleet Arrow","effect":"strike","power":5,"description":"Deal 5 damage."},
  {"id":"bellerophon","name":"Bellerophon","epithet":"The Rider","fate":"The sky has no foothold.","ability":"Wingbeat","effect":"bind","power":3,"description":"Deal 3 damage and stun."},
];
export const loomHeroes: RoleCard[] = [
  {"id":"agamemnon","name":"Agamemnon","epithet":"The High King","fate":"A thousand ships obeyed me. One girl asked me why.","ability":"Muster","effect":"strike","power":4,"description":"Deal 4 damage, plus 3 if you have Ward."},
  {"id":"orestes","name":"Orestes","epithet":"The Acquitted","fate":"The vote was even. The footsteps never stopped.","ability":"Casting Vote","effect":"rewrite","power":7,"description":"Spend 1 Thread to deal 7 and shed 1 Burden. Without it, deal 3 and gain 1 Burden."},
  {"id":"paris","name":"Paris","epithet":"The Shepherd Judge","fate":"I chose one face. The other two remembered mine.","ability":"Unerring Shaft","effect":"strike","power":4,"description":"Deal 4 damage, plus 3 against a stunned foe."},
  {"id":"menelaus","name":"Menelaus","epithet":"The Husband","fate":"She spoke my name and the sword grew heavy.","ability":"Stay the Blade","effect":"ward","power":4,"description":"Gain 4 Ward and remove 1 Burden."},
  {"id":"telemachus","name":"Telemachus","epithet":"The Son of Ithaca","fate":"I sailed to ask what he was like at my age.","ability":"First Voyage","effect":"insight","power":1,"description":"Gain 1 Favor and 1 Thread."},
  {"id":"talos","name":"Talos","epithet":"The Apprentice","fate":"I saw a saw in the jaw of a fish. My uncle saw a rival.","ability":"Compass Arc","effect":"ward","power":3,"description":"Gain 3 Ward, doubled if you have no Ward."},
  {"id":"narcissus","name":"Narcissus","epithet":"The Still Pool","fate":"He was the first to reach for me. We touched and he was gone.","ability":"Reflection","effect":"rewrite","power":8,"description":"Spend 1 Thread for 8 damage and 1 Ward. Without it, deal 3 and gain 1 Burden."},
  {"id":"adonis","name":"Adonis","epithet":"The Brief Spring","fate":"Both queens counted the months. I counted the mornings.","ability":"Second Spring","effect":"mend","power":3,"description":"Restore 3 Will, doubled at half Will or less."},
  {"id":"ganymede","name":"Ganymede","epithet":"The Cupbearer","fate":"From here I can still see the field where I left my flock.","ability":"Nectar","effect":"insight","power":1,"description":"Gain 1 Favor and restore 2 Will."},
  {"id":"psyche","name":"Psyche","epithet":"The Lamp Bearer","fate":"One drop of oil taught me the weight of a promise.","ability":"Lamplight","effect":"bind","power":2,"description":"Deal 2 damage, stun and gain 1 Thread."},
  {"id":"eros","name":"Eros","epithet":"The Unseen Archer","fate":"I knew the range of every arrow but the first.","ability":"Golden Point","effect":"bind","power":2,"description":"Deal 2 damage, stun and gain 1 Favor."},
  {"id":"asclepius","name":"Asclepius","epithet":"The Last Physician","fate":"I asked the dead where it hurt. One answered.","ability":"Serpent Staff","effect":"mend","power":4,"description":"Restore 4 Will and remove 1 Burden."},
];

export const lastThread: RoleCard[] = [
  {"id":"chiron","name":"Chiron","epithet":"The Teacher of Heroes","fate":"Achilles always aimed too high. I never had the heart to correct him.","ability":"Mountain Herbs","effect":"mend","power":4,"description":"Restore 4 Will and gain 1 Thread."},
  {"id":"priam","name":"Priam","epithet":"The Last King","fate":"I have kissed the hands that killed my son.","ability":"Ransom","effect":"mend","power":3,"description":"Restore 3 Will and shed up to 2 Burden."},
  {"id":"thetis","name":"Thetis","epithet":"The Silver-Footed","fate":"I gave him armor because I could not give him years.","ability":"Shield of Achilles","effect":"ward","power":5,"description":"Gain 5 Ward, plus 2 at half Will or less."},
  {"id":"creon","name":"Creon","epithet":"The Law of Thebes","fate":"The city obeyed me. There was no one left at home.","ability":"Royal Decree","effect":"bind","power":4,"description":"Deal 4 damage and stun. Gain 1 Burden."},
  {"id":"oceanus","name":"Oceanus","epithet":"The Encircling River","fate":"I remember the first stone they laid in the harbor.","ability":"High Water","effect":"ward","power":3,"description":"Gain 3 Ward, plus 1 per Burden up to 3 extra."},
  {"id":"briareus","name":"Briareus","epithet":"The Hundred-Handed","fate":"A hundred hands to hold the gate. It took only one to open it.","ability":"Unbar the Gate","effect":"strike","power":4,"description":"Deal 4 damage after stripping up to 4 enemy Ward."},
  {"id":"ismene","name":"Ismene","epithet":"The Surviving Sister","fate":"Someone had to live long enough to tell them your name.","ability":"Earth in Hand","effect":"insight","power":1,"description":"Gain 1 Favor and 2 Ward."},
  {"id":"pasiphae","name":"Pasiphaë","epithet":"Mother of the Labyrinth","fate":"Before they called him a monster, I had already given him a name.","ability":"Unravel","effect":"rewrite","power":7,"description":"Spend 1 Thread for 7 damage and 2 Ward. Otherwise deal 3 and gain 1 Burden."},
  {"id":"andromeda","name":"Andromeda","epithet":"The Chained Star","fate":"They tied me to a rock. The sky remembered me differently.","ability":"Broken Chain","effect":"strike","power":5,"description":"Deal 5 damage and shed 1 Burden on a killing blow."},
  {"id":"deianira","name":"Deianira","epithet":"The Last Gift","fate":"I folded the robe with my own hands. I thought I was sending him home.","ability":"Dyed Wool","effect":"rewrite","power":7,"description":"Spend 1 Thread for 7 damage and 1 Favor. Otherwise deal 3 and gain 1 Burden."},
  {"id":"aeneas","name":"Aeneas","epithet":"The Bearer of Troy","fate":"I could not carry the city. I carried what made it home.","ability":"On My Shoulders","effect":"ward","power":4,"description":"Gain 4 Ward, plus 2 with at least five allies."},
  {"id":"calypso","name":"Calypso","epithet":"The Island Keeper","fate":"I taught him the knots that held his raft together.","ability":"Seven Years","effect":"bind","power":2,"description":"Deal 2 damage, stun and restore 2 Will."},
  {"id":"tiresias","name":"Tiresias","epithet":"The Listener","fate":"I heard Jocasta understand before the king did.","ability":"Two Voices","effect":"insight","power":1,"description":"Gain 1 Favor and draw a card. Gain 1 Thread if burdened."},
  {"id":"pylades","name":"Pylades","epithet":"The Companion","fate":"There was room for one name on the letter. I gave them his.","ability":"Side by Side","effect":"strike","power":4,"description":"Deal 4 damage, plus 3 if you have at least 2 Favor."},
  {"id":"pan","name":"Pan","epithet":"The Reed Player","fate":"Syrinx, the wind still knows where to find you.","ability":"Panic","effect":"bind","power":2,"description":"Deal 2 damage, stun and gain 2 Ward."},
  {"id":"hecuba","name":"Hecuba","epithet":"The Mother of Troy","fate":"I counted my children twice. Then I counted the ships.","ability":"Lament","effect":"mend","power":3,"description":"Restore 3 Will, plus 1 per Burden up to 3 extra."},
  {"id":"helios","name":"Helios","epithet":"The All-Seeing","fate":"Phaethon, I would give every dawn to take back that promise.","ability":"First Light","effect":"insight","power":1,"description":"Gain 1 Favor and expose every living enemy."},
  {"id":"moirai","name":"Moirai","epithet":"The Last Thread","fate":"We have written every ending but yours.","ability":"Spin, Measure, Cut","effect":"rewrite","power":9,"description":"Spend 1 Thread for 9 damage and remove all Burden. Otherwise deal 3 and gain 1 Burden."},
];

export const quartetHeroes: RoleCard[] = [
  {"id":"hyacinthus","name":"Hyacinthus","epithet":"The Spartan Bloom","fate":"Apollo kept the flower. The boy had asked to keep the afternoon.","ability":"Second Spring","effect":"mend","power":4,"description":"Restore 4 Will. At a quarter Will or less, also gain 5 Ward."},
  {"id":"alecto","name":"Alecto","epithet":"The Unrelenting","fate":"Megaera closed the door. Her sister waited on the other side.","ability":"Blood Debt","effect":"strike","power":4,"description":"Deal 4 damage plus up to 3 for your Burden. Remove 1 Burden."},
  {"id":"memnon","name":"Memnon","epithet":"Son of Dawn","fate":"Each morning Eos lifts the sky to look for him at Troy.","ability":"First Light","effect":"ward","power":4,"description":"Gain 4 Ward and restore 3 Will on turn one."},
  {"id":"penthesilea","name":"Penthesilea","epithet":"Queen of the Amazons","fate":"Achilles saw her face only after he had made an enemy of it.","ability":"Last Charge","effect":"strike","power":4,"description":"Deal 4 damage plus 1 for every 4 missing Will, up to 4 extra."},
  {"id":"daphne","name":"Daphne","epithet":"The Laurel","fate":"Apollo wore the leaves. She kept the roots.","ability":"Take Root","effect":"ward","power":4,"description":"Gain 4 Ward. If already guarded, gain 2 more."},
  {"id":"arachne","name":"Arachne","epithet":"The Weaver","fate":"Athena found no flaw in the cloth. That was the trouble.","ability":"Catch the Shuttle","effect":"bind","power":2,"description":"Stun and deal 2 damage. Against an exposed foe, gain 3 Ward."},
  {"id":"enyo","name":"Enyo","epithet":"Breaker of Cities","fate":"Ares counted the fallen. She counted the houses left standing.","ability":"Breach","effect":"strike","power":4,"description":"Spend up to 3 Ward for 2 extra damage each."},
  {"id":"tyche","name":"Tyche","epithet":"The Turning Wheel","fate":"Every harbor calls her fickle when the wind turns east.","ability":"Windfall","effect":"insight","power":1,"description":"Gain 1 Favor and draw one card. Draw two instead if starting without Favor."},
  {"id":"midas","name":"Midas","epithet":"The Golden Touch","fate":"Dionysus granted his wish. By supper he understood it.","ability":"Gild","effect":"rewrite","power":7,"description":"Spend 1 Thread to deal 7 damage and gain 3 Ward and 1 Burden. Without Thread deal 3 and gain 1 Burden."},
  {"id":"diomedes","name":"Diomedes","epithet":"The God-Wounder","fate":"Athena lifted the mist. Even the gods had veins.","ability":"Mortal Edge","effect":"strike","power":4,"description":"Deal 4 damage directly through Ward, leaving it intact."},
  {"id":"nike","name":"Nike","epithet":"The Winged Verdict","fate":"She lands at the instant a crowd forgets to breathe.","ability":"Laurel Rush","effect":"strike","power":4,"description":"Deal 4 damage, plus 3 if this is your last action and you hold Favor."},
  {"id":"hylas","name":"Hylas","epithet":"The Lost Argonaut","fate":"Heracles called until the shore had learned his voice.","ability":"Still Water","effect":"mend","power":4,"description":"Restore 4 Will. If this fills Will, gain 2 Thread."},
];

export const cards: RoleCard[] = [
  ...quartetHeroes,
  ...lastThread,
  ...loomHeroes,
  ...newcomers,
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
  { id: 'three-wands', name: 'Three of Wands', suit: 'Wands', image: './minor/three-wands.png', upright: 'The ship you sent out is coming back. Watch the horizon.', reversed: 'The view from the cliff is lovely, but the map needs a next line.' },
  { id: 'four-wands', name: 'Four of Wands', suit: 'Wands', image: './minor/four-wands.png', upright: 'A threshold crossed deserves a garland. Let the house remember the day.', reversed: 'The celebration is not the arrival. Do not stop at the door.' },
  { id: 'five-wands', name: 'Five of Wands', suit: 'Wands', image: './minor/five-wands.png', upright: 'Five hands reach for the same space. Fight fair, and for something that matters.', reversed: 'Not every quarrel is yours. Step out of the ring.' },
  { id: 'seven-wands', name: 'Seven of Wands', suit: 'Wands', image: './minor/seven-wands.png', upright: 'Stand by the choice you have made; your ground can hold.', reversed: 'You need not defend every battle to keep your conviction.' },
  { id: 'nine-wands', name: 'Nine of Wands', suit: 'Wands', image: './minor/nine-wands.png', upright: 'You have been hurt before. That is why you can stand this time.', reversed: 'Lower the staff long enough to rest. No wall must be guarded all night.' },
  { id: 'page-wands', name: 'Page of Wands', suit: 'Wands', image: './minor/page-wands.png', upright: 'A bright idea knocks. Answer the door while it is still morning.', reversed: 'An idea without a next step is only smoke. Light a small fire.' },
  { id: 'queen-wands', name: 'Queen of Wands', suit: 'Wands', image: './minor/queen-wands.png', upright: 'She has been burned and still lights the fire. That is courage.', reversed: 'A flame kept for warmth can become a wall. Keep the hearth open.' },
  { id: 'two-cups', name: 'Two of Cups', suit: 'Cups', image: './minor/two-cups.png', upright: 'Trust grows through a mutual and honest exchange.', reversed: 'A bond needs balance before it can be relied upon.' },
  { id: 'three-cups', name: 'Three of Cups', suit: 'Cups', image: './minor/three-cups.png', upright: 'Raise a cup with friends. What is shared is doubled.', reversed: 'A crowd is not always company. Choose the table that tells you the truth.' },
  { id: 'six-cups', name: 'Six of Cups', suit: 'Cups', image: './minor/six-cups.png', upright: 'Memory offers comfort when it is welcomed, not obeyed.', reversed: 'The past is ready to be seen from a new distance.' },
  { id: 'seven-cups', name: 'Seven of Cups', suit: 'Cups', image: './minor/seven-cups.png', upright: 'Many cups, many promises. Not all of them are for drinking.', reversed: 'Choose one cup and taste it. The rest will keep.' },
  { id: 'eight-cups', name: 'Eight of Cups', suit: 'Cups', image: './minor/eight-cups.png', upright: 'Leave the full cup on the table. Some journeys require leaving.', reversed: 'Before you go, look once more. You may only need a walk.' },
  { id: 'ten-cups', name: 'Ten of Cups', suit: 'Cups', image: './minor/ten-cups.png', upright: 'Home, at last, with everyone you love beneath one roof.', reversed: 'A perfect picture can hide the unsaid. Speak before you raise the glass.' },
  { id: 'page-cups', name: 'Page of Cups', suit: 'Cups', image: './minor/page-cups.png', upright: 'A message arrives, soft and strange. Read it twice.', reversed: 'A sensitive heart is not a weak one. Let it feel, then decide.' },
  { id: 'knight-cups', name: 'Knight of Cups', suit: 'Cups', image: './minor/knight-cups.png', upright: 'An offered cup is a hope, not a promise. Carry it gently.', reversed: 'The rider is romantic. Check where the horse is going.' },
  { id: 'ace-swords', name: 'Ace of Swords', suit: 'Swords', image: './minor/ace-swords.png', upright: 'One clean truth cuts a way through.', reversed: 'A sharp word is still a word. Sharpen it only for what needs cutting.' },
  { id: 'two-swords', name: 'Two of Swords', suit: 'Swords', image: './minor/two-swords.png', upright: 'Two choices, both sharp. Do not look away from either.', reversed: 'The blindfold is your own hand. Take it off before you decide.' },
  { id: 'three-swords', name: 'Three of Swords', suit: 'Swords', image: './minor/three-swords.png', upright: 'A difficult truth can open the way to healing.', reversed: 'Grief is loosening; do not mistake tenderness for weakness.' },
  { id: 'six-swords', name: 'Six of Swords', suit: 'Swords', image: './minor/six-swords.png', upright: 'A crossing is quiet and sad and necessary. Let the far shore come.', reversed: 'You are still carrying what you meant to leave. Set the pack down.' },
  { id: 'ten-swords', name: 'Ten of Swords', suit: 'Swords', image: './minor/ten-swords.png', upright: 'It is over. The worst is behind you and the sky is already lighter.', reversed: 'You do not have to rise today. Tomorrow the weight will be lighter.' },
  { id: 'ace-pentacles', name: 'Ace of Pentacles', suit: 'Pentacles', image: './minor/ace-pentacles.png', upright: 'A seed of worth is put in your hand. Plant it somewhere honest.', reversed: 'What you hold is only a coin until you spend it on something real.' },
  { id: 'two-pentacles', name: 'Two of Pentacles', suit: 'Pentacles', image: './minor/two-pentacles.png', upright: 'Juggle two things while the tide is calm. Balance is a skill.', reversed: 'Two balls, one hand, too many. Set one down.' },
  { id: 'four-pentacles', name: 'Four of Pentacles', suit: 'Pentacles', image: './minor/four-pentacles.png', upright: 'Protect what matters, but leave room for it to grow.', reversed: 'A guarded hand may be holding too tightly.' },
  { id: 'five-pentacles', name: 'Five of Pentacles', suit: 'Pentacles', image: './minor/five-pentacles.png', upright: 'You are less alone than the cold makes you feel. Look for the lit window.', reversed: 'The empty street still leads somewhere. Take one step.' },
  { id: 'seven-pentacles', name: 'Seven of Pentacles', suit: 'Pentacles', image: './minor/seven-pentacles.png', upright: 'What you planted is still growing. Waiting is part of the work.', reversed: 'Do not pull the seedling up to see if the root is there.' },
  { id: 'eight-pentacles', name: 'Eight of Pentacles', suit: 'Pentacles', image: './minor/eight-pentacles.png', upright: 'Do the small work again, and again, and the hand learns what the head knows.', reversed: 'Not every flaw needs your hammer. Spend the craft where it counts.' },
  { id: 'nine-pentacles', name: 'Nine of Pentacles', suit: 'Pentacles', image: './minor/nine-pentacles.png', upright: 'A garden that is yours alone, and it was worth tending.', reversed: 'Self-sufficiency is a fine garden. Leave a gate for someone.' },
  { id: 'king-pentacles', name: 'King of Pentacles', suit: 'Pentacles', image: './minor/king-pentacles.png', upright: 'The harvest is safe. Sit down and let it be enough.', reversed: 'A full barn does not make a full life. Count what the gold cannot.' },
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

// The Classic Arcana. The old deck the world never stopped copying, painted in
// the same hand as the rest of Oracle: twenty two major arcana cards. They join
// the oracle reading and the archive, never the run's draft.
export interface ClassicArcana {
  id: string;
  numeral: string;
  name: string;
  image: string;
  upright: string;
  reversed: string;
}

export const classicArcana: ClassicArcana[] = [
  { id: 'magician', numeral: 'I', name: 'The Magician', image: './arcana/magician.png', upright: 'The tools are already in your hands. What is missing is the beginning.', reversed: 'A trick is not a spell. Ask what the hand is hiding.' },
  { id: 'high-priestess', numeral: 'II', name: 'The High Priestess', image: './arcana/high-priestess.png', upright: 'What you know without being told is the oldest book you own.', reversed: 'A secret kept past its season becomes a wall. Open one door.' },
  { id: 'empress', numeral: 'III', name: 'The Empress', image: './arcana/empress.png', upright: 'What you tend will grow, whether or not you are watching.', reversed: 'A garden held too tightly forgets how to spread. Leave the gate open.' },
  { id: 'emperor', numeral: 'IV', name: 'The Emperor', image: './arcana/emperor.png', upright: 'A rule well made is a shelter. Make it well.', reversed: 'Order without warmth is a fence with no door.' },
  { id: 'hierophant', numeral: 'V', name: 'The Hierophant', image: './arcana/hierophant.png', upright: 'Some wisdom is old enough to be worth listening to twice.', reversed: 'A tradition you have never questioned is only a habit wearing robes.' },
  { id: 'lovers', numeral: 'VI', name: 'The Lovers', image: './arcana/lovers.png', upright: 'A choice made with the whole heart does not need a second opinion.', reversed: 'Two roads cannot both be taken. Stop pretending you can walk both.' },
  { id: 'chariot', numeral: 'VII', name: 'The Chariot', image: './arcana/chariot.png', upright: 'Hold the reins. The road does not steer itself.', reversed: 'Speed is not direction. Stop before the wheels decide for you.' },
  { id: 'strength', numeral: 'VIII', name: 'Strength', image: './arcana/strength.png', upright: 'The lion answers a calm hand sooner than a raised one.', reversed: 'Gentleness that has never been tested is only a habit.' },
  { id: 'hermit', numeral: 'IX', name: 'The Hermit', image: './arcana/hermit.png', upright: 'Some answers only speak when you walk away from the crowd.', reversed: 'Solitude is a room, not a house. You may still open the door.' },
  { id: 'wheel-of-fortune', numeral: 'X', name: 'The Wheel of Fortune', image: './arcana/wheel-of-fortune.png', upright: 'The wheel does not ask your permission. Learn its turning.', reversed: 'Not every turn is fate. Some of them are only weather.' },
  { id: 'justice', numeral: 'XI', name: 'Justice', image: './arcana/justice.png', upright: 'Weigh both sides. The scale does not lean for anyone.', reversed: 'A judgement made in anger is a debt paid twice. Put the sword down first.' },
  { id: 'hanged-man', numeral: 'XII', name: 'The Hanged Man', image: './arcana/hanged-man.png', upright: 'Hang the question upside down and the answer may fall into your hand.', reversed: 'Waiting only counts while you are still watching. Do not mistake stillness for surrender.' },
  { id: 'death', numeral: 'XIII', name: 'Death', image: './arcana/death.png', upright: 'An ending is a door. Walk through, do not stand in the frame.', reversed: 'What refuses to end will end anyway, and it will cost more later.' },
  { id: 'temperance', numeral: 'XIV', name: 'Temperance', image: './arcana/temperance.png', upright: 'Pour slowly and measure twice. The cup holds more than you think.', reversed: 'Too much of one good thing is another poison. Take less.' },
  { id: 'devil', numeral: 'XV', name: 'The Devil', image: './arcana/devil.png', upright: 'The chain is looser than it looks. Check the other end.', reversed: 'A habit only has the power you lend it. Take the loan back.' },
  { id: 'tower', numeral: 'XVI', name: 'The Tower', image: './arcana/tower.png', upright: 'What falls was not built to stand. Let it come down.', reversed: 'A storm avoided is a storm delayed. Meet the wind before it gathers.' },
  { id: 'star', numeral: 'XVII', name: 'The Star', image: './arcana/star.png', upright: 'After the worst, the sky is still there. Let it guide you.', reversed: 'A wish without a step is only a sigh. Choose one small action.' },
  { id: 'moon', numeral: 'XVIII', name: 'The Moon', image: './arcana/moon.png', upright: 'The path in the dark is real, even when you cannot see its end.', reversed: 'The fog thins at dawn. Stop squinting at shadows.' },
  { id: 'sun', numeral: 'XIX', name: 'The Sun', image: './arcana/sun.png', upright: 'Joy is not a reward. It is the light you happen to stand in.', reversed: 'A bright day can burn. Rest in the shade before you walk on.' },
  { id: 'judgement', numeral: 'XX', name: 'Judgement', image: './arcana/judgement.png', upright: 'The horn has sounded. Rise. The old self may stay in the ground.', reversed: 'The summons will come again. This time answer it.' },
  { id: 'world', numeral: 'XXI', name: 'The World', image: './arcana/world.png', upright: 'The circle closes. Everything you carried was part of the journey.', reversed: 'The last step is the one you keep not taking. Take it.' },
  { id: 'fool', numeral: 'XXII', name: 'The Fool', image: './arcana/fool.png', upright: 'Step off the edge with your eyes open. The fall is part of the path.', reversed: 'Not every cliff is a door. Look before you leap.' },
];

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
    title: 'The Weight of Noon',
    place: 'OLYMPUS · THE SUN COURT',
    subtitle: 'The sun has stopped above the scales.',
    opening: 'The court offers a perfect peace. Each city must give up the name of one citizen before sunset. Athena turns the list over. On the back, in a child’s hand, someone has written every name twice.',
    objective: 'Break the court’s hold on the scales before the sun returns.',
    omen: 'The Sun Seer strikes from two spaces away.',
    enemies: [
      { id: 'labyrinth-king', name: 'High Judge', hp: 17, damage: 4, cell: 2, intent: 'ADVANCE · 4' },
      { id: 'labyrinth-seer', name: 'Sun Seer', hp: 10, damage: 2, cell: 4, range: 2, intent: 'ADVANCE · 2' },
    ],
    choiceTitle: 'Who will answer for the list?',
    choices: [
      { title: 'Erase every name', text: 'Let the court go hungry for a day.', kind: 'mercy' },
      { title: 'Add the judges', text: 'Make the law weigh those who wrote it.', kind: 'reckoning' },
    ],
  },
  {
    title: 'The Horse at Midnight',
    place: 'TROY · THE WESTERN WALL',
    subtitle: 'The warning came in time. No one listened.',
    opening: 'Cassandra is still ringing the warning bell. The horse stands open. Beneath the western wall one boat waits, its hull too shallow for both the bronze records of the war and the families on the quay.',
    objective: 'Clear a path to the quay through the burning city.',
    omen: 'The Ash Oracle can reach across two spaces.',
    enemies: [
      { id: 'labyrinth-oracle', name: 'Ash Oracle', hp: 12, damage: 3, cell: 0, range: 2, intent: 'ADVANCE · 3' },
      { id: 'vow', name: 'Oath of Blood', hp: 16, damage: 4, cell: 3, intent: 'ADVANCE · 4' },
    ],
    choiceTitle: 'What will the ship carry?',
    choices: [
      { title: 'Take the families', text: 'Let the living tell the story.', kind: 'mercy' },
      { title: 'Cast the bronze into a bell', text: 'Stay and call the whole fleet back.', kind: 'defiance' },
    ],
  },
  {
    title: 'The Fates’ Loom',
    place: 'DELPHI · THE INNER SANCTUARY',
    subtitle: 'The final thread is already in your hand.',
    opening: 'The sanctuary opens beneath the mountain. Clotho spins, Lachesis measures, and Atropos holds the shears. The cards you carried here are no longer predictions. They are testimony.',
    objective: 'Stun or silence the Chorus before it weaves 3 Ward around Atropos each round.',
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
