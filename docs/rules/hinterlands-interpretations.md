# Hinterlands interpretation register

How the Hot Spots browser combines *Hot Spots: Hinterlands* contracts with *Hot Spots: Draconis Reach* rules.

## Sources and precedence

1. *Hot Spots: Hinterlands*, Second Printing, with official errata v2.41 (25 August 2025), for contracts, complications, hires, and opposing force tables.
2. *Hot Spots: Draconis Reach*, First Printing, with its current master errata, for the standard tracks and shared campaign rules. It supersedes the Hinterlands track pages, so errata for those pages (pp. 23–28) are not applied.
3. A contract's own rule applies over the general track.
4. *Hot Spot: Windsor*, *Shrapnel* #22 pp. 174–179, is treated as a Hinterlands contract.
5. The *Hot Spots Hinterlands Update* (2026) adapts Hinterlands to Draconis Reach. It is later than errata v2.41 and is used where the two differ, such as the cost of Abrax's Assets.
6. Taking One for the Team uses the opposing force lists from the contract's own book: Hinterlands pp. 137–149 for Hinterlands contracts and Draconis Reach pp. 186–201 for Draconis Reach contracts (project decision, 22 December 2026).

HH is Hinterlands, HU is the Hinterlands Update, and DR is Draconis Reach.

Contracts are in `dist/hot-spots/hinterlands.mjs` and opposing forces in `dist/hot-spots/hinterlands-opfor.mjs`.

## Provisional interpretations

These have no official ruling. Those marked "shown" appear in amber in the browser.

| Subject | Pages | Interpretation used |
| --- | --- | --- |
| Pursuit roles (shown) | HH p. 26, DR p. 172 | Hinterlands has the Attacker flee. Draconis Reach has the Attacker chase. The printed roles are kept for Benfled, where the text says the Horses give chase (HH p. 85), and for Evciler, Mogyorod, Toland, and Wotan, where it is inferred from the story. They are kept for Chahar on a track table row alone (HH p. 90), which is the weakest case. They are swapped for Apostica Track 4 (accepted by the project owner, 22 December 2026) and Summit Track 2, which print only the roles; who flees is taken from HH p. 26. |
| Failed first Pursuit on Benfled (shown) | HH pp. 85–86 | Not covered. Tamar has already met its victory condition, so the contract is won and Month 3 has no track. |
| Pilot card differences (shown) | HU pp. 11–12, HH pp. 100, 112 | Roberto and Dhakiya have Piloting 4 on their cards but 5 and 3 in the contracts. The later cards are used. Roberto's card also highlights the row for 3, but its SP and handicap totals match 4. |
| Edge on cards with none marked | HU pp. 11–12 | Abrax, Roberto, Master Blaster, and Eir have the starting Edge of 1. |
| Opposing force modifiers (shown) | HH p. 137, DR p. 186 | The books combine Militia and Veteran with Raiders and Garrison differently. The Hinterlands modifiers go with the Hinterlands lists. This matters for Mogyorod. |
| Assault Track End | DR p. 168 | The page ends the track when a side has no 'Mechs in play. The browser says no units, following the correction the project owner reported in the errata thread (reply #27, 1 October 2026). It is not in the master errata. |
| Neither side successful (shown) | HH pp. 80–83 | Apostica Tracks 4 and 5 assign roles by winner and loser. If there is none, the players choose the Attacker. |
| Alyina Defend length (shown) | HH p. 76, DR Defend | The contract says 8 turns. This replaces Turn 6 at Scale 1. |
| Harvesting Intelligence (shown) | HH p. 94 | The text gives it to both sides but words it for the Defender. Either side may score it. |
| Rustle the Horse (shown) | HH p. 100, errata v2.41 | It replaces Grab the Stuff. The Draconis Reach Orders objective stays. |
| Krievci depot (shown) | HH p. 103 | The Attacker places four buildings, then the Defender picks two as objectives. |
| Landing Zone benefit (shown) | HH p. 108 | It needs Hold the Field, which the Draconis Reach Breakthrough lacks. The older condition is used. |
| Mogyorod Pursuit map (shown) | HH p. 115 | Four mapsheets end to end at every Scale. |
| Mogyorod complications (shown) | HH p. 115 | No Command Rights modifier is printed, so the roll is unmodified. |
| Flashpoint end and salvage (shown) | HH pp. 91–92 | Not printed. Players agree before the game. |
| Graceland train and Yeguas horses (shown) | HH p. 129 | The train replaces the two objective buildings. The horse speed limit is converted to 4 hexes for BattleTech. |
| Windsor mapsheets (shown) | Shrapnel #22 p. 177 | Two sheets are listed without a number per Scale. Use both at Scales 2–3 and choose one at Scale 1. The single Lunar Base sheet is used alone at every Scale. |
| Windsor Edge below 0 (shown) | Shrapnel #22 pp. 177–178 | Bad Batch gives −2 Edge when the usual rating is 1. The minimum is 0. |
| Windsor in Alpha Strike (shown) | Shrapnel #22 pp. 174–179 | The article gives BattleTech values only. Look up PV and Skill, and match terrain to the listed sheets. |
| Roll Twice (shown) | DR p. 30 | The same Command Rights modifier applies to both secondary rolls, with no more than two effects. |
| Turn-limit complications | Benfled, Toland | The reduction applies to the Draconis Reach turn limit. |
| Battlefield size | DR track and terrain rules | One mapsheet at Scale 1 and two at Scales 2–3, unless the track or contract sets its own. |

## Not included

- The regular military 'Mech and vehicle lists in the Hinterlands Update (pp. 1–4). The browser gives the page references.
- Pilot cards for Edmund Loris and FrankenMech, which the Update does not include. Emilijia Saric's card is for the 'Mech version only.
- Automatic dice rolls, payments, repairs, or contract victory tracking.

The Clan Hell's Horses display color is a local choice, not taken from the faction palette.
