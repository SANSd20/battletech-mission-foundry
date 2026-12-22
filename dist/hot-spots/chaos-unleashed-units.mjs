// ’Mech assignment tables for the Chaos Unleashed opposition, from Field Manual: Updates.
// Draconis Reach p. 40 uses a setting’s own tables to replace the ’Mechs in an opposing force.
// Each row is one 2D6 result (2 to 12) across Light, Medium, Heavy, and Assault. Weights are left out,
// and plain misprints in model codes are corrected (see docs/rules/chaos-unleashed-interpretations.md).

const column = (label, page, rows) => ({
  title: label + " (2D6) · Field Manual: Updates p. " + page,
  headers: ["2D6", "Light", "Medium", "Heavy", "Assault"],
  rows: rows.map((row, index) => [String(index + 2), ...row])
});

export const CHAOS_UNLEASHED_MECH_TABLES = Object.freeze({
  "federated-suns-a": column("Federated Suns, column A", 225, [
    ["VLK-QD1 Valkyrie", "FS9-OF Firestarter", "TDR-9NAIS Thunderbolt", "TLR1-0 Templar"],
    ["NTK-2Q Night Hawk", "CN10-B Centurion", "CTS-6Y Cestus", "TLR1-0 Templar"],
    ["GRM-01C Garm", "STH-1D Stealth", "MAD-5T Marauder", "NSR-9FC Nightstar"],
    ["BZK-F3 Hollander", "HBK-5P Hunchback", "JM7-D JagerMech", "SGT-8R Sagittaire"],
    ["SDR-9K Venom", "BJ2-OD Blackjack", "JM7-F JagerMech", "DVS-2 Devastator"],
    ["RTX1-OA Raptor", "ENF-6T Enforcer III", "FLC-8R Falconer", "NSR-9J Nightstar"],
    ["JVN-11D Javelin", "FS9-OB Firestarter", "PTR-4D Penetrator", "GUN-1ERD Gunslinger"],
    ["OW-1C Owens", "SHD-5D Shadow Hawk", "MDG-2A Rakshasa", "TLR1-0 Templar"],
    ["WLF-2 Wolfhound", "BJ2-OF Blackjack", "BL-12-KNT Black Knight", "LGB-12C Longbow"],
    ["JA-KL-55 Jackal", "ENF-6M Enforcer III", "HEL-3D Helios", "MAD-4S Marauder II"],
    ["WLF-3S Wolfhound", "NGS-5T Nightsky", "PTR-6S Penetrator", "Mad Cat Mk II"]
  ]),
  "federated-suns-c": column("Federated Suns, column C", 225, [
    ["OSR-4D Osiris", "HSN-8E Hellspawn", "WR-DG-02FC War Dog", "GOL-5D Goliath"],
    ["RVN-3L Raven", "STN-4D Sentinel", "FLC-8R Falconer", "GUN-1ERD Gunslinger"],
    ["WLF-2 Wolfhound", "PXH-6D Phoenix Hawk", "GLT-8D Guillotine", "AWS-9M Awesome"],
    ["ALM-7D Fireball", "WVR-8D Wolverine", "MAD-5D Marauder", "ZEU-9S Zeus"],
    ["VLK-QD1 Valkyrie", "HSN-7D Hellspawn", "CES-3R Caesar", "BLR-3S BattleMaster"],
    ["JVN-11D Javelin", "ENF-5D Enforcer", "RFL-8D Rifleman", "AS7-S Atlas"],
    ["FS9-S1 Firestarter", "TBT-7M Trebuchet", "TDR-7SE Thunderbolt", "VTR-9K Victor"],
    ["BH-K305 Battle Hawk", "STH-1D Stealth", "CTF-3D Cataphract", "BNC-3S Banshee"],
    ["DRT-4S Dart", "HBK-5P Hunchback", "ON2-M Orion", "LGB-12C Longbow"],
    ["BZK-F3 Hollander", "SHD-5D Shadow Hawk", "JM6-D3 JagerMech III", "DVS-2 Devastator"],
    ["SCB-9A Scarabus", "TBT-7K Trebuchet", "CTS-6Y Cestus", "NSR-9J Nightstar"]
  ]),
  "lyran-f": column("Lyran Alliance, column F", 227, [
    ["WLF-1 Wolfhound", "ASN-21 Assassin", "CRD-5S Crusader", "HGN-732 Highlander"],
    ["SDR-5V Spider", "CLNT-2-3T Clint", "CTF-3D Cataphract", "STK-3F Stalker"],
    ["PNT-9R Panther", "VL-2T Vulcan", "WHM-6R Warhammer", "VTR-6S Victor"],
    ["FS9-H Firestarter", "SHD-2H Shadow Hawk", "TDR-5S Thunderbolt", "AWS-8Q Awesome"],
    ["LCT-1V Locust", "GRF-1S Griffin", "GHR-5H Grasshopper", "BLR-1S BattleMaster"],
    ["COM-2D Commando", "WVR-6R Wolverine", "MAD-3R Marauder", "BNC-3E Banshee"],
    ["STG-3R Stinger", "HCT-3F Hatchetman", "ARC-2R Archer", "ZEU-6S Zeus"],
    ["WSP-1A Wasp", "BJ-1 Blackjack", "CRD-3R Crusader", "AS7-S Atlas"],
    ["JR7-D Jenner", "PXH-1 Phoenix Hawk", "RFL-3N Rifleman", "CP-10Z Cyclops"],
    ["JVN-10N Javelin", "CN9-A Centurion", "ON1-K Orion", "ZEU-9S Zeus"],
    ["COM-5S Commando", "VL-5S Vulcan", "QKD-4G Quickdraw", "LGB-7V Longbow"]
  ]),
  "draconis-a": column("Draconis Combine, column A", 224, [
    ["Locust IIC", "DMO-1K Daimyo", "Cauldron-Born", "BLR-CM Battle Master"],
    ["SDR-9K Venom", "WVR-8C Wolverine", "SJA-7D Shugenja", "NG-C3A Naginata"],
    ["HM-1 Hitman", "WFT-1 Wolf Trap", "DGR-3F Dragon Fire", "GUN-1ERD Gunslinger"],
    ["JR7-K Jenner", "BSN-3K Bishamon", "CRD-8K Crusader", "MR-V2 Cerberus"],
    ["OW-1 Owens", "BJ2-O Blackjack", "BHKU-O Black Hawk KU", "MAL-1R Mauler"],
    ["PNT-10K Panther", "SR1-O Strider", "DRG-5K Grand Dragon", "HTM-27T Hatamoto-Chi"],
    ["RTX1-O Raptor", "WVR-8K Wolverine", "AV1-O Avatar", "SD1-O Sunder"],
    ["JVN-10P Javelin", "FS9-O Firestarter", "NDA-1K No-Dachi", "BLR-K3 Battle Master"],
    ["KBO-7A Kabuto", "KIM-2A Komodo", "MTR-5K Maelstrom", "AKU-1X Akuma"],
    ["SDR-7M Spider", "LNX-9C Lynx", "NDA-1KO No-Dachi", "TSH-7S Tai-sho"],
    ["Koshi Prime", "Ryoken Prime", "NJT-2 Ninja-To", "Daishi Prime"]
  ]),
  "draconis-f": column("Draconis Combine, column F", 224, [
    ["UM-R60 UrbanMech", "CDA-2A Cicada", "ARC-2R Archer", "BLR-1G BattleMaster"],
    ["FS9-H Firestarter", "SCP-1N Scorpion", "CRD-3K Crusader", "GOL-1H Goliath"],
    ["PNT-9R Panther", "PXH-1 Phoenix Hawk", "CPLT-C1 Catapult", "STK-3F Stalker"],
    ["JVN-10N Javelin", "VL-2T Vulcan", "RFL-5N Rifleman", "VTR-9B Victor"],
    ["LCT-1V Locust", "SHD-2H Shadow Hawk", "WHM-6R Warhammer", "BNC-3E Banshee"],
    ["PNT-9R Panther", "WTH-1 Whitworth", "JM6-S JagerMech", "CGR-1A1 Charger"],
    ["STG-3R Stinger", "HBK-4G Hunchback", "GHR-5H Grasshopper", "CGR-1A1 Charger"],
    ["WSP-1K Wasp", "TBT-5N Trebuchet", "QKD-4G Quickdraw", "CGR-1A1 Charger"],
    ["WSP-1A Wasp", "GRF-1N Griffin", "QKD-4H Quickdraw", "AS7-D Atlas"],
    ["JR7-D Jenner", "WVR-6R Wolverine", "QKD-5A Quickdraw", "AWS-8Q Awesome"],
    ["SDR-5K Spider", "WVR-6K Wolverine", "WHM-6K Warhammer", "LGB-0W Longbow"]
  ]),
  "jade-falcon": column("Clan Jade Falcon, front line", 207, [
    ["Hellion Prime", "Ice Ferret Prime", "Linebacker Prime", "Gargoyle Prime"],
    ["Cougar Prime", "Viper B", "Mad Dog C", "Executioner A"],
    ["Adder A", "Viper C", "Mad Dog Prime", "Executioner Prime"],
    ["Adder Prime", "Nova D", "Hellbringer B", "Turkina B"],
    ["Kit Fox D", "Nova Prime", "Summoner Prime", "Turkina Prime"],
    ["Kit Fox Prime", "Stormcrow Prime", "Summoner D", "Warhawk Prime"],
    ["Fire Moth Prime", "Black Lanner Prime", "Hellbringer Prime", "Warhawk B"],
    ["Fire Moth A", "Stormcrow A", "Night Gyr Prime", "Dire Wolf Prime"],
    ["Fire Falcon A", "Black Lanner C", "Timber Wolf A", "Dire Wolf A"],
    ["Mist Lynx D", "Grendel Prime", "Summoner B", "Naga Prime"],
    ["Fire Falcon Prime", "Phantom Prime", "Night Gyr A", "Mad Cat II"]
  ]),
  "nova-cat": column("Clan Nova Cat, front line", 223, [
    ["AF1 Arctic Fox", "Nova Prime", "Timber Wolf Prime", "Turkina B"],
    ["Fire Falcon Prime", "Stormcrow C", "Nova Cat A", "Dire Wolf B"],
    ["Hellion Prime", "Huntsman B", "Summoner D", "Executioner A"],
    ["AF1A Arctic Fox", "Shadow Cat A", "Timber Wolf A", "Gargoyle A"],
    ["Hellion A", "Stormcrow Prime", "Nova Cat A", "Warhawk Prime"],
    ["Fire Falcon A", "Huntsman A", "Nova Cat Prime", "Warhawk B"],
    ["Hellion B", "Huntsman Prime", "Nova Cat C", "Kingfisher C"],
    ["AF1B Arctic Fox", "Shadow Cat Prime", "Nova Cat D", "Executioner D"],
    ["Hellion C", "Huntsman D", "Nova Cat E", "Kingfisher Prime"],
    ["Fire Falcon B", "Stormcrow H", "Timber Wolf D", "Warhawk C"],
    ["Hellion C", "Pouncer D", "Timber Wolf B", "Dire Wolf A"]
  ]),
  "mercenary-b": column("Mercenaries, column B", 228, [
    ["C-SK1 Cossack", "NGS-5S Nightsky", "MDG-1A Rakshasa", "HGN-732 Highlander"],
    ["NTK-2Q Night Hawk", "STY-3D Starslayer", "FLC-8R Falconer", "TDK-7X Thunder Hawk"],
    ["TLN-5W Talon", "BSW-S2 Bushwacker", "GAL-1GLS Gallowglas", "CP-11-G Cyclops"],
    ["DRT-3S Dart", "STY-3C Starslayer", "ANV-3M Anvil", "DVS-2 Devastator"],
    ["ZPH-1A Tarantula", "APL-1M Apollo", "WHM-7M Warhammer", "GUN-1ERD Gunslinger"],
    ["BH-K305 Battle Hawk", "CLN-7W Chameleon", "TDR-9SE Thunderbolt", "AWS-9Q Awesome"],
    ["JA-KL-1532 Jackal", "KW1-LH3 Lineholder", "PTR-4D Penetrator", "STK-5S Stalker"],
    ["HMR-3M Hammer", "CN10-B Centurion", "QKD-8K Quickdraw", "MR-V2 Cerberus"],
    ["WLF-2 Wolfhound", "SNT-04 Sentry", "MAD-9M Marauder", "LGB-12C Longbow"],
    ["BZK-F3 Hollander", "LNX-9Q Lynx", "GAL-2GLS Gallowglas", "NSR-9J Nightstar"],
    ["SCB-9A Scarabus", "BJ2-O Blackjack", "BNDR-01A Bandersnatch", "PPR-5S Salamander"]
  ]),
  "mercenary-c": column("Mercenaries, column C", 228, [
    ["ZPH-1A Tarantula", "NGS-4S Nightsky", "GAL-2GLS Gallowglas", "PPR-5S Salamander"],
    ["BH-K305 Battle Hawk", "TR1 Wraith", "HRC-LS-9000 Hercules", "GUN-1ERD Gunslinger"],
    ["SDR-7M Spider", "STH-1D Stealth", "WR-DG-02FC War Dog", "STK-5S Stalker"],
    ["PNT-10K Panther", "APL-1M Apollo", "TDR-7SE Thunderbolt", "LGB-7Q Longbow"],
    ["FS9-S Firestarter", "WCT-4M Watchman", "AXM-1N Axman", "VTR-9K Victor"],
    ["JVN-10F Javelin", "CLN-7W Chameleon", "WHM-7M Warhammer", "AS7-S Atlas"],
    ["COM-5S Commando", "KW1-LH3 Lineholder", "GHR-6K Grasshopper", "AWS-9Q Awesome"],
    ["WLF-2 Wolfhound", "BJ-2 Blackjack", "GAL-1GLS Gallowglas", "BLR-3M BattleMaster"],
    ["UM-R63 UrbanMech", "HUR-WO-R4L Huron Warrior", "PTR-4D Penetrator", "BNC-3S Banshee"],
    ["JA-KL-1532 Jackal", "KIM-2 Komodo", "TMP-3M Tempest", "MR-V2 Cerberus"],
    ["BZK-F3 Hollander", "BSW-X1 Bushwacker", "MTR-5K Maelstrom", "T-IT-N10M Grand Titan"]
  ]),
  "mercenary-d": column("Mercenaries, column D", 228, [
    ["MCY-98 Mercury", "TBT-7M Trebuchet", "TDR-7SE Thunderbolt", "AWS-9M Awesome"],
    ["SDR-7M Spider", "GRF-3M Griffin", "MAD-5D Marauder", "BNC-5S Banshee"],
    ["UM-R63 UrbanMech", "SHD-2K Shadow Hawk", "GHR-6K Grasshopper", "CP-11-G Cyclops"],
    ["WSP-1S Wasp", "VND-3L Vindicator", "TDR-9S Thunderbolt", "LGB-7Q Longbow"],
    ["JVN-10F Javelin", "HBK-5N Hunchback", "QKD-5M Quickdraw", "ZEU-9S Zeus"],
    ["STG-3G Stinger", "PXH-1D Phoenix Hawk", "ARC-4M Archer", "VTR-9K Victor"],
    ["LCT-1E Locust", "WTH-2 Whitworth", "WHM-7M Warhammer", "AS7-S Atlas"],
    ["COM-3A Commando", "BJ-2 Blackjack", "ON2-M Orion", "CGR-SB Charger"],
    ["FS9-S Firestarter", "HCT-3F Hatchetman", "GHR-5N Grasshopper", "STK-5M Stalker"],
    ["OTT-7J Ostscout", "WVR-10D Wolverine", "MAD-9M Marauder", "AWS-9Q Awesome"],
    ["MON-67 Mongoose", "WCT-4M Watchman", "AXM-1N Axman", "HTM-27T Hatamoto-Chi"]
  ]),
  "blake-a": column("Word of Blake, column A", 220, [
    ["HSR-500-D Hussar", "HER-5C Hermes", "P1 Perseus", "BLR-5M BattleMaster"],
    ["HSR-400-D Hussar", "BJ2-O Blackjack", "MAD-5L Marauder", "VQR-2B Vanquisher"],
    ["RDS-2A Red Shift", "CRB-30 Crab", "CHP-3P Champion", "LGC-01 Legacy"],
    ["MON-76 Mongoose", "BLF-21 Blue Flame", "EXT-5E Exterminator", "T-IT-N10M Grand Titan"],
    ["MCY-102 Mercury", "RJN101-C Raijin", "WHF-3B White Flame", "HGN-736 Highlander"],
    ["GUR-2G Gurkha", "INI-02 Initiate", "TYM-1A Toyama", "CRK-5003-1 Crockett"],
    ["MCY-97 Mercury", "LGH-4W Lightray", "TDR-9M Thunderbolt", "VQR-2A Vanquisher"],
    ["LCT-5M Locust", "GRF-6CS Griffin", "BL-9-KNT Black Knight", "THG-12E Thug"],
    ["NXS1-B Nexus", "SHD-7CS Shadow Hawk", "BMB-14C Bombardier", "GRN-D-01 Grand Crusader"],
    ["ZPH-1A Tarantula", "BCN-3R Buccaneer", "CRD-7L Crusader", "KGC-005 King Crab"],
    ["OTT-9CS Ostscout", "WVE-10N Wyvern", "RFL-7M Rifleman", "LGC-02 Legacy"]
  ]),
  "blake-b": column("Word of Blake, column B", 220, [
    ["JA-KL-1532 Jackal", "BCN-3R Buccaneer", "ST-8A Shootist", "ALB-3U Albatross"],
    ["NXS1-A Nexus", "KTO-21 Kintaro", "ARC-8M Archer", "GRN-D-01 Grand Crusader"],
    ["STG-5R Stinger", "STN-3L Sentinel", "BL-6-KNT Black Knight", "KGC-000 King Crab"],
    ["MCY-99 Mercury", "HUR-WO-R4L Huron Warrior", "TMP-3M Tempest", "AWS-9M Awesome"],
    ["MON-66 Mongoose", "GRM-R-PR29 Grim Reaper", "ON1-M Orion", "THG-11E Thug"],
    ["HER-3S Hermes", "CRB-27 Crab", "CRD-5M Crusader", "HGN-732 Highlander"],
    ["THE-N Thorn", "CDA-3M Cicada", "CHP-1N Champion", "STK-5M Stalker"],
    ["SDR-7M Spider", "RJN101-A Raijin", "MAD-5M Marauder", "CRK-5003-1 Crockett"],
    ["LCT-3M Locust", "TR1 Wraith", "GLT-3N Guillotine", "LGB-7Q Longbow"],
    ["WSP-3L Wasp", "GRF-3M Griffin", "WHM-7M Warhammer", "MR-5V Cerberus"],
    ["HSR-200-D Hussar", "WVE-9N Wyvern", "WR-DG-02FC War Dog", "KGC-001 King Crab"]
  ]),
  "canopus-a": column("Magistracy of Canopus, column A", 229, [
    ["WSP-3L Wasp", "PXH-4L Phoenix Hawk", "TSG-9H Ti Ts’ang", "Y-H9G Yu Huang"],
    ["STG-6L Stinger", "VND-4L Vindicator", "HRC-LS-9000 Hercules", "BNC-3M Banshee"],
    ["EGL-2M Eagle", "HER-5S Hermes II", "GAL-1GLS Gallowglas", "LGB-7Q Longbow"],
    ["ABS-3L Anubis", "HUR-R4L Huron Warrior", "ON1-M Orion", "VTR-9K Victor"],
    ["ZPH-1A Tarantula", "HBK-5N Hunchback", "THR-1L Thunder", "STK-5M Stalker"],
    ["SDR-7M Spider", "MHL-2L Marshal", "CTF-3L Cataphract", "AWS-9Q Awesome"],
    ["JVN-10P Javelin", "SNK-1V Snake", "GHR-5J Grasshopper", "AWS-9M Awesome"],
    ["ABS-3R Anubis", "BJ2-OD Blackjack", "WR-DG-02-FC War Dog", "AS7-D Atlas"],
    ["LCT-5V Locust", "TR1 Wraith", "CTF-3D Cataphract", "CP-11-G Cyclops"],
    ["RVN-3L Raven", "MS1-O Men Shen", "JN-G8A Jinggau", "T-IT-N10M Grand Titan"],
    ["RTX1-O Raptor", "SHD-7M Shadow Hawk", "OSR-4L Ostroc", "PLG-3Z Pillager"]
  ]),
  "capellan-a": column("Capellan Confederation, column A", 206, [
    ["ABS-3T Anubis", "APL-1M Apollo", "HEL-C Helios", "MR-V2 Cerberus"],
    ["STG-6L Stinger", "SHD-7M Shadow Hawk", "WHM-4L Warhammer", "LGB-12C Longbow"],
    ["STG-6L Stinger", "SYU-2B Sha Yu", "LHU-3B Lao Hu", "LGB-12C Longbow"],
    ["JA-KL-1532 Jackal", "BJ2-O Blackjack", "JN-G8A Jinggau", "STK-5M Stalker"],
    ["RVN-3L Raven", "HUR-R4L Huron Warrior", "CPLT-C5 Catapult", "STC-2D Striker"],
    ["RVN-3L Raven", "MS1-O Men Shen", "CTF-3L Cataphract", "EMP-6A Emperor"],
    ["OW-1 Owens", "VND-4L Vindicator", "THR-1L Thunder", "PLG-3Z Pillager"],
    ["D9-G9 Duan Gung", "SNK-1V Snake", "TSG-9H Ti Ts’ang", "Y-H9G Yu Huang"],
    ["MCY-98 Mercury", "VND-4L Vindicator", "ARC-7L Archer", "Y-H10G Yu Huang"],
    ["WSP-3L Wasp", "PXH-4L Phoenix Hawk", "TSG-9J Ti Ts’ang", "CP-11-A Cyclops"],
    ["WSP-3L Wasp", "PXH-4L Phoenix Hawk", "MAD-5L Marauder", "PLG-4Z Pillager"]
  ])
});
