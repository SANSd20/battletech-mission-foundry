// Hot Spots: Hinterlands contracts, Second Printing with official errata v2.41,
// plus the Hot Spots Hinterlands Update (2026), which adapts them to Draconis Reach,
// and the follow-up Hot Spot: Windsor from Shrapnel #22.
// Tracks, scoring, and campaign rules come from Draconis Reach, which supersedes
// the Hinterlands track pages. Contract-specific rules keep precedence over the
// general track. See docs/rules/hinterlands-interpretations.md.

const A = "attacker";
const D = "defender";
const BOTH = "both";
const MERCENARY = "Mercenary";
const HORSES = "Clan Hell’s Horses";

const MP_GRASS = "MapPack: Grasslands";
const MP_DESERT = "MapPack: Deserts";
const MP_CITY = "MapPack: City";
const MP_ALIEN = "MapPack: Alien Worlds";
const MP_SAVANNAH = "MapPack: Savannah";
const AGOAC = "A Game of Armored Combat";
const CI = "Clan Invasion";
const BEGINNER = "BattleTech: Beginner Box";

export const mapTable = (title, rows, roll = "1D6") => ({
  title: title + " · Mapsheets (" + roll + ")",
  headers: ["Roll", "Mapsheet", "Source"],
  rows: rows.map((row, index) => row.length === 3 ? row : [String(index + 1), ...row])
});

export const TERRAIN = {
  desert: mapTable("Desert", [["Badlands #1", MP_DESERT], ["Badlands #2", MP_DESERT], ["Desert #2", AGOAC], ["Sand Drifts #1", MP_DESERT], ["Barren Lands #1", CI], ["Barren Lands #2", CI]]),
  wooded: mapTable("Wooded", [["Woodland", MP_GRASS], ["Scattered Woods", "Mercenaries"], ["Grassland #3", AGOAC], ["Rolling Hills #2", CI], ["Desert #3", AGOAC], ["Rolling Hills #1", MP_GRASS]]),
  urban: mapTable("Urban", [["Corporate Campus", MP_CITY], ["Family Quarters", MP_CITY], ["HPG Heliport", MP_CITY], ["Business District", MP_CITY], ["Shopping District", MP_CITY], ["HPG Offices", MP_CITY]]),
  mountains: mapTable("Mountains", [["Foothills #1", MP_GRASS], ["Foothills #2", MP_GRASS], ["Washout #1", MP_DESERT], ["Washout #2", MP_DESERT], ["Mines #1", MP_DESERT], ["Mines #2", MP_DESERT]]),
  savannah: mapTable("Savannah", [["River Delta / Drainage Basin #1", MP_SAVANNAH], ["River Delta / Drainage Basin #2", MP_SAVANNAH], ["Large Lakes #1", MP_SAVANNAH], ["Large Lakes #2", MP_SAVANNAH], ["BattleTech", MP_SAVANNAH], ["City Ruins", MP_SAVANNAH]])
};

const complication = (roll, name, text, extra = {}) => ({ roll, name, text, ...extra });
const shared = effectId => ({ effectScope: "shared-battlefield", effectId });
const noComplication = roll => complication(roll, "No Complication", "No complication applies.");
const rollTwice = roll => complication(roll, "Roll Twice", "Roll twice and apply both effects. Keep No Complication results, but reroll any other duplicate effect.");
const ROLL_TWICE_PROVISIONAL = "For Roll Twice, add the same Command Rights modifier to both secondary rolls, reroll a secondary Roll Twice, and do not go beyond two effects.";

const complications = (page, rights, rows, extra = {}) => ({
  ref: "Hinterlands " + page + " · general procedure Draconis Reach p. 30",
  note: rights + " Select each result already rolled at the table; the browser does not roll dice.",
  rows,
  ...(rows.some(row => row.name === "Roll Twice") ? { provisional: [ROLL_TWICE_PROVISIONAL] } : {}),
  ...extra
});

const pursuitKeep = reason => "Pursuit roles: in Hinterlands p. 26 the Attacker flees, but in Draconis Reach p. 172 the Attacker chases. The printed Attacker is kept here because " + reason;
const PURSUIT_STORY = "that fits the contract’s story, although the text does not say outright who gives chase.";
const pursuitSwap = (fleeing, chasing) => "Pursuit roles: in Hinterlands p. 26 the Attacker flees, but in Draconis Reach p. 172 the Attacker chases. The printed roles are swapped here so that " + fleeing + " still flees (Defender) and " + chasing + " still gives chase (Attacker). The contract prints only the roles, so who flees is taken from the older track.";

const HIRE_NOTE = "Offered the first time a mercenary force cannot field two-thirds of the maximum BV/PV for its next track. Decide before each track whether to pay. General limits, repairs, and permanent hiring follow Draconis Reach pp. 29 and 32; Edge and handicap follow p. 35. The browser does not track payment.";
// Named Pilot Cards, Hinterlands Update pp. 9–12: Edge tokens, handicap, page, then any changes.
// A card with no Edge marked keeps the starting rating of 1.
const PILOT_CARDS = {
  "chege-muthoni": ["4", "24", 9], "alyina-eric": ["3", "21", 9],
  "sand-wyrm": ["3", "13", 10], xenophon: ["4", "28", 10, { abilities: "Patient." }], "laser-bait": ["2", "18", 10], angelica: ["2", "34", 10],
  abrax: ["1", "4", 11], roberto: ["1", "4", 11, { piloting: "4" }], "emilijia-saric-mech": ["3", "21", 11], "gregor-ivichikhan": ["2", "18", 11],
  dhakiya: ["2", "18", 12, { piloting: "4" }], "master-blaster": ["1", "0", 12], eir: ["1", "0", 12]
};
const pilotCard = id => {
  const card = PILOT_CARDS[id];
  if (!card) return { edge: "Not listed", abilities: "None listed in the contract. The Hinterlands Update has no pilot card for this entry." };
  const [edge, handicap, , changes = {}] = card;
  return { edge, handicap, abilities: "None listed.", ...changes };
};
const hire = (id, name, identity, unit, bv, pv, skills, restriction, page) => ({
  id, name, identity, unit, bv, pv,
  gunnery: skills[0], piloting: skills[1], alphaStrikeSkill: skills[2],
  ...pilotCard(id),
  restriction, source: "Hinterlands " + page + (PILOT_CARDS[id] ? " · Hinterlands Update p. " + PILOT_CARDS[id][2] : "")
});

const contract = (name, number, employer, action, length, terms) => name + " · Contract " + number + " · " + employer + " · " + action + " · " + length + " · " + terms + ".";

const HORSE_FORCE_NOTE = "Opposing forces: Hell’s Horses may be a generated force or, with the House/Clan Regular Military option (Draconis Reach p. 19; ’Mech and vehicle options in Hinterlands Update pp. 1–3), a player force.";

// Hinterlands Update pp. 5–7. For Total Warfare or Alpha Strike units in place of Battlefield Support Assets.
const STANDARD_LASER = ["IS Standard Battle Armor [Laser] (Sqd4)", "13 (15)", "231", "14"];
const STANDARD_MAGNETIC = ["IS Standard Battle Armor [Magnetic] (Sqd4)", "—", "209", "13"];
const ELEMENTAL_LASER = ["Elemental Battle Armor [Laser] (Sqd5)", "17 (20)", "447", "19"];
const MERCENARY_VEHICLES = [
  ["Manticore Heavy Tank (XL)", "26 (30)", "1,191", "31"], ["Pegasus Scout Hover (Upgrade)", "26 (30)", "706", "30"],
  ["Pike Support Vehicle (LB-X)", "25 (29)", "862", "23"], ["Vedette Medium Tank (Armor)", "22 (26)", "944", "26"],
  ["Maxim Hover Transport (Escort)", "25 (29)", "835", "37"], ["SRM Carrier C", "34 (39)", "1,098", "30"],
  ["LRM Carrier C", "34 (39)", "1,266", "27"], ["J. Edgar Light Hover Tank (X-Pulse)", "17 (20)", "621", "32"],
  ["Warrior Attack Helicopter H-7F", "14 (16)", "303", "15"], ["Hetzer Wheeled Assault Gun (Cell)", "26 (30)", "900", "22"],
  ["Drillson Heavy Hover Tank (MML)", "19 (22)", "910", "37"], ["Galleon Light Tank GAL-106", "29 (34)", "601", "24"],
  ["Galleon Light Tank GAL-106M", "20 (23)", "762", "33"]
];
const LYRAN_VEHICLES = [
  ["Condor Heavy Hover Tank (Upgrade)", "27 (32)", "965", "32"], ["Sturmfeur Heavy Tank (Assault)", "46 (53)", "2,199", "54"],
  ["Sturmfeur Heavy Tank (Cell)", "46 (53)", "1,822", "47"], ["LRM Carrier (3055 Upgrade)", "32 (37)", "1,266", "27"],
  ["Manticore Heavy Tank (XL)", "25 (29)", "1,191", "31"], ["Patton Heavy Tank (XL)", "33 (39)", "1,278", "35"],
  ["Savannah Master Hovercraft", "15 (17)", "215", "15"], ["SRM Carrier (C3)", "43 (49)", "903", "32"],
  ["Warrior Attack Helicopter H-7F", "21 (24)", "303", "15"], ["Warrior Attack Helicopter H-8", "17 (20)", "419", "20"]
];
const TAMAR_VEHICLES = [
  ["Condor Hover Tank (Ultra)", "35 (40)", "1,252", "35"], ["SRM Carrier C", "34 (39)", "1,098", "30"],
  ["LRM Carrier C", "34 (39)", "1,266", "27"], ["Vedette Medium Tank V9 (use the Vedette (Ultra) asset)", "21 (24)", "1,146", "21"]
];
const updateTable = (name, page, rows) => ({ title: name + " (optional; Veteran BSP in parentheses) · Hinterlands Update p. " + page, headers: ["Unit", "BSP", "BV", "PV"], rows });
const UPDATE_TABLES = {
  apostica: updateTable("Apostica vehicles and battle armor", 7, [...MERCENARY_VEHICLES, STANDARD_LASER]),
  tamar: updateTable("Tamar Pact vehicles and battle armor", 7, [...TAMAR_VEHICLES, STANDARD_LASER]),
  chahar: updateTable("Chahar battle armor", 7, [STANDARD_LASER]),
  seaFox: updateTable("Clan Sea Fox vehicles and battle armor", 6, [...MERCENARY_VEHICLES, ELEMENTAL_LASER, STANDARD_LASER, STANDARD_MAGNETIC]),
  lyran: updateTable("Lyran vehicles and battle armor", 5, [...LYRAN_VEHICLES, STANDARD_LASER, STANDARD_MAGNETIC]),
  mercenary: updateTable("Mercenary vehicles and battle armor", 6, [...MERCENARY_VEHICLES, STANDARD_LASER, STANDARD_MAGNETIC])
};
const UPDATE_USE = "Vehicles and battle armor are optional, for groups using Total Warfare or Alpha Strike rules for them. ";
const UPDATE_OWN_TABLE = UPDATE_USE + "The Hinterlands Update prints no monthly limit for this contract’s table.";
const UPDATE_MONTHLY = UPDATE_USE + "The listed units need no availability roll, but buy no more than one vehicle and one battle armor a month (Hinterlands Update p. 6).";
const UPDATE_WITH_MECH = UPDATE_USE + "They can be bought only while at least one ’Mech is also for sale, and no more than one vehicle and one battle armor a month (Hinterlands Update pp. 6–7).";
const UPDATE_EITHER = UPDATE_USE + "Buy one listed vehicle or one battle armor a month (Hinterlands Update p. 7).";

export const FLASHPOINT_TRACK = {
  id: "chahar-flashpoint",
  name: "Flashpoint",
  page: 91,
  pageRef: "pp. 91–92",
  summary: "A third party has abandoned a transport full of primed nuclear warheads. Both sides race to secure it.",
  setup: [
    "The Defender selects a short edge as their home edge; the Attacker gets the opposite short edge.",
    "The Defender places the target vehicle as close to the middle of the battlefield as possible, with a legal path to both home edges.",
    "Both sides enter from their own home edge during the Movement Phase of Turn 1. Units may exit only by their home edge; exiting by any other edge counts as destruction."
  ],
  objectives: [
    { id: "capture", name: "Capture", side: BOTH, vp: 600, text: "The target vehicle exits by your home edge." },
    { id: "theft", name: "Theft (optional)", side: BOTH, vp: 0, text: "You move the target vehicle off a long edge of your choice. This immediately breaches your contract; see Theft below." }
  ],
  special: [
    "Escort vehicle: 6 MP (AS: 12 inches MV); it may not enter woods or water. If it starts its turn next to units from only one side, that player may move it as one of their own units. If both sides are adjacent, it does not move. It does not count for Initiative and shares an Initiative slot when it moves.",
    "Theft: the thief breaches contract and gains three Nuclear Battlefield Supports usable at any time. Each works like Long Tom support with base damage 100, reduced by 5 per hex out to 20 hexes (AS: 10 damage, reduced by 1 every 2 inches). Using one lowers the command’s Reputation by 6."
  ],
  provisionalRules: ["The source prints no turn limit or salvage rule for Flashpoint. Agree on both before play; ending when the vehicle leaves the map or one side has no units in play fits the other tracks."]
};

export function createHinterlandsHotSpots({ TRACKS, factionSide }) {
  const baseTrack = id => id === FLASHPOINT_TRACK.id ? FLASHPOINT_TRACK : TRACKS.find(track => track.id === id);
  const mercenary = (id, name) => factionSide(id, name, MERCENARY);
  const horses = () => factionSide("hells-horses", "Hell’s Horses", HORSES);

  // Builds one step from the Draconis Reach track plus the contract's own rules.
  const contractBuilder = common => {
    const variant = (trackId, extra = {}) => {
      const base = baseTrack(trackId);
      const terrain = extra.terrain || common.terrain;
      const maps = extra.maps || common.maps;
      const mapRule = extra.mapRule || common.mapRule || "roll on the table below for each mapsheet needed.";
      const own = base === FLASHPOINT_TRACK;
      const standardFootprint = !extra.fixedMaps && !["pursuit", "retreat"].includes(trackId);
      return {
        pageRef: (own ? "Hinterlands " : "Draconis Reach ") + (base.pageRef || "p. " + base.page),
        ...(extra.objectives ? { objectives: extra.objectives } : {}),
        setupDetails: [...(base.setupDetails || []), ...(extra.setupDetails || [])],
        special: [...(extra.special || []), ...(common.special || []), ...base.special],
        battlefieldRules: [
          { text: "BattleTech mapsheets: " + mapRule },
          ...(standardFootprint ? [{ text: "Use one mapsheet at Scale 1.", scales: [1] }, { text: "Use two mapsheets, or one neoprene BattleMat, at Scales 2–3.", scales: [2, 3] }] : []),
          { text: "Alpha Strike: " + (extra.alphaStrike || "use " + terrain + " as the primary terrain and place it under Draconis Reach pp. 154–155.") }
        ],
        referenceTables: [...(maps ? [maps].flat() : []), ...(extra.tables || common.tables || [])],
        commandComplications: extra.noComplications ? undefined : common.complications,
        temporaryHires: common.hires,
        temporaryHireNote: common.hireNote || HIRE_NOTE,
        tacticalSupport: common.support,
        provisionalRules: [...(extra.provisional || []), ...(common.provisional || []), ...(base.provisionalRules || [])],
        sourceRefs: [(common.sourceName || "Hinterlands") + " " + common.pages, ...(own ? [] : [base.name + ": Draconis Reach " + (base.pageRef || "p. " + base.page)]), "Shared rules: Draconis Reach pp. 29–30, 167–168", ...(common.sourceName ? [] : ["Hinterlands errata v2.41", "Hinterlands Update (2026)"])]
      };
    };
    const outcome = (trackId, attacker, defender, extra = {}) => ({ trackId, attacker, defender, ...(extra.step || {}), variant: variant(trackId, extra) });
    const step = (sequence, label, trackId, attacker, defender, extra = {}) => ({ sequence, label, ...outcome(trackId, attacker, defender, extra) });
    // For branches the source leaves open when neither side succeeded.
    const openRoles = (trackId, extra) => outcome(trackId, null, null, { ...extra, step: { roleChoice: true, roleChoiceRequired: true, roleChoicePlainLabels: true } });
    return { variant, outcome, step, openRoles };
  };

  const hotSpot = (id, name, terrain, pages, note, sides, contractReference, tracks, extra = {}) => ({
    id, name, book: "hinterlands", region: "Hinterlands", terrain, source: "Hinterlands " + pages, note, sides, contractReference, tracks, ...extra
  });

  const objectives = id => baseTrack(id).objectives;

  // ALYINA ---------------------------------------------------------------
  const alyina = contractBuilder({
    pages: "pp. 74–77", terrain: "Wooded (jungle)", maps: TERRAIN.wooded,
    hires: [
      hire("chege-muthoni", "Chege Muthoni", "Lone Wolves only", "Trebuchet TBT-9N", "1,550", "35", ["3", "4", "3"], "50 SP per track, plus 50 SP if the ’Mech takes internal damage in more than one location (AS: more than 1 structure damage).", "p. 77"),
      hire("alyina-eric", "Eric", "Night Owls only", "Baboon (Howler) 5", "1,363", "20", ["3", "4", "3"], "75 SP per track.", "p. 77")
    ]
  });
  const alyinaUrban = { terrain: "Urban", maps: TERRAIN.urban, noComplications: true };
  const alyinaHotSpot = hotSpot("alyina", "Alyina", "Wooded (jungle)", "pp. 74–77",
    "Two tracks in Month 3. The first comes from the Alyina Raid Table; the second depends on whether the Night Owls succeeded. There are no command complications.",
    [mercenary("lone-wolves", "Lone Wolves"), mercenary("night-owls", "Night Owls")],
    {
      summary: [
        contract("Lone Wolf Retainer", "454987A", "Lone Wolves", "Retainer", "3 months", "Base Pay 100% (7) · Support 0% (1) · Transportation 0% (5) · Salvage 100% (13) · Liaison Command (8), nonnegotiable"),
        contract("Daring Heist", "454987B", "Night Owls", "Diversionary Raid", "3 months", "Base Pay 100% (7) · Support 0% (1) · Transportation 100% (9) · Salvage 100% (13) · House Command (7), nonnegotiable"),
        "The Lone Wolves’ terms were already agreed and cannot be negotiated."
      ],
      progression: ["Months 1 and 2 are training and travel. Both tracks are in Month 3.", "Between the two tracks only rearming and armor repairs are allowed."],
      tables: [{ title: "Alyina Factory options", headers: ["’Mech", "BV", "PV"], rows: [["Ion Sparrow Prime", "885", "30"], ["Ion Sparrow A", "501", "24"], ["Ion Sparrow B", "626", "24"], ["Ion Sparrow C", "889", "35"], ["Ion Sparrow D", "1,121", "30"], ["Hierofalcon Prime", "1,878", "46"], ["Hierofalcon A", "1,963", "43"], ["Hierofalcon B", "1,737", "47"], ["Hierofalcon C", "1,983", "40"], ["Hierofalcon D", "2,183", "50"], ["Jade Phoenix Prime", "3,277", "53"], ["Jade Phoenix A", "2,739", "58"], ["Jade Phoenix B", "2,998", "54"], ["Jade Phoenix C", "2,854", "57"], ["Jade Phoenix D", "2,986", "52"], ["Jade Phoenix E", "2,734", "49"], ["Night Gyr Prime", "2,830", "47"], ["Night Gyr A", "2,680", "45"], ["Night Gyr B", "2,140", "38"], ["Night Gyr G", "3,069", "42"], ["Night Gyr T", "2,767", "43"]] }, UPDATE_TABLES.seaFox],
      victory: ["Each player wins the contract by successfully completing at least one track. Both can win."],
      purchaseOptions: ["A player who played both tracks and succeeded in at least one takes one Alyina Factory ’Mech for free.", "Each month roll 2D6 for a Sea Fox merchant: 9+ one ’Mech, 12 two. Roll on the Sea Fox Random Allocation Table (Hinterlands p. 70).", UPDATE_MONTHLY]
    },
    [
      {
        sequence: 1, label: "Track 1 · Alyina Raid Table", resultLabel: "Alyina Raid Table result (1D6)",
        results: [
          { id: "factory", label: "1–2 · Factory Zone · Objective Raid", ...alyina.outcome("objective-raid", "night-owls", "lone-wolves", { ...alyinaUrban, special: ["The raid is a diversion against a neighboring parts supplier."] }) },
          { id: "crossing", label: "3–4 · Wooded (jungle) · Defend", ...alyina.outcome("defend", "lone-wolves", "night-owls", {
            noComplications: true,
            special: ["The Night Owls hold a road crossing against reinforcements and must defend for 8 turns."],
            provisional: ["This contract says the Night Owls defend for 8 turns, while the Draconis Reach track ends after Turn 6 at Scale 1. The contract is the more specific rule, so play to Turn 8 at every Scale and score Overpower then."]
          }) },
          { id: "strike", label: "5–6 · Wooded (jungle) · Strike", ...alyina.outcome("strike", "night-owls", "lone-wolves", { noComplications: true, special: ["The Night Owls strike to draw attention, then withdraw."] }) }
        ]
      },
      {
        sequence: 2, label: "Track 2 · Breakthrough or Objective Raid", requires: [1],
        previousOutcomeLabel: "Track 1 result for the Night Owls",
        previousOutcomeHint: "Success leads to Breakthrough. Anything else leads to Objective Raid.",
        previousOutcomeOptions: [{ value: "success", label: "Night Owls successful" }, { value: "unsuccessful", label: "Night Owls not successful" }],
        outcomes: {
          success: alyina.outcome("breakthrough", "night-owls", "lone-wolves", { noComplications: true, special: ["The Night Owls’ transport has left without them. They must fight through to the main force."] }),
          unsuccessful: alyina.outcome("objective-raid", "night-owls", "lone-wolves", { ...alyinaUrban, special: ["The Night Owls are called back to the Factory Zone."] })
        }
      }
    ]);

  // APOSTICA -------------------------------------------------------------
  const APOSTICA_MAPS = mapTable("Apostica", [["Badlands #1", MP_DESERT], ["Sand Drift #1", MP_DESERT], ["Washout #1", MP_DESERT], ["Mines #2", MP_DESERT], ["Washout #2", MP_DESERT], ["Badlands #2", MP_DESERT]]);
  const apostica = contractBuilder({
    pages: "pp. 80–83", terrain: "Desert", maps: APOSTICA_MAPS,
    mapRule: "beginning with the Attacker, roll on the table below for each mapsheet needed. Ignore duplicates.",
    complications: complications("p. 82", "Ganshoren uses House Command (+2); Leganes uses Liaison Command (+1).", [
      noComplication("1–3"),
      complication("4", "Dusty Terrain", "Your forces are not ready for the sand. Reduce the Threshold of your Battlefield Support Assets by 1 and halve their MP, rounding up."),
      complication("5", "Civilians", "Your opponent gains four unarmed Foot Infantry assets. Enemy units may not move through a hex containing one. Destroying one costs that player 1 Reputation immediately."),
      complication("6", "Equipment Malfunctions", "Halve the Damage of all Battlefield Support Assets, rounding down.", shared("apostica-malfunctions")),
      complication("7", "Uncalibrated Sensors", "A sandstorm strikes. Your missile, pulse, and direct-fire energy attacks take a +1 target number modifier (AS: +1 to all weapon attacks)."),
      rollTwice("8+")
    ]),
    hires: [hire("sand-wyrm", "Sand Wyrm", "Either side", "Hatamoto-Chi HTM-27T", "1,607", "39", ["4", "3", "3"], "50 SP per track, plus 50 SP for each unit he destroys.", "p. 83")]
  });
  const aposticaWinners = {
    previousOutcomeOptions: [{ value: "ganshoren", label: "Ganshoren successful" }, { value: "leganes", label: "Leganes successful" }, { value: "neither", label: "Neither side successful" }]
  };
  const aposticaOpen = "The source assigns these roles by winner and loser and does not cover a track that neither side completed. Agree on the Attacker or roll off.";
  const aposticaDefend = {
    setupDetails: ["BattleTech mapsheets: AeroBase #1 (MapPack: Deserts) must be used. Roll for any others."],
    special: [
      "Defense track (with Battlefield Support Assets): each side also receives three unarmed Foot Infantry assets that follow the Civilians rules. Before a Movement Phase, a player may remove one of the opponent’s by offering it a place on their DropShip, at a cost of 1 Reputation.",
      "A player who removes all three this way forfeits the track and breaches contract, with no further Reputation loss, but is paid as if they had completed the track with all objectives."
    ]
  };
  const aposticaHotSpot = hotSpot("apostica", "Apostica", "Desert", "pp. 80–83",
    "Five tracks in order. Tracks 4 and 5 take their roles from earlier results.",
    [mercenary("ganshoren", "Ganshoren"), mercenary("leganes", "Leganes")],
    {
      summary: [
        contract("Ganshoren Apostica Raid", "103490A", "Duchess Antje Kopper", "Raid", "3 months", "Base Pay 110% (8) · Battle Support 40% (10) · Transportation 50% (7) · Salvage 20% (5) · House Command (7)"),
        contract("Leganes Apostica Raid", "103490B", "Duke Edward Urbanick", "Raid", "3 months", "Base Pay 80% (5) · Battle Support 30% (9) · Transportation 50% (7) · Salvage 30% (6) · Liaison Command (8)")
      ],
      progression: ["Play two tracks each month and one in the final month."],
      tables: [{ title: "Apostica Random Allocation (1D6)", headers: ["Roll", "’Mech", "BV", "PV"], rows: [["1", "Locust LCT-3V", "490", "19"], ["2", "Wolfhound WLF-2", "1,061", "28"], ["3", "Phoenix Hawk PXH-1", "1,041", "26"], ["4", "Hatchetman HCT-6S", "1,174", "26"], ["5", "Pack Hunter", "1,369", "27"], ["6", "Crusader CRD-3R", "1,317", "32"]] }, UPDATE_TABLES.apostica],
      victory: ["After all five tracks, the side with more successfully completed tracks wins."],
      purchaseOptions: ["At the end of each track roll 2D6: 9+ one ’Mech is for sale, 12 two. Each stays available until the contract ends.", UPDATE_OWN_TABLE]
    },
    [
      apostica.step(1, "Track 1 · Recon", "recon", "ganshoren", "leganes"),
      apostica.step(2, "Track 2 · Meeting Engagement", "meeting-engagement", "ganshoren", "leganes"),
      apostica.step(3, "Track 3 · Objective Raid", "objective-raid", "leganes", "ganshoren", { mapRule: "Oasis (MapPack: Deserts) must be used. Roll on the table below for any others, ignoring duplicates." }),
      {
        sequence: 4, label: "Track 4 · Pursuit", requires: [3], previousOutcomeLabel: "Track 3 result", ...aposticaWinners,
        previousOutcomeHint: "The loser of Track 3 flees and the winner gives chase.",
        outcomes: {
          ganshoren: apostica.outcome("pursuit", "ganshoren", "leganes", { provisional: [pursuitSwap("the loser of Track 3", "the winner")] }),
          leganes: apostica.outcome("pursuit", "leganes", "ganshoren", { provisional: [pursuitSwap("the loser of Track 3", "the winner")] }),
          neither: apostica.openRoles("pursuit", { provisional: [aposticaOpen] })
        }
      },
      {
        sequence: 5, label: "Track 5 · Defend", requires: [2], previousOutcomeLabel: "Track 2 result", ...aposticaWinners,
        previousOutcomeHint: "The loser of Track 2 attacks and the winner defends.",
        outcomes: {
          ganshoren: apostica.outcome("defend", "leganes", "ganshoren", aposticaDefend),
          leganes: apostica.outcome("defend", "ganshoren", "leganes", aposticaDefend),
          neither: apostica.openRoles("defend", { ...aposticaDefend, provisional: [aposticaOpen] })
        }
      }
    ]);

  // BENFLED --------------------------------------------------------------
  const benfled = contractBuilder({
    pages: "pp. 84–86", terrain: "Grasslands",
    maps: mapTable("Benfled", [["Grasslands #1", BEGINNER], ["Grasslands #2", AGOAC], ["Grasslands #3", AGOAC], ["Hilltops #1", CI], ["Open Terrain #2", MP_GRASS], ["Open Terrain #3", MP_GRASS]]),
    complications: complications("p. 85", "Only the mercenary player rolls. Tamar uses Liaison Command (+1).", [
      noComplication("1–3"),
      complication("4", "Locals Light Fires", "Set 1D6 hexes of your choice on fire at the start (AS: 1D6 areas, each a 2-inch AOE). BattleTech: ending movement in fire adds 5 heat, and moving through adds 2 heat per hex. AS: moving or ending movement in fire adds 1 heat.", shared("benfled-fires")),
      complication("5–6", "Under Pressure", "Subtract 2 from this track’s turn limit.", shared("benfled-pressure")),
      complication("7", "Rail Reinforcements", "Once per battle armor unit, a destroyed Hell’s Horses battle armor unit immediately redeploys as a new unit, 6 hexes (AS: 12 inches) back toward the Hell’s Horses home edge."),
      rollTwice("8+")
    ], { sideIds: ["tamar"] }),
    hires: [
      hire("edmund-loris", "Edmund Loris", "Tamar only", "Eris ERS-2N", "1,400", "38", ["3", "4", "3"], "100 SP per track. Cannot be hired permanently.", "p. 86"),
      hire("xenophon", "Xenophon", "Hell’s Horses only · optional", "Battle Cobra Prime", "1,487", "31", ["3", "3", "3"], "No track cost is listed. A Hell’s Horses player may keep him if he destroys at least one unit during the contract.", "p. 86")
    ],
    support: [{ id: "vasilii-icaza", title: "Star Captain Vasilii Icaza", association: "Hell’s Horses · Meeting Engagement", details: ["Summoner Q · 2,479 BV / 43 PV · Gunnery 1 · Piloting 3 · Alpha Strike Skill 2.", "Replaces one Hell’s Horses ’Mech. The force must stay under the track’s Scale limit."], source: "Hinterlands pp. 85–86" }]
  });
  const benfledMeeting = { special: ["Tamar’s goal is to destroy Star Captain Vasilii Icaza’s ’Mech. He must be in the Hell’s Horses force."] };
  const benfledPursuit = { provisional: [pursuitKeep("the contract says the Horses come after the mercenaries.")] };
  const benfledFirstPursuit = { provisional: [...benfledPursuit.provisional, "The source does not say what follows if Tamar fails this Pursuit. Tamar has already completed a Meeting Engagement, which is its victory condition, so treat the contract as won and play no Month 3 track."] };
  const benfledHotSpot = hotSpot("benfled", "Benfled", "Grasslands", "pp. 84–86",
    "A single contract against Clan Hell’s Horses, with two to four tracks that branch on earlier results.",
    [mercenary("tamar", "Tamar"), horses()],
    {
      summary: [contract("Eliminate Koniz Falcons", "204055B", "Armed Forces of Tamar", "Strike", "3 months", "Base Pay 90% (6) · Battle Support 10% (7) · Transportation 100% (9) · Salvage 70% (10) · Liaison Command (8)"), HORSE_FORCE_NOTE],
      progression: [
        "Month 1 is travel. Month 2 has Tracks 1 and 2.",
        "Month 3: after a successful Recon, repeat the Meeting Engagement. After a failed Recon or a failed second Meeting Engagement, play Pursuit. If Tamar completed the Track 2 Pursuit, the contract is over."
      ],
      tables: [{ title: "Tamar Pact Purchase Table", headers: ["’Mech", "BV", "PV"], rows: [["Rifleman IIC 5", "2,343", "46"], ["Rifleman C 2", "2,150", "45"], ["Onager", "2,732", "56"], ["Onager 2", "2,847", "52"], ["Hunchback IIC 5", "1,534", "25"], ["Crossbow Prime", "1,829", "45"], ["Crossbow T", "1,729", "40"], ["Crossbow B", "1,687", "43"], ["Crossbow J", "1,839", "42"], ["Crossbow A", "1,797", "45"], ["BattleMaster C", "2,532", "50"]] }, UPDATE_TABLES.tamar],
      victory: ["Tamar wins by successfully completing any Meeting Engagement. Hell’s Horses win if Tamar fails every Meeting Engagement and the Horses complete a Pursuit."],
      purchaseOptions: ["After the contract, the mercenary player may buy one listed unit per Scale.", UPDATE_OWN_TABLE]
    },
    [
      benfled.step(1, "Track 1 · Meeting Engagement", "meeting-engagement", "tamar", "hells-horses", benfledMeeting),
      {
        sequence: 2, label: "Track 2 · Recon or Pursuit", requires: [1], previousOutcomeLabel: "Track 1 result for Tamar",
        previousOutcomeHint: "Success brings the Horses after you. Otherwise you must find the Star Captain again.",
        previousOutcomeOptions: [{ value: "success", label: "Tamar successful" }, { value: "unsuccessful", label: "Tamar not successful" }],
        outcomes: {
          success: benfled.outcome("pursuit", "hells-horses", "tamar", benfledFirstPursuit),
          unsuccessful: benfled.outcome("recon", "tamar", "hells-horses")
        }
      },
      {
        sequence: 3, label: "Track 3 · After Recon", requires: [2], previousOutcomeLabel: "Track 2 Recon result for Tamar",
        previousOutcomeHint: "Play this track only if Track 2 was Recon.",
        previousOutcomeOptions: [{ value: "success", label: "Recon successful" }, { value: "unsuccessful", label: "Recon not successful" }],
        outcomes: {
          success: benfled.outcome("meeting-engagement", "tamar", "hells-horses", benfledMeeting),
          unsuccessful: benfled.outcome("pursuit", "hells-horses", "tamar", benfledPursuit)
        }
      },
      benfled.step(4, "Track 4 · Pursuit, if the second Meeting Engagement failed", "pursuit", "hells-horses", "tamar", benfledPursuit)
    ]);

  // CHAHAR ---------------------------------------------------------------
  const chahar = contractBuilder({
    pages: "pp. 88–92", terrain: "Urban",
    maps: mapTable("Chahar", [["2–3", "Corporate Campus", MP_CITY], ["4", "Family Quarters", MP_CITY], ["5", "HPG Heliport", MP_CITY], ["6", "Business District", MP_CITY], ["7", "Shopping District", MP_CITY], ["8", "Central Park", MP_CITY], ["9", "Park District", MP_CITY], ["10", "HPG Offices", MP_CITY], ["11–12", "Roundabout", MP_CITY]], "2D6"),
    mapRule: "beginning with the Attacker, roll 2D6 on the table below for each mapsheet needed. Ignore duplicates.",
    complications: complications("p. 90", "Chahar uses House Command (+2); Trellshire uses Liaison Command (+1).", [
      noComplication("1–3"),
      complication("4", "Fatigue", "An early start slows you down. Your units lose 1 Running or Flanking MP for three turns (AS: −2 inches MV for three turns)."),
      complication("5", "Raided Warehouse", "Your opponent adds a Demolisher Battlefield Support Asset to their force."),
      complication("6", "Betrayed", "A third of your Battlefield Support, chosen at random and rounded down to a minimum of one, goes to your opponent."),
      complication("7", "Booby-Trapped Buildings", "During setup your opponent traps eight building hexes. Each End Phase, if any enemy unit is within one hex of a trapped building, roll 2D6, adding 1 for each such unit above two. On 9+ it explodes for 20 damage in the same hex and 10 damage adjacent, in 5-point groups (AS: as an HE bomb, AS:CE p. 183)."),
      rollTwice("8+")
    ]),
    hires: [hire("laser-bait", "Laser Bait", "Paulina Ferrar · either side", "Hellion T", "1,637", "42", ["3", "4", "3"], "50 SP per track, plus 50 SP for each unit she destroys.", "p. 91")]
  });
  const chaharHotSpot = hotSpot("chahar", "Chahar", "Urban", "pp. 88–92",
    "Six tracks. The first five come from the Track Table without repeats; the sixth is always Flashpoint.",
    [mercenary("chahar", "Chahar"), mercenary("trellshire", "Trellshire")],
    {
      summary: [
        contract("Chahar Garrison", "105837A", "The Council of Eight Gurus", "Garrison/Defense", "6 months", "Base Pay 70% (4) · Battle Support 10% (7) · Transportation 0% (5) · Salvage 100% (13) · House Command (6)"),
        contract("Chahar Raid", "105837B", "Trellshire Industries, Chahar Branch", "Raid", "6 months", "Base Pay 100% (7) · Battle Support 30% (9) · Transportation 25% (6) · Salvage 20% (5) · Liaison Command (8)")
      ],
      progression: ["Each month roll 1D6 for the number of tracks, then 1D6 for each track to see which it is. Reroll any track already played.", "If everyone agrees at the start, play the tracks in order from Recon instead. That choice is final.", "The contract ends after the sixth track. Base Pay continues for any remaining months."],
      tables: [
        { title: "Chahar Track Table (1D6)", headers: ["Roll", "Number of tracks", "Track", "Attacker / Defender"], rows: [["1", "1", "Recon", "Trellshire / Chahar"], ["2", "1", "Breakthrough", "Trellshire / Chahar"], ["3", "2", "Objective Raid", "Trellshire / Chahar"], ["4", "2", "Pushback", "Chahar / Trellshire"], ["5", "2", "Pursuit", "Chahar / Trellshire"], ["6", "3", "Strike", "Trellshire / Chahar"]] },
        { title: "Chahar Random Allocation (1D6)", headers: ["Roll", "’Mech", "BV", "PV"], rows: [["1", "Baboon (Howler)", "645", "20"], ["2", "Griffin IIC", "1,608", "31"], ["3", "Hoplite HOP-5C", "1,520", "32"], ["4", "Nightsky NGS-7S", "1,591", "31"], ["5", "Rifleman C 3", "1,871", "38"], ["6", "Phoenix Hawk IIC", "2,057", "41"]] }, UPDATE_TABLES.chahar],
      victory: ["The player with more successfully completed tracks wins."],
      purchaseOptions: ["At the end of each track roll 2D6: 5+ one ’Mech is for sale, 9+ two. Each stays available until the next roll. Trellshire pays two-thirds of the listed cost, rounded down.", "Chahar may instead refit one ’Mech with a single non-extinct ClanTech item as a Class A or B refit. For Alpha Strike see Hinterlands p. 91.", UPDATE_OWN_TABLE]
    },
    [
      chahar.step(1, "1 · Recon", "recon", "trellshire", "chahar"),
      chahar.step(2, "2 · Breakthrough", "breakthrough", "trellshire", "chahar"),
      chahar.step(3, "3 · Objective Raid", "objective-raid", "trellshire", "chahar"),
      chahar.step(4, "4 · Pushback", "pushback", "chahar", "trellshire"),
      chahar.step(5, "5 · Pursuit", "pursuit", "chahar", "trellshire", { provisional: [pursuitKeep("Chahar is defending its own ground. The contract gives only a track table row, so agree on this before play.")] }),
      chahar.step(6, "6 · Strike", "strike", "trellshire", "chahar"),
      {
        ...chahar.step(7, "Sixth track · Flashpoint", FLASHPOINT_TRACK.id, null, null),
        roleChoice: true, roleChoiceRequired: true, roleChoicePlainLabels: true,
        roleChoiceHint: "Roll 1D6 on the Track Table and use that result’s Attacker. Trellshire on 1–3 or 6; Chahar on 4–5."
      }
    ],
    { trackSelectorLabel: "Track Table result" });

  // ESTEROS --------------------------------------------------------------
  const esteros = contractBuilder({
    pages: "pp. 92–96", terrain: "Desert",
    maps: mapTable("Esteros", [["Mines #1", MP_DESERT], ["Mines #2", MP_DESERT], ["Oasis", MP_DESERT], ["Badlands #1", MP_DESERT], ["Badlands #2", MP_DESERT], ["Washout #1", MP_DESERT]]),
    complications: complications("p. 95", "The Assembly uses Liaison Command (+1); the Warlord uses Independent Command (+0).", [
      noComplication("1–3"),
      complication("4", "Conflicting Orders", "You take a −2 penalty to Initiative for the first two turns."),
      complication("5", "Local Forces", "Your opponent adds two Vedette Medium Tanks to their force."),
      complication("6", "Heatwave", "All BattleMechs gain 1 extra heat each turn and all ground vehicles lose 1 Flank MP (AS: −2 inches MV to all ground units).", shared("esteros-heatwave")),
      complication("7", "Sandstorm", "All attacks take an extra +1 target number modifier at medium range and +2 at long range (AS: +1 to all weapon attacks at medium or long range).", shared("esteros-sandstorm"))
    ]),
    hires: [
      hire("angelica", "Angelica", "Either side · choose Angelica or Abrax", "Kit Fox (Uller) T", "1,397", "36", ["2", "4", "3"], "150 SP per track. If hired permanently, roll 2D6 after each contract; on 9+ she leaves. The target rises by 1 each time she stays.", "p. 95"),
      hire("abrax", "Abrax", "Either side · choose Angelica or Abrax", "Two Points of Elemental battle armor [MG] (Sqd5)", "400 per Asset", "Not listed", ["4", "Anti-’Mech 4", "4"], "50 SP per track, plus 50 SP for any unit they destroy. With Battlefield Support Assets, field one or two Veteran Elemental Assets at Skill 3. Buy them directly with BV at 400 each, outside the BV-to-BSP conversion limit. Halve a battle armor pilot’s handicap (Draconis Reach p. 35).", "p. 95")
    ],
    support: [{ id: "esteros-local-support", title: "Local Support (optional)", association: "Either side", details: ["Needs Technical Readout: Irregulars and either Total Warfare or Alpha Strike.", "Add one IndustrialMech MOD per Scale, rolled on TRO: Irregulars p. 55 with a +6 modifier. Gunnery 4 · Piloting 5 · Alpha Strike Skill 4. Reroll for each track."], source: "Hinterlands p. 95" }]
  });
  const esterosHotSpot = hotSpot("esteros", "Esteros", "Desert", "pp. 92–96",
    "One to six tracks over three months, rolled on the Track Table. Two successes in a row win the contract.",
    [mercenary("assembly", "Assembly"), mercenary("warlord", "Warlord")],
    {
      summary: [
        contract("Esteros Reclamation", "104691A", "Esteros Planetary Assembly", "Pirate Hunt", "3 months", "Base Pay 100% (7) · Battle Support 30% (9) · Transportation 50% (7) · Salvage 20% (5) · Liaison Command (8)"),
        contract("Esteros Disruption", "104691B", "Warlord Ruhi Panja", "Raid", "3 months", "Base Pay 70% (4) · Straight Support 20% (2) · Transportation 0% (5) · Salvage 70% (10) · Independent Command (11)")
      ],
      progression: ["Each month roll 1D6 twice on the Track Table. Play each track once and ignore results already played.", "If everyone agrees at the start, play the tracks in order starting with Recon instead. That choice is final."],
      tables: [{ title: "Esteros Random Allocation (1D6)", headers: ["Roll", "’Mech", "BV", "PV"], rows: [["1", "Commando COM-7S", "658", "20"], ["2", "Firestarter FS9-S3", "908", "23"], ["3", "Chameleon CLN-8V", "1,426", "32"], ["4", "Starslayer STY-3C", "1,508", "35"], ["5", "Griffin GRF-3N", "1,560", "34"], ["6", "Crusader CRD-8R", "1,600", "40"]] }],
      victory: ["A player who successfully completes two tracks in a row wins. If that takes only the first two months, there is no Month 3 track. Otherwise the player with more successful tracks after Month 3 wins."],
      purchaseOptions: ["Each month roll 2D6: 6+ one ’Mech is for sale, 10+ two. Each is available that month only.", "No vehicles or battle armor are for sale here (Hinterlands Update p. 7)."]
    },
    [
      esteros.step(1, "1 · Breakthrough", "breakthrough", "warlord", "assembly", {
        objectives: [...objectives("breakthrough"), { id: "harvesting-intelligence", name: "Harvesting Intelligence", side: BOTH, vp: 50, text: "Cripple or capture at least one enemy unit for interrogation. A unit is captured if it is crippled or destroyed but still has a cockpit or pilot at the end of the track." }],
        provisional: ["The source adds Harvesting Intelligence “for both Attacker and Defender” but words the objective for the Defender only. It is scored here by either side against the other."]
      }),
      esteros.step(2, "2 · Objective Raid", "objective-raid", "warlord", "assembly", { special: ["Useless Hercules Parts: roll 2D6 for each crate recovered. On 10+ it holds ’Mech parts, and each such crate cuts repair costs by 10 percent."] }),
      esteros.step(3, "3 · Strike", "strike", "warlord", "assembly", { special: ["Digging In: for each full lance the Attacker fields, the Defender may add an RCL-1 Dig King MiningMech (Gunnery 4, Piloting 5; AS Skill 4) as a Hidden Unit within 2 hexes of any building hex. These do not count toward the Defender’s BV."] }),
      esteros.step(4, "4 · Recon", "recon", "assembly", "warlord", { special: ["Sinkholes: the Defender may secretly mark up to six hexes outside the Attacker’s deployment zone. An Attacker ’Mech entering one makes a Piloting Skill Roll or falls one level (AS: roll its Skill or higher on 2D6 or take 1 damage). The hex is then known and costs 1 extra MP (AS: 1 inch)."] }),
      esteros.step(5, "5 · Meeting Engagement", "meeting-engagement", "assembly", "warlord"),
      esteros.step(6, "6 · Pushback", "pushback", "assembly", "warlord")
    ],
    { trackSelectorLabel: "Track Table result" });

  // EVCILER --------------------------------------------------------------
  const evciler = contractBuilder({
    pages: "pp. 96–100", terrain: "Mountains",
    maps: mapTable("Evciler", [["Lakes", MP_GRASS], ["Badlands #2", MP_DESERT], ["Rolling Hills #1", MP_GRASS], ["Hilltops #1", CI], ["Rolling Hills #2", CI], ["Deserts #3", AGOAC]]),
    complications: complications("p. 99", "The mercenaries use Liaison Command (+1). No Command Rights are listed for Hell’s Horses.", [
      noComplication("1–3"),
      complication("4", "Magnetic Interference", "All weapon attacks take a +1 target number modifier, or +2 for lasers (AS: +1, or +2 if the unit has ENE).", shared("evciler-interference")),
      complication("5", "Snow Storm", "Treat every weapon attack as one range band farther. If that puts the attack at long range or beyond, it cannot be made, so only short-range attacks remain possible. Minimum range is unchanged, and short range means adjacent targets only (AS: short range is 2 inches).", shared("evciler-snow")),
      complication("6", "Comms Trouble", "The mercenary force takes a −1 penalty to Initiative, whichever side rolled this.", shared("evciler-comms")),
      complication("7", "Sharpened Sensors", "Each side chooses either +1 to Initiative or a −1 target number modifier to laser attacks (AS: +1 to Initiative, or −1 for units with ENE, or half damage from other units’ weapon attacks that miss by 1).", shared("evciler-sensors")),
      complication("8+", "Phantom ’Mechs", "Whenever one side wins Initiative by 5 or more, half of the losing side’s units, chosen at random, cannot fire that round. They may still move.", shared("evciler-phantoms"))
    ]),
    hires: [hire("roberto", "Roberto", "Mercenaries", "Hankyu (Arctic Cheetah) Prime", "1,334", "36", ["4", "5", "4"], "200 SP per track, less 50 SP for each unit he destroys. If hired permanently, roll 2D6 after each of the next three contracts; on 11+ you must fire him or another MechWarrior, who leaves with their ’Mech. Piloting 4 is from his pilot card; Hinterlands p. 100 prints 5.", "p. 100")]
  });
  const evcilerHotSpot = hotSpot("evciler", "Evciler", "Mountains", "pp. 96–100",
    "Rodeo Raid: steal the Third Horde Cluster’s mascot, then get it off-world. Track 3 is played only if the mercenaries do not complete Track 2.",
    [mercenary("mercenaries", "Mercenaries"), horses()],
    {
      summary: [contract("Rodeo Raid", "950014A", "Spatial Pursuits, Ltd.", "Recon/Raid/Retainer", "3 months", "Base Pay 150% (11) · Support None (1) · Transportation 25% (6) · Salvage 70% (10) · Liaison Command (8)"), "Opposing forces: Clan Hell’s Horses."],
      progression: ["Month 1 is travel. Month 2 has Tracks 1 and 2. Month 3 has Track 3 if Track 2 was not successful."],
      victory: ["The mercenaries win by completing the Objective Raid and either Pursuit or Defend. Otherwise Hell’s Horses win.", "If the mercenaries win, their employer gives them a Phoenix Hawk PXH-9."],
      tables: [UPDATE_TABLES.seaFox],
      purchaseOptions: ["Each month roll 2D6: 7+ one ’Mech is for sale, 11+ two. Roll on the Sea Fox Random Allocation Table (Hinterlands p. 70).", UPDATE_MONTHLY]
    },
    [
      evciler.step(1, "Track 1 · Objective Raid", "objective-raid", "mercenaries", "hells-horses", {
        objectives: objectives("objective-raid").map(objective => objective.id === "grab-stuff" ? { id: "rustle-horse", name: "Rustle the Horse", side: A, vp: 75, vpPerScale: 75, text: "Carry the horse off the Attacker’s home edge. Worth 75 VP multiplied by the track Scale." } : objective),
        special: ["Horse Pen: the Defender marks six connected hexes as the pen. When an Attacker ’Mech enters, both sides roll 1D6, and matching numbers capture the horse that round. If the ’Mech has no hands, the Defender may force an Attacker reroll.", "For each round the ’Mech stays in the pen, it may shift its roll by a cumulative 1 up or down. It may do nothing else, including firing."],
        provisional: ["Hinterlands errata replaces the “Attacker only objective” with Rustle the Horse. That replaces Grab the Stuff here, and the Draconis Reach Orders objective is kept.", "The source does not say how the horse affects a carrier or whether the two objective buildings are still used. The horse is treated as the only thing to carry off."]
      }),
      evciler.step(2, "Track 2 · Pursuit", "pursuit", "hells-horses", "mercenaries", { provisional: [pursuitKeep(PURSUIT_STORY)] }),
      evciler.step(3, "Track 3 · Defend, if Track 2 was not successful", "defend", "hells-horses", "mercenaries")
    ]);

  // KRIEVCI --------------------------------------------------------------
  const krievci = contractBuilder({
    pages: "pp. 101–104", terrain: "Desert", maps: TERRAIN.desert,
    complications: complications("p. 104", "Both sides use Liaison Command (+1).", [
      noComplication("1–3"),
      complication("4", "Partisan Sabotage I", "Pick one of your ’Mechs with at least one ton of ammo. The first time each ammo bin is used, roll 2D6; on 5 or less it is useless after that shot (AS: a ’Mech without ENE takes a weapon hit critical after its first weapon attack)."),
      complication("5", "Partisan Sabotage II", "Pick one of your ’Mechs. It loses half the armor on each location, rounded down (AS: halve its armor, rounding up, losing at least 1)."),
      complication("6", "Priorities Scrambled", "Take half your default Battlefield Support Points for this track (16 BSP per Scale), or pay 2 SP for each BSP you want to keep, up to 32 SP per Scale."),
      complication("7", "Rushed Maintenance", "Before each of your units moves, roll 2D6. On 9+ it loses 1 Running or Flanking MP (AS: 2 inches MV)."),
      complication("8+", "Paperwork", "Roll again for another complication as well. You receive 100 SP less combat bonus for this track. Delayed SP is paid at the end of the contract with 10 percent extra.")
    ]),
    hires: [
      hire("emilijia-saric-infantry", "Emilijia Saric", "Blue Martens only · with vehicles and infantry", "Veteran Foot Infantry squad in a Veteran Maxim Heavy Hover Transport", "800", "36", ["Veteran", "Veteran", "Veteran"], "25 SP per track, plus 25 SP if the track is unsuccessful. In Alpha Strike, use a Foot Platoon (Rifle, Ballistic) for the infantry.", "p. 104"),
      hire("emilijia-saric-mech", "Emilijia Saric", "Blue Martens only · without vehicles and infantry", "Crossbow Prime", "1,829", "45", ["3", "4", "3"], "25 SP per track, plus 25 SP if the track is unsuccessful.", "p. 104"),
      hire("gregor-ivichikhan", "Gregor Ivichikhan", "Duke’s Own only", "Gauntlet GTL-1O", "1,846", "48", ["3", "4", "3"], "50 SP per track, plus 50 SP if the ’Mech takes internal damage in more than one location (AS: more than 1 structure damage).", "p. 104")
    ]
  });
  const krievciUrban = { terrain: "Urban", maps: TERRAIN.urban };
  const krievciHotSpot = hotSpot("krievci", "Krievci", "Desert", "pp. 101–104",
    "Two tracks in Month 3. If neither side then withdraws, two Recon tracks and a deciding track follow.",
    [mercenary("blue-martens", "Blue Martens"), mercenary("dukes-own", "Duke’s Own")],
    {
      summary: [
        contract("Blue Martens Covert Operations", "11001156A", "Lyran Commonwealth Intelligence Corps", "Covert Operations", "6 months", "Base Pay 100% (7) · Support 0% (1) · Transportation 0% (5) · Salvage 100% (13) · Liaison Command (8)"),
        contract("Krievci Ducal Retainer", "11001156B", "Duke Stephen Sabor", "Retainer", "6 months", "Base Pay 100% (7) · Support 0% (1) · Transportation 0% (5) · Salvage 100% (13) · Liaison Command (8)")
      ],
      progression: [
        "Months 1 and 2 have no tracks. Tracks 1 and 2 are in Month 3, with only armor repair and rearming between them.",
        "After Month 3, a side with fewer successful tracks is low on supplies: it pays double SP for everything and may withdraw. If it does, both sides keep their Base Pay, the side that withdrew keeps paying double SP, and the winner earns one and a half times Base Pay each month.",
        "Otherwise play Track 3 in Month 4, Track 4 in Month 5, and Track 5 in Month 6."
      ],
      victory: ["Win after Month 3 by completing both of that month’s tracks, or after Month 6 by completing the final track."],
      tables: [UPDATE_TABLES.lyran],
      purchaseOptions: ["Both players may buy one ’Mech a month from the Lyran Commonwealth options (Hinterlands p. 70).", UPDATE_MONTHLY]
    },
    [
      krievci.step(1, "Track 1 · Assault", "assault", "dukes-own", "blue-martens"),
      {
        sequence: 2, label: "Track 2 · Assault or Objective Raid", requires: [1], previousOutcomeLabel: "Track 1 result",
        previousOutcomeHint: "The Duke’s Own must succeed for the Blue Martens to counter with an Objective Raid.",
        previousOutcomeOptions: [{ value: "dukes-own", label: "Duke’s Own successful" }, { value: "blue-martens", label: "Blue Martens successful" }, { value: "neither", label: "Neither side successful" }],
        outcomes: {
          "dukes-own": krievci.outcome("objective-raid", "blue-martens", "dukes-own", {
            special: ["The Blue Martens strike the supply depot. The Attacker may add four medium buildings to the Defender’s half for the depot."],
            provisional: ["The source lets the Attacker add four depot buildings, while the Draconis Reach track has the Defender designate two objective buildings. Here the Attacker places the four, then the Defender picks the two objectives as usual."]
          }),
          "blue-martens": krievci.outcome("assault", "dukes-own", "blue-martens"),
          neither: krievci.outcome("assault", "dukes-own", "blue-martens")
        }
      },
      krievci.step(3, "Track 3 · Recon (Urban)", "recon", "dukes-own", "blue-martens", krievciUrban),
      krievci.step(4, "Track 4 · Recon (Wooded)", "recon", "dukes-own", "blue-martens", { terrain: "Wooded", maps: TERRAIN.wooded }),
      {
        sequence: 5, label: "Track 5 · Defend or Assault", requires: [4], previousOutcomeLabel: "Tracks 3 and 4 Recon results",
        previousOutcomeHint: "One successful Recon is enough for the Duke’s Own to attack.",
        previousOutcomeOptions: [{ value: "found", label: "Duke’s Own completed at least one Recon" }, { value: "failed", label: "Duke’s Own completed neither Recon" }],
        outcomes: {
          found: krievci.outcome("defend", "dukes-own", "blue-martens", krievciUrban),
          failed: krievci.outcome("assault", "blue-martens", "dukes-own", krievciUrban)
        }
      }
    ]);

  // MISSISSAUGA ----------------------------------------------------------
  const mississauga = contractBuilder({
    pages: "pp. 105–108", terrain: "Grasslands",
    complications: complications("p. 108", "Rattler uses Liaison Command (+1); Guard uses Integrated Command (+3). A natural 1 always gives result 1.", [
      complication("1", "Scanning Equipment", "After deployment zones are chosen, place three hex terrain chits from the Beginner Box, A Game of Armored Combat, or Clan Invasion (AS: move three terrain pieces up to 3 inches). Applies on a natural 1 whatever the modifier."),
      complication("2", "Vehicle Support", "Take an extra 16 BSP of vehicle support (AS: an extra 40 PV of combat vehicles)."),
      noComplication("3"),
      complication("4", "Conflicting Commands", "After deployment your opponent may change the facing of half your force (AS: move half your units 3 inches in any direction)."),
      complication("5", "Intense Humidity", "Before Running or Flanking, your units must pass a Piloting Skill Roll at +1 (AS: a Skill check at +1 before Sprinting)."),
      complication("6", "Rushed Deployment", "Only half your units, rounded up, deploy on Turn 1. The rest may enter on Turn 2."),
      complication("7+", "Experimental Vehicles", "Each turn, before moving each of your Battlefield Support vehicles, subtract 1D6 from its MP.")
    ])
  });
  const missionMap = (mission, bt) => ({ maps: { title: mission + " mapsheet", headers: ["BattleTech mapsheet", "Source"], rows: bt }, mapRule: "use the sheet listed below. Where two are listed, the source does not say how to choose.", fixedMaps: true });
  const mississaugaHotSpot = hotSpot("mississauga", "Mississauga", "Grasslands", "pp. 105–108",
    "Six missions in order as the Duchess fights her way to Kent Palace. Rattler may skip Rail Hub and Aeroplex.",
    [mercenary("rattler", "Rattler"), mercenary("guard", "Guard")],
    {
      summary: [
        contract("Massasauga Rattler", "12099834A", "Duchess Cybil Bandyopadhyay", "Raid", "4–6 months", "Base Pay 100% (7) · Straight Support 100% (6) · Transportation 75% (8) · Salvage 20% (5) · Liaison Command (8)"),
        contract("Home Guard", "12099834B", "Graf Archibald Perez", "Raid", "6 months", "Base Pay 110% (8) · Battle Support 20% (8) · Transportation 50% (7) · Salvage 40% (7) · Integrated Command (3)")
      ],
      progression: ["Month 2: Landing Zone. Month 3: Combat Depot. Month 4: Rail Hub and Aeroplex, both optional for Rattler. Month 5: Palace Gardens and Palace Gates. Months 1 and 6 have no tracks."],
      tables: [{ title: "Mississauga Spaceport Random Allocation (1D6)", headers: ["Roll", "’Mech", "BV", "PV"], rows: [["1", "Wolfhound WLF-6S", "1,266", "35"], ["2", "Hatchetman HCT-8S", "1,479", "31"], ["3", "Bushwacker BSW-X4", "1,751", "37"], ["4", "Axman AXM-3S", "1,649", "32"], ["5", "Flashman FLS-10E", "3,349", "49"], ["6", "Zeus ZEU-11S", "2,280", "48"]] }, UPDATE_TABLES.lyran],
      victory: ["The player who successfully completes Palace Gates wins the contract."],
      purchaseOptions: ["Each month roll 2D6: 7+ one ’Mech is for sale, 11+ two. Each is available that month only.", UPDATE_WITH_MECH]
    },
    [
      mississauga.step(1, "Mission 1 · Landing Zone · Breakthrough", "breakthrough", "rattler", "guard", {
        maps: undefined, mapRule: "use any Grasslands mapsheets without buildings.", alphaStrike: "use Grasslands terrain with no buildings.",
        special: ["Benefit: if no Rattler units escape and Guard also holds the field, Rattler gets 25 extra BSP of vehicles in the next mission."],
        provisional: ["This benefit needs Guard to complete Hold the Field, which the Draconis Reach Breakthrough no longer has. Use the older condition: Rattler’s entire deployed force is crippled or destroyed."]
      }),
      mississauga.step(2, "Mission 2 · Combat Depot · Defend", "defend", "guard", "rattler", {
        ...missionMap("Combat Depot", [["Lake Losiije", "MapPack: Tukayyid"], ["Hilltops #1", CI]]),
        alphaStrike: "use Grasslands terrain. The Defender may add four small military buildings.",
        special: ["Benefit: if Rattler succeeds, the Rail Hub mission becomes available."]
      }),
      mississauga.step(3, "Mission 3 · Rail Hub · Objective Raid (optional)", "objective-raid", "rattler", "guard", {
        ...missionMap("Rail Hub", [["Forward Base", MP_GRASS]]),
        alphaStrike: "use Grasslands terrain. Each side places two small military buildings within 8 inches of the center.",
        special: ["Up to two of Rattler’s Battlefield Support vehicles may complete mission objectives."]
      }),
      mississauga.step(4, "Mission 4 · Aeroplex · Meeting Engagement (optional)", "meeting-engagement", "rattler", "guard", {
        ...missionMap("Aeroplex", [["AeroBase #1", MP_DESERT], ["AeroBase #2", MP_DESERT]]),
        alphaStrike: "use Desert terrain. Each side places four small industrial buildings within 8 inches of the center.",
        special: ["Benefit: the player who completes this mission gets 40 extra BSP for Offensive Aerospace Support, to spend in any later mission."]
      }),
      mississauga.step(5, "Mission 5 · Palace Gardens · Pushback", "pushback", "rattler", "guard", {
        ...missionMap("Palace Gardens", [["Fungal Crevasse", MP_ALIEN]]),
        alphaStrike: "set up terrain to match the Fungal Crevasse map.",
        special: ["Benefit: if Rattler has won three earlier tracks, Guard gets 30 extra BSP of vehicles for this mission."]
      }),
      mississauga.step(6, "Mission 6 · Palace Gates · Assault", "assault", "rattler", "guard", {
        ...missionMap("Palace Gates", [["River CommCenter", MP_GRASS], ["Lakes", MP_GRASS]]),
        alphaStrike: "use Wetlands terrain. The Defender may add four small military buildings.",
        special: ["Winning this mission ends the contract."]
      })
    ],
    { trackSelectorLabel: "Mission" });

  // MKURANGA -------------------------------------------------------------
  const mkuranga = contractBuilder({
    pages: "pp. 109–112", terrain: "Wooded", maps: TERRAIN.wooded,
    complications: complications("p. 111", "Mbeki uses Independent Command (+0); Jengo uses Integrated Command (+3).", [
      noComplication("1–2"),
      complication("3", "Heat and Humidity", "All units that track heat gain 1 extra heat each turn (AS: no effect).", shared("mkuranga-heat")),
      complication("4", "Illness", "One of your units, chosen at random after forces are set, takes a +1 target number modifier to all Gunnery and Piloting rolls (AS: +1 to attacks, control rolls, and bog-down checks)."),
      complication("5", "AML Advisers (Mbeki’s roll)", "Jengo gains +2 to Initiative rolls for this track.", { sides: ["mbeki"] }),
      complication("5", "Allied Artillery (Jengo’s roll)", "Mbeki gains three Sniper artillery strikes (BMM pp. 75–79; AS:CE pp. 151–155).", { sides: ["jengo"] }),
      complication("6", "Titanodon Stampede", "On Turn 3 a herd crosses the map on a path 3 hexes (AS: 6 inches) wide. Randomly pick the starting side and the middle hex. It moves last, at speed 6 (AS: 12 inches), in a straight line, avoiding only Level 2+ hills and Depth 2 water. Units in its path are charged in the Physical Attack Phase as if by a 40-ton ’Mech with Piloting 3 (AS: Size 2, +1 TMM, Skill 3).", shared("mkuranga-stampede")),
      rollTwice("7+")
    ]),
    hires: [hire("dhakiya", "Dhakiya", "Either side", "Drillson Heavy Hover Tank C 2", "1,516", "37", ["3", "3", "3"], "50 SP per track, plus 50 SP if the track is successful. Piloting 4 is from her pilot card; Hinterlands p. 112 prints 3. With Battlefield Support Assets, field one Veteran Drillson C each track for 26 BSP or 520 BV, with its Skill improved to 4. BV converted to pay for it can go over the usual limit (Hinterlands Update p. 7).", "p. 112")],
    support: [{ id: "lead-the-army", title: "Lead the Army (optional)", association: "Either side", details: ["Needs Alpha Strike, Battlefield Support Assets, or Total Warfare.", "Each player rolls once per track on the Detachment Table and adds that detachment to their force. Under Total Warfare or Alpha Strike, those units can be salvaged.", "Ignore the BV-to-BSP conversion limit when the BSP buys Assets, as long as you bring at least one ’Mech to each track."], source: "Hinterlands p. 112 · Hinterlands Update p. 7" }]
  });
  const mkurangaRoles = { roleChoice: true, roleChoiceRequired: true, roleChoicePlainLabels: true, roleChoiceHint: "Each player rolls 2D6 before the track is known. The higher roll chooses to attack or defend." };
  const mkurangaStep = (sequence, label, trackId) => ({ ...mkuranga.step(sequence, label, trackId, null, null), ...mkurangaRoles });
  const mkurangaHotSpot = hotSpot("mkuranga", "Mkuranga", "Wooded", "pp. 109–112",
    "Up to twelve tracks. The first side to win four takes the contract. Roll off for roles, then roll for the track.",
    [mercenary("mbeki", "Mbeki"), mercenary("jengo", "Jengo")],
    {
      summary: [
        contract("Mbeki Alliance Invasion", "5681123A", "Watch Commander Nkrumah Mbeki", "Invasion", "12 months", "Base Pay 50% (1) · Battle Support 40% (10) · Transportation 0% (5) · Salvage 80% (11) · Independent Command (11)"),
        contract("Jengo Collective Invasion", "5681123B", "Analyst Commander Tafari Jengo", "Invasion", "12 months", "Base Pay 130% (10) · Straight Support 60% (4) · Transportation 25% (6) · Salvage 20% (5) · Integrated Command (3)")
      ],
      progression: ["For each track, both players roll 2D6 and the higher chooses Attacker or Defender. The winner of the last track may then add or subtract 1 from the 1D6 track roll."],
      tables: [
        { title: "Detachment Table (1D6)", headers: ["Roll", "Detachment"], rows: [["1", "Six wheeled mechanized infantry platoons (Rifle, Ballistic)"], ["2", "Three jump infantry platoons (Rifle, Energy) and two J. Edgar"], ["3", "Three hover mechanized infantry platoons (Rifle, Ballistic), one Savannah Master, and one Condor"], ["4", "Three wheeled mechanized infantry platoons (Rifle, Ballistic) and one Patton"], ["5", "One GAL-100 Galleon, one Vedette, and one Manticore"], ["6", "One SturmFeur"]] },
        { title: "Mkuranga Purchase Options (Veteran cost in parentheses)", headers: ["Unit", "SP", "BV", "PV"], rows: [["Mechanized Wheeled Platoon (Rifle, Ballistic)", "100 (200)", "67", "5"], ["Jump Platoon (Rifle, Energy)", "200 (300)", "66", "8"], ["Savannah Master", "100 (200)", "215", "15"], ["J. Edgar Light Hover Tank", "350 (450)", "544", "23"], ["Vedette Medium Tank", "500 (600)", "475", "16"], ["Patton Heavy Tank", "650 (800)", "961", "28"], ["Manticore Heavy Tank", "750 (1,000)", "993", "28"], ["SturmFeur Heavy Tank", "1,000 (1,250)", "1,400", "36"]] }
      ],
      victory: ["The first player to win four tracks wins the contract. No more tracks are played, and both keep their Base Pay for the remaining months."],
      purchaseOptions: ["No ’Mechs are for sale. With Lead the Army, players may buy the listed vehicles and infantry. Alpha Strike players pay PV × 40 for vehicles.", "Destroyed vehicle and infantry Assets are replaced free for the next track and need no repair, rearming, or training.", "Under Total Warfare or Alpha Strike, the listed units can be bought in any number, with no monthly limit (Hinterlands Update p. 7)."]
    },
    [
      mkurangaStep(1, "0–1 · Strike", "strike"),
      mkurangaStep(2, "2–3 · Objective Raid", "objective-raid"),
      mkurangaStep(3, "4–5 · Assault", "assault"),
      mkurangaStep(4, "6–7 · Defend", "defend")
    ],
    { trackSelectorLabel: "Track Table result" });

  // MOGYOROD -------------------------------------------------------------
  const mogyorod = contractBuilder({
    pages: "pp. 114–116", terrain: "Alien",
    complications: complications("p. 115", "Only the mercenary player rolls. No Command Rights modifier is printed for this table.", [
      noComplication("1–3"),
      complication("4–5", "Demon Duck Mobs", "Place 1D6−2 demon duck mobs at random. Each fills a hex and counts as a BattleMech for stacking and as Level 1 terrain for LOS. Mobs move last, up to two hexes in any direction, controlled by the mercenaries on odd turns and the opponent on even turns. They cannot be destroyed.", shared("mogyorod-ducks")),
      complication("6+", "Demon Duck Prize", "A unit next to a mob may pick up a demon duck using the Objective Raid component rules (Draconis Reach p. 171). Neither side’s other objectives count until it has a unit carrying a duck.", shared("mogyorod-prize"))
    ], { sideIds: ["mercs"] }),
    special: ["Night Fight: all units take a +2 target number modifier to weapon attacks. A unit with a searchlight may switch it on or off at deployment and in each End Phase. While it is on, the unit ignores this modifier, and so do attacks against it."],
    hires: [hire("master-blaster", "Master Blaster", "Gilgamesh · Mercs", "BattleMaster C 2", "2,532", "Not listed", ["4", "5", "4"], "100 SP per track. One of your own MechWarriors pilots the ’Mech; Gilgamesh takes over with these skills if your pilot is incapacitated.", "p. 116")],
    provisional: ["Mogyorod’s complication table omits the usual Command Rights modifier. Roll it unmodified; if your group applies the general rule, Liaison Command adds 1."]
  });
  const mogyorodHotSpot = hotSpot("mogyorod", "Mogyorod", "Alien", "pp. 114–116",
    "Three tracks within one month, played in the listed order or rolled on 1D6. All of them are night fights.",
    [mercenary("mercs", "Mercs"), horses()],
    {
      summary: [contract("Mogyorod Escort", "35559812", "Master Technician Gilgamesh", "Retainer", "3 months", "Base Pay 80% (5) · Battle Support 100% (13) · Transportation 100% (9) · Exchange Salvage (3) · Liaison Command (8)"), HORSE_FORCE_NOTE + " The Horses should have vehicles available."],
      progression: ["Play each track once, all within a single month."],
      victory: ["A side that successfully completes two tracks wins the contract. A side that completes all three earns a 300 SP bonus."],
      tables: [UPDATE_TABLES.lyran],
      purchaseOptions: ["Each month roll 2D6: 9+ one ’Mech is for sale, 12 two. Roll 3D6 on the Lyran Random Allocation Table (Hinterlands p. 70).", UPDATE_MONTHLY]
    },
    [
      mogyorod.step(1, "1–2 · Breakthrough", "breakthrough", "hells-horses", "mercs", { fixedMaps: true, mapRule: "use Crystalline Canyon (MapPack: Alien Worlds).", alphaStrike: "set up terrain to match the Crystalline Canyon map.", special: ["Hell’s Horses force type: Raiders/Standard. For a generated force, subtract 1 from the opposing force roll (Hinterlands p. 137)."] }),
      mogyorod.step(2, "3–4 · Pursuit", "pursuit", "mercs", "hells-horses", {
        maps: mapTable("Mogyorod Pursuit", [["Sand Drift #2", MP_DESERT], ["Washout #1", MP_DESERT], ["Badlands #2", MP_DESERT], ["Badlands #1", MP_DESERT], ["Washout #2", MP_DESERT], ["Sand Drift #1", MP_DESERT]]),
        mapRule: "lay four mapsheets end to end, rolling for each and rerolling duplicates.",
        special: ["Hell’s Horses force type: Raiders/Standard. For a generated force, subtract 1 from the opposing force roll (Hinterlands p. 137)."],
        provisional: [pursuitKeep(PURSUIT_STORY), "This contract calls for four mapsheets end to end at every Scale. That replaces the Draconis Reach Pursuit footprint."]
      }),
      mogyorod.step(3, "5–6 · Meeting Engagement", "meeting-engagement", "mercs", "hells-horses", { fixedMaps: true, mapRule: "use Fungal Crevasse (MapPack: Alien Worlds).", alphaStrike: "set up terrain to match the Fungal Crevasse map.", special: ["Hell’s Horses force type: Raiders/Veteran. For a generated force, the two modifiers cancel out, so roll unmodified (Hinterlands p. 137)."] })
    ],
    { trackSelectorLabel: "Track Table result" });

  // SUMMIT ---------------------------------------------------------------
  const summit = contractBuilder({
    pages: "pp. 116–119", terrain: "Mountains",
    maps: mapTable("Summit", [["Mines #1", MP_DESERT], ["Mines #2", MP_DESERT], ["Desert #2", AGOAC], ["Desert #3", AGOAC], ["Barren Lands #1", CI], ["Barren Lands #2", CI]]),
    complications: complications("p. 119", "The Gold Thieves use Liaison Command (+1); the Summit Guards use House Command (+2).", [
      noComplication("1–3"),
      complication("4", "Extreme Cold", "No conventional infantry may be used. Units that track heat subtract 2 from their heat buildup each turn (AS: reduce every unit’s heat by 1 in the End Phase).", shared("summit-cold")),
      complication("5", "Rockslides", "When a unit next to a higher hex fires a ballistic or missile weapon able to do 15 or more damage, roll 2D6 in the End Phase. On 9+ a rockslide does 10 damage (AS: 1) per level of difference, in 5-point groups to the unit’s front.", shared("summit-rockslides")),
      complication("6", "Windstorm", "Units lose 1 jump, VTOL, and WiGE MP (AS: −2 inches to those MVs and −1 TMM while using them). Indirect fire takes an extra +1 target number modifier.", shared("summit-wind")),
      complication("7", "Conflicting Orders", "You take a −1 penalty to Initiative rolls."),
      rollTwice("8+")
    ])
  });
  const summitHotSpot = hotSpot("summit", "Summit", "Mountains", "pp. 116–119",
    "Two tracks in Month 2: steal the gold, then get away with it.",
    [mercenary("gold-thieves", "Gold Thieves"), mercenary("summit-guards", "Summit Guards")],
    {
      summary: [
        contract("Gold Heist", "404495321A", "Golden Snapdragon Free Guild", "Raid", "3 months", "Base Pay 70% (4) · Battle Support 10% (7) · Transportation 75% (8) · Salvage 70% (10) · Liaison Command (8)"),
        contract("Summit Defense", "404495321B", "Lyran Commonwealth", "Garrison", "3 months", "Base Pay 100% (7) · Straight Support 100% (6) · Transportation 0% (5) · Salvage 90% (12) · House Command (7)")
      ],
      progression: ["Both tracks are in Month 2."],
      tables: [{ title: "Summit Guards Purchase Options", headers: ["’Mech", "BV", "PV"], rows: [["Puma (Adder) T", "2,182", "24"], ["Fenris (Ice Ferret) T", "1,825", "49"], ["Linebacker T", "1,851", "37"], ["Sojourner Prime", "2,491", "43"]] }, UPDATE_TABLES.lyran],
      victory: ["Each player wins the contract by successfully completing at least one track. Both can win."],
      purchaseOptions: ["The Gold Thieves may upgrade one ’Mech in Month 1 or Month 3 using the Shadowblack options (Hinterlands p. 55). The Summit Guards buy from the table.", UPDATE_WITH_MECH]
    },
    [
      summit.step(1, "Track 1 · Objective Raid", "objective-raid", "gold-thieves", "summit-guards", { special: ["Free Guild Assistance: once during this track, after Initiative is rolled, the Gold Thieves may make the Summit Guards lose Initiative."] }),
      summit.step(2, "Track 2 · Pursuit", "pursuit", "summit-guards", "gold-thieves", { provisional: [pursuitSwap("the Gold Thieves’ force", "the Summit Guards’")] })
    ]);

  // TOLAND ---------------------------------------------------------------
  const toland = contractBuilder({
    pages: "pp. 120–122", terrain: "Mountains",
    maps: mapTable("Toland", [["Rolling Hills #3", MP_GRASS], ["Rolling Hills #4", MP_GRASS], ["Rolling Hills #1", MP_GRASS], ["Foothills #2", MP_GRASS], ["Foothills #1", MP_GRASS], ["Grasslands #3", AGOAC]]),
    complications: complications("p. 122", "The mercenaries use Independent Command (+0). No Command Rights are listed for Hell’s Horses.", [
      noComplication("1–3"),
      complication("4", "Mating Season", "Insects clog the mercenaries’ ’Mechs. For the first three turns each has −1 MP and sheds 2 less heat (AS: −2 inches MV and −1 TMM).", shared("toland-insects")),
      complication("5", "HQ Alerted", "Subtract 1D6 from this track’s turn limit.", shared("toland-alert")),
      complication("6", "Heavy Rainfall", "From Round 3, all weapon attacks and Piloting Skill checks take a +1 target number modifier (AS: +1 to all weapon attacks).", shared("toland-rain")),
      rollTwice("7+")
    ]),
    hires: [hire("frankenmech", "FrankenMech", "Mercenaries", "Hybrid Rifleman RFL-3N (Sneede)", "1,269", "32", ["5", "6", "5"], "100 SP per track. Skills shown are for a technician if you have no spare MechWarrior. Pay 500 SP if it is destroyed or if you keep it after the contract.", "p. 122")]
  });
  const tolandHotSpot = hotSpot("toland", "Toland", "Mountains", "pp. 120–122",
    "Three tracks hunting for buried pirate loot. The first is always an Objective Raid; roll for the others.",
    [mercenary("mercenaries", "Mercenaries"), horses()],
    {
      summary: [contract("Toland Raid", "112233321", "New Oberon Confederation", "Raid", "3 months", "Base Pay 50% (1) · Support 60% (4) · Transportation 50% (7) · Salvage 80% (11) · Independent Command (11)"), HORSE_FORCE_NOTE],
      progression: ["After each track roll 1D6 for the next. Add 1 if the last track was an Objective Raid, or a Pursuit the Horses completed. Subtract 1 if it was a Breakthrough the mercenaries completed."],
      tables: [{ title: "New Oberon Confederation Purchase Table", headers: ["’Mech", "BV", "PV"], rows: [["Flea FLE-21", "823", "29"], ["Brigand LDT-X4", "1,038", "21"], ["Hermit Crab HMC-13", "731", "22"], ["Panther PNT-10K", "838", "19"], ["Merlin MLN-1A", "1,217", "31"], ["Archer ARC-2R", "1,477", "39"]] }, UPDATE_TABLES.mercenary],
      victory: ["The mercenaries win if they loot eight components before the contract ends, and earn 100 SP for each one beyond eight. Otherwise Hell’s Horses win. Components from empty sites do not count."],
      purchaseOptions: ["The player may buy one listed unit when accepting the contract and another when it ends.", UPDATE_EITHER]
    },
    [
      toland.step(1, "0–3 · Objective Raid (always the first track)", "objective-raid", "mercenaries", "hells-horses", {
        objectives: objectives("objective-raid").map(objective => objective.id === "grab-stuff" ? { ...objective, maxCount: 8, text: objective.text + " Each objective holds four components, for at most eight. At an empty site, only the first component scores." } : objective),
        special: [
          "Loot sites: the Defender rolls 1D6 for the site being raided and rerolls any already raided. Sites 2 and 6 are empty. One component from an empty site completes Grab the Stuff, and further ones score nothing.",
          "Box Canyon: interior hexes at Level 0 and below are underground tunnels. LOS and movement are blocked between Level 0 and anything higher. Level 0 hexes on the outer map edge are normal terrain and give access to the tunnels.",
          "In a tunnel: no indirect fire by or against the unit, no jumping, and no gaining elevation with VTOL or WiGE movement."
        ]
      }),
      toland.step(2, "4–5 · Pursuit", "pursuit", "hells-horses", "mercenaries", { provisional: [pursuitKeep(PURSUIT_STORY)] }),
      toland.step(3, "6–7 · Breakthrough", "breakthrough", "mercenaries", "hells-horses")
    ],
    { trackSelectorLabel: "Track Table result" });

  // WINDSOR --------------------------------------------------------------
  const windsor = contractBuilder({
    sourceName: "Shrapnel #22", pages: "pp. 174–179", terrain: "Grasslands",
    complications: {
      ...complications("", "Both sides use House Command (+1 in this article, not the usual +2).", [
        complication("1", "What Do We Have Here?", "Your techs find unguarded spare parts. Gain 200 SP."),
        complication("2", "Situational Awareness", "One of your MechWarriors gains 2 Edge."),
        noComplication("3"),
        complication("4", "Bridge Closure", "Your ’Mechs arrive disorganized. On Turns 1 and 2 they may only walk or jump."),
        complication("5", "Bad Batch of Canned Mushrooms", "One of your MechWarriors, chosen by your opponent, starts with −2 Edge."),
        complication("6", "Logistics Error", "Half of your BSP assets, rounded down, start the track with 1 Degradation."),
        complication("7+", "It’s the Fuzz!", "The Windsor Miliz is coming. At the end of each turn roll 1D6 and add the turn number. On 9+ the battle ends and both sides withdraw.", shared("windsor-fuzz"))
      ]),
      ref: "Shrapnel #22 pp. 177–178 · general procedure Draconis Reach p. 30",
      provisional: ["Bad Batch can take a MechWarrior below 0 Edge, because the usual rating here is 1. Treat 0 as the minimum."]
    },
    hires: [
      { ...hire("chandler-reller", "Chandler “Night Chanter” Reller", "Either side", "Enforcer III ENF-7D", "1,495", "Not listed", ["3", "5", "Not listed"], "100 SP per track, plus 100 SP for each ’Mech limb lost. He starts each track with one point of pilot damage."), edge: "3", abilities: "Armor Commander; Human TRO (1 Edge per use, Campaign Operations p. 76).", source: "Shrapnel #22 pp. 178–179" },
      { ...hire("derek-knoll", "Captain Derek Knoll", "Either side", "Gunsmith CH11-NG", "1,465", "Not listed", ["4", "4", "Not listed"], "150 SP per track. The opponent cannot salvage his ’Mech."), edge: "3", abilities: "Armor Commander; Tactical Genius (1 Edge per use, Campaign Operations p. 80).", source: "Shrapnel #22 p. 179" }
    ],
    hireNote: "The article does not say when these hires become available, so use the general rules in Draconis Reach pp. 29 and 32. The browser does not track payment.",
    support: [
      { id: "quikkscell-vehicles", title: "Quikkscell vehicles", association: "Quikkscell", details: ["Each track, buy one SRM or LRM Carrier and any number of base-variant Vedette, Manticore, and Bulldog BSP assets at half cost, rounded down.", "Quikkscell pays 30 SP for each one bought, for up to five (150 SP) per track per Scale.", "Every vehicle bought this way uses the Quikkscell Complications table."], source: "Shrapnel #22 pp. 175–176" },
      { id: "espionage-assets", title: "Employer assets and evidence tokens", association: "Espionage", details: ["Each track, buy one Skill 5 Maxim Hover Transport, Inner Sphere Battle Armor, and J. Edgar BSP asset (base variants) for a net cost of 20 BSP.", "When you destroy a Quikkscell BSP unit, place a token in its hex. Any of your units that moves through the hex may collect it.", "At the end of the contract, each collected token pays 100 SP if you won at least two tracks."], source: "Shrapnel #22 p. 176" }
    ],
    tables: [{ title: "Quikkscell Complications (1D6 each Initiative Phase, all discounted vehicles)", headers: ["Roll", "Result", "Effect this turn"], rows: [
      ["1", "Untimely Blue Screen", "After each asset moves, the opponent may turn it one hex side. Turrets lock, so assets fire only along the line of hexes directly ahead."],
      ["2", "No complication", "None."],
      ["3", "Experimental motive systems", "Roll 1D6 once. That is the maximum MP for every asset this turn. On a 6, every asset must try to move 6 MP straight ahead with no facing change, and is destroyed if it enters impassable terrain."],
      ["4", "Glitchy Enhanced Targeting", "Roll 2D6 and use the lower die as the units’ Skill in the Combat Phase."],
      ["5", "Weapon Stoppage", "Each asset with multiple damage groups rolls one fewer."],
      ["6", "Hey Guys, I Found a Button", "Each asset gains 2 MP."]
    ] }],
    special: [
      "Edge: every MechWarrior has an Edge rating of 1 and starts each track with that many tokens. Once during the contract, 60 SP raises a MechWarrior’s rating to 2. A token adds 1 to an attack roll just made, or forces a reroll on the Determining Critical Hits Table against one of your ’Mechs. Spend only one per attack or critical hit.",
      "Armor Commander: spend 1 Edge in the Initiative Phase so that all your BSP assets with T movement act in the regular Initiative Phase this turn, as if they were ’Mechs."
    ],
    provisional: ["The article gives BattleTech values only. For Alpha Strike, look up the PV and Skill of the hires and choose terrain to match the listed mapsheets."]
  });
  const WINDSOR_TWO_MAPS = "The article lists two mapsheets but does not say how many to use at each Scale. Use both at Scales 2–3, and choose one at Scale 1.";
  const windsorMaps = (mapRule, provisional = [WINDSOR_TWO_MAPS]) => ({ fixedMaps: true, mapRule, alphaStrike: "set up terrain to match the listed mapsheets.", provisional });
  const windsorStep = (sequence, label, trackId, extra) => windsor.step(sequence, label, trackId, "espionage", "quikkscell", extra);
  const windsorHotSpot = hotSpot("windsor", "Windsor", "Grasslands", "pp. 174–179",
    "Six tracks over four months, a follow-up to Mississauga. Espionage attacks in every track. Best at Scale 2 or higher; at Scale 1, play only one track a month.",
    [mercenary("quikkscell", "Quikkscell"), mercenary("espionage", "Espionage")],
    {
      summary: [
        contract("Quikkscell Garrison", "12099384-C", "Quikkscell, Inc.", "Garrison", "8 months", "Base Pay 110% (8) · Support 60% (4) · Transportation 0% (5) · Salvage 50% (8) · House Command (7)"),
        contract("Industrial Espionage, With Benefits", "12099834-D", "Redacted", "Raid", "4 months plus 2 of travel", "Base Pay 130% (11), or 100% while traveling · Support 60% (4) · Transportation 100% (9) · Salvage 100% (13) · House Command (7)")
      ],
      progression: [
        "Quikkscell travels in Months 1 and 8 and is idle in Months 2 and 3. Espionage travels in Months 3 and 8.",
        "Months 4 and 5 have one track each. Months 6 and 7 have two each, with no repairs between Track A and Track B.",
        "At Scale 1, limit play to one track a month. The article does not say which track to drop in Months 6 and 7."
      ],
      tables: [{ title: "Windsor merchants (1D6)", headers: ["Roll", "’Mech", "BV"], rows: [["1", "Valkyrie VLK-QS5", "774"], ["2", "Clint CLNT-6S", "1,334"], ["3", "Scorpion SCP-1BR", "1,473"], ["4", "Avatar AV1-OD", "1,475"], ["5", "Charger CGR-KMZ", "1,781"], ["6", "Goliath GOL-4S", "1,912"]] }],
      victory: ["The article does not name a contract winner. Espionage earns its token bonus by winning at least two tracks."],
      purchaseOptions: ["After each track, each player rolls 2D6: 7+ one ’Mech is for sale, 11+ two.", "A player who hired Chandler or Derek may spend 60 SP to teach a MechWarrior Armor Commander after the contract."]
    },
    [
      windsorStep(1, "Month 4 · Strike", "strike", windsorMaps("use Lakes and Open Terrain #3 (MapPack: Grasslands).")),
      windsorStep(2, "Month 5 · Objective Raid", "objective-raid", windsorMaps("use River CommCenter and Open Terrain #2 (MapPack: Grasslands).")),
      windsorStep(3, "Month 6, Track A · Defend", "defend", windsorMaps("use Lake Area and River Valley (Mercenaries). Treat Depth 1 water on River Valley as Depth 0.")),
      windsorStep(4, "Month 6, Track B · Meeting Engagement", "meeting-engagement", {
        ...windsorMaps("use Lunar Base (MapPack: Alien Worlds).", ["The article lists only one mapsheet for this track. Use it alone at every Scale."]),
        special: ["Optional: use the vacuum rules (Tactical Operations: Advanced Rules p. 52)."]
      }),
      windsorStep(5, "Month 7, Track A · Defend", "defend", windsorMaps("use Scattered Woods and Woodland (Mercenaries).")),
      windsorStep(6, "Month 7, Track B · Objective Raid", "objective-raid", { ...windsorMaps("use Business District and Plaza (MapPack: City)."), terrain: "Urban" })
    ],
    { source: "Shrapnel #22 pp. 174–179" });

  // WOTAN ----------------------------------------------------------------
  const wotan = contractBuilder({
    pages: "pp. 124–127", terrain: "Savannah",
    maps: mapTable("Wotan", [["Mines #1", MP_DESERT], ["Mines #2", MP_DESERT], ["Badlands #1", MP_DESERT], ["Badlands #2", MP_DESERT], ["Washout #1", MP_DESERT], ["Crystalline Canyon", MP_ALIEN]]),
    complications: complications("p. 126", "Vesper Marches uses Liaison Command (+1); Oberon uses Independent Command (+0).", [
      noComplication("1–3"),
      complication("4", "Exposed Support", "Add two cargo trucks to your force, outside Scale limits. Use the MASH truck asset, or the J-27 Ordnance Transport for Alpha Strike or Total Warfare. If your opponent destroys both, they score 100 bonus VP."),
      complication("5", "Blowing Sand", "Pulse and direct-fire energy attacks take a +1 target number modifier (AS: +1 to all weapon attacks). No VTOL or WiGE movement.", shared("wotan-sand")),
      complication("6", "Miners’ Interference", "After setup and before play, your opponent may move each of their units once using Walking or Cruising MP (AS: one ground move each)."),
      complication("7", "Paramilitary Ambush", "After setup, one of your units chosen at random is delayed and deploys on Turn 3."),
      complication("8+", "Roll Twice", "Roll twice and apply both effects.")
    ]),
    hires: [hire("eir", "Eir", "Eir Hansen · either side", "Crusader CRD-2R", "1,533", "37", ["4", "5", "4"], "75 SP per track, plus all repairs and rearming for the ’Mech.", "p. 127")]
  });
  const wotanTrucks = { id: "cargo-trucks", name: "Cargo Trucks (complication 4 only)", side: BOTH, vp: 100, text: "Bonus: destroy both cargo trucks that the Exposed Support complication added to your opponent’s force." };
  const wotanStep = (sequence, label, trackId, attacker, defender, extra = {}) => wotan.step(sequence, label, trackId, attacker, defender, { ...extra, objectives: [...objectives(trackId), wotanTrucks] });
  const wotanHotSpot = hotSpot("wotan", "Wotan", "Savannah", "pp. 124–127",
    "One track a month, up to four. Two successes in a row win the contract.",
    [mercenary("vesper-marches", "Vesper Marches"), mercenary("oberon", "Oberon")],
    {
      summary: [
        contract("Recovery of Military-Industrial Equipment", "900413N", "GrummanCRI", "Expedition", "6 months", "Base Pay 120% (9) · Straight Support 100% (6) · Transportation 100% (9) · Exchange Salvage (3) · Liaison Command (8)"),
        contract("Raid on Mining Equipment Storage Site", "7176473M", "New Oberon Confederation", "Raid", "6 months", "Base Pay 70% (4) · Straight Support 100% (6) · Transportation 0% (5) · Salvage 100% (13) · Independent Command (11)")
      ],
      progression: ["Each month roll 1D6 for the track. Subtract 1 if Oberon completed the last track, or add 1 if Vesper Marches did."],
      tables: [{ title: "Wotan Scrapper Random Allocation (1D6)", headers: ["Roll", "’Mech", "BV", "PV"], rows: [["1", "Ymir BWP-2B", "1,289", "36"], ["2", "Centurion CN9-D", "1,130", "28"], ["3", "Gladiator GLD-1R", "1,027", "27"], ["4", "Conjurer", "1,813", "35"], ["5", "Black Lanner Prime", "2,268", "47"], ["6", "Black Hawk (Nova) I", "2,224", "42"]] }, UPDATE_TABLES.mercenary],
      victory: ["A player who successfully completes two tracks in a row wins. If that takes only two months, there is no third-month track. The source names no winner if that never happens."],
      purchaseOptions: ["Each month a player may pay the scrappers 1,200 SP for one ’Mech. Roll on the table; the result cannot be refused.", UPDATE_EITHER]
    },
    [
      wotanStep(1, "0–1 · Objective Raid", "objective-raid", "oberon", "vesper-marches"),
      wotanStep(2, "2–3 · Breakthrough", "breakthrough", "oberon", "vesper-marches"),
      wotanStep(3, "4–5 · Pursuit", "pursuit", "vesper-marches", "oberon", { provisional: [pursuitKeep(PURSUIT_STORY)] }),
      wotanStep(4, "6–7 · Retreat", "retreat", "vesper-marches", "oberon")
    ],
    { trackSelectorLabel: "Track Table result" });

  // ACT OF PIRACY --------------------------------------------------------
  const piracy = contractBuilder({
    pages: "pp. 128–130", terrain: "the attacked system’s terrain",
    complications: complications("p. 129", "Roll once for the whole track, not once per player.", [
      noComplication("1–3"),
      complication("4", "Minefields", "Each player may place two Minefield Supports within 3 hexes (AS: 5 inches) of the map’s center line. This overrides the Objective Raid limit on Attacker minefields.", shared("hinterlands-piracy-mines")),
      complication("5", "Stumbling Contact", "Only half of each player’s units, rounded up, deploy on Turn 1. The rest may enter on Turn 2.", shared("hinterlands-piracy-contact")),
      complication("6", "Torrential Downpour", "All clear, Depth 0 water hexes become mud. If there are fewer than six, each player may pick three hexes to reach at least six (AS: the opposing player may place two 6-inch AOE mud templates). Mud costs +1 MP per hex and forces a Piloting Skill Roll to enter; all such rolls in mud take +1. AS units may bog down (AS:CE p. 60).", shared("hinterlands-piracy-mud"))
    ], { sharedSingle: true, singleResult: true })
  });
  const militia = faction => ({ law: [{ value: "militia", label: "Local militia · " + faction, faction }, { value: "mercenary", label: "Mercenary", faction: MERCENARY }] });
  const piracyStep = (sequence, name, loot, faction, terrainKey, rules = [], provisional = []) => ({
    ...piracy.step(sequence, sequence + " · " + name + " (" + TERRAIN[terrainKey].title.split(" · ")[0] + ")", "objective-raid", "pirates", "law", {
      terrain: TERRAIN[terrainKey].title.split(" · ")[0], maps: TERRAIN[terrainKey],
      special: ["Loot: " + loot + ".", ...rules], provisional
    }),
    opforChoices: militia(faction)
  });
  const piracyHotSpot = hotSpot("hinterlands-act-of-piracy", "Act of Piracy (Hinterlands)", "Random", "pp. 128–130",
    "One Objective Raid. The Law and the Pirates each roll 1D6 for a system; choose the one the Pirates attack. If the Law is guarding a different system, it plays a generated local militia instead of its own command.",
    [mercenary("pirates", "Pirates"), mercenary("law", "The Law")],
    {
      summary: [
        contract("Act of Piracy", "N/A", "No employer", "Piracy", "3 months", "Base Pay 0% (0) · Support 0% (0) · Transportation 0% (0) · Salvage 100% (11) · Independent Command (11)"),
        contract("Garrison", "0000015", "Local government", "Garrison", "3 months", "Base Pay 100% (7) · Support 0% (1) · Transportation 100% (9) · Salvage 30% (6) · Independent Command (11)")
      ],
      progression: [
        "Month 1 is travel, Month 2 is the raid, and Month 3 is the getaway.",
        "If the systems differ, the Law plays the local militia (Militia and Garrison force types). It earns half its Base Pay as a bonus, cannot claim salvage, and risks none of its own units.",
        "Piracy terms cannot be negotiated and pay no Base Pay or combat bonus."
      ],
      tables: [
        { title: "Attacked system (1D6)", headers: ["Roll", "System", "Loot", "Local militia"], rows: [["1", "Graus (Urban)", "Holovids", "Clan Jade Falcon"], ["2", "Graceland (Mountains)", "Pay train", "Lyran Commonwealth"], ["3", "Dell (Urban)", "Bank vault", "Clan Hell’s Horses"], ["4", "Denizli (Desert)", "Gemstones", "Clan Jade Falcon"], ["5", "Apollo (Urban)", "Machinery", "Clan Hell’s Horses"], ["6", "Yeguas (Savannah)", "Horses", "Lyran Commonwealth"]] },
        { title: "Piracy Payment (1D6; +1 for Dell or Graceland)", headers: ["Roll", "SP per component"], rows: [["1", "250"], ["2", "300"], ["3", "400"], ["4", "500"], ["5", "550"], ["6", "600"], ["7", "650"]] }, UPDATE_TABLES.seaFox],
      victory: ["Whoever successfully completes the track wins the contract."],
      purchaseOptions: ["Each month roll 2D6: 7+ one ’Mech is for sale, 11+ two. Roll on the Sea Fox table (Hinterlands p. 70).", UPDATE_MONTHLY]
    },
    [
      piracyStep(1, "Graus", "holovids", "Clan Jade Falcon", "urban"),
      piracyStep(2, "Graceland", "a pay train", "Lyran Commonwealth", "mountains", [
        "Pay train: lay a rail track along the length of the map, at least 18 hexes (AS: 36 inches). The train is the objective. It enters on Turn 2 from the edge the Attacker chooses and moves 6 hexes (AS: 12 inches) each turn after all other units.",
        "If the train touches a unit it charges automatically for six 5-point clusters (AS: 3 damage). If that destroys the unit, the train moves on next turn at half MV. If not, the train derails and stops for the rest of the game."
      ], ["The source makes the train the objective. It replaces the two objective buildings here, and components are taken from it under the normal Objective Raid rules."]),
      piracyStep(3, "Dell", "a bank vault", "Clan Hell’s Horses", "urban", ["Vault: destroy the CF 30 vault door (AS: CF 5) before hauling anything off."]),
      piracyStep(4, "Denizli", "gemstones", "Clan Jade Falcon", "desert", ["Gemstones: each turn a unit tries to grab components, it must first roll 7+ on 2D6 to find them. Each unit can carry twice as many components as normal."]),
      piracyStep(5, "Apollo", "machinery", "Clan Hell’s Horses", "urban"),
      piracyStep(6, "Yeguas", "horses", "Lyran Commonwealth", "savannah", ["Horses: a unit carrying them may not move more than half its MV or 8 inches, whichever is slower, without destroying the cargo."], ["BattleTech: the source gives this limit in Alpha Strike terms only. Use half the unit’s movement or 4 hexes, whichever is slower, as for Hazelhurst in Draconis Reach."])
    ],
    { trackSelectorLabel: "Attacked system" });

  return [alyinaHotSpot, aposticaHotSpot, benfledHotSpot, chaharHotSpot, esterosHotSpot, evcilerHotSpot, krievciHotSpot, mississaugaHotSpot, mkurangaHotSpot, mogyorodHotSpot, summitHotSpot, tolandHotSpot, windsorHotSpot, wotanHotSpot, piracyHotSpot];
}
