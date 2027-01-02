import {advance,type Editions} from './covers'
import { depths } from './abyss';
import { cardById, cards, newcomers, chapters, type RoleCard } from './data';
import { difficulties, gifts, reinforcements, type Difficulty, type Gift } from './run';

export type Screen = 'title' | 'reading' | 'scene' | 'battle' | 'choice' | 'recruit' | 'ending' | 'archive' | 'fortune';
export type DraftStep = 'destiny' | 'companions';

export interface BoardEnemy {
  range?: number;
  id: string;
  name: string;
  hp: number;
  maxHp: number;
  damage: number;
  cell: number;
  intent: string;
  stunned: boolean;
  exposed: boolean;
  ward: number;
  targetAlly?: string | null;
}

export interface BoardAlly {
  id: string;
  cell: number;
}

export interface GameState {
  pool?: string[];
  stars?: string[];
  invoked?: string[];
  editions?: Editions;
  descent?: boolean;
  inherited?: number;
  heirs?: string[];
  bequest?: boolean;
  secret?: boolean;
  difficulty: Difficulty;
  gifts: Gift[];
  offers: Gift[];
  rescued: boolean;
  cycled: boolean;
  version: number;
  journeyId?:string;
  screen: Screen;
  chapter: number;
  spread: string[];
  revealed: string[];
  enemyOracle: string | null;
  draftStep: DraftStep;
  destiny: string | null;
  chosen: string[];
  collection: string[];
  recruitOptions: string[];
  enemies: BoardEnemy[];
  allies: BoardAlly[];
  hand: string[];
  drawPile: string[];
  discard: string[];
  selectedCard: string | null;
  selectedTarget: string | null;
  selectedAlly: string | null;
  moveMode: boolean;
  turn: number;
  actions: number;
  will: number;
  maxWill: number;
  ward: number;
  thread: number;
  favor: number;
  burden: number;
  rewrites: number;
  acceptances: number;
  compassion: number;
  trust: number;
  log: string[];
  endingTitle: string;
  endingText: string;
  rareBackground: string | null;
  rareSkins: Record<string, string>;
}

// A Fisher-Yates shuffle. Sorting with a random comparator is not a shuffle:
// it leaves the head of the list over-drawn and the tail under-drawn, which
// matters as soon as the deck has a DLC block at the end of it.
export const shuffled = <T,>(items: T[]): T[] => {
  const next = [...items];
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [next[i], next[j]] = [next[j], next[i]];
  }
  return next;
};

export function cellDistance(a: number, b: number): number {
  return Math.abs(Math.floor(a / 5) - Math.floor(b / 5)) + Math.abs((a % 5) - (b % 5));
}

function nearestAlly(cell: number, allies: BoardAlly[]): BoardAlly | undefined {
  return [...allies].sort((a, b) => cellDistance(cell, a.cell) - cellDistance(cell, b.cell))[0];
}

export function createNewGame(difficulty: Difficulty = 'Oracle', descent = false, pool?: string[], stars?: string[]): GameState {
  const rareRoll = Math.random();
  const { will } = difficulties[difficulty];
  return {
    version: 3, difficulty, gifts: [], offers: [], rescued: false, cycled: false,
    journeyId:Math.random().toString(36).slice(2), descent, pool, stars, screen: 'reading', chapter: 0, spread: shuffled(pool ?? (descent ? newcomers : cards).map(card => card.id)).slice(0, 6), revealed: [],
    enemyOracle: shuffled(cards.map((card) => card.id))[0],
    draftStep: 'destiny', destiny: null, chosen: [], collection: [], recruitOptions: [],
    enemies: [], allies: [], hand: [], drawPile: [], discard: [], selectedCard: null,
    selectedTarget: null, selectedAlly: null, moveMode: false, turn: 1, actions: 2,
    will, maxWill: will, ward: 0, thread: 2, favor: 0, burden: 0,
    rewrites: 0, acceptances: 0, compassion: 0, trust: 0,
    log: ['The cards wait beneath the Delphic moon.'], endingTitle: '', endingText: '',
    rareBackground: rareRoll < 0.035 ? 'rare-cyber-arcade.png' : rareRoll < 0.07 ? 'rare-ash-sanctuary.png' : null,
    rareSkins: {},
  };
}

function drawIntoHand(state: GameState, count = 4): GameState {
  const next = { ...state, hand: [...state.hand], drawPile: [...state.drawPile], discard: [...state.discard] };
  let guard = 0;
  while (next.hand.length < count && guard < 40) {
    guard += 1;
    if (next.drawPile.length === 0) {
      if (next.discard.length === 0) break;
      next.drawPile = shuffled(next.discard);
      next.discard = [];
    }
    const id = next.drawPile.pop();
    if (id && !next.hand.includes(id)) next.hand.push(id);
  }
  return next;
}

export function beginReadingCircle(state: GameState): GameState {
  if (state.chosen.length !== 3 || !state.destiny) return state;
  const collection = [...state.chosen];
  const rareSkins = { ...state.rareSkins };
  for (const id of collection) {
    const skin = state.pool ? null : rareSkinFor(id);
    if (skin) rareSkins[id] = skin;
  }
  return beginChapter({ ...state, collection, rareSkins }, 0, 'The reading binds three lives to yours. Their names will change the shape of the board.');
}

function rareSkinFor(id: string): string | null {
  if (Math.random() > 0.06) return null;
  const skin: Record<string, string> = {
    apollo: 'apollo-cyberpunk.png', athena: 'athena-wasteland.png', hades: 'hades-cyberpunk.png',
    medea: 'medea-wasteland.png', hermes: 'hermes-cyberpunk.png', cassandra: 'cassandra-wasteland.png',
  };
  return skin[id] ?? null;
}

// Fill the back rank first, then deploy reinforcements from the center out.
// Older saves can have the last recruit in the deck but missing from the board.
export function deployParty(collection: string[], enemies: { cell: number }[], deployed: BoardAlly[] = []) {
  const allies = [...deployed];
  const occupied = new Set([...enemies, ...allies].map(unit => unit.cell));
  const available = [15, 16, 17, 18, 19, 12, 11, 13, 10, 14].filter(cell => !occupied.has(cell));
  for (const id of collection) {
    if (allies.some(ally => ally.id === id)) continue;
    const cell = available.shift();
    if (cell === undefined) throw new Error('No free deployment cell');
    allies.push({ id, cell });
  }
  return allies;
}

export function restoreRun(saved: GameState) {
  if (saved.version < 3) {
    if (saved.chapter === 3) saved.chapter = chapters.length - 1;
    saved.difficulty = 'Oracle';
    saved.gifts = [];
    saved.offers = [];
    saved.rescued = false;
    saved.cycled = false;
    saved.version = 3;
  }
  if (saved.screen === 'scene' || saved.screen === 'battle') {
    saved.allies = deployParty(saved.collection, saved.enemies, saved.allies);
  }
  return saved;
}

function roundActions(difficulty: Difficulty, chapter: number) {
  return 2 + Number(difficulty === 'Story') + Number(chapter >= 3);
}

function beginChapter(state: GameState, chapterIndex: number, message: string): GameState {
  const script = (state.descent ? depths : chapters)[chapterIndex];
  const omen = oracleEffect(state.enemyOracle);
  const count = Number(chapterIndex > 0) + Number(state.difficulty === 'Nemesis');
  const reserve = shuffled([0, 1, 3, 4].filter(cell => !script.enemies.some(e => e.cell === cell)));
  const extra = shuffled(reinforcements).slice(0, count).map((unit, i) => ({
    ...unit, cell: reserve[i], intent: 'ADVANCE',
  }));
  const formation = [...script.enemies, ...extra];
  const allies = deployParty(state.collection, formation);
  const enemies: BoardEnemy[] = formation.map((enemy) => {
    const hp = Math.round(enemy.hp * difficulties[state.difficulty].health) + (enemy.id.startsWith("abyss-") ? 3 * (state.inherited ?? 0) : 0);
    return {
      ...enemy, hp, maxHp: hp, stunned: false, exposed: false, ward: omen.kind === 'aegis' ? 2 : 0,
      targetAlly: nearestAlly(enemy.cell, allies)?.id ?? null,
    };
  });
  const next: GameState = {
    ...state, secret: false, screen: 'scene', chapter: chapterIndex, enemies, allies, rescued: false, cycled: false,
    hand: [], drawPile: shuffled(state.collection), discard: [],
    selectedCard: null, selectedTarget: null, selectedAlly: null, moveMode: false,
    turn: 1, actions: roundActions(state.difficulty, chapterIndex) + Number(state.gifts.includes('laurel')),
    invoked: [], ward: state.gifts.includes('scales') ? 4 : 0,
    thread: state.thread + (state.gifts.includes('spindle') ? 2 : 0),
    log: [message, script.opening],
  };
  return drawIntoHand(next);
}

export function enterBoard(state: GameState): GameState {
  return state.screen === 'scene' ? { ...state, screen: 'battle', log: [] } : state;
}

export function chooseReadingCard(state: GameState, id: string): GameState {
  if (!state.spread.includes(id)) return state;
  if ((state.revealed ?? []).includes(id) || (state.draftStep === 'companions' && state.chosen.includes(id))) return state;
  if (state.draftStep === 'destiny') {
    return { ...state, destiny: id, chosen: [id], draftStep: 'companions', revealed: [...(state.revealed ?? []), id] };
  }
  if (id === state.destiny || state.chosen.length >= 3) return state;
  return { ...state, chosen: [...state.chosen, id], revealed: [...(state.revealed ?? []), id] };
}

export function oracleEffect(cardId: string | null): { title: string; description: string; kind: 'wrath' | 'aegis' | 'renewal' | 'doom' | 'foresight' | 'binding' } {
  const card = cardId ? cardById(cardId) : cardById('ares');
  switch (card.effect) {
    case 'strike': return { title: 'Wrath', description: 'Foe strikes deal +1 Will damage.', kind: 'wrath' };
    case 'ward': return { title: 'Aegis', description: 'Foes begin with 2 Ward and restore 1 each round.', kind: 'aegis' };
    case 'mend': return { title: 'Renewal', description: 'Surviving foes heal 2 HP after rounds 1–4.', kind: 'renewal' };
    case 'rewrite': return { title: 'Doom', description: 'From round 3 on, foe strikes deal +2 Will damage.', kind: 'doom' };
    case 'insight': return { title: 'Foresight', description: 'Foes advance up to 2 spaces each turn.', kind: 'foresight' };
    case 'bind': return { title: 'Binding', description: 'Each foe strike adds 1 Burden.', kind: 'binding' };
  }
}

export function selectHandCard(state: GameState, id: string): GameState {
  if (!state.hand.includes(id)) return state;
  return { ...state, selectedCard: state.selectedCard === id ? null : id, moveMode: false };
}

export function cycleCard(state: GameState): GameState {
  const id = state.selectedCard;
  if (state.screen !== 'battle' || state.cycled || !id || !state.hand.includes(id)
    || !(state.drawPile.length || state.discard.length)) return state;
  const next = drawIntoHand({
    ...state, hand: state.hand.filter(item => item !== id), cycled: true,
    selectedCard: null, selectedTarget: null,
  }, state.hand.length);
  next.discard.push(id);
  return next;
}

export function cardRange(card: RoleCard): number {
  if (card.effect === 'strike') return 2;
  if (card.effect === 'bind' || card.effect === 'rewrite') return 3;
  return 4;
}

export function cardNeedsTarget(card: RoleCard): boolean {
  return card.effect === 'strike' || card.effect === 'bind' || card.effect === 'rewrite'
    || card.id === 'oedipus' || card.id === 'electra';
}

export function selectBoardCell(state: GameState, cell: number): GameState {
  const ally = state.allies.find((item) => item.cell === cell);
  const mover = state.allies.find((item) => item.id === state.selectedAlly);
  if (ally && state.moveMode && mover?.id === ally.id) return { ...state, selectedAlly: null, moveMode: false };
  if (ally && (!state.moveMode || !mover || cellDistance(mover.cell, cell) !== 1)) {
    return { ...state, selectedAlly: ally.id, moveMode: true, selectedTarget: null };
  }
  const enemy = state.enemies.find((item) => item.cell === cell && item.hp > 0);
  if (enemy) return { ...state, selectedTarget: enemy.id, selectedAlly: null, moveMode: false };
  if (!state.moveMode || !mover || state.actions < 1 || cell < 0 || cell >= 20 || cellDistance(mover.cell, cell) !== 1) return state;
  return closeEncounterIfWon({
    ...state,
    allies: state.allies.map(item => item === mover ? { ...item, cell } : item === ally ? { ...item, cell: mover.cell } : item),
    actions: state.actions - 1, selectedAlly: null, moveMode: false,
    log: [`${cardById(mover.id).name} takes a careful step.`, ...state.log].slice(0, 5),
  });
}

function closeEncounterIfWon(state: GameState): GameState {
  const occupied=(cell:number)=>state.allies.some(a=>a.cell===cell)
  const objective=state.screen==='battle'&&(
    (state.chapter===1&&state.turn>=6)||
    (state.chapter===2&&[6,8,12].every(occupied))||
    (state.chapter===3&&state.allies[0]?.cell===2)||
    (state.chapter===4&&state.turn>=5&&state.enemies.every(e=>e.hp>0)))
  if (!objective&&state.enemies.some((enemy) => enemy.hp > 0)) return state;
  const chapter = (state.descent ? depths : chapters)[state.chapter];
  return {
    ...state, screen: 'choice', selectedCard: null, selectedTarget: null,
    log: [`The field falls silent. ${chapter.title} is yours to answer.`, ...state.log].slice(0, 5),
  };
}

export function playSelectedCard(state: GameState): GameState {
  if (!state.selectedCard || state.actions < 1 || !state.hand.includes(state.selectedCard)) return state;
  const card: RoleCard = cardById(state.selectedCard);
  const enemies = state.enemies.map((enemy) => ({ ...enemy }));
  const live = enemies.filter((enemy) => enemy.hp > 0);
  const actor = state.allies.find((ally) => ally.id === card.id);
  const range = cardRange(card);
  const inRange = actor ? live.filter((enemy) => cellDistance(actor.cell, enemy.cell) <= range) : [];
  const selectedEnemy = live.find((enemy) => enemy.id === state.selectedTarget);
  const supportAttack = Boolean(selectedEnemy && !cardNeedsTarget(card));
  const target = selectedEnemy ?? (cardNeedsTarget(card) ? [...inRange].sort((a, b) => a.hp - b.hp)[0] : undefined);
  if ((cardNeedsTarget(card) || supportAttack) && (!target || (selectedEnemy && !inRange.some((enemy) => enemy.id === selectedEnemy.id)))) {
    return { ...state, log: [`Move ${card.name} within ${range} spaces of a foe before using ${card.ability}.`, ...state.log].slice(0, 5) };
  }
  let will = state.will;
  let ward = state.ward;
  let thread = state.thread;
  let favor = state.favor;
  let burden = state.burden;
  let drawPile = [...state.drawPile];
  let message = `${card.name} answers the draw: ${card.ability}.`;
  let discard = [...state.discard, card.id];
  let hand = state.hand.filter((id) => id !== card.id);

  const deal = (amount: number) => {
    if (!target) return;
    const foe = enemies.find((enemy) => enemy.id === target.id)!;
    const rawDamage = amount + (state.inherited ?? 0) + (state.heirs?.includes(card.id) ? 4 : 0) + (foe.exposed ? 2 : 0)
      + (state.gifts.includes('ash') && card.effect === 'strike' && foe.hp < foe.maxHp ? 2 : 0)
      + (state.gifts.includes('thorn') && card.effect === 'bind' && (foe.exposed || foe.stunned) ? 2 : 0)
      + (state.gifts.includes('blood') && card.effect === 'rewrite' && state.thread > 0 ? 3 : 0)
      + (state.gifts.includes('ember') && state.will <= state.maxWill / 2 ? 2 : 0);
    const absorbed = card.id === 'diomedes' ? 0 : Math.min(foe.ward ?? 0, rawDamage);
    foe.ward = Math.max(0, (foe.ward ?? 0) - absorbed);
    foe.hp = Math.max(0, foe.hp - rawDamage + absorbed);
    if (absorbed > 0) message += ` ${foe.name}'s Oracle Ward absorbs ${absorbed}.`;
    foe.exposed = false;
    if (foe.hp === 0) {
      if (state.gifts.includes('bell')) will = Math.min(state.maxWill, will + 3);
      favor += 1;
      message += ` ${foe.name} leaves the board; Favor rises.`;
    }
  };

  switch (card.effect) {
    case 'strike':
      {
      const wasExposed = Boolean(target?.exposed);
      if (card.id === 'briareus' && target) {
        const foe = enemies.find(e => e.id === target.id)!;
        foe.ward = Math.max(0, (foe.ward ?? 0) - 4);
      }
      const breach = card.id === 'enyo' ? Math.min(ward, 3) : 0;
      ward -= breach;
      deal(card.power + breach * 2
        + (card.id === 'alecto' ? Math.min(3, burden) : 0)
        + (card.id === 'penthesilea' ? Math.min(4, Math.floor((state.maxWill - will) / 4)) : 0)
        + (card.id === 'nike' && state.actions === 1 && favor > 0 ? 3 : 0)
        + (card.id === 'pylades' && favor >= 2 ? 3 : 0)
        + (card.id === 'agamemnon' && ward > 0 ? 3 : 0)
        + (card.id === 'paris' && target?.stunned ? 3 : 0)
        + (card.id === 'jason' && state.allies.length >= 4 ? 2 : 0)
        + (card.id === 'clytemnestra' && state.will * 2 < state.maxWill ? 3 : 0));
      if (card.id === 'alecto') burden = Math.max(0, burden - 1);
      if (card.id === 'andromeda' && target?.hp === 0) burden = Math.max(0, burden - 1);
      if (card.id === 'electra' && !wasExposed && target && target.hp > 0) enemies.find((enemy) => enemy.id === target.id)!.exposed = true;
      }
      break;
    case 'ward':
      if (state.gifts.includes('seal')) thread += 1;
      if (supportAttack) deal(2);
      ward += card.id === 'talos' && ward === 0 ? card.power * 2 : card.power;
      if (card.id === 'memnon' && state.turn === 1) will = Math.min(state.maxWill, will + 3);
      if (card.id === 'daphne' && state.ward > 0) ward += 2;
      if (card.id === 'thetis' && will * 2 <= state.maxWill) ward += 2;
      if (card.id === 'oceanus') ward += Math.min(3, burden);
      if (card.id === 'aeneas' && state.allies.length >= 5) ward += 2;
      if (card.id === 'menelaus') burden = Math.max(0, burden - 1);
      if (card.id === 'daedalus') thread++;
      if (card.id === 'hera') favor += 1;
      break;
    case 'mend':
      if (state.gifts.includes('flame')) ward += 2;
      if (supportAttack) deal(2);
      will = Math.min(state.maxWill, will + card.power * (card.id === 'adonis' && will * 2 <= state.maxWill ? 2 : 1));
      if (card.id === 'hyacinthus' && state.will * 4 <= state.maxWill) ward += 5;
      if (card.id === 'hylas' && will === state.maxWill) thread += 2;
      if (card.id === 'chiron') thread++;
      if (card.id === 'priam') burden = Math.max(0, burden - 2);
      if (card.id === 'hecuba') will = Math.min(state.maxWill, will + Math.min(3, burden));
      if (card.id === 'asclepius') burden = Math.max(0, burden - 1);
      if (card.id === 'andromache') ward += 2;
      if (card.id === 'persephone' && discard.length > 0) {
        const recoverIndex = discard.findIndex((id) => id !== card.id);
        if (recoverIndex >= 0) {
          const [recovered] = discard.splice(recoverIndex, 1);
          hand.push(recovered);
          message += ` ${cardById(recovered).name} returns from the discard.`;
        }
      }
      if (card.id === 'demeter' || card.id === 'hestia') favor += 1;
      if (card.id === 'iphigenia' && state.will <= state.maxWill / 2) thread += 1;
      break;
    case 'rewrite':
      if (thread > 0) {
        thread -= 1;
        if (card.id === 'midas') { ward += 3; burden++; }
        if (card.id === 'moirai') burden = 0;
        if (card.id === 'deianira') favor++;
        if (card.id === 'pasiphae') ward += 2;
        if (card.id === 'orestes') burden = Math.max(0, burden - 1);
        if (card.id === 'narcissus') ward++;
        deal(card.power);
      } else {
        deal(3);
        burden += 1;
      }
      break;
    case 'insight':
      if (card.id === 'ismene') ward += 2;
      if (card.id === 'tiresias' && burden > 0) thread++;
      if (card.id === 'telemachus') thread++;
      if (card.id === 'ganymede') will = Math.min(state.maxWill, will + 2);
      favor += card.power === 1 ? 1 : 0;
      if (supportAttack) deal(2);
      if (card.id === 'oedipus' || card.id === 'electra') {
        const wasExposed = Boolean(target?.exposed);
        deal(card.power);
        if (card.id === 'oedipus' && !wasExposed && target && target.hp > 0) enemies.find((enemy) => enemy.id === target.id)!.exposed = true;
        if (card.id === 'electra' && !wasExposed && target && target.hp > 0) enemies.find((enemy) => enemy.id === target.id)!.exposed = true;
      }
      if (card.id === 'odysseus' || card.id === 'helen') burden = Math.max(0, burden - 1);
      if ((card.id === 'orpheus' || card.id === 'mnemosyne') && discard.length > 1) {
        const recoverIndex = discard.findIndex((id) => id !== card.id);
        if (recoverIndex >= 0) hand.push(discard.splice(recoverIndex, 1)[0]);
      }
      if (card.id === 'tiresias' || card.id === 'hermes' || card.id === 'apollo' || card.id === 'dionysus' || card.id === 'orpheus' || card.id === 'hecate' || card.id === 'ariadne' || card.id === 'tyche') {
        const drawCount = card.id === 'hermes' || (card.id === 'tyche' && !state.favor) ? 2 : 1;
        for (let i = 0; i < drawCount; i += 1) {
          if (drawPile.length === 0 && discard.length > 0) {
            drawPile = shuffled(discard);
            discard = [];
          }
          const drawn = drawPile.pop();
          if (drawn && !hand.includes(drawn)) hand.push(drawn);
        }
      }
      break;
    case 'bind':
      if (target) {
        if (card.id === 'arachne' && target.exposed) ward += 3;
        deal(card.power);
        const foe = enemies.find((enemy) => enemy.id === target.id)!;
        foe.stunned = true;
        if (card.id === 'creon') burden++;
        if (card.id === 'calypso') will = Math.min(state.maxWill, will + 2);
        if (card.id === 'pan') ward += 2;
        if (card.id === 'psyche') thread++;
        if (card.id === 'eros') favor++;
        if (card.id === 'minos') foe.exposed = true;
      }
      break;
  }

  const invoked = [...(state.invoked ?? [])];
  if (state.stars?.includes(card.id) && !invoked.includes(card.id)) {
    invoked.push(card.id);
    ward += 1;
    message += ' Star blessing: +1 Ward.';
  }
  if (card.effect === 'insight' && target && state.gifts.includes('owl')) target.exposed = true;
  if (card.id === 'helios') for (const foe of live) if (foe.hp > 0) foe.exposed = true;
  if (card.id === 'ares') burden += 1;
  if (card.id === 'ajax') ward += 2;
  if (card.id === 'hephaestus') will = Math.min(state.maxWill, will + 2);
  if (card.id === 'zeus' && target) {
    const chorus = enemies.find((enemy) => enemy.id === 'chorus');
    if (chorus) chorus.hp = Math.max(0, chorus.hp - 1);
  }
  if (card.id === 'penelope') ward += 1;
  if (card.id === 'cassandra' && target) enemies.find((enemy) => enemy.id === target.id)!.stunned = true;

  const next = drawIntoHand({
    ...state, invoked, enemies, will, ward, thread, favor, burden, discard, hand, drawPile,
    editions:advance(state.editions,[card.id]),
    actions: state.actions - 1, selectedCard: null, selectedTarget: null, selectedAlly: null,
    log: [message, ...state.log].slice(0, 5),
  });
  return closeEncounterIfWon(next);
}

export function endPlayerTurn(state: GameState): GameState {
  if (state.screen !== 'battle') return state;
  let will = state.will;
  let ward = state.ward;
  let burden = state.burden;
  let thread = state.thread;
  let favor = state.favor;
  const omen = oracleEffect(state.enemyOracle);
  const enemies = state.enemies.map((enemy) => ({ ...enemy }));
  const events: string[] = [];
  for (const enemy of enemies) {
    if (enemy.hp <= 0) continue;
    if (enemy.stunned) {
      enemy.stunned = false;
      events.push(`${enemy.name} falters under the omen.`);
      continue;
    }
    const target = state.allies.find((ally) => ally.id === enemy.targetAlly) ?? nearestAlly(enemy.cell, state.allies);
    const reach = enemy.range ?? 1;
    if (target && cellDistance(enemy.cell, target.cell) > reach) {
      const stride = omen.kind === 'foresight' ? 2 : 1;
      let moved = 0;
      for (let step = 0; step < stride && cellDistance(enemy.cell, target.cell) > reach; step += 1) {
        const row = Math.floor(enemy.cell / 5);
        const col = enemy.cell % 5;
        const occupied = new Set([
          ...state.allies.map((ally) => ally.cell),
          ...enemies.filter((other) => other.hp > 0 && other.id !== enemy.id).map((other) => other.cell),
        ]);
        const approach = [enemy.cell - 5, enemy.cell + 5, enemy.cell - 1, enemy.cell + 1]
          .filter((cell) => cell >= 0 && cell < 20)
          .filter((cell) => {
            const nextRow = Math.floor(cell / 5);
            const nextCol = cell % 5;
            return Math.abs(nextRow - row) + Math.abs(nextCol - col) === 1 && !occupied.has(cell);
          })
          .sort((a, b) => cellDistance(a, target.cell) - cellDistance(b, target.cell))[0];
        if (approach === undefined || cellDistance(approach, target.cell) >= cellDistance(enemy.cell, target.cell)) break;
        enemy.cell = approach;
        moved += 1;
      }
      if (!moved) enemy.targetAlly = nearestAlly(enemy.cell, state.allies)?.id ?? null;
      events.push(moved > 0 ? `${enemy.name} advances ${moved > 1 ? 'swiftly ' : ''}toward ${cardById(target.id).name}.` : `${enemy.name} cannot reach its mark.`);
      continue;
    }
    const damage = enemy.damage + (omen.kind === 'wrath' ? 1 : 0) + (omen.kind === 'doom' && state.turn >= 3 ? 2 : 0);
    const absorbed = Math.min(ward, damage);
    ward -= absorbed;
    const loss = damage - absorbed;
    if (!loss && state.gifts.includes('mirror')) enemy.hp = Math.max(0, enemy.hp - 3);
    will -= loss;
    if (loss > 0 && omen.kind === 'binding') {
      burden += 1;
      events.push('The Binding omen adds 1 Burden.');
    }
    events.push(loss > 0 ? `${enemy.name} presses the omen. ${loss} Will is lost.` : `${enemy.name}'s blow breaks against your ward.`);
  }
  if (omen.kind === 'renewal' && state.turn <= 4) {
    for (const enemy of enemies) {
      if (enemy.hp <= 0 || enemy.hp >= enemy.maxHp) continue;
      enemy.hp = Math.min(enemy.maxHp, enemy.hp + 2);
      events.push(`${enemy.name} regains 2 HP beneath Renewal.`);
    }
  }
  if (omen.kind === 'aegis') {
    for (const enemy of enemies) if (enemy.hp > 0 && enemy.ward < 2) enemy.ward += 1;
  }
  const chorus = state.enemies.find(enemy => enemy.id === 'chorus');
  const fate = enemies.find(enemy => enemy.id === 'atropos');
  if (chorus && chorus.hp > 0 && !chorus.stunned && fate && fate.hp > 0) {
    fate.ward = Math.min(6, fate.ward + 3);
    events.push('The Chorus weaves 3 Ward around Atropos.');
  }
  if (will <= 0 && ((thread <= 0 && favor <= 0) || (state.difficulty === 'Nemesis' && state.rescued))) {
    return {
      ...state, enemies, will: 0, ward, burden: burden + 1,
      screen: 'ending', endingTitle: 'The Thread Breaks',
      endingText: 'The final blow falls before the cards can answer. Your companions carry the story back to the sanctuary, where another reading may begin.',
      log: ['Your Will is spent. The reading ends here.', ...events, ...state.log].slice(0, 5),
    };
  }
  const rescued = state.rescued || will <= 0;
  if (will <= 0) {
    if (thread > 0) {
      thread -= 1;
      will = 5;
      burden += 1;
      events.unshift('A thread catches your falling name. One Thread is spent; Burden rises.');
    } else if (favor > 0) {
      favor -= 1;
      will = 4;
      burden += 1;
      events.unshift('A god answers once. One Favor is spent; Burden rises.');
    }
  }
  const round = state.turn + 1;
  if (round > 5) {
    burden += 1;
    events.unshift('The omen grows heavier as the scene lengthens.');
  }
  const nextEnemies = enemies.map((enemy) => enemy.hp > 0
    ? { ...enemy, targetAlly: state.allies.some((ally) => ally.id === enemy.targetAlly) ? enemy.targetAlly : nearestAlly(enemy.cell, state.allies)?.id ?? null }
    : enemy);
  const next = drawIntoHand({
    ...state, enemies: nextEnemies, will, ward, burden, thread, favor, rescued, cycled: false,
    turn: round, actions: roundActions(state.difficulty, state.chapter), selectedTarget: null, selectedAlly: null, selectedCard: null, moveMode: false,
    log: [...events, ...state.log].slice(0, 5),
  });
  return closeEncounterIfWon(next);
}

export function readSecret(state: GameState): GameState {
  if (!state.descent || state.screen !== 'scene' || state.secret) return state;
  const enemies = state.enemies.map((enemy,i) => i ? enemy : {...enemy, range: 3, damage: enemy.damage+1});
  return {...state, secret:true, enemies, actions:state.actions+2, thread:state.thread+2,
    log:[depths[state.chapter].secret,...state.log]};
}

export function resolveStoryChoice(state: GameState, choice: 'mercy' | 'defiance' | 'reckoning' | 'rewrite' | 'accept'): GameState {
  let next = { ...state };
  if (choice === 'mercy') {
    next = { ...next, compassion: next.compassion + 1, favor: next.favor + 1, burden: Math.max(0, next.burden - 1) };
  } else if (choice === 'defiance') {
    next = { ...next, rewrites: next.rewrites + 1, trust: next.trust + 1, thread: next.thread + 1 };
  } else if (choice === 'reckoning') {
    next = { ...next, rewrites: next.rewrites + 1, burden: next.burden + 1, trust: next.trust + 1 };
  } else if (choice === 'rewrite') {
    next = { ...next, rewrites: next.rewrites + 2, thread: Math.max(0, next.thread - 1), burden: next.burden + 1 };
  } else {
    next = { ...next, acceptances: next.acceptances + 2, favor: next.favor + 2 };
  }

  if (state.descent) {
    if (state.chapter === depths.length-1) {
      const first = choice === 'rewrite'
        ? 'In the morning a thousand ovens are warm. The first loaf is left on the step of a stranger.'
        : 'Hector takes the first watch. At dawn a baker relieves him. Nobody kneels.';
      const legacy = (state.inherited ?? 0) >= 3 ? 'The old throne follows you home. Tonight the village votes on who may sit there.' :
        state.heirs?.length ? cardById(state.heirs[0]).name+' carries the first torch out of the dark.' : 'The bronze gate swings open in the wind.';
      return {...next, screen:'ending', endingTitle:'The Age of Heroes', endingText:
        'Zeus puts down the bolt. For the first time the sun rises without permission. '+first+' '+legacy};
    }
    if (choice === 'reckoning') next.inherited = (state.inherited ?? 0)+1;
    if (choice === 'mercy') { next.maxWill += 4; next.will += 4; }
    if (choice === 'defiance') { next.maxWill -= 3; next.bequest = true; }
  }
  if (state.chapter === chapters.length - 1) {
    const ending = chooseEnding(next);
    return { ...next, screen: 'ending', endingTitle: ending.title, endingText: ending.text, log: [ending.title, ...next.log].slice(0, 5) };
  }
  const available = (next.pool ?? cards.map((card) => card.id)).filter((id) => !next.collection.includes(id));
  return {
    ...next, screen: 'recruit', recruitOptions: shuffled(available).slice(0, 3),
    offers: shuffled((Object.keys(gifts) as Gift[]).filter(id => !next.gifts.includes(id))).slice(0, 3),
    will: Math.min(next.maxWill, next.will + difficulties[next.difficulty].recovery), ward: 0,
    log: ['A new card turns toward you in the quiet between acts.', ...next.log].slice(0, 5),
  };
}

export function takeGift(state: GameState, gift: Gift): GameState {
  if (state.screen !== 'recruit' || !state.offers.includes(gift)) return state;
  return { ...state, gifts: [...state.gifts, gift], offers: [] };
}

export function recruitCard(state: GameState, id: string): GameState {
  if (state.screen !== 'recruit' || state.offers.length || !state.recruitOptions.includes(id)) return state;
  const collection = [...state.collection, id];
  const skin = state.pool ? null : rareSkinFor(id);
  const rareSkins = skin ? { ...state.rareSkins, [id]: skin } : state.rareSkins;
  const nextChapter = state.chapter + 1;
  return beginChapter({ ...state, heirs:state.bequest ? [...(state.heirs ?? []),id] : state.heirs, bequest:false, collection, rareSkins, recruitOptions: [] }, nextChapter, `${cardById(id).name} joins your reading. The next scene takes shape.`);
}

function chooseEnding(state: GameState): { title: string; text: string } {
  if (state.rewrites >= 3 && state.burden < 6) {
    return {
      title: 'The Dawn Without a Script',
      text: 'You cut a path through the woven ending. The Fates do not vanish; they loosen their hands. At daybreak, Antigone walks home beside Medea, and the city begins a story no oracle has named.',
    };
  }
  if (state.compassion >= 2) {
    return {
      title: 'The Chorus Unbound',
      text: 'The voices that once watched in silence step down from the stone. No single hero carries the whole future. The city grieves together, and its grief becomes a promise made in many voices.',
    };
  }
  if (state.acceptances >= 2 || state.favor >= 4) {
    return {
      title: 'The Quiet Return',
      text: 'You do not break the thread. You choose what to carry along it. Persephone rises with spring in her hands, and the names of the dead are spoken without being used as a sentence for the living.',
    };
  }
  return {
    title: 'The Red Loom',
    text: 'Atropos closes the shears, but your reading has changed the pattern. The old tragedy ends; its echo remains in the cards, waiting for another witness to decide what comes after.',
  };
}

export function returnToTitle(): GameState {
  return {
    ...createNewGame(), screen: 'title', spread: [], chosen: [], collection: [],
    destiny: null, hand: [], drawPile: [], discard: [], enemies: [], allies: [], log: [],
  };
}

export function cardImage(id: string): string {
  return `./cards/${id}.png`;
}

export function characterImage(id: string, rareSkins: Record<string, string> = {}): string {
  return rareSkins[id] ? `./skins/${rareSkins[id]}` : cardImage(id);
}

export function cardName(id: string): string {
  return cardById(id)?.name ?? id;
}

