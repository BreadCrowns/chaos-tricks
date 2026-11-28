// Monte Carlo Simulator for Magical-Athlete-inspired Trick-Taking Game
// Run with: "C:\Program Files\nodejs\node.exe" sim.js

const COLORS = ['R', 'B', 'Y', 'G'];
const INF = 1e9;

function makeDeck() {
  return [
    // RED
    { id: 'Sprinter', color: 'R', base: 11, tags: ['pos', 'lead'] },
    { id: 'Bouncer', color: 'R', base: 5, tags: ['chaos', 'remove'] },
    { id: 'Saboteur', color: 'R', base: 6, tags: ['chaos', 'cancel'] },
    { id: 'Giant-Slayer', color: 'R', base: 2, tags: ['synergy', 'counter'] },
    { id: 'Blitz', color: 'R', base: 7, tags: ['tempo', 'early'] },
    { id: 'Rival', color: 'R', base: 6, tags: ['synergy', 'color'] },
    { id: 'Hothead', color: 'R', base: 13, tags: ['greedy', 'high'] },
    { id: 'Showboat', color: 'R', base: 8, tags: ['greedy', 'prize'] },
    { id: 'Martyr', color: 'R', base: 1, tags: ['chaos', 'punish'] },

    // BLUE
    { id: 'Mirror', color: 'B', base: 7, tags: ['chaos', 'swap'] },
    { id: 'Nullifier', color: 'B', base: 8, tags: ['chaos', 'cancel'] },
    { id: 'Frostbite', color: 'B', base: 8, tags: ['chaos', 'debuff'] },
    { id: 'Tactician', color: 'B', base: 6, tags: ['tempo', 'early'] },
    { id: 'Tide-Turner', color: 'B', base: 3, tags: ['tempo', 'lowprize'] },
    { id: 'Lone Wolf', color: 'B', base: 12, tags: ['greedy', 'color'] },
    { id: 'Anchor', color: 'B', base: 11, tags: ['tempo', 'last'] },
    { id: 'Pacifist', color: 'B', base: 13, tags: ['greedy', 'high'] },
    { id: 'Flipper', color: 'B', base: 7, tags: ['chaos', 'invert'] },

    // YELLOW
    { id: 'Kingmaker', color: 'Y', base: 6, tags: ['chaos', 'buff'] },
    { id: 'Infinity', color: 'Y', base: INF, tags: ['greedy', 'high'] },
    { id: 'High-Roller', color: 'Y', base: 6, tags: ['greedy', 'prize'] },
    { id: 'Gambler', color: 'Y', base: 0, tags: ['tempo', 'last'] },
    { id: 'Underdog', color: 'Y', base: 2, tags: ['synergy', 'low'] },
    { id: 'Tiebreaker', color: 'Y', base: 9, tags: ['tempo', 'tie'] },
    { id: 'Spoiler', color: 'Y', base: 2, tags: ['tempo', 'lead'] },
    { id: 'Midas', color: 'Y', base: 9, tags: ['tempo', 'lowprize'] },
    { id: 'Pickpocket', color: 'Y', base: 6, tags: ['chaos', 'punish'] },

    // GREEN
    { id: 'Copycat', color: 'G', base: 0, tags: ['synergy', 'copy'] },
    { id: 'Scapegoat', color: 'G', base: 1, tags: ['synergy', 'immune'] },
    { id: 'Leech', color: 'G', base: 4, tags: ['synergy', 'low'] },
    { id: 'Crowd-Surfer', color: 'G', base: 5, tags: ['synergy', 'color'] },
    { id: 'Tax Collector', color: 'G', base: 5, tags: ['synergy', 'low'] },
    { id: 'Late Bloomer', color: 'G', base: 4, tags: ['synergy', 'scale'] },
    { id: 'Vampire', color: 'G', base: 8, tags: ['synergy', 'remove'] },
    { id: 'Chameleon', color: 'G', base: 5, tags: ['synergy', 'color', 'chaos'] },
    { id: 'Middleman', color: 'G', base: 10, tags: ['tempo', 'mid'] },
  ];
}

function makeNumberDeck() {
  const spreads = {
    R: [1, 3, 5, 7, 8, 9, 10, 12],
    B: [1, 2, 4, 6, 8, 9, 11, 12],
    Y: [2, 3, 4, 5, 7, 10, 11, 12],
    G: [1, 2, 3, 5, 6, 7, 10, 11],
  };
  const deck = [];
  for (const color of COLORS) {
    for (const base of spreads[color]) {
      deck.push({ id: `Num-${color}${base}`, color, base, tags: ['number'], isNumber: true });
    }
  }
  return deck;
}

function makeRoundMarket(round, rng) {
  if (round === 1) {
    // 2 cards for 1 trick
    return shuffle([
      { id: '1st Pick', pts: 0, type: 'draft_first' },
      { id: 'Swap & Upgrade', pts: 0, type: 'swap_card' },
    ], rng);
  }
  if (round === 2) {
    // 3 cards for 2 tricks
    return shuffle([
      { id: '1st Pick', pts: 0, type: 'draft_first' },
      { id: 'Double Draft', pts: 0, type: 'double_draft' },
      { id: 'Next Round Lead', pts: 0, type: 'next_lead' },
    ], rng);
  }
  if (round === 3) {
    // 4 cards for 3 tricks
    return shuffle([
      { id: '1st Pick', pts: 0, type: 'draft_first' },
      { id: 'Double Draft', pts: 0, type: 'double_draft' },
      { id: 'Scout Pool', pts: 0, type: 'scout_pool' },
      { id: 'Invert Next Trick', pts: 0, type: 'invert' },
    ], rng);
  }
  if (round === 4) {
    // 5 cards for 4 tricks
    return shuffle([
      { id: '1st Pick', pts: 0, type: 'draft_first' },
      { id: 'Double Draft', pts: 0, type: 'double_draft' },
      { id: 'Swap & Upgrade', pts: 0, type: 'swap_card' },
      { id: 'Double Stakes', pts: 0, type: 'double_stakes' },
      { id: 'Next Round Lead', pts: 0, type: 'next_lead' },
    ], rng);
  }
  // Round 5 Finale: 6 pure Victory Point cards (0-5) for 5 tricks
  return shuffle([0, 1, 2, 3, 4, 5].map((pts) => ({ id: `${pts} Pts`, pts, type: 'pts' })), rng);
}

function shuffle(arr, rng) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Fast seeded PRNG (Mulberry32)
function makeRng(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function resolveTrick(plays, prizeVal, roundNum, forceInvert = false) {
  // plays: [{ player, card, handRemaining }]
  const n = plays.length;
  const entries = plays.map((p, idx) => ({
    player: p.player,
    card: p.card,
    effId: p.card.id,
    pos: idx,
    baseVal: p.card.base,
    effVal: p.card.base,
    colors: [p.card.color],
    removed: false,
    powerCanceled: false,
    modifiersCanceled: false,
    immune: p.card.id === 'Scapegoat',
    eligible: true,
    handRemaining: p.handRemaining,
    kingmakerBuff: 0,
  }));

  // --- STEP 1: DISRUPT ---
  // Copycat copies immediately preceding card's Base Value and Power (+1 bonus)
  for (let i = 0; i < n; i++) {
    const e = entries[i];
    if (e.effId === 'Copycat' && i > 0) {
      const prev = entries[i - 1];
      e.effId = prev.effId;
      e.baseVal = prev.baseVal >= INF ? INF : prev.baseVal + 1;
      e.effVal = e.baseVal;
      if (e.effId === 'Scapegoat') e.immune = true;
    }
  }

  // Saboteur cancels powers of all cards played BEFORE it;
  // Nullifier cancels powers of all cards played AFTER it (resolved in play order)
  for (let i = 0; i < n; i++) {
    const e = entries[i];
    if (e.effId === 'Saboteur' && !e.powerCanceled) {
      for (let j = 0; j < i; j++) {
        if (!entries[j].immune) entries[j].powerCanceled = true;
      }
    } else if (e.effId === 'Nullifier' && !e.powerCanceled) {
      for (let j = i + 1; j < n; j++) {
        if (!entries[j].immune) entries[j].powerCanceled = true;
      }
    }
  }

  // Mirror swaps baseVal with led card
  for (let i = 1; i < n; i++) {
    const e = entries[i];
    if (e.effId === 'Mirror' && !e.powerCanceled) {
      const lead = entries[0];
      const tmp = e.baseVal;
      e.baseVal = lead.baseVal;
      lead.baseVal = tmp;
    }
  }

  // Kingmaker buffs previous card by +4
  for (let i = 1; i < n; i++) {
    const e = entries[i];
    if (e.effId === 'Kingmaker' && !e.powerCanceled) {
      entries[i - 1].kingmakerBuff += 4;
    }
  }

  // Bouncer removes highest other non-removed, non-immune card
  let anyRemoved = false;
  for (let i = 0; i < n; i++) {
    const e = entries[i];
    if (e.effId === 'Bouncer' && !e.powerCanceled && !e.removed) {
      let bestIdx = -1;
      let bestVal = -1;
      for (let j = 0; j < n; j++) {
        if (j === i || entries[j].removed || entries[j].immune) continue;
        if (entries[j].baseVal > bestVal) {
          bestVal = entries[j].baseVal;
          bestIdx = j;
        }
      }
      if (bestIdx !== -1) {
        entries[bestIdx].removed = true;
        anyRemoved = true;
      }
    }
  }

  const active = entries.filter((e) => !e.removed);
  const globalModifiersCanceled = false;

  // Chameleon color expansion (counts as all 4 colors)
  for (const e of active) {
    if (e.effId === 'Chameleon' && !e.powerCanceled) {
      e.colors = ['R', 'B', 'Y', 'G'];
    }
  }

  // --- STEP 2: MODIFY VALUES ---
  for (const e of active) {
    e.effVal = e.baseVal;
  }

  if (!globalModifiersCanceled) {
    // Set replacement values first (Infinity, Giant-Slayer, Gambler)
    for (const e of active) {
      if (e.powerCanceled) continue;
      if (e.effId === 'Infinity') {
        e.effVal = INF;
      } else if (e.effId === 'Giant-Slayer') {
        if (active.some((o) => o.baseVal >= 11)) e.effVal = 15;
      } else if (e.effId === 'Gambler') {
        if (e.pos === n - 1) e.effVal = 14;
      }
    }

    // Additive modifiers
    let frostbiteCount = 0;
    for (const e of active) {
      if (e.effId === 'Frostbite' && !e.powerCanceled) frostbiteCount++;
    }

    for (const e of active) {
      if (e.effVal >= INF) continue; // Infinity stays Infinity

      e.effVal += e.kingmakerBuff;

      // Frostbite from other cards
      const otherFrost = frostbiteCount - (e.effId === 'Frostbite' && !e.powerCanceled ? 1 : 0);
      e.effVal -= 2 * otherFrost;

      if (!e.powerCanceled) {
        switch (e.effId) {
          case 'Blitz':
            if (e.pos <= 1) e.effVal += 3;
            break;
          case 'Rival':
            if (active.some((o) => o !== e && o.colors.includes('R'))) e.effVal += 4;
            break;
          case 'Tactician':
            e.effVal += e.handRemaining;
            break;
          case 'Tide-Turner':
            if (prizeVal <= 1) e.effVal += 5;
            break;
          case 'High-Roller':
            if (prizeVal >= 4) e.effVal += 5;
            break;
          case 'Midas':
            if (active.some((o) => o !== e && o.card.isNumber)) e.effVal = Math.max(e.effVal, 13);
            break;
          case 'Leech': {
            const others = active.filter((o) => o !== e);
            if (others.length > 0) {
              const minOther = Math.min(...others.map((o) => (o.baseVal >= INF ? 10 : o.baseVal)));
              e.effVal += minOther;
            }
            break;
          }
          case 'Crowd-Surfer': {
            const matches = active.filter(
              (o) => o !== e && o.colors.some((c) => e.colors.includes(c))
            ).length;
            e.effVal += 3 * matches;
            break;
          }
          case 'Tax Collector': {
            const lows = active.filter((o) => o.baseVal <= 3).length;
            e.effVal += 3 * lows;
            break;
          }
          case 'Late Bloomer':
            e.effVal += roundNum - 1;
            break;
          case 'Vampire':
            if (anyRemoved) e.effVal += 3;
            break;
        }
      }
      if (e.effVal < 0) e.effVal = 0;
    }
  }

  // --- STEP 3: ELIGIBILITY ---
  const minActiveBase = active.length ? Math.min(...active.map((o) => o.baseVal)) : 0;
  for (const e of active) {
    if (e.powerCanceled) continue;
    switch (e.effId) {
      case 'Sprinter':
        if (e.pos !== 0) e.eligible = false;
        break;
      case 'Hothead':
        if (active.some((o) => o !== e && o.colors.includes('B'))) e.eligible = false;
        break;
      case 'Lone Wolf':
        if (active.some((o) => o !== e && o.colors.some((c) => e.colors.includes(c)))) {
          e.eligible = false;
        }
        break;
      case 'Anchor':
        if (e.pos !== n - 1) e.eligible = false;
        break;
      case 'Pacifist':
        if (active.some((o) => o !== e && o.baseVal <= 3)) e.eligible = false;
        break;
      case 'Underdog': {
        const strictlyLowest = active.every((o) => o === e || o.baseVal > e.baseVal);
        if (!strictlyLowest) e.eligible = false;
        break;
      }
      case 'Middleman':
        if (e.pos === 0 || e.pos === n - 1) e.eligible = false;
        break;
      case 'Infinity':
        if (active.some((o) => o !== e && o.baseVal <= 2)) e.eligible = false;
        break;
    }
  }

      // --- STEP 4: COMPARE & TIEBREAK (First played wins ties!) ---
      const lowestWins = active.some((e) => e.effId === 'Flipper' && !e.powerCanceled);
      const eligible = active.filter((e) => e.eligible);

      let winnerEntry = null;
      let deadlockReason = null;

      if (eligible.length === 0) {
        deadlockReason = 'none_eligible';
      } else {
        const targetVal = lowestWins
          ? Math.min(...eligible.map((e) => e.effVal))
          : Math.max(...eligible.map((e) => e.effVal));
        const tied = eligible.filter((e) => e.effVal === targetVal);

        if (tied.length === 1) {
          winnerEntry = tied[0];
        } else {
          const tiebreakers = tied.filter((e) => e.effId === 'Tiebreaker' && !e.powerCanceled);
          if (tiebreakers.length === 1) {
            winnerEntry = tiebreakers[0];
          } else {
            // First played among tied eligible cards wins
            winnerEntry = tied[0];
          }
        }
      }

  // Check Spoiler (if a Spoiler lost, its owner leads next)
  let nextLeader = winnerEntry ? winnerEntry.player : plays[0].player;
  if (winnerEntry) {
    const losingSpoilers = active.filter(
      (e) => e.effId === 'Spoiler' && !e.powerCanceled && e !== winnerEntry
    );
    if (losingSpoilers.length > 0) {
      nextLeader = losingSpoilers[losingSpoilers.length - 1].player;
    }
  }

  return {
    winner: winnerEntry ? winnerEntry.player : null,
    winnerCard: winnerEntry ? winnerEntry.card : null,
    winnerEffId: winnerEntry ? winnerEntry.effId : null,
    nextLeader,
    deadlockReason,
    activeEntries: active,
  };
}

// --- PLAYER PROFILES ---
// 'Shark': high base values, plays strongest on high prizes, dumps weak on low prizes
// 'Tactician': positional & lead-control, fights for 0-1 prizes if next prize is 4-5
// 'Chaos': disruption & steal/punish, saves disruptors for big prizes
// 'Synergy': color matching & scaling cards, plays combos together

function scoreDraftCard(card, hand, allHands, mySeat, profile, rng, useCounterDraft = false) {
  const baseScore = card.base >= INF ? 10.5 : card.base;
  let s = baseScore + rng() * 0.4;

  if (profile === 'Shark') {
    if (card.tags.includes('greedy') || card.tags.includes('high')) s += 4.0;
    if (card.id === 'High-Roller' || card.id === 'Showboat') s += 2.5;
  } else if (profile === 'Tactician') {
    if (card.tags.includes('tempo') || card.tags.includes('lead') || card.tags.includes('last')) s += 4.0;
    if (card.id === 'Spoiler' || card.id === 'Sprinter' || card.id === 'Anchor') s += 3.0;
  } else if (profile === 'Chaos') {
    if (card.tags.includes('chaos') || card.tags.includes('punish') || card.tags.includes('remove')) s += 4.5;
    if (card.id === 'Bouncer' || card.id === 'Flipper' || card.id === 'Pickpocket') s += 3.0;
  } else if (profile === 'Synergy') {
    if (card.tags.includes('synergy') || card.tags.includes('scale')) s += 4.0;
    const sameColorCount = hand.filter((c) => c.color === card.color || c.id === 'Chameleon').length;
    s += sameColorCount * 1.8;
    if (card.id === 'Chameleon') s += 3.5;
  }

  if (useCounterDraft) {
    const oppCards = allHands.filter((_, idx) => idx !== mySeat).flat();
    const oppHasInf = oppCards.some((c) => c.id === 'Infinity');
    const oppHasPacifist = oppCards.some((c) => c.id === 'Pacifist');
    const oppHasHothead = oppCards.some((c) => c.id === 'Hothead');
    const oppHasLoneWolf = oppCards.some((c) => c.id === 'Lone Wolf');
    const oppHasChameleon = oppCards.some((c) => c.id === 'Chameleon');
    const oppLowCount = oppCards.filter((c) => c.base <= 2).length;
    const oppBlueCount = oppCards.filter((c) => c.color === 'B' || c.id === 'Chameleon').length;
    const oppHighCount = oppCards.filter((c) => c.base >= 8).length;

    // Counter opponents' known cards
    if (oppHasInf) {
      if (card.base <= 2) s += 5.0;
      if (card.id === 'Bouncer' || card.id === 'Flipper' || card.id === 'Giant-Slayer') s += 5.5;
    }
    if (oppHasPacifist && card.base <= 3) s += 3.5;
    if (oppHasHothead && (card.color === 'B' || card.id === 'Chameleon')) s += 4.0;
    if (oppHasLoneWolf && (card.color === 'B' || card.id === 'Chameleon')) s += 4.5;
    if (oppHighCount >= 2 && (card.id === 'Bouncer' || card.id === 'Giant-Slayer' || card.id === 'Flipper')) s += 3.5;
    if (oppHasChameleon && (card.id === 'Crowd-Surfer' || card.id === 'Rival')) s += 3.0;

    // Avoid drafting into known counters
    if (card.id === 'Hothead' && oppBlueCount >= 2) s -= 4.5;
    if (card.id === 'Infinity' && oppLowCount >= 2) s -= 3.5;
    if (card.id === 'Pacifist' && oppLowCount >= 2) s -= 3.5;
    if (card.id === 'Lone Wolf' && (oppBlueCount >= 2 || oppHasChameleon)) s -= 4.5;
  }

  return s;
}

function chooseCardToPlay(hand, profile, pos, nPlayers, roundNum, trickIdx, roundPrizes, playedSoFar, roundHands, mySeat, rng, useCounterPlay = false) {
  if (hand.length === 1) return 0;

  const curPrize = roundPrizes[trickIdx];
  const nextPrize = trickIdx + 1 < roundPrizes.length ? roundPrizes[trickIdx + 1] : 0;
  const isLead = pos === 0;
  const isLast = pos === nPlayers - 1;

  // Score each card in hand for this exact trick situation
  let bestIdx = 0;
  let bestScore = -1e9;

  for (let i = 0; i < hand.length; i++) {
    const c = hand[i];
    let val = c.base >= INF ? 12 : c.base;
    let s = 0;

    // Universal positional awareness (don't waste dead cards if avoidable)
    if (c.id === 'Sprinter' && !isLead) s -= 20;
    if (c.id === 'Sprinter' && isLead) s += 6;
    if (c.id === 'Anchor' && !isLast) s -= 20;
    if (c.id === 'Anchor' && isLast) s += 6;
    if (c.id === 'Middleman' && (isLead || isLast)) s -= 20;
    if (c.id === 'Middleman' && !isLead && !isLast) s += 5;
    if (c.id === 'Gambler' && !isLast) s -= 12;
    if (c.id === 'Gambler' && isLast) s += 7;
    if (c.id === 'Copycat' && isLead) s -= 15;
    if (c.id === 'Copycat' && !isLead && playedSoFar[pos - 1].card.base >= 7) s += 8;

    // Prize awareness
    const highPrize = curPrize >= 4;
    const lowPrize = curPrize <= 1;

    if (profile === 'Shark') {
      // Push hard on 4-5, dump low on 0-1
      s += highPrize ? val * 1.5 : lowPrize ? -val * 1.2 : val * 0.4;
      if (c.id === 'High-Roller' && highPrize) s += 8;
      if (c.id === 'Showboat' && curPrize >= 3) s += 6;
    } else if (profile === 'Tactician') {
      // Fight for 0-1 if next prize is 4-5 AND we have lead-loving cards (Sprinter/Blitz)
      const wantLeadForNext = lowPrize && nextPrize >= 4 && hand.some((h) => h.id === 'Sprinter' || h.id === 'Blitz');
      if (highPrize || wantLeadForNext) {
        s += val * 1.2;
      } else {
        s -= val * 0.8;
      }
      if (c.id === 'Tide-Turner' && lowPrize) s += 7;
      if (c.id === 'Tactician') s += (hand.length - 1) * 1.5;
      if (c.id === 'Spoiler' && lowPrize) s += 5;
    } else if (profile === 'Chaos') {
      // React to table: Bouncer if a big card was played, Flipper if high cards played, Pickpocket on high prize
      const maxPlayed = playedSoFar.length ? Math.max(...playedSoFar.map((p) => p.card.base)) : 0;
      if (c.id === 'Bouncer' && maxPlayed >= 8) s += 12;
      if (c.id === 'Flipper' && maxPlayed >= 7) s += 10;
      if (c.id === 'Giant-Slayer' && maxPlayed >= 8) s += 11;
      if (c.id === 'Pickpocket' && highPrize) s += 9;
      if (c.id === 'Martyr' && highPrize) s += 5;
      s += highPrize ? val * 0.9 : -val * 0.5;
    } else if (profile === 'Synergy') {
      // Play color-synergy when others already played matching color, or save Late Bloomer
      const colorMatches = playedSoFar.filter(
        (p) => p.card.color === c.color || p.card.id === 'Chameleon'
      ).length;
      if (c.id === 'Crowd-Surfer' || c.id === 'Rival') s += colorMatches * 4;
      if (c.id === 'Lone Wolf' && colorMatches > 0) s -= 15;
      if (c.id === 'Lone Wolf' && colorMatches === 0 && isLast) s += 9;
      if (c.id === 'Hothead' && playedSoFar.some((p) => p.card.color === 'B')) s -= 15;
      s += highPrize ? val * 1.1 : -val * 0.6;
    }

    if (useCounterPlay) {
      const oppRemaining = roundHands.filter((_, idx) => idx !== mySeat).flat();
      const oppRemLow2 = oppRemaining.some((c) => c.base <= 2);
      const oppRemLow3 = oppRemaining.some((c) => c.base <= 3);
      const oppRemBlue = oppRemaining.some((c) => c.color === 'B' || c.id === 'Chameleon');
      const oppRemBouncer = oppRemaining.some((c) => c.id === 'Bouncer' || c.id === 'Flipper');
      const oppRemBombs = oppRemaining.some((c) => c.base >= 8);
      const bigPrizeAhead = roundPrizes.slice(trickIdx + 1).some((p) => p >= 4);

      // Wait until counters are spent before dropping conditional bombs
      if (c.id === 'Infinity') {
        if (!oppRemLow2 && !oppRemBouncer) s += 12;
        else if (bigPrizeAhead) s -= 8;
      }
      if (c.id === 'Pacifist') {
        if (!oppRemLow3 && !oppRemBouncer) s += 10;
        else if (bigPrizeAhead) s -= 7;
      }
      if (c.id === 'Hothead') {
        if (!oppRemBlue && !oppRemBouncer) s += 10;
        else if (bigPrizeAhead) s -= 7;
      }
      if (c.id === 'Lone Wolf') {
        if (!oppRemBlue && !oppRemBouncer) s += 10;
        else if (bigPrizeAhead) s -= 7;
      }

      // Hold counters if opponents still have bombs and a big trick is coming
      if (lowPrize && bigPrizeAhead && oppRemBombs) {
        if (c.id === 'Bouncer' || c.id === 'Flipper' || c.id === 'Giant-Slayer' || c.base <= 2) {
          s -= 8;
        }
      }
    }

    s += rng() * 0.5;
    if (s > bestScore) {
      bestScore = s;
      bestIdx = i;
    }
  }

  return bestIdx;
}

function runInTrickDraftSim(numGames = 10000) {
  const rng = makeRng(42);
  const profiles = ['Shark', 'Tactician', 'Chaos', 'Synergy'];
  const nPlayers = 4;

  const stats = {
    games: numGames,
    winsByProfile: { Shark: 0, Tactician: 0, Chaos: 0, Synergy: 0 },
    winsBySeat: [0, 0, 0, 0],
    r1WinnerWinsGame: 0,
    leaderBeforeR5Wins: 0,
    totalTricks: 0,
    deadlocks: 0,
    deadlockTieCancel: 0,
    deadlockNoneEligible: 0,
    roundTies: 0,
    cardDrafted: {},
    cardWonTrick: {},
    cardPlayedTrick: {},
    cardInWinningHand: {},
  };

  for (let g = 0; g < numGames; g++) {
    const seatProfiles = [];
    const offset = g % nPlayers;
    for (let p = 0; p < nPlayers; p++) seatProfiles.push(profiles[(p + offset) % nPlayers]);

    const charDeck = shuffle(makeDeck(), rng);
    const hands = [[], [], [], []];
    let roundLeader = Math.floor(rng() * nPlayers);
    let r1Winner = -1;
    let gameWinner = -1;

    // 6 rounds: R1 (5N+0C) .. R6 (0N+5C)
    for (let round = 1; round <= 6; round++) {
      const numNumbers = 6 - round;
      const numDeck = shuffle(makeNumberDeck(), rng);
      const roundHands = hands.map((h) => {
        const dealt = [];
        for (let i = 0; i < numNumbers; i++) dealt.push(numDeck.pop());
        return [...h, ...dealt];
      });

      const tricksWon = [0, 0, 0, 0];
      const maxTrickCard = [0, 0, 0, 0]; // 1..5 Trick Cards
      let trickLeader = roundLeader;
      const trickPrizes = [1, 2, 2, 3, 4];

      // In-trick draft pool for Rounds 1-5
      const pool = round < 6 ? Array.from({ length: nPlayers + 1 }, () => charDeck.pop()) : [];
      const draftedThisRound = [false, false, false, false];

      for (let t = 0; t < 5; t++) {
        stats.totalTricks++;
        const prizeVal = trickPrizes[t];

        // Leader chooses which character from pool this trick is for (if any player still needs 1)
        let chosenPoolIdx = -1;
        const needDraft = draftedThisRound.some((d) => !d);
        if (round < 6 && needDraft && pool.length > 0) {
          if (!draftedThisRound[trickLeader]) {
            // Leader wants the best card for themselves
            let bestS = -1e9;
            for (let i = 0; i < pool.length; i++) {
              const sc = scoreDraftCard(pool[i], hands[trickLeader], hands, trickLeader, seatProfiles[trickLeader], rng, true);
              if (sc > bestS) { bestS = sc; chosenPoolIdx = i; }
            }
          } else {
            // Leader already drafted -> pick worst card to dump on someone else!
            let worstS = 1e9;
            for (let i = 0; i < pool.length; i++) {
              const sc = scoreDraftCard(pool[i], hands[trickLeader], hands, trickLeader, seatProfiles[trickLeader], rng, true);
              if (sc < worstS) { worstS = sc; chosenPoolIdx = i; }
            }
          }
        }

        const plays = [];
        for (let k = 0; k < nPlayers; k++) {
          const p = (trickLeader + k) % nPlayers;
          const hand = roundHands[p];
          const idx = chooseCardToPlay(
            hand, seatProfiles[p], k, nPlayers, round, t, trickPrizes, plays, roundHands, p, rng, true
          );
          const card = hand.splice(idx, 1)[0];
          if (!card.isNumber) stats.cardPlayedTrick[card.id] = (stats.cardPlayedTrick[card.id] || 0) + 1;
          plays.push({ player: p, card, handRemaining: hand.length });
        }

        const res = resolveTrick(plays, prizeVal, round, false);
        if (res.winner === null) {
          stats.deadlocks++;
          stats.deadlockNoneEligible++;
          trickLeader = res.nextLeader;
        } else {
          const w = res.winner;
          if (!res.winnerCard.isNumber) stats.cardWonTrick[res.winnerCard.id] = (stats.cardWonTrick[res.winnerCard.id] || 0) + 1;
          tricksWon[w] += res.winnerEffId === 'Showboat' ? 2 : 1;
          maxTrickCard[w] = t + 1;

          for (const e of res.activeEntries) {
            if (e.player === w || e.powerCanceled) continue;
            if (e.effId === 'Martyr' && tricksWon[w] >= 2) tricksWon[w] -= 1;
            else if (e.effId === 'Pickpocket' && t === 4 && tricksWon[w] >= 1) {
              tricksWon[w] -= 1;
              tricksWon[e.player] += 1;
            }
          }

          // Award the chosen Character Card
          if (chosenPoolIdx !== -1) {
            const draftedCard = pool.splice(chosenPoolIdx, 1)[0];
            let recipient = w;
            if (draftedThisRound[w]) {
              // Winner already has a card -> elect an un-drafted player (pick weakest/trailing)
              const candidates = [0, 1, 2, 3].filter((p) => !draftedThisRound[p]);
              candidates.sort((a, b) => tricksWon[a] - tricksWon[b]);
              recipient = candidates[0];
            }
            draftedThisRound[recipient] = true;
            hands[recipient].push(draftedCard);
            stats.cardDrafted[draftedCard.id] = (stats.cardDrafted[draftedCard.id] || 0) + 1;
          }

          trickLeader = res.nextLeader;
        }
      }

      // If any player missed drafting due to deadlock, give them remaining pool cards
      if (round < 6) {
        for (let p = 0; p < nPlayers; p++) {
          if (!draftedThisRound[p] && pool.length > 0) {
            const c = pool.pop();
            hands[p].push(c);
            draftedThisRound[p] = true;
            stats.cardDrafted[c.id] = (stats.cardDrafted[c.id] || 0) + 1;
          }
        }
      }

      const scores = [0, 1, 2, 3].map((p) => ({
        player: p,
        tricks: tricksWon[p],
        maxCard: maxTrickCard[p],
        r: rng(),
      })).sort((a, b) => b.tricks - a.tricks || b.maxCard - a.maxCard || b.r - a.r);

      if (scores[0].tricks === scores[1].tricks) stats.roundTies++;
      const roundWinner = scores[0].player;
      if (round === 1) r1Winner = roundWinner;

      if (round === 6) {
        gameWinner = roundWinner;
        break;
      }
      roundLeader = roundWinner;
    }

    stats.winsByProfile[seatProfiles[gameWinner]]++;
    stats.winsBySeat[gameWinner]++;
    if (gameWinner === r1Winner) stats.r1WinnerWinsGame++;
    for (const c of hands[gameWinner]) {
      stats.cardInWinningHand[c.id] = (stats.cardInWinningHand[c.id] || 0) + 1;
    }
  }

  return stats;
}

function runNumberToCharSim(numGames = 10000) {
  const rng = makeRng(42);
  const profiles = ['Shark', 'Tactician', 'Chaos', 'Synergy'];
  const nPlayers = 4;

  const stats = {
    games: numGames,
    winsByProfile: { Shark: 0, Tactician: 0, Chaos: 0, Synergy: 0 },
    winsBySeat: [0, 0, 0, 0],
    r1WinnerWinsGame: 0,
    leaderBeforeR5Wins: 0,
    totalTricks: 0,
    deadlocks: 0,
    deadlockTieCancel: 0,
    deadlockNoneEligible: 0,
    roundTies: 0,
    cardDrafted: {},
    cardWonTrick: {},
    cardPlayedTrick: {},
    cardInWinningHand: {},
  };

  for (let g = 0; g < numGames; g++) {
    const seatProfiles = [];
    const offset = g % nPlayers;
    for (let p = 0; p < nPlayers; p++) seatProfiles.push(profiles[(p + offset) % nPlayers]);

    const charDeck = shuffle(makeDeck(), rng);
    const hands = [[], [], [], []]; // Character cards retained across rounds
    let roundLeader = Math.floor(rng() * nPlayers);
    let r1Winner = -1;
    let gameWinner = -1;

    // 6 rounds: R1 (5N+0C), R2 (4N+1C), R3 (3N+2C), R4 (2N+3C), R5 (1N+4C), R6 (0N+5C)
    for (let round = 1; round <= 6; round++) {
      const numNumbers = 6 - round; // 5, 4, 3, 2, 1, 0
      const numDeck = shuffle(makeNumberDeck(), rng);
      const roundHands = hands.map((h) => {
        const dealt = [];
        for (let i = 0; i < numNumbers; i++) dealt.push(numDeck.pop());
        return [...h, ...dealt];
      });

      const tricksWon = [0, 0, 0, 0];
      let lastTrickWinner = -1;
      let trickLeader = roundLeader;
      // Use trick index as prizeVal proxy: Trick 0 -> 1 (Tide-Turner), Trick 4 -> 4 (High-Roller)
      const trickPrizes = [1, 2, 2, 3, 4];

      for (let t = 0; t < 5; t++) {
        stats.totalTricks++;
        const prizeVal = trickPrizes[t];
        const plays = [];

        for (let k = 0; k < nPlayers; k++) {
          const p = (trickLeader + k) % nPlayers;
          const hand = roundHands[p];
          const idx = chooseCardToPlay(
            hand, seatProfiles[p], k, nPlayers, round, t, trickPrizes, plays, roundHands, p, rng, true
          );
          const card = hand.splice(idx, 1)[0];
          if (!card.isNumber) {
            stats.cardPlayedTrick[card.id] = (stats.cardPlayedTrick[card.id] || 0) + 1;
          }
          plays.push({ player: p, card, handRemaining: hand.length });
        }

        const res = resolveTrick(plays, prizeVal, round, false);
        if (res.winner === null) {
          stats.deadlocks++;
          if (res.deadlockReason === 'tie_cancel') stats.deadlockTieCancel++;
          else stats.deadlockNoneEligible++;
          trickLeader = res.nextLeader;
        } else {
          const w = res.winner;
          lastTrickWinner = w;
          if (!res.winnerCard.isNumber) {
            stats.cardWonTrick[res.winnerCard.id] = (stats.cardWonTrick[res.winnerCard.id] || 0) + 1;
          }
          tricksWon[w] += res.winnerEffId === 'Showboat' ? 2 : 1;

          for (const e of res.activeEntries) {
            if (e.player === w || e.powerCanceled) continue;
            if (e.effId === 'Martyr' && tricksWon[w] >= 2) {
              tricksWon[w] -= 1;
            } else if (e.effId === 'Pickpocket' && t === 4 && tricksWon[w] >= 1) {
              tricksWon[w] -= 1;
              tricksWon[e.player] += 1;
            }
          }
          trickLeader = res.nextLeader;
        }
      }

      const scores = [0, 1, 2, 3].map((p) => ({
        player: p,
        tricks: tricksWon[p],
        wonLast: p === lastTrickWinner ? 1 : 0,
        r: rng(),
      })).sort((a, b) => b.tricks - a.tricks || b.wonLast - a.wonLast || b.r - a.r);

      if (scores[0].tricks === scores[1].tricks) stats.roundTies++;
      const roundWinner = scores[0].player;
      if (round === 1) r1Winner = roundWinner;

      if (round === 6) {
        gameWinner = roundWinner;
        break;
      }

      // Draft N+1 characters in standings order
      const pool = [];
      for (let i = 0; i < nPlayers + 1; i++) pool.push(charDeck.pop());
      for (const s of scores) {
        const p = s.player;
        let bestIdx = 0, bestS = -1e9;
        for (let i = 0; i < pool.length; i++) {
          const sc = scoreDraftCard(pool[i], hands[p], hands, p, seatProfiles[p], rng, true);
          if (sc > bestS) { bestS = sc; bestIdx = i; }
        }
        const picked = pool.splice(bestIdx, 1)[0];
        hands[p].push(picked);
        stats.cardDrafted[picked.id] = (stats.cardDrafted[picked.id] || 0) + 1;
      }

      roundLeader = roundWinner;
    }

    stats.winsByProfile[seatProfiles[gameWinner]]++;
    stats.winsBySeat[gameWinner]++;
    if (gameWinner === r1Winner) stats.r1WinnerWinsGame++;
    for (const c of hands[gameWinner]) {
      stats.cardInWinningHand[c.id] = (stats.cardInWinningHand[c.id] || 0) + 1;
    }
  }

  return stats;
}

function runPrizeMarketSim(numGames = 10000) {
  const rng = makeRng(42);
  const profiles = ['Shark', 'Tactician', 'Chaos', 'Synergy'];
  const nPlayers = 4;

  const stats = {
    games: numGames,
    winsByProfile: { Shark: 0, Tactician: 0, Chaos: 0, Synergy: 0 },
    winsBySeat: [0, 0, 0, 0],
    r1WinnerWinsGame: 0,
    leaderBeforeR5Wins: 0,
    totalTricks: 0,
    deadlocks: 0,
    deadlockTieCancel: 0,
    deadlockNoneEligible: 0,
    roundTies: 0,
    cardDrafted: {},
    cardWonTrick: {},
    cardPlayedTrick: {},
    cardInWinningHand: {},
  };

  for (let g = 0; g < numGames; g++) {
    const seatProfiles = [];
    const offset = g % nPlayers;
    for (let p = 0; p < nPlayers; p++) seatProfiles.push(profiles[(p + offset) % nPlayers]);

    const charDeck = shuffle(makeDeck(), rng);
    const hands = [[], [], [], []];
    for (let p = 0; p < nPlayers; p++) {
      const c = charDeck.pop();
      hands[p].push(c);
      stats.cardDrafted[c.id] = (stats.cardDrafted[c.id] || 0) + 1;
    }

    let roundLeader = Math.floor(rng() * nPlayers);
    let r1Winner = -1;
    let gameWinner = -1;
    const r5Pts = [0, 0, 0, 0];

    for (let round = 1; round <= 5; round++) {
      const isR5 = round === 5;
      // Reveal R + 1 Prize Cards for this round
      const market = makeRoundMarket(round, rng);
      const roundHands = hands.map((h) => [...h]);
      let trickLeader = roundLeader;
      let invertNext = false;
      let doubleStakes = false;
      let firstPickWinner = -1;
      let doubleDrafter = -1;
      let extraPoolCards = 0;
      let nextRoundLeadOverride = -1;
      let r1TrickWinner = -1;

      for (let t = 0; t < round; t++) {
        stats.totalTricks++;
        const maxAvailPts = isR5 && market.length ? Math.max(...market.map((m) => m.pts)) : 3;
        const fakePrizes = Array(round).fill(maxAvailPts);
        const plays = [];

        for (let k = 0; k < nPlayers; k++) {
          const p = (trickLeader + k) % nPlayers;
          const hand = roundHands[p];
          const idx = chooseCardToPlay(
            hand, seatProfiles[p], k, nPlayers, round, t, fakePrizes, plays, roundHands, p, rng, true
          );
          const card = hand.splice(idx, 1)[0];
          stats.cardPlayedTrick[card.id] = (stats.cardPlayedTrick[card.id] || 0) + 1;
          plays.push({ player: p, card, handRemaining: hand.length });
        }

        const res = resolveTrick(plays, maxAvailPts, round, invertNext);
        invertNext = false;

        if (res.winner === null) {
          stats.deadlocks++;
          if (res.deadlockReason === 'tie_cancel') stats.deadlockTieCancel++;
          else stats.deadlockNoneEligible++;
          doubleStakes = false;
          trickLeader = res.nextLeader;
        } else {
          const w = res.winner;
          if (round === 1) r1TrickWinner = w;
          stats.cardWonTrick[res.winnerCard.id] = (stats.cardWonTrick[res.winnerCard.id] || 0) + 1;

          // Showboat: take 1 extra prize from market if 2+ remain
          let picksAllowed = doubleStakes ? 2 : 1;
          if (res.winnerEffId === 'Showboat' && market.length >= picksAllowed + 1) picksAllowed++;
          picksAllowed = Math.min(picksAllowed, market.length);
          doubleStakes = false;

          for (let pk = 0; pk < picksAllowed; pk++) {
            let bestMIdx = 0;
            let bestMScore = -1e9;
            for (let m = 0; m < market.length; m++) {
              const pr = market[m];
              let sc = isR5 ? pr.pts : 0;
              if (!isR5) {
                if (pr.type === 'double_draft') sc += (seatProfiles[w] === 'Synergy' ? 5.5 : 4.5);
                if (pr.type === 'draft_first') sc += 4.0;
                if (pr.type === 'swap_card') sc += 3.0;
                if (pr.type === 'scout_pool') sc += 2.0;
                if (pr.type === 'next_lead') sc += 2.2;
                if (pr.type === 'double_stakes' && t < round - 1) sc += 2.5;
              }
              sc += rng() * 0.3;
              if (sc > bestMScore) { bestMScore = sc; bestMIdx = m; }
            }

            const chosen = market.splice(bestMIdx, 1)[0];
            if (isR5) r5Pts[w] += chosen.pts;

            if (chosen.type === 'draft_first') firstPickWinner = w;
            else if (chosen.type === 'double_draft') doubleDrafter = w;
            else if (chosen.type === 'scout_pool') extraPoolCards += 2;
            else if (chosen.type === 'invert') invertNext = true;
            else if (chosen.type === 'double_stakes') doubleStakes = true;
            else if (chosen.type === 'next_lead') nextRoundLeadOverride = w;
            else if (chosen.type === 'swap_card' && charDeck.length > 0) {
              let minIdx = 0;
              for (let x = 1; x < hands[w].length; x++) {
                if (hands[w][x].base < hands[w][minIdx].base) minIdx = x;
              }
              hands[w][minIdx] = charDeck.pop();
            }
          }

          // Pickpocket: if loses on last trick of round (or in R5), claim 1 leftover market card
          for (const e of res.activeEntries) {
            if (e.player === w || e.powerCanceled) continue;
            if (e.effId === 'Pickpocket' && t === round - 1 && market.length > 0) {
              const leftover = market.pop();
              if (isR5) r5Pts[e.player] += leftover.pts;
              else if (leftover.type === 'draft_first') firstPickWinner = e.player;
              else if (leftover.type === 'double_draft') doubleDrafter = e.player;
              else if (leftover.type === 'scout_pool') extraPoolCards += 2;
            }
          }

          trickLeader = res.nextLeader;
        }
      }

      if (round === 1) r1Winner = r1TrickWinner === -1 ? 0 : r1TrickWinner;

      if (isR5) {
        const finalOrder = [0, 1, 2, 3].map((p) => ({ p, pts: r5Pts[p], r: rng() }))
          .sort((a, b) => b.pts - a.pts || b.r - a.r);
        if (finalOrder[0].pts === finalOrder[1].pts) stats.roundTies++;
        gameWinner = finalOrder[0].p;
        break;
      }

      // Draft Order: 1st Pick winner (if any), then random/clockwise order
      const others = shuffle([0, 1, 2, 3].filter((p) => p !== firstPickWinner), rng);
      const draftOrder = firstPickWinner !== -1 ? [firstPickWinner, ...others] : others;

      const poolSize = nPlayers + 1 + extraPoolCards;
      const pool = [];
      for (let i = 0; i < poolSize && charDeck.length > 0; i++) pool.push(charDeck.pop());

      for (const p of draftOrder) {
        const picks = p === doubleDrafter ? 2 : 1;
        for (let k = 0; k < picks && pool.length > 0; k++) {
          let bestPoolIdx = 0, bestPoolScore = -1e9;
          for (let i = 0; i < pool.length; i++) {
            const sc = scoreDraftCard(pool[i], hands[p], hands, p, seatProfiles[p], rng, true);
            if (sc > bestPoolScore) { bestPoolScore = sc; bestPoolIdx = i; }
          }
          const picked = pool.splice(bestPoolIdx, 1)[0];
          hands[p].push(picked);
          stats.cardDrafted[picked.id] = (stats.cardDrafted[picked.id] || 0) + 1;
        }
        if (p === doubleDrafter && hands[p].length > round + 1) {
          // Discard weakest card back to size round+1
          let minIdx = 0;
          for (let x = 1; x < hands[p].length; x++) {
            if (hands[p][x].base < hands[p][minIdx].base) minIdx = x;
          }
          hands[p].splice(minIdx, 1);
        }
      }

      roundLeader = nextRoundLeadOverride !== -1 ? nextRoundLeadOverride : draftOrder[0];
    }

    stats.winsByProfile[seatProfiles[gameWinner]]++;
    stats.winsBySeat[gameWinner]++;
    if (gameWinner === r1Winner) stats.r1WinnerWinsGame++;
    for (const c of hands[gameWinner]) {
      stats.cardInWinningHand[c.id] = (stats.cardInWinningHand[c.id] || 0) + 1;
    }
  }

  return stats;
}

function runSimulation(numGames = 10000, draftMode = 'winner_first', scoringMode = 'baseline', smartMode = 'none') {
  const rng = makeRng(42);
  const profiles = ['Shark', 'Tactician', 'Chaos', 'Synergy'];
  const nPlayers = 4;

  const stats = {
    games: numGames,
    winsByProfile: { Shark: 0, Tactician: 0, Chaos: 0, Synergy: 0 },
    winsBySeat: [0, 0, 0, 0],
    r1WinnerWinsGame: 0,
    leaderBeforeR5Wins: 0,
    totalTricks: 0,
    deadlocks: 0,
    deadlockTieCancel: 0,
    deadlockNoneEligible: 0,
    roundTies: 0,
    cardDrafted: {},
    cardWonTrick: {},
    cardPlayedTrick: {},
    cardInWinningHand: {},
  };

  for (let g = 0; g < numGames; g++) {
    // Rotate seat assignments each game so seat order doesn't bias profiles
    const seatProfiles = [];
    const offset = g % nPlayers;
    for (let p = 0; p < nPlayers; p++) {
      seatProfiles.push(profiles[(p + offset) % nPlayers]);
    }

    const charDeck = shuffle(makeDeck(), rng);
    const hands = [[], [], [], []];
    for (let p = 0; p < nPlayers; p++) {
      const c = charDeck.pop();
      hands[p].push(c);
      stats.cardDrafted[c.id] = (stats.cardDrafted[c.id] || 0) + 1;
    }

    let roundLeader = Math.floor(rng() * nPlayers);
    let r1Winner = -1;
    let gameWinner = -1;
    const cumulativePts = [0, 0, 0, 0];
    const trophies = [0, 0, 0, 0];

    for (let round = 1; round <= 5; round++) {
      const isR5 = round === 5;
      const usePrizes = scoringMode !== 'option1_r5_only' || isR5;
      const prizeDeck = shuffle(makePrizeDeck(), rng);
      const roundPrizes = usePrizes ? prizeDeck.splice(0, round) : Array(round).fill(2);

      // Track leader entering R5
      if (isR5) {
        let bestPre = -1;
        let bestP = 0;
        for (let p = 0; p < nPlayers; p++) {
          const val = scoringMode === 'option2_cumulative' ? cumulativePts[p] : trophies[p];
          if (val > bestPre) {
            bestPre = val;
            bestP = p;
          }
        }
        stats._preR5Leader = bestP;
      }

      // Copy hands for this round (players retain their cards after the round)
      const roundHands = hands.map((h) => [...h]);
      const wonPrizes = [[], [], [], []];

      let trickLeader = roundLeader;

      for (let t = 0; t < round; t++) {
        stats.totalTricks++;
        const prizeVal = roundPrizes[t];
        const plays = [];

        for (let k = 0; k < nPlayers; k++) {
          const p = (trickLeader + k) % nPlayers;
          const hand = roundHands[p];
          const isSmart = smartMode === 'all' || (smartMode === 'one' && seatProfiles[p] === 'Tactician');
          const idx = chooseCardToPlay(
            hand,
            seatProfiles[p],
            k,
            nPlayers,
            round,
            t,
            roundPrizes,
            plays,
            roundHands,
            p,
            rng,
            isSmart
          );
          const card = hand.splice(idx, 1)[0];
          stats.cardPlayedTrick[card.id] = (stats.cardPlayedTrick[card.id] || 0) + 1;
          plays.push({ player: p, card, handRemaining: hand.length });
        }

        const res = resolveTrick(plays, prizeVal, round);

        if (res.winner === null) {
          stats.deadlocks++;
          if (res.deadlockReason === 'tie_cancel') stats.deadlockTieCancel++;
          else stats.deadlockNoneEligible++;
          trickLeader = res.nextLeader;
        } else {
          const w = res.winner;
          stats.cardWonTrick[res.winnerCard.id] = (stats.cardWonTrick[res.winnerCard.id] || 0) + 1;

          if (!usePrizes) {
            // Option 1 R1-R4: 1 Draft Star per trick won
            wonPrizes[w].push(1);
          } else {
            // Midas: if wins 0, 1, or 2, discard and draw a replacement from Prize Deck
            let awarded = prizeVal;
            if (res.winnerEffId === 'Midas' && awarded <= 2 && prizeDeck.length > 0) {
              awarded = prizeDeck.pop();
            }
            wonPrizes[w].push(awarded);

            // Showboat: if wins non-0, draw 1 extra Prize Card from Prize Deck
            if (res.winnerEffId === 'Showboat' && prizeVal !== 0 && prizeDeck.length > 0) {
              wonPrizes[w].push(prizeDeck.pop());
            }

            // Post-trick loser effects: Martyr & Pickpocket
            for (const e of res.activeEntries) {
              if (e.player === w || e.powerCanceled) continue;
              if (e.effId === 'Martyr' && wonPrizes[w].length > 0) {
                let minIdx = 0;
                for (let x = 1; x < wonPrizes[w].length; x++) {
                  if (wonPrizes[w][x] < wonPrizes[w][minIdx]) minIdx = x;
                }
                wonPrizes[w].splice(minIdx, 1);
              } else if (e.effId === 'Pickpocket' && prizeVal >= 4 && prizeDeck.length > 0) {
                wonPrizes[e.player].push(prizeDeck.pop());
              }
            }
          }

          trickLeader = res.nextLeader;
        }
      }

      // Score the round
      const scores = wonPrizes.map((arr, p) => {
        const roundTotal = arr.reduce((a, b) => a + b, 0);
        if (scoringMode === 'option2_cumulative') cumulativePts[p] += roundTotal;
        const totalForWinner =
          scoringMode === 'option2_cumulative' && isR5
            ? cumulativePts[p]
            : scoringMode === 'option3_trophy' && isR5
            ? roundTotal + trophies[p]
            : roundTotal;
        return {
          player: p,
          roundTotal,
          total: totalForWinner,
          maxPrize: arr.length ? Math.max(...arr) : -1,
          count: arr.length,
          tieRand: rng(),
        };
      });

      scores.sort((a, b) => {
        if (b.total !== a.total) return b.total - a.total;
        if (b.maxPrize !== a.maxPrize) return b.maxPrize - a.maxPrize;
        if (b.count !== a.count) return b.count - a.count;
        return b.tieRand - a.tieRand;
      });

      if (scores[0].total === scores[1].total) stats.roundTies++;

      const roundWinner = scores[0].player;
      if (round === 1) r1Winner = roundWinner;
      if (scoringMode === 'option3_trophy' && !isR5) {
        trophies[roundWinner] += 2;
      }

      if (isR5) {
        gameWinner = roundWinner;
        if (gameWinner === stats._preR5Leader) stats.leaderBeforeR5Wins++;
        break;
      }

      // Draft N+1 cards (in Option 2, draft order uses roundTotal so trailing players aren't locked out)
      const draftScores = [...scores].sort((a, b) => {
        if (b.roundTotal !== a.roundTotal) return b.roundTotal - a.roundTotal;
        if (b.maxPrize !== a.maxPrize) return b.maxPrize - a.maxPrize;
        return b.tieRand - a.tieRand;
      });

      const pool = [];
      for (let i = 0; i < nPlayers + 1; i++) {
        pool.push(charDeck.pop());
      }

      let draftOrder;
      if (draftMode === 'winner_first') {
        draftOrder = draftScores.map((s) => s.player);
      } else {
        draftOrder = [draftScores[0].player, draftScores[3].player, draftScores[2].player, draftScores[1].player];
      }

      for (const p of draftOrder) {
        const isSmart = smartMode === 'all' || (smartMode === 'one' && seatProfiles[p] === 'Tactician');
        let bestPoolIdx = 0;
        let bestPoolScore = -1e9;
        for (let i = 0; i < pool.length; i++) {
          const sc = scoreDraftCard(pool[i], hands[p], hands, p, seatProfiles[p], rng, isSmart);
          if (sc > bestPoolScore) {
            bestPoolScore = sc;
            bestPoolIdx = i;
          }
        }
        const picked = pool.splice(bestPoolIdx, 1)[0];
        hands[p].push(picked);
        stats.cardDrafted[picked.id] = (stats.cardDrafted[picked.id] || 0) + 1;
      }

      roundLeader = draftScores[0].player;
    }

    stats.winsByProfile[seatProfiles[gameWinner]]++;
    stats.winsBySeat[gameWinner]++;
    if (gameWinner === r1Winner) stats.r1WinnerWinsGame++;
    for (const c of hands[gameWinner]) {
      stats.cardInWinningHand[c.id] = (stats.cardInWinningHand[c.id] || 0) + 1;
    }
  }

  return stats;
}

function printReport(title, stats) {
  console.log(`\n=== ${title} (${stats.games} games, ${stats.totalTricks} tricks) ===`);
  console.log('Win Rate by Profile:');
  for (const [prof, w] of Object.entries(stats.winsByProfile)) {
    console.log(`  ${prof.padEnd(10)}: ${((w / stats.games) * 100).toFixed(2)}% (${w})`);
  }
  console.log(
    `R1 Winner -> Wins Game: ${((stats.r1WinnerWinsGame / stats.games) * 100).toFixed(2)}% (25.00% = zero snowball)`
  );
  console.log(
    `Pre-R5 Leader -> Wins Game: ${((stats.leaderBeforeR5Wins / stats.games) * 100).toFixed(2)}%`
  );
  console.log(
    `Deadlock Rate: ${((stats.deadlocks / stats.totalTricks) * 100).toFixed(2)}% ` +
      `(Tie-Cancel: ${((stats.deadlockTieCancel / stats.totalTricks) * 100).toFixed(2)}%, ` +
      `None-Eligible: ${((stats.deadlockNoneEligible / stats.totalTricks) * 100).toFixed(2)}%)`
  );
  console.log(`Round Score Ties (needed tiebreaker): ${((stats.roundTies / (stats.games * 5)) * 100).toFixed(2)}%`);

  // Top & Bottom cards by Trick Win Rate and Game Win Share
  const cards = Object.keys(stats.cardPlayedTrick).map((id) => {
    const played = stats.cardPlayedTrick[id] || 1;
    const won = stats.cardWonTrick[id] || 0;
    const drafted = stats.cardDrafted[id] || 1;
    const inWinHand = stats.cardInWinningHand[id] || 0;
    return {
      id,
      trickWinRate: (won / played) * 100,
      gameWinRateWhenDrafted: (inWinHand / drafted) * 100,
      played,
    };
  });

  cards.sort((a, b) => b.gameWinRateWhenDrafted - a.gameWinRateWhenDrafted);
  console.log('\nTop 8 Cards by Game Win Rate (when in hand, baseline = 25.0%):');
  for (const c of cards.slice(0, 8)) {
    console.log(
      `  ${c.id.padEnd(14)} | GameWin: ${c.gameWinRateWhenDrafted.toFixed(1)}% | TrickWin: ${c.trickWinRate.toFixed(1)}%`
    );
  }
  console.log('\nBottom 8 Cards by Game Win Rate:');
  for (const c of cards.slice(-8)) {
    console.log(
      `  ${c.id.padEnd(14)} | GameWin: ${c.gameWinRateWhenDrafted.toFixed(1)}% | TrickWin: ${c.trickWinRate.toFixed(1)}%`
    );
  }
}

printReport('In-Trick Drafting + First-Played Wins Ties (6 Rounds, Smart Bots)', runInTrickDraftSim(10000));
