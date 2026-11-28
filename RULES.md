# Chaos Tricks *(Working Title)* — Official Rules

**Players:** 3–6  
**Playtime:** ~15–20 minutes  
**Core Concept:** A free-play trick-taking game that escalates from classic numbered tricks in Round 1 to a full hand of rule-bending *Magical Athlete*-style characters by Round 6. Every round, you draft **1 new Character** directly during the tricks—and if you win a second trick, **you elect** which opponent gets stuck with the card on the line. Win **Round 6** to win the game!

---

## 1. Components
* **32 Number Cards:** Values `1–12` staggered across 4 colors (**Red, Blue, Yellow, Green** — 8 cards per color):
  * **Red:** `1, 3, 5, 7, 8, 9, 10, 12`
  * **Blue:** `1, 2, 4, 6, 8, 9, 11, 12`
  * **Yellow:** `2, 3, 4, 5, 7, 10, 11, 12`
  * **Green:** `1, 2, 3, 5, 6, 7, 10, 11`
* **36 Character Cards:** Unique power characters across **Red, Blue, Yellow, Green** (9 per color, Base Values `0–13` or `∞`).
* **5 Trick / Point Cards (`1, 2, 3, 4, 5`):** In Rounds 1–5, placed in order (`1–5`) to track tricks won and break round ties. In **Round 6 (The Finale)**, shuffled face-up in a random row as **Victory Point** stakes!

---

## 2. Setup
1. Shuffle the **32 Number Cards** into a face-down **Number Deck**.
2. Shuffle the **36 Character Cards** into a face-down **Character Deck**.
3. Place the **5 Trick Cards (`1, 2, 3, 4, 5`)** face-up in a row in the center.
4. Choose a random player to **lead** Trick 1 of Round 1.

---

## 3. Round Structure (Rounds 1 to 6)
The game lasts **6 Rounds** of **5 Tricks each**. Your hand always has **5 cards** at the start of every round:

| Round | Number Cards Dealt | Retained Characters | Total Hand |
| :---: | :---: | :---: | :---: |
| **1** | 5 | 0 | 5 |
| **2** | 4 | 1 | 5 |
| **3** | 3 | 2 | 5 |
| **4** | 2 | 3 | 5 |
| **5** | 1 | 4 | 5 |
| **6 (Finale)** | 0 | 5 | 5 |

### A. Start of Round
1. Reshuffle all 32 Number Cards and deal each player their Round $R$ Number Cards (`6 - R` cards) to add to their retained Character Cards.
2. *(Rounds 1–5 only)* Flip **$N+1$ Character Cards** (where $N$ is the player count) face-up in the **Draft Pool** in the center.
3. Reset the **5 Trick Cards (`1–5`)** in the center.

### B. Playing a Trick
1. **Nominate the Character *(Rounds 1–5 only)*:** If any player still needs a Character this round, the **Leader** chooses **1 face-up Character Card** from the Draft Pool to put on the line for this trick.
2. **Play Cards:** Starting with the **Leader** and going clockwise, each player plays **1 card** face-up in front of them.
   * **Free-Play Rule:** You do **not** have to follow color/suit. You may play any card from your hand.
   * Played Character Cards stay in front of you until the round ends (you will take them back into your hand). Played Number Cards are discarded at the end of the round.

### C. Resolving a Trick (4-Step Order)
Resolve the trick in this strict order:

1. **Step 1 — Disrupt:** Apply powers that copy, cancel, swap, or remove cards (*Copycat, Saboteur, Nullifier, Mirror, Kingmaker, Bouncer*).
   * *Scapegoat* is immune to all removal and cancellation.
   * Removed cards leave the trick immediately—their values, colors, and powers no longer count.
2. **Step 2 — Modify Values:** Apply all value bonuses and penalties (*Infinity, Giant-Slayer, Gambler, Midas, Frostbite, Blitz, Rival, Tactician, Tide-Turner, High-Roller, Leech, Crowd-Surfer, Tax Collector, Late Bloomer, Vampire*). Minimum effective value is `0`.
   * *Chameleon* counts as all 4 colors for all color checks.
3. **Step 3 — Check Eligibility:** Any card with a win restriction (*Sprinter, Hothead, Lone Wolf, Anchor, Pacifist, Underdog, Middleman, Infinity*) checks whether it is **eligible** to win.
4. **Step 4 — Compare & Tiebreak:**
   * Normally, the **highest** effective value among eligible cards wins. (If *Flipper* is active, the **lowest** eligible value wins.)
   * **First Played Wins Ties:** Later cards must *exceed* earlier cards to beat them. If 2 or more eligible cards tie for the winning value, the **earliest played** tied card wins—unless *Tiebreaker* is one of the tied cards, in which case *Tiebreaker* wins!
   * **Deadlock:** If no cards are eligible, **no one wins the trick**; the current Trick Card is discarded, the nominated Character stays in the pool, and the current Leader leads again.

### D. Claiming the Trick & Character
1. The winning player takes the current **Trick Card** (`1–5`) into their pile.
2. Trigger any **Post-Trick** powers (*Showboat, Martyr, Pickpocket, Spoiler*).
3. **Award the Character *(Rounds 1–5 only)*:**
   * The trick winner **chooses any player who hasn't drafted a Character yet this round (including themselves)** to take the nominated Character Card!
   * *(This means even if you haven't drafted yet, you can still dump an unwanted Character onto an opponent and hold out for a better one later in the round.)*
4. The **winner of the trick leads the next trick** (unless a losing *Spoiler* overrides this—if multiple *Spoiler*s lost, the last one played leads).

---

## 4. End of Round
After all 5 tricks of Round $R$ are finished:
1. **Determine the Round Winner:** Count your **Trick Cards** (`+1` for *Showboat*, `-1` for *Martyr*, etc.). Most tricks won wins the round.
   * **Tiebreaker:** Highest numbered **Trick Card** won (`5 > 4 > 3 > 2 > 1`). Zero memory required!
2. *(Rounds 1–5)* Discard any leftover un-drafted Character Card from the Draft Pool. Return your played Character Cards + your newly drafted Character to your hand for next round.
3. The **Round Winner** leads Trick 1 of the next round.
4. **Round 6 (The Point Finale):** In Round 6, the `1–5` cards are shuffled into a random row of **Point Stakes**. Keep the Point Card for every trick you win—**highest total points in Round 6 wins the game!** *(Tiebreaker: highest single Point Card won.)*

---

## 5. Complete 36-Card Character Roster

### Red
| Card | Base | Step | Power |
| :--- | :---: | :---: | :--- |
| **Sprinter** | 11 | 3 | Only wins if this card was led. |
| **Bouncer** | 5 | 1 | Remove the highest other card played from this trick *(if tied, remove the first played)*. |
| **Saboteur** | 6 | 1 | Cancel the powers of all cards played *before* this card. |
| **Giant-Slayer** | 2 | 2 | If any card with Base Value `11+` (or `∞`) is in this trick, this card's value becomes `15`. |
| **Blitz** | 7 | 2 | `+3` value if played 1st or 2nd in the trick. |
| **Rival** | 6 | 2 | `+4` value if another Red card is in this trick. |
| **Hothead** | 13 | 3 | Cannot win if a Blue card is in this trick. |
| **Showboat** | 8 | Post | Counts as `2` tricks won in R1–R5; in Round 6, **doubles** the points of the trick won. |
| **Martyr** | 1 | Post | If this card loses and winner has `2+` Trick/Point cards, winner discards their lowest one. |

### Blue
| Card | Base | Step | Power |
| :--- | :---: | :---: | :--- |
| **Mirror** | 7 | 1 | Swap Base Values with the card led. |
| **Nullifier** | 8 | 1 | Cancel the powers of all cards played *after* this card. |
| **Frostbite** | 8 | 2 | All other cards get `-2` value *(minimum `0`)*. |
| **Tactician** | 6 | 2 | `+1` value for each card *remaining* in your hand after playing this. |
| **Tide-Turner** | 3 | 2 | `+5` value on **Trick 1** of the round. |
| **Lone Wolf** | 12 | 3 | Only wins if no other card in this trick shares its color. |
| **Anchor** | 11 | 3 | Only wins if played last in this trick. |
| **Pacifist** | 13 | 3 | Cannot win if any card with Base Value `3` or less is in this trick. |
| **Flipper** | 7 | 4 | Lowest eligible value wins this trick instead of highest. |

### Yellow
| Card | Base | Step | Power |
| :--- | :---: | :---: | :--- |
| **Kingmaker** | 6 | 1 | The card played immediately before this gets `+4` value. |
| **Infinity** | ∞ | 2/3 | Value is Infinity. Cannot win if any card with Base Value `0`, `1`, or `2` is in this trick. |
| **High-Roller** | 6 | 2 | `+5` value on **Trick 5** (the final trick) of the round. |
| **Gambler** | 0 | 2 | If played last in this trick, its value becomes `14`. |
| **Underdog** | 2 | 3 | Only wins if this is the strictly lowest Base Value card in this trick. |
| **Tiebreaker** | 9 | 4 | Wins any tie it is part of, even if played later. |
| **Spoiler** | 2 | Post | If this card loses, its owner still leads the next trick. |
| **Midas** | 9 | Post/2 | Effective value becomes `13` if any Number Card (`1–12`) is in this trick. |
| **Pickpocket** | 6 | Post | If this card loses on **Trick 5**, steal `1` trick won (or `1` Point in R6) from the winner. |

### Green
| Card | Base | Step | Power |
| :--- | :---: | :---: | :--- |
| **Copycat** | 0 | 1 | Copies the Base Value and Power of the card played immediately before it, with `+1` Base Value *(unless `∞`)*. |
| **Scapegoat** | 1 | 1 | Cannot be removed or canceled by other card powers. |
| **Leech** | 4 | 2 | Add the Base Value of the lowest other card played to this card *(treat `∞` as `10`)*. |
| **Crowd-Surfer** | 5 | 2 | `+3` value for each other card in this trick that shares a color with this. |
| **Tax Collector** | 5 | 2 | `+3` value for each card with Base Value `3` or less in this trick. |
| **Late Bloomer** | 4 | 2 | `+1` value for each round completed so far *(`+0` in R1, up to `+5` in R6)*. |
| **Vampire** | 8 | 2 | `+3` value if a card was removed from this trick. |
| **Chameleon** | 5 | 2/3 | Counts as all 4 colors *(Red, Blue, Yellow, Green)*. |
| **Middleman** | 10 | 3 | Only wins if neither led nor played last. |
