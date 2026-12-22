# Jihad Hot Spots: 3070 interpretation register

How the Hot Spots browser converts the scenarios in *Jihad Hot Spots: 3070* (its Chaos Unleashed campaign) to *Hot Spots: Draconis Reach* rules.

## Sources and precedence

1. *Jihad Hot Spots: 3070* (2008), for the scenarios: sides, terrain, force sizes, options, goals, and special rules.
2. *Hot Spots: Draconis Reach*, First Printing, for the standard tracks, contract rules, and p. 40, which says how to use older Chaos Campaign tracks.
3. *BattleTech Core Rulebook*, for weather, minefields, underwater combat, combat drops, and hidden units. Older rule names are matched to the closest current rule.
4. *Field Manual: Updates* pp. 206–229, for the period 'Mech and vehicle tables.
5. A scenario's own rule applies over the general track.

JHS is Jihad Hot Spots: 3070, DR is Draconis Reach, CR is the Core Rulebook, and FMU is Field Manual: Updates.

Scenarios are in `dist/hot-spots/chaos-unleashed.mjs` and 'Mech tables in `dist/hot-spots/chaos-unleashed-units.mjs`.

## Project decisions

- All thirteen ground scenarios are converted. The space scenario, Seed of Discontent, is left out because the Core Rulebook has no space combat rules (project owner, 22 December 2026). Links to it are dropped.
- The Choose screen shows one era at a time: Jihad for Jihad Hot Spots: 3070, and ilClan for Draconis Reach, Hinterlands, and Windsor (chosen by the project owner, 22 December 2026). Each scenario’s world, realm, and date are the ones printed in its Situation heading.

## Provisional interpretations

These have no official ruling. Those marked "shown" appear in amber in the browser.

| Subject | Pages | Interpretation used |
| --- | --- | --- |
| Victory Points (shown) | JHS scenarios, DR pp. 168–175 | The scenarios give goals and Warchest Points, not Victory Points. Each goal is an objective on the closest DR track, with project VP values in line with that track. |
| Leading Edge delay goal (shown) | JHS p. 35 | Keeping every Defender on the map for ten turns is replaced by Suppressing Fire, because a Defender player could spoil it by leaving. |
| Player units (shown in Contract Reference) | DR p. 15 | Players choose units from the Master Unit List for the Jihad era. |
| Contract terms (shown) | DR p. 144 | The scenarios print none. The DR generator is used with every 2D6 roll counted as 7. Graveyard Shift has 10% salvage because the scenario grants salvage. |
| Contract length (shown) | DR pp. 144, 147 | Single-track scenarios run 3 months, including Garrisons, which the generator would give 6. |
| Force percentages | DR p. 40 | Exactly 125% adds two assets, because one Scale more needs over 125%. 150% and 200% are one Scale higher. 75% removes two assets. 50% is one Scale lower, or half the assets at Scale 1. "Add two of the most expensive assets" is read as a second copy of each of the top two. |
| Above Scale 3 (shown) | DR p. 40 | There is no Scale 4 list. The Scale 3 result plus a second roll on the Scale 1 list is used. |
| Assets and the Alternate Force (shown) | DR pp. 40, 186 | Asset changes do nothing if the Alternate Force is used. |
| Elite forces | DR p. 186 | Not covered. The Veteran modifier is used and Gunnery improves by 1. |
| Force type modifiers | DR p. 186 | The DR modifiers are used for every list, including those from Hinterlands, because these contracts use DR rules. |
| Missing faction lists (shown) | DR pp. 187–201, Hinterlands pp. 137–149 | Word of Blake uses the Mercenary list, Clan Nova Cat the Jade Falcon list, and Canopus the Capellan list. The period table then replaces the 'Mechs. |
| Table columns (shown) | FMU | Where a scenario names no equipment rating, one is chosen to fit the text: A for named elite regiments, C for a Regular garrison, F for poor militia. |
| Options | JHS, DR p. 40 | They become command options picked by Command Rights. Options that only help the player are left out. |
| Rolling for an option (shown) | DR p. 40 | Under House Command the opposing player picks, and the book gives no method for solo play. With no opposing player, roll 1D6 and add the usual +2 for House Command, following the usual complication tables: 1–3 is no complication. Three options use 4, 5, 6+; two use 4–5 and 6+; a single option uses 4+. |
| Vehicles in borrowed lists (shown) | FMU pp. 206, 220, 223 | DR p. 40 replaces only 'Mechs. Where a faction borrows another list (Word of Blake, Nova Cat, Canopus), combat vehicles are replaced from the FMU tables too. FMU has no Canopian vehicle table, so Canopus uses the Capellan one. FMU has no tables for infantry or battle armor, so those stay as listed. |
| Named mercenary commands | JHS pp. 59–60, 79–80, 122–123 | Reed's Brew, the Third Dismal Disinherited, Burton's Brigade, and the Grim Determination get a source reference, not a profile. Mercenaries Supplemental II is cited without pages because they have not been checked. |
| Third Dismal Disinherited | JHS pp. 79–80 | "Twice per lance" is read as up to two 'Mechs in each lance, each using either Federated Suns or Lyran Alliance column C. |
| Allied forces (shown) | JHS | Allies in One for the Money, Graveyard Shift, Brew-Ha-Ha, and Celestial Calamity are left off the table. |
| Player force percentage | JHS | "Up to 25 percent of your force" and similar limits are replaced by the DR Scale limits. |
| Target buildings (shown) | JHS, DR p. 175 | Damage values for the Brew-Ha-Ha target, the Talitha HPG, and the underwater base are project values. |
| Underwater base (shown) | JHS pp. 56–57 | The scenario does not define capture. A 'Mech or battle armor unit must be in or next to it at the end with no Defender within 3 hexes. |
| Water mines | JHS p. 56, CR p. 156 | The scenario's sea mines are kept as an exception to the CR limit on water hexes. |
| Turrets (shown) | JHS p. 77 | Five for any force becomes 2, 4, or 5 by Scale. They replace the Flank emplacements. |
| Low gravity and vacuum (shown) | JHS p. 77, CR p. 121 | Gravity 0.5 is assumed. CR has no vacuum rules, so vacuum is left out. |
| Stirring the Anthill (shown) | JHS pp. 81–82, DR p. 174 | The old Chase layout is rebuilt on Retreat with the player as Attacker. Two goals are lowered because the opposition is one Scale larger. |
| Panic and Pain (shown) | JHS pp. 99–101, DR p. 172 | Rebuilt on Pursuit. Six vehicles per Scale replace twenty, they head for the Attacker's edge, and a destroyed vehicle counts as escaped in place of the points penalty. |
| Hurricane (shown) | JHS p. 120, CR p. 121 | Rain, Wind, and Low Visibility replace the old Blizzard rules. |
| Grim Death (shown) | JHS pp. 122–123, DR p. 147 | The open-ended scenario becomes Meeting Engagement, Pushback, and Assault in Months 2, 4, and 6. Two of three wins. |

## Corrected misprints

Plain misprints in FMU model codes are corrected, such as CDR for CRD (Crusader), LGV for LGB (Longbow), zero for the letter O in OmniMech codes, HCR for HCT (Hatchetman), and Harrasser for Harasser. Weights are left out.

## Not included

- Seed of Discontent.
- Aerospace and roleplaying versions of each scenario.
- Gifts of Warchest Points or equipment.
- Story text. The browser gives a one-line summary and the page references.
