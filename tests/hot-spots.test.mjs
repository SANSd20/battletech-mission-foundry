import assert from "node:assert/strict";
import fs from "node:fs";
import { ROLL_TWICE_PRESENTATION } from "../dist/hot-spots/data.mjs";
import { ACT_OF_PIRACY_COMMAND_COMPLICATIONS, ACT_OF_PIRACY_SYSTEMS, ACT_OF_PIRACY_TERRAIN_TABLES, adjustDaharEarnedVp, achernarInitialDefectors, ALTA_VISTA_COMMAND_COMPLICATIONS, ALTA_VISTA_MUTUAL_WITHDRAWAL_CLARIFICATION, ALTA_VISTA_PROVISIONAL_RULES, calculateAchernarVictory, calculateGameWorldEventVp, calculateReconDenyVp, DAHAR_COMMAND_COMPLICATIONS, DAHAR_INDUSTRIALMECH_TABLE, DAHAR_MAPSHEET_TABLE, DAHAR_PROVISIONAL_RULES, DAHAR_TRACK_RESULTS, ERRATA_PROVENANCE, evaluateAltaVistaCampaign, evaluateGameWorldDuelVictory, evaluateProtectionPursuit, FACTION_COLORS, GAME_WORLDS_CARCASSONNE_MAPSHEETS, GAME_WORLDS_DOBLESS_RATS, GAME_WORLDS_PROVISIONAL_RULES, GAME_WORLDS_TYBALT_HIRES, GAME_WORLDS_TYBALT_MAPSHEETS, GAME_WORLDS_XHOSA_MAPSHEETS, gameWorldTeamLossThresholdMet, GENERAL_RULES, groupComplicationEffectEntries, HOT_SPOTS, LE_BLANC_COMMAND_COMPLICATIONS, LE_BLANC_MAPSHEET_TABLE, LE_BLANC_PARTISAN_PACKAGES, LE_BLANC_PROVISIONAL_RULES, LE_BLANC_TEMPORARY_HIRES, LE_BLANC_TEMPORARY_HIRE_REFERENCE, LUCERNE_COMMAND_COMPLICATIONS, LUCERNE_MAPSHEET_TABLE, LUCERNE_PROVISIONAL_RULES, LUCERNE_TEMPORARY_HIRES, LUCERNE_TRACK_RESULTS, LUCERNE_TRACK_TABLE, MALLORY_CONFIRMED_TRACK_FORCE_EXCEPTION, MALLORY_PROVISIONAL_RULES, MELCHER_BLACK_MARKET, MELCHER_COMMAND_COMPLICATIONS, MELCHER_GRASSLANDS_MAPSHEETS, MELCHER_TEMPORARY_HIRES, MISSION_OPFOR_OVERRIDES, NAMED_PILOT_HANDICAP_RULE, NEW_IVAARSEN_CHARACTERS, NEW_IVAARSEN_COMMAND_COMPLICATIONS, NEW_IVAARSEN_LIGHT_URBAN_MAPSHEETS, NEW_IVAARSEN_RYUKEN_SUPPORT, normalizeAchernarCampaignState, normalizeAltaVistaCampaignState, OBJECTIVE_RAID_PROVISIONAL_RULES, OPPOSING_FORCE_TABLES, PASCAGOULA_COMMAND_COMPLICATIONS, PASCAGOULA_MOUNTAINS_MAPSHEETS, PASCAGOULA_PROVISIONAL_RULES, PLAYER_VISIBLE_HOT_SPOT_IDS, PROTECTION_ATLANTIS_MAPSHEETS, PROTECTION_COMMAND_COMPLICATIONS, PROTECTION_PROVISIONAL_RULES, PROTECTION_STANDARD_MAPSHEETS, PROTECTION_TEMPORARY_HIRES, protectionPartisanSupport, RECON_DENY_ATTACKER_OBJECTIVE_IDS, RECON_DENY_VP_SCHEDULE, resolveActOfPiracyScenario, resolveDaharComplications, resolveLeBlancComplications, resolveLucerneComplications, SOURCES, SPECIAL_TRACKS, TRACKS } from "../dist/hot-spots/data.mjs";
import { ALTA_VISTA_CONFIRMED_RULES, PASCAGOULA_SPECIAL_VICTORY_RULE, PROTECTION_CONFIRMED_MOBILE_HQ_RULE, PROTECTION_CONFIRMED_PATROL_BOAT_RULE } from "../dist/hot-spots/data.mjs";
import { evaluateXhosaTruckOutcome, SUN_PRAIRIE_COMMAND_COMPLICATIONS, SUN_PRAIRIE_MAPSHEET_TABLE, SUN_PRAIRIE_TACTICAL_SUPPORT, SUN_PRAIRIE_TEMPORARY_HIRES, TIGRESS_COMMAND_COMPLICATIONS, TIGRESS_HILLS_MAPSHEETS, TIGRESS_PROVISIONAL_RULES, TIGRESS_SUTERA_SUPPORT, TIGRESS_TEMPORARY_HIRES, TIGRESS_TRAINEE_SUPPORT, TIGRESS_WOODED_MAPSHEETS, XHOSA_COMMAND_COMPLICATIONS, XHOSA_LOGISTICS_SUPPORT, XHOSA_MAPSHEET_TABLE, XHOSA_PROVISIONAL_RULES, XHOSA_TEMPORARY_HIRES } from "../dist/hot-spots/data.mjs";

const expected = ["Assault", "Breakthrough", "Defend", "Flank", "Meeting Engagement", "Objective Raid", "Pursuit", "Pushback", "Recon", "Retreat", "Strike"];
assert.equal(Object.keys(ROLL_TWICE_PRESENTATION).length, 10);
for (const [key, trigger] of Object.entries({ achernar: "7+", "dahar-iv": "8 exactly", "le-blanc": "8+", lucerne: "8+", melcher: "7+", "new-ivaarsen:stephensons": "8+", "new-ivaarsen:isf": "8+", protection: "8+", "sun-prairie": "8+", "xhosa-vii": "8+" })) {
  assert.equal(ROLL_TWICE_PRESENTATION[key].trigger, trigger, key + " retains its own trigger");
}
assert.match(ROLL_TWICE_PRESENTATION["new-ivaarsen:stephensons"].procedure, /Reroll secondary/);
assert.match(ROLL_TWICE_PRESENTATION["new-ivaarsen:isf"].procedure, /Ignore secondary/);
assert.match(ROLL_TWICE_PRESENTATION.lucerne.procedure, /5 and 6.*same swarm.*Bio-Gen Raid is excluded/);
assert.match(ROLL_TWICE_PRESENTATION.protection.procedure, /same player/);
const guidanceSource = fs.readFileSync(new URL("../dist/hot-spots/app.mjs", import.meta.url), "utf8").split("function renderRollTwiceGuidance(profile, row) {")[1].split("\nfunction renderInteractiveComplications")[0];
const focusSource = fs.readFileSync(new URL("../dist/hot-spots/app.mjs", import.meta.url), "utf8").split("function restoreComplicationFocus(shouldRestore, selector, identity = {}) {")[1].split('\n$("#hotspot-setup").addEventListener("change"')[0];
const restoreFocus = new Function("shouldRestore", "selector", "identity", "$", focusSource.slice(0, focusSource.lastIndexOf("}")));
const focused = [];
const controls = ["stephensons", "isf"].map(force => ({ dataset: { complicationForce: force, complicationChoice: "effect-0" }, focus: options => focused.push({ force, options }) }));
const focusRoot = () => ({ querySelectorAll: () => controls });
restoreFocus(true, "input", { complicationForce: "isf", complicationChoice: "effect-0" }, focusRoot);
assert.deepEqual(focused, [{ force: "isf", options: { preventScroll: true } }], "restore the matching faction and row without scrolling");
restoreFocus(false, "input", {}, focusRoot);
restoreFocus(true, "input", { complicationForce: "missing" }, focusRoot);
assert.equal(focused.length, 1, "unrelated focus and missing controls do not move focus");
restoreFocus(true, "input", {}, focusRoot);
assert.equal(focused.at(-1).force, "stephensons", "Edit can focus the first available choice");
const renderGuidance = new Function("profile", "row", "ROLL_TWICE_PRESENTATION", "isRollTwiceRow", "esc", "renderProvisionalRules", guidanceSource.slice(0, guidanceSource.lastIndexOf("}")));
for (const [key, value] of Object.entries(ROLL_TWICE_PRESENTATION)) {
  const [id, side] = key.split(":");
  const html = renderGuidance({ hotSpot: { id } }, { name: "Roll Twice", sides: side ? [side] : undefined }, ROLL_TWICE_PRESENTATION, row => row.name === "Roll Twice", String, rules => '<span class="provisional-rule">' + rules.join(" ") + '</span>');
  assert.ok(html.includes(value.printed) && html.includes(value.modifiers) && html.includes(value.procedure), key + " renders its own instructions");
  assert.match(html, /provisional-rule.*same applicable Command Rights modifier/);
  assert.doesNotMatch(html, /<input|<select|<button/, "guidance adds no selection or dice controls");
}
assert.deepEqual(TRACKS.map(track => track.name), expected, "all eleven Draconis Reach standard tracks are present");
assert.equal(new Set(TRACKS.map(track => track.id)).size, 11, "track ids are unique");
assert.equal(GENERAL_RULES.length, 9, "shared reference includes four campaign rules and the five p. 167 sections");
assert.match(SOURCES.supersession, /supersedes/i);
assert.match(SOURCES.militaryPalette, /military-ui\.yaml/);
assert.equal(FACTION_COLORS["Federated Suns"], "#7FA52F", "Federated Suns uses the brighter Hot Spots consumer adaptation");
assert.match(SOURCES.errata, /official master errata/i);
assert.match(SOURCES.errata, /27 November 2026, 16:33:26.*verified 27 November 2026.*incomplete/i, "central source metadata identifies the reviewed master without claiming complete implementation");
assert.deepEqual(ERRATA_PROVENANCE.masterRevision, { date: "27 November 2026", time: "16:33:26", editor: "MetalEd", entriesReviewed: 90 });
assert.equal(ERRATA_PROVENANCE.sourceVerified, "27 November 2026");
assert.deepEqual(ERRATA_PROVENANCE.implementationStatus, { reviewed: true, complete: false, outstanding: "Xhosa VII Month 3 track after a drawn Track 2 is not established by the source" });
assert.match(ERRATA_PROVENANCE.posts[36].daharContractIdentifier, /individual report.*not incorporated/i);
assert.match(ERRATA_PROVENANCE.posts[36].xhosaExitAndVictory, /incorporated into the established master revision and Mission Foundry/i);
assert.match(ERRATA_PROVENANCE.posts[38].status, /individual correction.*not incorporated.*not rendered/i);
assert.match(ERRATA_PROVENANCE.posts[39].status, /incorporated.*Mission Foundry/i);
assert.match(ERRATA_PROVENANCE.posts[40].status, /Discord clarification.*not published master errata.*deferred/i);
assert.match(ERRATA_PROVENANCE.posts[41].status, /Discord clarification.*not published master errata.*LINGO correction implemented/i);
assert.deepEqual(ERRATA_PROVENANCE.gameWorldsDiscordClarification, { authority: "NCKestrel", calendarDate: "27 November 2026", displayedTime: "8:13 PM", timeZone: null, forumReport: "https://www.battletech.com/forums/index.php?msg=2147404", response: "Reroll Republic. There's no rules for how to use the RATs to make a team." });
assert.deepEqual(ERRATA_PROVENANCE.malloryIrrigationDiscordClarification, { authority: "MetalEd", calendarDate: "27 November 2026", displayedTime: "8:38 PM", timeZone: null, forumReport: "https://www.battletech.com/forums/index.php?msg=2147405", response: "Yes... it should." });
assert.deepEqual(ERRATA_PROVENANCE.malloryTrackForceDiscordClarification, { authority: "MetalEd", calendarDate: "28 November 2026", displayedTime: "12:23 AM", timeZone: null, response: "The Track Force errata is meant to apply to general contract gameplay (more specifically, being up front that people can't abuse the system by contracting above their means). Per p136 in Attacking, Mallory's World has special force breakdowns that are different from the normal force construction for a track. Hence, no, you are not required to break contract for playing Mallory's World in the proscribed manner." });
assert.match(SOURCES.pascagoula, /pp\. 103–107.*Pursuit p\. 172.*Mountains Terrain Table p\. 150.*Alpha Strike terrain p\. 154/);
const trackForceRule = GENERAL_RULES.find(rule => rule.title === "Track Force");
assert.match(trackForceRule.text, /lowest Contract Scale.*Both players use the same Track Scale.*two-thirds.*Temporary Hires.*not Battlefield Support.*escape clause.*break contract/is, "Track Force uses the November 27 official wording");
assert.match(trackForceRule.text, /Scale 1: 3,000 BV \/ 100 PV.*Scale 2: 6,000 BV \/ 200 PV.*Scale 3: 9,000 BV \/ 300 PV/is, "Track Force reports the supported published limits without inventing rounding");
const changingScaleRule = GENERAL_RULES.find(rule => rule.title === "Changing Contract Scale");
assert.match(changingScaleRule.text, /only.*negotiating a new contract.*at least equal to the Track BV or PV limit.*new Scale/is, "Changing Scale uses the November 27 official wording");
assert.match(changingScaleRule.text, /selector configures only the current tactical mission.*does not change campaign Contract Scale.*validate a roster.*contract history/is, "Changing Scale remains a reference and does not create campaign administration");
const voluntaryWithdrawalRule = GENERAL_RULES.find(rule => rule.title === "Voluntary Withdrawal");
assert.match(voluntaryWithdrawalRule.text, /objectives may include.*exiting.*voluntarily withdraw.*home edge.*remove.*from play/is, "shared withdrawal reference preserves objective-authorized exits and voluntary withdrawal");
assert.match(voluntaryWithdrawalRule.text, /outside of earning an objective.*destroyed only for the opponent’s objective adjudication.*actual damage state for repairs/is, "shared withdrawal reference separates objective adjudication from repair condition");
assert.doesNotMatch(voluntaryWithdrawalRule.text, /award.*VP|mark.*destroyed|automatic/i, "shared withdrawal remains reference-only and does not invent automated state changes");
const temporaryHireRule = GENERAL_RULES.find(rule => rule.title === "Temporary Hires and permanent recruitment");
assert.match(temporaryHireRule.text, /Temporary participation.*availability.*eligibility.*quantity.*per-track cost.*force-limit/is, "shared Temporary Hire reference preserves contract-specific participation rules");
assert.match(temporaryHireRule.text, /responsible for repairs.*healing wounds.*replacing battle losses.*same unit type.*Named Pilot may not be assigned/is, "shared Temporary Hire reference preserves p. 29 responsibilities and restrictions");
assert.match(temporaryHireRule.text, /After contract completion.*only if at least one track was successfully completed.*hire in the track force/is, "permanent recruitment uses the corrected timing and successful-track prerequisite");
assert.match(temporaryHireRule.text, /pilot-hiring cost in SP.*named pilot’s SP total or 150 SP, whichever is greater.*standard purchase cost of the unit/is, "permanent recruitment uses the corrected pilot and unit purchase formula");
assert.match(temporaryHireRule.text, /contract-specific permanent-recruitment procedure or price overrides/i, "explicit scenario exceptions override the shared default");
assert.match(temporaryHireRule.ref, /pp\. 29, 32.*official errata/i);
const cripplingDamage = GENERAL_RULES.find(rule => rule.title === "Crippling Damage").text;
assert.match(cripplingDamage, /torso internal structure damage does not count while that location still has front armor/);
assert.match(cripplingDamage, /half starting structure, rounded up/);
assert.match(cripplingDamage, /begins with only 1 structure starts withdrawing as soon as it loses all armor/);
assert.match(cripplingDamage, /all weapons destroyed and no ability to move is considered destroyed/);
const scanning = GENERAL_RULES.find(rule => rule.title === "Scanning").text;
const scanningRange = GENERAL_RULES.find(rule => rule.title === "Scanning range").table;
assert.match(scanning, /BattleTech:.*BattleMechs and vehicle assets.*within 4 hexes and LOS.*Physical Attack Phase.*in place of making a physical attack/i, "BattleTech scanning preserves scanner eligibility, range, LOS, phase, and initial physical-attack replacement");
assert.match(scanning, /End Phase of the following turn.*physical attacks.*may not make weapon attacks/i, "BattleTech scanning preserves its two-turn procedure and second-turn attack restrictions");
assert.match(scanning, /fails if the target is destroyed or out of range.*destroyed units cannot be scanned/i, "BattleTech scanning preserves failure and destroyed-target restrictions");
assert.match(scanning, /Sensor critical hit.*functioning probe/i, "BattleTech scanning preserves the Sensor critical-hit restriction and probe exception");
assert.match(scanning, /probe.*removes the LOS requirement.*weapon and physical attacks.*enemy ECM/i, "BattleTech scanning preserves probe range, LOS, attack, and ECM interactions");
assert.match(scanning, /Alpha Strike:.*within 8 inches and LOS.*Combat Phase/i, "Alpha Strike scanning uses the errata-corrected declaration range");
assert.match(scanning, /may not make a physical attack during the initial turn.*End Phase of the following turn.*may make physical attacks/i, "Alpha Strike scanning preserves its two-turn physical-attack procedure");
assert.match(scanning, /sprinting unit cannot scan.*Fire Control critical hit.*functioning probe/i, "Alpha Strike scanning preserves sprinting and Fire Control restrictions plus the probe exception");
assert.match(scanning, /probe that is not blocked by enemy ECM.*removes the LOS requirement.*Scanning Range Table range.*weapon or physical attacks/i, "Alpha Strike scanning preserves probe range, LOS, attack, and ECM interactions");
assert.deepEqual(scanningRange.headers, ["Scanning Equipment", "BT Range", "AS Range", "LOS Required", "Weapon Attacks on 2nd Turn"]);
assert.deepEqual(scanningRange.rows, [
  ["Default Sensors", "4", "8″", "Yes", "No"],
  ["Light Active Probe (LPRB)", "3", "6″", "No", "Yes"],
  ["Watchdog (WAT)", "3", "6″", "No", "Yes"],
  ["Beagle Active Probe (PRB)", "4", "9″", "No", "Yes"],
  ["Asset with PRB", "4", "N/A", "No", "Yes"],
  ["Clan Active Probe", "5", "N/A", "No", "Yes"],
  ["Bloodhound (BH)", "8", "12″", "No", "Yes"]
], "Scanning Range Table matches Draconis Reach pp. 167–168 with current errata");
for (const trackId of ["recon", "retreat", "strike"]) {
  const track = TRACKS.find(candidate => candidate.id === trackId);
  assert.match(track.special.join(" "), /Scanning: refer to the Scanning rules on page 167/i, track.name + " retains the central shared Scanning reference");
}
const strikeScanning = TRACKS.find(track => track.id === "strike").special.join(" ");
assert.match(strikeScanning, /Buildings may be scanned.*Defender reveals whether it is the headquarters/i, "Strike retains its building scanning and reveal procedure");
assert.match(strikeScanning, /Battle armor and infantry may scan only when adjacent to or inside the building.*may not have attacked/i, "Strike retains its battle armor and infantry scanning restrictions");
const pursuitTrackEnd = TRACKS.find(track => track.id === "pursuit").special.find(rule => rule.startsWith("Track End:"));
assert.match(pursuitTrackEnd, /the Defender has no non-crippled units in play.*End Phase of Turn 10/i, "Pursuit uses the errata-corrected Defender-specific Track End and preserves Turn 10");
assert.doesNotMatch(pursuitTrackEnd, /at least one side/i, "the Attacker having no non-crippled units does not independently end Pursuit");
assert.deepEqual(Object.keys(OPPOSING_FORCE_TABLES).sort(), ["capellan", "draconis-combine", "federated-suns", "hells-horses", "hinterlands-mercenary-pirate", "jade-falcon", "lyran", "mercenary-pirate", "raven-alliance"], "all five Draconis Reach and four Hinterlands OpFor tables are present");
for (const table of Object.values(OPPOSING_FORCE_TABLES)) {
  assert.equal(Object.keys(table.scales).length, 3, table.label + " includes all three scales");
  for (const scale of Object.values(table.scales)) {
    assert.equal(scale.rows.length, 6, table.label + " scale has six 1D6 rows");
    for (const row of scale.rows) assert.ok(row.roll, table.label + " OpFor row has a roll marker");
  }
}
assert.match(OPPOSING_FORCE_TABLES["raven-alliance"].scales["3"].rows[5].primary, /Charger C/);
const opposingForceRow = (faction, scale, roll) => OPPOSING_FORCE_TABLES[faction].scales[String(scale)].rows.find(row => row.roll === roll);
const correctedOpposingForceFields = [
  ["mercenary-pirate", 1, "2", "support", "×2 H-8 Warrior | Hawk Moth II | ×2 Skulker C | ×2 Jump Infantry | ×2 Light Bombing"],
  ["mercenary-pirate", 1, "3", "support", "×2 Vedette (Ultra) | Striker | Light Airstrike | ×2 Light Air Cover"],
  ["mercenary-pirate", 1, "4", "support", "Striker | Patton (Ultra) | Vedette (Ultra) | Heavy Bombing | Light Bombing"],
  ["mercenary-pirate", 2, "1−", "support", "×2 Saracen Mk II Veteran | J. Edgar (LPPC) Veteran | Maxim (BA Factory) Veteran | IS Standard BA Veteran | IS Standard BA Veteran | Sniper | Heavy Bombing | Light Bombing"],
  ["mercenary-pirate", 3, "1−", "support", "×2 Condor (Ultra) Veteran | ×2 J. Edgar (Light PPC) Veteran | Maxim (BA Factory) Veteran | ×2 Skulker C Veteran | ×2 IS Standard BA Veteran | ×2 Jump Infantry Veteran | Long Tom | Sniper | ×4 Light Air Cover"],
  ["mercenary-pirate", 3, "4", "primary", "HEL-4A Helios (4/5) | HUR-WO-R4O Huron Warrior (4/5) | PNT-13K Panther (4/5)"],
  ["mercenary-pirate", 3, "4", "support", "×3 Manticore (XL) | Manticore (HPPC) | ×2 Patton (Ultra) | ×2 Striker | Maxim (Factory BA) | Skulker C | ×2 IS Standard BA | Jump Infantry | Heavy Bombing | ×2 Light Airstrike | ×2 Heavy Air Cover"],
  ["mercenary-pirate", 3, "4", "alternate", "CN10-D Centurion (4/5) | CPLT-C2 Catapult (4/5) | ON2-M Orion (4/5) | MLN-1D Merlin (4/5)"],
  ["mercenary-pirate", 3, "5", "support", "×2 Behemoth (Davion) | ×2 LRM Carrier | ×2 Saracen Mk II | ×3 Motorized Infantry | Sniper | ×2 Heavy Airstrike | Heavy Air Cover | Light Air Cover"],
  ["mercenary-pirate", 3, "6+", "alternate", "FLS-10E Flashman (4/5) | SCP-2N Scorpion (3/4)"],
  ["capellan", 1, "1−", "alternate", "STG-6G Stinger (3/4) | MEB-13 Ebony (3/4)"],
  ["draconis-combine", 1, "1−", "primary", "RJN-301-F Fujin (3/4)"],
  ["draconis-combine", 1, "2", "primary", "HM-1r Hitman (4/5) | SDR-9K Venom (4/5)"],
  ["federated-suns", 1, "2", "support", "×2 Fox Armored Car | Skulker C | IS Standard BA | Light Bombing | Light Airstrike"],
  ["federated-suns", 2, "4", "alternate", "BJ2-O Blackjack (4/5) | CN11-OD Centurion (4/5) | JVN-11B Javelin (4/5)"],
  ["federated-suns", 2, "6+", "support", "Pilum (Arrow IV) Veteran | IS Standard BA Veteran | ×2 Medium | Emplacement Veteran | Pegasus (3058 Upgrade)"],
  ["federated-suns", 3, "3", "alternate", "UCU-F4r Scarecrow (4/5) | RSN-2 Rattlesnake II (4/5) | LGN-2F Legionnaire (4/5) | HSN-10G Hellspawn (4/5)"],
  ["federated-suns", 3, "4", "support", "×2 Manticore (HPPC) | ×2 Patton (XL) | ×2 Striker (Stealth) | J. Edgar Hover Tank (TAG) | Warrior H-7F Attack Helicopter | Pilum (Arrow IV) | ×2 Heavy Bombing | ×3 Light Air Cover"],
  ["raven-alliance", 1, "3", "alternate", "Rifleman IIC 10 (4/5)"],
  ["raven-alliance", 2, "4", "support", "×2 Manticore | ×2 Patton | Strafing | Heavy Airstrike | Heavy Air Cover | Light Air Cover"],
  ["raven-alliance", 2, "5", "support", "×2 Vedette | ×2 Patton | ×2 Motorized Infantry | Heavy Bombing | ×2 Light Airstrike | ×2 Light Air Cover"],
  ["raven-alliance", 3, "3", "support", "×2 Condor | ×2 Vedette | ×4 Vedette | Maxim (BA Factory) | ×2 IS Standard BA | Long Tom | ×2 Sniper | Light Bombing | ×2 Heavy Air Cover"],
  ["raven-alliance", 3, "4", "support", "×2 Vedette | ×2 Patton | ×2 Vedette | ×4 Motorized Infantry | Long Tom | Heavy Bombing | Light Bombing | Heavy Air Cover | Light Air Cover"],
  ["raven-alliance", 3, "5", "support", "×2 LRM Carrier C | ×2 Patton | ×2 SRM Carrier C | ×2 Motorized Infantry | Sniper | Heavy Airstrike | ×2 Heavy Air Cover | ×3 Light Air Cover"],
  ["raven-alliance", 3, "6+", "support", "×2 LRM Carrier Veteran | ×2 Patton Veteran | ×2 Heavy Emplacement Veteran | ×3 Light Emplacement Veteran | Heavy Airstrike | ×2 Light Airstrike | ×2 Heavy Air Cover | Light Air Cover"]
];
for (const [faction, scale, roll, field, expectedValue] of correctedOpposingForceFields) {
  assert.equal(opposingForceRow(faction, scale, roll)[field], expectedValue, `${faction} Scale ${scale} result ${roll} ${field} matches the November 27 correction`);
}
assert.equal(new Set(correctedOpposingForceFields.map(([faction, scale, roll]) => `${faction}:${scale}:${roll}`)).size, 23, "the twelve correction groups cover 23 exact opposing-force rows");
assert.match(NAMED_PILOT_HANDICAP_RULE.text, /no additional BSP.*every 30 handicap BSP or part thereof.*Gunnery skill.*Alpha Strike Skill.*Piloting skill/is, "Named Pilot Handicap replaces added BSP with the corrected paired skill advances");
assert.match(NAMED_PILOT_HANDICAP_RULE.text, /different units.*Gunnery or Alpha Strike Skill may be improved only once.*Piloting may be improved at most twice.*excess advances are lost/is, "Named Pilot Handicap includes the exact per-unit caps and distribution rule");
assert.match(NAMED_PILOT_HANDICAP_RULE.text, /15-BSP handicap grants one of each.*31 BSP grants two of each/is, "Named Pilot Handicap retains the corrected examples");
assert.equal(NAMED_PILOT_HANDICAP_RULE.ref, "Draconis Reach p. 186 · official errata");
for (const track of TRACKS) {
  assert.ok(track.page >= 168 && track.page <= 175, track.name + " has a track page");
  assert.ok(track.setup.length >= 1, track.name + " has setup");
  assert.ok(track.objectives.length >= 1, track.name + " has objectives");
  assert.ok(track.special.length >= 1, track.name + " has track-end or salvage text");
  for (const objective of track.objectives) {
    assert.ok(["attacker", "defender", "both"].includes(objective.side), track.name + " objective side is valid");
    assert.ok(Number.isFinite(objective.vp), track.name + " objective VP is numeric");
  }
}
const raid = TRACKS.find(track => track.id === "objective-raid");
const assault = TRACKS.find(track => track.id === "assault");
assert.match(assault.special.join(" "), /at least one side has no units in play/);
assert.doesNotMatch(assault.special.join(" "), /no ’Mech units in play/);
const breakthrough = TRACKS.find(track => track.id === "breakthrough");
assert.equal(breakthrough.pageRef, "pp. 168–169");
const meetingEngagement = TRACKS.find(track => track.id === "meeting-engagement");
assert.equal(meetingEngagement.pageRef, "pp. 170–171");
const pushback = TRACKS.find(track => track.id === "pushback");
const retreat = TRACKS.find(track => track.id === "retreat");
const strike = TRACKS.find(track => track.id === "strike");
const flank = TRACKS.find(track => track.id === "flank");
assert.match(flank.setup.join(" "), /two veteran Medium Emplacements per Scale.*up to 20 BSP each.*Attacker’s half.*Alpha Strike.*two Gun Trailer \(Ultra\).*30 CF bunkers/is, "Flank preserves emplacement alternatives, placement, the flat AS allocation, and the non-BSP procedure");
assert.match(flank.scaleNotes.join(" "), /BattleTech.*2 at Scale 1.*4 at Scale 2.*6 at Scale 3.*Alpha Strike.*two Gun Trailer \(Ultra\) total.*every supported Scale/is, "Flank distinguishes BT scaling from the flat AS allocation at all three Scales");
assert.doesNotMatch(flank.scaleNotes.join(" "), /^The number of Defender emplacements is two per Scale\.$/, "Flank no longer applies the BT multiplier as a shared system note");
assert.deepEqual(flank.objectives.map(({ id, side, vp }) => [id, side, vp]), [
  ["orders-attacker", "attacker", 50], ["orders-defender", "defender", 50], ["crush", "attacker", 150], ["ramming-speed", "attacker", 150],
  ["cut-off-retreat", "attacker", 150], ["turn-the-tide", "defender", 150], ["fall-back-order", "defender", 150]
], "Flank objectives and VP remain unchanged");
assert.match(pushback.setup.join(" "), /Defender sets up first.*5 hexes \(AS: 10 inches\).*Scale 2\+.*10 hexes \/ 16 inches/i, "Pushback preserves setup order and Scale-dependent distances");
assert.match(pushback.special.join(" "), /shared pool.*take turns selecting one unit at a time.*successfully completed the track chooses first/i, "Pushback preserves alternating salvage with the successful player choosing first");
assert.match(pushback.special.join(" "), /neither side completed.*both completed all objectives.*each side gets its own destroyed or crippled units returned/i, "Pushback preserves both salvage exceptions");
assert.equal(retreat.pageRef, "pp. 174–175", "Retreat uses its complete source-page range");
assert.match(strike.special.join(" "), /shared pool.*take turns selecting one unit at a time.*successfully completed the track chooses first/i, "Strike preserves alternating salvage with the successful player choosing first");
assert.match(strike.special.join(" "), /neither side completed.*both completed all objectives.*each side gets its own destroyed or crippled units returned/i, "Strike preserves both salvage exceptions");
assert.deepEqual(pushback.objectives.map(({ id, side, vp }) => [id, side, vp]), [
  ["orders-attacker", "attacker", 50], ["orders-defender", "defender", 50], ["push", "attacker", 200], ["crush", "attacker", 400],
  ["gutted", "attacker", 150], ["advance-to-rear", "defender", 200], ["make-them-hurt", "defender", 400], ["lead-to-victory", "defender", 150]
], "Pushback objectives and VP remain unchanged");
assert.deepEqual(retreat.objectives.map(({ id, side, vp }) => [id, side, vp]), [
  ["orders-attacker", "attacker", 50], ["orders-defender", "defender", 50], ["identify-weaknesses", "attacker", 200],
  ["hammer", "both", 100], ["gauntlet", "defender", 200]
], "Retreat objectives and VP remain unchanged");
assert.deepEqual(strike.objectives.map(({ id, side, vp }) => [id, side, vp]), [
  ["orders-attacker", "attacker", 50], ["orders-defender", "defender", 50], ["identify-destroy", "attacker", 200],
  ["rough-up-place", "both", 100], ["seek-destroy", "defender", 200]
], "Strike objectives and VP remain unchanged");
assert.ok(raid.objectives.some(objective => objective.repeatable), "Objective Raid includes repeatable objectives");
assert.equal(raid.objectives.filter(objective => objective.repeatable).length, 2);
assert.match(raid.setup.join(" "), /two Medium objective buildings/, "standard Objective Raid retains its building setup");
assert.match(raid.setup.join(" "), /battlefield center/, "standard Objective Raid retains its center-area placement");
assert.match(raid.special.join(" "), /Turn 12/, "standard Objective Raid retains its 12-turn limit");
assert.match(raid.setup.join(" "), /indestructible/, "standard Objective Raid retains its building durability rule");
assert.match(raid.special.join(" "), /Light\/SZ 1 carries 1.*Medium\/SZ 2 carries 2.*Heavy\/SZ 3 carries 3.*Assault\/SZ 4 carries 4/is, "Objective Raid preserves the printed weight-class and AS Size capacities");
assert.match(raid.special.join(" "), /cargo tonnage divided by 5 tons, rounded down.*CT divided by 3, rounded down/is, "Objective Raid preserves both printed cargo-space formulas");
assert.deepEqual(raid.provisionalRules, OBJECTIVE_RAID_PROVISIONAL_RULES);
assert.match(OBJECTIVE_RAID_PROVISIONAL_RULES[0], /greater of the standard component capacity and the dedicated cargo-space capacity.*do not add/i, "Objective Raid retains the greater-of-two interpretation as a narrow provisional rule");
assert.doesNotMatch(raid.special.join(" "), /Pending clarification|greater of|do not add/i, "Objective Raid keeps the printed formulas outside the provisional notice");
assert.match(raid.special.join(" "), /one component per hand actuator.*subsequent Movement Phase.*Mechanized Infantry must dismount.*Infantry cannot carry.*asset vehicle can carry one component.*loses 1 MP.*reduce.*movement.*PSR.*does not drop components.*does not affect attacks/is, "Objective Raid preserves loading, transfer, asset, movement, jump, and attack procedures");
const recon = TRACKS.find(track => track.id === "recon");
assert.match(recon.setup.join(" "), /50 percent.*including assets.*occupy hexes fully within the half of the play area closest to the Attacker’s home edge/i, "Recon Defender deployment requires fully enclosed hexes in the Attacker-side half");
const reconDeny = recon.objectives.find(objective => objective.id === "deny");
assert.deepEqual(reconDeny.vpOptions, [50, 100, 200, 300], "Deny retains the source's printed VP range");
assert.match(reconDeny.text, /not met by the end of Turn 8.*withdrawing from their home edge before Turn 8.*Scanned and Destroyed/i, "Recon Deny retains Turn 8 timing and the Defender withdrawal penalty");
assert.doesNotMatch(reconDeny.text, /select the applicable value/i, "Recon Deny no longer instructs the player to select a manual VP value");
const pascagoula = HOT_SPOTS.find(item => item.id === "pascagoula");
assert.equal(pascagoula.tracks[0].trackId, "objective-raid", "Pascagoula Track 1 uses Objective Raid");
assert.equal(pascagoula.tracks[0].displayName, "Gem Convoy Raid", "Pascagoula Track 1 exposes its tactical title");
assert.equal(pascagoula.tracks[1].outcomes["jewel-thieves"].trackId, "pursuit", "Pascagoula Track 2 remains Pursuit");
const pascagoulaVariant = pascagoula.tracks[0].variant;
assert.equal(pascagoulaVariant.displayName, "Gem Convoy Raid", "Pascagoula Track 1 exposes the scenario title in its variant card");
assert.equal(pascagoulaVariant.type, "Modified Objective Raid", "Pascagoula Track 1 identifies the modified track type");
assert.deepEqual(pascagoula.sides.map(side => [side.name, side.faction]), [["Jewel Thieves", "Mercenary"], ["Ranger Raiders", "Mercenary"]], "both Pascagoula participating forces are Mercenary");
assert.match(pascagoula.contractReference.summary.join(" "), /145202A.*Oyabun Jamal Matsumoto.*145202B.*Colonel Kenneth Ramaley.*three months/i);
assert.match(pascagoula.contractReference.progression.join(" "), /No repairs or ammunition reloading.*purchases cannot be made between tracks.*one Draconis Combine faction purchase.*one Federated Suns faction purchase/i);
assert.match(pascagoula.contractReference.victory.join(" "), /successfully complete both tracks.*does not equate/i);
assert.match(pascagoulaVariant.setup.join(" "), /Mines #1.*Scales 2–3/);
assert.match(pascagoulaVariant.setup.join(" "), /four Ryu Heavy Transport WiGEs/);
assert.match(pascagoulaVariant.setup.join(" "), /Vedette Medium Tank BSP asset cards/);
assert.doesNotMatch(pascagoulaVariant.setup.join(" "), /two Medium objective buildings|height 1|battlefield center|indestructible/);
assert.deepEqual(pascagoulaVariant.provisionalRules, [...PASCAGOULA_PROVISIONAL_RULES, ...OBJECTIVE_RAID_PROVISIONAL_RULES], "Pascagoula keeps its own extraction interpretation and the inherited Objective Raid capacity interpretation");
assert.match(pascagoulaVariant.scaleNotesByScale["1"].join(" "), /Mines #1/);
assert.match(pascagoulaVariant.scaleNotesByScale["2"].join(" "), /Mines #1 and Mines #2.*Daimyo DMO-5K.*Dragon DRG-5Nr/);
assert.match(pascagoulaVariant.scaleNotesByScale["3"].join(" "), /Mines #1 and Mines #2.*Daimyo DMO-5K.*Dragon DRG-5Nr.*Nova Cat T/);
assert.doesNotMatch(pascagoulaVariant.scaleNotesByScale["3"].join(" "), /additional mapsheets|Mountains Terrain table/i, "Scale 3 uses only the two designated Mines mapsheets");
assert.match(pascagoulaVariant.setupDetails.join(" "), /Chimera CHA-2K and Jenner JR7-C2/);
assert.match(pascagoulaVariant.setupDetails.join(" "), /Gunnery 3 \/ Piloting 4/);
assert.match(pascagoulaVariant.setupDetails.join(" "), /opposite the Defender’s home edge/);
assert.match(pascagoulaVariant.setupDetails.join(" "), /Defender selects a short edge/);
assert.doesNotMatch(pascagoulaVariant.special.join(" "), /agreed table interpretation|working interpretation|internal finding/i);
assert.match(pascagoulaVariant.special.join(" "), /one component per functioning hand actuator per turn/);
assert.match(pascagoulaVariant.special.join(" "), /transfer one carried component/);
assert.match(pascagoulaVariant.special.join(" "), /removed from play and cannot return/);
assert.match(PASCAGOULA_SPECIAL_VICTORY_RULE, /scenario-specific Track 1 victory conditions.*tactical winner.*instead of.*Objective Raid VP comparison.*do not infer successful-track completion.*combat pay.*contract victory/i);
assert.match(pascagoulaVariant.special.join(" "), /Provisional convoy-extraction interpretation.*all surviving Ryus.*at least one Ryu.*every opposing unit.*flee or be destroyed/i);
assert.match(pascagoulaVariant.special.join(" "), /damage and ammunition expenditure carry over/);
assert.match(pascagoulaVariant.objectiveOverrides["orders-defender"].text, /mobile Ryu/);
assert.equal(pascagoulaVariant.objectiveOverrides["grab-stuff"].name, "Grab the Stuff");
assert.match(pascagoulaVariant.objectiveOverrides["grab-stuff"].text, /extracted from a Ryu/);
assert.equal(pascagoulaVariant.objectiveOverrides["pay-for-that"].name, "You Must Pay for That");
assert.match(pascagoulaVariant.objectiveOverrides["pay-for-that"].text, /qualifying non-asset Attacker unit/);
assert.equal(pascagoulaVariant.commandComplications.rows.length, 6, "Pascagoula exposes all six Command Complications results");
assert.equal(pascagoulaVariant.commandComplications, PASCAGOULA_COMMAND_COMPLICATIONS);
assert.deepEqual(pascagoulaVariant.commandComplications.rows.map(row => row.name), ["No Complication", "Shifting Sand", "Ash Fall", "Volcanic Eruptions", "Crevasse", "Increased Repair Costs"]);
assert.match(pascagoulaVariant.commandComplications.rows[1].text, /40\+ ton units/);
assert.match(pascagoulaVariant.commandComplications.rows[2].text, /direct and pulse energy/i);
assert.deepEqual(
  pascagoulaVariant.commandComplications.rows.slice(1, 3).map(row => [row.name, row.effectScope, row.effectId]),
  [
    ["Shifting Sand", "shared-battlefield", "pascagoula-shifting-sand"],
    ["Ash Fall", "shared-battlefield", "pascagoula-ash-fall"]
  ],
  "Pascagoula battlefield-wide effects have stable identities for shared presentation"
);
assert.equal(pascagoulaVariant.commandComplications.rows.slice(3).every(row => row.effectScope === undefined && row.effectId === undefined), true, "Pascagoula player-specific effects remain independent");
const pascagoulaComplicationRows = Object.fromEntries(PASCAGOULA_COMMAND_COMPLICATIONS.rows.map(row => [row.name, row]));
const jewel = { id: "jewel-thieves", name: "Jewel Thieves" };
const ranger = { id: "ranger-raiders", name: "Ranger Raiders" };
const groupPascagoulaEffects = entries => groupComplicationEffectEntries(entries.map(([name, side]) => ({ row: pascagoulaComplicationRows[name], side })));
for (const sharedName of ["Shifting Sand", "Ash Fall"]) {
  assert.equal(groupPascagoulaEffects([[sharedName, jewel]]).length, 1, sharedName + " displays once when selected only for Jewel Thieves");
  assert.equal(groupPascagoulaEffects([[sharedName, ranger]]).length, 1, sharedName + " displays once when selected only for Ranger Raiders");
  const both = groupPascagoulaEffects([[sharedName, jewel], [sharedName, ranger]]);
  assert.equal(both.length, 1, sharedName + " displays once when both players select it");
  assert.deepEqual(both[0].sides.map(side => side.id), ["jewel-thieves", "ranger-raiders"], sharedName + " preserves both recorded selections");
  assert.equal(groupPascagoulaEffects([[sharedName, jewel]]).length, 1, "removing one duplicate " + sharedName + " selection leaves the shared effect active");
  assert.equal(groupPascagoulaEffects([]).length, 0, "removing both " + sharedName + " selections removes the shared effect");
}
assert.equal(groupPascagoulaEffects([["Shifting Sand", jewel], ["Ash Fall", ranger]]).length, 2, "different shared Pascagoula effects each display once");
for (const playerSpecificName of ["Volcanic Eruptions", "Crevasse", "Increased Repair Costs"]) {
  const both = groupPascagoulaEffects([[playerSpecificName, jewel], [playerSpecificName, ranger]]);
  assert.equal(both.length, 2, playerSpecificName + " remains separate for both players");
  assert.equal(both.every(effect => effect.shared === false), true, playerSpecificName + " is not treated as a shared battlefield effect");
}
assert.equal(groupPascagoulaEffects([["Ash Fall", jewel], ["Ash Fall", ranger], ["Crevasse", jewel]]).length, 2, "mixed shared and player-specific effects preserve one card for each actual effect");
assert.equal(groupPascagoulaEffects([["Shifting Sand", jewel]]).length, 1, "a shared effect remains active alongside an omitted No Complication result");
assert.equal(groupPascagoulaEffects([]).length, 0, "No Complication selections produce no active effect cards");
const daharSandstorm = DAHAR_COMMAND_COMPLICATIONS.rows.find(row => row.name === "Sandstorm");
assert.equal(groupComplicationEffectEntries([{ row: daharSandstorm, side: jewel, sharedEffectId: "dahar::Sandstorm" }, { row: daharSandstorm, side: ranger, sharedEffectId: "dahar::Sandstorm" }]).length, 1, "Dahar shared environmental effects remain deduplicated");
const leBlancSandstorm = LE_BLANC_COMMAND_COMPLICATIONS.rows.find(row => row.name === "Unexpected Sandstorm");
assert.equal(groupComplicationEffectEntries([{ row: leBlancSandstorm, side: jewel, sharedEffectId: "le-blanc::Unexpected Sandstorm" }, { row: leBlancSandstorm, side: ranger, sharedEffectId: "le-blanc::Unexpected Sandstorm" }]).length, 1, "Le Blanc shared sandstorm remains deduplicated");
const lucerneRain = LUCERNE_COMMAND_COMPLICATIONS.rows.find(row => row.name === "Heavy Rainfall");
const lucerneSwarms = LUCERNE_COMMAND_COMPLICATIONS.rows.find(row => row.name === "Voracious Reptile Swarms");
assert.equal(groupComplicationEffectEntries([{ row: lucerneRain, side: jewel, sharedEffectId: "lucerne::Heavy Rainfall" }, { row: lucerneRain, side: ranger, sharedEffectId: "lucerne::Heavy Rainfall" }]).length, 1, "Lucerne shared weather remains deduplicated");
assert.equal(groupComplicationEffectEntries([{ row: lucerneSwarms, side: jewel }, { row: lucerneSwarms, side: ranger }]).length, 2, "Lucerne player-specific reptile swarms remain independently additive");
assert.match(pascagoulaVariant.commandComplications.rows[3].text, /ending the Movement Phase/);
assert.match(pascagoulaVariant.commandComplications.rows[4].text, /delayed one turn/);
assert.match(pascagoulaVariant.commandComplications.rows[5].text, /additional 50 percent/);
assert.match(pascagoulaVariant.commandComplications.note, /each player’s complication separately.*Independent Command Rights \(\+0\)/i);
assert.deepEqual(pascagoulaVariant.sourceRefs, ["Draconis Reach pp. 103–107", "Objective Raid p. 171", "Campaign withdrawal and exit rules p. 31", "Command complications procedure p. 30", "Current Draconis Reach master errata"]);
assert.equal(MISSION_OPFOR_OVERRIDES.pascagoula["jewel-thieves"].scales["1"].primary, "Chimera CHA-2K (3/4) | Jenner JR7-C2 (3/4)");
assert.match(MISSION_OPFOR_OVERRIDES.pascagoula["jewel-thieves"].scales["2"].primary, /Daimyo DMO-5K.*Dragon DRG-5Nr/);
assert.match(MISSION_OPFOR_OVERRIDES.pascagoula["jewel-thieves"].scales["3"].primary, /Nova Cat T/);
assert.deepEqual(PASCAGOULA_MOUNTAINS_MAPSHEETS.map(row => row[1]), ["Foothills #1", "Foothills #2", "Washout #1", "Washout #2", "Mines #1", "Mines #2"]);
assert.equal(PASCAGOULA_PROVISIONAL_RULES.length, 2);
assert.match(PASCAGOULA_PROVISIONAL_RULES.join(" "), /all surviving Ryus.*at least one Ryu.*relationship.*tactical victory.*successful-track completion.*remains unresolved/i);
assert.doesNotMatch(PASCAGOULA_PROVISIONAL_RULES.join(" "), /tactical victory.*determined.*not by.*VP total/i, "Pascagoula tactical-victory precedence is no longer amber");

const jewelDefender = pascagoula.tracks[1].outcomes["jewel-thieves"];
const rangerDefender = pascagoula.tracks[1].outcomes["ranger-raiders"];
assert.deepEqual([jewelDefender.attacker, jewelDefender.defender], ["ranger-raiders", "jewel-thieves"], "Jewel victory makes Jewel Thieves the Track 2 Defender");
assert.deepEqual([rangerDefender.attacker, rangerDefender.defender], ["jewel-thieves", "ranger-raiders"], "Ranger victory makes Ranger Raiders the Track 2 Defender");
for (const outcome of [jewelDefender, rangerDefender]) {
  assert.equal(outcome.variant.commandComplications, PASCAGOULA_COMMAND_COMPLICATIONS);
  assert.deepEqual(outcome.variant.referenceTables[0].rows, PASCAGOULA_MOUNTAINS_MAPSHEETS);
  assert.match(outcome.variant.setupDetails.join(" "), /damage and ammunition expenditure carry over.*No repairs, ammunition reloading, or purchases/i);
  assert.match(outcome.variant.setupDetails.join(" "), /standard Pursuit footprint.*Mountains Terrain table.*at least half.*hills/i);
}
assert.match(jewelDefender.variant.setupDetails.join(" "), /Jewel Thieves \(Defender\).*own Scale-based force.*surviving Ryu.*Ranger Raiders \(Attacker\).*surviving Fifth Ghost/i);
assert.match(jewelDefender.variant.defenderExtractionText, /Defender home edge/);
assert.match(rangerDefender.variant.setupDetails.join(" "), /Ranger Raiders \(Defender\).*surviving force from Track 1.*captured Ryu/i);
assert.match(rangerDefender.variant.setupDetails.join(" "), /Mule DropShip.*5 hexes.*10 inches.*central hex plus all six adjacent.*6-inch AOE.*Gunnery 4 \/ Piloting 5.*within 2 inches/i);
assert.match(rangerDefender.variant.defenderExtractionText, /Mule.*removed from play/);
const leBlanc = HOT_SPOTS.find(item => item.id === "le-blanc");
assert.equal(leBlanc.tracks[0].trackId, "objective-raid", "Le Blanc Track 1 remains an Objective Raid variant");
assert.equal(leBlanc.tracks[0].displayName, "Objective Raid · Wreck the Place");
const leBlancVariant = leBlanc.tracks[0].variant;
assert.equal(leBlancVariant.displayName, "Objective Raid · Wreck the Place");
assert.deepEqual(leBlancVariant.provisionalRules, [], "Le Blanc’s Wreck the Place replacement does not show the inapplicable standard component-capacity ambiguity");
assert.equal(leBlancVariant.objectiveOverrides["grab-stuff"].name, "Wreck the Place");
assert.equal(leBlancVariant.objectiveOverrides["grab-stuff"].vp, 50);
assert.match(leBlancVariant.objectiveOverrides["grab-stuff"].text, /Each medium objective building destroyed by the Attacker/);
assert.doesNotMatch(leBlancVariant.setup.join(" "), /indestructible/);
assert.match(leBlancVariant.setup.join(" "), /destructible/);
assert.match(leBlancVariant.special.join(" "), /immobile/);
assert.match(leBlancVariant.special.join(" "), /30 damage \(AS: 4 damage\)/);
assert.doesNotMatch(leBlancVariant.special.join(" "), /component|grab and load|carrying reduces/i);
assert.equal(leBlanc.source, "Draconis Reach pp. 86–89");
assert.equal(leBlanc.campaignState, undefined, "Le Blanc has no player-facing campaign record");
assert.ok(leBlanc.contractReference, "Le Blanc exposes a collapsed contract reference");
assert.deepEqual(leBlanc.tracks[1].previousOutcomeOptions.map(option => option.value), ["yes", "no"]);
assert.equal(leBlanc.tracks[1].outcomes.yes.trackId, "strike");
assert.deepEqual([leBlanc.tracks[1].outcomes.yes.attacker, leBlanc.tracks[1].outcomes.yes.defender], ["draconis-combine", "federated-suns"]);
assert.equal(leBlanc.tracks[1].outcomes.no.trackId, "retreat");
assert.deepEqual([leBlanc.tracks[1].outcomes.no.attacker, leBlanc.tracks[1].outcomes.no.defender], ["federated-suns", "draconis-combine"]);
for (const variant of [leBlancVariant, leBlanc.tracks[1].outcomes.yes.variant, leBlanc.tracks[1].outcomes.no.variant]) {
  assert.equal(variant.commandComplications, LE_BLANC_COMMAND_COMPLICATIONS);
  assert.equal(variant.temporaryHires, LE_BLANC_TEMPORARY_HIRES);
  assert.deepEqual(variant.referenceTables[0].rows, LE_BLANC_MAPSHEET_TABLE);
  assert.match(variant.setupDetails.join(" "), /MapPack: City|City mapsheet/i);
  assert.match(variant.special.join(" "), /Successful track completion.*complete at least one objective.*more objective VP.*Equal VP/i);
  assert.match(variant.sourceRefs.join(" "), /pp\. 86–89.*pp\. 26, 29.*p\. 154/i);
}
assert.match(leBlanc.tracks[1].outcomes.yes.variant.special.join(" "), /Turn 10 \(Turn 8 in Alpha Strike\)/);
assert.match(leBlanc.tracks[1].outcomes.no.variant.special.join(" "), /after the end of Turn 10/);
assert.deepEqual(LE_BLANC_MAPSHEET_TABLE.map(row => row[1]), ["Corporate Campus", "Business District", "Family Quarters", "Shopping District"]);
assert.ok(LE_BLANC_MAPSHEET_TABLE.every(row => row[2] === "MapPack: City"));
assert.deepEqual(LE_BLANC_TEMPORARY_HIRES.map(hire => [hire.name, hire.unit, hire.bv, hire.pv]), [
  ["Weeper", "Lament LMT-2R", "1,999", "43"],
  ["Kyodai", "Hitotsume Kozo HKZ-1F", "1,998", "42"]
]);
assert.match(LE_BLANC_TEMPORARY_HIRES[1].abilities, /Melee Specialist/);
assert.match(LE_BLANC_TEMPORARY_HIRES[1].restriction, /Mercenary.*Operation Sundown/);
assert.equal(LE_BLANC_COMMAND_COMPLICATIONS.rows.length, 6);
assert.match(LE_BLANC_COMMAND_COMPLICATIONS.provenance, /NCKestrel.*Discord.*25 November 2026.*both Month 3 tracks.*not published master errata/i);
assert.deepEqual(LE_BLANC_COMMAND_COMPLICATIONS.rows.map(row => row.roll), ["1–3", "4", "5", "6", "7", "8+"]);
assert.match(LE_BLANC_COMMAND_COMPLICATIONS.rows[1].text, /25 SP.*Run\/Flank.*MV −2.*assets lose 1 MP/);
assert.match(LE_BLANC_COMMAND_COMPLICATIONS.rows[2].text, /half ammunition.*after Turn 3.*ENE/);
assert.match(LE_BLANC_COMMAND_COMPLICATIONS.rows[4].text, /Battlefield-wide.*medium range.*long range/);
assert.match(LE_BLANC_PARTISAN_PACKAGES.defender.join(" "), /2 × Scale MG Nest.*CF 10.*CF 3.*1\/1\/0/);
assert.match(LE_BLANC_PARTISAN_PACKAGES.attacker.join(" "), /Motorized Conventional Infantry.*Galleon GAL-100/);
assert.equal(LE_BLANC_PROVISIONAL_RULES.length, 2);
assert.doesNotMatch(LE_BLANC_PROVISIONAL_RULES.join(" "), /LEBLANC-AMB|both Le Blanc tracks/i);
assert.match(LE_BLANC_TEMPORARY_HIRE_REFERENCE, /below 2,000 BV per Scale or 80 PV per Scale.*resulting force below the Scale limit.*two-thirds.*next track.*Temporary Hires count.*Battlefield Support does not.*escape clause/is, "Le Blanc separates established general eligibility, availability, and corrected Track Force rules");
assert.match(LE_BLANC_TEMPORARY_HIRE_REFERENCE, /BattleTech thresholds coincide.*Alpha Strike.*two-thirds of 100\/200\/300 PV.*no rounding rule is printed/is, "Le Blanc preserves the system-specific threshold distinction without inventing AS rounding");
assert.match(LE_BLANC_PROVISIONAL_RULES[0], /subsequent-track hiring permission overrides the general Temporary Hire eligibility thresholds on p\. 29/i, "Le Blanc narrows the remaining ambiguity to subsequent-track eligibility");
assert.doesNotMatch(LE_BLANC_PROVISIONAL_RULES[0], /availability, eligibility, force limits, costs, repairs, and replacement/i, "Le Blanc no longer marks established rules broadly provisional");
for (const variant of [leBlancVariant, leBlanc.tracks[1].outcomes.yes.variant, leBlanc.tracks[1].outcomes.no.variant]) assert.equal(variant.temporaryHireNote, LE_BLANC_TEMPORARY_HIRE_REFERENCE, "every Le Blanc track displays the established Temporary Hire reference");
for (const [rights, modifier] of [["independent", 0], ["liaison", 1], ["house", 2], ["integrated", 3]]) {
  assert.equal(resolveLeBlancComplications({ initial: 1 }, rights).modifier, modifier);
}
assert.deepEqual(resolveLeBlancComplications({ initial: 6, secondaryOne: 1, secondaryTwo: 2 }, "house").effects, [4], "modified secondary no-complication and direct effect resolve correctly");
assert.deepEqual(resolveLeBlancComplications({ initial: 5, secondaryOne: 3, secondaryTwo: 3 }, "integrated").effects, [6], "duplicate secondary effects apply once");
assert.deepEqual(resolveLeBlancComplications({ initial: 5, secondaryOne: 4, secondaryTwo: 5 }, "integrated").effects, [7], "secondary Roll Twice is ignored");
assert.equal(resolveLeBlancComplications({ initial: 5, secondaryOne: 5, secondaryTwo: 6 }, "integrated").effects.length, 0, "secondary 8+ results do not recurse");
const newIvaarsen = HOT_SPOTS.find(item => item.id === "new-ivaarsen");
assert.deepEqual(newIvaarsen.tracks.map(track => [track.sequence, track.trackId, track.attacker, track.defender]), [
  [1, "strike", "stephensons", "isf"],
  [2, "meeting-engagement", "stephensons", "isf"],
  [3, "assault", "isf", "stephensons"]
], "New Ivaarsen retains its source track order and roles");
assert.equal(newIvaarsen.campaignState, undefined, "New Ivaarsen does not expose obsolete cross-track campaign bookkeeping");
assert.deepEqual(newIvaarsen.sides.map(side => side.faction), ["Mercenary", "Mercenary"], "both New Ivaarsen participants are Mercenary");
assert.deepEqual(newIvaarsen.tracks.map(track => track.variant.sourceRefs[0]), ["Draconis Reach pp. 99–102", "Draconis Reach pp. 99–102", "Draconis Reach pp. 99–102"]);
assert.equal(NEW_IVAARSEN_LIGHT_URBAN_MAPSHEETS.length, 6, "New Ivaarsen includes all Light Urban Table 7 results");
assert.equal(NEW_IVAARSEN_RYUKEN_SUPPORT.length, 6, "New Ivaarsen includes the complete Ryuken support table");
assert.deepEqual(NEW_IVAARSEN_CHARACTERS.map(character => [character.name, character.unit, character.bv, character.pv]), [["Sir Duncan Atterton", "Sentry SNT-W5", "1,143", "27"], ["Siona Stephenson", "Gunsmith CH-11NG", "1,465", "36"]]);
assert.equal(NEW_IVAARSEN_COMMAND_COMPLICATIONS.rows.length, 12, "both force-specific complication tables are complete");
assert.equal(NEW_IVAARSEN_COMMAND_COMPLICATIONS.separateBySide, true);
assert.deepEqual(NEW_IVAARSEN_COMMAND_COMPLICATIONS.groups.map(group => [group.sideId, group.title]), [["stephensons", "Stephensons · Liaison Command (+1)"], ["isf", "ISF · House Command (+2)"]]);
assert.match(NEW_IVAARSEN_COMMAND_COMPLICATIONS.rows.find(row => row.name === "Falling Damage").text, /random BattleMech.*falling damage.*Add 2/s);
assert.match(NEW_IVAARSEN_COMMAND_COMPLICATIONS.rows.find(row => row.name === "Long Tom Support").text, /two Long Tom Artillery Support Attacks per Scale/);
assert.match(NEW_IVAARSEN_COMMAND_COMPLICATIONS.rows.find(row => row.name === "Mechanized Infantry Support").text, /two BSP Mechanized Infantry Platoons per Scale/);
assert.match(NEW_IVAARSEN_COMMAND_COMPLICATIONS.rows.find(row => row.name === "Striker Support").text, /one BSP Striker Light Tank per Scale/);
assert.match(newIvaarsen.contractReference.summary.join(" "), /100 percent \(13\)/, "the Guerrilla Suppression salvage erratum is incorporated");
for (const sequence of newIvaarsen.tracks) {
  const standard = TRACKS.find(track => track.id === sequence.trackId);
  for (const role of ["attacker", "defender"]) {
    const maximum = standard.objectives.filter(objective => objective.side === role || objective.side === "both").reduce((sum, objective) => sum + objective.vp * (objective.maxCount || 1), 0);
    assert.equal(maximum, 350, "New Ivaarsen " + standard.name + " preserves the 350 VP " + role + " maximum");
  }
}
const app = fs.readFileSync(new URL("../dist/hot-spots/app.mjs", import.meta.url), "utf8");
const html = fs.readFileSync(new URL("../dist/hot-spots/index.html", import.meta.url), "utf8");
const css = fs.readFileSync(new URL("../dist/hot-spots/styles.css", import.meta.url), "utf8");
assert.match(app, /clarification-provenance[\s\S]*table\.provenance/, "Le Blanc clarification provenance is presented with the applicable complication setup");
assert.match(html, /Le Blanc clarification:[\s\S]*NCKestrel[\s\S]*25 November 2026[\s\S]*both Month 3 tracks[\s\S]*not published master errata/i);
const data = fs.readFileSync(new URL("../dist/hot-spots/data.mjs", import.meta.url), "utf8");
const coreHtml = fs.readFileSync(new URL("../dist/index.html", import.meta.url), "utf8");
const coreCss = fs.readFileSync(new URL("../dist/styles.css", import.meta.url), "utf8");
assert.ok(app.includes('referenceTrack.pageRef || "p. " + referenceTrack.page'), "mission heading and citation use the complete pageRef metadata");
assert.ok(app.includes('track.pageRef || "p. " + track.page'), "objective tracker uses the complete pageRef metadata");
assert.ok(app.includes("roleChoiceHint"), "role choice hints can describe source-specific role selection");
for (const term of ["progress", "vpSelections", "data-mode", "resetTrack", "window.confirm", "Attacker only", "Defender only", "Both sides"]) {
  assert.ok((app + html).includes(term), term + " tracking behavior is present");
}
for (const term of ["contract-list", "hot-spot-track-select", "hot-spot-side-select", "winner-controls", "winnerSelections", "resultSelections", "FACTION_COLORS", "applyFactionTheme", "--faction-color", "color-mix", "taking-one-for-team", "opfor-display", "OPPOSING_FORCE_TABLES", "Your 1D6 roll"]) {
  assert.ok((app + html + css + fs.readFileSync(new URL("../dist/hot-spots/data.mjs", import.meta.url), "utf8")).includes(term), term + " Hot Spot setup behavior is present");
}
for (const term of ["option-toggle", "opfor-card", "opfor-force-grid"]) {
  assert.ok(css.includes(term), term + " OpFor styling is present");
}
const renderOpForSource = app.slice(app.indexOf("function renderOpFor()"), app.indexOf("function renderHotSpotSetup()"));
const gladiatorGeneratorSource = app.slice(app.indexOf("function renderGladiatorGenerator"), app.indexOf("function renderOpFor()"));
assert.match(renderOpForSource, /NAMED_PILOT_HANDICAP_RULE\.title[\s\S]*NAMED_PILOT_HANDICAP_RULE\.text[\s\S]*NAMED_PILOT_HANDICAP_RULE\.ref/, "generic generated-opposition cards display the corrected Named Pilot Handicap reference and provenance");
assert.match(renderOpForSource, /opfor-note[^\n]*NAMED_PILOT_HANDICAP_RULE/, "Named Pilot Handicap uses confirmed reference styling rather than provisional amber styling");
assert.doesNotMatch(gladiatorGeneratorSource, /NAMED_PILOT_HANDICAP_RULE/, "Game Worlds solo and team generators retain their replacement procedures without generic handicap mechanics");
assert.doesNotMatch(app, /data-named-pilot-handicap|handicapBsp|calculateNamedPilotHandicap|pilotImprovementState/, "Named Pilot Handicap remains reference-only with no calculator or persistent pilot administration");
assert.ok(app.includes("Number(completed) * getVp(display, side)"), "repeatable objective counters and scenario overrides feed the VP total");
assert.ok(app.includes("const objectives = variant?.objectives || track.objectives"), "variant-specific objectives feed the live VP total");
assert.ok(app.includes("const objectives = variant?.objectives || track?.objectives || []"), "variant-specific objectives render in the live tracker");
assert.ok(app.includes("display.vp + \" VP\""), "scenario objective overrides feed the VP badge");
assert.ok(app.includes("renderReferenceObjectives") && css.includes("objective-reference-group") && css.includes("reference-objective-subhead"), "reference objectives group Orders with side subheadings");
assert.ok(app.includes('state.mode = button.dataset.mode') && app.includes('document.body.dataset.mode = state.mode'), "attacker/defender/both tracking views are wired");
assert.ok(app.includes('$("#attacker-bar").style.width') && app.includes('$("#defender-bar").style.width'), "live score comparison bars update from current totals");
assert.ok(app.includes('data-action=\"increment\"') && app.includes('data-action=\"decrement\"'), "repeatable component/VP objectives expose counters");
for (const term of ["referenceTrack", "scaleNotesFor", "scaleNotesByScale", "sourceReferenceText", "displayObjective", "renderCommandComplications", "commandComplications", "objectiveOverrides", "Gem Convoy Raid", "Modified Objective Raid", "one component per functioning hand actuator per turn", "removed from play and cannot return", "PASCAGOULA_SPECIAL_VICTORY_RULE"]) {
  assert.ok((app + data).includes(term), term + " Pascagoula variant behavior is present");
}
for (const term of ["pascagoulaExtractionKey", "pascagoulaObjectiveSuppressed", "data-pascagoula-ryu-extracted", "Defender scoring prerequisite", "selectedWinner(1) || \"unresolved\""]) assert.ok(app.includes(term), term + " Pascagoula branch scoring behavior is present");
assert.match(app, /row\.effectScope === "shared-battlefield"/, "shared battlefield complications use explicit scope metadata rather than display text");
assert.match(app, /data-complication-effect=.*effect\.effectId/, "shared complication cards retain the stable effect identity");
assert.match(app, /Shared battlefield condition/, "shared Pascagoula cards are identified as battlefield conditions");
assert.match(app, /displayedCount = groupComplicationEffectEntries\(activeCount\)\.length/, "collapsed complication summaries count grouped effects rather than raw selections");
assert.match(app, /objective\.id !== "orders-defender"/, "Pascagoula extraction suppresses only non-Orders Defender objectives");
assert.match(app, /pascagoulaObjectiveSuppressed\(objective, side\).*return 0/s, "effective Defender VP is zero before extraction");
assert.match(app, /state\.tacticalInputs\[pascagoulaExtractionKey\(\)\] = input\.checked/, "the Ryu extraction checkbox updates scoring immediately");
assert.match(app, /trackOne && selectedSideId === "ranger-raiders"/, "playing Ranger Raiders uses the mandatory Fifth Ghost roster only in Track 1");
for (const term of ["renderNewIvaarsenSetupInputs", "newIvaarsenCharacterAvailability", "renderNewIvaarsenTacticalReference", "stephensons-building-total", "isf-building-total", "Ryuken-ni Support BattleMechs", "BUILDING-DIFFERENCE SUPPORT"]) assert.ok(app.includes(term), term + " New Ivaarsen tactical behavior is present");
for (const term of ["Long Tom Support Attacks: ", "2 * state.scale", "BSP Mechanized Infantry Platoons: ", "BSP Striker Light Tanks: ", "Math.max(0, Number(isf) - Number(steph))"]) assert.ok(app.includes(term), term + " computed New Ivaarsen support behavior is present");
assert.doesNotMatch(JSON.stringify(newIvaarsen), /campaignState|reputation calculator|purchase history/i, "New Ivaarsen remains tactical-reference only");
assert.ok(css.includes("command-complications-table") && css.includes("complication-roll"), "Command Complications table has focused responsive styling");
for (const term of ["data-complication-choice", "data-apply-complications", "data-edit-complications", "active-complications", "Apply Complications", "Reference only"]) {
  assert.ok((app + css).includes(term), "resolved-complication workflow includes " + term);
}
assert.ok(app.includes("selection.applied") && app.includes("selection.draft") && app.includes("selection.appliedOnce"), "draft and applied complication states are distinct");
assert.ok(app.includes('hotSpot.id === "alta-vista" && state.trackId === "retreat"'), "Alta Vista Retreat excludes Command Complications");
assert.ok(app.includes('hotSpot.id === "lucerne" && state.trackId === "bio-gen-raid"'), "Bio-Gen Raid excludes random Command Complications");
assert.ok(app.includes('hotSpot.id === "alta-vista"') && app.includes('side.id === "escobar"'), "Alta Vista complications are Escobar-only");
assert.ok(css.includes("campaign-state-card") && css.includes("campaign-fields"), "cross-track campaign state has focused responsive styling");
for (const term of ["previousOutcomeOptions", "temporaryHires", "renderTemporaryHires", "renderContractReference", "data-opfor-force-type"]) {
  assert.ok((app + data).includes(term), "Le Blanc tactical implementation includes " + term);
}
assert.ok(app.includes('"Mercenary": "mercenary-pirate"'), "Le Blanc mercenary participants resolve to the Mercenary/Pirate OpFor table");
assert.ok(css.includes("hire-reference-card") && css.includes("hire-card-grid") && css.includes("hire-card-divider"), "Temporary Hire cards use the focused nutrition-label-inspired layout");
assert.match(css, /@media[\s\S]*hire-card-grid \{ grid-template-columns: 1fr;/, "Temporary Hire cards stack at the mobile breakpoint");
assert.ok(html.includes("master errata") && html.includes("topic,90893.0.html"), "current Draconis Reach master errata is identified in the source verification panel");
assert.match(html, /RULES SOURCES[\s\S]*First Printing[\s\S]*27 November 2026[\s\S]*16:33:26[\s\S]*Amber text indicates a provisional rules interpretation pending official clarification/);
assert.ok(css.includes(".provisional-rule") && css.includes(".sr-only"), "provisional rules have visible and assistive semantics");
assert.ok(css.includes("@media") && css.includes("flex-wrap: wrap"), "responsive layout rules remain present");
assert.ok(HOT_SPOTS.length >= 10, "the location selector includes the Draconis Reach mission briefs currently mapped");
const achernar = HOT_SPOTS.find(item => item.id === "achernar");
assert.deepEqual(achernar.sides.map(side => [side.id, side.faction]), [["tybalt", "Mercenary"], ["home-guard", "Mercenary"]], "both Achernar participants are player-controlled mercenary forces");
assert.equal(achernar.tracks[1].outcomes["home-guard"].trackId, "recon", "Achernar Track 2 resolves from the previous winner");
assert.equal(achernar.tracks[2].outcomes["home-guard|home-guard"].trackId, "defend", "Achernar Track 3 resolves from both prior winners");
const achernarOutcomes = [
  achernar.tracks[0],
  ...Object.values(achernar.tracks[1].outcomes),
  ...Object.values(achernar.tracks[2].outcomes),
  achernar.tracks[3],
  achernar.tracks[4]
];
assert.equal(achernarOutcomes.length, 9, "Achernar exposes all nine resolved tactical outcomes");
assert.deepEqual(achernarOutcomes.map(outcome => [outcome.trackId, outcome.attacker, outcome.defender]), [
  ["meeting-engagement", "tybalt", "home-guard"],
  ["pursuit", "tybalt", "home-guard"],
  ["recon", "home-guard", "tybalt"],
  ["strike", "tybalt", "home-guard"],
  ["meeting-engagement", "home-guard", "tybalt"],
  ["breakthrough", "tybalt", "home-guard"],
  ["defend", "tybalt", "home-guard"],
  ["breakthrough", "tybalt", "home-guard"],
  ["retreat", "home-guard", "tybalt"]
], "Achernar preserves every standard track and tactical role");
for (const outcome of achernarOutcomes) {
  assert.ok(outcome.variant, outcome.trackId + " inherits the Achernar overlay");
  assert.equal(outcome.variant.commandComplications.rows.length, 6, outcome.trackId + " exposes every Achernar complication result");
  assert.match(outcome.variant.commandComplications.note, /resolve each force independently.*Tybalt.*no modifier.*Home Guard.*adds 1/i);
  assert.deepEqual(outcome.variant.commandComplications.rows.map(row => row.roll), ["1", "2–3", "4", "5", "6", "7+"]);
  assert.match(outcome.variant.sourceRefs.join(" "), /Draconis Reach pp\. 74–77/);
  assert.match(outcome.variant.sourceRefs.join(" "), /Shared rules pp\. 167–168/);
  assert.doesNotMatch(outcome.variant.sourceRefs.join(" "), /master errata/i);
  assert.match(outcome.variant.special.join(" "), /at least one defector vehicle survives all tracks/i);
  assert.match(outcome.variant.special.join(" "), /five or more Battlefield Support units granted to Tybalt/i);
  assert.doesNotMatch(outcome.variant.special.join(" "), /project ruling|pending official clarification/i);
  assert.equal(outcome.variant.objectives, undefined, "Achernar overlay does not replace standard objectives");
}
const achernarComplications = achernar.tracks[0].variant.commandComplications;
assert.match(achernarComplications.rows[0].text, /SDR-8R Spider.*Gunnery 3.*Piloting 4.*Skill 3.*lost first-turn Initiative.*player who did not damage it/i);
assert.match(achernarComplications.rows[0].text, /both players roll.*Gunnery 2.*Piloting 3.*Skill 2/i);
assert.match(achernarComplications.rows[2].text, /six heavy-density Battlefield Support minefields.*before units deploy/i);
assert.match(achernarComplications.rows[3].text, /six hexes.*three 2-inch AoE counters.*rubble/i);
assert.match(achernarComplications.rows[4].text, /multiply.*Scale.*two Mechanized Infantry Platoons.*two Fox Armored Cars.*one Vedette Medium Tank/i);
assert.match(achernarComplications.rows[5].text, /Roll twice.*Ignore duplicate/i);
for (const outcome of Object.values(achernar.tracks[2].outcomes)) {
  assert.match(outcome.variant.setupDetails.join(" "), /two J\. Edgar Hover Tanks per Scale.*Gunnery 4 \/ Piloting 5.*Skill 4/i);
  assert.deepEqual(outcome.variant.scaleNotesByScale, {
    "1": ["Track 3 defector force: two J. Edgar Hover Tanks join Tybalt."],
    "2": ["Track 3 defector force: four J. Edgar Hover Tanks join Tybalt."],
    "3": ["Track 3 defector force: six J. Edgar Hover Tanks join Tybalt."]
  });
}
for (const outcome of [achernar.tracks[3], achernar.tracks[4]]) {
  assert.match(outcome.variant.setupDetails.join(" "), /only the J\. Edgar Hover Tanks that survived the previous track.*Do not restore destroyed vehicles/i);
}
assert.equal(achernar.campaignState, undefined, "Achernar no longer exposes a historical campaign record");
assert.ok(achernar.contractReference, "Achernar contract conditions remain available as reference");
assert.match(achernar.contractReference.purchaseOptions.join(" "), /No BattleMechs.*burned-out chassis.*end of each track.*7\+.*one.*10\+.*two.*Achernar BattleMech Recovery Table/is, "Achernar Contract Reference preserves the printed purchase availability and procedure");
assert.match(achernar.contractReference.purchaseOptions.join(" "), /purchased unit starts in Destroyed condition and must be repaired/i, "Achernar incorporates the official Destroyed-condition purchase correction");
assert.match(achernar.contractReference.purchaseOptions.join(" "), /end of any track.*either player.*HVR-199M-A Harvester MOD.*605 BV.*12 PV/is, "Achernar preserves its Harvester purchase option");
assert.match(achernar.contractReference.purchaseOptions.join(" "), /Purchases, repairs, and roster changes remain outside the browser/i, "Achernar purchase reference does not introduce campaign administration");
assert.deepEqual([1, 2, 3].map(achernarInitialDefectors), [2, 4, 6], "Achernar allocates two J. Edgar tanks per Scale");
assert.deepEqual(normalizeAchernarCampaignState({ survivorsAfterTrack3: 7, survivorsAfterTrack4: 5, finalSurvivors: 4 }, 2), {
  initialDefectors: 4,
  survivorsAfterTrack3: 4,
  survivorsAfterTrack4: 4,
  finalSurvivors: 4,
  strikeWinner: "not-recorded",
  retreatWinner: "not-recorded",
  qualifyingSupportDestroyed: 0
}, "Achernar survivor counts cannot exceed the Scale allocation or prior survivors");
assert.deepEqual(normalizeAchernarCampaignState({ survivorsAfterTrack3: 3, survivorsAfterTrack4: 2, finalSurvivors: 5 }, 3).finalSurvivors, 2, "destroyed defector vehicles do not reappear");
const incompleteAchernarVictory = calculateAchernarVictory({}, { scale: 2, strikePlayed: true });
assert.deepEqual([incompleteAchernarVictory.tybalt, incompleteAchernarVictory.homeGuard, incompleteAchernarVictory.outcome], ["pending", "pending", "pending"], "incomplete Achernar state is not treated as defeat or zero survivors");
const tybaltSurvivorVictory = calculateAchernarVictory({ survivorsAfterTrack3: 4, survivorsAfterTrack4: 2, finalSurvivors: 1, qualifyingSupportDestroyed: 4 }, { scale: 2, strikePlayed: true });
assert.deepEqual([tybaltSurvivorVictory.tybalt, tybaltSurvivorVictory.homeGuard, tybaltSurvivorVictory.outcome], ["victory", "not-qualified", "tybalt-contract-successful"], "one final defector survivor with only four qualifying losses gives Tybalt-only victory");
assert.deepEqual(calculateAchernarVictory({ survivorsAfterTrack3: 4, survivorsAfterTrack4: 1, finalSurvivors: 0, strikeWinner: "tybalt", retreatWinner: "tybalt" }, { scale: 2, strikePlayed: true }), {
  initialDefectors: 4,
  survivorsAfterTrack3: 4,
  survivorsAfterTrack4: 1,
  finalSurvivors: 0,
  strikeWinner: "tybalt",
  retreatWinner: "tybalt",
  qualifyingSupportDestroyed: 0,
  tybalt: "victory",
  homeGuard: "not-qualified",
  supportVictory: false,
  outcome: "tybalt-contract-successful"
}, "Tybalt can use the recorded Strike-and-Retreat alternative when Strike was played");
const homeGuardOnlyVictory = calculateAchernarVictory({ survivorsAfterTrack3: 2, survivorsAfterTrack4: 0, finalSurvivors: 0, strikeWinner: "home-guard", retreatWinner: "tybalt", qualifyingSupportDestroyed: 4 }, { scale: 1, strikePlayed: true });
assert.deepEqual([homeGuardOnlyVictory.tybalt, homeGuardOnlyVictory.homeGuard, homeGuardOnlyVictory.outcome], ["not-qualified", "victory", "home-guard-contract-successful"], "Home Guard alone succeeds when Tybalt fails the played Strike-and-Retreat alternative");
const dualAchernarVictory = calculateAchernarVictory({ survivorsAfterTrack3: 2, survivorsAfterTrack4: 1, finalSurvivors: 1, qualifyingSupportDestroyed: 5 }, { scale: 1, strikePlayed: true });
assert.deepEqual([dualAchernarVictory.tybalt, dualAchernarVictory.homeGuard, dualAchernarVictory.outcome], ["victory", "victory", "both-contracts-successful"], "five qualifying losses alongside Tybalt success produces simultaneous contract success");
const nonStrikeAchernarVictory = calculateAchernarVictory({ survivorsAfterTrack3: 2, survivorsAfterTrack4: 0, finalSurvivors: 0, retreatWinner: "tybalt" }, { scale: 1, strikePlayed: false });
assert.deepEqual([nonStrikeAchernarVictory.tybalt, nonStrikeAchernarVictory.homeGuard, nonStrikeAchernarVictory.outcome], ["not-qualified", "victory", "home-guard-contract-successful"], "a non-Strike Track 3 branch with no surviving defectors makes Tybalt fail and Home Guard succeed");
assert.equal(calculateAchernarVictory({ survivorsAfterTrack3: 2, survivorsAfterTrack4: 1, finalSurvivors: 1, qualifyingSupportDestroyed: 4 }, { scale: 1, strikePlayed: false }).supportVictory, false, "four qualifying support losses do not satisfy Home Guard’s independent condition");
assert.equal(calculateAchernarVictory({ survivorsAfterTrack3: 2, survivorsAfterTrack4: 1, finalSurvivors: 1, qualifyingSupportDestroyed: 5 }, { scale: 1, strikePlayed: false }).supportVictory, true, "five qualifying support losses satisfy Home Guard’s independent condition");
assert.equal(calculateAchernarVictory({ survivorsAfterTrack3: 2, survivorsAfterTrack4: 1, finalSurvivors: 1, qualifyingSupportDestroyed: 7 }, { scale: 1, strikePlayed: false }).supportVictory, true, "more than five qualifying support losses satisfy Home Guard’s independent condition");
const incompleteWithSupportVictory = calculateAchernarVictory({ qualifyingSupportDestroyed: 5 }, { scale: 1, strikePlayed: true });
assert.deepEqual([incompleteWithSupportVictory.tybalt, incompleteWithSupportVictory.homeGuard, incompleteWithSupportVictory.outcome], ["pending", "victory", "pending"], "an independently satisfied Home Guard condition does not turn incomplete Tybalt state into a defeat");
for (const term of ["renderAchernarCampaignState", "survivorsAfterTrack3", "survivorsAfterTrack4", "finalSurvivors", "qualifyingSupportDestroyed", "strikeWinner", "retreatWinner", "data-achernar-field", "Both contracts successful", "campaign-ruling", "Defector J. Edgar vehicles do not count"]) {
  assert.ok(app.includes(term), term + " Achernar campaign behavior is wired into the browser");
}
const achernarContract = HOT_SPOTS.find(item => item.id === "achernar");
assert.equal(achernarContract.contractReference.provisional, undefined, "Achernar’s two resolved victory interpretations are no longer amber");
assert.match(achernarContract.contractReference.progression.join(" "), /Track 3 is Strike only when Tybalt won both prior tracks.*no other branch substitutes for Strike/i);
assert.match(achernarContract.contractReference.victory.join(" "), /only when Track 3 was actually Strike.*five or more Battlefield Support units granted to Tybalt.*Defector J\. Edgar vehicles do not count.*both contracts may succeed/is);
assert.doesNotMatch(app, /renderProvisionalRules\(\["Evaluate the two contracts independently/, "Achernar resolved victory rules no longer use provisional styling");
assert.match(html, /Source-specific cross-track records are included only where a tactical force or contract-victory rule requires them/);
const protection = HOT_SPOTS.find(item => item.id === "protection");
assert.equal(protection.tracks[2].outcomes["platinum-sands|kanagawa-group"].roleChoice, true, "Protection mixed results expose the source roll-off choice");
assert.equal(protection.terrain, "Wetlands", "Protection uses its printed Wetlands primary terrain");
assert.deepEqual(protection.sides.map(side => side.faction), ["Mercenary", "Mercenary"], "both Protection participating forces are Mercenary");
assert.deepEqual(protection.sides.map(side => side.contract), ["138910A", "138910B"]);
assert.match(protection.contractReference.summary.join(" "), /Platinum Sands Supplemental Security Agreement.*Protection Garrison/);
assert.match(protection.contractReference.summary.join(" "), /Base Pay 110 percent.*Base Pay 100 percent/);
assert.match(protection.contractReference.progression.join(" "), /Month 1 has no track.*Month 6 has no track/);
assert.match(protection.contractReference.progression.join(" "), /Sea Fox Purchase Options Table/);
assert.match(protection.contractReference.victory.join(" "), /most track victories.*tie ends in a draw/i);
assert.equal(PROTECTION_PROVISIONAL_RULES.length, 2, "Protection retains only AS water and the separately deferred Roll Twice interpretation");
assert.match(PROTECTION_PROVISIONAL_RULES[0], /Alpha Strike.*not translated into invented.*dimensions or quantities/i);
assert.match(PROTECTION_CONFIRMED_PATROL_BOAT_RULE, /Atlantis City.*same player.*Local Partisans and Monsoon.*Another player.*does not convert.*standard maps.*regardless of Monsoon/is);
assert.match(PROTECTION_CONFIRMED_MOBILE_HQ_RULE, /end of the final turn.*450 effective VP.*even if Kanagawa Group also has 450 VP.*retains legitimately earned objective VP/is);
assert.doesNotMatch(PROTECTION_PROVISIONAL_RULES.join(" "), /same player resolved both|450 effective VP/i, "Protection patrol-boat and Mobile HQ resolutions are no longer amber");
const protectionTrack1 = protection.tracks[0].variant;
assert.equal(protectionTrack1.displayName, "Protection Recon");
assert.deepEqual(RECON_DENY_ATTACKER_OBJECTIVE_IDS, ["orders-attacker", "identify-opposition", "preemptive-strike", "observe-report"]);
assert.deepEqual(RECON_DENY_VP_SCHEDULE, [300, 200, 100, 50, 0]);
assert.equal(calculateReconDenyVp([]), 300, "Recon Deny starts at 300 projected VP");
for (const objectiveId of RECON_DENY_ATTACKER_OBJECTIVE_IDS) {
  assert.equal(calculateReconDenyVp([objectiveId]), 200, objectiveId + " counts as one completed Recon Deny objective");
}
assert.equal(calculateReconDenyVp(["orders-attacker", "identify-opposition"]), 100, "two completed Recon Attacker objectives reduce Deny to 100 VP");
assert.equal(calculateReconDenyVp(["identify-opposition", "preemptive-strike"]), 100, "Deny depends on the completed-objective count, not which two objectives were completed");
assert.equal(calculateReconDenyVp(["orders-attacker", "identify-opposition", "preemptive-strike"]), 50, "three completed Recon Attacker objectives reduce Deny to 50 VP");
assert.equal(calculateReconDenyVp(RECON_DENY_ATTACKER_OBJECTIVE_IDS), 0, "all four Recon Attacker objectives reduce Deny to 0 VP");
assert.equal(calculateReconDenyVp(["orders-defender"]), 300, "Defender Orders does not alter projected Recon Deny VP");
assert.ok(app.includes("function isReconDeny") && app.includes('state.trackId === "recon"') && app.includes("Read-only projection"), "every Recon track renders Deny as a shared calculated read-only value");
assert.doesNotMatch(app, /isProtectionTrack1Deny|protectionDenyVp/, "Recon Deny no longer uses Protection-specific scoring logic");
assert.ok(app.indexOf('if (isReconDeny(objective, side))') < app.indexOf("const vpControl = objective.vpOptions"), "automatic Recon Deny rendering bypasses the manual variable-VP selector");
assert.match(app, /Remaining Deny points are awarded at the end of ['"] \+ denyDeadline/, "shared Recon Deny distinguishes projected scoring from the applicable final Turn 8 deadline");
assert.match(protectionTrack1.setupDetails.join(" "), /second month.*Platinum Sands player as Attacker/);
assert.deepEqual(PROTECTION_STANDARD_MAPSHEETS.rows.map(row => row[1]), ["Hilltops #1 (CI)", "Desert #3 (AGOAC)", "Rolling Hills #1 (MP: Grasslands)", "Rolling Hills #2 (MP: Grasslands, CI)", "Rolling Hills #3 (MP: Grasslands)", "Sand Drifts #1 (MP: Deserts)"]);
assert.deepEqual(PROTECTION_ATLANTIS_MAPSHEETS.rows.map(row => row[1]), ["Corporate Campus (MP: City)", "Family Quarters (MP: City)", "HPG Heliport (MP: City)", "Business District (MP: City)", "Shopping District (MP: City)", "HPG Offices (MP: City)"]);
assert.match(protectionTrack1.battlefieldRules.map(rule => rule.text).join(" "), /Level 0 ground as Level 0 water/);
assert.match(protectionTrack1.battlefieldRules.map(rule => rule.text).join(" "), /six Depth 1 water tokens/);
assert.match(protectionTrack1.battlefieldRules.map(rule => rule.text).join(" "), /Do not apply Protection’s BattleTech-only Level 0 flooding/);
assert.deepEqual(protectionTrack1.selectionControls[0].options.map(option => option.value), ["standard", "atlantis"]);
assert.equal(protectionTrack1.selectionControls[1].visibleWhen.value, "atlantis");
assert.deepEqual(protectionTrack1.referenceTables, [PROTECTION_STANDARD_MAPSHEETS, PROTECTION_ATLANTIS_MAPSHEETS]);
assert.equal(PROTECTION_TEMPORARY_HIRES[0].name, "Surf Rock");
assert.deepEqual([PROTECTION_TEMPORARY_HIRES[0].unit, PROTECTION_TEMPORARY_HIRES[0].bv, PROTECTION_TEMPORARY_HIRES[0].pv], ["Thunderbolt TDR-12R", "1,975", "41"]);
assert.match(PROTECTION_TEMPORARY_HIRES[0].restriction, /50 Support Points per participating track.*50 Support Points for each unit/);
assert.doesNotMatch(JSON.stringify(PROTECTION_TEMPORARY_HIRES), /Warchest Points/);
assert.equal(protectionTrack1.commandComplications.rows.length, 6, "Protection exposes all command complication results");
assert.deepEqual(protectionTrack1.commandComplications.rows.map(row => row.roll), ["1–3", "4", "5", "6", "7", "8+"]);
assert.deepEqual(protectionTrack1.commandComplications.rows.map(row => row.name), ["No Complication", "R&R", "Less Support", "Local Partisans", "Monsoon", "Roll Twice"]);
assert.match(protectionTrack1.commandComplications.rows[2].text, /10 BSP/);
assert.match(protectionTrack1.commandComplications.rows[3].text, /two additional Vedette Medium Tank/);
assert.match(protectionTrack1.commandComplications.rows[4].text, /reduce all hex levels by 1/);
assert.match(protectionTrack1.commandComplications.rows[5].text, /Roll twice and apply both effects/);
assert.equal(protectionTrack1.commandComplications.rows[5].name, "Roll Twice");
assert.equal(PROTECTION_COMMAND_COMPLICATIONS.rows[3].supportOnly, true);
assert.deepEqual([PROTECTION_COMMAND_COMPLICATIONS.rows[4].effectScope, PROTECTION_COMMAND_COMPLICATIONS.rows[4].effectId], ["shared-battlefield", "protection-monsoon"]);
assert.match(protectionTrack1.commandComplications.note, /House Command \(\+2\).*Liaison Command \(\+1\)/);
assert.deepEqual(protectionPartisanSupport("standard", true, false), { quantity: 2, naval: true });
assert.deepEqual(protectionPartisanSupport("standard", true, true), { quantity: 2, naval: true });
assert.deepEqual(protectionPartisanSupport("atlantis", true, false), { quantity: 2, naval: false });
assert.deepEqual(protectionPartisanSupport("atlantis", true, true), { quantity: 2, naval: true });
assert.equal(protectionPartisanSupport("atlantis", false, true), null);
assert.deepEqual([
  protectionPartisanSupport("atlantis", true, false)?.naval,
  protectionPartisanSupport("atlantis", true, true)?.naval,
  protectionPartisanSupport("atlantis", true, false)?.naval,
  protectionPartisanSupport("atlantis", true, false)?.naval,
  protectionPartisanSupport("atlantis", true, true)?.naval,
  [protectionPartisanSupport("atlantis", true, true)?.naval, protectionPartisanSupport("atlantis", true, true)?.naval]
], [false, true, false, false, true, [true, true]], "all six accepted Atlantis City same-player/split-player patrol-boat cases remain represented");
const protectionTrack2 = protection.tracks[1].outcomes["platinum-sands"].variant;
assert.match(protectionTrack2.setupDetails.join(" "), /winner of Track 1 is the Attacker/);
assert.equal(protection.tracks[1].outcomes["kanagawa-group"].attacker, "kanagawa-group");
assert.equal(protection.tracks[2].outcomes["platinum-sands|platinum-sands"].trackId, "assault");
assert.equal(protection.tracks[2].outcomes["kanagawa-group|kanagawa-group"].trackId, "pushback");
const protectionTrack3Mixed = protection.tracks[2].outcomes["platinum-sands|kanagawa-group"];
const protectionTrack3MixedReverse = protection.tracks[2].outcomes["kanagawa-group|platinum-sands"];
assert.match(protectionTrack3Mixed.variant.setupDetails.join(" "), /2D6 roll-off/);
assert.match(protectionTrack3Mixed.variant.setupDetails.join(" "), /higher result may choose Attacker or Defender/);
assert.equal(protectionTrack3Mixed.variant.roleChoiceLabel, "Choose the side assigned to the Attacker role after the 2D6 roll-off");
assert.equal(protectionTrack3Mixed.variant.roleChoicePendingInstruction, "Select the Attacker to display objectives.");
for (const mixedOutcome of [protectionTrack3Mixed, protectionTrack3MixedReverse]) {
  assert.equal(mixedOutcome.trackId, "flank", "both mixed-winner sequences identify Flank");
  assert.equal(mixedOutcome.roleChoiceRequired, true, "mixed-winner Flank requires an explicit Attacker choice");
  assert.equal(mixedOutcome.roleChoicePlainLabels, true, "Protection role options use the two player-facing force names");
}
assert.match(app, /roleChoiceRequired && !selectedInitiator[\s\S]*rolePending: true/, "unanswered required role choices remain pending");
assert.match(app, /<option value="">Select Attacker…<\/option>/, "Protection Flank exposes an unanswered Attacker option");
assert.match(app, /resolved\?\.rolePending \? pendingRoleRow/, "pending role choices suppress objective rows");
assert.match(app, /displayedObjectives = resolved\?\.rolePending \? \[\] : objectives/, "pending role choices do not expose Flank scoring controls");
assert.match(app, /step\.requires\.map\(selectedWinner\)\.join\("\|"\)/, "conditional role choices are isolated by the resolved winner branch");
assert.doesNotMatch(app, /state\.roleSelections\[roleKey\(step\.sequence\)\] \|\| currentHotSpot\(\)\.sides\[0\]\.id/, "required role choice does not silently default to the first force");
const protectionTrack4 = protection.tracks[3].variant;
assert.deepEqual([protection.tracks[3].attacker, protection.tracks[3].defender], ["platinum-sands", "kanagawa-group"]);
assert.match(protectionTrack4.setupDetails.join(" "), /Mobile HQ/);
assert.match(protectionTrack4.special.join(" "), /successful capture causes no damage/);
assert.match(protectionTrack4.special.join(" "), /maximum combat bonus pay/);
assert.deepEqual(evaluateProtectionPursuit({ captureHeld: true, attackerVp: 0, defenderVp: 0 }), { attackerVp: 450, defenderVp: 0, attackerSuccessful: true, defenderSuccessful: false });
assert.deepEqual(evaluateProtectionPursuit({ captureHeld: true, attackerVp: 150, defenderVp: 250 }), { attackerVp: 450, defenderVp: 250, attackerSuccessful: true, defenderSuccessful: false });
assert.deepEqual(evaluateProtectionPursuit({ captureHeld: true, attackerVp: 450, defenderVp: 450 }), { attackerVp: 450, defenderVp: 450, attackerSuccessful: true, defenderSuccessful: false });
assert.deepEqual(evaluateProtectionPursuit({ captureHeld: false, attackerVp: 150, defenderVp: 100, attackerObjectives: 2, defenderObjectives: 1 }), { attackerVp: 150, defenderVp: 100, attackerSuccessful: true, defenderSuccessful: false });
assert.deepEqual(evaluateProtectionPursuit({ captureHeld: false, attackerVp: 450, defenderVp: 450, attackerObjectives: 3, defenderObjectives: 3 }), { attackerVp: 450, defenderVp: 450, attackerSuccessful: false, defenderSuccessful: false });
assert.match(protectionTrack4.sourceRefs.join(" "), /Draconis Reach pp\. 108–112.*General rules pp\. 29–31/);
for (const term of ["protectionCaptureOverride", "data-protection-mobile-hq-captured", "Automatically credited by final-turn Mobile HQ capture", "Platinum Sands successfully completes the track", "protectionPartisanSupport", "Same-player Local Partisans \+ Monsoon interaction", '"protection"']) {
  assert.ok(app.includes(term), term + " Protection interaction is wired into the browser");
}
assert.ok(app.includes('interactiveComplicationContracts = new Set(["achernar", "alta-vista", "dahar-iv", "le-blanc", "lucerne", "melcher", "new-ivaarsen", "pascagoula", "protection", "sun-prairie", "tigress", "xhosa-vii", "act-of-piracy"])'));
assert.match(app, /simplifiedContracts = new Set\(\[[^\]]*"act-of-piracy"[^\]]*"game-worlds"/);
assert.doesNotMatch(TRACKS.find(track => track.id === "recon").special.join(" "), /Level 0 ground as Level 0 water/);
assert.doesNotMatch(TRACKS.find(track => track.id === "pursuit").special.join(" "), /Mobile HQ/);
const sunPrairie = HOT_SPOTS.find(item => item.id === "sun-prairie");
assert.equal(sunPrairie.source, "Draconis Reach pp. 113–115");
assert.match(sunPrairie.note, /Select the current tactical track directly/);
assert.equal(sunPrairie.tracks.length, 5);
assert.deepEqual(sunPrairie.tracks.map(track => [track.label, track.trackId, track.attacker, track.defender]), [["Breakthrough", "breakthrough", "raid", "garrison"], ["Objective Raid", "objective-raid", "raid", "garrison"], ["Strike", "strike", "raid", "garrison"], ["Recon", "recon", "garrison", "raid"], ["Meeting Engagement", "meeting-engagement", "garrison", "raid"]], "Sun Prairie exposes exactly five direct playable tracks with fixed roles");
assert.equal(sunPrairie.tracks.every(track => !track.results), true, "Sun Prairie has no artificial numbered slots or nested result selectors");
assert.deepEqual(sunPrairie.sides.map(side => [side.id, side.faction, side.employerAlignment]), [["garrison", "Mercenary", "Federated Suns"], ["raid", "Mercenary", "Draconis Combine"]], "employer alignment remains separate from both Mercenary force classifications");
assert.match(sunPrairie.contractReference.summary.join(" "), /105070A.*Baron Elias Navarro.*three months.*100 percent \(7\).*Battle Support \/ 30 percent \(11\).*Liaison Command \(8\)/);
assert.match(sunPrairie.contractReference.summary.join(" "), /105070B.*Tai-sa Roland Samuels.*Independent Command \(11\).*combat pay is doubled/i);
assert.match(sunPrairie.contractReference.progression.join(" "), /two independent 1D6.*duplicate produces no track.*result of 6 produces no track/i);
assert.deepEqual(sunPrairie.contractReference.tables[0].rows.map(row => row[1]), ["Breakthrough", "Objective Raid", "Strike", "Recon", "Meeting Engagement", "No Track"]);
assert.match(sunPrairie.contractReference.victory.join(" "), /two played tracks in a row.*final totals are tied.*both are victorious.*neither is victorious/i);
assert.match(sunPrairie.contractReference.purchaseOptions.join(" "), /7\+.*11\+.*Federated Suns Purchase Options Table.*two vehicles and two battle armor/i);
assert.match(sunPrairie.contractReference.provisional.join(" "), /same or different months.*Duplicate and No Track rolls do not interrupt.*without successful completion interrupts/i);
for (const sunPrairieTrack of sunPrairie.tracks) {
  assert.equal(sunPrairieTrack.variant.commandComplications, SUN_PRAIRIE_COMMAND_COMPLICATIONS);
  assert.equal(sunPrairieTrack.variant.referenceTables[0], SUN_PRAIRIE_MAPSHEET_TABLE);
  assert.equal(sunPrairieTrack.variant.temporaryHires, SUN_PRAIRIE_TEMPORARY_HIRES);
  assert.equal(sunPrairieTrack.variant.tacticalSupport, SUN_PRAIRIE_TACTICAL_SUPPORT);
  assert.match(sunPrairieTrack.variant.sourceRefs.join(" "), new RegExp(TRACKS.find(track => track.id === sunPrairieTrack.trackId).name + " (?:p\\.|pp\\.)"));
  assert.match(sunPrairieTrack.variant.setupDetails.join(" "), /Scale 1 normally uses one mapsheet.*Scales 2–3 normally use two.*specific selected-track battlefield footprint takes precedence/i);
  assert.match(sunPrairieTrack.variant.setupDetails.join(" "), /Alpha Strike terrain.*48 inches across.*36 inches at Scale 1.*48 inches at Scales 2–3.*allowance to four/i);
}
assert.deepEqual(SUN_PRAIRIE_MAPSHEET_TABLE.rows.map(row => row[1]), ["Open Terrain #2", "Open Terrain #3", "Rolling Hills #3", "Rolling Hills #3", "Lakes", "Forward Base"]);
assert.deepEqual(SUN_PRAIRIE_COMMAND_COMPLICATIONS.rows.map(row => row.name), ["Lostech Cache", "No Complication", "Battlefield Confusion", "Rubble", "Fire and Smoke", "Roll Twice"]);
assert.match(SUN_PRAIRIE_COMMAND_COMPLICATIONS.rows[0].text, /successfully completes.*additional 100 SP/i);
assert.match(SUN_PRAIRIE_COMMAND_COMPLICATIONS.rows[2].text, /−2 Initiative.*first two turns/i);
assert.deepEqual([SUN_PRAIRIE_COMMAND_COMPLICATIONS.rows[3].effectScope, SUN_PRAIRIE_COMMAND_COMPLICATIONS.rows[3].supportOnly], ["opposing-placement", true]);
assert.deepEqual([SUN_PRAIRIE_COMMAND_COMPLICATIONS.rows[4].effectScope, SUN_PRAIRIE_COMMAND_COMPLICATIONS.rows[4].effectId], ["shared-battlefield", "sun-prairie-fire-smoke"]);
assert.match(SUN_PRAIRIE_COMMAND_COMPLICATIONS.rows[4].text, /light smoke.*5 heat.*2 heat.*1 heat.*\+1 target number/is);
assert.match(SUN_PRAIRIE_COMMAND_COMPLICATIONS.provisional.join(" "), /exactly two secondary.*ignore secondary Roll Twice.*without rerolling or recursing/i);
assert.deepEqual(SUN_PRAIRIE_TEMPORARY_HIRES.map(hire => [hire.name, hire.unit, hire.bv, hire.pv, hire.gunnery, hire.piloting, hire.alphaStrikeSkill, hire.edge]), [["Phillips Watson", "Dragon Fire DGR-6FC", "1,858", "43", "3", "3", "3", "4"]]);
assert.match(SUN_PRAIRIE_TEMPORARY_HIRES[0].restriction, /Raid only.*100 SP.*50 SP.*more than one location.*more than 1 structure damage/i);
assert.match(SUN_PRAIRIE_TACTICAL_SUPPORT[0].details.join(" "), /four Veteran motorized platoons.*496 BV \/ 48 PV.*four Veteran motorized conventional Infantry.*50 SP per participating track/i);
assert.doesNotMatch(JSON.stringify(sunPrairie), /Philips Wilson|Steve requests/);
for (const term of ["places rubble", "places fire", "Shared fire and smoke rules are displayed once above", "renderTacticalSupport(referenceTrack.tacticalSupport)"]) assert.ok(app.includes(term), term + " is wired into Sun Prairie gameplay reference");
assert.match(app, /profile\.hotSpot\.id === "sun-prairie"[\s\S]*firePlacements[\s\S]*displayedCount \+= firePlacements/, "Sun Prairie collapsed complication summaries count the shared fire condition and independent placement entitlements");
const tigress = HOT_SPOTS.find(item => item.id === "tigress");
assert.equal(tigress.source, "Draconis Reach pp. 116–119");
assert.deepEqual(tigress.sides.map(side => [side.id, side.faction, side.contract]), [["legion-trainers", "Mercenary", "312332A"], ["roughriders", "Mercenary", "312332B"]]);
assert.match(tigress.contractReference.summary.join(" "), /Straight Support \/ 80 percent.*House Command \(7\).*Battle Support \/ 10 percent.*Liaison Command \(8\)/i);
assert.match(tigress.contractReference.progression.join(" "), /50 percent.*Blade BLD-XR.*Rook NH-2.*Rook NH-3X.*lost when.*leaves the system/i);
assert.match(tigress.contractReference.victory.join(" "), /independently.*Either or both.*at least one/i);
assert.equal(tigress.contractReference.tables[0].rows.length, 6);
assert.match(tigress.contractReference.purchaseOptions.join(" "), /Sea Fox Random Purchase Table.*one roll per month.*two vehicles and two battle armor/i);
assert.deepEqual(tigress.contractReference.provisional, TIGRESS_PROVISIONAL_RULES);
assert.equal(TIGRESS_PROVISIONAL_RULES.length, 7, "resolved training VP carryover is removed from Tigress’s seven remaining amber notices");
assert.match(TIGRESS_PROVISIONAL_RULES[0], /p\. 117.*Philomena Kang.*p\. 119.*Sutera Galindo.*without deciding/i, "the liaison-name conflict remains a reported discrepancy without a new identity ruling");
assert.doesNotMatch(TIGRESS_PROVISIONAL_RULES.join(" "), /Only Legion Trainers retain VP earned|trainee force.*does not carry/i, "source-resolved training VP carryover is no longer amber");
assert.match(TIGRESS_PROVISIONAL_RULES.join(" "), /does not expressly establish a new numerical Turn 1.*Recon-relative turn counter/i, "only the numerical Recon-turn assumption remains amber");
assert.match(TIGRESS_PROVISIONAL_RULES.join(" "), /original home edge.*no redeployment/i, "the original trainee home-edge interpretation remains amber");
assert.match(TIGRESS_PROVISIONAL_RULES.join(" "), /whether Command Rights modifiers apply.*how modified results above 6.*provisional treatment.*5 or more/i, "the single fatigue notice records both unresolved questions and the preserved overflow treatment");
assert.match(TIGRESS_PROVISIONAL_RULES.join(" "), /no units in play before.*scheduled Roughriders arrival.*numerical turn limit cannot expire/i, "premature termination is narrowed to the no-units condition");
assert.match(app, /scheduled arrival on overall Turn 2, 3, or 4 occurs before Meeting Engagement’s numerical turn limit; the separate no-units interaction remains provisional below/i, "Tigress phase control separates confirmed numerical timing from the provisional no-units interaction");
assert.doesNotMatch(app, /Meeting Engagement’s normal ending conditions do not end Track 1 before the scheduled arrival/i, "Tigress phase control no longer overstates the track-ending interpretation");
assert.match(TIGRESS_PROVISIONAL_RULES.join(" "), /first two Recon turns.*more than four Recon turns.*Recon Turn 8/i, "Recon-relative objective timing remains amber");
assert.match(TIGRESS_PROVISIONAL_RULES.join(" "), /training objective.*objective-completion prerequisite.*Roughriders.*Recon objectives/i, "training-objective qualification remains amber separately from VP carryover");
assert.equal(tigress.tracks.length, 2);
assert.deepEqual(Object.keys(tigress.tracks[0].phases), ["training", "recon"]);
assert.equal(tigress.tracks[0].phases.training.trackId, "meeting-engagement");
assert.equal(tigress.tracks[0].phases.recon.trackId, "recon");
assert.deepEqual([tigress.tracks[0].phases.recon.attacker, tigress.tracks[0].phases.recon.defender], ["roughriders", "legion-trainers"]);
assert.equal(tigress.tracks[0].phases.training.roleChoiceRequired, true);
assert.equal(tigress.tracks[1].roleChoiceRequired, true);
const tigressTraining = tigress.tracks[0].phases.training.variant;
const tigressRecon = tigress.tracks[0].phases.recon.variant;
assert.match(tigressTraining.setup.join(" "), /trainees participate from the start.*actual Roughriders.*not yet entered/i);
assert.match(tigressTraining.setup.join(" "), /equal in BV\/PV.*Energy weapons.*paint rounds/i);
assert.match(tigressTraining.setupDetails.join(" "), /combined BV\/PV.*1D6 − 2.*rolls 1–4.*overall Turn 2.*roll 5.*Turn 3.*roll 6.*Turn 4/i);
assert.match(tigressTraining.setupDetails.join(" "), /At arrival.*Recon objectives and VP distribution activate immediately/i);
assert.match(tigressTraining.setupDetails.join(" "), /trainees’ original home edge.*remain in position.*no redeployment/i);
assert.equal(tigressTraining.tacticalSupport, TIGRESS_TRAINEE_SUPPORT);
assert.doesNotMatch(tigressTraining.special.join(" "), /Track End: after the end of any turn when at least one side has no units in play/i);
assert.match(tigressTraining.special.join(" "), /scheduled arrival.*before Meeting Engagement’s numerical turn limit can expire.*not.*separate contract track/i);
assert.match(tigressTraining.special.join(" "), /Training-phase salvage remains unavailable/i);
assert.deepEqual(Object.keys(TIGRESS_TRAINEE_SUPPORT[0].detailsByScale), ["1", "2", "3"]);
assert.match(Object.values(TIGRESS_TRAINEE_SUPPORT[0].detailsByScale).flat().join(" "), /Vindicator VND-7L.*Cicada CDA-4A.*Gunnery 4 \/ Piloting 5.*Alpha Strike Skill 4/i);
assert.match(app, /entry\.detailsByScale\?\.\[String\(state\.scale\)\]/, "Tigress tactical support displays only the roster for the selected Scale");
assert.match(tigressRecon.special.join(" "), /erase simulated damage.*transfer trainee control.*following turn/i);
assert.match(tigressRecon.special.join(" "), /ammunition-based weapons are unusable.*does not explode.*Gauss.*newly arrived Roughriders/i);
assert.match(tigressRecon.special.join(" "), /new Recon turn counter at Recon Turn 1.*Training turns do not consume.*Recon Turn 8/i);
assert.match(tigressRecon.special.join(" "), /retain.*training-phase VP.*Trainee-earned VP.*does not carry forward/i);
assert.match(tigressRecon.special.join(" "), /completed Legion Trainers training objective.*Track 1 objective-completion prerequisite.*Roughriders must complete a Recon objective.*tie means neither/i);
assert.match(tigressRecon.objectiveOverrides["orders-defender"].text, /first two Recon turns/i);
assert.match(tigressRecon.objectiveOverrides["observe-report"].text, /after four Recon turns/i);
assert.match(tigressRecon.objectiveOverrides.deny.text, /Recon Turn 8.*before Recon Turn 8/i);
assert.equal(tigressTraining.referenceTables[0], TIGRESS_WOODED_MAPSHEETS);
assert.equal(tigressRecon.referenceTables[0], TIGRESS_WOODED_MAPSHEETS);
assert.deepEqual(TIGRESS_WOODED_MAPSHEETS.rows.map(row => row[1]), ["Woodland", "Scattered Woods", "Grassland #3", "Rolling Hills #2", "Desert #3", "Rolling Hills #1"]);
assert.deepEqual(TIGRESS_COMMAND_COMPLICATIONS.rows.map(row => row.roll), ["1–2", "3", "4", "5+"]);
assert.deepEqual(TIGRESS_COMMAND_COMPLICATIONS.rows.slice(1, 3).map(row => row.fixedRecipientId), ["legion-trainers", "roughriders"]);
assert.deepEqual([TIGRESS_COMMAND_COMPLICATIONS.rows[3].effectScope, TIGRESS_COMMAND_COMPLICATIONS.rows[3].effectId], ["shared-battlefield", "tigress-fatigue"]);
assert.match(TIGRESS_COMMAND_COMPLICATIONS.note, /provisional treatment.*House Command \(\+2\).*Liaison Command \(\+1\).*single amber notice.*modifier and overflow questions/i);
assert.equal(TIGRESS_COMMAND_COMPLICATIONS.provisional, undefined, "the duplicate fatigue provisional notice is removed from the complication table");
assert.doesNotMatch(TIGRESS_COMMAND_COMPLICATIONS.note, /outside the browser|cap|reroll/i);
assert.equal(TIGRESS_COMMAND_COMPLICATIONS.rows.some(row => /roll twice/i.test(row.name)), false, "Tigress does not invent a Roll Twice result");
assert.match(TIGRESS_COMMAND_COMPLICATIONS.rows[1].text, /4\/8\/12 BSP.*Defensive Aerospace Support or Artillery Support/i);
assert.match(TIGRESS_COMMAND_COMPLICATIONS.rows[2].text, /4\/8\/12 BSP.*Offensive Aerospace Support/i);
assert.match(TIGRESS_COMMAND_COMPLICATIONS.rows[3].text, /To-Hit roll of 12.*near miss.*no damage/i);
assert.deepEqual(TIGRESS_TEMPORARY_HIRES.map(hire => [hire.name, hire.unit, hire.bv, hire.pv, hire.gunnery, hire.piloting, hire.alphaStrikeSkill, hire.edge, hire.abilities]), [["Joachim Vierziger", "Avatar AV1-OG", "1,775", "34", "1", "3", "2", "4", "Marksman"]]);
assert.match(TIGRESS_TEMPORARY_HIRES[0].restriction, /300 Support Points.*below 2,000 BV or 80 PV per Scale/i);
const tigressTrack2 = tigress.tracks[1].variant;
assert.equal(tigressTrack2.displayName, "Tigress Meeting Engagement");
assert.match(tigressTrack2.setupDetails.join(" "), /remaining Legion Trainers and surviving trainees/);
assert.equal(tigressTrack2.referenceTables[0], TIGRESS_HILLS_MAPSHEETS);
assert.deepEqual(TIGRESS_HILLS_MAPSHEETS.rows.map(row => row[1]), ["Hilltops #1", "Foothills #2", "Rolling Hills #1", "Rolling Hills #2", "Rolling Hills #3", "Rolling Hills #4"]);
assert.equal(tigressTrack2.tacticalSupport, TIGRESS_SUTERA_SUPPORT);
assert.match(TIGRESS_SUTERA_SUPPORT[0].details.join(" "), /Caesar CES-5D.*Gunnery 3 \/ Piloting 3.*Alpha Strike Skill 3.*Five Edge.*Bulwark.*Protector.*handicap 41/i);
assert.equal(tigressTrack2.tacticalSupport.some(entry => /Philomena Kang/.test(entry.title)), false);
assert.match(tigressTrack2.special.join(" "), /live ammunition/);
assert.match(tigressTrack2.special.join(" "), /repair armor damage and replenish ammunition/);
assert.match(tigressTrack2.special.join(" "), /internal structure damage and critical hits remain/);
assert.match(tigressTrack2.special.join(" "), /No Track 1 VP carries into Track 2/i);
assert.match(app, /tigressPhase: "training"/);
assert.match(app, /step\.phases\[state\.tigressPhase\]/);
assert.match(app, /function tigressRetainedTrainingVp\(\)/);
assert.match(app, /function tigressCompletedTrainingObjectiveCount\(\)/);
assert.match(app, /retainedTrainingCount.*state\.tigressPhase === "recon".*side === "defender"/s);
assert.match(app, /state\.tigressPhase === "recon" && side === "defender"/);
assert.match(app, /data-tigress-phase/);
assert.match(app, /Actual Roughriders arrived — Recon Turn 1/);
assert.match(app, /completed Legion Trainers training objective satisfies their Track 1 objective-completion prerequisite/i);
assert.match(app, /denyDeadline.*tigress.*Recon Turn 8.*Turn 8/s);
const tigressMeetingTrack = TRACKS.find(track => track.id === "meeting-engagement");
const tigressReconTrack = TRACKS.find(track => track.id === "recon");
assert.equal(tigressMeetingTrack.objectives.reduce((sum, objective) => sum + objective.vp, 0), 350, "maximum Tigress training VP per side remains 350");
assert.equal(tigressReconTrack.objectives.filter(objective => objective.side === "attacker").reduce((sum, objective) => sum + objective.vp, 0), 350, "maximum Roughriders Recon VP remains 350");
assert.equal(50 + Math.max(...tigressReconTrack.objectives.find(objective => objective.id === "deny").vpOptions), 350, "maximum Recon Defender VP remains 350");
assert.equal(350 + 350, 700, "maximum combined Legion Trainers Track 1 VP remains 700");
assert.match(app, /hybrid-track/);
assert.match(app, /meeting-engagement::", base \+ "recon::"/);
assert.match(app, /row\.fixedRecipientId/);
assert.match(MISSION_OPFOR_OVERRIDES.tigress["legion-trainers"].scales["3"].primary, /Vindicator VND-7L.*×2 Cicada CDA-4A/i);
assert.doesNotMatch(TRACKS.find(track => track.id === "recon").setup.join(" "), /training mission|Vindicator VND-7L/);
assert.doesNotMatch(TRACKS.find(track => track.id === "meeting-engagement").special.join(" "), /Sutera Galindo|live ammunition/);
const xhosa = HOT_SPOTS.find(item => item.id === "xhosa-vii");
assert.equal(xhosa.source, "Draconis Reach pp. 120–123");
assert.equal(xhosa.terrain, "Woods");
assert.match(xhosa.note, /three-track opposing contract/);
assert.match(xhosa.contractReference.summary.join(" "), /200818A.*Captain Reginald Browne.*Relief Duty.*100% \(7\).*House Command \(7\)/);
assert.match(xhosa.contractReference.summary.join(" "), /200818B.*Forty-Fifth Benjamin Regulars.*Sho-sa Yoshida.*Invasion.*120% \(9\).*Integrated Command \(3\)/);
assert.match(xhosa.contractReference.summary.join(" "), /House force or Mercenary force/);
assert.match(xhosa.contractReference.progression.join(" "), /Month 1: Recon.*Month 2: Breakthrough.*Month 3: Assault if the Federated Suns won.*Strike if the Draconis Combine won/);
assert.match(xhosa.contractReference.victory.join(" "), /winner of the final track is the victor/i);
assert.match(xhosa.contractReference.progression.join(" "), /automatically a Retainer contract/);
assert.deepEqual(xhosa.contractReference.tables[0].rows, [["Stinger STG-4G", "541", "22"], ["Stinger STG-5G", "614", "17"], ["Stinger STG-6G", "503", "18"], ["Stinger STG-6R", "454", "18"], ["Wasp WSP-1S", "423", "15"], ["Wasp WSP-3M", "394", "12"], ["Wasp WSP-4W", "551", "14"], ["Wasp WSP-5A", "517", "17"]]);
assert.match(xhosa.contractReference.purchaseOptions.join(" "), /9\+.*Wasp or Stinger.*11\+.*appropriate Federated Suns or Draconis Combine.*up to two purchases of each per month/);
assert.deepEqual(xhosa.tracks.map(track => [track.sequence, track.trackId, track.attacker, track.defender]), [
  [1, "recon", "federated-suns", "draconis-combine"],
  [2, "breakthrough", "federated-suns", "draconis-combine"],
  [3, undefined, undefined, undefined]
], "Xhosa VII retains its source track sequence and winner-dependent Track 3");
assert.deepEqual(xhosa.tracks[2].previousOutcomeOptions.map(option => option.value), ["federated-suns", "draconis-combine", "draw"]);
assert.equal(xhosa.tracks[2].outcomes["draconis-combine"].trackId, "strike");
assert.equal(xhosa.tracks[2].outcomes["draconis-combine"].attacker, "draconis-combine");
assert.equal(xhosa.tracks[2].outcomes["federated-suns"].trackId, "assault");
assert.equal(xhosa.tracks[2].outcomes["federated-suns"].attacker, "federated-suns");
assert.equal(xhosa.tracks[2].outcomes.draw.trackId, undefined, "a drawn Track 2 does not invent a Month 3 track");
assert.match(xhosa.tracks[2].outcomes.draw.pendingInstruction, /draw.*unresolved pending official clarification/i);
const xhosaTrack1 = xhosa.tracks[0].variant;
assert.equal(xhosaTrack1.displayName, "Operation Cold Relief · Reconnaissance");
assert.match(xhosaTrack1.setupDetails.join(" "), /first month.*standard Recon/);
assert.match(xhosaTrack1.special.join(" "), /winner of the final track is the victor/);
assert.deepEqual(XHOSA_MAPSHEET_TABLE.rows, [["1–2", "Woodland (MP: Grasslands)", "Woods"], ["3–4", "Scattered Woods (Mercenaries)", "Woods"], ["5", "Desert #3 (AGOAC)", "Woods"], ["6", "Badlands #1 (MP: Deserts)", "Hills · Frozen Solid Ice"]]);
assert.equal(xhosaTrack1.referenceTables[0], XHOSA_MAPSHEET_TABLE);
assert.match(xhosaTrack1.battlefieldRules.map(rule => rule.text).join(" "), /Scale 1.*Scales 2–3.*half.*woods.*half.*hills.*Frozen Solid Ice/i);
assert.deepEqual(XHOSA_COMMAND_COMPLICATIONS.rows.map(row => row.roll), ["1–3", "4", "5", "6", "7", "8+"]);
assert.match(XHOSA_COMMAND_COMPLICATIONS.rows[1].text, /reduce running speed by 1 MP/);
assert.match(xhosaTrack1.commandComplications.rows[2].text, /pulse and direct-fire energy weapons/);
assert.equal(XHOSA_COMMAND_COMPLICATIONS.rows[3].effectScope, "shared-battlefield");
assert.match(XHOSA_COMMAND_COMPLICATIONS.rows[3].text, /all Battlefield Support Strikes by half/);
assert.deepEqual(XHOSA_COMMAND_COMPLICATIONS.rows[4].effects.map(effect => effect.effectScope), ["shared-battlefield", "player-specific"]);
assert.match(XHOSA_COMMAND_COMPLICATIONS.rows[4].effects[0].text, /4 additional heat.*1 heat/s);
assert.match(XHOSA_COMMAND_COMPLICATIONS.rows[4].effects[1].text, /Double range solely.*Damage.*actual range/s);
assert.match(xhosaTrack1.commandComplications.rows[5].text, /reroll any other duplicate effects/);
assert.match(XHOSA_COMMAND_COMPLICATIONS.note, /House Command \(\+2\).*Integrated Command \(\+3\).*Liaison is \+1/);
assert.match(XHOSA_COMMAND_COMPLICATIONS.provisional.join(" "), /Command Rights modifier to both secondary rolls.*exactly two.*secondary Roll Twice.*duplicate non-No Complication.*duplicate No Complication.*do not recurse/i);
assert.match(xhosaTrack1.sourceRefs.join(" "), /pp\. 120–123.*Recon p\. 174.*p\. 29.*p\. 30.*pp\. 150–156.*master errata/);
const xhosaTrack2 = xhosa.tracks[1].variant;
assert.equal(xhosaTrack2.displayName, "Operation Cold Relief · Supply Breakthrough");
assert.match(xhosaTrack2.setupDetails.join(" "), /four MASH vehicles/);
assert.match(xhosaTrack2.setupDetails.join(" "), /lack the MASH special ability/);
assert.match(xhosaTrack2.setupDetails.join(" "), /50 VP per delivered truck/);
assert.match(xhosaTrack2.setupDetails.join(" "), /Draconis Combine home edge.*Defender’s home edge/);
assert.match(xhosaTrack2.setupDetails.join(" "), /no trucks escape, the Draconis Combine wins the track regardless of VP.*no automatic winner/i);
assert.equal(xhosaTrack2.objectives.filter(objective => objective.id === "supply-trucks-exit").length, 1);
assert.equal(xhosaTrack2.objectives.filter(objective => objective.id === "stop-supply-trucks").length, 1);
assert.equal(xhosaTrack2.objectives.find(objective => objective.id === "supply-trucks-exit").repeatable, true);
assert.equal(xhosaTrack2.objectives.find(objective => objective.id === "stop-supply-trucks").repeatable, true);
assert.equal(xhosaTrack2.objectives.find(objective => objective.id === "supply-trucks-exit").maxCount, 4);
assert.equal(xhosaTrack2.objectives.find(objective => objective.id === "stop-supply-trucks").combinedMax, 4);
assert.equal(xhosaTrack2.objectives.find(objective => objective.id === "supply-trucks-exit").combinedGroup, "xhosa-logistics-trucks");
assert.match(xhosaTrack2.objectives.find(objective => objective.id === "supply-trucks-exit").text, /Defender’s home edge/);
assert.match(xhosaTrack2.objectives.find(objective => objective.id === "stop-supply-trucks").text, /destroyed, crippled, or otherwise prevented/);
assert.equal(xhosaTrack2.objectives.filter(objective => !["supply-trucks-exit", "stop-supply-trucks"].includes(objective.id)).length, TRACKS.find(track => track.id === "breakthrough").objectives.length, "all standard Breakthrough objectives remain");
assert.equal(50 + 300 + 100 + (4 * 50), 650, "Federated Suns maximum remains 650 VP");
assert.equal(50 + 300 + 100 + (4 * 50), 650, "Draconis Combine maximum remains 650 VP");
assert.equal(xhosaTrack2.tacticalSupport, XHOSA_LOGISTICS_SUPPORT);
assert.match(XHOSA_LOGISTICS_SUPPORT[0].details.join(" "), /four additional.*do not have the MASH.*Movement Phase of Turn 1.*Defender’s home edge.*no trucks escape, the Draconis Combine wins/i);
assert.equal(xhosaTrack1.tacticalSupport, undefined, "logistics support is Breakthrough-only");
assert.equal(xhosaTrack1.temporaryHires, XHOSA_TEMPORARY_HIRES);
assert.deepEqual(XHOSA_TEMPORARY_HIRES.map(hire => [hire.name, hire.unit, hire.bv, hire.pv, hire.gunnery, hire.piloting, hire.alphaStrikeSkill, hire.edge]), [["Avery", "Wasp WSP-5A", "517", "17", "4", "5", "4", "2"], ["Morgan", "Stinger STG-6G", "503", "18", "4", "5", "4", "2"]]);
assert.match(xhosaTrack1.temporaryHireNote, /one paired hire.*two-thirds.*p\. 29.*200 SP.*permanently for free/i);
for (const delivered of [0, 1, 2, 3, 4]) {
  const result = evaluateXhosaTruckOutcome(delivered, 4 - delivered);
  assert.deepEqual([result.federatedSunsTruckVp, result.draconisCombineTruckVp], [delivered * 50, (4 - delivered) * 50]);
  assert.equal(result.automaticWinner, delivered === 0 ? "draconis-combine" : null, "only zero escaping trucks produces an automatic winner");
}
assert.deepEqual(evaluateXhosaTruckOutcome(3, 2), { delivered: 3, stopped: 1, unresolved: 0, federatedSunsTruckVp: 150, draconisCombineTruckVp: 50, automaticWinner: null }, "combined truck outcomes never exceed four");
assert.equal(evaluateXhosaTruckOutcome(0, 3).automaticWinner, null, "in-progress counts do not produce an irrevocable winner");
const xhosaAssault = xhosa.tracks[2].outcomes["federated-suns"].variant;
const xhosaStrike = xhosa.tracks[2].outcomes["draconis-combine"].variant;
assert.equal(xhosaAssault.displayName, "Operation Cold Relief · Counterattack");
assert.match(xhosaAssault.summary, /Federated Suns won Track 2/);
assert.match(xhosaAssault.setupDetails.join(" "), /Federated Suns.*Attacker.*Assault/);
assert.equal(xhosaStrike.displayName, "Operation Cold Relief · Strike");
assert.match(xhosaStrike.summary, /Draconis Combine won Track 2/);
assert.match(xhosaStrike.setupDetails.join(" "), /Draconis Combine.*Attacker.*Strike/);
assert.equal(xhosaStrike.page, 123);
assert.match(xhosaTrack1.special.join(" "), /Avery pilots a Wasp WSP-5A/);
assert.match(xhosaTrack1.special.join(" "), /Morgan pilots a Stinger STG-6G/);
assert.match(xhosaTrack1.special.join(" "), /Purchase Options/);
assert.match(xhosaTrack1.special.join(" "), /automatically Retainer contracts/);
assert.match(XHOSA_PROVISIONAL_RULES[0], /Track 2 is a draw.*unresolved/i);
assert.doesNotMatch(XHOSA_PROVISIONAL_RULES.join(" "), /home edge/i, "the exit edge is official errata, not a provisional interpretation");
assert.match(app, /interactiveComplicationContracts.*xhosa-vii/);
assert.match(app, /simplifiedContracts.*xhosa-vii/);
assert.match(app, /\["le-blanc", "xhosa-vii"\]\.includes/);
assert.match(app, /function currentObjectives\(\)/);
assert.match(app, /objective\.combinedGroup.*objective\.combinedMax/s);
assert.match(app, /currentObjectives\(\)\.find\(item => item\.id === button\.dataset\.objective\)/);
assert.match(app, /complicationEffectRows/);
assert.match(app, /LOGISTICS TRUCK OUTCOME · CURRENT TRACK/);
assert.match(app, /Current counts are provisional during play/);
assert.match(app, /Objective VP is still scored normally/);
assert.doesNotMatch(TRACKS.find(track => track.id === "breakthrough").setup.join(" "), /MASH vehicles/);
assert.doesNotMatch(TRACKS.find(track => track.id === "breakthrough").objectives.map(objective => objective.text).join(" "), /logistics truck/);
const actOfPiracy = HOT_SPOTS.find(item => item.id === "act-of-piracy");
assert.equal(actOfPiracy.source, "Draconis Reach pp. 124–127");
assert.match(actOfPiracy.note, /one-track contracts/);
assert.deepEqual(actOfPiracy.sides.map(side => [side.id, side.faction]), [["pirates", "Mercenary"], ["law", "Mercenary"]], "both permanent commands are Mercenary forces");
assert.deepEqual(actOfPiracy.tracks.map(track => [track.sequence, track.trackId, track.attacker, track.defender]), [
  [1, "objective-raid", "pirates", "law"]
]);
const actOfPiracyVariant = actOfPiracy.tracks[0].variant;
assert.equal(actOfPiracyVariant.displayName, "Act of Piracy · Objective Raid");
assert.equal(actOfPiracyVariant.type, "Opposing Contract");
assert.equal(actOfPiracyVariant.pageRef, "pp. 124–127");
assert.match(actOfPiracyVariant.setup.join(" "), /two Medium objective buildings/);
assert.match(actOfPiracyVariant.setup.join(" "), /Pirates are always the Attacker/);
assert.match(actOfPiracyVariant.setupDetails.join(" "), /both sides are player-controlled Mercenary commands/);
assert.match(actOfPiracyVariant.setupDetails.join(" "), /The Law rolls 1D6/);
assert.match(actOfPiracyVariant.setupDetails.join(" "), /Pirates then roll 1D6/);
assert.match(actOfPiracyVariant.setupDetails.join(" "), /generated local Militia Garrison force/);
assert.match(actOfPiracyVariant.setupDetails.join(" "), /Beaumont.*Agricultural machinery.*Federated Suns/);
assert.match(actOfPiracyVariant.setupDetails.join(" "), /De Berry.*Mining machinery.*Ice/);
assert.match(actOfPiracyVariant.setupDetails.join(" "), /Tancredi IV.*Laser weapons.*repair-only/);
assert.match(actOfPiracyVariant.setupDetails.join(" "), /Mirach.*Ores.*Low Gravity/);
assert.match(actOfPiracyVariant.setupDetails.join(" "), /Johnsondale.*Combat vehicles.*components or completed vehicles/);
assert.match(actOfPiracyVariant.setupDetails.join(" "), /Hazelhurst.*Casks of wine.*half their MV/);
assert.match(actOfPiracyVariant.setupDetails.join(" "), /Piracy Goods & Components Table/);
assert.match(actOfPiracyVariant.special.join(" "), /if either player successfully completes the track/);
assert.match(actOfPiracyVariant.special.join(" "), /no employer, combat bonus, or Base Pay/);
assert.match(actOfPiracyVariant.special.join(" "), /negative warchest becomes debt/);
assert.match(actOfPiracyVariant.special.join(" "), /Sea Fox Purchase Options Table/);
assert.equal(actOfPiracyVariant.commandComplications, ACT_OF_PIRACY_COMMAND_COMPLICATIONS);
assert.equal(ACT_OF_PIRACY_COMMAND_COMPLICATIONS.sharedSingle, true);
assert.equal(ACT_OF_PIRACY_COMMAND_COMPLICATIONS.singleResult, true);
assert.deepEqual(ACT_OF_PIRACY_COMMAND_COMPLICATIONS.rows.map(row => row.roll), ["1–3", "4", "5", "6"]);
assert.match(ACT_OF_PIRACY_COMMAND_COMPLICATIONS.note, /entire track, not one roll per player/);
assert.match(actOfPiracyVariant.commandComplications.rows[1].text, /two Minefield Supports/);
assert.match(actOfPiracyVariant.commandComplications.rows[1].text, /independent two-Minefield allowance for each player/);
assert.match(actOfPiracyVariant.commandComplications.rows[1].text, /overrides Objective Raid’s ordinary Attacker Minefield restriction/);
assert.match(actOfPiracyVariant.commandComplications.rows[1].text, /Core Rulebook with errata v0\.1 p\. 156, verified in the originating Chat/);
assert.match(actOfPiracyVariant.commandComplications.rows[1].text, /Printed cross-references retained: BMM p\. 79, AS:CE p\. 56/);
assert.match(actOfPiracyVariant.commandComplications.rows[2].text, /half.*rounded up/);
assert.match(actOfPiracyVariant.commandComplications.rows[3].text, /Mud adds \+1 MP per hex.*entering mud requires a Piloting Skill Roll.*all PSRs made in mud.*\+1/s);
assert.match(actOfPiracyVariant.commandComplications.rows[3].text, /replace rather than stack.*Core Rulebook with errata v0\.1 pp\. 123–124/s);
assert.match(actOfPiracyVariant.commandComplications.rows[3].text, /bog down/);
assert.match(actOfPiracyVariant.commandComplications.rows[3].text, /AS:CE p\. 60 was not independently inspected in Local Work/);
assert.equal(ACT_OF_PIRACY_COMMAND_COMPLICATIONS.rows.some(row => /roll twice/i.test(row.name)), false);
assert.equal(actOfPiracy.opforMode, "source-table");
assert.deepEqual(actOfPiracyVariant.sourceRolls.map(roll => [roll.id, roll.options.length]), [
  ["law-protected-system", 6],
  ["pirates-attacked-system", 6]
]);
assert.match(actOfPiracyVariant.sourceRolls[0].note, /Law rolls 1D6/);
assert.match(actOfPiracyVariant.sourceRolls[1].note, /Pirates roll 1D6/);
assert.match(actOfPiracyVariant.sourceRefs.join(" "), /pp\. 124–127.*p\. 171.*p\. 30.*pp\. 150–156.*p\. 186.*pp\. 25, 36, 176/);
assert.match(actOfPiracyVariant.sourceRefs.join(" "), /Core Rulebook with errata v0\.1 pp\. 121–124, 156 \(verified in the originating Chat\)/);
assert.match(actOfPiracyVariant.sourceRefs.join(" "), /BMM p\. 79.*AS:CE pp\. 56, 60.*not independently verified in Local Work/);
const piracyBattlefieldText = actOfPiracyVariant.battlefieldRules.map(rule => rule.text).join(" ");
assert.match(piracyBattlefieldText, /De Berry.*scenario-specific \+4.*do not stack the general \+1 ice modifier.*Core Rulebook with errata v0\.1 p\. 124/s);
assert.doesNotMatch(piracyBattlefieldText, /\+5/);
assert.match(piracyBattlefieldText, /Mirach.*\+1 Walking\/Cruising MP.*\+2 inches MV.*no G-rating.*Core Rulebook with errata v0\.1 p\. 121/s);
assert.match(piracyBattlefieldText, /Hazelhurst.*Alpha Strike.*half its MV or 8 inches.*without destroying the cargo/s);
assert.equal(actOfPiracyVariant.battlefieldProvisional.length, 1, "Acts of Piracy has only the approved Hazelhurst BattleTech interpretation");
assert.match(actOfPiracyVariant.battlefieldProvisional[0].text, /BattleTech — approved provisional interpretation.*half its applicable movement allowance or 4 hexes.*whichever is lower.*does not decide rounding.*automate cargo destruction/s);
assert.deepEqual(actOfPiracyVariant.battlefieldProvisional[0].whenSelection, { sourceRollId: "pirates-attacked-system", value: "6" });
assert.match(ACT_OF_PIRACY_COMMAND_COMPLICATIONS.ref, /Core Rulebook with errata v0\.1 pp\. 123–124, 156.*originating Chat.*BMM p\. 79.*AS:CE pp\. 56, 60.*not independently verified in Local Work/s);
assert.equal(actOfPiracyVariant.selectionControls[0].id, "johnsondale-loot");
assert.deepEqual(actOfPiracyVariant.selectionControls[0].options.map(option => option.value), ["components", "completed-vehicles"]);
assert.equal(actOfPiracyVariant.selectionControls[0].visibleWhen.sourceRollId, "pirates-attacked-system");
assert.deepEqual(Object.keys(ACT_OF_PIRACY_TERRAIN_TABLES).sort(), ["grassland", "hills", "mountains", "savannah", "urban"]);
assert.equal(Object.values(ACT_OF_PIRACY_TERRAIN_TABLES).every(table => table.rows.length === 6), true, "all five source mapsheet tables preserve six reference-only results");
assert.deepEqual(ACT_OF_PIRACY_SYSTEMS.map(system => [system.roll, system.name, system.terrain, system.militiaFaction]), [
  [1, "Beaumont", "Savannah", "Federated Suns"],
  [2, "De Berry", "Grassland", "Mercenary"],
  [3, "Tancredi IV", "Urban", "Draconis Combine"],
  [4, "Mirach", "Mountains", "Mercenary"],
  [5, "Johnsondale", "Urban", "Federated Suns"],
  [6, "Hazelhurst", "Hills", "Raven Alliance"]
]);
let matchingPiracyBranches = 0;
let differentPiracyBranches = 0;
for (let protectedRoll = 1; protectedRoll <= 6; protectedRoll += 1) {
  for (let attackedRoll = 1; attackedRoll <= 6; attackedRoll += 1) {
    const scenario = resolveActOfPiracyScenario(protectedRoll, attackedRoll);
    assert.equal(scenario.attackedSystem.roll, attackedRoll);
    assert.equal(scenario.militiaRequired, protectedRoll !== attackedRoll);
    if (protectedRoll === attackedRoll) {
      matchingPiracyBranches += 1;
      assert.equal(scenario.branch, "same-system");
      assert.equal(scenario.militiaFaction, null);
    } else {
      differentPiracyBranches += 1;
      assert.equal(scenario.branch, "different-system");
      assert.equal(scenario.militiaFaction, ACT_OF_PIRACY_SYSTEMS[attackedRoll - 1].militiaFaction);
    }
  }
}
assert.equal(matchingPiracyBranches, 6);
assert.equal(differentPiracyBranches, 30);
assert.equal(resolveActOfPiracyScenario(null, 1).branch, "unresolved");
assert.equal(resolveActOfPiracyScenario(1, null).branch, "unresolved");
assert.equal(resolveActOfPiracyScenario(1, 5).johnsondaleChoiceRequired, true);
assert.equal(resolveActOfPiracyScenario(1, 5, "components", 3).strikerSupportCount, 0);
assert.equal(resolveActOfPiracyScenario(1, 5, "completed-vehicles", 1).strikerSupportCount, 2);
assert.equal(resolveActOfPiracyScenario(1, 5, "completed-vehicles", 2).strikerSupportCount, 4);
assert.equal(resolveActOfPiracyScenario(1, 5, "completed-vehicles", 3).strikerSupportCount, 6);
assert.equal(resolveActOfPiracyScenario(1, 4, "completed-vehicles", 3).johnsondaleChoice, "", "stale Johnsondale choice cannot affect another attacked system");
assert.ok(actOfPiracy.contractReference, "Acts of Piracy exposes the collapsed Contract Reference");
assert.match(actOfPiracy.contractReference.summary.join(" "), /N\/A.*0000015A–B.*100 percent \(13\).*0000015B.*60 percent \(9\)/);
assert.match(actOfPiracy.contractReference.summary.join(" "), /Both permanent player commands are Mercenary forces/);
assert.match(actOfPiracy.contractReference.progression.join(" "), /Intensity 1.*Month 1.*Month 2.*Objective Raid.*Month 3/);
assert.match(actOfPiracy.contractReference.progression.join(" "), /TN 9\+.*−2.*1 Reputation per 500 SP/);
assert.match(actOfPiracy.contractReference.victory.join(" "), /equal VP means neither.*Goods roll 4.*2,500 SP.*3,000 SP.*1,900 SP/);
assert.match(actOfPiracy.contractReference.purchaseOptions.join(" "), /7\+.*11\+.*Sea Fox Purchase Options Table/);
assert.doesNotMatch(TRACKS.find(track => track.id === "objective-raid").setup.join(" "), /Pirates are always the Attacker/);
assert.doesNotMatch(TRACKS.find(track => track.id === "objective-raid").special.join(" "), /Piracy contract terms cannot be negotiated/);
assert.ok(app.includes("sourceRollSelections") && app.includes("data-source-roll-id"), "Act of Piracy source-roll selectors are wired");
assert.ok(app.includes('opforMode === "source-table"'), "source-defined opposing-force tables can disable generic OpFor controls");
assert.match(app, /function actOfPiracyScenario\(\)/);
assert.match(app, /sourceRollId/);
assert.match(app, /Generate the local Militia Garrison/);
assert.match(app, /Militia Garrison with a \+0 force-type modifier/);
assert.match(app, /SYSTEM RESOLUTION REQUIRED/);
assert.match(app, /JOHNSONDALE · RAID OBJECTIVE REQUIRED/);
assert.match(app, /Law support ·.*Striker Light Tanks/);
assert.match(app, /Tie · neither side successfully completes the track/);
assert.match(app, /profile\.table\.singleResult/);
assert.match(app, /type = profile\.table\.singleResult \? "radio" : "checkbox"/);
assert.match(app, /Protected:.*Attacked:.*Raid objective:/s);
assert.match(app, /referenceTrack\.battlefieldProvisional \|\| \[\][\s\S]*variantConditionMatches\(sequence, rule\.whenSelection\)/, "conditional battlefield provisional notes render only for their selected branch");
const gameWorlds = HOT_SPOTS.find(item => item.id === "game-worlds");
assert.ok(gameWorlds, "Game Worlds is available as a Hot Spot");
assert.equal(gameWorlds.source, "Draconis Reach pp. 128–131");
assert.equal(gameWorlds.tracks.length, 3, "Game Worlds exposes the source intensity of one to three duel tracks");
assert.equal(gameWorlds.opforMode, "gladiator");
assert.deepEqual(gameWorlds.sides.map(side => [side.name, side.faction]), [["Attacker", "Duelist"], ["Defender", "Duelist"]], "Game Worlds uses neutral tactical duelist roles");
assert.doesNotMatch(JSON.stringify(gameWorlds), /Command Complication/, "Game Worlds does not invent Command Complications");
assert.equal(SPECIAL_TRACKS.find(track => track.id === "game-world-duel").objectives.length, 10, "Game Worlds has the complete duel objective list");
for (const track of gameWorlds.tracks) {
  assert.equal(track.resultLabel, "Game world");
  assert.deepEqual(track.results.map(result => result.id), ["carcassonne", "xhosa-vii", "tybalt"]);
  for (const result of track.results) {
    assert.equal(result.trackId, "game-world-duel");
    assert.deepEqual(result.variant.selectionControls.map(control => control.id), ["duel-mode", "duel-class"]);
    assert.equal(result.variant.gladiatorGenerator.skillLevels.rows.length, 3);
    assert.match(result.variant.special.join(" "), /Victory is Victory/);
    assert.match(result.variant.special.join(" "), /Turn 12/);
    assert.deepEqual(Object.keys(result.variant.modeDetails), ["solo", "team"]);
    assert.equal(result.variant.modeDetails.solo.provisionalRules.length, 0, "team interpretations are absent from solo mode");
    assert.deepEqual(result.variant.modeDetails.team.provisionalRules, GAME_WORLDS_PROVISIONAL_RULES);
  }
}
const carcassonne = gameWorlds.tracks[0].results.find(result => result.id === "carcassonne").variant;
assert.match(carcassonne.setupDetails.join(" "), /Fungal Crevasse/);
assert.match(carcassonne.setupDetails.join(" "), /No Class Six/);
assert.deepEqual(carcassonne.selectionControls[1].options.map(option => option.value), ["light", "medium", "heavy", "assault"]);
assert.deepEqual(carcassonne.referenceTables[0].rows, GAME_WORLDS_CARCASSONNE_MAPSHEETS);
const carcassonneRules = carcassonne.special.join(" ");
assert.match(carcassonneRules, /BattleTech.*Poisonous—Tainted.*XCT troops.*double combat damage/is);
assert.match(carcassonneRules, /30 turns.*Fortress.*Castles Brian.*Environmental Sealing.*1D6 damage/is);
assert.match(carcassonneRules, /unsealed vehicle.*Crew Killed after 90 turns/is);
assert.doesNotMatch(carcassonneRules, /BattleTech[^.]*Caustic|BattleTech[^.]*Crew Stunned|Toxic-atmosphere prohibitions apply/is);
assert.match(carcassonneRules, /Hull Integrity.*2D6.*10\+.*automatic breach.*all armor/is);
assert.match(carcassonneRules, /only cockpit breaches affect.*’Mechs and aerospace units/is);
assert.match(carcassonneRules, /BattleTech.*permanent Dusk.*weapon attacks receive \+1 TN.*−1 per full 25 heat/is);
assert.match(carcassonneRules, /conventional infantry ignore.*Searchlights do not cancel.*Level 1 or higher/is);
assert.match(carcassonneRules, /Ultra Sublevel.*along the ground.*immediately destroyed/is);
assert.match(carcassonneRules, /every time.*Light or Heavy Woods.*roll 1D6.*on 6.*cumulative \+1.*maximum \+3/is);
assert.match(carcassonneRules, /every End Phase.*on 6 increase.*maximum \+3/is);
assert.match(carcassonneRules, /preceding End Phase.*Walking\/Cruising.*TAG.*indirect LRM.*C³.*Guardian ECM/is);
assert.match(carcassonneRules, /Piloting Skill Roll.*Success removes all spores.*failure deals 1D6.*excluding a ’Mech’s head/is);
assert.match(carcassonneRules, /Alpha Strike.*Tainted Atmosphere \(Caustic\).*Environmental Sealing \(SEAL\).*\+1 damage/is);
assert.match(carcassonneRules, /Crew Stunned.*cannot move or attack.*next turn.*immobile target/is);
assert.match(carcassonneRules, /Alpha Strike.*permanent Dusk.*\+1 TN.*BattleMech attacker.*SRCH.*illuminated target/is);
assert.match(carcassonneRules, /Aerospace units ignore darkness.*2 inches.*including the light-bearing unit/is);
const carcassonneFungalSpores = carcassonne.special.find(rule => rule.startsWith("Alpha Strike — Fungal Spores:"));
assert.match(carcassonneFungalSpores, /Moving through fungal spores requires an initial 1D6 check\./, "Alpha Strike fungal movement requires an initial check, including movement shorter than 2 inches");
assert.match(carcassonneFungalSpores, /Each 2 inches of movement through fungal spores requires an additional 1D6 check\./, "Alpha Strike fungal movement requires additional checks beyond the initial check");
assert.match(carcassonneFungalSpores, /A result of 6 on any check attaches one spore, to a maximum of three\./, "initial and additional fungal checks share the attachment result and cap");
assert.match(carcassonne.special.join(" "), /maximum of three.*−2, −4, or −6 inches.*one total −1 TMM penalty/is);
assert.match(carcassonne.special.join(" "), /Standstill or Ground.*Skill \+1.*0\* damage/is);
assert.match(carcassonneRules, /Do not use the BattleTech End Phase spread rule/is);
assert.doesNotMatch(carcassonneRules, /external source is unavailable|not independently available/i);
assert.match(carcassonne.sourceRefs.join(" "), /MapPack: Alien Worlds.*v7\.01 pp\. 50, 58, 62.*v7\.02 errata.*TO.*pp\. 52, 54, 56/is);
const xhosaGameWorld = gameWorlds.tracks[0].results.find(result => result.id === "xhosa-vii").variant;
assert.match(xhosaGameWorld.special.join(" "), /Freezing Blizzard/);
assert.match(xhosaGameWorld.special.join(" "), /50 percent to combat pay/);
assert.match(xhosaGameWorld.setupDetails.join(" "), /Easter/);
assert.deepEqual(xhosaGameWorld.selectionControls[1].options.map(option => option.value), ["light", "medium", "heavy", "assault", "open"]);
assert.deepEqual(xhosaGameWorld.referenceTables[0].rows, GAME_WORLDS_XHOSA_MAPSHEETS);
assert.match(xhosaGameWorld.special.join(" "), /double actual distance solely when determining range modifiers.*damage uses actual range/is);
assert.doesNotMatch(xhosaGameWorld.special.join(" "), /flat \+2/i);
const tybalt = gameWorlds.tracks[0].results.find(result => result.id === "tybalt").variant;
assert.match(tybalt.setupDetails.join(" "), /collapsed, with CF 0/);
assert.match(tybalt.special.join(" "), /Tybalt Hiring Hall.*Clan Sea Fox Purchase Options Table/);
assert.match(tybalt.sourceRefs.join(" "), /pp\. 69–70.*p\. 176.*pp\. 182–186.*master errata/is);
assert.deepEqual(tybalt.selectionControls[1].options.map(option => option.value), ["light", "medium", "heavy", "open"]);
assert.deepEqual(tybalt.referenceTables[0].rows, GAME_WORLDS_TYBALT_MAPSHEETS);
assert.deepEqual(tybalt.temporaryHires, GAME_WORLDS_TYBALT_HIRES);
assert.match(gameWorlds.contractReference.summary.join(" "), /Contract number N\/A.*Employer None.*Intensity 1–3.*No ordinary Base Pay/is);
assert.match(gameWorlds.contractReference.summary.join(" "), /Carcassonne 5.*Xhosa VII 10.*Tybalt 3/is);
assert.match(gameWorlds.contractReference.victory.join(" "), /two duel victories within three months.*\+1 Reputation.*Light ×2.*Open ×6/is);
assert.match(gameWorlds.contractReference.victory.join(" "), /100 SP for Victory!.*50 SP for Nice showing.*10 SP for Head Shot/is);
assert.match(gameWorlds.contractReference.purchaseOptions.join(" "), /Carcassonne and Xhosa VII.*5\+.*11\+.*Federated Suns/is);
assert.match(gameWorlds.contractReference.purchaseOptions.join(" "), /Tybalt.*2\+.*7\+.*10\+.*Clan Sea Fox/is);
assert.match(gameWorlds.contractReference.purchaseOptions.join(" "), /Regular Dispossessed.*Veteran Dispossessed.*Le Lion d’Or/is);
assert.equal(GAME_WORLDS_TYBALT_HIRES.length, 2, "only named pilots with complete printed stats use named-hire cards");
assert.match(GAME_WORLDS_TYBALT_HIRES.find(hire => hire.id === "frankie-amir").abilities, /official errata.*deletes Lucky \(2\)/i, "Frankie Amir incorporates the official p. 69 ability deletion");
const duelObjectives = SPECIAL_TRACKS.find(track => track.id === "game-world-duel").objectives;
assert.deepEqual(duelObjectives.map(objective => objective.name), ["Orders", "Victory!", "Nice showing", "Shoot Them", "Beat Them", "Head Shot", "Crushing Blow", "Turning It Around", "Humiliating Shot", "Boom!"]);
assert.deepEqual(duelObjectives.find(objective => objective.id === "duel-victory").vpOptions, [100, 200]);
assert.deepEqual(duelObjectives.find(objective => objective.id === "duel-nice-showing").vpOptions, [50, 100]);
const headShot = duelObjectives.find(objective => objective.id === "duel-head-shot");
assert.deepEqual(headShot.eventValues.map(event => [event.id, event.vp]), [["head-hit", 10], ["natural-12-critical", 20]]);
assert.equal(calculateGameWorldEventVp(headShot.eventValues, { "head-hit": 2, "natural-12-critical": 3 }), 80);
assert.equal(gameWorldTeamLossThresholdMet(50, 100), false, "exactly half does not end a team duel");
assert.equal(gameWorldTeamLossThresholdMet(51, 100), true, "more than half ends a team duel");
assert.deepEqual(evaluateGameWorldDuelVictory(true, false), { winner: "attacker", manual: false, text: "Attacker wins the duel via Victory!" });
assert.deepEqual(evaluateGameWorldDuelVictory(false, true), { winner: "defender", manual: false, text: "Defender wins the duel via Victory!" });
assert.equal(evaluateGameWorldDuelVictory(false, false).winner, null, "VP alone cannot create a duel winner");
assert.equal(evaluateGameWorldDuelVictory(true, true).manual, true, "simultaneous Victory marks remain manual");
assert.match(SPECIAL_TRACKS.find(track => track.id === "game-world-duel").special.join(" "), /100 SP for Victory!/);
assert.ok(app.includes("selectionValues") && app.includes("data-selection-id"), "Game Worlds setup selectors are wired");
assert.ok(app.includes('opforMode === "gladiator"') && app.includes("renderGladiatorGenerator") && app.includes("renderGameWorldTeamGenerator"), "solo and team generated opposition use distinct procedures");
assert.match(app, /gameWorldScoringContext[\s\S]*world[\s\S]*mode[\s\S]*duelClass[\s\S]*scale/, "Game Worlds scoring state is isolated by world, mode, class, and team Scale");
assert.match(app, /gameWorldMode\(\) !== "team"/, "the normal Scale selector is hidden in solo mode");
assert.deepEqual(Object.keys(GAME_WORLDS_DOBLESS_RATS), ["Draconis Combine", "Federated Suns", "Republic of the Sphere", "Mercenary"]);
assert.deepEqual(GAME_WORLDS_DOBLESS_RATS["Draconis Combine"], { battleMechs: "p. 182", vehicles: "p. 184", standardComposition: "Draconis Combine standard Opposing Force Table available from p. 186 onward" });
assert.deepEqual(GAME_WORLDS_DOBLESS_RATS["Federated Suns"], { battleMechs: "p. 182", vehicles: "p. 184", standardComposition: "Federated Suns standard Opposing Force Table available from p. 186 onward" });
assert.deepEqual(GAME_WORLDS_DOBLESS_RATS["Republic of the Sphere"], { battleMechs: "p. 183", vehicles: "p. 185", standardComposition: "No corresponding Republic standard Opposing Force composition table is printed; its unit RATs are available" });
assert.deepEqual(GAME_WORLDS_DOBLESS_RATS.Mercenary, { battleMechs: "p. 183", vehicles: "p. 185", standardComposition: "Mercenary standard Opposing Force Table available from p. 186 onward" });
assert.match(app, /const choices = \["Draconis Combine", "Mercenary", "Federated Suns"\]/, "Republic is not a valid retained team-faction choice");
assert.match(app, /Republic of the Sphere \(2–4\) is reroll-only/, "team generator displays the confirmed Republic reroll instruction");
assert.match(app, /Reroll Republic.*no rules for how to use the RATs to make a team/i, "team generator preserves the accepted clarification wording");
assert.match(app, /const selectedFaction = choices\.includes\(storedFaction\) \? storedFaction : ""/, "legacy or mode-switched Republic state cannot remain a valid team selection");
assert.match(app, /opforTableByFaction\[selectedFaction\][\s\S]*OPPOSING_FORCE_TABLES\[tableId\]/, "team generator uses the centralized standard opposing-force tables");
assert.match(app, /table\?\.scales\[String\(Math\.min\(3, Math\.max\(1, state\.scale\)\)\)\]/, "team composition follows the applicable selected Scale");
assert.match(app, /renderGameWorldTeamGenerator[\s\S]*opforRollOptions\(\)[\s\S]*Choose the result rolled at the table/, "team generator supports a manual table roll without automated dice");
assert.doesNotMatch(app, /Approved provisional alternative:|Republic results are not rerolled or replaced|Manual faction-RAT construction/, "superseded AMB-004 team construction is removed");
assert.equal(GAME_WORLDS_PROVISIONAL_RULES.length, 3, "AMB-001 through AMB-003 remain and obsolete AMB-004 is absent");
assert.match(gameWorlds.contractReference.purchaseOptions.join(" "), /NCKestrel’s Discord response from 27 November 2026.*8:13 PM.*Reroll Republic.*no rules for how to use the RATs to make a team.*time zone is not established.*forum post #40.*not published master errata/is, "Game Worlds records the accepted clarification date without changing its resolved rule");
assert.match(app, /renderGladiatorGenerator[\s\S]*one ’Mech only/, "solo generation retains the printed one-Mech procedure and Dobless RAT reference");
assert.match(html, /Game Worlds supporting sources:[\s\S]*MapPack: Alien Worlds[\s\S]*v7\.02 errata[\s\S]*Tactical Operations[\s\S]*forum post #40[\s\S]*not published master errata/is, "central Rules Sources records clarification and supplemental provenance");
assert.match(app, /evaluateGameWorldDuelVictory/, "Game Worlds winner display uses Victory! rather than the VP lead");
assert.match(app, /data-event=/, "distinct Head Shot scoring events have separate controls");
assert.match(app, /input\.dataset\.objective \|\| input\.dataset\.vpObjective/, "variable VP selectors resolve the objective from their data-vp-objective attribute");
assert.ok(html.includes('id="scale-choice"'), "Force Scale control has a scoped container for source-specific hiding");
assert.ok(css.includes("gladiator-tables") && css.includes("event-counter-group"), "Gladiator and event controls retain focused responsive styling");
assert.match(css, /reference-objective-head, \.reference-objective-subhead \{ align-items: flex-start; flex-direction: column; \}/, "mobile objective references stack instead of expanding the page width");
const mallory = HOT_SPOTS.find(item => item.id === "mallorys-world");
assert.ok(mallory, "Mallory’s World is available as a Hot Spot");
assert.equal(mallory.name, "Mallory’s World");
assert.equal(mallory.region, "Loneliness Island");
assert.equal(mallory.trackSelectorLabel, "Strategic Hex Type");
assert.equal(mallory.fixedScale, 3, "Mallory’s World is fixed to Scale 3 in the browser");
assert.equal(mallory.fixedScaleNote, "Mallory's World is designed and balanced for Scale 3. See Veteran Command (p. 19) for starting directly at this Scale.");
assert.deepEqual(mallory.sides.map(side => [side.id, side.faction]), [
  ["dragon-banner", "Draconis Combine"],
  ["sword-sunburst", "Federated Suns"]
]);
const malloryPlayableTracks = mallory.tracks.filter(track => track.trackId && !track.finalBattle);
assert.equal(malloryPlayableTracks.length, 13, "Mallory’s World exposes all 13 playable strategic hex types");
assert.deepEqual([
  protection.tracks[0].trackId,
  sunPrairie.tracks.find(track => track.trackId === "recon").trackId,
  tigress.tracks[0].phases.recon.trackId,
  xhosa.tracks[0].trackId,
  mallory.tracks[0].trackId
], ["recon", "recon", "recon", "recon", "recon"], "Protection, Sun Prairie, Tigress, Xhosa VII, and Mallory’s World inherit shared Recon Deny scoring");
assert.deepEqual(malloryPlayableTracks.map(track => [track.label, track.trackId]), [
  ["Empty Hexes", "recon"],
  ["Operating Base / Landing Zone", "retreat"],
  ["AgroMech Repair Facilities", "defend"],
  ["Defensive Position", "assault"],
  ["Irrigation Control", "pushback"],
  ["BPWW Facilities", "meeting-engagement"],
  ["Boshi-gumi Yakuza Operating Bases", "strike"],
  ["City Hexes", "pursuit"],
  ["Manufacturing Plant", "objective-raid"],
  ["Communication Array", "objective-raid"],
  ["Biotech Research Centre", "breakthrough"],
  ["Shipping Port", "flank"],
  ["Training Simulators", "pushback"]
], "each strategic hex type resolves to its printed standard track without collapsing duplicate track types");
for (const hexTrack of malloryPlayableTracks) {
  const standardTrack = TRACKS.find(track => track.id === hexTrack.trackId);
  assert.ok(standardTrack, hexTrack.label + " resolves to an existing standard track");
  assert.equal(hexTrack.roleChoice, true, hexTrack.label + " lets the user identify the strategic attacking formation");
  assert.equal(hexTrack.roleChoiceRequired, true, hexTrack.label + " requires an explicit strategic attacking formation");
  assert.deepEqual(hexTrack.variant.objectives, standardTrack.objectives, hexTrack.label + " preserves the standard objective and VP schedule");
  assert.match(hexTrack.variant.setupDetails.join(" "), /Battlefield size: an ordinary engagement uses one BattleTech mapsheet/);
  assert.match(hexTrack.variant.setupDetails.join(" "), /multiple formations participate on both sides.*second BattleTech mapsheet.*Savannah Terrain table/i);
  assert.match(hexTrack.variant.setupDetails.join(" "), /36 × 48-inch Alpha Strike battlefield.*48 × 72 inches.*one side do not trigger expansion/i);
  assert.match(hexTrack.variant.setupDetails.join(" "), /Pre-battle withdrawal: if the defending formation has not yet moved/);
  assert.match(hexTrack.variant.setupDetails.join(" "), /without time to repair/);
  assert.match(hexTrack.variant.special.join(" "), /21 BSP.*Alpha Strike: 5 BSP/);
  assert.match(hexTrack.variant.special.join(" "), /Forced Withdrawal is not in effect/);
  assert.match(hexTrack.variant.special.join(" "), /Command Complications: none/);
  assert.match(hexTrack.variant.special.join(" "), /do not receive the standard Combat Pay/);
  assert.match(hexTrack.variant.special.join(" "), /does not determine eligibility or award those benefits automatically/);
  assert.match(hexTrack.variant.special.join(" "), /scenario-specific force construction and formation rules instead of ordinary Track Force construction.*not required to break their contracts.*do not impose.*two-thirds minimum.*individual formations.*Final Battle/is, hexTrack.label + " displays the confirmed Mallory Track Force exception as ordinary rules text");
  assert.equal(hexTrack.variant.provisionalRules, undefined, hexTrack.label + " does not present the confirmed Mallory Track Force exception as amber provisional text");
}
const malloryRestricted = mallory.tracks.find(track => !track.trackId);
assert.equal(malloryRestricted.label, "RSIS/FABL Research Facility · Hex 0507 · Non-playable");
assert.equal(malloryRestricted.variant.nonPlayable, true);
assert.match(malloryRestricted.variant.setupDetails.join(" "), /No formations may enter this hex/);
assert.match(malloryRestricted.variant.special.join(" "), /No tactical scenario, objectives, VP, or track-end procedure applies/);
const malloryDefensive = mallory.tracks.find(track => track.label === "Defensive Position").variant;
assert.match(malloryDefensive.setupDetails.join(" "), /0307, 0312, 0505, 0510, 0910, and 1004/);
assert.match(malloryDefensive.setupDetails.join(" "), /move four terrain pieces up to 6 inches/);
assert.match(malloryDefensive.setupDetails.join(" "), /Defensive Garrison.*within movement range.*have not moved/i);
const malloryIrrigation = mallory.tracks.find(track => track.label === "Irrigation Control").variant;
assert.match(malloryIrrigation.setupDetails.join(" "), /Wide River.*large building token/i);
assert.match(malloryIrrigation.special.join(" "), /10 contiguous hexes as Depth 1 water/);
assert.match(malloryIrrigation.special.join(" "), /LINGO Landing Zone.*offsets the penalty directly.*MetalEd Discord clarification/i);
assert.doesNotMatch(malloryIrrigation.special.join(" "), /offsets the penalty from choosing a BPWW Landing Zone/i);
assert.deepEqual(malloryIrrigation.sourceRefs, ["Draconis Reach pp. 135–139", "Official Loneliness Island Poster Map (2026)", "Pushback p. 173", "Current Draconis Reach master errata"]);
const malloryBpww = mallory.tracks.find(track => track.label === "BPWW Facilities").variant;
assert.match(malloryBpww.setupDetails.join(" "), /Large Lakes #1.*dock facility/i);
assert.deepEqual(malloryBpww.sourceRefs, ["Draconis Reach pp. 135–139", "Official Loneliness Island Poster Map (2026)", "Meeting Engagement pp. 170–171", "Current Draconis Reach master errata"]);
const malloryCity = mallory.tracks.find(track => track.label === "City Hexes");
assert.equal(malloryCity.reverseRoles, true, "City Pursuit reverses the strategic attacker into the tactical Defender role");
assert.match(malloryCity.variant.setupDetails.join(" "), /Plaza.*Roundabout/);
assert.match(malloryCity.variant.special.join(" "), /additional 21 BSP.*Infantry/);
const standardPursuit = TRACKS.find(track => track.id === "pursuit");
assert.match(standardPursuit.setup[0], /At Scale 1[–-]2, use two mapsheets/);
assert.match(standardPursuit.scaleNotes.join(" "), /two mapsheets.*four mapsheets/i, "standard Pursuit retains its printed Scale-dependent footprint");
assert.deepEqual(malloryCity.variant.setup, standardPursuit.setup.slice(1), "City Pursuit retains standard setup except for the superseded battlefield dimensions");
assert.deepEqual(malloryCity.variant.setupDetails.slice(0, standardPursuit.setupDetails.length), standardPursuit.setupDetails, "City Pursuit inherits the standard deployment and movement-qualification details");
assert.doesNotMatch([...malloryCity.variant.setup, ...malloryCity.variant.scaleNotes, ...malloryCity.variant.setupDetails].join(" "), /At Scale 1.*mapsheets.*Scale 3|two mapsheets.*four mapsheets/i, "City Pursuit does not display standard Pursuit battlefield dimensions");
assert.match(malloryCity.variant.setup.join(" "), /opposite short edge/i, "City Pursuit retains standard home-edge setup");
assert.match(malloryCity.variant.setup.join(" "), /Attacker[’']s home edge/i, "City Pursuit retains standard entry setup");
const malloryOperatingBase = mallory.tracks.find(track => track.label === "Operating Base / Landing Zone").variant;
const standardRetreat = TRACKS.find(track => track.id === "retreat");
assert.match(standardRetreat.setup[0], /At Scale 1[–-]2, use two mapsheets/);
assert.match(standardRetreat.scaleNotes.join(" "), /two mapsheets.*four mapsheets/i, "standard Retreat retains its printed Scale-dependent footprint");
assert.deepEqual(malloryOperatingBase.setup, standardRetreat.setup.slice(1), "Mallory Operating Base retains standard Retreat setup except for the superseded battlefield dimensions");
assert.deepEqual(malloryOperatingBase.setupDetails.slice(0, standardRetreat.setupDetails.length), standardRetreat.setupDetails, "Mallory Operating Base inherits the standard Turn 1 and Turn 2 deployment details");
assert.doesNotMatch([...malloryOperatingBase.setup, ...malloryOperatingBase.scaleNotes, ...malloryOperatingBase.setupDetails].join(" "), /At Scale 1.*mapsheets.*Scale 3|two mapsheets.*four mapsheets/i, "Mallory Operating Base does not display standard Retreat battlefield dimensions");
assert.match(malloryOperatingBase.setup.join(" "), /opposite short edge/i, "Mallory Operating Base retains standard home-edge setup");
assert.match(malloryOperatingBase.setup.join(" "), /Attacker[’']s edge/i, "Mallory Operating Base retains standard entry setup");
assert.deepEqual(malloryOperatingBase.sourceRefs, ["Draconis Reach pp. 135–139", "Official Loneliness Island Poster Map (2026)", "Retreat pp. 174–175", "Current Draconis Reach master errata"]);
const malloryManufacturing = mallory.tracks.find(track => track.label === "Manufacturing Plant").variant;
assert.match(malloryManufacturing.setupDetails.join(" "), /HPG Heliport/);
assert.match(malloryManufacturing.special.join(" "), /additional 24 BSP.*vehicles or emplacements/);
assert.match(mallory.tracks.find(track => track.label === "Communication Array").variant.setupDetails.join(" "), /HPG Offices/);
const malloryBiotech = mallory.tracks.find(track => track.label === "Biotech Research Centre").variant;
assert.match(malloryBiotech.setupDetails.join(" "), /CityTech.*six large building tokens/i);
assert.deepEqual(malloryBiotech.sourceRefs, ["Draconis Reach pp. 135–139", "Official Loneliness Island Poster Map (2026)", "Breakthrough pp. 168–169", "Current Draconis Reach master errata"]);
const malloryShipping = mallory.tracks.find(track => track.label === "Shipping Port").variant;
assert.match(malloryShipping.setupDetails.join(" "), /River Delta\/Drainage Basin #1.*resemble a port/i);
assert.deepEqual(malloryShipping.sourceRefs, ["Draconis Reach pp. 135–139", "Official Loneliness Island Poster Map (2026)", "Flank pp. 170–171", "Current Draconis Reach master errata"]);
const malloryTraining = mallory.tracks.find(track => track.label === "Training Simulators").variant;
assert.match(malloryTraining.setupDetails.join(" "), /Park District/);
assert.deepEqual(malloryTraining.sourceRefs, ["Draconis Reach pp. 135–139", "Official Loneliness Island Poster Map (2026)", "Pushback p. 173", "Current Draconis Reach master errata"]);
assert.equal(mallory.source, "Draconis Reach pp. 132–142 · Official Loneliness Island Poster Map (2026)");
assert.ok(mallory.contractReference, "Mallory exposes the collapsed campaign reference");
assert.match(mallory.contractReference.summary.join(" "), /96 BattleTech BSP.*four formations.*five units.*at least one BattleMech.*15 BSP per command/i);
assert.match(mallory.contractReference.summary.join(" "), /scenario-specific force construction.*not required to break their contracts.*ordinary per-track two-thirds minimum.*individual formations.*Final Battle/is, "Mallory Contract Reference includes the confirmed Track Force exception without amber treatment");
assert.match(mallory.contractReference.progression.join(" "), /Strategic Reinforcement.*up to four.*BPWW Landing Zone adds one replacement/i);
assert.match(mallory.contractReference.victory.join(" "), /ten map turns.*0 Warchest SP.*Biotech Research Centre.*Communication Array.*Training Simulators.*Landing Zone.*Final Battle/i);
assert.deepEqual(mallory.contractReference.provisional, MALLORY_PROVISIONAL_RULES);
assert.match(MALLORY_PROVISIONAL_RULES[0], /15 BSP per command.*15 unrestricted BSP per side.*not published Mallory errata/i);
assert.match(MALLORY_PROVISIONAL_RULES[1], /Defender PV plus 25 percent.*no.*ordinary Scale 3 cap.*rounding.*BV to PV/i);
assert.match(MALLORY_PROVISIONAL_RULES[2], /48 × 72 inches.*multiple formations participate on both sides.*single-formation.*36 × 48 inches.*one-sided/i);
assert.match(MALLORY_PROVISIONAL_RULES[3], /initial contract-strength eligibility requirements.*entering the campaign.*unresolved.*Do not infer a blanket initial-command exemption.*No roster validation/i);
assert.match(mallory.contractReference.progression.join(" "), /Irrigation Control clarification.*LINGO Landing Zone.*offsets the penalty directly.*27 November 2026.*8:38 PM.*time zone is not established.*not published master errata/i);
assert.match(mallory.contractReference.progression.join(" "), /BPWW at 0601\/0614 permits purchases.*premium/i, "genuine BPWW Landing Zone rules remain unchanged");
assert.match(mallory.contractReference.purchaseOptions.join(" "), /BattleMech purchases require a held BPWW hex.*10-percent premium/i, "genuine BPWW purchase rules remain unchanged");
assert.match(mallory.contractReference.purchaseOptions.join(" "), /master errata revision 27 November 2026 at 16:33:26.*forum post #41.*Discord clarification from 27 November 2026.*8:38 PM.*MetalEd’s accepted Mallory Track Force clarification.*28 November 2026.*12:23 AM.*time zone is not established.*not published master errata/is, "Mallory records both accepted clarification dates without inventing a time zone");
assert.match(malloryPlayableTracks[0].variant.special.join(" "), /Forced Withdrawal is not in effect.*shared voluntary-withdrawal rule on p\. 31.*no different objective-adjudication, damage, or repair consequence/i, "Mallory preserves its Forced Withdrawal exception without duplicating the shared withdrawal rule");
assert.doesNotMatch(malloryPlayableTracks[0].variant.special.join(" "), /counts as destroyed only for opposing objective adjudication.*actual damage state/i, "Mallory does not duplicate the shared voluntary-withdrawal consequences");

const malloryFinalBattle = mallory.tracks.find(track => track.finalBattle);
assert.ok(malloryFinalBattle, "Mallory exposes the manually selected Final Battle branch");
assert.equal(malloryFinalBattle.trackId, "assault");
assert.equal(malloryFinalBattle.roleChoiceRequired, true);
assert.equal(malloryFinalBattle.reverseRoles, true, "campaign winner resolves to the tactical Defender");
assert.equal(malloryFinalBattle.disableTakingOneForTeam, true, "Final Battle excludes optional generated opposition");
assert.deepEqual(malloryFinalBattle.variant.objectives, TRACKS.find(track => track.id === "assault").objectives, "Final Battle preserves Assault objective VP");
assert.match(malloryFinalBattle.variant.setupDetails.join(" "), /winner is the tactical Defender.*loser is the tactical Attacker|campaign winner is the tactical Defender.*campaign loser is the tactical Attacker/i);
assert.match(malloryFinalBattle.variant.setupDetails.join(" "), /BattleTech uses the printed Defender BV plus 25 percent.*Alpha Strike interpretation: Defender PV plus 25 percent.*no.*ordinary Scale 3 force cap.*rounding.*convert BV to PV/i);
assert.match(malloryFinalBattle.variant.setupDetails.join(" "), /scenario-specific force construction.*not required to break.*do not impose.*two-thirds minimum.*individual formations.*Final Battle/is, "Final Battle preserves the confirmed Mallory Track Force exception");
assert.match(malloryFinalBattle.variant.setupDetails.join(" "), /Battle \/ 50 percent.*96 unrestricted BattleTech BSP.*15 unrestricted BSP.*City and Manufacturing Plant bonuses are additional/i);
assert.match(malloryFinalBattle.variant.battlefieldRules.map(rule => rule.text).join(" "), /City Ruins and BattleTech.*long edge.*unconnected long edge.*Alpha Strike: use a 48 × 72-inch Urban battlefield.*approved provisional interpretation/i);
assert.match(malloryFinalBattle.variant.special.join(" "), /Conquer pays 3,000 SP.*Hold the Field pays 6,000 SP.*do not alter.*VP/i);
assert.deepEqual(malloryFinalBattle.variant.provisionalRules, MALLORY_PROVISIONAL_RULES);

assert.match(app, /hotSpot\.id === "mallorys-world"[\s\S]*hotSpot\.sides\.find\(side => side\.id !== selected\?\.id\)[\s\S]*faction: opposing\?\.faction/, "Mallory T1FTT uses the opposing strategic command and faction");
assert.match(app, /resolvedHotSpotStep\(\)\?\.disableTakingOneForTeam[\s\S]*container\.innerHTML = ""/, "Final Battle suppresses generated-opposition output");
assert.match(app, /takingToggle\.style\.display = resolved\?\.disableTakingOneForTeam/, "Final Battle suppresses the T1FTT control");
assert.match(app, /function malloryActiveBenefits\(\)[\s\S]*malloryBenefitValue\("city-controller"\)[\s\S]*malloryBenefitValue\("manufacturing-controller"\)[\s\S]*malloryBenefitValue\("irrigation-controller"\)/, "Mallory resolves all three island-wide tactical benefits from current-track inputs");
assert.match(app, /21 \* cityCount[\s\S]*2 \* cityCount/, "each controlled city multiplies only its printed BT and AS support packages");
assert.match(app, /finalBattle \? "" : malloryBenefitValue\("irrigation-controller"\)/, "Irrigation is unavailable in Final Battle without source authority");
assert.match(app, /Controlling command:[\s\S]*malloryTacticalRole/, "benefits display their controlling command and resolved tactical role");
assert.match(app, /These choices do not track ownership, map turns, or campaign history/, "Mallory benefit inputs do not create strategic administration");
assert.match(app, /currentHotSpot\(\)\.id === "mallorys-world" && \/\^\(\?:Terrain:\|Alpha Strike terrain adjustment:/, "Mallory location battlefield details move into Setup");
assert.match(app, /Final Battle · Urban · BT two mapsheets · AS 48 × 72 inches \(provisional\)/, "Final Battle has a specific collapsed battlefield summary");
assert.match(app, /data-mallory-configuration="battlefield-mode"[\s\S]*Single formation on each side[\s\S]*Multiple formations on one side only[\s\S]*Multiple formations on both sides/, "ordinary Mallory engagements provide explicit formation-dependent battlefield configuration");
assert.match(app, /malloryBattlefieldMode\(\) === "multiple-both"[\s\S]*BT two mapsheets · AS 48 × 72 inches \(provisional\)[\s\S]*BT one mapsheet · AS 36 × 48 inches/, "only multiple formations on both sides expand the collapsed battlefield summary");
assert.match(app, /const expanded = mode === "multiple-both"[\s\S]*multiple-one-side[\s\S]*battlefield expands only when multiple formations participate on both sides/i, "one-sided multiple formations retain the ordinary footprint");
assert.match(app, /Resolved Final Battle footprint[\s\S]*City Ruins and BattleTech mapsheets[\s\S]*48 × 72 inches/, "Final Battle Setup presents both BT and provisional AS footprints");
assert.match(app, /No island-wide tactical benefits configured/, "collapsed Setup reports benefit configuration without auto-awarding it");
const resetTrackMalloryBody = app.match(/function resetTrack\(\) \{([\s\S]*?)\n\}/)?.[1] || "";
assert.doesNotMatch(resetTrackMalloryBody, /mallory-/, "Reset Objectives preserves Mallory Setup inputs");
assert.match(app, /tacticalInputKey\("mallory-battlefield-mode"\)/, "Mallory battlefield configuration is stored with current-track tactical inputs");
assert.match(html, /Official master errata reviewed:[\s\S]*27 November 2026 at 16:33:26[\s\S]*verified on 27 November 2026/, "Rules Sources identifies the current authoritative master revision and verification date");
assert.match(html, /review of the current master does not mean every correction is implemented[\s\S]*Xhosa VII p\. 122.*correction is implemented/, "Rules Sources distinguishes master review from implementation completion");
assert.match(html, /post #36.*unincorporated Dahar IV.*master-incorporated Xhosa VII.*implemented here[\s\S]*Post #38.*individual, unincorporated[\s\S]*Post #39.*in the master and implemented/is, "Rules Sources preserves the split forum-post authority classifications");
assert.match(html, /Posts #40–#41 report Discord clarifications and are not published master errata.*Game Worlds Republic team-reroll clarification.*Mallory LINGO correction.*implemented/is, "Rules Sources distinguishes Discord clarification reports from published errata and implementation status");
assert.match(html, /Objective Raid capacity:.*weight-class\/Alpha Strike Size capacity.*dedicated cargo-space formulas.*provisionally uses the greater capacity.*AS:CE v7\.02 reconciliation remains pending/is, "Rules Sources distinguishes printed Objective Raid capacities from their provisional relationship and preserves the supporting-source dependency");
assert.match(html, /Le Blanc Temporary Hires:.*general eligibility thresholds.*initial two-thirds availability trigger.*corrected minimum-force treatment.*provisionally unresolved.*subsequent-track hiring permission/is, "Rules Sources narrows the Le Blanc ambiguity around established rules");
assert.match(html, /Mallory supporting source:.*Irrigation\/LINGO correction.*27 November 2026.*8:38 PM.*time zone is unknown.*MetalEd confirmed.*28 November 2026.*12:23 AM.*prescribed force breakdown.*not published master errata.*Initial command-strength eligibility remains.*provisional/is, "Rules Sources records both Mallory clarification dates and the remaining narrow ambiguity");
assert.match(html, /Game Worlds supporting sources:.*NCKestrel’s accepted Discord clarification from 27 November 2026.*8:13 PM.*forum post #40.*not published master errata.*time zone is unknown/is, "Rules Sources records the Game Worlds clarification date without inventing a time zone");
assert.match(html, /Amber text indicates a provisional rules interpretation pending official clarification/, "the centralized provisional legend remains present");
assert.ok(html.includes('id="hot-spot-track-label"'), "the sequence selector has a location-specific label target");
assert.ok(app.includes('hotSpot.trackSelectorLabel || "Track"'), "the shared selector uses player-facing Track terminology while preserving location-specific labels");
assert.ok(app.includes("if (hotSpot.fixedScale) state.scale = hotSpot.fixedScale"), "Mallory’s World applies its fixed Scale before each render");
assert.match(app, /const unavailable = Boolean\(fixedScale\).*button\.disabled = unavailable/s, "fixed-Scale Hot Spots disable only unavailable Scale choices");
assert.match(css, /scale-button\.unavailable::before.*background: #b3131b/s, "unavailable Scale choices receive the large red X treatment");
assert.ok(html.includes('id="scale-restriction-note"'), "the fixed-Scale explanation has a dedicated display target");
assert.ok(app.includes("outcome.reverseRoles") && app.includes("attacker: opposingSide, defender: selectedInitiator"), "City Pursuit role reversal assigns objective and VP columns to the correct tactical sides");
assert.ok(app.includes("variant?.nonPlayable") && app.includes("This strategic hex cannot be entered and has no tactical objectives"), "the restricted research facility renders without a tactical tracker");
for (const standardTrack of TRACKS) {
  assert.doesNotMatch([...standardTrack.setup, ...(standardTrack.setupDetails || []), ...standardTrack.special].join(" "), /Loneliness Island|Strategic hex type|RSIS\/FABL/, standardTrack.name + " remains free of Mallory-specific rules");
}
const altaVista = HOT_SPOTS.find(item => item.id === "alta-vista");
assert.ok(altaVista, "Alta Vista is available as a Hot Spot");
assert.equal(altaVista.source, "Draconis Reach pp. 78–81");
assert.deepEqual(altaVista.sides.map(side => [side.id, side.faction]), [["escobar", "Mercenary"], ["ravens", "Mercenary"]]);
assert.equal(FACTION_COLORS["Raven Alliance"], FACTION_COLORS["Clan Sea Fox"], "Raven Alliance has an explicit UI palette without reclassifying the participating force");
assert.deepEqual(altaVista.tracks.map(track => [track.sequence, track.trackId, track.attacker, track.defender]), [
  [1, "meeting-engagement", "ravens", "escobar"],
  [2, "meeting-engagement", "ravens", "escobar"],
  [3, "meeting-engagement", "ravens", "escobar"],
  [4, "retreat", "ravens", "escobar"]
]);
for (const warehouse of altaVista.tracks.slice(0, 3)) {
  assert.match(warehouse.variant.setupDetails.join(" "), /Light Urban.*warehouse complex/i);
  assert.match(warehouse.variant.setupDetails.join(" "), /CF 30.*two levels.*CF 4.*2 inches/i);
  assert.match(warehouse.variant.setupDetails.join(" "), /100 Support Points to each side.*separate from tactical Victory Points/i);
  assert.match(warehouse.variant.setupDetails.join(" "), /War Crow Prime.*2,835 BV.*56 PV.*2 Edge.*Piloting 3.*Gunnery 3.*Skill 3.*200 SP/i);
  assert.match(warehouse.variant.setupDetails.join(" "), /Kintaro KTO-19b.*1,265 BV.*39 PV.*1 Edge.*Marksman.*Piloting 5.*Gunnery 3.*Skill 4.*50 SP/i);
  assert.match(warehouse.variant.setupDetails.join(" "), /other may hire only the other pilot.*2D6.*high roll chooses first.*ties are rerolled/i);
  assert.deepEqual(warehouse.variant.objectives || TRACKS.find(track => track.id === "meeting-engagement").objectives, TRACKS.find(track => track.id === "meeting-engagement").objectives);
  assert.deepEqual(warehouse.variant.sourceRefs, ["Draconis Reach pp. 78–81", "Meeting Engagement pp. 170–171", "Shared rules pp. 167–168"]);
}
assert.deepEqual(ALTA_VISTA_COMMAND_COMPLICATIONS.rows.map(row => row.roll), ["1–2", "3", "4", "5", "6"]);
assert.match(ALTA_VISTA_COMMAND_COMPLICATIONS.note, /Escobar only.*once.*twice.*three times.*reroll duplicate results of 4, 5, or 6/i);
assert.match(ALTA_VISTA_COMMAND_COMPLICATIONS.rows[1].text, /20 BSP.*per Scale.*visible.*within or adjacent to a building.*automatically damages/i);
assert.match(ALTA_VISTA_COMMAND_COMPLICATIONS.rows[1].text, /^The Raven player may select up to 20 BSP/, "Alta Vista awards the minefield allowance to the Raven player, not both players");
assert.match(ALTA_VISTA_COMMAND_COMPLICATIONS.rows[2].text, /Half.*rounded up.*home edge.*Turn 2/i);
assert.match(ALTA_VISTA_COMMAND_COMPLICATIONS.rows[3].text, /\+1 Target Number.*1 hex.*2 inches/i);
assert.match(ALTA_VISTA_COMMAND_COMPLICATIONS.rows[4].text, /BattleTech Turn 3.*Alpha Strike Turn 2.*2D6.*4 or less.*increasing.*Retreat is prohibited/i);
assert.equal(ALTA_VISTA_PROVISIONAL_RULES.length, 1);
assert.match(ALTA_VISTA_PROVISIONAL_RULES[0], /evaluated independently.*simultaneous contract victory remains unresolved/i);
assert.equal(ALTA_VISTA_CONFIRMED_RULES.length, 3);
assert.match(ALTA_VISTA_CONFIRMED_RULES.join(" "), /captured cargo.*does not grant Raven contract victory.*must win.*Extraction.*Withdrawal Order.*cannot trigger Extraction.*1 of 1.*1 of 2.*2 of 3.*Extraction is excluded/is);
assert.doesNotMatch(ALTA_VISTA_PROVISIONAL_RULES.join(" "), /cargo|Withdrawal Order|required successful completions/i, "Alta Vista’s three source-resolved rules are no longer amber");
assert.match(ALTA_VISTA_MUTUAL_WITHDRAWAL_CLARIFICATION, /both players leave.*continues normally.*next Meeting Engagement/i);
assert.match(ALTA_VISTA_MUTUAL_WITHDRAWAL_CLARIFICATION, /previously accepted forum clarification.*exact author.*calendar date.*direct URL.*unavailable.*not published master errata/i);
assert.match(html, /Alta Vista clarification:[\s\S]*previously accepted forum clarification[\s\S]*exact author[\s\S]*direct URL[\s\S]*not published master errata/i);

const altaRetreat = altaVista.tracks[3].variant;
assert.equal(altaVista.tracks[3].label, "Extraction · Retreat mechanics");
assert.equal(altaRetreat.displayName, "Extraction · Retreat mechanics");
assert.match(altaRetreat.type, /Extraction scenario using Retreat rules/i);
assert.match(altaRetreat.setup.join(" "), /Retain.*mapsheets.*Light Urban terrain.*battlefield alignment.*carryover/i);
assert.match(altaRetreat.setup.join(" "), /Only the Raven force surviving.*Turn 2/i);
assert.match(altaRetreat.setup.join(" "), /Escobar.*surviving.*center.*add other available units.*Scale limit.*Turn 1/i);
assert.match(altaRetreat.setupDetails.join(" "), /Only a temporary hire that survived.*No fresh temporary hire/i);
assert.equal(altaRetreat.commandComplications, null);
assert.deepEqual(altaRetreat.objectives, TRACKS.find(track => track.id === "retreat").objectives);
assert.match(altaRetreat.special.join(" "), /No Alta Vista Command Complications.*Extraction.*contract ends/i);

const altaTrial = overrides => ({ played: true, tacticalWinner: "escobar", escobarCompletion: "successful", ravensCompletion: "unsuccessful", ...overrides });
assert.deepEqual(evaluateAltaVistaCampaign({}).availableSequences, [1], "only Trial 1 is initially available");
assert.deepEqual(evaluateAltaVistaCampaign({ trials: [altaTrial()] }).availableSequences, [1, 2], "a non-Raven Trial 1 result opens Trial 2");
assert.deepEqual(evaluateAltaVistaCampaign({ trials: [altaTrial(), altaTrial()] }).availableSequences, [1, 2, 3], "a non-Raven Trial 2 result opens Trial 3");
const completedThree = evaluateAltaVistaCampaign({ trials: [altaTrial(), altaTrial(), altaTrial()] });
assert.equal(completedThree.contractComplete, true);
assert.equal(completedThree.escobarRequiredTracks, 2);
assert.equal(completedThree.outcome, "escobar-wins");

for (const triggerTrial of [1, 2, 3]) {
  const trials = Array.from({ length: triggerTrial }, (_, index) => index === triggerTrial - 1
    ? altaTrial({ tacticalWinner: "ravens", ravensDecision: "revenge" })
    : altaTrial());
  const result = evaluateAltaVistaCampaign({ trials });
  assert.deepEqual(result.availableSequences, [...Array.from({ length: triggerTrial }, (_, index) => index + 1), 4], "Retreat is immediately available after Raven revenge on Trial " + triggerTrial);
  assert.equal(result.retreatTriggerTrial, triggerTrial);
  assert.equal(result.retreatStatus, "pending");
}

const cargoDeparture = evaluateAltaVistaCampaign({ trials: [altaTrial({ tacticalWinner: "ravens", ravensDecision: "cargo-departure" })] });
assert.equal(cargoDeparture.contractComplete, true);
assert.equal(cargoDeparture.retreatStatus, "declined");
assert.equal(cargoDeparture.outcome, "no-victor", "cargo departure is not Raven contract victory and Raven majority activates no-victor");
const stopDecision = evaluateAltaVistaCampaign({ trials: [altaTrial({ tacticalWinner: "ravens", ravensDecision: "stop" })] });
assert.equal(stopDecision.outcome, "no-victor");

const mutualWithdrawal = evaluateAltaVistaCampaign({ trials: [{ complicationSix: "both-comply" }] });
assert.deepEqual(mutualWithdrawal.availableSequences, [1, 2]);
assert.equal(mutualWithdrawal.trials[0].tacticalWinner, "ravens");
assert.equal(mutualWithdrawal.trials[0].escobarCompletion, "successful");
assert.equal(mutualWithdrawal.trials[0].ravensCompletion, "successful");
assert.equal(mutualWithdrawal.retreatStatus, "prohibited");
assert.equal(mutualWithdrawal.contractComplete, false);
const finalMutualWithdrawal = evaluateAltaVistaCampaign({ trials: [{ complicationSix: "both-comply" }, { complicationSix: "both-comply" }, { complicationSix: "both-comply" }] });
assert.equal(finalMutualWithdrawal.contractComplete, true);
assert.equal(finalMutualWithdrawal.escobarRequiredTracks, 2);
assert.equal(finalMutualWithdrawal.outcome, "escobar-wins", "prohibited Retreat is not treated as declined Retreat");

const ravensRefuse = evaluateAltaVistaCampaign({ trials: [{ complicationSix: "escobar-complies-ravens-refuse" }] });
assert.equal(ravensRefuse.ravensDetained, true);
assert.equal(ravensRefuse.explicitNoVictor, true);
assert.equal(ravensRefuse.outcome, "no-victor");
const escobarRefuses = evaluateAltaVistaCampaign({ trials: [{ complicationSix: "escobar-refuses-ravens-comply" }] });
assert.equal(escobarRefuses.escobarDetained, true);
assert.equal(escobarRefuses.escobarBrokeContract, true);
assert.equal(escobarRefuses.outcome, "no-victor");
const bothRefuse = evaluateAltaVistaCampaign({ trials: [{ complicationSix: "both-refuse" }] });
assert.equal(bothRefuse.ravensDetained, true);
assert.equal(bothRefuse.escobarDetained, true);
assert.equal(bothRefuse.escobarBrokeContract, true);
assert.equal(bothRefuse.outcome, "no-victor");

const bothWin = evaluateAltaVistaCampaign({ trials: [altaTrial({ tacticalWinner: "ravens", ravensDecision: "revenge" })], retreatResult: "ravens" });
assert.equal(bothWin.outcome, "both-contracts-successful");
const ravensOnly = evaluateAltaVistaCampaign({ trials: [altaTrial({ tacticalWinner: "ravens", escobarCompletion: "unsuccessful", ravensDecision: "revenge" })], retreatResult: "ravens" });
assert.equal(ravensOnly.outcome, "ravens-win");
const escobarOnly = evaluateAltaVistaCampaign({ trials: [altaTrial(), altaTrial({ tacticalWinner: "ravens", ravensDecision: "cargo-departure" })] });
assert.equal(escobarOnly.outcome, "escobar-wins", "a tied Meeting Engagement record does not activate the Raven-majority no-victor exception");
const failedRetreat = evaluateAltaVistaCampaign({ trials: [altaTrial({ tacticalWinner: "ravens", ravensDecision: "revenge" })], retreatResult: "no-raven-victory" });
assert.equal(failedRetreat.outcome, "no-victor");
assert.equal(evaluateAltaVistaCampaign({ trials: [altaTrial({ tacticalWinner: "ravens", ravensDecision: "revenge" })] }).outcome, "pending");
assert.equal(evaluateAltaVistaCampaign({ trials: [altaTrial()] }).escobarRequiredTracks, 1);
assert.equal(evaluateAltaVistaCampaign({ trials: [altaTrial(), altaTrial()] }).escobarRequiredTracks, 1);
assert.equal(evaluateAltaVistaCampaign({ trials: [altaTrial(), altaTrial(), altaTrial()] }).escobarRequiredTracks, 2);
assert.equal(normalizeAltaVistaCampaignState({ ravenFaction: "raven-alliance" }).ravenFaction, "raven-alliance");
assert.ok(app.includes('"Raven Alliance": "raven-alliance"'), "Raven Alliance faction choice maps to the Raven Alliance OpFor table");
assert.ok(app.includes("availableHotSpotTracks") && !app.includes("availableAltaVistaTracks"), "all Alta Vista tactical tracks are directly selectable");
assert.ok(app.includes("data-alta-withdrawal-response"), "Alta Vista exposes only the current Withdrawal Order response when applicable");
assert.ok(app.includes("state.mode") && app.includes("renderContractReference"), "Alta Vista references remain independent of Attacker/Defender/Both display mode");
assert.ok(css.includes("contract-reference"), "Alta Vista contract references use shared responsive styling");
assert.match(html, /game-worlds-implementation/, "the current implementation uses the Game Worlds asset cache key");

const dahar = HOT_SPOTS.find(item => item.id === "dahar-iv");
assert.ok(dahar, "Dahar IV is available as a Hot Spot");
assert.equal(dahar.source, "Draconis Reach pp. 82–85");
assert.equal(dahar.campaignState, undefined, "Dahar does not expose campaign-management state");
assert.deepEqual(dahar.sides.map(side => [side.id, side.faction, side.contract, side.employerAlignment]), [
  ["garrison", "Mercenary", "105112A", "Federated Suns"],
  ["raid", "Mercenary", "105112B", "Draconis Combine"]
]);
assert.deepEqual(DAHAR_TRACK_RESULTS.map(result => [result.roll, result.trackId, result.attacker, result.defender]), [
  [1, "recon", "raid", "garrison"],
  [2, "flank", "raid", "garrison"],
  [3, "strike", "raid", "garrison"],
  [4, "meeting-engagement", "garrison", "raid"],
  [5, "assault", "garrison", "raid"],
  [6, "retreat", "garrison", "raid"]
]);
assert.deepEqual(dahar.tracks.map(track => track.label), ["Recon", "Flank", "Strike", "Meeting Engagement", "Assault", "Retreat"], "Dahar directly lists its six tactical tracks");
for (const result of dahar.tracks) {
  assert.equal(result.variant.commandComplications, DAHAR_COMMAND_COMPLICATIONS);
  assert.equal(result.variant.referenceTables.length, 2);
  assert.match(result.variant.setupDetails.join(" "), /Dahar mapsheets.*specific standard-track battlefield dimension.*Repurposed Equipment.*two-thirds.*three per Scale/i);
  assert.match(result.variant.special.join(" "), /Successful track completion/i);
  assert.match(result.variant.sourceRefs.join(" "), /pp\. 82–85.*pp\. 26, 29/i);
}
assert.deepEqual(DAHAR_MAPSHEET_TABLE.map(row => row[1]), ["Mine #1", "Mine #2", "Badlands #1", "Badlands #2", "Washout #1", "Sand Drift #2"]);
assert.deepEqual(DAHAR_INDUSTRIALMECH_TABLE, [
  ["2", "HMX-3M Exo HaulerMech MOD", "108", "5"],
  ["3", "SC XI-M-B Powerman HaulerMech MOD", "277", "11"],
  ["4", "CON-7M Carbine ConstructionMech MOD", "306", "8"],
  ["5", "RCL-Z1M Deep Lord MilitiaMech", "715", "21"],
  ["6", "SC CV-M StrongArm ConstructionMech MOD", "315", "9"],
  ["7", "DTM-1M Burrower MiningMech MOD", "556", "18"],
  ["8", "DVM-2M Ground Pounder MiningMech MOD", "548", "18"],
  ["9", "RCL-4M-B Dig Lord MiningMech MOD", "699", "22"],
  ["10", "CON-9M Carbine ConstructionMech MOD", "289", "10"],
  ["11", "HCL-1MM Heavy Lifter MilitiaMech", "915", "23"],
  ["12", "FLN-366-M St. Florian FireMech MOD", "1,266", "30"]
]);
assert.equal(DAHAR_COMMAND_COMPLICATIONS.rows.length, 6);
assert.equal(DAHAR_PROVISIONAL_RULES.length, 3);

for (const [rights, modifier] of [["independent", 0], ["liaison", 1], ["house", 2], ["integrated", 2]]) {
  assert.equal(resolveDaharComplications({ initial: 4 }, rights).initial, 4 + modifier, rights + " uses the correct Dahar modifier");
}
assert.deepEqual([4, 5, 6].map(initial => resolveDaharComplications({ initial }, "independent").effects), [[4], [5], [6]], "direct Sandstorm, Heatwave, and Abandoned Mine results resolve independently");
assert.deepEqual(resolveDaharComplications({ initial: 6 }, "liaison").effects, [7], "Liaison 6 resolves Orders Are Gibberish");
assert.deepEqual(resolveDaharComplications({ initial: 6, secondaryOne: 2, secondaryTwo: 3 }, "house"), { modifier: 2, initial: 8, secondary: [4, 5], effects: [4, 5], pendingSecondary: false });
assert.deepEqual(resolveDaharComplications({ initial: 6, secondaryOne: 5, secondaryTwo: 6 }, "house").effects, [7], "secondary 8 is ignored and does not recurse");
assert.deepEqual(resolveDaharComplications({ initial: 6, secondaryOne: 2, secondaryTwo: 2 }, "house").effects, [4], "duplicate secondary effects apply once");
assert.equal(resolveDaharComplications({ initial: 6, secondaryOne: 6, secondaryTwo: 6 }, "house").effects.length, 0);
assert.equal(adjustDaharEarnedVp(0, true), 0);
assert.equal(adjustDaharEarnedVp(50, true), 30);
assert.equal(adjustDaharEarnedVp(100, true), 80);
assert.equal(adjustDaharEarnedVp(300, true), 280);
assert.equal(adjustDaharEarnedVp(300, false), 300);

for (const term of ["data-dahar-unit-side", "Select resolved IndustrialMech", "adjustDaharEarnedVp", "completedObjectiveCount", "clearDaharObjectiveState", "TACTICAL SUPPORT · REPURPOSED EQUIPMENT"]) {
  assert.ok(app.includes(term), "Dahar browser implementation includes " + term);
}
for (const excluded of ["data-dahar-roll-sequence", "evaluateDaharCampaign", "normalizeDaharCampaignState", "Current streaks", "Resolved earlier months"]) {
  assert.ok(!app.includes(excluded), "Dahar browser excludes campaign manager behavior: " + excluded);
}
assert.match(dahar.note, /Select the current tactical track directly/i);
assert.ok(dahar.contractReference, "Dahar progression and victory rules are retained as a collapsed reference");
assert.ok(app.includes('"Mercenary": "mercenary-pirate"'), "both Dahar mercenary sides resolve to the Mercenary/Pirate OpFor table");
assert.ok(css.includes("current-track-inputs") && css.includes("adjusted-vp"), "Dahar tactical support and adjusted scoring have focused responsive styles");

const lucerne = HOT_SPOTS.find(item => item.id === "lucerne");
assert.ok(lucerne, "Lucerne is available as a Hot Spot");
assert.equal(lucerne.source, "Draconis Reach pp. 90–93", "Lucerne uses the complete contract source range");
assert.equal(lucerne.campaignState, undefined, "Lucerne has no player-facing campaign record");
assert.deepEqual(lucerne.tracks.map(track => track.label), ["Recon", "Breakthrough", "Objective Raid", "Pushback", "Pursuit", "Assault", "Bio-Gen Raid · mandatory sixth played track"], "Lucerne directly lists all seven tactical tracks and identifies the mandatory sixth battle");
assert.deepEqual(LUCERNE_TRACK_RESULTS.map(result => [result.trackId, result.attacker, result.defender]), [
  ["recon", "eclipse", "bio-gen"],
  ["breakthrough", "eclipse", "bio-gen"],
  ["objective-raid", "eclipse", "bio-gen"],
  ["pushback", "bio-gen", "eclipse"],
  ["pursuit", "bio-gen", "eclipse"],
  ["assault", "eclipse", "bio-gen"],
  ["bio-gen-raid", "eclipse", "bio-gen"]
], "all seven Lucerne tactical outcomes use the corrected roles");
assert.deepEqual(lucerne.sides.map(side => [side.id, side.faction]), [["bio-gen", "Mercenary"], ["eclipse", "Mercenary"]], "both participating Lucerne forces are Mercenary");
assert.match(lucerne.note, /mandatory sixth played track if reached/i);
assert.match(lucerne.contractReference.progression.join(" "), /roll 1D6 on the Track Table.*one on a result of 1–4.*two on a result of 5–6.*roll separately for each track.*only be played once across the contract.*duplicate results produce no track.*not rerolled.*zero to two played tracks per month.*sixth played track/i);
assert.deepEqual(LUCERNE_TRACK_TABLE, [
  ["1", "1", "Recon", "Eclipse Expeditions", "Bio-Gen"],
  ["2", "1", "Breakthrough", "Eclipse Expeditions", "Bio-Gen"],
  ["3", "1", "Objective Raid", "Eclipse Expeditions", "Bio-Gen"],
  ["4", "1", "Pushback", "Bio-Gen", "Eclipse Expeditions"],
  ["5", "2", "Pursuit", "Bio-Gen", "Eclipse Expeditions"],
  ["6", "2", "Assault", "Eclipse Expeditions", "Bio-Gen"]
], "Lucerne preserves the official quantity, track, and opposing-side columns");
assert.deepEqual(lucerne.contractReference.tables, [{ title: "Track Table · 1D6", headers: ["1D6", "Number of Tracks", "Track", "Attacker", "Defender"], rows: LUCERNE_TRACK_TABLE }]);

assert.deepEqual(LUCERNE_MAPSHEET_TABLE, [
  ["1", "Grassland #1", "Beginner Box"],
  ["2", "Grassland #2", "A Game of Armored Combat"],
  ["3", "Grassland #3", "A Game of Armored Combat"],
  ["4", "Woodland", "MapPack: Grasslands"],
  ["5", "Open Terrain #2", "MapPack: Grasslands"],
  ["6", "Open Terrain #3", "MapPack: Grasslands"]
], "Lucerne uses corrected 1D6 Grasslands Table 1");
for (const result of LUCERNE_TRACK_RESULTS) {
  assert.equal(result.variant.referenceTables[0].rows, LUCERNE_MAPSHEET_TABLE, result.label + " exposes the corrected mapsheet table");
  assert.match(result.variant.setupDetails.join(" "), /beginning with the Attacker.*1D6.*ignore duplicate.*Scale 1.*one mapsheet.*Scales 2–3.*two/i);
  assert.match(result.variant.setupDetails.join(" "), /Alpha Strike terrain.*p\. 154.*Wooded planetary terrain.*Grasslands mapsheet table/i);
  assert.equal(result.variant.temporaryHires, LUCERNE_TEMPORARY_HIRES);
  assert.match(result.variant.temporaryHireNote, /pp\. 29 and 92–93.*eligibility.*costs.*repairs.*replacement/i);
  assert.match(result.variant.sourceRefs.join(" "), /pp\. 90–93.*p\. 150.*p\. 154/i);
}
for (const result of LUCERNE_TRACK_RESULTS.slice(0, 6)) assert.equal(result.variant.commandComplications, LUCERNE_COMMAND_COMPLICATIONS, result.label + " uses Lucerne complications");
assert.equal(LUCERNE_TRACK_RESULTS[6].variant.commandComplications, null, "Bio-Gen Raid excludes random Command Complications");

assert.deepEqual(LUCERNE_TEMPORARY_HIRES.map(hire => [hire.name, hire.unit, hire.bv, hire.pv, hire.gunnery, hire.piloting, hire.alphaStrikeSkill, hire.edge, hire.abilities]), [
  ["Saki", "Venom SDR-9KB", "769", "28", "3", "2", "3", "3", "Jumping Jack Edge Ability"],
  ["Steve Kendricks", "Firefly FFL-5A", "996", "26", "3", "3", "3", "3", "Cautious Edge Ability"]
], "Lucerne Temporary Hire cards use source and errata-corrected values");
assert.equal(LUCERNE_TEMPORARY_HIRES[0].source, "Draconis Reach p. 93");

const bioGenRaid = SPECIAL_TRACKS.find(track => track.id === "bio-gen-raid");
assert.ok(bioGenRaid, "Bio-Gen Raid is a standalone custom track");
assert.equal(bioGenRaid.pageRef, "pp. 91–92");
assert.match(bioGenRaid.setup.join(" "), /Defender.*short edge.*opposite short.*six Medium Level 2 buildings.*4 hexes.*8 inches/i);
assert.match(bioGenRaid.setup.join(" "), /immobile.*−4 target number.*30 damage.*4 damage/i);
assert.match(bioGenRaid.setup.join(" "), /half of the force.*home edge.*start of the track.*remaining force.*perpendicular.*Turn 2/i);
assert.match(bioGenRaid.setup.join(" "), /entire force before Initiative.*Defender’s half.*At least 50 percent.*3 hexes.*6 inches/i);
assert.deepEqual(bioGenRaid.objectives.map(({ id, side, vp, text }) => [id, side, vp, text]), [
  ["damage-collateral", "attacker", 200, "Destroy all the buildings."],
  ["rough-up-place", "both", 100, "Destroy/Cripple at least 50 percent of the opponent’s force."],
  ["seek-destroy", "defender", 200, "Destroy/Cripple the Commander."]
], "Bio-Gen Raid objectives remain manual and preserve the printed wording and VP");
const bioGenRules = bioGenRaid.special.join(" ");
assert.match(bioGenRules, /Each destroyed building spawns one enhanced swarm/i);
assert.match(bioGenRules, /one hex large and 2 levels high.*moves 3 hexes.*nearest unit.*Weapon Attack Phase.*2D6.*2-point clusters.*Anti-Infantry.*Front Table.*Rear Table/i);
assert.match(bioGenRules, /Alpha Strike.*2-inch AOE.*1 damage.*physical attack.*no separate Alpha Strike movement conversion/i);
assert.match(bioGenRules, /Enough Chaos.*do not roll random Command Complications/i);
assert.match(bioGenRules, /Turn 12.*Turn 10 in Alpha Strike/i);
assert.match(bioGenRules, /general salvage rules on p\. 31.*No Strike or Objective Raid salvage exception/i);

assert.deepEqual(LUCERNE_COMMAND_COMPLICATIONS.rows.map(row => row.roll), ["1–3", "4", "5–6", "7", "8+"]);
assert.match(LUCERNE_COMMAND_COMPLICATIONS.note, /standard tracks.*independently.*Independent \+0.*Liaison \+1.*House \+2.*Integrated \+3.*Bio-Gen Raid.*Enough Chaos/i);
assert.match(LUCERNE_COMMAND_COMPLICATIONS.rows[1].text, /−2 Initiative.*first two turns/i);
assert.match(LUCERNE_COMMAND_COMPLICATIONS.rows[2].text, /1D3 neutral swarms per mapsheet.*central hex.*adjacent hex.*1 level high.*6-inch AOE.*may not share.*2 hexes.*4 inches.*level 3\+ hills.*depth 2\+ water.*non-energy.*energy.*Asset.*1D6.*0\* damage.*immune.*Anti-Infantry/i);
assert.match(LUCERNE_COMMAND_COMPLICATIONS.rows[3].text, /Round 3.*weapon attacks.*Piloting Skill.*bog down/i);
assert.match(LUCERNE_COMMAND_COMPLICATIONS.rows[4].text, /exactly two secondary.*same Command Rights modifier.*secondary 8\+.*duplicate actual.*duplicate No Complication.*5 and 6.*do not recurse/i);

for (const [rights, modifier] of [["independent", 0], ["liaison", 1], ["house", 2], ["integrated", 3]]) {
  assert.equal(resolveLucerneComplications({ initial: 4 }, rights).initial, 4 + modifier, rights + " uses the correct Lucerne modifier");
}
assert.deepEqual(resolveLucerneComplications({ initial: 4 }, "independent").effects, [4], "modified 4 resolves Conflicting Orders");
assert.deepEqual(resolveLucerneComplications({ initial: 5 }, "independent").effects, [5], "modified 5 resolves reptile swarms");
assert.deepEqual(resolveLucerneComplications({ initial: 6 }, "independent").effects, [5], "modified 6 resolves the same reptile swarm effect");
assert.deepEqual(resolveLucerneComplications({ initial: 6 }, "liaison").effects, [7], "modified 7 resolves Heavy Rainfall");
assert.deepEqual(resolveLucerneComplications({ initial: 5, secondaryOne: 1, secondaryTwo: 2 }, "integrated").effects, [4, 5], "Roll Twice resolves exactly two independently modified secondary effects");
assert.deepEqual(resolveLucerneComplications({ initial: 5, secondaryOne: 2, secondaryTwo: 3, replacementTwo: [4] }, "integrated").effects, [5, 7], "duplicate swarm results 5 and 6 require a differently modified replacement");
assert.deepEqual(resolveLucerneComplications({ initial: 5, secondaryOne: 5, replacementOne: [1], secondaryTwo: 6, replacementTwo: [1, 2] }, "integrated").effects, [4, 5], "secondary 8+ and duplicate actual effects use non-recursive replacement rolls");
const duplicateNoComplication = resolveLucerneComplications({ initial: 6, secondaryOne: 1, secondaryTwo: 1 }, "house");
assert.deepEqual(duplicateNoComplication.effects, [], "duplicate No Complication results are accepted");
assert.equal(duplicateNoComplication.pendingSecondary, false);
const pendingReplacement = resolveLucerneComplications({ initial: 5, secondaryOne: 5, secondaryTwo: 1 }, "integrated");
assert.deepEqual(pendingReplacement.replacementNeeds, [true, false], "secondary 8+ prompts for a replacement without recursion");
assert.equal(pendingReplacement.pendingSecondary, true);

assert.equal(LUCERNE_PROVISIONAL_RULES.length, 3, "only genuine Lucerne interpretations are presented as provisional");
assert.doesNotMatch(LUCERNE_PROVISIONAL_RULES.join(" "), /LUCERNE-.*-AMB-001/);
assert.match(LUCERNE_PROVISIONAL_RULES[0], /corrected monthly track-selection procedure may result in fewer than.*minimum of two tracks.*No additional rerolls or contract extension/i, "Lucerne amber is narrowed to the theoretical minimum-intensity discrepancy");
assert.doesNotMatch(LUCERNE_PROVISIONAL_RULES[0], /six months is.*provisional|provisional maximum duration/i, "confirmed Lucerne duration is not amber");
assert.match(LUCERNE_PROVISIONAL_RULES[2], /independently generates 1D3.*both players.*2D3.*center hex unique/i, "additive swarm generation remains amber");
assert.match(lucerne.contractReference.progression.join(" "), /six months.*determine the number of tracks.*roll separately for each track.*only be played once across the contract.*duplicate results produce no track.*not rerolled.*zero to two.*six played tracks.*Bio-Gen Raid.*Base Pay.*remaining contractual months/i, "Lucerne confirmed errata procedure, duration, and six-track conclusion are ordinary reference text");
assert.doesNotMatch(lucerne.contractReference.progression.join(" ") + " " + app, /roll two separate 1D6s each month|Each month, roll two separate 1D6s/i, "superseded independent Lucerne monthly-roll wording is absent");
assert.match(lucerne.contractReference.victory.join(" "), /more successfully completed tracks.*equal totals.*no victor/i);
for (const term of ["renderContractReference", "Enough Chaos", "Recon Deny remains projected until Turn 8", "bio-gen-raid"]) {
  assert.ok(app.includes(term), "Lucerne browser behavior includes " + term);
}
assert.match(app, /Bio-Gen Retainer.*CEO Marie Valentina.*Garrison\/Retainer\/Defense.*Integrated Command/);
assert.match(app, /Eclipse Expeditions Special Operations.*Guildmaster Phil Newsted.*Expedition\/Raid.*Independent Command/);
assert.match(app, /both participating forces are Mercenary.*Mercenary\/Pirate OpFor table/i);
assert.match(app, /same completed-objective|Current score: Attacker|currently successfully completes the track/);
assert.match(app, /renderTemporaryHires\(referenceTrack\.temporaryHires, referenceTrack\.temporaryHireNote\)/, "Temporary Hire cards accept contract-aware hiring guidance");
assert.match(html, /app\.mjs\?v=fi-003-d2-r1/, "Hot Spots loads the FI-003-D2-R1 focus correction asset revision");
assert.match(html, /styles\.css\?v=game-worlds-implementation/, "Hot Spots uses the Game Worlds stylesheet cache key");
assert.ok(css.includes("campaign-field input") && css.includes("hire-card-grid") && css.includes("@media"), "Lucerne controls and reused Temporary Hire cards retain responsive styling");

for (const [view, control] of [["choose", "contract-list"], ["setup", "winner-controls"], ["play", "objective-body"]]) {
  assert.match(html, new RegExp('<section id="view-' + view + '"[\\s\\S]*?id="' + control + '"'), view + " step contains " + control);
}
assert.match(html, /<div id="hotspot-setup">\s*<section id="view-choose"[\s\S]*<section id="view-setup"[\s\S]*id="complication-configuration"[\s\S]*<\/div>\s*<section id="view-play"/, "Choose and Set up share the delegated setup container; Play sits outside it");
assert.match(html, /<section id="view-setup"[^>]*aria-labelledby="selected-contract"[\s\S]*?id="hot-spot-track-select"[\s\S]*?id="hot-spot-side-select"[\s\S]*?id="winner-controls"/, "Set up starts with the selected contract, its track and its side");
assert.match(html, /<section id="view-choose"[\s\S]*?id="continue-game"[^>]*hidden[\s\S]*?id="continue-button"[\s\S]*?id="choose-heading"/, "Choose offers a way back to a game in progress");
assert.match(app, /state\.hotSpotId = card\.dataset\.contract;[\s\S]{0,60}showView\("setup"\)/, "choosing a contract opens Set up");
assert.match(html, /id="hotspot-setup-summary"/, "collapsed Hot Spot Setup has a persistent summary target");
assert.match(html, /id="battlefield-configuration"/, "Hot Spot Setup contains the shared battlefield configuration region");
assert.match(html, /id="complication-configuration"/, "Hot Spot Setup contains the shared complication configuration region");
assert.match(html, /<h2 id="derived-track-title" class="derived-track-title">/, "the resolved track has one prominent gameplay heading");
assert.doesNotMatch(html, />Tracking view</i, "the redundant visible Tracking View label is removed");
assert.doesNotMatch(html, /class="source-strip"|PRIMARY SOURCE|ERRATA INCORPORATED/, "the redundant top source banner is removed");
assert.match(html, /RULES SOURCES[\s\S]*First Printing[\s\S]*27 November 2026[\s\S]*16:33:26[\s\S]*topic,90893\.0\.html/, "the centralized Rules Sources section retains the complete current source and errata record");
assert.match(html, /aria-label="Score display"/, "the score-side controls retain an accessible group name");
assert.match(app, /mission-card-head.*<h2>Mission Brief<\/h2>/, "Mission Brief replaces the duplicate track heading in the reference card");
assert.doesNotMatch(app, /mission-card-head.*<h2>Track pending<\/h2>/, "unresolved conditional tracks also use Mission Brief instead of a duplicate status heading");
assert.match(css, /\.panel \{[^}]*color: var\(--ink\)/, "light panels explicitly reset inherited dark-theme text to a dark foreground");
assert.match(css, /\.contract-reference > summary \{[^}]*color: var\(--ink\)/, "Contract Reference uses dark text on its light panel");
assert.match(css, /\.support-force-group \{[^}]*color: var\(--ink\)/, "Dahar support headings use dark text on light cards");
assert.match(css, /\.reference-citation \{[^}]*color: #53616c/, "source citations use an AA-safe muted foreground on light panels");
assert.match(css, /\.complication-reference-only \{[^}]*color: #53616c/, "complication reference-only labels use an AA-safe muted foreground");
assert.match(app, /aria-describedby/, "Dahar selectors describe their complete selected IndustrialMech identity");
assert.match(app, /selected-unit-identity/, "Dahar displays each complete selected IndustrialMech identity outside the native selector");
assert.match(app, /<span>Sequence<\/span><strong>'.*step\?\.label.*<\/strong><\/div>/, "Sequence displays only the source sequence label");
assert.match(app, /currentHotSpot\(\)\.name.*resolved\?\.displayName.*selected\?\.name.*"Scale " \+ state\.scale/s, "the setup summary includes location, track, military side, and Scale");
const renderOpForBody = app.match(/function renderOpFor\(\) \{([\s\S]*?)\n\}\n\nfunction renderHotSpotSetup/)?.[1] || "";
assert.match(renderOpForBody, /const configuration = generatedOpForConfiguration\(\);\s+const selected = configuration\.side;/, "generated OpFor rendering uses the resolved opposing side and faction configuration");
assert.match(css, /\.score-bar \{ position: sticky;/, "the score stays pinned during play");
assert.match(app, /pending = Boolean\(selection\)[\s\S]*#complication-pending-note/, "unapplied Command Complications are flagged before play");
const resetTrackBody = app.match(/function resetTrack\(\) \{([\s\S]*?)\n\}/)?.[1] || "";
assert.match(resetTrackBody, /state\.trackSequence\[state\.hotSpotId\].*state\.trackId/s, "Reset Objectives is scoped to the current Hot Spot sequence and resolved track");
assert.match(resetTrackBody, /state\.progress/, "Reset Objectives clears objective progress");
assert.match(resetTrackBody, /state\.vpSelections/, "Reset Objectives clears objective VP selections");
assert.match(resetTrackBody, /pascagoulaExtractionRequired\(\).*delete state\.tacticalInputs\[pascagoulaExtractionKey\(\)\]/s, "Reset Objectives clears only the current Pascagoula extraction prerequisite");
for (const preservedState of ["clearComplicationSelections", "opforForceTypes", "daharMission", "lucerneMission", "sourceRollSelections", "selectionValues"]) {
  assert.ok(!resetTrackBody.includes(preservedState), "Reset Objectives preserves " + preservedState);
}
assert.match(app, /function renderSetupConfiguration\(referenceTrack\)/, "battlefield and complication configuration share the Hot Spot Setup renderer");
assert.match(app, /battlefieldConfigurationParts\(referenceTrack\)/, "mapsheet and Alpha Strike terrain material is partitioned from gameplay rules");
assert.match(app, /filter\(table => !isBattlefieldConfigurationTable\(table\)\)/, "mapsheet tables are not duplicated in the gameplay reference");
assert.match(app, /renderCommandComplicationsSetup\(referenceTrack\.commandComplications\)/, "Command Complications selection renders in Hot Spot Setup");
assert.match(app, /renderAppliedComplications\(referenceTrack\.commandComplications\)/, "the gameplay reference renders only applied complication effects");
assert.match(app, /if \(!effectCards\.length && !extras\) return "";/, "the gameplay area omits an empty active-effects panel");
assert.match(app, /\$\("#hotspot-setup"\)\.addEventListener\("change"/, "complication selection is handled from Hot Spot Setup");
assert.doesNotMatch(renderOpForBody, /data-complication-choice/, "generated OpFor rendering remains separate from complication selection");
assert.ok(css.includes("setup-configuration-card") && css.includes("complication-selection-status"), "battlefield and complication setup remain responsive and visibly grouped");

assert.deepEqual(PLAYER_VISIBLE_HOT_SPOT_IDS, ["achernar", "alta-vista", "dahar-iv", "le-blanc", "lucerne", "melcher", "new-ivaarsen", "pascagoula", "protection", "sun-prairie", "tigress", "xhosa-vii", "act-of-piracy", "game-worlds", "mallorys-world", "alyina", "apostica", "benfled", "chahar", "esteros", "evciler", "krievci", "mississauga", "mkuranga", "mogyorod", "summit", "toland", "windsor", "wotan", "hinterlands-act-of-piracy", "leading-edge", "one-for-the-money", "graveyard-shift", "my-bonnie", "brew-ha-ha", "brute-force", "living-dead-men", "stirring-the-anthill", "click-click-boom", "panic-and-pain", "binge-purge-flush", "celestial-calamity", "grim-death"], "all verified contracts are player-visible in source order");
assert.equal(PLAYER_VISIBLE_HOT_SPOT_IDS.every(id => HOT_SPOTS.some(hotSpot => hotSpot.id === id)), true, "every visible contract retains its source data");
assert.match(app, /PLAYER_VISIBLE_HOT_SPOT_IDS\.map\(id => HOT_SPOTS\.find/, "player-facing locations preserve the centralized source order");
assert.equal(HOT_SPOTS.some(hotSpot => hotSpot.id === "new-ivaarsen"), true, "New Ivaarsen contract data is available to the verified-location filter");
assert.match(app, /const VISIBLE_HOT_SPOTS = PLAYER_VISIBLE_HOT_SPOT_IDS\.map/, "the browser uses one centralized approved-location list");
assert.match(app, /state\.hotSpotId !== hotSpot\.id.*state\.hotSpotId = hotSpot\.id/, "saved hidden selections fall back to an approved location");

const melcher = HOT_SPOTS.find(hotSpot => hotSpot.id === "melcher");
assert.equal(melcher.fixedScale, 1, "each Melcher tactical track is locked to Scale 1");
assert.deepEqual(melcher.sides.map(side => side.faction), ["Mercenary", "Mercenary"], "both Melcher participating factions are Mercenary");
assert.deepEqual(melcher.tracks.map(track => track.trackId), ["oxen-intercept", "objective-raid"], "Melcher exposes the custom Oxen Intercept and modified Objective Raid tracks");
const oxen = SPECIAL_TRACKS.find(track => track.id === "oxen-intercept");
assert.equal(oxen.objectives.find(objective => objective.id === "deliver-justice").maxCount, 2, "Deliver Justice is capped at two 200 VP awards");
assert.match(oxen.objectives.find(objective => objective.id === "deliver-justice").text, /Cripple or destroy/, "Deliver Justice uses the source-defined qualifying unit condition");
assert.equal(oxen.objectives.filter(objective => objective.side === "attacker").reduce((sum, objective) => sum + objective.vp, 0), 750, "Oxen Intercept Attacker maximum is 750 VP");
assert.equal(oxen.objectives.filter(objective => objective.side === "defender").reduce((sum, objective) => sum + objective.vp * (objective.maxCount || 1), 0), 850, "Oxen Intercept Defender maximum is 850 VP");
assert.match(melcher.tracks[1].variant.setupDetails.join(" "), /Galleon Light Tank GAL-100.*no attacks/, "the official Melcher APC erratum is incorporated");
assert.equal(MELCHER_GRASSLANDS_MAPSHEETS.length, 6, "Melcher includes the complete Grasslands mapsheet table");
assert.deepEqual(MELCHER_GRASSLANDS_MAPSHEETS.map(row => row[2]), ["BB", "AGOAC", "AGOAC", "Map Pack: Grasslands", "Map Pack: Grasslands", "Map Pack: Grasslands"], "Melcher preserves the printed mapsheet source abbreviations");
assert.equal(MELCHER_BLACK_MARKET.length, 11, "Melcher includes all Black Market AgroMech results");
assert.equal(MELCHER_COMMAND_COMPLICATIONS.rows.length, 5, "Melcher includes the full resolved Command Complications bracket");
assert.equal(MELCHER_TEMPORARY_HIRES.length, 2, "Melcher includes both named temporary hires");
assert.match(app, /"melcher", "new-ivaarsen", "pascagoula", "protection", "sun-prairie", "tigress", "xhosa-vii", "act-of-piracy"\]\);/, "Melcher through Acts of Piracy use the shared interactive complication and simplified OpFor workflows");
assert.match(app, /let maximum = objective\.maxCount \?\? Infinity/, "repeatable objectives honor source-defined maximum counts");
assert.match(app, /combinedObjectiveProgress\(objective\)/, "repeatable objectives honor shared combined maximum counts");
for (const { page, current, destinations } of [
  { page: html, current: "Hot Spots", destinations: { Core: "../", "Hot Spots": "./" } },
  { page: coreHtml, current: "Core", destinations: { Core: "./", "Hot Spots": "hot-spots/" } },
]) {
  const header = page.match(/<header\b[^>]*\bdata-foundry-header\b[^>]*>([\s\S]*?)<\/header>/)?.[1];
  assert.ok(header, `${current} has the shared application header`);
  assert.match(header, /<strong>Mission Foundry<\/strong>/, `${current} uses the shared product brand`);
  assert.match(header, /v0\.3/, `${current} exposes the application version`);
  assert.doesNotMatch(header, /status-dot/, `${current} has no colored header status dot`);

  const nav = header.match(/<nav\b[^>]*\bid="foundry-nav"[^>]*\baria-label="Application"[^>]*>([\s\S]*?)<\/nav>/)?.[1];
  assert.ok(nav, `${current} provides named application navigation`);
  const links = [...nav.matchAll(/<a\b([^>]*)>([^<]+)<\/a>/g)].map(([, attributes, label]) => ({
    label: label.trim(),
    href: attributes.match(/\bhref="([^"]+)"/)?.[1],
    target: attributes.match(/\btarget="([^"]+)"/)?.[1],
    current: attributes.match(/\baria-current="([^"]+)"/)?.[1],
  }));
  assert.deepEqual(links, Object.entries(destinations).map(([label, href]) => ({
    label, href, target: undefined, current: label === current ? "page" : undefined,
  })), `${current} uses named relative same-tab links and marks only the current page`);
  assert.match(header, /<button\b[^>]*\baria-expanded="false"[^>]*\baria-controls="foundry-nav foundry-appearance"[^>]*>[\s\S]*?<span class="foundry-visually-hidden">Menu<\/span>/, `${current} has a named compact disclosure`);
  const appearance = header.match(/<fieldset\b[^>]*\bid="foundry-appearance"[^>]*>([\s\S]*?)<\/fieldset>/)?.[1];
  assert.ok(appearance, `${current} groups appearance modes`);
  assert.match(appearance, /<legend>Appearance<\/legend>/);
  const modes = [...appearance.matchAll(/<label><input type="radio" name="foundry-appearance" value="(system|light|dark)"( checked)?><span>([^<]+)<\/span><\/label>/g)]
    .map(([, value, checked, label]) => ({ value, checked: Boolean(checked), label }));
  assert.deepEqual(modes, [
    { value: "system", checked: true, label: "System" },
    { value: "light", checked: false, label: "Light" },
    { value: "dark", checked: false, label: "Dark" },
  ], `${current} uses labeled native appearance radios with one default selection`);
}
assert.match(fs.readFileSync(new URL("../dist/shared/foundation.css", import.meta.url), "utf8"), /\.foundry-nav a\[aria-current="page"\]\s*\{[^}]*border-bottom-color:\s*var\(--state-selected-indicator\)/s, "current destination uses the approved visual indicator");
assert.match(melcher.contractReference.summary.join(" "), /Melcher Food Corporation.*Surinami Processing.*Intensity 2/, "Melcher Contract Reference preserves the employers and contract intensity");
assert.equal(melcher.tracks[0].variant.sourceRolls, undefined, "Melcher mapsheet tables are reference-only and hold no selection state");
assert.doesNotMatch(melcher.tracks[0].variant.setupDetails.join(" "), /duplicate result|independently rolled/i, "Melcher battlefield rules omit redundant duplicate-result guidance");
assert.match(app, /function renderBattlefieldTable\(table\) \{\s+return renderGeneratorTable\("", table\);/s, "battlefield configuration renders reference-only tables");
assert.doesNotMatch(app, /selectable-battlefield-row|Selected mapsheet|No mapsheet selected/, "battlefield tables expose no selected row or selected summary");
assert.doesNotMatch(data, /presentation: "battlefield-table"/, "contract data stores no battlefield-table selection configuration");

const pursuitConsumerVariants = [
  ["Achernar", achernar.tracks[1].outcomes.tybalt.variant],
  ["Pascagoula · Jewel Thieves defend", pascagoula.tracks[1].outcomes["jewel-thieves"].variant],
  ["Pascagoula · Ranger Raiders defend", pascagoula.tracks[1].outcomes["ranger-raiders"].variant],
  ["Protection", protection.tracks.find(track => track.trackId === "pursuit").variant],
  ["Lucerne", lucerne.tracks.find(track => track.trackId === "pursuit").variant],
  ["Mallory City Pursuit", malloryCity.variant]
];
for (const [label, variant] of pursuitConsumerVariants) {
  const trackEnd = variant.special.find(rule => rule.startsWith("Track End:"));
  assert.match(trackEnd, /the Defender has no non-crippled units in play.*End Phase of Turn 10/i, label + " inherits the corrected Pursuit Track End");
  assert.doesNotMatch(trackEnd, /at least one side/i, label + " does not retain the obsolete Track End");
}
assert.match(malloryCity.variant.setupDetails.join(" "), /formation initiated the strategic engagement uses the Pursuit Defender role.*formation held the city uses the Pursuit Attacker role/i, "Mallory City Pursuit applies Defender-specific Track End to the tactical Defender");
assert.equal(malloryCity.roleChoiceRequired, true, "Mallory City Pursuit permits either strategic side to be selected as the tactical Defender");

assert.equal(melcher.fixedScale, 1, "Melcher's explicit simultaneous-track Scale 1 override remains intact");
assert.match(melcher.contractReference.summary.join(" "), /contract Scale 2.*two tactical tracks are each Scale 1/i, "Melcher distinguishes Contract Scale 2 from its two Scale 1 tracks");
const gameWorldModeDetails = carcassonne.modeDetails;
assert.match(gameWorldModeDetails.solo.setupDetails.join(" "), /one BattleMech versus one BattleMech.*Do not use normal Scale BV\/PV limits or Battlefield Support/i, "Game Worlds solo duels retain their explicit Track Force exception");
assert.match(gameWorldModeDetails.team.setupDetails.join(" "), /use standard Scale and BV\/PV limits per team/i, "Game Worlds team duels retain ordinary Track Force applicability");
assert.equal(mallory.fixedScale, 3, "Mallory remains fixed to Scale 3");
assert.match(MALLORY_CONFIRMED_TRACK_FORCE_EXCEPTION, /scenario-specific force construction.*not required to break.*ordinary per-track two-thirds minimum.*individual formations.*Final Battle/i, "Mallory’s tactical Track Force exception is confirmed non-provisional text");
assert.match(MALLORY_PROVISIONAL_RULES[3], /initial contract-strength eligibility.*unresolved.*Do not infer a blanket initial-command exemption/i, "Mallory retains only the genuinely unresolved initial-command question");
assert.match(dahar.tracks[0].variant.setupDetails.join(" "), /Temporary Hire: Dahar’s contract-specific eligibility threshold controls.*below two-thirds.*General p\. 29.*below the Scale limit/i, "Dahar retains its contract-specific Temporary Hire threshold alongside the general rule");
assert.match(LE_BLANC_PROVISIONAL_RULES.join(" "), /subsequent-track hiring permission overrides.*general Temporary Hire eligibility thresholds on p\. 29/i, "Le Blanc retains only the unresolved subsequent-track eligibility question");
assert.match(html, /Campaign and track reference/, "shared campaign rules use an accurate heading instead of a p. 167-only label");
assert.doesNotMatch(app, /data-contract-scale|contractScaleHistory|validateRoster|exerciseEscapeClause/i, "the shared references add no Contract Scale history, roster validation, or escape-clause automation");

for (const hotSpot of HOT_SPOTS) {
  assert.ok(hotSpot.sides.length >= 2, hotSpot.name + " has opposing sides");
  for (const side of hotSpot.sides) assert.ok(Object.values(FACTION_COLORS).includes(side.color), hotSpot.name + " side has a faction UI color");
  for (const sequence of hotSpot.tracks) assert.ok(sequence.sequence >= 1, hotSpot.name + " track sequence is numbered");
}
const darkCardRule = css.match(/:root\[data-appearance="dark"\] :is\(([^{]*)\)\s*\{([^}]*--ink: var\(--text-primary-on-light\)[^}]*)\}/);
assert.ok(darkCardRule, "Dark appearance restores Light text tokens on cards that keep a Light surface");
for (const surface of [".objective-table tbody", ".setup-configuration-card", ".campaign-state-card", ".opfor-card", ".hot-spot-reference"]) {
  assert.ok(darkCardRule[1].includes(surface), surface + " keeps readable text in Dark appearance");
}
console.log("Hot Spots mission browser data and interaction smoke tests passed");

