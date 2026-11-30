# Draconis Reach interpretation register

## 1. Purpose, scope, and authority

This register records accepted project decisions, unresolved questions, source dependencies, and superseded interpretations. It does not override published rules or turn an accepted project interpretation into official errata. It is documentation, not an application rules engine.

Historical drafting baseline (FI-003-E2): accepted FI-003-E1 inventory and reconciliation; repository `main`, `4b041a7bfc71a6b74662849e09d48a476ded5724`. At that checkpoint FI-003-A through D were closed, and E3 verification and closure were separate from drafting.

Historical documentation reconciliation: FI-004-J, 30 November 2026; starting `main`, `15fdeda977c14adb353ab0aef1fc2d58ca764cf8`. FI-003-E verification was accepted and the register was promoted in `1e81012631d9cd22f40022a7b8d82ae704112f6d`; FI-003 is closed. FI-004-H findings and accepted FI-004-I/I-C corrections are recorded below. FI-004-J did not close FI-004, execute FI-004-K, or make new gameplay decisions.

Current reconciliation: **FI-004-K2, 30 November 2026**, starting `main`, `df1facb5430a740d50ba32fd15c47c67c552faef`. Both newly supplied errata documents were independently read in full and compared with the bounded application subjects below. All eleven source dependencies have explicit current dispositions. FI-004 closure is recommended only for this targeted scope, pending Chat acceptance and separately authorized documentation commit/push; deferred interpretations and broader publication-certification limits remain open. No new gameplay decision or application change is made.

### Adopted source authority

The following is the adopted **project authority policy**, not a verbatim publisher-issued hierarchy:

1. Applicable Draconis Reach errata.
2. Explicit Draconis Reach contract and track rules.
3. General Draconis Reach campaign rules.
4. BattleTech Core Rulebook as the current general BattleTech baseline.
5. Alpha Strike: Commander's Edition as the independent Alpha Strike baseline, not a lower-priority substitute for BattleTech mechanics.
6. Applicable older and advanced supporting rules where not superseded.
7. Accepted and provisional project interpretations, retaining their individual authority limitations.

Evaluate an authoritative clarification at the level of the rule it clarifies. Do not automatically replace explicit scenario mechanics with newer general rules or use BattleTech rules to fill Alpha Strike gaps without authority.

**Official — verified clarification:** Xotl's [Active Rule Books reply #1](https://www.battletech.com/forums/index.php/topic,92049.0.html), posted 19 November 2026 at displayed 10:58:42, establishes Core Rulebook/errata precedence for covered subjects and continued applicability of older books otherwise. The original forum reply was independently inspected in FI-004-H and reconfirmed in FI-004-J on 30 November 2026; displayed time zone was not established. This verification concerns that clarification, not every line of the project policy.

**Official — printed:** Core Rulebook, First Printing (2026), printed p. 120/PDF p. 121, describes its battlefield rules as standard templates and permits explicit mission-specific environmental exceptions. The passage was inspected in FI-004-H and reread in FI-004-J. This supports preserving the explicit Draconis Reach exceptions; it does not resolve unnamed conversions or all older-rule compatibility questions. See [SRC-CORE-COMPATIBILITY-001](#src-core-compatibility-001).

### Reading a record

Each record's heading is its stable identifier. Scope/subject identifies its contract or track. Unless an entry names another publication, **Source** means *Hot Spots: Draconis Reach*, **First Printing**, with **printed** page numbers. Source requirements are paraphrases of the accepted evidence, not new transcriptions. Applicable errata is the established master revision of **27 November 2026, 16:33:26**, edited by MetalEd, where identified; otherwise no applicable correction was established in E1. This is not a claim that the live forum has had no later changes.

Each record establishes source requirement, ambiguity, accepted disposition, authority, implementation, verification, code/tests, decision history, outstanding clarification, and related work. Common field values are inherited only as follows:

- **Verification R**: relevant implementation/reference regression coverage was inspected and both suites passed at the baseline. Tests do not verify official rules authority.
- **Verification H**: prior accepted browser/source verification is recorded in the relevant batch history; it was not independently repeated in E1/E2.
- **Verification M**: manual/reference-only treatment; no automated rules adjudication is claimed.
- **Verification U**: specified authority, behavior, or dedicated coverage is not established. Unknown evidence remains unknown.
- Historical source passages and original clarification artifacts were **not independently reverified** in E1/E2. Where an original artifact was not recovered, this is stated explicitly.
- No erratum, acceptance date, author, direct URL, or verification result should be inferred from a record's existence. An implementation is not evidence of approval by itself.

Authority vocabulary: **Official — printed**, **Official — errata**, **Official — verified clarification**, **Accepted clarification — evidence pending**, **Accepted project interpretation**, **Provisional project interpretation**, **Unresolved**, and **Superseded**. Authority, implementation status, and verification status are independent fields. A record may separate printed requirements from a provisional application.

### Repository and evidence references

- [D: application data and evaluators](../../dist/hot-spots/data.mjs)
- [A: application rendering and controls](../../dist/hot-spots/app.mjs)
- [T: Hot Spots regression suite](../../tests/hot-spots.test.mjs)
- [P: centralized Rules Sources](../../dist/hot-spots/index.html)
- [Core mission-data suite](../../tests/mission-data.test.mjs)
- [Official master errata](https://www.battletech.com/forums/index.php/topic,90893.msg2134065.html#msg2134065)
- [Official discussion thread](https://www.battletech.com/forums/index.php/topic,90893.0.html)

Accepted handoffs and completion reports were supplied in Hotspot Questions. Their original attachment paths are machine-specific and are deliberately not used as permanent repository links. The E1 report is the accepted drafting baseline. Where individual historical artifacts are not reproduced here, the record identifies that limitation rather than inventing a public citation.

History keys (all are repository commits):

| Key | Commit | Accepted work |
| --- | --- | --- |
| F1A | `6cf138f` | Shared errata rules: withdrawal, Pursuit, Track Force, Changing Scale |
| F1C | `a5f1d7d` | Opposing-force corrections and Named Pilot Handicap |
| F1D | `711f6c1` | References and provenance |
| F2 | `9b12243` | Confirmed clarification reconciliation |
| A3 | `14ae3fe` | FI-003-A and narrowed source-dependent interpretations |
| B3 | `59d5547` | FI-003-B scenario victory and special rules |
| C3 | `e4160a5` | FI-003-C Lucerne/Tigress and FI-001-010 |
| D3 | `4b041a7` | FI-003-D Roll Twice presentation and keyboard focus |
| E3 | `1e81012` | Verified FI-003-E interpretation register promotion |
| I4 | `15fdeda` | FI-004-I/I-C: Alta minefield recipient and Alpha Strike initial fungal check |

## 2. Status and interpretation index

Record identifiers are canonical unless listed as aliases. Aliases do not create duplicate records. Partially resolved subjects are split by authority/disposition; shared consumers point to one record rather than duplicating it.

| Group | Navigation | Status |
| --- | --- | --- |
| Shared rules and tracks | [Section 3](#3-shared-rules-and-standard-tracks) | Mixed printed, accepted, provisional, and unresolved |
| Roll Twice parent and ten children | [Section 4](#4-roll-twice-parent-and-child-records) | D3 implemented; modifier interpretation remains provisional |
| All fifteen contracts | [Section 5](#5-contract-specific-interpretations) | Includes non-amber manual questions and resolved records |
| FI-001 / FI-002 | [Section 6](#6-fi-001-and-fi-002-reconciliation) | 9/10 and 4/5 findings closed respectively |
| Completed FI-004 corrections | [Accepted correction records](#completed-fi-004-corrections) | Two findings corrected, verified, committed and pushed under I4 |
| Superseded history | [Section 7](#7-superseded-decisions) | Retained; not active rules |
| Provenance discrepancies | [Section 8](#8-provenance-discrepancies) | Documented; application correction not authorized by this register |
| Supporting sources | [Section 9](#9-supporting-source-dependencies) | K2 targeted verification complete; residual dependencies explicitly dispositioned |

Priority open records: **FI-001-003**, **FI-002-004**, **XHOSA-AMB-002**. Closure of a presentation batch does not close the underlying provisional questions.

Primary authority counts apply to canonical records, not to every mixed-authority sentence or repeated consumer. The verified Xotl clarification is documented in section 1, not counted as an additional canonical record. The ten Roll Twice child records are counted as accepted project applications; their provisional modifier dependency is separately recorded. Superseded decisions are retained in section 7 rather than counted again as active records. FI-004-J preserves all 78 existing canonical IDs and 10 aliases, adds two completed-finding records and five source records, and updates the verified SRC-PIRACY-MUD-001 classification.

| Primary authority | Canonical records |
| --- | ---: |
| Official — printed | 19 |
| Official — errata | 4 |
| Official — verified clarification | 0 |
| Accepted clarification — evidence pending | 6 |
| Accepted project interpretation | 14 |
| Provisional project interpretation | 22 |
| Unresolved | 20 |
| Superseded | 0 |
| **Total** | **85** |

| Canonical identifier | Primary authority |
| --- | --- |
| [GEN-COMPLICATION-TIMING-001](#gen-complication-timing-001) | Official — printed |
| [GEN-COMPLICATION-EFFECT-SCOPE-001](#gen-complication-effect-scope-001) | Accepted project interpretation |
| [RECON-DENY-001](#recon-deny-001) | Accepted project interpretation |
| [OBJECTIVE-RAID-CAPACITY-001](#objective-raid-capacity-001) | Provisional project interpretation |
| [OBJECTIVE-RAID-COMPONENT-COUNT-001](#objective-raid-component-count-001) | Unresolved |
| [GEN-FORCE-ROUNDING-001](#gen-force-rounding-001) | Unresolved |
| [GEN-TRACK-FORCE-MINIMUM-001](#gen-track-force-minimum-001) | Official — errata |
| [GEN-ROLLTWICE-001](#gen-rolltwice-001) | Accepted project interpretation |
| [GEN-ROLLTWICE-MODIFIERS-001](#gen-rolltwice-modifiers-001) | Provisional project interpretation |
| [RT-ACHERNAR-001](#rt-achernar-001) | Accepted project interpretation |
| [RT-DAHAR-001](#rt-dahar-001) | Accepted project interpretation |
| [RT-LEBLANC-001](#rt-leblanc-001) | Accepted project interpretation |
| [RT-LUCERNE-001](#rt-lucerne-001) | Accepted project interpretation |
| [RT-MELCHER-001](#rt-melcher-001) | Accepted project interpretation |
| [RT-NEWIVAARSEN-STEPHENSONS-001](#rt-newivaarsen-stephensons-001) | Accepted project interpretation |
| [RT-NEWIVAARSEN-ISF-001](#rt-newivaarsen-isf-001) | Accepted project interpretation |
| [RT-PROTECTION-001](#rt-protection-001) | Accepted project interpretation |
| [RT-SUNPRAIRIE-001](#rt-sunprairie-001) | Accepted project interpretation |
| [RT-XHOSA-001](#rt-xhosa-001) | Accepted project interpretation |
| [ACHERNAR-AMB-001](#achernar-amb-001) | Official — printed |
| [ACHERNAR-AMB-002](#achernar-amb-002) | Official — printed |
| [ALTA-AMB-001](#alta-amb-001) | Official — printed |
| [ALTA-AMB-002](#alta-amb-002) | Provisional project interpretation |
| [ALTA-AMB-003](#alta-amb-003) | Official — printed |
| [ALTA-MUTUAL-WITHDRAWAL-001](#alta-mutual-withdrawal-001) | Accepted clarification — evidence pending |
| [ALTA-AMB-004](#alta-amb-004) | Official — printed |
| [DAHAR-AMB-001](#dahar-amb-001) | Unresolved |
| [DAHAR-AMB-002](#dahar-amb-002) | Provisional project interpretation |
| [DAHAR-HIRE-001](#dahar-hire-001) | Official — printed |
| [LEBLANC-AMB-001](#leblanc-amb-001) | Unresolved |
| [LEBLANC-AMB-003](#leblanc-amb-003) | Accepted clarification — evidence pending |
| [LUCERNE-PROGRESSION-AMB-001](#lucerne-progression-amb-001) | Provisional project interpretation |
| [LUCERNE-DURATION-001](#lucerne-duration-001) | Official — printed |
| [FI-001-010](#fi-001-010) | Official — errata |
| [LUCERNE-DEPLOYMENT-AMB-001](#lucerne-deployment-amb-001) | Unresolved |
| [LUCERNE-OBJECTIVE-AMB-001](#lucerne-objective-amb-001) | Unresolved |
| [LUCERNE-DUALSWARM-AMB-001](#lucerne-dualswarm-amb-001) | Provisional project interpretation |
| [LUCERNE-ENHANCEDSWARM-AMB-001](#lucerne-enhancedswarm-amb-001) | Unresolved |
| [MELCHER-SCALE-001](#melcher-scale-001) | Official — printed |
| [NEWIVAARSEN-BUILDINGS-001](#newivaarsen-buildings-001) | Official — printed |
| [PASCAGOULA-EXTRACTION-001](#pascagoula-extraction-001) | Provisional project interpretation |
| [PASCAGOULA-SUCCESS-001](#pascagoula-success-001) | Unresolved |
| [PASCAGOULA-VICTORY-PRECEDENCE-001](#pascagoula-victory-precedence-001) | Official — printed |
| [PROTECTION-AS-WATER-001](#protection-as-water-001) | Provisional project interpretation |
| [PROTECTION-NAVAL-001](#protection-naval-001) | Official — printed |
| [PROTECTION-MOBILE-HQ-001](#protection-mobile-hq-001) | Official — printed |
| [SUN-PRAIRIE-AMB-001](#sun-prairie-amb-001) | Provisional project interpretation |
| [SUNPRAIRIE-EFFECT-SCOPE-001](#sunprairie-effect-scope-001) | Accepted project interpretation |
| [TIGRESS-AMB-001](#tigress-amb-001) | Unresolved |
| [TIGRESS-AMB-002](#tigress-amb-002) | Official — printed |
| [TIGRESS-AMB-003](#tigress-amb-003) | Provisional project interpretation |
| [TIGRESS-AMB-004](#tigress-amb-004) | Provisional project interpretation |
| [TIGRESS-AMB-005](#tigress-amb-005) | Provisional project interpretation |
| [TIGRESS-AMB-006](#tigress-amb-006) | Provisional project interpretation |
| [TIGRESS-AMB-007](#tigress-amb-007) | Provisional project interpretation |
| [TIGRESS-AMB-008](#tigress-amb-008) | Provisional project interpretation |
| [XHOSA-EXIT-001](#xhosa-exit-001) | Official — errata |
| [FI-001-003](#fi-001-003) | Official — errata |
| [XHOSA-AMB-002](#xhosa-amb-002) | Unresolved |
| [PIRACY-AMB-001](#piracy-amb-001) | Provisional project interpretation |
| [PIRACY-AS-CARGO-001](#piracy-as-cargo-001) | Official — printed |
| [GAMEWORLDS-AMB-001](#gameworlds-amb-001) | Provisional project interpretation |
| [GAMEWORLDS-AMB-002](#gameworlds-amb-002) | Provisional project interpretation |
| [GAMEWORLDS-AMB-003](#gameworlds-amb-003) | Provisional project interpretation |
| [GAMEWORLDS-AMB-004](#gameworlds-amb-004) | Accepted clarification — evidence pending |
| [MALLORY-AMB-001](#mallory-amb-001) | Provisional project interpretation |
| [MALLORY-AMB-002](#mallory-amb-002) | Accepted clarification — evidence pending |
| [MALLORY-AMB-003](#mallory-amb-003) | Provisional project interpretation |
| [MALLORY-AMB-004](#mallory-amb-004) | Provisional project interpretation |
| [MALLORY-AMB-005](#mallory-amb-005) | Unresolved |
| [MALLORY-TRACK-FORCE-001](#mallory-track-force-001) | Accepted clarification — evidence pending |
| [FI-004-H-ALTA-MINEFIELDS-001](#fi-004-h-alta-minefields-001) | Official — printed |
| [FI-004-H-GAMEWORLDS-FUNGAL-001](#fi-004-h-gameworlds-fungal-001) | Official — printed |
| [PROVENANCE-POST40-001](#provenance-post40-001) | Unresolved |
| [SRC-ASCE-702-001](#src-asce-702-001) | Unresolved |
| [SRC-PIRACY-MINEFIELDS-001](#src-piracy-minefields-001) | Unresolved |
| [SRC-PIRACY-MUD-001](#src-piracy-mud-001) | Official — printed |
| [SRC-CARGO-001](#src-cargo-001) | Unresolved |
| [SRC-GAMEWORLDS-ENVIRONMENT-001](#src-gameworlds-environment-001) | Unresolved |
| [SRC-CLARIFICATION-ARTIFACTS-001](#src-clarification-artifacts-001) | Accepted clarification — evidence pending |
| [SRC-CORE-ERRATA-001](#src-core-errata-001) | Unresolved |
| [SRC-BMM-8-001](#src-bmm-8-001) | Unresolved |
| [SRC-MERCENARIES-BFS-001](#src-mercenaries-bfs-001) | Unresolved |
| [SRC-CORE-COMPATIBILITY-001](#src-core-compatibility-001) | Unresolved |
| [SRC-ALIEN-WORLDS-001](#src-alien-worlds-001) | Official — printed |

Alias inventory:

| Historical identifier / finding | Canonical record |
| --- | --- |
| RECON-002 | [RECON-DENY-001](#recon-deny-001) |
| DAHAR-AMB-003 | [RT-DAHAR-001](#rt-dahar-001) |
| LEBLANC-AMB-002 | [RT-LEBLANC-001](#rt-leblanc-001) |
| LUCERNE-ROLLTWICE-AMB-001 | [RT-LUCERNE-001](#rt-lucerne-001) |
| XHOSA-AMB-001 | [XHOSA-EXIT-001](#xhosa-exit-001) |
| FI-002-001 | [GAMEWORLDS-AMB-004](#gameworlds-amb-004) |
| FI-002-002 | [LEBLANC-AMB-003](#leblanc-amb-003) |
| FI-002-003 | [MALLORY-AMB-002](#mallory-amb-002) |
| FI-002-004 | [DAHAR-AMB-001](#dahar-amb-001) |
| FI-002-005 | [ALTA-MUTUAL-WITHDRAWAL-001](#alta-mutual-withdrawal-001) |

ALTA-AMB-003, LUCERNE-PROGRESSION-AMB-001 and MALLORY-AMB-005 retain their original canonical identifiers for the remaining subject while linking distinct resolved/clarification records. They are split relationships, not conflicting aliases.


## 3. Shared rules and standard tracks

### GEN-COMPLICATION-TIMING-001

- **Scope/subject; source:** General Command Complications; p. 30. Separate player rolls use the general tactical procedure and applicable scenario exceptions.
- **Ambiguity/disposition:** Do not mark established timing provisional merely because secondary-roll treatment is provisional. Resolve independently for each applicable track.
- **Authority:** Official — printed.
- **Implementation / verification:** Reference and selection instructions implemented; R/H. No automatic dice rolling.
- **Code/tests:** D table `note` fields; A `renderCommandComplicationsSetup`; T Setup placement and contract complication assertions.
- **History / related:** F2, B3, D3; Le Blanc timing record below.
- **Outstanding clarification:** None for established general timing; secondary modifiers are separate.

### GEN-COMPLICATION-EFFECT-SCOPE-001

- **Scope/subject; source:** Shared versus independent complications; contract tables pp. 76–77, 84, 89, 92–93, 97–102, 111, 115, 123.
- **Requirement/ambiguity:** Independently awarded entitlements must not be erased by shared environmental deduplication. Not every repeated name is a universal shared effect.
- **Accepted disposition:** Preserve each effect's recipients and scope; group only the established shared battlefield conditions; preserve additive swarms, support, and placement awards.
- **Authority:** Accepted project interpretation; individual printed effect requirements retain their own authority.
- **Implementation / verification:** Implemented; R/H, including D3 interaction checks.
- **Code/tests:** D `groupComplicationEffectEntries`; A `complicationEffectRows`, `renderActiveComplications`, `activeComplicationExtras`; T grouping assertions and Protection/Sun Prairie/Xhosa/Lucerne tests.
- **History / related:** Original accepted contract batches; B3/D3. Roll Twice affects selection origin, not effect ownership.
- **Outstanding clarification:** Table-specific provisional details remain in their records; no universal deduplication rule is created.

### RECON-DENY-001

- **Aliases; scope/source:** RECON-002; standard Recon and inheriting variants, p. 174.
- **Requirement/ambiguity:** Printed Deny bracket and unmet objectives require a project scoring interpretation.
- **Accepted disposition:** Four Attacker objectives completed 0/1/2/3/4 give Defender Deny 300/200/100/50/0 VP. Defender Orders is independent. Projected until Turn 8; preserve withdrawal penalty.
- **Authority:** Accepted project interpretation, not a recovered official clarification.
- **Implementation / verification:** Shared automatic scoring implemented; R/H. Protection inherits it unless an explicit override applies.
- **Code/tests:** D `RECON_DENY_ATTACKER_OBJECTIVE_IDS`, `RECON_DENY_VP_SCHEDULE`, `calculateReconDenyVp`; A Recon scoring; T Deny schedule/variant assertions.
- **History / related:** Explicit scoring approvals and RECON-002 promotion in Hotspot Questions; individual initial approval date not recovered here.
- **Outstanding clarification:** Official interpretation of the bracket not independently established. Do not reopen the accepted implementation without authority.

### OBJECTIVE-RAID-CAPACITY-001

- **Scope/source:** Standard Objective Raid and inheriting variants; p. 171.
- **Requirement/ambiguity:** Weight-class/AS Size capacity and dedicated cargo formulas are supplied; their relationship is not conclusively established.
- **Accepted disposition:** Use the greater capacity, not the sum. Preserve both printed formulas separately. Le Blanc's Wreck the Place replacement does not inherit the component-capacity question.
- **Authority:** Provisional project interpretation.
- **Implementation / verification:** Reference/manual capacity adjudication implemented; R/H; underlying supporting rules not independently reverified.
- **Code/tests:** D `OBJECTIVE_RAID_PROVISIONAL_RULES`, `TRACKS` Objective Raid; T assertions mentioning greater-of-two capacity, Pascagoula inheritance, and Le Blanc exclusion.
- **History / related:** A3; SRC-CARGO-001 and FI-004.
- **Outstanding clarification:** Relationship between the two capacities; AS:CE v7.02 reconciliation remains pending.

### OBJECTIVE-RAID-COMPONENT-COUNT-001

- **Scope/source:** Objective Raid; p. 171 source note.
- **Requirement/ambiguity:** Retained source note says no component stock quantity per objective building is stated.
- **Accepted disposition:** Count components actually carried off; do not invent a stock quantity.
- **Authority:** Unresolved for building stock; manual tracking is the existing project treatment, not an official quantity ruling.
- **Implementation / verification:** Repeatable counter/reference present; M/U for a resolved quantity. Dedicated quantity-resolution coverage not established.
- **Code/tests:** D `TRACKS` Objective Raid `special` source note; T repeatable Objective Raid scoring coverage.
- **History / related:** E1 reconciliation; exact original decision history not recovered; FI-004 cargo dependency.
- **Outstanding clarification:** Whether the source supplies a quantity through another applicable rule.

### GEN-FORCE-ROUNDING-001

- **Scope/source:** Track Force p. 29, Le Blanc p. 89; applicable p. 29 Track Force errata.
- **Requirement/ambiguity:** Two-thirds minimums and scenario hire thresholds must remain distinct; integer ceilings are not an explicitly printed rounding rule in the recovered evidence.
- **Accepted disposition:** Preserve mathematical thresholds and scenario-specific eligibility; do not invent rounding or silently substitute general eligibility.
- **Authority:** Unresolved for unspecified rounding/threshold interaction. The resolved minimum is recorded separately below.
- **Implementation / verification:** Reference only, no roster validation; R/M. No new rounding implementation.
- **Code/tests:** D `GENERAL_RULES`, `LE_BLANC_TEMPORARY_HIRE_REFERENCE`; T Track Force, Le Blanc, and scenario-exception assertions.
- **History / related:** F1A, A3; LEBLANC-AMB-001, DAHAR-HIRE-001, FI-004.
- **Outstanding clarification:** Any applicable authoritative rounding instruction; no ruling made here.

### GEN-TRACK-FORCE-MINIMUM-001

- **Scope/source:** General Track Force; p. 29 official errata.
- **Requirement/ambiguity:** Both players use the lower participating Contract Scale; each must field at least two-thirds of that Track limit, including Temporary Hires and excluding BSP. Failure requires the escape clause.
- **Disposition / authority:** Preserve corrected reference and explicit scenario exceptions. Official — errata.
- **Implementation / verification:** Shared reference implemented; R/H; roster validation/termination not automated.
- **Code/tests:** D `GENERAL_RULES`; T shared Track Force and scenario-exception assertions.
- **History / related:** F1A; FI-001-006; unresolved rounding remains GEN-FORCE-ROUNDING-001.
- **Outstanding clarification:** None for the corrected minimum itself.

## 4. Roll Twice parent and child records

### GEN-ROLLTWICE-001

- **Scope/source:** All ten tables below; general procedure p. 30 and each table's printed pages.
- **Requirement/ambiguity:** A secondary Roll Twice result is itself a duplicate of the original Roll Twice effect. Tables differ on ignoring versus rerolling duplicates.
- **Accepted disposition:** Apply the individual duplicate rule; do not recursively expand Roll Twice. Select resolved final effects manually. Roll Twice is reference-only, never an applied tactical complication.
- **Authority:** Accepted project interpretation. Printed duplicate instructions remain Official — printed; the accepted derivative handling is not separately published errata.
- **Implementation / verification:** D3 presentation implemented; R/H, ten procedures, conditional tracks, exclusions, effects, native keyboard focus, and contrast accepted.
- **Code/tests:** D `ROLL_TWICE_PRESENTATION`; A `renderRollTwiceGuidance`, `renderInteractiveComplications`; T ten-entry trigger/rendering assertions and existing evaluator regressions.
- **History / related:** Accepted D2 authority review, D2-R1, D3. Original D1 Achernar/Melcher secondary-wording gaps were resolved by the accepted D2 decision.
- **Outstanding clarification:** Modified secondary/replacement rolls remain provisional under the following record.

### GEN-ROLLTWICE-MODIFIERS-001

- **Scope/source:** Same consumers; p. 30 supports Command Rights modifiers but does not explicitly address secondary/replacement rolls.
- **Ambiguity/disposition:** Apply the same applicable modifier to initial, secondary, and any replacement rolls. Preserve No Complication exceptions and table-specific effects.
- **Authority:** Provisional project interpretation.
- **Implementation / verification:** Guidance and retained evaluators implemented; R/H. Tests do not turn this into official authority.
- **Code/tests:** D `ROLL_TWICE_PRESENTATION`, `resolveDaharComplications`, `resolveLeBlancComplications`, `resolveLucerneComplications`; A guidance renderer; T modifier/evaluator tests.
- **History / related:** Original contract approvals retained through D2/D3.
- **Outstanding clarification:** Explicit authoritative secondary/replacement modifier procedure.

The following child records inherit the two parent records' code, verification, history and modifier limitation. Each child's scope is the named contract/table; publication/printing follows section 1. **Implementation: guidance implemented; verification: R/H under D3 for every child.** No new clarification is needed to preserve the accepted presentation. Official clarification of modifiers remains open. Dedicated evaluators exist only where named; manual selection elsewhere is not an automated roll evaluator.

### RT-ACHERNAR-001

- **Source / trigger / modifiers:** pp. 76–77; 7+; Tybalt +0, Home Guard +1.
- **Requirement/ambiguity:** Printed duplicate instruction is to ignore duplicates; secondary Roll Twice application follows the parent decision.
- **Disposition / authority:** Ignore secondary Roll Twice and duplicate effects; no replacements. Accepted project interpretation for secondary treatment; Official — printed duplicate instruction; provisional modifiers.
- **Code/tests:** D `ROLL_TWICE_PRESENTATION.achernar`, Achernar complication table; T Achernar row assertions and shared guidance tests.
- **Aliases/related:** Achernar duplicate-handling subject; no older ambiguity ID recovered.

### RT-DAHAR-001

- **Alias / source / trigger / modifiers:** DAHAR-AMB-003; p. 84; exactly 8; Independent +0, Liaison +1, House +2, Integrated +2.
- **Requirement/ambiguity:** Ignore duplicates, including secondary Roll Twice under the parent decision.
- **Disposition / authority:** Two secondary results; ignore duplicates and secondary 8; no replacements/recursion. Accepted project interpretation for duplicate application; provisional modifiers.
- **Code/tests:** D `DAHAR_COMMAND_COMPLICATIONS`, `resolveDaharComplications`; T Dahar secondary and duplicate evaluator tests.

### RT-LEBLANC-001

- **Alias / source / trigger / modifiers:** LEBLANC-AMB-002; pp. 30, 89; 8+; +0/+1/+2/+3.
- **Requirement/ambiguity:** Ignore duplicates; keep track timing separate from secondary procedure.
- **Disposition / authority:** Ignore secondary Roll Twice; duplicate actual effects apply once; no replacements/recursion. Accepted project interpretation for duplicate application; provisional modifiers.
- **Code/tests:** D `LE_BLANC_COMMAND_COMPLICATIONS`, `resolveLeBlancComplications`; T Le Blanc duplicate/secondary tests.
- **Related:** LEBLANC-AMB-003 resolves separate-track applicability.

### RT-LUCERNE-001

- **Alias / source / trigger / modifiers:** LUCERNE-ROLLTWICE-AMB-001; pp. 30, 92–93; 8+; +0/+1/+2/+3.
- **Requirement/ambiguity:** Reroll duplicate actual effects; retain No Complication exceptions; 5 and 6 identify one swarm effect.
- **Disposition / authority:** Reroll secondary Roll Twice and actual-effect duplicates until a different effect or No Complication is obtained. No recursive expansion. Accepted duplicate application; provisional secondary/replacement modifiers.
- **Code/tests:** D `LUCERNE_COMMAND_COMPLICATIONS`, `resolveLucerneComplications`; T replacement, 5/6 identity, pending replacement, and duplicate No Complication tests.
- **Related:** Bio-Gen Raid excluded; dual-swarm quantities are separate.

### RT-MELCHER-001

- **Source / trigger / modifiers:** pp. 97–98; 7+; Earwigs +0, Border Collies +1.
- **Requirement/ambiguity:** Preserve duplicate No Complication; reroll other duplicate effects.
- **Disposition / authority:** Reroll secondary Roll Twice and actual-effect duplicates; retain duplicate No Complication; no recursion. Accepted secondary application; provisional modifiers.
- **Code/tests:** D `MELCHER_COMMAND_COMPLICATIONS`, `ROLL_TWICE_PRESENTATION.melcher`; T Melcher table/shared guidance assertions. No dedicated roll evaluator claimed.

### RT-NEWIVAARSEN-STEPHENSONS-001

- **Source / trigger / modifiers:** pp. 99–102; 8+; Liaison +1.
- **Requirement/ambiguity:** Stephensons reroll procedure differs from the ISF procedure.
- **Disposition / authority:** Reroll secondary Roll Twice and actual-effect duplicates; retain duplicate No Complication; no recursion. Accepted secondary application; provisional modifiers.
- **Code/tests:** D `NEW_IVAARSEN_COMMAND_COMPLICATIONS`, faction-specific presentation key; T New Ivaarsen and shared guidance assertions.

### RT-NEWIVAARSEN-ISF-001

- **Source / trigger / modifiers:** pp. 99–102; 8+; House +2.
- **Requirement/ambiguity:** Ignore duplicates rather than importing the Stephensons reroll procedure.
- **Disposition / authority:** Ignore secondary Roll Twice and duplicate effects; no replacements/recursion. Accepted secondary application; provisional modifiers.
- **Code/tests:** D `NEW_IVAARSEN_COMMAND_COMPLICATIONS`, ISF presentation key; T separate ignore/reroll guidance assertions.

### RT-PROTECTION-001

- **Source / trigger / modifiers:** pp. 30, 111; 8+; Platinum Sands +2, Kanagawa Group +1.
- **Requirement/ambiguity:** Reroll actual-effect duplicates; retain duplicate No Complication.
- **Disposition / authority:** Reroll secondary Roll Twice and actual-effect duplicates; no recursion. Accepted secondary application; provisional modifiers.
- **Code/tests:** D `PROTECTION_COMMAND_COMPLICATIONS`; T Protection/shared guidance tests.
- **Related:** PROTECTION-NAVAL-001 preserves same-player Atlantis interaction; do not change effect grouping.

### RT-SUNPRAIRIE-001

- **Source / trigger / modifiers:** pp. 30, 115; 8+; Garrison +1, Raid +0.
- **Requirement/ambiguity:** Ignore duplicate effects; do not reroll them.
- **Disposition / authority:** Ignore secondary Roll Twice and duplicates; no replacements/recursion. Accepted secondary application; provisional modifiers.
- **Code/tests:** D `SUN_PRAIRIE_COMMAND_COMPLICATIONS`; T Sun Prairie/shared guidance assertions.

### RT-XHOSA-001

- **Source / trigger / modifiers:** pp. 30, 123; 8+; Cold Relief +2, Reforged Honor +3.
- **Requirement/ambiguity:** Reroll actual-effect duplicates; retain duplicate No Complication.
- **Disposition / authority:** Reroll secondary Roll Twice and actual-effect duplicates; no recursion. Accepted secondary application; provisional modifiers.
- **Code/tests:** D `XHOSA_COMMAND_COMPLICATIONS`; T Xhosa/shared guidance assertions.
- **Related:** FI-001-003 remains open; D3 did not remediate logistics victory.

## 5. Contract-specific interpretations

### ACHERNAR-AMB-001

- **Scope/source:** Achernar contract victory; pp. 76–77.
- **Requirement/ambiguity:** Contracts have independent victory conditions, including qualifying support destruction; simultaneous success was formerly provisional.
- **Disposition / authority:** Both may succeed. Defector vehicles do not count merely because they are additional units. Official — printed, as resolved under B3.
- **Implementation / verification:** Implemented; R/H; obsolete amber removed.
- **Code/tests:** D `achernarVictoryRules`, `calculateAchernarVictory`; T Achernar independent victory/support assertions.
- **History / related:** Original Achernar approval; B3 supersedes provisional authority. FI-003-B.
- **Outstanding clarification:** None for this resolved question.

### ACHERNAR-AMB-002

- **Scope/source:** Achernar alternative victory; pp. 76–77.
- **Requirement/ambiguity:** Strike-and-Retreat alternative cannot silently substitute another Track 3 branch.
- **Disposition / authority:** Strike must actually have been played. Official — printed.
- **Implementation / verification:** Implemented; R/H.
- **Code/tests:** D `calculateAchernarVictory`, Achernar contract reference; T actual-Strike branch assertions.
- **History / related:** B3 replaces earlier provisional classification.
- **Outstanding clarification:** None for this resolved question.

### ALTA-AMB-001

- **Scope/source:** Alta Vista Raven cargo/contract victory; pp. 80–81.
- **Requirement/ambiguity:** Cargo departure was previously interpreted alongside contract victory.
- **Disposition / authority:** Cargo/departure alone does not grant Raven contract victory; win Extraction, implemented with Retreat mechanics. Official — printed.
- **Implementation / verification:** Implemented; R/H; former provisional classification superseded.
- **Code/tests:** D `ALTA_VISTA_CONFIRMED_RULES`, `evaluateAltaVistaCampaign`; T cargo/Extraction assertions.
- **History / related:** Accepted Alta handoff; B3.
- **Outstanding clarification:** None for this resolved question.

### ALTA-AMB-002

- **Scope/source:** Alta Vista independent contract victories; pp. 80–81.
- **Requirement/ambiguity:** Whether both contracts can succeed simultaneously is not resolved by recovered authority.
- **Disposition / authority:** Evaluate independently subject to explicit no-victor cases; simultaneous possibility remains open. Provisional project interpretation.
- **Implementation / verification:** Implemented in retained evaluator/reference; R/H. Do not infer campaign-management scope from a retained evaluator.
- **Code/tests:** D `ALTA_VISTA_PROVISIONAL_RULES`, `evaluateAltaVistaCampaign`; T Alta outcome tests.
- **History / related:** Explicit ALTA-AMB-002 approval; B3 preserves it.
- **Outstanding clarification:** Simultaneous contract-victory interaction.

### ALTA-AMB-003

- **Scope/source:** Alta Vista Withdrawal Order; pp. 80–81, general pp. 26, 29.
- **Requirement/ambiguity:** Successful withdrawal, tactical victory, combat pay, and Extraction eligibility must not be conflated.
- **Disposition / authority:** Preserve source-resolved completion/combat pay and Raven tactical victory; Withdrawal Order cannot trigger Extraction. A prohibited Extraction is not a declined one. Official — printed.
- **Implementation / verification:** Implemented; R/H.
- **Code/tests:** D `ALTA_VISTA_CONFIRMED_RULES`, `evaluateAltaVistaCampaign`; T four Withdrawal Order outcomes.
- **History / related:** Original mixed provisional record split under B3. Continuation clarification is the following separate record.
- **Outstanding clarification:** None for the source-resolved portion.

### ALTA-MUTUAL-WITHDRAWAL-001

- **Aliases; scope/source:** FI-002-005; continuation portion of historical ALTA-AMB-003; pp. 80–81 and accepted forum clarification.
- **Requirement/ambiguity:** Whether mutual withdrawal ends the contract or permits another Meeting Engagement.
- **Disposition / authority:** Continue normally to the next applicable Meeting Engagement if one remains. Accepted clarification — evidence pending.
- **Implementation / verification:** Accepted behavior preserved; R/H. Original author, calendar date, direct URL, and original artifact not recovered; not independently reverified.
- **Code/tests:** D `ALTA_VISTA_MUTUAL_WITHDRAWAL_CLARIFICATION`, `evaluateAltaVistaCampaign`; P attribution limitation; T mutual/final mutual withdrawal tests.
- **History / related:** Accepted clarification reconciled by F2; preserved by B3. SRC-CLARIFICATION-ARTIFACTS-001.
- **Outstanding clarification:** Recover original provenance, without reversing accepted behavior.

### ALTA-AMB-004

- **Scope/source:** Alta Vista Escobar success denominator; pp. 80–81.
- **Requirement/ambiguity:** Only actually played Meeting Engagements contribute to the denominator.
- **Disposition / authority:** Required completions are 1/1, 1/2, 2/3; Extraction excluded. Official — printed.
- **Implementation / verification:** Implemented; R/H.
- **Code/tests:** D `ALTA_VISTA_CONFIRMED_RULES`, evaluator; T played-trial denominator tests.
- **History / related:** B3 supersedes former provisional classification.
- **Outstanding clarification:** None for this resolved question.

### DAHAR-AMB-001

- **Alias; scope/source:** FI-002-004; Dahar IV identifiers, pp. 82–84; individual forum report in post 36, not established master errata.
- **Requirement/ambiguity:** Sidebars print 105112A/B; Mission Brief prints 105070A–B.
- **Disposition / authority:** Browser provisionally retains sidebar identifiers. Authority of the correction: Unresolved, reported discrepancy. Existing provisional display does not confirm a printing error.
- **Implementation / verification:** Reference implemented; R/M; authoritative correction unverified.
- **Code/tests:** D `DAHAR_PROVISIONAL_RULES`, Dahar contract reference; A `renderDaharMissionState`; T Dahar identifiers; P/post-36 provenance.
- **History / related:** Accepted Dahar scope correction; F2 left FI-002-004 open.
- **Outstanding clarification:** Authoritative confirmation of identifiers. No remediation authorized here.

### DAHAR-AMB-002

- **Scope/source:** Dahar IV victory/streaks; pp. 84–85.
- **Requirement/ambiguity:** Equal final totals, duplicate/unplayed results, and played tactical draws need consistent treatment.
- **Disposition / authority:** Equal totals after Month 3 are a draw; duplicates preserve streaks; played tactical draws interrupt both players' streaks. Provisional project interpretation.
- **Implementation / verification:** Reference only; R/M. No campaign-history or streak administration is implemented.
- **Code/tests:** D `DAHAR_PROVISIONAL_RULES`, Dahar progression; T Dahar reference/tactical-scope assertions.
- **History / related:** Explicit DAHAR-AMB-002 preservation in accepted Tactical Scope Correction; FI-003.
- **Outstanding clarification:** Official draw/streak treatment.

### DAHAR-HIRE-001

- **Scope/source:** Dahar IV Temporary Hire eligibility; pp. 29, 84–85; Track Force errata applies separately.
- **Requirement/ambiguity:** Scenario-specific eligibility must not be silently replaced by the general threshold.
- **Disposition / authority:** Retain Dahar's contract-specific threshold alongside applicable general force limits. Official — printed.
- **Implementation / verification:** Reference implemented; R/M; hiring administration outside scope.
- **Code/tests:** D Dahar track `setupDetails`; T assertion beginning “Dahar retains its contract-specific Temporary Hire threshold”.
- **History / related:** A3; GEN-FORCE-ROUNDING-001.
- **Outstanding clarification:** None established for the preserved explicit override.

### LEBLANC-AMB-001

- **Scope/source:** Le Blanc subsequent-track hiring; pp. 29, 89; corrected Track Force minimum.
- **Requirement/ambiguity:** Does subsequent-track hiring permission override general eligibility? Initial availability and force minimums are separate established requirements.
- **Disposition / authority:** Do not automate eligibility or invent an override. Unresolved; narrow provisional reference treatment retained.
- **Implementation / verification:** Reference implemented; R/M; rules question unresolved.
- **Code/tests:** D `LE_BLANC_PROVISIONAL_RULES`, `LE_BLANC_TEMPORARY_HIRE_REFERENCE`; T narrowed eligibility and source assertions.
- **History / related:** Original accepted ambiguity; A3 narrows it. FI-004; GEN-FORCE-ROUNDING-001.
- **Outstanding clarification:** Subsequent-track override and applicable threshold/rounding interaction.

### LEBLANC-AMB-003

- **Alias; scope/source:** FI-002-002; Le Blanc complication timing; pp. 30, 89; accepted NCKestrel Discord clarification dated 25 November 2026.
- **Requirement/ambiguity:** Both Month 3 tracks are applicable, with separate resolution; earlier scope was uncertain.
- **Disposition / authority:** Preserve both-track application. Accepted clarification — evidence pending. General printed timing is independently recorded in GEN-COMPLICATION-TIMING-001.
- **Implementation / verification:** Implemented; R/H. Original Discord image not recovered/independently inspected here; exact direct message URL not recovered.
- **Code/tests:** D `LE_BLANC_COMMAND_COMPLICATIONS.provenance`, Le Blanc reference; T both-track/table tests; P clarification note.
- **History / related:** F2; RT-LEBLANC-001 handles secondary rolls separately.
- **Outstanding clarification:** Original evidence/provenance recovery; do not demote the accepted implementation.

### LUCERNE-PROGRESSION-AMB-001

- **Scope/source:** Lucerne minimum intensity; pp. 90–93 and p. 92 monthly-selection erratum.
- **Requirement/ambiguity:** Corrected monthly outcomes can produce fewer than the stated minimum of two tracks.
- **Disposition / authority:** Do not add rerolls or extend the contract. Provisional project interpretation for current tabletop treatment; minimum-intensity discrepancy unresolved.
- **Implementation / verification:** Narrow amber reference implemented; R/H; no monthly administration.
- **Code/tests:** D `LUCERNE_PROVISIONAL_RULES`, Lucerne progression; T minimum-intensity/no-extension assertions.
- **History / related:** Original progression record split by C3; resolved duration below; FI-001-010.
- **Outstanding clarification:** Intended guarantee, if any, of minimum intensity.

### LUCERNE-DURATION-001

- **Scope/source:** Resolved portion of LUCERNE-PROGRESSION-AMB-001; pp. 90–93.
- **Requirement/ambiguity:** Earlier broad provisional treatment combined term, six-track conclusion, Base Pay and intensity.
- **Disposition / authority:** Six-month term; active operations conclude after six played tracks; Bio-Gen Raid is sixth if reached; Base Pay continues for remaining contractual months; equal successful-track totals give no victor. Official — printed.
- **Implementation / verification:** Ordinary reference implemented; R/H; no campaign enforcement.
- **Code/tests:** D Lucerne contract progression/victory; A `renderLucerneMissionState`; T duration, sixth-track, Base Pay and tie assertions.
- **History / related:** C3 replaces broad provisional duration classification.
- **Outstanding clarification:** None for this resolved portion; minimum intensity remains separate.

### FI-001-010

- **Scope/source:** Lucerne monthly track selection; p. 92; official master monthly-selection erratum.
- **Requirement/ambiguity:** Quantity roll precedes separate track-selection rolls; older wording did not clearly preserve that distinction.
- **Disposition / authority:** 1–4 gives one selection roll; 5–6 gives two; each track type once; duplicates yield no track and are not rerolled; 0–2 played tracks per month. Official — errata.
- **Implementation / verification:** Corrected reference and six-row table implemented; R/H; closed.
- **Code/tests:** D `LUCERNE_TRACK_TABLE`, progression; A Lucerne reference; T quantity/selection and superseded-wording assertions.
- **History / related:** C3; LUCERNE-PROGRESSION-AMB-001 retains minimum-intensity question.
- **Outstanding clarification:** None for the incorporated erratum.

### LUCERNE-DEPLOYMENT-AMB-001

- **Scope/source:** Bio-Gen Raid deployment; pp. 91–92.
- **Requirement/ambiguity:** Odd-force rounding and asset inclusion/exclusion are not resolved in the recovered accepted record.
- **Disposition / authority:** Preserve printed wording; no invented deployment calculation. Unresolved, with accepted preserve-print disposition.
- **Implementation / verification:** Manual reference; M/U for mechanical resolution; dedicated ambiguity regression not established.
- **Code/tests:** D `bioGenRaidTrack.setup`; T Bio-Gen Raid setup tests, not proof of a rounding rule.
- **History / related:** Explicit original Lucerne approved-implementation handoff; retained through C3.
- **Outstanding clarification:** Rounding and asset treatment.

### LUCERNE-OBJECTIVE-AMB-001

- **Scope/source:** Bio-Gen Raid Rough Up the Place; p. 92.
- **Requirement/ambiguity:** Destroy/cripple 50 percent of the opponent's force does not receive an invented standard-Strike BV/PV/asset definition.
- **Disposition / authority:** Preserve wording and manual 100-VP completion. Unresolved, with accepted preserve-print disposition; the original user decision declined imposing the standard-Strike inference.
- **Implementation / verification:** Manual objective implemented; R/M; no automated threshold adjudication.
- **Code/tests:** D `bioGenRaidTrack.objectives`; T Bio-Gen Raid objective/scoring tests.
- **History / related:** Original Lucerne handoff; C3 does not resolve measurement.
- **Outstanding clarification:** Measurement basis and asset eligibility.

### LUCERNE-DUALSWARM-AMB-001

- **Scope/source:** Ordinary reptile swarm complication; pp. 92–93.
- **Requirement/ambiguity:** Separate players receiving the swarm effect may create additive quantities.
- **Disposition / authority:** Each affected player generates 1D3 per mapsheet; both produce 2D3; all swarms neutral and centers unique. Provisional project interpretation.
- **Implementation / verification:** Quantity/reference presentation implemented; R/H; no placement simulator.
- **Code/tests:** D `LUCERNE_PROVISIONAL_RULES`, complication table; A `activeComplicationExtras`; T additive-swarm grouping and quantity assertions.
- **History / related:** Explicit Lucerne approval; C3/D3 preserve it.
- **Outstanding clarification:** Official additive-quantity interpretation.

### LUCERNE-ENHANCEDSWARM-AMB-001

- **Scope/source:** Bio-Gen Raid enhanced swarms; p. 92.
- **Requirement/ambiguity:** Spawn location/timing details, nearest-unit ties, AS movement conversion and additional targeting are not resolved.
- **Disposition / authority:** Preserve printed trigger/details; invent none of the missing procedures. Unresolved, with accepted preserve-print disposition.
- **Implementation / verification:** Manual reference; M/U for resolved mechanics. Dedicated ambiguity-resolution coverage not established.
- **Code/tests:** D `bioGenRaidTrack.special`, including AS enhanced-swarm note; T Bio-Gen Raid reference tests.
- **History / related:** Explicit original Lucerne handoff; FI-004 if underlying source assistance is needed.
- **Outstanding clarification:** Missing procedures listed above.

### MELCHER-SCALE-001

- **Scope/source:** Melcher simultaneous tracks; pp. 94–98.
- **Requirement/ambiguity:** Contract Scale 2 differs from the explicit tactical Scale of each simultaneous track.
- **Disposition / authority:** Two tactical Scale 1 tracks; do not label this explicit scenario override provisional. Official — printed.
- **Implementation / verification:** Fixed tactical Scale and reference implemented; R/H.
- **Code/tests:** D Melcher `fixedScale` and contract summary; T simultaneous Scale 1/Contract Scale 2 assertions.
- **History / related:** Accepted Melcher batch; F1A/A3 force-rule preservation. RT-MELCHER-001 is separate.
- **Outstanding clarification:** None for the explicit override.

### NEWIVAARSEN-BUILDINGS-001

- **Scope/source:** New Ivaarsen cumulative building damage and Track 3 support; pp. 99–102.
- **Requirement/ambiguity:** Include applicable complication adjustments; exclude designated Strike objective buildings; character-absence effects are table-specific.
- **Disposition / authority:** Preserve printed current-track inputs and support calculation; do not create campaign administration. Official — printed.
- **Implementation / verification:** Inputs/reference/support implemented; R/H; no new ambiguity established.
- **Code/tests:** D `NEW_IVAARSEN_COMMAND_COMPLICATIONS`, track variants; A `renderNewIvaarsenSetupInputs`, `activeComplicationExtras`; T New Ivaarsen building/support/character tests.
- **History / related:** Accepted New Ivaarsen batch; E1 cross-check. Two Roll Twice faction records remain distinct.
- **Outstanding clarification:** None newly established.

### PASCAGOULA-EXTRACTION-001

- **Scope/source:** Modified Objective Raid convoy extraction; pp. 104–106.
- **Requirement/ambiguity:** Meaning of surviving Ryus and all-destroyed outcomes needs a project interpretation.
- **Disposition / authority:** All surviving Ryus must exit and at least one must exit; destroyed Ryus do not prevent extraction, but destroying all four does not satisfy it. Enemy elimination/withdrawal is a separate alternative. Provisional project interpretation.
- **Implementation / verification:** Reference/manual adjudication implemented; R/H.
- **Code/tests:** D `PASCAGOULA_PROVISIONAL_RULES`, Track 1 variant; T surviving/all-destroyed convoy and branch-scoring assertions.
- **History / related:** Accepted Pascagoula interpretation preserved by B3; Objective Raid capacity inherited separately.
- **Outstanding clarification:** Official extraction interpretation.

### PASCAGOULA-SUCCESS-001

- **Scope/source:** Special tactical victory versus successful completion/pay/contract victory; pp. 26, 29, 104–106.
- **Requirement/ambiguity:** Relationship between these distinct outcomes remains unresolved.
- **Disposition / authority:** Adjudicate the campaign interactions at the table; do not infer them from the special tactical winner. Unresolved.
- **Implementation / verification:** Unresolved reference implemented; R/M; no automatic answer.
- **Code/tests:** D `PASCAGOULA_PROVISIONAL_RULES`, `PASCAGOULA_SPECIAL_VICTORY_RULE`; T preserved unresolved-relationship assertions.
- **History / related:** B3 narrows the remaining question.
- **Outstanding clarification:** Completion, combat pay, and overall victory consequences.

### PASCAGOULA-VICTORY-PRECEDENCE-001

- **Scope/source:** Track 1 tactical winner and Track 2 branch; pp. 104–106.
- **Requirement/ambiguity:** Scenario victory must not be replaced by ordinary Objective Raid VP comparison.
- **Disposition / authority:** Special conditions determine tactical winner; record manually for the branch. Official — printed.
- **Implementation / verification:** Implemented; R/H; obsolete broad amber removed.
- **Code/tests:** D `PASCAGOULA_SPECIAL_VICTORY_RULE`; A special tactical-victory reference; T branch/prerequisite assertions.
- **History / related:** B3; PASCAGOULA-SUCCESS-001 remains open.
- **Outstanding clarification:** None for tactical precedence itself.

### PROTECTION-AS-WATER-001

- **Scope/source:** Protection AS terrain; pp. 109–111, 154–155.
- **Requirement/ambiguity:** No accepted direct AS dimensions/quantities are established for BT flooding/water tokens.
- **Disposition / authority:** Use general AS terrain placement; do not invent the BT conversion. Provisional project interpretation.
- **Implementation / verification:** Conditional reference implemented; R/H.
- **Code/tests:** D `PROTECTION_PROVISIONAL_RULES`, battlefield rules; T AS water/no-invented-dimensions assertions.
- **History / related:** Original Protection approval; B3 preserves it; FI-004 if applicable.
- **Outstanding clarification:** Authoritative AS conversion, if any.

### PROTECTION-NAVAL-001

- **Scope/source:** Atlantis partisan boats; p. 111.
- **Requirement/ambiguity:** Partisans and Monsoon must be resolved by the same player for the Atlantis conversion.
- **Disposition / authority:** Another player's Monsoon does not convert the award; standard-map naval conversion is separate. Official — printed.
- **Implementation / verification:** Implemented; R/H, including same/other-player interaction checks.
- **Code/tests:** D `PROTECTION_CONFIRMED_PATROL_BOAT_RULE`, `protectionPartisanSupport`; A `activeComplicationExtras`; T Protection support assertions.
- **History / related:** B3 resolves earlier provisional classification; D3 preserves it.
- **Outstanding clarification:** None for this interaction.

### PROTECTION-MOBILE-HQ-001

- **Scope/source:** Track 4 Mobile HQ override; p. 110; standard Pursuit p. 172.
- **Requirement/ambiguity:** All applicable objectives/winner override must coexist with opponent-earned VP.
- **Disposition / authority:** Platinum Sands holding captured HQ at final turn earns all applicable objectives, represented by 450 effective VP, and wins even at equal 450; Kanagawa retains earned VP. Official — printed for the override; 450 is its verified implementation representation.
- **Implementation / verification:** Implemented; R/H, including accepted source/value reconciliation and reset verification.
- **Code/tests:** D `PROTECTION_CONFIRMED_MOBILE_HQ_RULE`, `evaluateProtectionPursuit`; T capture, tie-override, and opponent-VP assertions.
- **History / related:** B3 and supplemental verification; no general Pursuit scoring change.
- **Outstanding clarification:** None established for the accepted representation.

### SUN-PRAIRIE-AMB-001

- **Scope/source:** Sun Prairie consecutive success and final outcomes; pp. 113–115.
- **Requirement/ambiguity:** Played-track streaks versus calendar months and unplayed outcomes.
- **Disposition / authority:** Consecutive successful played tracks may occur in the same/different months; duplicate/No Track rolls preserve streaks; unsuccessful played tracks interrupt that force's streak. Provisional project interpretation.
- **Implementation / verification:** Contract reference only; R/M; no winning-streak/campaign-history counter.
- **Code/tests:** D Sun Prairie `contractReference.provisional`; T same/different-month and interruption assertion.
- **History / related:** Explicit SUN-PRAIRIE-AMB-001 approved-correction handoff recovered in E1; compare but do not merge Dahar draw rules.
- **Outstanding clarification:** Intended calendar/streak interaction.

### SUNPRAIRIE-EFFECT-SCOPE-001

- **Scope/source:** Fire/smoke and opposing placement awards; p. 115.
- **Requirement/ambiguity:** Independent terrain placement must coexist with one shared environmental condition.
- **Disposition / authority:** Display shared fire/smoke once; retain each player's opponent-directed rubble/fire entitlement. Accepted project interpretation with printed effect requirements.
- **Implementation / verification:** Implemented; R/H; no Scale multiplication of the stated rubble entitlement.
- **Code/tests:** D `SUN_PRAIRIE_COMMAND_COMPLICATIONS`; A `activeComplicationExtras`; T shared fire, independent placement, and collapsed count tests.
- **History / related:** Accepted Sun Prairie batch; D3; GEN-COMPLICATION-EFFECT-SCOPE-001.
- **Outstanding clarification:** None newly established for the preserved behavior.

### TIGRESS-AMB-001

- **Scope/source:** Liaison identity; pp. 117, 119.
- **Requirement/ambiguity:** Narrative names Philomena Kang; Track 2 tactical text names Sutera Galindo and supplies details.
- **Disposition / authority:** Use printed Galindo tactical support without deciding whether the names identify the same person. Unresolved reported identity discrepancy.
- **Implementation / verification:** Reference/support implemented; R/H; no new identity ruling.
- **Code/tests:** D `TIGRESS_PROVISIONAL_RULES`, `TIGRESS_SUTERA_SUPPORT`; T named discrepancy assertion.
- **History / related:** C3 supersedes earlier affirmative identity interpretation.
- **Outstanding clarification:** Correct identity and relation between the two names.

### TIGRESS-AMB-002

- **Scope/source:** Training VP carryover; p. 118.
- **Requirement/ambiguity:** Earlier approved treatment was classified provisional.
- **Disposition / authority:** Only Legion Trainers retain training-phase VP; remove obsolete amber. Official — printed.
- **Implementation / verification:** Implemented; R/H.
- **Code/tests:** D Tigress phase rules; A phase scoring; T resolved VP carryover/amber-removal assertions.
- **History / related:** Original approval retained; C3 changes authority classification, not the accepted carryover behavior.
- **Outstanding clarification:** None for carryover itself.

### TIGRESS-AMB-003

- **Scope/source:** Numerical clock at Roughriders arrival; pp. 118, 174.
- **Requirement/ambiguity:** Arrival activates Recon objectives/VP distribution but does not expressly establish a new numerical Turn 1.
- **Disposition / authority:** Start a Recon-relative clock at arrival. Provisional project interpretation.
- **Implementation / verification:** Manual phase control/reference/scoring implemented; R/H.
- **Code/tests:** D `TIGRESS_PROVISIONAL_RULES`, phase variants; A `renderCurrentTrackInputs`; T Recon-relative clock assertions.
- **History / related:** Original continuous overall-clock ruling is superseded by later accepted Tigress treatment; C3 retains the narrowed provisional clock. Exact intervening approval timestamp not recovered.
- **Outstanding clarification:** Official numerical turn convention after arrival.

### TIGRESS-AMB-004

- **Scope/source:** Arrival edge and existing deployment; p. 118.
- **Requirement/ambiguity:** Entry edge interpretation must not reset the battlefield.
- **Disposition / authority:** Actual Roughriders use trainees' original home edge; existing units/home edges remain; no redeployment. Provisional project interpretation.
- **Implementation / verification:** Reference implemented; R/H.
- **Code/tests:** D Tigress phase `setupDetails`; T original home-edge/no-redeployment assertions.
- **History / related:** Explicit original TIGRESS-AMB-004 approval recovered; C3 preserves it.
- **Outstanding clarification:** Authoritative entry-edge confirmation.

### TIGRESS-AMB-005

- **Scope/source:** Command Rights and Fatigue overflow; pp. 30, 118.
- **Requirement/ambiguity:** Whether modifiers apply to this 1D6 table and how results above 6 behave remain unresolved.
- **Disposition / authority:** Preserve existing modified 5+ Fatigue treatment while identifying both questions. Provisional project interpretation.
- **Implementation / verification:** Table/reference implemented; R/H; no Roll Twice row is invented.
- **Code/tests:** D `TIGRESS_COMMAND_COMPLICATIONS`; T modifier/overflow notice and no-Roll-Twice assertions.
- **History / related:** Accepted supplemental Tigress treatment; C3 consolidates the notice.
- **Outstanding clarification:** Modifier applicability and overflow handling.

### TIGRESS-AMB-006

- **Scope/source:** Premature training termination; p. 118 and Meeting Engagement pp. 170–171.
- **Requirement/ambiguity:** No-units termination can occur before arrival; numerical limit cannot expire before arrival on overall Turn 2/3/4.
- **Disposition / authority:** Provisionally keep combined Track 1 active until arrival in the premature no-units case. Provisional project interpretation.
- **Implementation / verification:** Reference/phase treatment implemented; R/H.
- **Code/tests:** D training phase `special`; A phase explanation; T narrowed no-units/numerical-limit assertions.
- **History / related:** C3 narrows earlier broad “all ending conditions” wording.
- **Outstanding clarification:** No-units-before-arrival interaction only.

### TIGRESS-AMB-007

- **Scope/source:** Recon objective timing; pp. 118, 174.
- **Requirement/ambiguity:** Objective deadlines depend on the provisional clock convention.
- **Disposition / authority:** Defender Orders uses first two Recon turns; Observe and Report uses more than four; Deny resolves at Recon Turn 8. Provisional project interpretation.
- **Implementation / verification:** Implemented reference/scoring controls; R/H; no automatic turn tracker.
- **Code/tests:** D `TIGRESS_PROVISIONAL_RULES`, Recon overrides; T objective-clock assertions.
- **History / related:** Accepted supplemental treatment; C3; dependent on TIGRESS-AMB-003.
- **Outstanding clarification:** Consequences of the authoritative post-arrival clock decision.

### TIGRESS-AMB-008

- **Scope/source:** Successful-track objective qualification; pp. 29, 118.
- **Requirement/ambiguity:** Whether training objectives satisfy the combined track's completion prerequisite.
- **Disposition / authority:** Trainers may qualify through a training objective; Roughriders through Recon objectives. Higher total VP still required; 350–350 is neither-successful. Provisional project interpretation.
- **Implementation / verification:** Scoring/reference implemented; R/H.
- **Code/tests:** D Tigress provisional rules; A phase score/completion functions; T training-objective qualification assertions.
- **History / related:** Accepted supplemental scoring safeguards; C3 preserves distinction from printed VP carryover.
- **Outstanding clarification:** Objective-completion prerequisite across phases.

### XHOSA-EXIT-001

- **Alias; scope/source:** XHOSA-AMB-001; truck delivery edge; p. 122; official master exit-edge correction.
- **Requirement/ambiguity:** Former project interpretation used the Defender/DC home edge.
- **Disposition / authority:** Defender-home-edge direction is now official errata; the former provisional authority is Superseded. Canonical current authority: Official — errata.
- **Implementation / verification:** Same direction present, but application still calls it provisional; reconciliation outstanding. R confirms current text, not corrected provenance.
- **Code/tests:** D `XHOSA_PROVISIONAL_RULES`, `XHOSA_LOGISTICS_SUPPORT`; T provisional-edge assertion currently preserves stale classification.
- **History / related:** Official master incorporated by established checkpoint; FI-001-003 / FI-001-B deferred implementation.
- **Outstanding clarification:** None for corrected edge; authority-label correction still pending.

### FI-001-003

- **Scope/source:** Xhosa VII Track 2 automatic victory; p. 122; official master correction.
- **Requirement/ambiguity:** Former 50-percent automatic-winner rule is deleted; DC automatically wins only if no trucks escape, regardless of VP.
- **Disposition / authority:** Correction accepted but implementation deferred. Official — errata.
- **Implementation / verification:** Outstanding. Current evaluator still assigns FS at two or more delivered trucks, otherwise DC. Passing old regressions do not close this defect.
- **Code/tests:** D `evaluateXhosaTruckOutcome`, Track 2 `special`; T truck-count/winner/branch tests preserve obsolete behavior.
- **History / related:** FI-001-B remains open; XHOSA-EXIT-001 and XHOSA-AMB-002.
- **Outstanding clarification:** Draw-to-Month-3 branch below; no remediation in FI-003-E.

### XHOSA-AMB-002

- **Scope/source:** Month 3 after drawn Month 2; pp. 122–123 with p. 122 errata.
- **Requirement/ambiguity:** At least one escaping truck can permit a draw; briefing supplies only FS-victory Assault and DC-victory Strike branches.
- **Disposition / authority:** No final fallback or answer recovered; do not invent a branch. Unresolved.
- **Implementation / verification:** No corrected draw branch implemented; U. Old automatic-winner evaluator cannot verify the corrected case.
- **Code/tests:** D `evaluateXhosaTruckOutcome`, Xhosa Track 3 `outcomes`; T existing truck branch tests are not draw resolution evidence.
- **History / related:** Accepted FI-003 audit records a submitted Discord question; answer not recovered. FI-001-B.
- **Outstanding clarification:** Which track/roles apply after a Track 2 draw.

### PIRACY-AMB-001

- **Scope/source:** Acts of Piracy Hazelhurst cargo movement; pp. 124–127, system result 6.
- **Requirement/ambiguity:** BT conversion of the printed AS movement restriction is not established directly.
- **Disposition / authority:** BT carrying allowance is half applicable movement allowance or four hexes, whichever is lower; exceeding restriction destroys cargo. Provisional project interpretation.
- **Implementation / verification:** Conditional reference/manual adjudication implemented; R/H. No destruction simulator.
- **Code/tests:** D Acts of Piracy `battlefieldProvisional`; T result-6-only interpretation and excluded-calculation assertions.
- **History / related:** Explicit PIRACY-AMB-001 supplemental approval recovered. SRC-CARGO-001 / FI-004.
- **Outstanding clarification:** Rounding, movement modes, terrain cost versus distance, modifier order, and applicable cargo interaction remain undecided.

### PIRACY-AS-CARGO-001

- **Scope/source:** Hazelhurst AS restriction; pp. 124–127.
- **Requirement/ambiguity:** Printed AS limit must not be labeled as the provisional BT conversion.
- **Disposition / authority:** Half MV or eight inches, whichever is lower; exceeding it destroys cargo. Official — printed.
- **Implementation / verification:** Reference implemented; R/H; no automated cargo destruction.
- **Code/tests:** D Acts of Piracy system-6 instructions; T Hazelhurst AS/cargo branch assertions.
- **History / related:** Accepted supplemental piracy handoff distinguishes the systems; PIRACY-AMB-001.
- **Outstanding clarification:** Underlying cargo interactions, if needed, belong to FI-004.

### GAMEWORLDS-AMB-001

- **Scope/source:** Team larger-weight-class bonus; pp. 128–131.
- **Requirement/ambiguity:** No authoritative computed team weight class was established.
- **Disposition / authority:** Manually adjudicate whether Victory! or Nice showing gets the doubled award. Provisional project interpretation.
- **Implementation / verification:** Manual VP selection/reference implemented; R/H; solo printed rule remains separate.
- **Code/tests:** D `GAME_WORLDS_PROVISIONAL_RULES`, duel objectives; T team/solo scoring assertions.
- **History / related:** Explicit Game Worlds approved-implementation handoff recovered; FI-003-A preserves it.
- **Outstanding clarification:** Team weight-class comparison method.

### GAMEWORLDS-AMB-002

- **Scope/source:** Team victory/loss threshold; pp. 128–131.
- **Requirement/ambiguity:** Simultaneous threshold crossings need treatment.
- **Disposition / authority:** When only one team exceeds 50-percent losses or surrenders, opponent qualifies; simultaneous loss threshold does not automatically qualify either team. Victory! stays manually awarded. Provisional project interpretation.
- **Implementation / verification:** Manual award/reference implemented; R/H.
- **Code/tests:** D `GAME_WORLDS_PROVISIONAL_RULES`, `gameWorldTeamLossThresholdMet`, `evaluateGameWorldDuelVictory`; T team threshold/manual-victory tests.
- **History / related:** Explicit original Game Worlds approval.
- **Outstanding clarification:** Official simultaneous-loss/victory procedure.

### GAMEWORLDS-AMB-003

- **Scope/source:** Team repeatable objectives; pp. 128–131.
- **Requirement/ambiguity:** Multiple units must not silently multiply a per-turn team award.
- **Disposition / authority:** Beat Them and Humiliating Shot each once per side per turn; independent of each other. Provisional project interpretation.
- **Implementation / verification:** Counters/reference implemented; R/H; not a claim that the known internal counter-layout issue is fixed.
- **Code/tests:** D `GAME_WORLDS_PROVISIONAL_RULES`, team mode details; T team objective/counter tests.
- **History / related:** Explicit original Game Worlds approval; FI-005-001 layout remains deferred.
- **Outstanding clarification:** Official team per-turn award interpretation.

### GAMEWORLDS-AMB-004

- **Alias; scope/source:** FI-002-001; Republic team generation, pp. 128–131, 182–201; accepted NCKestrel Discord clarification, reported in forum post 40.
- **Requirement/ambiguity:** Earlier RAT-based Republic team procedure was provisional.
- **Disposition / authority:** Reroll Republic team results; solo Republic remains valid; obsolete team RAT construction removed. Accepted clarification — evidence pending.
- **Implementation / verification:** Implemented; R/H; original screenshot not recovered/independently inspected in E1/E2.
- **Code/tests:** D `ERRATA_PROVENANCE.gameWorldsDiscordClarification`, Game Worlds opposition/reference; T obsolete AMB-004 removal and team/solo opposition tests; P.
- **History / related:** F2 resolves behavior; A3 records accepted date 27 November 2026, displayed 8:13 PM; time zone not established. Stale post-40 status is documented below.
- **Outstanding clarification:** Recover original artifact/direct Discord provenance; not published master errata.

### MALLORY-AMB-001

- **Scope/source:** AS campaign/Final Battle BSP; pp. 135–136, 141; general p. 36 conversion basis.
- **Requirement/ambiguity:** Printed BT allocation is 96 BSP; AS allocation requires a project conversion.
- **Disposition / authority:** AS campaign pool and Final Battle allocation are 15 BSP per command/side; preserve BT 96. Provisional project interpretation.
- **Implementation / verification:** Reference/setup implemented; R/H.
- **Code/tests:** D `MALLORY_PROVISIONAL_RULES`, Mallory force/Final Battle references; T 15/96 BSP assertions.
- **History / related:** Accepted Mallory corrective/supplemental batches; A3 preserves it.
- **Outstanding clarification:** Official AS support allocation.

### MALLORY-AMB-002

- **Alias; scope/source:** FI-002-003; Irrigation Control/LINGO, pp. 137–138; accepted MetalEd Discord clarification reported in forum post 41.
- **Requirement/ambiguity:** Whether Irrigation Control removes Landing Zone LINGO penalties.
- **Disposition / authority:** Preserve removal of LINGO penalties. Accepted clarification — evidence pending.
- **Implementation / verification:** Implemented; R/H; original screenshot not recovered/independently inspected here.
- **Code/tests:** D `ERRATA_PROVENANCE.malloryIrrigationDiscordClarification`, Mallory benefits; T LINGO/irrigation assertions; P.
- **History / related:** Already implemented when F2 reviewed it; A3 records accepted 27 November 2026, displayed 8:38 PM; time zone unknown.
- **Outstanding clarification:** Recover original artifact; not published master errata.

### MALLORY-AMB-003

- **Scope/source:** AS Final Battle force size; p. 141.
- **Requirement/ambiguity:** Printed Defender BV +25 percent does not establish an AS force by an invented BV/PV ratio.
- **Disposition / authority:** Attacker uses Defender PV +25 percent; no ordinary Scale 3 cap or invented rounding. Provisional project interpretation.
- **Implementation / verification:** Reference implemented; R/H; no automatic force construction.
- **Code/tests:** D `MALLORY_PROVISIONAL_RULES`, Final Battle `setupDetails`; T PV-plus-25-percent/no-cap assertions.
- **History / related:** Accepted Mallory supplemental interpretation.
- **Outstanding clarification:** Official AS Final Battle force size and any rounding instruction.

### MALLORY-AMB-004

- **Scope/source:** AS battlefield expansion; pp. 135–136, 141.
- **Requirement/ambiguity:** BT expansion does not directly establish expanded AS dimensions.
- **Disposition / authority:** Use 48×72 inches when multiple formations participate on both sides and for Final Battle. Ordinary single formations remain printed 36×48; one-sided multiples do not expand. Provisional project interpretation for expanded AS size.
- **Implementation / verification:** Conditional setup/reference implemented; R/H.
- **Code/tests:** D `MALLORY_PROVISIONAL_RULES`, battlefield rules; A `malloryBattlefieldMode`; T expanded/ordinary/Final Battle assertions.
- **History / related:** Accepted Mallory supplemental interpretation; A3 preserves the narrow scope.
- **Outstanding clarification:** Official expanded AS footprint; do not invent terrain-piece counts.

### MALLORY-AMB-005

- **Scope/source:** Initial whole-command eligibility; p. 29 and pp. 135–136.
- **Requirement/ambiguity:** Tactical formation exception does not resolve initial contract-strength eligibility.
- **Disposition / authority:** Leave initial eligibility unresolved; do not infer a blanket command-wide exemption or automate termination. Unresolved.
- **Implementation / verification:** Narrow reference implemented; R/M; no roster validation.
- **Code/tests:** D `MALLORY_PROVISIONAL_RULES` fourth entry; T initial-command/no-blanket-exemption assertions.
- **History / related:** A3 splits the historical mixed force-exception record; resolved tactical portion below.
- **Outstanding clarification:** Whether ordinary initial contract-strength eligibility must be satisfied before campaign entry.

### MALLORY-TRACK-FORCE-001

- **Scope/source:** Resolved tactical portion of MALLORY-AMB-005; pp. 135–136, 141 and accepted MetalEd clarification.
- **Requirement/ambiguity:** Ordinary per-track two-thirds minimum must not invalidate prescribed formation breakdowns/Final Battle.
- **Disposition / authority:** Use scenario-specific force construction; following it does not itself require breaking contract. Accepted clarification — evidence pending.
- **Implementation / verification:** Implemented as ordinary reference; R/H; original screenshot accepted in Chat but not recovered here.
- **Code/tests:** D `MALLORY_CONFIRMED_TRACK_FORCE_EXCEPTION`, Mallory contract/variants; T tactical exception and separate initial-eligibility assertions; P.
- **History / related:** A3; accepted 28 November 2026, displayed 12:23 AM; time zone unknown. MALLORY-AMB-005 remains open.
- **Outstanding clarification:** Recover original artifact/direct message; no reversal of accepted behavior.

## 6. FI-001 and FI-002 reconciliation

This is a finding crosswalk, not a second set of canonical interpretation records. Closed findings can have retained verification limitations or separately tracked documentation discrepancies.

| Finding | Subject / source | Disposition and implementation | Evidence / history |
| --- | --- | --- | --- |
| FI-001-001 | Voluntary withdrawal, p. 31 errata | Closed; objective exits distinguished from non-objective withdrawals; actual repair damage preserved | D `GENERAL_RULES`; T withdrawal assertions; F1A |
| FI-001-002 | Pursuit Track End, p. 172 errata | Closed; Defender-specific no-non-crippled-units condition and Turn 10 propagated to variants | D `TRACKS` Pursuit; T pursuit-consumer loop; F1A |
| FI-001-003 | Xhosa victory, p. 122 errata | **Open**; canonical record above; old automatic threshold still implemented | D `evaluateXhosaTruckOutcome`; T old truck branch tests; FI-001-B |
| FI-001-004 | Opposing-force tables, pp. 186–201 errata | Closed; Capellan p. 190 Scale 1 result 1-minus lacks an exposed player-facing browser route | D `OPPOSING_FORCE_TABLES`; T table assertions; F1C; authoritative/automated review accepted, browser limitation retained |
| FI-001-005 | Named Pilot Handicap, p. 39 | Closed; confirmed procedure reference and exclusions retained | D `NAMED_PILOT_HANDICAP_RULE`; A OpFor reference; T handicap assertions; F1C |
| FI-001-006 | Track Force, p. 29 errata | Closed; lower Contract Scale, common Track Scale, two-thirds minimum including hires/not BSP; scenario exceptions preserved | D `GENERAL_RULES`; T shared force and exception tests; F1A |
| FI-001-007 | Changing Scale, p. 36 errata | Closed; new-contract/full-limit requirement; tactical selector is not campaign administration | D `GENERAL_RULES`; T Scale reference assertions; F1A |
| FI-001-008 | Errata provenance | Accepted batch closed; PROVENANCE-POST40-001 below records a remaining stale field | D `ERRATA_PROVENANCE`; P; T provenance assertions; F1D/A3 |
| FI-001-009 | Permanent hiring pp. 29, 32 and Achernar purchases p. 76 errata | Closed; corrected references implemented; strategic administration remains outside scope | D `GENERAL_RULES`, Achernar purchase reference; T recruitment/purchase assertions; F1D |
| FI-001-010 | Lucerne monthly procedure p. 92 errata | Closed; canonical record above | C3 |
| FI-002-001 | Republic team reroll | Closed; GAMEWORLDS-AMB-004; evidence-pending authority classification does not reverse behavior | F2/A3 |
| FI-002-002 | Le Blanc both-track complications | Closed; LEBLANC-AMB-003; accepted clarification evidence pending | F2 |
| FI-002-003 | Mallory Irrigation/LINGO | Closed; MALLORY-AMB-002; accepted clarification evidence pending | F2/A3 |
| FI-002-004 | Dahar identifiers | **Open**; alias of DAHAR-AMB-001; unconfirmed report | Post 36; F2 |
| FI-002-005 | Alta mutual-withdrawal continuation | Closed; ALTA-MUTUAL-WITHDRAWAL-001; original attribution unavailable | F2/B3 |

Recorded progress: **FI-001 9/10**, **FI-002 4/5**. FI-003-A/B/C/D are closed. E2 drafting did not close FI-003-E; subsequent E3 acceptance and promotion in `1e81012631d9cd22f40022a7b8d82ae704112f6d` closed FI-003-E. FI-004-I-C is closed; FI-004 as a whole remains subject to separate reconciliation and closure.

### Completed FI-004 corrections

### FI-004-H-ALTA-MINEFIELDS-001

- **Scope/source:** Alta Vista Command Complications result 3; Draconis Reach, First Printing, printed p. 81/PDF p. 83. No replacement of this recipient was identified in the established November 27 master checkpoint.
- **Requirement/ambiguity:** The Raven player receives up to 20 BSP of Minefield assets per track Scale; the former application text incorrectly awarded the allowance to each player. This was a confirmed implementation defect, not a new interpretation.
- **Disposition / authority:** Corrected to “The Raven player may select up to 20 BSP of Minefield assets per Scale.” Official — printed. Placement within or adjacent to buildings, visibility to both players and the building-damage procedure are preserved.
- **Implementation / verification:** Corrected, verified, committed and pushed under FI-004-I/I-C. The complication is resolved for Escobar, but its minefield allowance belongs to Raven. The existing generic applied-card owner label continues to identify Escobar; the effect-recipient sentence explicitly identifies Raven. Selection and rendering behavior were preserved.
- **Code/tests:** D `ALTA_VISTA_COMMAND_COMPLICATIONS.rows`, Minefields; A `renderActiveComplications`; T assertion “Alta Vista awards the minefield allowance to the Raven player, not both players”.
- **History / related:** FI-004-H independently inspected the printed passage and rendered the defect. Commit `15fdeda977c14adb353ab0aef1fc2d58ca764cf8` — “Correct Alta Vista minefield recipient and AS fungal checks” — contains both authorized fixes and four focused assertions. Both syntax checks, both suites and diff checks passed; isolated browser verification covered the Setup text and applied Alta card. No comprehensive site-wide browser audit is claimed; no unrelated application changes were made. GEN-COMPLICATION-EFFECT-SCOPE-001 retains its existing disposition.
- **Outstanding clarification:** None for the printed recipient. The generic owner label is retained presentation behavior, not an extra Escobar allowance.

### FI-004-H-GAMEWORLDS-FUNGAL-001

- **Scope/source:** Carcassonne Alpha Strike Fungal Crevasse; Draconis Reach, First Printing, printed p. 155/PDF p. 157. No replacement of this check procedure was identified in the established November 27 master checkpoint.
- **Requirement/ambiguity:** Movement through fungal spores requires an initial 1D6 check and an additional check for each 2 inches of movement. The former application text omitted the initial check. This was a confirmed implementation defect.
- **Disposition / authority:** State initial and additional checks separately; a result of 6 on any check attaches one spore, to a maximum of three. Official — printed. Preserve cumulative −2 inches MV per spore, one total −1 TMM with two or more spores, removal and failure damage, and all BattleTech fungal, atmospheric and darkness instructions.
- **Implementation / verification:** Corrected, verified, committed and pushed under FI-004-I/I-C. No movement simulator or automatic spore tracking was introduced. Complete data-file comparison confirmed that only the two authorized rule strings changed.
- **Code/tests:** D Carcassonne variant `special`, “Alpha Strike — Fungal Spores”; A mission-reference rendering; T `carcassonneFungalSpores` assertions for initial check, additional checks, and attachment result/cap. All four new assertions across both corrections reject the old wording and accept the corrected wording.
- **History / related:** Commit `15fdeda977c14adb353ab0aef1fc2d58ca764cf8` — “Correct Alta Vista minefield recipient and AS fungal checks”. Both syntax checks, both suites and diff checks passed; isolated browser verification confirmed Carcassonne text and retained instructions, with no captured browser errors or warnings. The served data hash matched the repository. No comprehensive site-wide browser audit is claimed. SRC-GAMEWORLDS-ENVIRONMENT-001 retains remaining source/compatibility limits.
- **Outstanding clarification:** None for the initial/additional-check correction; broader compatibility questions are separate.

## 7. Superseded decisions

These historical dispositions are **Superseded**. They are not new canonical records or active instructions.

| Historical subject | Replacement / canonical record | History and limitation |
| --- | --- | --- |
| Achernar independent/simultaneous success and actual-Strike requirement marked provisional | ACHERNAR-AMB-001 and ACHERNAR-AMB-002: source-resolved | B3; behavior preserved, authority corrected |
| Alta cargo departure, Withdrawal Order mechanics, and denominator broadly provisional | ALTA-AMB-001/003/004: source-resolved; ALTA-AMB-002 remains provisional; continuation separated | B3; keep distinct authority components |
| Lucerne broad provisional duration/conclusion | LUCERNE-DURATION-001 resolved; LUCERNE-PROGRESSION-AMB-001 retains minimum-intensity question | C3 |
| Older Lucerne monthly independent-roll wording | FI-001-010 quantity-then-selection erratum | C3; do not reconstruct unavailable pre-correction snapshot |
| Tigress continuous overall turn clock | TIGRESS-AMB-003 Recon-relative clock | Original handoff recovered; later accepted treatment/C3 supersedes it; intervening precise approval timestamp not recovered |
| Tigress training-VP carryover marked provisional | TIGRESS-AMB-002 source-resolved | C3 |
| Tigress affirmative identity selection as a resolved identity | TIGRESS-AMB-001 reported discrepancy with Galindo tactical details | C3; no identity equivalence decided |
| Broad Tigress pre-arrival ending-condition exemption | TIGRESS-AMB-006 limited premature no-units issue | C3; numerical limit cannot precede scheduled arrival |
| Broad provisional Mallory tactical force exception | MALLORY-TRACK-FORCE-001 accepted clarification; MALLORY-AMB-005 initial eligibility open | A3; original clarification artifact pending |
| Game Worlds Republic team RAT construction | GAMEWORLDS-AMB-004 reroll Republic | F2/A3; solo Republic remains valid |
| Xhosa Defender-edge direction treated only as project interpretation | XHOSA-EXIT-001 official errata | Application authority wording remains stale; FI-001-B deferred |

## 8. Provenance discrepancies

### PROVENANCE-POST40-001

- **Scope/source:** Application provenance for forum post 40 and Republic team clarification; accepted E1 reconciliation, F2/A3.
- **Requirement/ambiguity:** D `ERRATA_PROVENANCE.posts[40].status` says implementation deferred, while later accepted work and the current team-reroll implementation show completion.
- **Disposition / authority:** Unresolved documentation discrepancy. Record the contradiction without changing the application. Underlying accepted clarification authority belongs to GAMEWORLDS-AMB-004; no duplicate rules decision is created here.
- **Implementation / verification:** Application field remains uncorrected intentionally; discrepancy inspected in E1/E2. Tests passing do not resolve inconsistent provenance.
- **Code/tests:** D `ERRATA_PROVENANCE`, Game Worlds opposition; P and T Republic-reroll/obsolete-procedure assertions.
- **History / related:** F1D older post status; F2 behavior; A3 later clarification metadata. FI-001-008 historical closure is not silently undone.
- **Outstanding clarification:** Separate authorization for application provenance correction; no rule decision required to document the discrepancy.

Other provenance cautions:

- Original Discord screenshots and direct message URLs are not recovered here. Unknown time zones remain unknown. Alta mutual-withdrawal attribution is especially incomplete.
- Legacy Roll Twice strings can combine printed duplicate instructions with provisional modifiers/secondary application. Do not assign one authority level to an entire mixed string merely because its UI styling is amber or ordinary.
- The register's later documentation date does not advance the official master revision or source-verification date automatically.
- Initial local historical commit `9b12243` is not the current checkpoint; A3/B3/C3/D3 followed it.

## 9. Supporting-source dependencies

Availability is separate from authority reconciliation. **Historical E1/E2 inventory:** E1 located readable PDF files in the local source library for Core Rulebook with errata v0.1; BattleMech Manual corrected seventh printing; BMM errata 20230917 v7.01; AS:CE seventh printing (filename v7.01); Tactical Operations: Advanced Rules corrected sixth printing; and its v7.0 errata. E1 identified PDF files, not completion of title-page/contents/errata reconciliation. These were not present in the four-file synced `sources/` mirror inspected in E1. Machine-specific paths are deliberately omitted.

Also located in E1: official Loneliness Island Poster Map and historical Draconis Reach pre-v1 errata dated 2026-10-02. The historical errata is not a replacement for the established master. No matching local AS:CE v7.02 PDF was located in E1; earlier failed publisher retrievals remain historical results, not evidence of present source unavailability.

**FI-004-H inspection coverage, reconciled in FI-004-J on 30 November 2026:**

| Publication / edition | Actual inspection and remaining limit |
| --- | --- |
| Draconis Reach, First Printing | Credits and relevant passages inspected; printed p. 81/PDF p. 83 and printed p. 155/PDF p. 157 visually checked. Historical pre-v1 errata inspected for relevant entries. November 27, 2026, 16:33:26 master checkpoint reconfirmed; no newer master revision is asserted. |
| Core Rulebook, First Printing, copyright 2026 | Credits and relevant general rules inspected, including printed p. 120/PDF p. 121. Local three-page v0.1 errata located and inspected; relevant corrections found as annotations in the supplied rulebook. This is not comprehensive v0.1 incorporation certification. Official v0.2 dated 3 November 2026 located through the [Core errata thread](https://www.battletech.com/forums/index.php/topic,91365.0.html); PDF contents not inspected. |
| BattleMech Manual, corrected seventh printing | Printing confirmed; minefields printed p. 79/PDF p. 81 and v7.01 errata inspected. No comprehensive historical reconciliation or eighth-printing comparison completed. |
| Alpha Strike: Commander's Edition, corrected seventh printing | Printing confirmed; relevant minefield, bogging, darkness and Crew Stunned passages inspected (printed pp. 50, 56, 58, 60, 62). Official [v7.02 errata](https://battletech.com/wp-content/uploads/sites/6/2025/08/Alpha-Strike-Commanders-Edition-2025-08-10-v7.02.pdf) retrieved online and targeted entries inspected; no local v7.02 copy established in FI-004-H. Targeted review is not comprehensive errata reconciliation. |
| Tactical Operations: Advanced Rules, corrected sixth printing | Printing confirmed; relevant atmosphere and lighting passages and applicable v7.0 errata inspected. Applicable seventh-printing corrections in v7.0 remain relevant to this sixth-printing source; comprehensive whole-book reconciliation is not claimed. |
| BattleTech: Mercenaries, First Printing | Local first-printing credits confirmed; relevant Battlefield Support/minefield procedures inspected. Filename's claimed v2.0 errata incorporation not comprehensively certified. |
| MapPack: Alien Worlds, 2021 two-page rules | Local source located; complete BattleTech Fungal Crevasse procedure on rules p. 2 inspected, alongside the distinct Draconis Reach Alpha Strike procedure. Not an audit of every MapPack terrain type. |
| Loneliness Island Poster Map | Local two-page source available. No new comprehensive Mallory audit performed. |

FI-004-J recorded accepted FI-004-H coverage and the completed I4 corrections; it did not perform FI-004-K or independently repeat every H source/browser check. The Xotl clarification and Core p. 120 were independently reconfirmed in J as stated in section 1. The table above is historical H/J coverage, not the current acquisition status of the two errata PDFs.

### FI-004-K2 source inspection and applicability

Both exact supplied filenames were located in the local Downloads directory, outside the four-file synced project mirror. Machine-specific paths are omitted from this permanent register. All five Core errata pages and all four Mercenaries errata pages were independently text-read, including their internal edition/date statements. This inspection does not physically incorporate either errata into a rulebook PDF or certify every annotated correction in those PDFs.

| Inspected document | Provenance and identity |
| --- | --- |
| `BattleTech Core Rulebook - 2026-11-03 - v0.2.pdf` | Version 0.2; internal date **3 November 2026**; five pages; applies to the first printing of the 2026 Core Rulebook. SHA-256: `1d26b2d458a261828ad74f834e67a11cab7c0d375ff97c4cb25ff2c74666062c`. |
| `BattleTech Mercenaries - 2025-12-29 - v2.01.pdf` | Version 2.01; internal date **29 March 2025**; four pages; first-printing Mercenaries box set. The filename's **2025-12-29** is not its internal publication date. SHA-256: `b72a69471b86d65ed6601ce5744713b2f41b3c8cf8d45744a33ec2b5cafe92f7`. A byte-identical local Box-library copy was also located. |

The following comparison covers implemented procedures, reproduced instructions and reference-only treatment. It is not a tactical combat-engine audit. No additional confirmed implementation defect was identified in this bounded comparison. Application provenance still names earlier source/verification checkpoints in places; this documentation does not silently update those constants or claim that earlier verification included v0.2.

| Core v0.2 subject / corrected printed page (errata PDF page) | Application finding / disposition |
| --- | --- |
| Ice, pp. 111, 124 (3) | D `actOfPiracySystemTable` and A `renderCurrentTrackInputs` preserve De Berry's explicit Draconis Reach p. 125 **+4** piloting/driving modifier. Neither introduces an automatic entry PSR solely for ice. Current general Core ice does not require that entry check; other PSRs receive its general +1. Preserve the already accepted scenario treatment; no new stacking interpretation is made. |
| Probe minefield detection, p. 156 (4) | Enemy minefields within probe radius are revealed at movement end; Asset Probe radius is four hexes. Achernar `achernarCommandComplications` retains six heavy-density fields placed by the opponent; Alta `ALTA_VISTA_COMMAND_COMPLICATIONS` retains Raven's 20 BSP per Scale, visible placement within/adjacent to buildings and building damage; piracy `ACT_OF_PIRACY_COMMAND_COMPLICATIONS` retains two per player within three hexes/five inches of center. Detection remains an external Core procedure, not a simulator. Piracy density remains unresolved. |
| Infantry Asset fire degradation, p. 148 (4) | The correction concerns conventional infantry Asset degradation after a non-destroying Destroy Check. D `SUN_PRAIRIE_COMMAND_COMPLICATIONS` instead reproduces explicit scenario fire: BT 5 heat for occupying a burning hex plus 2 per traversed burning hex, AS 1 heat, non-heat-tracking units convert heat to damage, smoke +1 TN. Preserve these scenario instructions; the browser does not resolve Asset degradation/Destroy Checks. |
| Asset stacking/VTOL, p. 143; Destroy Checks/pods, p. 146; Arrow IV, p. 149; Strike targeting, p. 153; AE grouping, pp. 181–182 (3–4) | Unit/support names and entitlements are listed, but these combat procedures are neither calculated nor reproduced as conflicting instructions. Core governs external resolution: VTOL movement exception; A/B-pod exception; corrected Arrow IV target classification; Strikes target units rather than only hexes (strafing remains hex-based); AE location/group treatment. No application correction is established. Do not combine older Mercenaries Arrow IV grouping with newer Core classification. |
| BV errata, errata PDF p. 1 | Light Plasma Rifle BV/ammo 112/14; Heavy 246/31, with their stated extra non-'Mech damage. Homing Arrow IV surcharge is 50 BV per Homing-equipped launcher per TAG instance, applied before C3/skill adjustments, with the stated rear-only exception. Asset TAG adds 3/5/7 BSP at skill 6/5/4 per qualifying launcher. Other alternate ammunition has no extra surcharge beyond standard per-ton BV. Neither app builds weapon BV, counts TAG/launchers or prices ammunition. A `currentOpForRow` selects fixed published entries; D support/hires tables store printed values. Core `dist/app.js` displays Scale × 2,000 BV and references BV/BSP conversion; it does not price equipment. No printed BV, imported data or table is changed or certified against this errata. Retain the bounded FI-006 dependency below. |
| Shutdown/Heat, pp. 40, 104; movement table, pp. 48, 260; TAG indirect fire, p. 70; pushing, p. 83; hardened armor, p. 91; destroyed slots, p. 94; hip, p. 99; domino, p. 114; avalanche example, p. 125 (2–3) | All remaining entries on errata PDF pp. 2–3 were inspected. The application does not calculate these attack, movement, critical, Heat or displacement mechanics or reproduce the corrected examples/tables. Scenario environmental instructions are retained, rather than inferring new interactions from a general correction. |
| ELRM, p. 186; rifles, p. 190; ammunition Tech Base, p. 190; inferno Arrow IV, p. 190; AP, p. 191; inferno missiles, p. 192; semi-guided, p. 193; Apollo, p. 197; quads, p. 239; ATM table, p. 252 (4–5) | All remaining entries on errata PDF pp. 4–5 were inspected. No weapon-attack, ammunition, heat-duration, PSR or equipment-stat adjudicator for these corrections is implemented. Weapon/unit names in fixed opposition lists do not imply a weapon-stat calculator. No direct correction was established; broader record-sheet/equipment validation is outside this check. |

| Mercenaries v2.01 corrected subject / printed page (errata PDF page) | Application finding / disposition |
| --- | --- |
| Asset TMM/infantry, p. 6; indirect fire, p. 7; BA transport, p. 8; Arrow IV, p. 9; Heavy Bombing, p. 13 (1–2) | External combat procedures: fixed Asset TMM/own-hex infantry attacks, IF TMM loss and attack modifier, internal APC BA capacity, Arrow IV grouping and six bombing damage groups. Browser support lists do not adjudicate them. Current Core precedence governs covered general BFS mechanics; do not import older conflicting damage classification/grouping. Scenario cargo is not ordinary BA transport. |
| BV integration, p. 16; skill advances, p. 17; unit/example corrections, pp. 17–18, 24 (2–3) | The corrected Mercenaries examples/lists are not imported as these Draconis Reach tables. No affected weapon BV or Mercenaries skill-price calculation is implemented. D `NAMED_PILOT_HANDICAP_RULE` retains the Draconis Reach p. 39/186 errata procedure and scenario skill assignments; do not substitute earlier campaign training or automatically adjust fixed scenario BV/PV. |
| Combat pay, p. 20 (2); payments/costs sheet, p. 33 (4) | The correction uses **500 SP × track Scale**, not negotiated Base Pay. Independently reread Draconis Reach printed p. 26/PDF p. 28 and its sheet printed p. 37/PDF p. 39: preserve 250/500/750 SP per Scale for unsuccessful/successful/all-objective outcomes and zero-payment exceptions, with explicit scenario overrides. Browser campaign/payment references are not an automatic general pay ledger. Game Worlds, Mallory, Sun Prairie and piracy payment exceptions remain unchanged. |
| Duplicate complications, p. 24 (2) | The older instruction discards duplicates without rerolling. It does not replace the ten individually recorded Draconis Reach Roll Twice procedures or their distinct reroll/effect rules and provisional modifiers. All ten existing child records and implemented procedures remain unchanged. |
| Repairs and personnel training, p. 29; breaking-contract example, p. 31; sheet, p. 33 (3–4) | Highest-severity repairs, partial armor limits, between-contract training, example bookkeeping, travel/maintenance/rearm/purchase/sale/salvage costs were inspected. Browser contract-specific references and tactical salvage stay unchanged; no general maintenance/repair/training ledger is implemented. Preserve Draconis Reach Named Pilots, explicit repair-only funds, hiring-hall modifiers and scenario purchase/salvage exceptions. These are not certifications of every old campaign example. |
| Inner Sphere Battle Armor BFS card (4) | Errata confirms box-set 13 (15) rather than the ForcePack discrepancy. The application lists support unit names/quantities rather than a selectable BFS-card cost catalog; no conflicting card-cost calculator was identified. No card asset or BSP table is silently changed. |

**Current K2 dispositions:** The dated K2 field in each of the eleven records below is its current dependency disposition. Earlier H/J inspection descriptions remain historical evidence, not renewed acquisition blockers. Primary authority counts remain unchanged: existing Unresolved source records retain their residual comprehensive-certification or compatibility subjects even when targeted verification is complete. Workflow completion does not upgrade an unresolved gameplay interpretation or an evidence-pending clarification.

**FI-006 bounded follow-up:** Verify release-facing external source links, their edition/revision wording and the documented mismatch between older in-app source labels and later register inspection. If release verification actually promises current equipment/force-cost accuracy, inspect only affected plasma/TAG/Homing/alternate-ammunition inputs and the relevant selected fixed force/card data against current authority; do not treat this register as independent certification of their printed BV/PV/BSP. Ordinary Scale ceilings, published opposition generation and support entitlements are not an equipment-pricing engine. Keep accepted scenario values until separately authorized evidence establishes a correction. Remaining named-environment/non-'Mech compatibility and original clarification artifacts stay in their existing records; neither is converted into a new implementation decision here.

**FI-004 closure assessment:** K2 targeted source acquisition/applicability work is complete; the two I4 corrections remain intact and regressions pass. All eleven dependencies are dispositioned, with unresolved gameplay questions, historical comparison, missing evidence and whole-publication incorporation limits explicitly retained. No additional material application defect was confirmed in the bounded comparison. Recommend FI-004 closure **pending Hotspot Questions acceptance and separately authorized documentation commit/push**. This does not close FI-001-003, FI-002-004, XHOSA-AMB-002, post-40 provenance, FI-005, RC-001, FI-006, Phase 3 release or Hinterlands, nor certify all supporting publications. No browser retest was necessary for these static reference/calculation applicability findings; earlier browser limits remain in the records.

### SRC-ASCE-702-001

- **Scope/source:** Applicable Alpha Strike supporting rules; AS:CE seventh printing v7.01 plus official v7.02 errata.
- **Requirement/ambiguity:** Reconcile applicable corrected rules; source acquisition and complete applicability review are different tasks.
- **Disposition / authority:** Unresolved for remaining comprehensive reconciliation; the online source-access gap is resolved. Printed rules and official errata retain their authority without declaring every related entry reviewed.
- **Implementation / verification:** E1/E2 local-access and publisher-retrieval limitations are retained above as history. FI-004-H retrieved the official 34-page v7.02 PDF online and inspected targeted entries, including minefield non-overlap (errata PDF p. 12). No local v7.02 copy was established; no comprehensive errata reconciliation is claimed.
- **Code/tests:** P official v7.02 link/provenance; T Objective Raid/Mallory/Game Worlds reference assertions are not full errata reconciliation.
- **History / related:** E1 source inventory; FI-004-H targeted inspection; FI-004-J documentation reconciliation; SRC-CARGO-001 and environment rules.
- **Outstanding clarification:** Remaining applicability review outside the targeted H inspection; local archival acquisition is not the same as rules resolution. No blanket “no applicable errata” conclusion follows from keyword searches.
- **K2 current disposition (30 November 2026):** Targeted verification complete. Preserve H’s targeted v7.02 review; comprehensive AS:CE errata reconciliation remains explicitly deferred, not certified.

### SRC-PIRACY-MINEFIELDS-001

- **Scope/source:** Acts of Piracy printed p. 126/PDF p. 128; AS:CE corrected seventh printing p. 56/PDF p. 57 and v7.02 errata PDF p. 12; Core First Printing p. 156/PDF p. 157 with v0.1 probe annotation; BMM corrected seventh p. 79/PDF p. 81; Mercenaries First Printing p. 15/PDF p. 17.
- **Requirement/ambiguity:** Two Minefield Supports per player within three hexes/five inches of the center line; scenario density is unspecified. Underlying BattleTech stacking and Alpha Strike template placement must remain distinct.
- **Disposition / authority:** Source-access gap resolved for the inspected procedures. Primary authority remains Unresolved for unspecified scenario density; do not import Achernar's Heavy density. The inspected supporting procedures are official printed rules, with applicable errata.
- **Implementation / verification:** Reference treatment confirmed in FI-004-H; scenario quantity/placement preserved. BattleTech permits the stated per-player stacking limit; Alpha Strike prohibits overlapping templates. No automated minefield resolution is claimed. Core v0.2 and broad errata-incorporation limitations remain separate.
- **Code/tests:** D `ACT_OF_PIRACY_COMMAND_COMPLICATIONS`; T Acts of Piracy complication tests; P supporting provenance.
- **History / related:** Accepted piracy supplemental scope; E1 page/source gaps; FI-004-H independent inspections; FI-004-J reconciliation. SRC-CORE-ERRATA-001 and SRC-MERCENARIES-BFS-001.
- **Outstanding clarification:** Scenario density and remaining broad source reconciliation; no substitution of one system's placement mechanics for the other.
- **K2 current disposition (30 November 2026):** Targeted supporting-rule verification complete. Core v0.2 p. 156 (errata PDF p. 4) confirms movement-end probe detection and four-hex Asset Probe radius. Scenario density remains unresolved under PIRACY-AMB-001. Preserve quantities, recipients, visibility and placement; defer broader incorporation certification.

### SRC-PIRACY-MUD-001

- **Scope/source:** Acts of Piracy printed p. 126/PDF p. 128; AS:CE corrected seventh printing p. 60/PDF p. 61, with targeted v7.02 review. Core First Printing general mud p. 124/PDF p. 125 is a comparison, not a scenario replacement.
- **Requirement/ambiguity:** The explicit BattleTech scenario requires +1 MP per mud hex, an entry PSR, and +1 TN to PSRs in mud. Alpha Strike refers to its own bogging procedure; passing scenario tests alone did not verify that supporting passage in E1.
- **Disposition / authority:** Official — printed for the verified procedure and scenario exception; source-access/passage dependency resolved for this bounded subject. Preserve the accurate application reference rather than requiring a full bogging simulator or importing Core's general mud procedure.
- **Implementation / verification:** FI-004-H independently inspected AS entry/start checks, further checks, stopping, escape and movement-type exceptions; application reference treatment confirmed correct. Targeted v7.02 review found no replacement of this bogging procedure; this is not comprehensive reconciliation of every terrain rule.
- **Code/tests:** D `ACT_OF_PIRACY_TERRAIN_TABLES`, scenario setup; T piracy terrain/branch assertions.
- **History / related:** Accepted piracy supplemental scope; E1 unverified supporting-page status; FI-004-H passage verification; FI-004-J reconciliation. SRC-ASCE-702-001 retains broader limitations.
- **Outstanding clarification:** None identified for this bounded reference treatment. Broader errata and compatibility questions remain in their separate records.
- **K2 current disposition (30 November 2026):** Targeted verification complete. Preserve the verified BattleTech scenario exception and Alpha Strike supporting-rule reference; no simulator or new conversion is required.

### SRC-CARGO-001

- **Scope/source:** Objective Raid p. 171 and Acts of Piracy pp. 124–127; previously inspected in Chat: AS:CE v7.01 pp. 84, 163–164 and BMM p. 21; applicable Core rules/errata still require FI-004 review.
- **Requirement/ambiguity:** General lifting/cargo rules did not conclusively resolve the track-specific capacity relationship in recovered evidence.
- **Disposition / authority:** Unresolved supporting-source dependency; preserve OBJECTIVE-RAID-CAPACITY-001 and PIRACY-AMB-001 without inventing an answer.
- **Implementation / verification:** FI-004-H verified Draconis Reach's explicit Objective Raid capacity formulas, loading/transfers, asset limit, movement, jumping PSR, cargo retention, unrestricted attacks and component scoring, plus Hazelhurst's printed AS restriction. Provisional references remain implemented; U for final resolution of the capacity relationship and conversion details. Do not import general Tactical Operations lifting restrictions into Objective Raid.
- **Code/tests:** D capacity/piracy provisional constants; T capacity formulas/conditional cargo tests; P cargo provenance.
- **History / related:** A3/E1; FI-004-H inspection and FI-004-J reconciliation; FI-004 and SRC-ASCE-702-001. OBJECTIVE-RAID-CAPACITY-001, OBJECTIVE-RAID-COMPONENT-COUNT-001, PIRACY-AMB-001 and PIRACY-AS-CARGO-001 retain their existing gameplay dispositions.
- **Outstanding clarification:** Relevant exact-edition cargo/lifting passages, errata, and scenario override applicability.
- **K2 current disposition (30 November 2026):** Explicitly defer remaining capacity relationships, Hazelhurst AS handling and conversion questions. Preserve all four linked gameplay records. Neither new errata resolves these questions; BA/APC transport does not decide component capacity.

### SRC-GAMEWORLDS-ENVIRONMENT-001

- **Scope/source:** Draconis Reach pp. 128–131, 155; official 2021 MapPack: Alien Worlds Fungal Crevasse booklet; AS:CE seventh printing v7.01 pp. 50, 58, 62 plus v7.02 errata; TO:AR corrected sixth printing pp. 52, 54, 56 plus v7.0 errata.
- **Requirement/ambiguity:** Preserve supporting provenance for Fungal Crevasse, atmosphere, dusk/darkness and Crew Stunned; implemented rules do not establish complete underlying-source reconciliation.
- **Disposition / authority:** Unresolved FI-004 verification dependency, not a newly declared gameplay ambiguity.
- **Implementation / verification:** FI-004-H independently inspected complete BattleTech Fungal Crevasse instructions, relevant atmosphere/lighting rules and the distinct AS procedure, including Crew Stunned and darkness exceptions. Substantial source verification is complete, but comprehensive supporting-rulebook reconciliation and bounded compatibility questions remain open. FI-004-H-GAMEWORLDS-FUNGAL-001's omitted AS initial check was corrected, verified, committed and pushed in I4; all other fungal, atmospheric and darkness instructions were unchanged.
- **Code/tests:** D Game Worlds environment definitions; T environment assertions; P supporting sources and official publisher links.
- **History / related:** Accepted Game Worlds supplemental batch; E1/E2 incomplete-verification checkpoint; FI-004-H inspection; I4; FI-004-J reconciliation. SRC-ASCE-702-001, SRC-ALIEN-WORLDS-001 and SRC-CORE-COMPATIBILITY-001.
- **Outstanding clarification:** Remaining errata applicability and older named-environment/non-BattleMech compatibility, not renewed uncertainty about whether the inspected fungal procedures differ between systems.
- **K2 current disposition (30 November 2026):** Targeted verification complete. I4’s initial-plus-additional AS fungal checks remain intact; no further material defect was established. Preserve verified environmental procedures; explicitly defer general incorporation certification and bounded older-environment/non-Mech compatibility.

### SRC-CLARIFICATION-ARTIFACTS-001

- **Scope/source:** Accepted author/forum clarifications for Le Blanc, Alta Vista, Game Worlds and Mallory; see canonical records and P.
- **Requirement/ambiguity:** Original evidence was accepted previously but was not recovered/independently inspected here; some attribution is incomplete.
- **Disposition / authority:** Accepted clarification — evidence pending. Preserve accepted implemented behavior; do not reclassify as published master errata.
- **Implementation / verification:** Behavior implemented; R/H; original evidence U. Do not infer dates from later forum posts.
- **Code/tests:** D clarification/provenance constants; P; T accepted clarification behavior assertions.
- **History / related:** F2/A3/B3, E1/E2; canonical clarification records above. FI-004-H/J did not recover the original clarification artifacts; this dependency remains open.
- **Outstanding clarification:** Recover artifacts/direct URLs, attribution and any unknown time zones. Alta author/date/URL remain not recovered.
- **K2 current disposition (30 November 2026):** Explicitly defer pending recovery of original evidence. K2 recovered no missing artifact. Preserve all six evidence-pending clarifications and their limitations; no official-authority upgrade.

### SRC-CORE-ERRATA-001

- **Scope/source:** BattleTech Core Rulebook, First Printing, copyright 2026; local v0.1 errata dated 10 August 2026; official v0.2 dated 3 November 2026 linked by the [publisher's errata thread](https://www.battletech.com/forums/index.php/topic,91365.0.html).
- **Requirement/ambiguity:** Identify actual errata coverage rather than treating a rulebook filename as incorporation certification or equating v0.1 with the current published errata.
- **Disposition / authority:** Unresolved for v0.2 contents/applicability and comprehensive incorporation verification. The located errata documents are official authority for the rules they correct; the unresolved label describes the verification dependency.
- **Implementation / verification:** FI-004-H located/read the three-page v0.1 document and found relevant corrections as annotations in the supplied rulebook, including the p. 156 probe instruction. No comprehensive v0.1 incorporation certification. Official v0.2 location/version verified; its PDF contents were not inspected. FI-004-J does not acquire/reconcile v0.2.
- **Code/tests:** D Acts of Piracy Core references; P supporting provenance; T piracy text assertions do not certify a complete errata incorporation.
- **History / related:** FI-004-H source inventory; FI-004-J documentation. SRC-PIRACY-MINEFIELDS-001 and SRC-CORE-COMPATIBILITY-001; remaining disposition belongs to FI-004-K.
- **Outstanding clarification:** Inspect v0.2 contents and applicable differences; record whether remaining incorporation limits are resolved or explicitly deferred. No automatic application correction follows from the version difference alone.
- **K2 current disposition (30 November 2026):** v0.2 obtained and all five pages independently inspected; the current contents/applicability gap is resolved by the K2 table. Earlier non-inspection describes H/J only. Physical incorporation into the annotated Core PDF remains uncertified and explicitly deferred. Primary Unresolved retains this residual certification subject; the inspected errata itself is official authority. Retain bounded FI-006 source/affected-force-data verification without changing printed values.

### SRC-BMM-8-001

- **Scope/source:** BattleMech Manual, corrected seventh printing and v7.01 errata; relevant eighth-printing historical comparison.
- **Requirement/ambiguity:** An inspected seventh-printing source does not establish the contents of an unavailable eighth-printing comparison.
- **Disposition / authority:** Unresolved historical source dependency; do not silently substitute another printing or displace explicit Draconis Reach mechanics.
- **Implementation / verification:** FI-004-H confirmed the local seventh printing and inspected v7.01 and relevant minefield passages. No eighth-printing comparison or comprehensive historical reconciliation completed.
- **Code/tests:** D supporting references; P BMM/cargo provenance; T reference assertions are not an eighth-printing comparison.
- **History / related:** FI-004-H finding; FI-004-J record. SRC-CORE-COMPATIBILITY-001 and SRC-CORE-ERRATA-001; Core governs the covered general BattleTech subjects under the adopted policy.
- **Outstanding clarification:** Relevant historical differences only; obtain/inspect the needed printing or explicitly retain the bounded limitation in FI-004-K.
- **K2 current disposition (30 November 2026):** Explicitly defer eighth-printing historical comparison; retain the original BMM reference and verified seventh-printing evidence. This gap does not independently block targeted FI-004 closure: current Core/v0.2 governs covered general mechanics, explicit Draconis Reach exceptions remain controlling, and no additional material defect was established. The missing printing was not inspected.

### SRC-MERCENARIES-BFS-001

- **Scope/source:** BattleTech: Mercenaries, local First Printing; minefield printed p. 15/PDF p. 17 and relevant Battlefield Support rules. Local filename claims v2.0 errata incorporation.
- **Requirement/ambiguity:** Source access, printed procedure inspection and certification of an incorporated errata revision are distinct.
- **Disposition / authority:** Source-access gap resolved; primary authority Unresolved for remaining comprehensive errata-incorporation certification. Inspected printed procedures retain official authority, subject to Core precedence and explicit Draconis Reach exceptions.
- **Implementation / verification:** FI-004-H confirmed first-printing credits and independently inspected relevant Battlefield Support/minefield instructions. Filename's v2.0 claim was not comprehensively certified. No application behavior change authorized by this source record.
- **Code/tests:** D `ACT_OF_PIRACY_COMMAND_COMPLICATIONS`; T piracy minefield quantity/placement assertions; P supporting provenance. These are not whole-book incorporation tests.
- **History / related:** FI-004-H source discovery/inspection; FI-004-J record. SRC-PIRACY-MINEFIELDS-001 and SRC-CORE-ERRATA-001.
- **Outstanding clarification:** Remaining errata-incorporation evidence, if needed for a specific rule; do not reopen source availability or import Mercenaries' older Objective Raid mechanics over Draconis Reach.
- **K2 current disposition (30 November 2026):** v2.01 obtained and all four pages independently inspected. Internal date is 29 March 2025; supplied filename says 2025-12-29. Application relevance is documented above. Physical incorporation into the older annotated Mercenaries PDF remains uncertified and explicitly deferred; primary Unresolved retains this residual subject rather than an access gap. Preserve Core precedence, Draconis Reach exceptions, ten Roll Twice procedures, Named Pilots and scenario costs.

### SRC-CORE-COMPATIBILITY-001

- **Scope/source:** Core Rulebook, First Printing, p. 120 and relevant general mechanics; [Xotl's Core-precedence clarification](https://www.battletech.com/forums/index.php/topic,92049.0.html); older/advanced named environmental procedures and non-BattleMech interactions.
- **Requirement/ambiguity:** General Core precedence does not supply every mapping between older named conditions and Core categories, nor resolve every combined-arms interaction.
- **Disposition / authority:** Unresolved for those bounded compatibility questions. Preserve explicit Draconis Reach scenario exceptions and the adopted policy; do not infer a new lighting conversion, cancel a named scenario condition, or import extra general effects.
- **Implementation / verification:** FI-004-H compared relevant procedures without resolving remaining interactions; FI-004-J independently reconfirmed the forum clarification and Core p. 120. This is documentation of limits, not a fresh compatibility audit or gameplay change.
- **Code/tests:** D Melcher Moonless Night, Carcassonne lighting/atmosphere, piracy terrain references; T preservation assertions do not adjudicate these compatibility questions.
- **History / related:** FI-004-H; FI-004-J adopted-authority subsection. SRC-CORE-ERRATA-001, SRC-BMM-8-001 and SRC-GAMEWORLDS-ENVIRONMENT-001.
- **Outstanding clarification:** Precisely identified older named-environment and non-BattleMech interactions; resolve with applicable evidence or retain explicit limitations in FI-004-K. Do not expand this into an unbounded rulebook audit.
- **K2 current disposition (30 November 2026):** Explicitly defer bounded older named-environment and non-BattleMech compatibility questions. No additional confirmed application defect or release blocker was established in this targeted comparison. FI-006 must carry forward these limits without claiming complete compatibility or deciding unspecified interactions.

### SRC-ALIEN-WORLDS-001

- **Scope/source:** MapPack: Alien Worlds, local two-page 2021 rules, Fungal Crevasse on rules p. 2; distinct Alpha Strike treatment in Draconis Reach First Printing pp. 128, 155.
- **Requirement/ambiguity:** The earlier source-location gap must not imply that BattleTech and Alpha Strike share a fungal procedure.
- **Disposition / authority:** Official — printed for the inspected procedures; source-access and relevant Fungal Crevasse passage-verification dependency completed. Preserve system-specific mechanics, without extending this status to every MapPack terrain type.
- **Implementation / verification:** FI-004-H read the complete BattleTech passage: ground-entry attachment, repeated entries, PSR penalties, End Phase spread, removal declaration/procedure, failure damage, Dusk elevation exception and Ultra Sublevel ground-entry destruction. The distinct Draconis Reach AS procedure was checked; its initial-check defect was corrected and verified in I4.
- **Code/tests:** D Carcassonne `special`; T BattleTech/AS fungal, atmosphere and darkness assertions, including `carcassonneFungalSpores` in I4. No automatic spore tracking or movement simulator.
- **History / related:** E1/E2 source/verification limitations preserved as history; FI-004-H independent inspection; FI-004-I/I-C; FI-004-J record. SRC-GAMEWORLDS-ENVIRONMENT-001 retains broader compatibility/errata limits.
- **Outstanding clarification:** None for access to this source or the inspected passage. Broader compatibility is tracked separately, not silently closed here.
- **K2 current disposition (30 November 2026):** Targeted source verification closed. Preserve the independently verified complete BattleTech Fungal Crevasse procedure and distinct AS treatment including I4’s correction. Other MapPack terrain and general compatibility are outside this closure.

FI-005-001 (Game Worlds system-specific counter layout), RC-001 (Random Contract Support), FI-006 (release verification), Phase 3 release, and Hinterlands integration remain separate workstreams. A lack of page-level overflow does not close the internal counter-layout finding. FigCraft preparation completion does not close FI-005 design review. FI-004-K2 records targeted closure readiness and explicit deferrals above; final closure requires Chat acceptance and separate documentation promotion.

## 10. Register maintenance procedure

1. Identify the existing canonical record before adding a new ID. Preserve historical IDs and aliases. Repeated displays/consumers are not new ambiguities.
2. Record the authoritative publication, exact printing, printed page, errata revision, author/date/direct URL where known, and evidence-access status. Use “not recovered” or “not independently reverified” when necessary.
3. Separate printed requirements from project inferences. If a record becomes partly resolved, split the resolved portion and retain the unresolved canonical subject with explicit relationships. Do not silently overwrite the earlier decision.
4. Add a dated decision-history entry only after an accepted decision or verified authority exists. Implementation alone is not approval. Clarifications with unrecovered original evidence use **Accepted clarification — evidence pending** without reversing accepted behavior.
5. Update implementation status only after inspecting the relevant code/commit. Link stable symbols and tests. Record manual/reference-only treatment explicitly; do not imply campaign administration or automatic adjudication.
6. Update verification status independently: identify test commands/results, source inspection, browser context/viewports, inaccessible routes, original-artifact limitations, and remaining dependencies. Passing regressions cannot resolve a source ambiguity or an acknowledged obsolete rule.
7. Mark replaced decisions Superseded and link the replacement; retain their rationale and known history gaps. Record unresolved discrepancies rather than choosing a new rule to make the register consistent.
8. Proposed documentation/provenance corrections do not authorize application changes. Obtain the scoped authority required for implementation, testing, commit/push, and deployment separately.
9. Before register promotion, verify ID/alias uniqueness, navigation, source/code/test/history references, inventory coverage (including non-amber/manual records), open findings, authority classifications and superseded cross-links. Run established checks and review the documentation-only diff.

Historical E2 scope was this document and its README link only; E3 subsequently verified the register before its separately authorized promotion. Historical FI-004-J scope was this register only. Current FI-004-K2 scope is bounded application inspection, errata reconciliation, dependency disposition and closure-readiness assessment. Preserve decisions/history and leave the documentation uncommitted for review. Application/test/provenance changes, new interpretations and deferred remediation remain outside this authority.
