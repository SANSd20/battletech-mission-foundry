// Jihad Hot Spots: 3070 (2008): the thirteen ground scenarios of its Chaos Unleashed campaign,
// converted to Draconis Reach with the procedure on Draconis Reach p. 40.
// The book gives forces, terrain, options, and objectives, but no contract terms and
// no Victory Points in the current sense. Those are project decisions and are shown
// as provisional. See docs/rules/chaos-unleashed-interpretations.md.
// The space scenario, Seed of Discontent, is left out.

import { mapTable, TERRAIN } from "./hinterlands.mjs?v=hinterlands-4";
import { CHAOS_UNLEASHED_UNIT_TABLES as UNITS } from "./chaos-unleashed-units.mjs?v=2";

const A = "attacker";
const D = "defender";
const COMMAND = "command";
const OPPOSITION = "opposition";

const MP_GRASS = "MapPack: Grasslands";
const MP_SAVANNAH = "MapPack: Savannah";
const CI = "Clan Invasion";

const MAPS = {
  ...TERRAIN,
  hills: mapTable("Hills", [["Hilltops #1", CI], ["Foothills #2", MP_GRASS], ["Rolling Hills #1", MP_GRASS], ["Rolling Hills #2", CI], ["Rolling Hills #3", MP_GRASS], ["Rolling Hills #4", MP_GRASS]]),
  wetlands: mapTable("Wetlands", [["Streams", MP_GRASS], ["Wide River", MP_SAVANNAH], ["Lakes", MP_GRASS], ["Grassland #2", "A Game of Armored Combat"], ["Lake Area", "Mercenaries"], ["River Valley", "Mercenaries"]])
};
const ANY_TERRAIN = "agree on a terrain type, or roll on the Primary Terrain Table (Draconis Reach p. 150), then roll for each mapsheet needed.";

const objective = (id, name, side, vp, text) => ({ id, name, side, vp, text });
const option = (roll, name, text) => ({ roll: "Option " + roll, name, text });

// Draconis Reach p. 40 turns an old force percentage into a change to the opposing force.
const FORCE_CHANGES = {
  50: { scaleShift: -1, text: "The scenario gives the opposition 50% of your force. Use the next lower Scale list. At Scale 1, use the Scale 1 list and remove one of every pair of assets." },
  75: { text: "The scenario gives the opposition 75% of your force. Remove the two assets with the highest BSP cost." },
  100: { text: "The scenario gives the opposition 100% of your force. Use the list for your own Scale unchanged." },
  125: { text: "The scenario gives the opposition 125% of your force. Add a second copy of each of the two assets with the highest BSP cost." },
  150: { scaleShift: 1, text: "The scenario gives the opposition 150% of your force. Use the next higher Scale list." },
  200: { scaleShift: 1, text: "The scenario gives the opposition up to 200% of your force. Draconis Reach stops at one Scale higher, so use the next higher Scale list." }
};
const ELITE = "Draconis Reach has no Elite force type. Use the Veteran modifier and improve every listed Gunnery skill by 1 (AS: Skill by 1). Assets listed as Veteran do not improve further.";
const FORCE_TYPES = {
  "Veteran Raiders": -2, "Regular Garrison": 1, "Veteran Garrison": 2, "Militia Garrison": 0,
  "Militia Raiders": 0, "Regular Standard": 0, "Veteran Standard": 1
};
const signed = value => value > 0 ? "+" + value : value < 0 ? "−" + Math.abs(value) : "+0";

// Printed terms do not exist, so these use the Draconis Reach p. 144 generator with every 2D6 roll counted as 7.
const TERMS = {
  houseExpedition: ["Expedition", "House government", "Base Pay 90% (6) · Support Straight/90% (7) · Transportation 50% (7) · Salvage Exchange (3) · House Command (7)", "House"],
  houseRaid: ["Raid", "House government", "Base Pay 90% (6) · Support Straight/80% (6) · Transportation 50% (7) · Salvage 10% (4) · House Command (7)", "House"],
  corporateRaid: ["Raid", "Corporation", "Base Pay 100% (7) · Support Straight/20% (2) · Transportation 50% (7) · Salvage 20% (5) · House Command (7)", "House"],
  corporateInvasion: ["Invasion", "Corporation", "Base Pay 90% (6) · Support Straight/60% (4) · Transportation 25% (6) · Salvage 40% (7) · House Command (7)", "House"],
  planetaryGarrison: ["Garrison", "Planetary government", "Base Pay 90% (6) · Support Straight/70% (5) · Transportation 50% (7) · Salvage Exchange (3) · House Command (7)", "House"],
  subcontractGarrison: ["Garrison", "Mercenary subcontract", "Base Pay 80% (5) · Support Straight/60% (4) · Transportation 50% (7) · Salvage Exchange (3) · Liaison Command (8)", "Liaison"]
};
// Draconis Reach p. 40 has the opposing player pick under House Command and gives no solo method.
// The solo roll follows the usual complication tables: 1–3 is no complication, the options fill 4 and up,
// and House Command adds 2 to the roll.
const SOLO_ROLLS = { 1: ["4+"], 2: ["4–5", "6+"], 3: ["4", "5", "6+"] };
const complicationOptions = (rights, options) => rights === "House"
  ? options.map((item, index) => ({ ...item, roll: SOLO_ROLLS[options.length][index] }))
  : options;
const rightsNote = rights => (rights === "House"
  ? "House Command: the opposing player picks one option for you. With no opposing player, roll 1D6, add 2 for House Command, and use the values below (a project rule; the book gives no solo method)."
  : "Liaison Command: you pick one option, so no roll is needed.") + " These options replace the usual complication roll.";

const NO_SALVAGE = "Salvage: this scenario allows no salvage for either side.";
const VP_NOTE = "Objective names and goals come from the scenario, but it prints no Victory Points for this track. The VP values are project values, set in line with the Draconis Reach tracks.";
const TERMS_NOTE = "The book prints no contract terms. These come from the Draconis Reach generator (p. 144) with every 2D6 roll counted as 7. You can roll your own terms instead.";
const PLAYER_NOTE = "If another player commands the opposition with their own force, both sides use the same Scale and the scenario’s force percentage is not used.";
const LENGTH_NOTE = "The length is set to 3 months because the scenario is a single track.";

export function createChaosUnleashedHotSpots({ TRACKS, factionSide }) {
  const baseTrack = id => TRACKS.find(track => track.id === id);
  // Reuses a printed Draconis Reach objective, keeping its name and VP unless changed.
  const keep = (trackId, id, side, changes = {}) => ({ ...baseTrack(trackId).objectives.find(item => item.id === id), side, ...changes });
  const force = (percent, type, tables, { elite = false, extra = [], note, vehicles } = {}) => {
    const change = FORCE_CHANGES[percent];
    return {
      sideId: OPPOSITION,
      scaleShift: change.scaleShift || 0,
      rules: [
        type + ": add " + signed(FORCE_TYPES[type]) + " to your 1D6 roll, then choose that result above.",
        change.text,
        ...(elite ? [ELITE] : []),
        "’Mechs: replace each listed ’Mech with a 2D6 roll on the period table below, in the column for its weight class. Keep the listed skills.",
        ...extra
      ],
      provisional: [
        ...(change.scaleShift === 1 ? ["At Scale 3 there is no higher list, so use the Scale 3 result plus a second roll on the Scale 1 list."] : []),
        ...([75, 125].includes(percent) ? ["Changes to assets need the Support Force. If you use the all-’Mech Alternate Force, leave it unchanged."] : []),
        ...(note ? [note] : []),
        ...(vehicles ? ["Vehicles: after any change to assets, replace each listed combat vehicle with a 2D6 roll on the period vehicle table below, in the column for its weight class. Keep its skill rating. If you have no Battlefield Support card for the result, roll again. APCs, infantry, battle armor, emplacements, artillery, and air support stay as listed."] : [])
      ],
      tables: [...tables, ...(vehicles ? [vehicles] : [])].map(id => UNITS[id])
    };
  };

  const track = (scenario, trackId, playerRole, extra = {}) => {
    const base = baseTrack(trackId);
    const omitted = extra.omitRules || [];
    return {
      trackId,
      [playerRole]: COMMAND,
      [playerRole === A ? D : A]: OPPOSITION,
      variant: {
        pageRef: "Jihad Hot Spots: 3070 " + scenario.pages + " · Draconis Reach " + (base.pageRef || "p. " + base.page),
        ...(extra.summary ? { summary: extra.summary } : {}),
        ...(extra.setup ? { setup: extra.setup } : {}),
        ...(extra.objectives ? { objectives: extra.objectives } : {}),
        ...(extra.scaleNotes ? { scaleNotes: extra.scaleNotes } : {}),
        setupDetails: extra.setupDetails || base.setupDetails || [],
        special: [...(extra.special || []), ...base.special.filter(rule => !omitted.some(name => rule.startsWith(name + ":")))],
        battlefieldRules: [
          { text: "BattleTech mapsheets: " + (extra.mapRule || scenario.mapRule || "roll on the table below for each mapsheet needed.") },
          ...(extra.footprint || [{ text: "Use one mapsheet at Scale 1.", scales: [1] }, { text: "Use two mapsheets, or one neoprene BattleMat, at Scales 2–3.", scales: [2, 3] }]),
          { text: "Alpha Strike: " + (extra.alphaStrike || scenario.alphaStrike || "use " + scenario.terrain + " as the primary terrain and place it under Draconis Reach pp. 154–155.") }
        ],
        referenceTables: [scenario.maps || []].flat(),
        commandComplications: {
          ref: "Jihad Hot Spots: 3070 " + scenario.pages + " · Command Rights Draconis Reach p. 40",
          note: rightsNote(TERMS[scenario.terms][3]),
          sideIds: [COMMAND],
          rows: [{ roll: TERMS[scenario.terms][3] === "House" ? "1–3" : "None", name: "No Complication", text: "No option applies." }, ...complicationOptions(TERMS[scenario.terms][3], scenario.options)]
        },
        opposition: extra.force || scenario.force,
        provisionalRules: [...(extra.objectives ? [VP_NOTE] : []), ...(extra.provisional || []), ...(scenario.provisional || []), ...(base.provisionalRules || [])],
        sourceRefs: ["Jihad Hot Spots: 3070 " + scenario.pages, base.name + ": Draconis Reach " + (base.pageRef || "p. " + base.page), "Conversion: Draconis Reach p. 40", "’Mech tables: Field Manual: Updates", ...(scenario.commandRefs || []), "Shared rules: Draconis Reach pp. 29–30, 167–168"]
      }
    };
  };

  const hotSpot = (scenario, tracks) => {
    const [action, employer, terms] = TERMS[scenario.terms];
    const length = scenario.months || 3;
    const steps = tracks.map((item, index) => ({ sequence: index + 1, label: "Track " + (index + 1) + " · " + baseTrack(item.trackId).name + (scenario.trackMonths ? " · Month " + scenario.trackMonths[index] : ""), ...item }));
    return {
      id: scenario.id, name: scenario.name, book: "chaos-unleashed", region: scenario.region, realm: scenario.realm, terrain: scenario.terrain,
      source: "Jihad Hot Spots: 3070 " + scenario.pages,
      note: scenario.note + " To play without an opponent, choose Your command and turn on Taking One for the Team.",
      sides: [factionSide(COMMAND, "Your command", "Mercenary"), factionSide(OPPOSITION, scenario.opposition, scenario.faction)],
      contractReference: {
        summary: [
          scenario.employer + " · " + employer + " · " + action + " · " + length + " months · " + terms + ".",
          "Any terms your group prefers can replace these. Contract pay replaces the scenario’s Warchest Points, which are not earned (Draconis Reach p. 40).",
          "Choose your own units from the Master Unit List for the Jihad era (Draconis Reach p. 15)."
        ],
        progression: scenario.progression || ["One track, in any month of the contract."],
        victory: scenario.victory || ["Successfully complete the track to win the contract."],
        purchaseOptions: ["The scenario prints no purchase table. Use salvage, the Scrapyard (Draconis Reach pp. 32 and 177), and, with Taking One for the Team, the unit offered on pp. 39–40."],
        next: scenario.next,
        provisional: [TERMS_NOTE, PLAYER_NOTE, ...(length === 3 ? [LENGTH_NOTE + (action === "Garrison" ? " The generator would give a Garrison 6 months." : "")] : []), ...(scenario.contractProvisional || [])]
      },
      tracks: steps
    };
  };

  const ALLIES = who => "The scenario’s allied force (" + who + ") is left off the table, and the opposition is sized against your force alone.";
  const FORCED = "Forced Withdrawal applies to the opposition (Draconis Reach p. 167).";
  const LONGER = "Track End: after the end of any turn when at least one side has no units in play, or after the end of Turn ";

  // LEADING EDGE ----------------------------------------------------------
  const leadingEdge = {
    id: "leading-edge", name: "Leading Edge", region: "Kittery · October 3068", realm: "Federated Suns", terrain: "Wooded", maps: MAPS.wooded, pages: "pp. 35–36",
    opposition: "Federated Suns garrison", faction: "Federated Suns", employer: "Capellan liaison", terms: "houseExpedition", next: ["brew-ha-ha"],
    note: "A quick reconnaissance in force: get a unit across the board before the second half of the garrison arrives.",
    force: force(125, "Regular Garrison", ["federated-suns-c"], { note: "The scenario names no equipment rating. Column C is used for a Regular garrison." }),
    options: [
      option(1, "Heavy Rain", "Use Rain for the whole track (Core Rulebook p. 121)."),
      option(2, "Enemy Minefields", "Before you deploy, the opposition places 1D6 + 1 medium-density minefields anywhere on the battlefield (Core Rulebook p. 156)."),
      option(3, "Spirited Defenders", "The garrison is Veteran. With Taking One for the Team, add +2 to the 1D6 roll in place of +1.")
    ]
  };
  const leadingEdgeHotSpot = hotSpot(leadingEdge, [track(leadingEdge, "breakthrough", A, {
    setup: [
      baseTrack("breakthrough").setup[0],
      "Defender: half of the force, rounding down and including assets, enters from the home edge during Turn 1. The rest enters from the same edge during Turn 6.",
      "Attacker: enter from the home edge during Turn 1. The Attacker may not select Minefield or Immobile BSP assets."
    ],
    objectives: [
      keep("breakthrough", "orders-attacker", A), keep("breakthrough", "orders-defender", D),
      objective("fast-recon", "Fast Recon", A, 200, "Move at least one non-crippled unit per Scale, excluding assets, off the Defender’s home edge."),
      objective("hammer-down", "Hammer Down", A, 100, "Destroy or cripple at least 75 percent of the Defender’s starting force by BV or PV, including assets."),
      keep("breakthrough", "suppressing-fire", "both"),
      keep("breakthrough", "you-shall-not-pass", D)
    ],
    omitRules: ["Salvage"], special: [NO_SALVAGE],
    provisional: ["The scenario asks for one unit to reach the far edge. This is scaled to one unit per Scale.", "The scenario also asks you to keep every Defender on the battlefield for ten turns. Suppressing Fire stands in for that goal, because a Defender player could spoil it by walking one unit off."]
  })]);

  // ONE FOR THE MONEY -----------------------------------------------------
  const money = {
    id: "one-for-the-money", name: "One for the Money", region: "Gienah · September 3068", realm: "Lyran Alliance", terrain: "Urban", maps: MAPS.urban, pages: "pp. 36–38",
    opposition: "Gienah militia", faction: "Lyran Alliance", employer: "Mr. Askai", terms: "corporateRaid", next: ["my-bonnie", "brew-ha-ha"],
    note: "Your command, low on ammunition after a long raid, must wreck a vehicle depot.",
    force: force(100, "Militia Garrison", ["lyran-f"], { note: "The scenario calls for lower technology and experience than yours. Column F and a militia garrison are used for that." }),
    provisional: [ALLIES("two other raiding commands")],
    options: [
      option(1, "High Temperature", "Use Extreme Heat, Level 1 (Core Rulebook p. 120)."),
      option(2, "Reinforcements", "At the start of Turn 5, the opposition gains two light hover assets at each hangar still standing. The scenario names Centipede Scout Cars; use those or an agreed light hover asset."),
      option(3, "Disorganized", "Your side takes −2 to Initiative rolls.")
    ]
  };
  const moneyHotSpot = hotSpot(money, [track(money, "strike", A, {
    summary: "The Attacker tries to destroy four vehicle hangars before the local militia can stop it.",
    setup: [
      baseTrack("strike").setup[0],
      "The Defender places four Heavy Level 1 hangars, each two hexes in size, within 3 hexes (AS: 6 inches) of the battlefield center. Each hangar takes 30 damage (AS: 6 damage) before destruction and is immobile with a −4 target-number modifier. Add at least four Medium Level 1 buildings if the map has none.",
      "Defender (Garrison): deploy the entire force before Initiative anywhere on the Defender’s half. At least 50 percent must be within 3 hexes (AS: 6 inches) of a hangar.",
      baseTrack("strike").setup[3]
    ],
    objectives: [
      objective("orders-attacker", "Orders", A, 50, "Damage at least two hangars by the end of Turn 5."),
      objective("orders-defender", "Orders", D, 50, "At least half of the Defender’s surviving units by number, including assets, are within 6 hexes (AS: 12 inches) of a hangar at the end of Turn 4."),
      objective("fireworks", "Fireworks", A, 100, "Destroy at least two hangars."),
      objective("urban-renewal", "Urban Renewal", A, 100, "Destroy all four hangars."),
      objective("wipe-them-out", "Wipe Them Out", A, 100, "Every Defender unit is destroyed, crippled, or off the battlefield."),
      objective("hold-depot", "Hold the Depot", D, 200, "No more than one hangar is destroyed."),
      keep("strike", "rough-up-place", D)
    ],
    omitRules: ["Scanning"],
    special: ["Low ammunition: every unit in your command starts with half of its normal ammunition, rounding down each bin.", FORCED],
    provisional: ["Hangar damage follows the four target buildings in the Draconis Reach Strike track. In Alpha Strike, half ammunition has no direct equivalent; ignore it."]
  })]);

  // GRAVEYARD SHIFT -------------------------------------------------------
  const graveyard = {
    id: "graveyard-shift", name: "Graveyard Shift", region: "Benjamin · December 3068", realm: "Draconis Combine", terrain: "Any terrain", mapRule: ANY_TERRAIN, pages: "pp. 38–39",
    alphaStrike: "use the chosen terrain and place it under Draconis Reach pp. 154–155.",
    opposition: "Sixth Ghost Regiment", faction: "Draconis Combine", employer: "Federated Suns", terms: "houseRaid", next: ["brew-ha-ha", "living-dead-men", "brute-force"],
    note: "A stand-up assault on a Combine regiment at a prefecture capital.",
    force: force(125, "Veteran Garrison", ["draconis-a"], { note: "The scenario names no equipment rating. Column A is used for the Sixth Ghost." }),
    provisional: [ALLIES("a Veteran Federated Suns force")],
    contractProvisional: ["The generator would give Exchange salvage. It is raised to 10% (4) because the scenario grants salvage from the units you destroy."],
    options: [
      option(1, "Night Combat", "Use Night (Core Rulebook p. 121)."),
      option(2, "Elite Defenders", "The Sixth Ghost is Elite. With Taking One for the Team, also improve every listed Gunnery skill by 1 (AS: Skill by 1).")
    ]
  };
  const graveyardHotSpot = hotSpot(graveyard, [track(graveyard, "assault", A, {
    special: [FORCED, "The scenario’s two goals, destroying half of the Defender and then all of it, are covered by Conquer and Hold the Field."]
  })]);

  // MY BONNIE LIES OVER THE OCEAN -------------------------------------------
  const bonnie = {
    id: "my-bonnie", name: "My Bonnie Lies over the Ocean", region: "Blue Hole · January 3069", realm: "Lyran Alliance", terrain: "Wetlands", maps: MAPS.wetlands, pages: "pp. 56–57",
    opposition: "Clan Jade Falcon Alpha Galaxy", faction: "Clan Jade Falcon", employer: "Blue Hole government", terms: "planetaryGarrison", next: ["brute-force", "living-dead-men", "stirring-the-anthill"],
    note: "Hold an underwater supply base against a Jade Falcon raid.",
    force: force(100, "Veteran Raiders", ["jade-falcon"], { extra: ["One Jade Falcon ’Mech per Scale is Elite: improve its Gunnery by 1 (AS: Skill by 1)."] }),
    contractProvisional: ["The scenario option that adds the cruiser Brynhild to your side is left out."],
    options: [
      option(1, "Contemptible Birds", "The Falcons bring 25 percent more. With Taking One for the Team, add a second copy of each of the two assets with the highest BSP cost."),
      option(2, "High Winds", "Use Wind (Core Rulebook p. 121).")
    ]
  };
  const bonnieHotSpot = hotSpot(bonnie, [track(bonnie, "defend", D, {
    summary: "The Defender protects an underwater base from a Clan raid.",
    objectives: [
      keep("defend", "orders-both", "both"),
      objective("denial", "Denial", D, 200, "The underwater base is neither captured nor destroyed when the track ends."),
      objective("bird-hunting", "Bird-Hunting", D, 100, "Destroy or cripple at least 75 percent of the Attacker’s starting force by BV or PV, including assets."),
      objective("prove-yourselves", "Prove Yourselves", D, 100, "Destroy or cripple at least 25 percent of the Attacker’s starting force by BV or PV while those units are in Depth 1 or deeper water."),
      objective("take-base", "Take the Base", A, 250, "Capture or destroy the underwater base."),
      keep("defend", "cut-off-head", A)
    ],
    special: [
      "Underwater base: before deployment, place a Hardened Level 2 building in a water hex of Depth 2 or deeper, as close to the battlefield center as possible. If the map has none, treat the water hex nearest the center and every water hex next to it as Depth 2.",
      "The base is destroyed after 60 damage per Scale (AS: 12 damage per Scale). It is captured if, when the track ends, an Attacker ’Mech or battle armor unit is in or next to its hex and no Defender unit is within 3 hexes (AS: 6 inches).",
      "Water mines: your command may place one medium-density minefield in a water hex for every two units it fields, including assets. This is an exception to the Core Rulebook p. 156 limit on water hexes.",
      "Torpedoes: your command may replace LRM and SRM launchers with torpedo launchers of the same size (Core Rulebook p. 187). The Jade Falcons may not. Underwater combat is on Core Rulebook p. 127."
    ],
    provisional: ["The scenario does not say how the base is captured or how much damage it takes. Both rules above are project values."]
  })]);

  // BREW-HA-HA --------------------------------------------------------------
  const brew = {
    id: "brew-ha-ha", name: "Brew-Ha-Ha", region: "Tohelet · May 3069", realm: "Free Worlds League", terrain: "Hills or Mountains", maps: [MAPS.hills, MAPS.mountains], pages: "pp. 59–60",
    mapRule: "choose Hills or Mountains, then roll on that table for each mapsheet needed.",
    opposition: "Reed’s Brew", faction: "Mercenary", employer: "The Coterie",
    commandRefs: ["Reed’s Brew: Mercenaries Supplemental II; roster, Field Manual: Updates p. 184"],
    terms: "subcontractGarrison", next: ["brute-force", "living-dead-men"],
    note: "Guard a target on Tohelet from a Veteran mercenary raid.",
    force: force(75, "Veteran Raiders", ["mercenary-d"]),
    provisional: [ALLIES("the Green planetary militia")],
    options: [
      option(1, "Brute Force", "More raiders arrive, for a total of 125 percent of your force. With Taking One for the Team, do not remove any assets. Instead add a second copy of each of the two assets with the highest BSP cost; the added assets enter from the Attacker’s home edge on Turn 4."),
      option(2, "Sharpshooter", "One raider ’Mech per Scale is Elite: improve its Gunnery by 1 (AS: Skill by 1).")
    ]
  };
  const oneTarget = damage => "takes " + damage + " damage per Scale (AS: " + damage / 5 + " damage per Scale) before destruction and is immobile with a −4 target-number modifier";
  const brewHotSpot = hotSpot(brew, [track(brew, "strike", D, {
    summary: "The Defender guards one known target building against a mercenary raid.",
    setup: [
      baseTrack("strike").setup[0],
      "The Defender places one Medium Level 2 target building within 3 hexes (AS: 6 inches) of the battlefield center. Both sides know it is the target. It " + oneTarget(60) + ".",
      "Defender: deploy the entire force before Initiative within 8 hexes (AS: 16 inches) of the target building.",
      baseTrack("strike").setup[3]
    ],
    objectives: [
      objective("orders-attacker", "Orders", A, 50, "Damage the target building by the end of Turn 5."),
      objective("orders-defender", "Orders", D, 50, "At least half of the Defender’s surviving units by number, including assets, are within 6 hexes (AS: 12 inches) of the target building at the end of Turn 4."),
      objective("destroy-target", "Destroy the Target", A, 200, "Destroy the target building."),
      keep("strike", "rough-up-place", A),
      objective("defend-target", "Defend the Target", D, 150, "The target building is standing when the track ends."),
      objective("information", "Information", D, 50, "Cripple at least one Attacker unit, excluding assets, without destroying it."),
      objective("eliminate-threat", "Eliminate the Threat", D, 100, "Every Attacker unit is destroyed, crippled, or off the battlefield.")
    ],
    omitRules: ["Scanning"],
    special: ["Reed’s Brew does not withdraw early. Its units start to withdraw only after more than half of its starting force by BV or PV is destroyed or crippled."],
    provisional: ["The scenario leaves the target to the gamemaster. The building and its damage are project values."]
  })]);

  // BRUTE FORCE -------------------------------------------------------------
  const brute = {
    id: "brute-force", name: "Brute Force", region: "Caselton · September 3069", realm: "Federated Suns", terrain: "Mountains", maps: MAPS.mountains, pages: "pp. 77–78",
    mapRule: "roll on the table below for each mapsheet needed, or use Lunar Base (MapPack: Alien Worlds).",
    opposition: "Second Davion Guards", faction: "Federated Suns", employer: "Mr. Askai", terms: "corporateRaid", next: ["living-dead-men", "panic-and-pain", "binge-purge-flush"],
    note: "Crack an asteroid mine held by an Elite house regiment and its turrets.",
    force: force(100, "Veteran Standard", ["federated-suns-a"], { elite: true, note: "The scenario names no equipment rating. Column A is used for the Second Davion Guards." }),
    options: [
      option(1, "Transport Glitch", "Part of your force is delayed. Reduce your BV/PV and BSP limits for this track by 25 percent."),
      option(2, "Sandstorm", "Use Low Visibility (Core Rulebook p. 121).")
    ]
  };
  const bruteHotSpot = hotSpot(brute, [track(brute, "flank", A, {
    summary: "The Attacker fights past fixed turrets to destroy a mine’s power station and headquarters.",
    setup: [
      baseTrack("flank").setup[0],
      "The Defender places the headquarters (Level 2, CF 80) within 5 hexes (AS: 10 inches) of the Defender’s home edge, and the power station (Level 1, CF 50) within 10 hexes (AS: 20 inches) of the headquarters.",
      "The Defender places the RAC/2 turrets before the Attacker deploys, each within 12 hexes (AS: 24 inches) of the power station. They replace the emplacements in the Flank track.",
      baseTrack("flank").setup[2], baseTrack("flank").setup[3]
    ],
    scaleNotes: ["Turrets: two at Scale 1, four at Scale 2, and five at Scale 3."],
    objectives: [
      keep("flank", "orders-attacker", A), keep("flank", "orders-defender", D),
      objective("take-down-network", "Take Down the Network", A, 150, "Destroy the power station and every turret."),
      objective("sever-coordination", "Sever Coordination", A, 150, "Destroy the headquarters."),
      objective("soften-up", "Soften ’Em Up", A, 150, "Destroy or cripple at least 75 percent of the Defender’s starting force by BV or PV, including assets."),
      keep("flank", "turn-the-tide", D), keep("flank", "fall-back-order", D)
    ],
    special: [
      "Turrets: CF 60, one RAC/2 with 20 rounds, Gunnery 3, any facing. A turret takes +1 to its to-hit rolls while enemy ECM covers its hex. Destroying the power station does not stop them.",
      "Leader: the Defender names one ’Mech as leader. The Defender adds 2 to Initiative rolls while it is in play and not crippled.",
      "Low gravity: use Gravity 0.5 (Core Rulebook p. 121).",
      FORCED
    ],
    provisional: [
      "The scenario has five turrets for any force size. Fewer are used at Scales 1 and 2.",
      "The scenario does not give a gravity level, so 0.5 is a project value. The Core Rulebook has no vacuum rules, so vacuum is left out.",
      "In Alpha Strike, use one Gun Trailer (Ultra) for each turret, and give the headquarters 16 and the power station 10 damage."
    ]
  })]);

  // LIVING DEAD MEN -----------------------------------------------------------
  const living = {
    id: "living-dead-men", name: "Living Dead Men", region: "Talitha · December 3069", realm: "Free Worlds League", terrain: "Urban", maps: MAPS.urban, pages: "pp. 79–80",
    opposition: "Allied Mercenary Command raiders", faction: "Mercenary", employer: "Talitha HPG station",
    commandRefs: ["Third Dismal Disinherited: Field Manual: Mercenaries, Revised p. 64; roster, Field Manual: Updates p. 184", "Burton’s Brigade: Mercenaries Supplemental II"],
    terms: "planetaryGarrison", next: ["click-click-boom", "binge-purge-flush"],
    note: "A quiet garrison month ends when a larger mercenary force comes for the HPG station.",
    force: force(150, "Veteran Raiders", ["mercenary-b", "mercenary-c", "federated-suns-c", "lyran-c"], { extra: [
      "Use Mercenaries column B for the Third Dismal Disinherited and column C for Burton’s Brigade. No more than nine ’Mechs may come from the Brigade.",
      "In each lance of the Third Dismal Disinherited, up to two ’Mechs may roll on Federated Suns column C or Lyran Alliance column C instead."
    ] }),
    contractProvisional: ["The scenario option that gives you early reinforcements is left out."],
    options: [
      option(1, "Combat Drop", "The Attacker may deploy any of its ’Mechs by combat drop (Core Rulebook p. 227)."),
      option(2, "High Winds", "Use Wind (Core Rulebook p. 121).")
    ]
  };
  const livingHotSpot = hotSpot(living, [track(living, "strike", D, {
    summary: "The Defender holds an HPG station against a larger raiding force.",
    setup: [
      "The Defender places the HPG station, a Heavy Level 3 building, within 3 hexes (AS: 6 inches) of the battlefield center. It " + oneTarget(90) + ".",
      "Defender: deploy the entire force before Initiative within 10 hexes (AS: 20 inches) of the HPG station. The Defender then selects a home edge.",
      "Attacker: choose any two map edges and name one as the home edge. The force enters from those edges, split as the Attacker wishes, during Turn 1. The Attacker may not select Minefield or Immobile BSP assets."
    ],
    objectives: [
      objective("orders-attacker", "Orders", A, 50, "Damage the HPG station by the end of Turn 5."),
      objective("orders-defender", "Orders", D, 50, "At least half of the Defender’s surviving units by number, including assets, are within 6 hexes (AS: 12 inches) of the HPG station at the end of Turn 4."),
      objective("destroy-hpg", "Destroy the HPG", A, 200, "Destroy the HPG station."),
      keep("strike", "rough-up-place", A),
      objective("defend-hpg", "Defend with Your Lives", D, 150, "The HPG station is standing when the track ends."),
      objective("information", "Information", D, 50, "Cripple at least one Attacker unit, excluding assets, without destroying it."),
      objective("remain-in-control", "Remain in Control", D, 100, "At least 50 percent of the Defender’s starting force by BV or PV, excluding assets, is not destroyed at the end of Turn 10 (AS: Turn 8).")
    ],
    omitRules: ["Scanning"],
    provisional: [
      "The scenario does not say how much damage the station takes. The value here is a project value.",
      "If the Attacker has no units left before Turn 10, count Remain in Control at that point."
    ]
  })]);

  // STIRRING THE ANTHILL --------------------------------------------------------
  const anthill = {
    id: "stirring-the-anthill", name: "Stirring the Anthill", region: "Avon · December 3069", realm: "Draconis Combine", terrain: "Hills", maps: MAPS.hills, pages: "pp. 81–82",
    opposition: "First Nova Cat Guards", faction: "Clan Nova Cat", employer: "Draconis Combine", terms: "houseExpedition", next: ["click-click-boom", "panic-and-pain", "binge-purge-flush"],
    note: "Reach a stranded DEST squad and get it out while Elite Nova Cats close in from both ends.",
    force: force(150, "Veteran Standard", ["nova-cat"], {
      elite: true,
      extra: ["Replace at least one light ’Mech, and no more than three, with an Ocelot (Jihad Hot Spots: 3070 p. 138). If there is no light ’Mech, replace the lightest one."],
      note: "Draconis Reach and Hinterlands have no Nova Cat list. The Clan Jade Falcon list from Hinterlands stands in for it, and the period tables then supply Nova Cat ’Mechs and vehicles.",
      vehicles: "nova-cat-vehicles"
    }),
    options: [
      option(1, "Polar Mission", "Use Snowfall and Extreme Cold, Level 1 (Core Rulebook pp. 120–121). Treat clear hexes as ice (Core Rulebook p. 124)."),
      option(2, "Visionaries", "Up to 25 percent of the Nova Cat units may start hidden anywhere outside your deployment area (Core Rulebook p. 230)."),
      option(3, "Extra Boom", "The Nova Cats add one SM1 Tank Destroyer for every two units you field (Jihad Hot Spots: 3070 p. 135).")
    ]
  };
  const anthillHotSpot = hotSpot(anthill, [track(anthill, "retreat", A, {
    summary: "The Attacker crosses the battlefield to a stranded squad and protects it while the Defender arrives from both ends.",
    setup: [
      "The Attacker selects a short edge as their home edge; the Defender gets the opposite short edge.",
      "Place the DEST squad within 6 hexes (AS: 12 inches) of the Defender’s home edge. Use a Kage squad or any Inner Sphere battle armor asset. The Attacker controls it, and it does not count toward the Attacker’s force limits.",
      "Attacker: enter from the home edge during Turn 1. The Attacker may not select Minefield or Immobile BSP assets."
    ],
    setupDetails: [
      "Defender, first group: half of the force, rounding down and including assets, enters from the Defender’s home edge during Turn 2.",
      "Defender, second group: the rest enters from the Attacker’s home edge on the turn after contact. Contact is made when an Attacker unit is within 1 hex (AS: 2 inches) of the DEST squad at the end of any Movement Phase."
    ],
    scaleNotes: [],
    footprint: [{ text: "Use one mapsheet at Scale 1.", scales: [1] }, { text: "Use two mapsheets with their short edges touching at Scales 2–3. The home edges are the two far ends.", scales: [2, 3] }],
    objectives: [
      objective("orders-attacker", "Orders", A, 50, "Make contact with the DEST squad."),
      objective("orders-defender", "Orders", D, 50, "At least half of the Defender’s units in play by number, excluding assets, make an attack on an enemy unit for two consecutive turns."),
      objective("safe-haven", "Safe Haven", A, 200, "At least one trooper of the DEST squad survives the track or leaves by the Attacker’s home edge."),
      objective("smackdown", "Smackdown", A, 100, "Destroy or cripple at least half of the Defender’s starting force by BV or PV, including assets."),
      objective("new-toys", "New ’Mech, New Toys", A, 50, "Cripple an Ocelot without destroying it."),
      objective("isf-intel", "ISF Intel", A, 50, "Destroy or cripple one Defender ’Mech per Scale without killing its MechWarrior."),
      objective("silence-squad", "Silence the Squad", D, 250, "Eliminate the DEST squad."),
      objective("hammer", "Hammer", D, 150, "Destroy or cripple at least half of the Attacker’s starting force by BV or PV, excluding assets.")
    ],
    omitRules: ["Scanning", "Track End", "Salvage"],
    special: [
      "Track End: after the end of any turn when at least one side has no units in play and none still to arrive, or after the end of Turn 12 (Turn 9 in Alpha Strike).",
      NO_SALVAGE,
      "Clan honor: the Nova Cats do not offer zellbrigen to mercenaries. They take +2 to all physical attack rolls."
    ],
    provisional: [
      "The scenario’s Chase layout is rebuilt on the Draconis Reach Retreat track, with your command as the Attacker. The map size and turn limit are project values.",
      "The scenario asks you to defeat every Nova Cat and capture three MechWarriors. Against a force one Scale larger, these are lowered to half the force and one MechWarrior per Scale."
    ]
  })]);

  // CLICK, CLICK, BOOM --------------------------------------------------------------
  const click = {
    id: "click-click-boom", name: "Click, Click, Boom", region: "Donegal · April 3070", realm: "Lyran Alliance", terrain: "Mountains or Desert (badlands)", maps: [MAPS.mountains, MAPS.desert], pages: "pp. 98–99",
    mapRule: "choose Mountains or Desert, then roll on that table for each mapsheet needed.",
    alphaStrike: "use Mountains or Desert as the primary terrain and place it under Draconis Reach pp. 154–155.",
    opposition: "Word of Blake hunters", faction: "Word of Blake", employer: "Lyran Intelligence Corps", terms: "houseExpedition", next: ["binge-purge-flush", "celestial-calamity", "grim-death"],
    note: "Bring a damaged vehicle full of important passengers home while a Word of Blake hunter force closes in.",
    force: force(100, "Veteran Standard", ["blake-a"], {
      extra: ["One in every six units is Elite, and always at least one: improve its Gunnery by 1 (AS: Skill by 1). Tell your opponent, or note, which units are Elite."],
      note: "Draconis Reach has no Word of Blake list. The Mercenary list stands in for it, and the period tables then supply Word of Blake ’Mechs and vehicles.", vehicles: "blake-vehicles"
    }),
    options: [
      option(1, "Brutality", "One in every four Word of Blake units is Elite in place of one in six. With Taking One for the Team, add one Elite ’Mech per Scale."),
      option(2, "On the Lam", "Place the VIP vehicle within 3 hexes (AS: 6 inches) of the Attacker’s home edge, not in the center.")
    ]
  };
  const clickHotSpot = hotSpot(click, [track(click, "meeting-engagement", D, {
    summary: "The Defender escorts a damaged vehicle to safety while the Attacker hunts it.",
    setupDetails: ["VIP vehicle: place a Goblin (or an agreed infantry carrier) in the center of the battlefield. It has 2 less MP than normal (AS: 4 inches less), and Regular skill. The Defender controls it, and it does not count toward the Defender’s force limits."],
    objectives: [
      keep("meeting-engagement", "orders-both", "both"),
      objective("save-suits", "Save the Suits", D, 200, "The VIP vehicle survives the track or leaves by the Defender’s home edge."),
      objective("break-spine", "Break the Spine", D, 50, "Destroy or cripple every Elite unit in the Attacker’s starting force."),
      objective("burn-body", "Burn the Body", D, 50, "Destroy or cripple the Attacker’s entire force, including assets."),
      objective("eliminate-target", "Eliminate the Target", A, 200, "Destroy the VIP vehicle."),
      keep("meeting-engagement", "make-acquaintance", A, { vp: 100 })
    ],
    special: [
      "Word of Blake units never surrender or retreat, and Forced Withdrawal does not apply to them.",
      "For every two hits a Word of Blake pilot has taken, that pilot’s weapon attacks get −1 to the to-hit number.",
      "For every two Elite Word of Blake units destroyed, the Attacker takes −1 to Initiative rolls."
    ],
    provisional: ["In Alpha Strike there are no pilot hits, so ignore the to-hit bonus."]
  })]);

  // PANIC AND PAIN --------------------------------------------------------------------
  const panic = {
    id: "panic-and-pain", name: "Panic and Pain", region: "An Ting · April 3070", realm: "Draconis Combine", terrain: "Any terrain", mapRule: ANY_TERRAIN, pages: "pp. 99–101",
    alphaStrike: "use the chosen terrain (Draconis Reach pp. 154–155) on a battlefield at least 48 inches long. Vehicles move 12 inches, a stop attempt needs a unit within 2 inches, and the track ends after Turn 9.",
    opposition: "An Ting militia and refugees", faction: "Draconis Combine", employer: "An Ting government", terms: "planetaryGarrison", next: ["grim-death"],
    note: "A roadblock, not a battle: stop fleeing civilian vehicles without destroying them.",
    force: force(50, "Militia Raiders", ["draconis-f"], { note: "This force is the armed militia only. The civilian vehicles are set out in the Brief." }),
    options: [
      option(1, "Human Flood", "Two more civilian vehicles per Scale enter during Turn 6."),
      option(2, "The Dragon Is Watching", "All of your attacks take +2 to the to-hit number."),
      option(3, "Kittens with Claws", "Civilian vehicles may fire one light weapon (5 damage, range 9; AS: 1 damage at medium range), with Gunnery 5, but only at a unit that has attacked them.")
    ]
  };
  const panicHotSpot = hotSpot(panic, [track(panic, "pursuit", A, {
    summary: "The Attacker holds a line across the road and stops as many civilian vehicles as possible.",
    setup: [
      "The Attacker selects a short edge as their home edge; the Defender gets the opposite short edge.",
      "Attacker: deploy within 8 hexes (AS: 16 inches) of the home edge before Turn 1. The Attacker may not select Minefield or Immobile BSP assets.",
      "Civilian vehicles: two per Scale enter from the Defender’s home edge during each of Turns 1, 3, and 5, for six per Scale. They try to leave by the Attacker’s home edge.",
      "Militia: the armed Defender force enters from the Defender’s home edge during Turn 5."
    ],
    setupDetails: [],
    scaleNotes: [],
    footprint: [{ text: "Use two mapsheets with their short edges touching. The home edges are the two far ends.", scales: [1, 2] }, { text: "Use four mapsheets, two wide and two long. The home edges are the two short ends.", scales: [3] }],
    objectives: [
      objective("orders-attacker", "Orders", A, 50, "Stop at least one civilian vehicle by the end of Turn 4."),
      objective("orders-defender", "Orders", D, 50, "At least one civilian vehicle crosses the center line by the end of Turn 4."),
      objective("contain-outbreak", "Contain the Outbreak", A, 200, "Stop at least two thirds of all civilian vehicles, rounding up."),
      objective("seal-road", "Seal the Road", A, 100, "Stop every civilian vehicle."),
      objective("stand-down", "Stand Down", A, 100, "Cripple every militia unit, including assets, without destroying any."),
      objective("breakout", "Breakout", D, 250, "At least half of all civilian vehicles escape."),
      objective("hold-line", "Hold the Line", D, 150, "At least half of the militia by number, including assets, is neither crippled nor destroyed when the track ends.")
    ],
    omitRules: ["Track End", "Salvage"],
    special: [
      "Civilian vehicles: 6 MP on open ground, no weapons, controlled by the Defender. They move in the Defender’s movement phase but do not count for Initiative or force limits. A vehicle is destroyed after 10 damage (AS: 2 damage).",
      "Stopping a vehicle: a unit within 1 hex of a civilian vehicle at the end of its movement may demand surrender, once per unit per turn. In the End Phase roll 1D6 for that vehicle: on 5 or more it stops and is removed as stopped. Add 1 if a non-lethal attack (3 damage or less) hit it that turn, and 1 for each earlier attempt on it.",
      "A civilian vehicle that leaves by the Attacker’s home edge has escaped. A destroyed one also counts as escaped.",
      "Track End: when no civilian vehicle is in play or still to arrive, or after the end of Turn 12.",
      NO_SALVAGE
    ],
    provisional: [
      "The scenario’s Chase layout is rebuilt on the Draconis Reach Pursuit track. Map size, turn limit, vehicle damage, and which edge the vehicles head for are project values.",
      "The scenario uses twenty civilian vehicles for any force size. Six per Scale are used here.",
      "The scenario takes away points for each vehicle destroyed. Counting it as escaped replaces that penalty."
    ]
  })]);

  // BINGE, PURGE, FLUSH ------------------------------------------------------------------
  const binge = {
    id: "binge-purge-flush", name: "Binge, Purge, Flush", region: "Kalidasa · July 3070", realm: "Blake Protectorate", terrain: "Wooded or Hills", maps: [MAPS.wooded, MAPS.hills], pages: "pp. 118–119",
    mapRule: "choose Wooded or Hills, then roll on that table for each mapsheet needed.",
    opposition: "Word of Blake Militia, Third Division", faction: "Word of Blake", employer: "Mr. Askai", terms: "corporateRaid", next: ["celestial-calamity", "grim-death"],
    note: "Find and take three hidden targets in a Word of Blake garrison that fights harder as it loses.",
    force: force(125, "Regular Garrison", ["blake-b"], { note: "Draconis Reach has no Word of Blake list. The Mercenary list stands in for it, and the period tables then supply Word of Blake ’Mechs and vehicles.", vehicles: "blake-vehicles" }),
    contractProvisional: ["The scenario option that shows you the commander’s position is left out."],
    options: [
      option(1, "Shorthanded", "Reduce your BV/PV and BSP limits for this track by 25 percent."),
      option(2, "Elite", "The commander and both gunslingers are Elite: improve their Gunnery by 1 more (AS: Skill by 1 more).")
    ]
  };
  const bingeHotSpot = hotSpot(binge, [track(binge, "assault", A, {
    setup: [
      "The Defender selects a home edge first.",
      "Defender: deploy within 4 full hexes (AS: 8 inches) of the home edge before the first turn’s Initiative. Then secretly name one unit as the commander and two as gunslingers. They are Veteran: improve their Gunnery by 1 (AS: Skill by 1). If the force has only two ’Mechs, assets may fill these roles.",
      "Attacker: enter from any two map edges, split as you wish, during Turn 1. Units may leave only by one of those edges. The Attacker may not select Minefield or Immobile BSP assets."
    ],
    objectives: [
      keep("assault", "orders-attacker", A), keep("assault", "orders-defender", D),
      objective("sky-high", "Sky High", A, 100, "Destroy or cripple the commander and both gunslingers."),
      objective("retribution", "Retribution", A, 100, "Destroy or cripple the Defender’s entire force, including assets."),
      objective("pow", "POW", A, 100, "Destroy or cripple the commander’s unit without killing its pilot."),
      keep("assault", "conquer", D), keep("assault", "hold-field", D)
    ],
    special: [
      "The Defender reveals the commander or a gunslinger when that unit is destroyed or crippled.",
      "Fanatical devotion: a Defender unit that would have to withdraw becomes Elite instead and fights on until destroyed. Improve its Gunnery by 1 more (AS: Skill by 1 more).",
      "Commander loyalty: once the commander is destroyed or crippled, all other Regular Defender units become Veteran (improve Gunnery by 1; AS: Skill by 1), and the Defender adds 1 to Initiative rolls. No Defender unit withdraws after that."
    ],
    provisional: ["The scenario asks for the three targets to be destroyed. Crippling them counts here too, because the POW objective wants the commander alive.", "In Alpha Strike, treat the commander’s pilot as alive if that unit was crippled and not destroyed."]
  })]);

  // CELESTIAL CALAMITY ----------------------------------------------------------------------
  const celestial = {
    id: "celestial-calamity", name: "Celestial Calamity", region: "Sian · September 3070", realm: "Capellan Confederation", terrain: "Any terrain", mapRule: ANY_TERRAIN, pages: "pp. 120–121",
    alphaStrike: "use the chosen terrain and place it under Draconis Reach pp. 154–155.",
    opposition: "Third Canopian Fusiliers", faction: "Magistracy of Canopus", employer: "Mr. Askai", terms: "corporateRaid", next: ["grim-death"],
    note: "Survive on Sian for fifteen turns against a much larger Elite force. This is the hardest scenario in the set.",
    force: force(200, "Veteran Garrison", ["canopus-a", "capellan-a"], {
      elite: true,
      extra: ["Roll one in every four ’Mechs, rounding down, on the Capellan table as a Death Commando. Roll the rest on the Magistracy of Canopus table."],
      note: "Draconis Reach has no Canopian list. The Capellan list stands in for it, and the period tables then supply the ’Mechs. The book has no Canopian vehicle table, so vehicles use the Capellan one.",
      vehicles: "capellan-vehicles"
    }),
    provisional: [ALLIES("the Dragon’s Breath battalion")],
    contractProvisional: ["The scenario’s gift of equipment for a total victory is left out."],
    options: [
      option(1, "Hurricane", "Use Rain, Wind, and Low Visibility together (Core Rulebook p. 121).")
    ]
  };
  const celestialHotSpot = hotSpot(celestial, [track(celestial, "assault", A, {
    summary: "The Attacker ties down a larger Elite force and tries to stay alive for fifteen turns.",
    setup: [
      baseTrack("assault").setup[0], baseTrack("assault").setup[1] + " One in every four Defender units, rounding down, may start hidden instead, anywhere outside 8 hexes (AS: 16 inches) of the Attacker’s home edge (Core Rulebook p. 230).",
      "Attacker: enter from any map edge, or any combination of edges, during Turn 1, or arrive by combat drop (Core Rulebook p. 227). The Attacker may not select Minefield or Immobile BSP assets."
    ],
    objectives: [
      keep("assault", "orders-attacker", A), keep("assault", "orders-defender", D),
      objective("retribution", "Retribution", A, 100, "Destroy or cripple at least 50 percent of the Defender’s starting force by BV or PV, including assets."),
      objective("survival", "Survival of the Fittest", A, 200, "More than 50 percent of the Attacker’s starting force by BV or PV, excluding assets, is in play and not destroyed at the end of Turn 15 (AS: Turn 12)."),
      keep("assault", "conquer", D), keep("assault", "hold-field", D)
    ],
    omitRules: ["Track End"],
    special: [
      LONGER + "15 (Turn 12 in Alpha Strike).",
      "The Defender never retreats or surrenders, and Forced Withdrawal does not apply to it.",
      "On any turn the Defender wins Initiative, it may move half of its units, rounding down, after all Attacker units have moved."
    ],
    provisional: ["The scenario uses its Blizzard rules for the Hurricane option. Rain is used here in place of snow.", "If the Defender has no units left before the last turn, count Survival of the Fittest at that point."]
  })]);

  // GRIM DEATH ----------------------------------------------------------------------------------
  const grimForce = { extra: ["The Grim Determination has no assault ’Mechs: roll on the Heavy column instead. Reroll once any heavy ’Mech with a Walking MP of 4 or less, and keep the second result."] };
  const grim = {
    id: "grim-death", name: "Grim Death", region: "Sheratan · November 3070", realm: "Chaos March", terrain: "Any terrain", mapRule: ANY_TERRAIN, pages: "pp. 122–123", months: 6, trackMonths: [2, 4, 6],
    alphaStrike: "use the chosen terrain and place it under Draconis Reach pp. 154–155.",
    opposition: "Grim Determination", faction: "Mercenary", employer: "Federated Suns business interests",
    commandRefs: ["Grim Determination: roster, Field Manual: Updates p. 183"],
    terms: "corporateInvasion", next: [],
    note: "The end of the series: a six-month contract to break a rival mercenary regiment over three tracks.",
    force: force(100, "Regular Standard", ["mercenary-c"], grimForce),
    progression: ["Play one track in each of Months 2, 4, and 6: Meeting Engagement, Pushback, then Assault."],
    victory: ["Successfully complete at least two of the three tracks to break the Grim Determination and win the contract."],
    contractProvisional: ["The scenario has one goal, to end the regiment as a fighting force, and leaves the battles to the gamemaster. The three tracks and the two-of-three rule are project values. The months follow the Track Intensity table (Draconis Reach p. 147)."],
    options: [
      option(1, "Groundswell of Support", "Green local militia joins the opposition. With Taking One for the Team, add a second copy of each of the two assets with the highest BSP cost.")
    ]
  };
  const grimRules = { special: ["The Grim Determination takes −1 to Initiative rolls while it has more than twelve units in play."] };
  const grimHotSpot = hotSpot(grim, [
    track(grim, "meeting-engagement", A, grimRules),
    track(grim, "pushback", A, grimRules),
    track(grim, "assault", A, { ...grimRules, force: force(100, "Regular Garrison", ["mercenary-c"], grimForce) })
  ]);

  return [leadingEdgeHotSpot, moneyHotSpot, graveyardHotSpot, bonnieHotSpot, brewHotSpot, bruteHotSpot, livingHotSpot, anthillHotSpot, clickHotSpot, panicHotSpot, bingeHotSpot, celestialHotSpot, grimHotSpot];
}
