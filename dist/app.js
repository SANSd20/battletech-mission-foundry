const MISSIONS=[
{name:'Ambush',group:'first',pages:'pp. 213–214',comp:'restricted',note:'Reroll Random Duration',duration:'Unlimited',setup:'The side that chooses their home edge is the Defender. The map-selecting side is the Attacker.',objectives:'None.',deployment:'Defender uses standard deployment. Attacker splits units into two even groups and deploys one group from each short edge. A ’Mech-only group may use Combat Drop. Attacker automatically wins Initiative for the first two turns.',victory:'The last side with a non-crippled unit left is the victor.',decisions:['Roll off to choose maps; the loser chooses home edge.','Attacker divides its force into two groups and chooses whether to use Combat Drop for a ’Mech-only group.'],refs:'pp. 213–214'},
{name:'Annihilation',group:'first',pages:'pp. 214–215',comp:'master',note:'Reroll Random Duration; then roll 1D6 for an additional Master Complication on 4+. Reroll duplicates, Random Duration, and a second Edge/Fog of War type.',duration:'Unlimited',setup:'Standard.',objectives:'None.',deployment:'Roll 1D6: 1–2 uses standard deployment; 3–6 deploys from the short edges instead of the long edges.',victory:'The last side with a non-crippled unit left is the victor.',decisions:['Roll for deployment edge orientation after complications.'],refs:'pp. 213–215'},
{name:'Dominate',group:'first',pages:'p. 215',comp:'restricted',note:'Reroll Random Duration',duration:'8 turns',setup:'Standard, but both sides must choose home edges from the short edges.',objectives:'None.',deployment:'Standard deployment.',victory:'Unit Victory Points. A side may move units off the battlefield via the opponent’s home edge on Turn 6 or later; remove each such unit and score its Unit VP value.',decisions:['Both players choose short-edge home edges during setup.'],refs:'pp. 213, 215, 227'},
{name:'Extraction',group:'first',pages:'p. 215',comp:'restricted',note:'',duration:'8 turns unless Random Duration',setup:'The map-selecting side is the Attacker; the home-edge-selecting side is the Defender. Forbidden maps: Box Canyon (paper), Crystalline Canyon (all versions).',objectives:'None.',deployment:'The Defender divides their units into two groups as evenly as possible and assigns any odd unit to either group. The Attacker chooses one group. The Defender deploys that group in legal hexes within two hexes of Hex 1509, using Hex 1509 on the left mapsheet when playing on two separate mapsheets. For each unit, use only hexes it can legally reach from its own home edge with its available movement modes and MP. Fill the legal initial deployment area before placing excess units in legal adjacent hexes. The remaining Defender units enter from their home edge on Turn 1 using standard deployment. The Attacker uses standard deployment. If Battlefield Support is in use, the Attacker cannot place emplacements, minefields or artillery pre-designated hexes within two hexes of Hex 1509.',terrain:'If Hex 1509 itself is unsuitable, use the otherwise legal surrounding deployment hexes within two hexes of the fixed reference. If the entire initial deployment area is unusable, resolve placement with the other players outside the app. The deployment reference and Battlefield Support exclusion remain centered on Hex 1509. No alternate placement procedure is specified (p. 215).',victory:'Unit Victory Points.',decisions:['Choose legal maps, then select and deploy a Defender group using the deployment rules below.','If BFS is used, keep restricted Asset placement clear.'],refs:'pp. 213, 215, 227'},
{name:'Focal Point',group:'first',pages:'p. 216',comp:'restricted',note:'',duration:'8 turns unless Random Duration',setup:'Standard. Forbidden maps: Box Canyon (paper), Crystalline Canyon (all versions).',objectives:'Place one objective counter on Hex 1509, using Hex 1509 on the left mapsheet when playing on two separate mapsheets. It has a control radius of two hexes and no objective variants.',deployment:'Standard deployment.',terrain:'The counter must be reachable by ’Mechs using ground movement from all home edges or deployment zones. Exclude terrain that damages or instantly destroys units. If Hex 1509 cannot legally hold the counter, place it in the nearest legal hex. If several legal hexes are equally near, the placing player chooses. If all players agree that the required location would impede fair or enjoyable play, use the nearest legal hex everyone agrees on (p. 231).',victory:'The controller, if any, receives 3 Victory Points in the End Phase of each turn.',decisions:['Choose a legal map and place the objective counter using the objective and terrain rules below.'],refs:'pp. 213, 216, 231–232'},
{name:'General Melee',group:'first',pages:'p. 216',comp:'restricted',note:'Fog of War is automatically active with the Thicker Fog variant.',duration:'8 turns',setup:'Standard.',objectives:'None.',deployment:'Forces do not move onto the battlefield. Each player has a deployment zone. Alternate placing Fog of War counters 6–7 hexes from each home edge (rows -07/-08 and -11/-12). Reveal and replace all counters before Turn 1.',victory:'Unit Victory Points.',decisions:['Set deployment zones and place/reveal Fog of War counters; use the automatic Thicker Fog variant.'],refs:'pp. 213, 216, 229'},
{name:'Control the Field',group:'second',pages:'pp. 214–215',comp:'master',note:'',duration:'8 turns unless Random Duration',setup:'Standard.',objectives:'Roll 1D6: 1–4 standard placement, 5–6 hidden placement. Place four counters, two per side, with one on each mapsheet/area. Apply column and 5-hex-from-home-edge restrictions. Roll control radius: 1–2 = 0, 3–5 = 1, 6 = 2 hexes. No variants.',deployment:'Standard deployment.',victory:'If a side controls at least one friendly and one enemy counter, it gains 1 VP in the End Phase, cumulative up to 2 VP per turn.',decisions:['Resolve standard vs hidden objective placement and alternate placement between sides.','Choose legal objective hexes and record hidden positions if applicable.'],refs:'pp. 214, 227, 232'},
{name:'Hold the Line',group:'second',pages:'p. 216',comp:'master',note:'',duration:'8 turns unless Random Duration',setup:'Standard.',objectives:'Place three counters: one exactly 7 hexes from the map-selecting side’s home edge; one 7–10 hexes from the other side’s edge; then one more using the first rule. Each is 8–12 hexes from any other. Roll one radius for all: 1–2 = 0, 3–5 = 1, 6 = 2. No variants.',deployment:'Standard deployment.',victory:'Control two of three counters: 1 VP in the End Phase. Control all three: 2 VP.',decisions:['Alternate placement as specified, starting with the map-selecting side.','Choose legal locations and resolve the shared control-radius roll.'],refs:'pp. 213, 216, 232'},
{name:'Objective Raid',group:'second',pages:'p. 217',comp:'master',note:'',duration:'8 turns unless Random Duration',setup:'Standard.',objectives:'Roll 1D6+6 for 7–12 counters. Alternate placement, starting with the player who chose home edge. Each is 7+ hexes from that side’s home edge and at least 3 hexes from other objectives. Roll radius: 1–3 = 0, 4–6 = 1. All are Potential Objectives; roll variants: 1–3 Fragile, 4–5 Mobile, 6 both.',deployment:'Standard deployment.',victory:'Each player gains 1 VP for each confirmed objective they control in the End Phase of each turn.',decisions:['Place and identify all objective counters, resolve Potential Objective scans, and apply Fragile/Mobile rules.'],refs:'pp. 213, 217, 232–233'},
{name:'Sensor Check',group:'second',pages:'p. 217',comp:'master',note:'',duration:'8 turns unless Random Duration',setup:'Standard.',objectives:'None.',deployment:'Standard deployment.',victory:'Keep a separate total of successful enemy-unit scans for each scanning unit. Beginning on Turn 5, a unit that has successfully scanned at least one enemy unit may exit through its own home edge. Upon qualifying departure, its side earns 1 VP for each successful scan performed by that unit. Successful scans of the same enemy unit on different turns count separately. A unit that does not make a qualifying departure earns no Sensor Check scan VP. A permitted displacement off the unit’s home edge can qualify under the departure rules (p. 225).',decisions:['Track scans per unit and choose when eligible units leave via their home edge.'],refs:'pp. 213, 217, 225, 227, 233'},
{name:'Steel Rain',group:'second',pages:'p. 218',comp:'restricted',note:'',duration:'8 turns unless Random Duration',setup:'Determine maps normally. Roll off Attacker/Defender. After objective placement, Attacker selects home edge first.',objectives:'Defender places five Mobile Objectives with control radius 0. Each is at least 5 hexes from any other and any home edge.',deployment:'Attacker standard deployment. Defender ’Mechs use Combat Drop: half on Turn 1 (round up), half on Turn 2. Defender non-’Mechs enter from home edge on Turn 1.',victory:'Attacker may leave via its home edge. Carried-off objectives remain controlled. From Turn 3, Attacker gains 1 VP per controlled objective; Defender gains 1 VP per controlled and 1 VP per uncontrolled objective. From Turn 8, Attacker’s controlled-objective value becomes 2 VP each.',decisions:['Resolve Attacker/Defender, place five Mobile Objectives, and track Combat Drop arrival.'],refs:'pp. 213, 218, 227, 232'},
{name:'Urban Sweep',group:'second',pages:'p. 218',comp:'master',note:'',duration:'8 turns unless Random Duration',setup:'Roll off to determine map selector. Selected maps should have at least six printed buildings; if not, have six building counters available.',objectives:'Place six objectives, each in a separate building hex at least 4 hexes from any home edge. The map-nonselecting player places the first; alternate. Objectives are at ground level, not roofs.',deployment:'Standard deployment.',victory:'Units scan objectives normally while their building stands. On a successful scan, roll 1D6; 4+ awards 2 VP, rerollable with Edge. Each side can claim the VP from a given counter only once; a successful-intel counter is removed at the start of the next turn. A collapsed building removes its counter and the side that triggered the collapse loses 2 VP.',decisions:['Provide/choose legal building hexes, alternate objective placement, and track scans, intel, removals, and collapse penalties.'],refs:'pp. 213, 218, 229, 233'}];
const COMPLICATIONS = {
  none: {label: 'No Complication'},
  knifeFight: {label: 'Knife-Fight', page: 231},
  edge: {label: 'Edge', page: 229, family: 'Edge'},
  commanders: {label: 'Edge: Commanders', page: 229, family: 'Edge'},
  duration: {label: 'Random Duration', page: 233},
  conditions: {label: 'Battlefield Conditions', page: 227},
  ecm: {label: 'ECM Interference', page: 229},
  fog: {label: 'Fog of War', page: 229, family: 'Fog of War'},
  thickerFog: {label: 'Fog of War: Thicker Fog', page: 229, family: 'Fog of War'},
  waves: {label: 'Waves', page: 233},
};
const MASTER = {2:'none', 3:'knifeFight', 4:'edge', 5:'commanders', 6:'duration', 7:'conditions', 8:'ecm', 9:'fog', 10:'thickerFog', 11:'waves', 12:'none'};
const RESTRICTED = {1:'none', 2:'edge', 3:'commanders', 4:'duration', 5:'conditions', 6:'ecm'};
const CONDITION_TABLE = {2:'cold', 3:'cold', 4:'wind', 5:'snowfall', 6:'night', 7:'rollTwice', 8:'rain', 9:'gravity', 10:'lowVisibility', 11:'heat', 12:'heat'};
const CONDITIONS = {
  cold: {label:'Extreme Cold', page:120, severity:'temperature'},
  wind: {label:'Wind', page:121, note:'Smoke and fog terrain modifications cannot be used with Wind. Low Visibility is still possible.'},
  snowfall: {label:'Snowfall', page:121, note:'The printed condition cannot be used with Fire or Extreme Heat.'},
  night: {label:'Night', page:121},
  rollTwice: {label:'Roll Twice'},
  rain: {label:'Rain', page:121, note:'The printed condition cannot be used with Extreme Temperatures. Fire is disabled unless the mission specifies otherwise.'},
  gravity: {label:'Gravity', page:121, severity:'gravity'},
  lowVisibility: {label:'Low Visibility', page:121},
  heat: {label:'Extreme Heat', page:120, severity:'temperature'},
};
const PLAY_GUIDANCE = {
  duration: 'At the start of each applicable turn, roll 1D6. The mission ends after that turn’s End Phase on a 1 on Turn 7, 1–2 on Turns 8–9, or 1–4 on Turn 10 and each later turn. Edge can be spent to reroll this check (p. 229).',
  waves: 'By default, each side chooses half its units, rounded down, to withhold in one wave. At the start of the Turn 2 Movement Phase, before assigning movement selections, roll 1D6 for each withheld wave. On 3+, it deploys that phase. If it has not arrived, roll again in the next Movement Phase and deploy it on 2+. Any wave still withheld arrives automatically on the following turn. Follow the mission’s deployment instructions, including Combat Drop (p. 227) where applicable. The mission may specify different defaults, or all players may agree to changes.',
};
const GENERAL_MELEE_FOG = {
  label:'Fog of War: Thicker Fog',
  text:'General Melee automatically uses Fog of War with the Thicker Fog variant. Follow the mission’s Fog of War counter deployment instructions.',
  reference:'Core Rulebook p. 216 and pp. 229–230.',
};
let state={config:null,mission:null,complication:null,effects:[],conditions:[],log:[]};const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],roll=n=>Math.floor(Math.random()*n)+1,fmt=n=>n.toLocaleString('en-US');
function config(){const c={scale:Math.max(1,Math.min(20,Number($('#scale').value)||3)),selection:$('input[name="selection"]:checked').value,manual:$('#manual-mission').value,bfs:$('#bfs').checked,options:$$('.check-list input:checked').map(x=>x.value),mapMode:$('#map-mode')?.value||'core',mapFormat:'battletech',terrainMode:$('#terrain-mode')?.value||'primary',terrain:$('#terrain')?.value||'Grasslands',ownedMapFilter:$('#owned-map-filter')?.checked||false,ownedPacks:$$('.owned-map-pack:checked').map(x=>x.value),compMode:$('#comp-mode')?.value||'random',compChoice:$('#comp-choice')?.value||'No Complication'};
  if (variantEnabled()) {
    c.variant = acceptedVariantConfig();
    c.scale = c.variant.scale;
    c.selection = 'variant';
  }
  return c;
}

const NO_RANDOM_DURATION = new Set(['Ambush', 'Annihilation', 'Dominate']);
const MAX_COMPLICATION_REPLACEMENTS = 20;
const MAX_CONDITION_REPLACEMENTS = 20;

class GenerationError extends Error {
  constructor(message, log) {
    super(message);
    this.log = log;
  }
}

class VariantValidationError extends GenerationError {}

const VARIANT_OFFERS = ['variant-offer-one', 'variant-offer-two'];
const VARIANT_BV = ['variant-bv-a', 'variant-bv-b'];
const PARTICIPANTS = ['A', 'B'];
const variantEnabled = () => Boolean($('#variant-mode')?.checked);
const variantField = id => $('#' + id);
const missionPool = scale => scale <= 2 ? MISSIONS.slice(0, 6) : MISSIONS;
let variantScaleKey;
let variantRoleKey = '';

function inspectVariant() {
  const errors = {};
  const agreed = variantField('variant-agreement').checked;
  if (!agreed) errors['variant-agreement'] = 'Confirm that all participants agree to use the variant.';
  const scale = Number(variantField('scale').value);
  const validScale = Number.isInteger(scale) && scale >= 1 && scale <= 20;
  if (!validScale) errors.scale = 'Enter a whole Scale from 1 through 20.';
  const cap = validScale ? scale * 2000 : null;
  const spent = VARIANT_BV.map(id => {
    const value = variantField(id).value.trim();
    if (!value) errors[id] = 'Enter actual BV spent. Enter 0 for zero.';
    else if (!/^\d+$/.test(value) || !Number.isFinite(Number(value))) errors[id] = 'Enter a whole BV amount of zero or more.';
    else if (cap !== null && Number(value) > cap) errors[id] = `Reduce the expenditure to ${fmt(cap)} BV or less.`;
    return errors[id] ? null : Number(value);
  });
  const canAssign = validScale && spent.every(value => value !== null);
  const equal = canAssign && spent[0] === spent[1];
  const manual = variantField('variant-attacker').value;
  let attacker = '';
  if (canAssign) {
    if (equal) {
      if (PARTICIPANTS.includes(manual)) attacker = manual;
      else errors['variant-attacker'] = 'Choose the Attacker after agreeing on roles.';
    } else attacker = spent[0] > spent[1] ? 'A' : 'B';
  }
  const defender = attacker ? PARTICIPANTS.find(person => person !== attacker) : '';
  const roleKey = attacker ? (equal ? 'manual:' : 'automatic:') + attacker : '';
  const eligible = validScale ? missionPool(scale).map(mission => mission.name) : [];
  const offers = VARIANT_OFFERS.map(id => variantField(id).value);
  const choice = variantField('variant-pick').value;
  const validOffers = Boolean(attacker) && offers.every(offer => eligible.includes(offer)) && offers[0] !== offers[1];
  if (attacker) {
    for (const [index, id] of VARIANT_OFFERS.entries()) {
      if (!eligible.includes(offers[index])) errors[id] = 'Choose an eligible Standard Mission.';
    }
    if (offers[0] && offers[0] === offers[1]) errors['variant-offer-two'] = 'Choose a different mission for the second offer.';
  }
  if (validOffers && !offers.includes(choice)) errors['variant-pick'] = 'The Defender must choose one of the current offers.';
  return {errors, agreed, scale, cap, spent, equal, attacker, defender, roleKey, eligible, offers, choice, validOffers};
}

function updateVariantText(element, text) {
  if (element.textContent !== text) element.textContent = text;
}

function variantFieldError(id, text = '') {
  const field = variantField(id);
  const message = variantField(id + '-error');
  if (text) field.setAttribute('aria-invalid', 'true');
  else field.removeAttribute('aria-invalid');
  updateVariantText(message, text);
  message.hidden = !text;
}

function variantOptions(select, options, placeholder) {
  const optionsMatch = select.options.length === options.length + 1
    && options.every((value, index) => select.options[index + 1].value === value);
  if (optionsMatch) return;
  const selected = select.value;
  select.innerHTML = '<option value="">' + placeholder + '</option>'
    + options.map(value => `<option value="${value}">${value}</option>`).join('');
  select.value = options.includes(selected) ? selected : '';
}

function renderVariant(plan) {
  updateVariantText(variantField('variant-eligible-summary'), plan.cap === null
    ? 'Set a valid Scale to see eligible missions.'
    : `Scale ${variantField('scale').value} · ${plan.eligible.length} choices`);
  updateVariantText(variantField('variant-eligible-list'), plan.eligible.join(', '));
  variantField('variant-role-row').hidden = !plan.equal;
  updateVariantText(variantField('variant-roles'), plan.attacker
    ? `Participant ${plan.attacker} is the Attacker. Participant ${plan.defender} is the Defender. `
      + (plan.equal ? 'Manually assigned due to equal BV expenditure.' : 'Automatically assigned by actual BV expenditure.')
    : plan.equal ? 'Equal BV expenditure. Roles are unassigned.' : 'Enter valid expenditure for both participants to assign roles.');
  for (const id of VARIANT_OFFERS) variantField(id).disabled = !plan.attacker;
  variantField('variant-pick').disabled = !plan.validOffers;
  updateVariantText(variantField('variant-offer-legend'), plan.attacker ? `Participant ${plan.attacker}, Attacker, offers two missions` : 'Attacker mission offers');
  updateVariantText(variantField('variant-pick-label'), plan.defender ? `Participant ${plan.defender}, Defender, selects one offered mission` : 'Defender selects one offered mission');
  for (const id of ['variant-agreement', 'scale', ...VARIANT_BV, 'variant-attacker', ...VARIANT_OFFERS, 'variant-pick']) {
    variantFieldError(id, plan.errors[id]);
  }
  const blocked = Object.keys(plan.errors).length>0;
  const guidance = variantField('variant-generate-help');
  guidance.hidden = false;
  updateVariantText(guidance, blocked
    ? 'Complete the variant configuration before generating. ' + Object.values(plan.errors)[0]
    : 'Variant setup is ready. Generate to resolve the selected mission’s complications.');
  for (const id of ['generate-btn', 'reroll']) variantField(id).setAttribute('aria-disabled', String(blocked));
  updateVariantText(variantField('bv-readout'), plan.cap !== null ? fmt(plan.cap) + ' BV' : 'Set a valid Scale');
}

function updateVariantDraft() {
  const scaleKey = variantField('scale').value;
  const scaleChanged = variantScaleKey !== undefined && scaleKey !== variantScaleKey;
  variantScaleKey = scaleKey;
  if (scaleChanged) variantField('variant-agreement').checked = false;
  let plan = inspectVariant();
  if (scaleChanged || !plan.equal) variantField('variant-attacker').value = '';
  plan = inspectVariant();
  if (scaleChanged || plan.roleKey !== variantRoleKey) {
    for (const id of [...VARIANT_OFFERS, 'variant-pick']) variantField(id).value = '';
  }
  variantRoleKey = plan.roleKey;
  for (const id of VARIANT_OFFERS) variantOptions(variantField(id), plan.eligible, 'Choose a mission');
  plan = inspectVariant();
  variantOptions(variantField('variant-pick'), plan.validOffers ? plan.offers : [], 'Choose an offered mission');
  if (!plan.validOffers || !plan.offers.includes(plan.choice)) variantField('variant-pick').value = '';
  if (variantEnabled()) renderVariant(inspectVariant());
}

function setVariantNotice(text = '') {
  const notice = variantField('variant-action-error');
  notice.hidden = !text;
  updateVariantText(notice, text);
}

function bindVariantSetup() {
  variantField('variant-mode')?.addEventListener('change', () => {
    const enabled = variantEnabled();
    variantField('ordinary-mission-selection').hidden = enabled;
    variantField('variant-agreement-row').hidden = !enabled;
    variantField('variant-workflow').hidden = !enabled;
    variantField('variant-eligible').hidden = !enabled;
    if (enabled) {
      variantField('scale').setAttribute('aria-required', 'true');
      variantField('scale').setAttribute('aria-describedby', 'scale-help scale-error');
      updateVariantDraft();
    } else {
      variantFieldError('scale');
      variantField('scale').removeAttribute('aria-required');
      variantField('scale').setAttribute('aria-describedby', 'scale-help');
      variantField('variant-generate-help').hidden = true;
      for (const id of ['generate-btn', 'reroll']) variantField(id).removeAttribute('aria-disabled');
      updateOrdinaryScale();
    }
    setVariantNotice();
  });
  for (const id of ['variant-agreement', ...VARIANT_BV, 'variant-attacker', ...VARIANT_OFFERS, 'variant-pick']) {
    variantField(id)?.addEventListener(VARIANT_BV.includes(id) ? 'input' : 'change', () => {
      updateVariantDraft();
      setVariantNotice();
    });
  }
}

function acceptedVariantConfig() {
  const plan = inspectVariant();
  const message = Object.values(plan.errors)[0];
  if (message) throw new VariantValidationError(message);
  if (plan.roleKey !== variantRoleKey || variantField('scale').value !== variantScaleKey) {
    throw new VariantValidationError('Recheck the roles and mission offers after changing Scale or expenditure.');
  }
  const {scale, cap, spent, equal, attacker, defender, offers, choice} = plan;
  return {scale, cap, agreement:plan.agreed, spent, attacker, defender, assignment:equal ? 'manual' : 'automatic', offers, choice};
}

function variantAssignment(variant) {
  return variant.assignment === 'manual'
    ? 'Manually assigned due to equal BV expenditure'
    : 'Automatically assigned by actual BV expenditure';
}

function variantDuties(mission, {attacker, defender}) {
  const duties = [`Participant ${attacker} (Attacker) selects the maps.`];
  if (mission.name === 'Steel Rain') duties.push(`Participant ${defender} (Defender) places all five Mobile Objective counters before home edges are chosen.`);
  if (mission.name === 'Urban Sweep') {
    duties.push('Use maps with at least six printed buildings or have at least six building counters available.');
    duties.push(`Participant ${defender} (Defender) places the first objective because they did not choose the maps. The sides alternate the remaining placements before choosing home edges.`);
  }
  duties.push(`Participant ${defender} (Defender) chooses their home edge.`);
  return duties;
}

function variantRecord(variant) {
  const participants = PARTICIPANTS.map((id, index) => `Participant ${id} · ${id === variant.attacker ? 'Attacker' : 'Defender'} · ${fmt(variant.spent[index])} BV`);
  return `All participants agreed. Scale ${variant.scale} · ${fmt(variant.cap)} BV per side. ${participants.join('; ')}. ${variantAssignment(variant)}. `
    + `Attacker offers, in order: ${variant.offers.join(' / ')}. Defender chooses ${variant.choice}.`;
}

function validateMission(mission) {
  if (!mission || typeof mission.name !== 'string') {
    throw new GenerationError('Unable to select a valid mission.');
  }
  return mission;
}

function complicationRejection(mission, effectId, primary) {
  if (effectId === 'duration' && NO_RANDOM_DURATION.has(mission.name)) {
    return 'Random Duration is prohibited for this mission.';
  }
  if (!primary || !effectId) return null;
  if (primary.effectId === effectId) return 'Duplicate applied complication.';
  const {family} = COMPLICATIONS[effectId];
  if (family && family === primary.family) return 'Incompatible ' + family + ' complications.';
  return null;
}

function complicationResult(outcome) {
  return (outcome.table === 'Master' ? '2D6' : '1D6') + ' = ' + outcome.total + ' · ' + outcome.candidate;
}

function resolveComplication(draft, origin, primary, log) {
  const master = origin === 'additional' || draft.mission.comp === 'master';
  const table = master ? MASTER : RESTRICTED;
  const tableName = master ? 'Master' : 'Restricted';
  const title = origin === 'primary' ? 'Complication' : 'Additional complication';

  for (let replacement = 0; replacement <= MAX_COMPLICATION_REPLACEMENTS; replacement++) {
    const faces = master ? [roll(6), roll(6)] : [roll(6)];
    const total = faces.reduce((sum, face) => sum + face, 0);
    const id = table[total];
    const {label, page, family} = COMPLICATIONS[id];
    const effectId = id === 'none' ? null : id;
    const reason = complicationRejection(draft.mission, effectId, primary);
    const attempt = {
      kind: 'complication', origin, table: tableName, tablePage: 213,
      replacement, faces, total, candidate: label, effectId, page, family,
      disposition: reason ? 'rejected' : 'accepted', reason,
    };
    const position = replacement === 0 ? 'Initial lookup' : 'Replacement ' + replacement;
    const reference = page ? ' Candidate rule p. ' + page + '.' : '';
    const progress = reason ? ' Rejected: ' + reason : (effectId ? ' Accepted.' : ' Accepted absence of an applied effect.');
    const description = [
      origin === 'primary' ? 'Primary' : 'Additional',
      tableName + ' Complications Table (p. 213)',
      position + ' [' + faces.join(', ') + '].' + progress + reference,
    ].join(' · ');
    log(reason ? title + ' reroll' : title, description, complicationResult(attempt), attempt);
    if (!reason) return attempt;
  }

  throw new GenerationError('A valid ' + origin + ' complication could not be rolled after 21 attempts.', draft.log);
}

function conditionRejection(id, retained) {
  if (id === 'rollTwice') return 'Further Roll Twice results are ignored.';
  if (!retained) return null;
  if (id === retained && CONDITIONS[id].severity !== 'temperature') return 'Duplicate battlefield condition.';
  const pair = new Set([id, retained]);
  if (pair.has('rain') && pair.has('snowfall')) return 'Rain and Snowfall are incompatible.';
  if (pair.has('heat') && pair.has('cold')) return 'Extreme Heat and Extreme Cold are incompatible.';
  return null;
}

function rollCondition(parent, log, slot = null, replacement = 0, retained = null) {
  const faces = [roll(6), roll(6)];
  const total = faces[0] + faces[1];
  const id = CONDITION_TABLE[total];
  const {label, page} = CONDITIONS[id];
  const directive = slot === null && id === 'rollTwice';
  const reason = slot === null ? null : conditionRejection(id, retained);
  const attempt = {
    kind:'condition', origin:parent.origin, parent, slot, replacement, faces, total,
    tablePage:227, candidate:label, effectId:id === 'rollTwice' ? null : id, page, reason,
    disposition:directive ? 'directive' : reason ? 'rejected' : 'accepted',
  };
  const position = slot === null ? 'Opening lookup' : 'Slot ' + slot + ' · ' + (replacement ? 'Replacement ' + replacement : 'Initial lookup');
  const result = directive ? 'Roll Twice directive. Resolve two slots.' : reason ? 'Rejected: ' + reason : 'Accepted.';
  const reference = page ? ' Condition rules p. ' + page + '.' : '';
  log('Battlefield Conditions lookup',
    `${parent.origin === 'primary' ? 'Primary' : 'Additional'} · Battlefield Conditions Table (p. 227) · ${position} [${faces.join(', ')}]. ${result}${reference}`,
    `2D6 = ${total} · ${label}`, attempt);
  return attempt;
}

function resolveConditionSlot(draft, parent, log, slot, retained) {
  for (let replacement = 0; replacement <= MAX_CONDITION_REPLACEMENTS; replacement++) {
    const attempt = rollCondition(parent, log, slot, replacement, retained);
    if (!attempt.reason) return attempt;
  }
  throw new GenerationError(`A valid ${parent.origin} Battlefield Conditions slot ${slot} could not be rolled after 21 attempts.`, draft.log);
}

function resolveSeverity(parent, lookups, log) {
  const {effectId, candidate, page} = lookups[0];
  const {severity} = CONDITIONS[effectId];
  if (!severity) return null;
  const face = roll(6);
  const gravity = severity === 'gravity';
  const base = gravity ? [0.5, 0.8, 1.2, 1.5, 1.5, 2][face - 1] : [1, 1, 1, 2, 2, 3][face - 1];
  const adjustment = lookups.length - 1;
  const value = gravity ? base : Math.min(3, base + adjustment);
  const unit = gravity ? 'G' : 'Level';
  const detail = adjustment ? ` Base Level ${base}, increased by one to a maximum of Level 3.` : '';
  const outcome = {kind:'severity', origin:parent.origin, parent, effectId, lookups, faces:[face], base, adjustment, value, unit, page};
  log('Battlefield Conditions severity',
    `${parent.origin === 'primary' ? 'Primary' : 'Additional'} · ${candidate} severity (p. 227).${detail}`,
    `1D6 = ${face} · ${gravity ? value + ' G' : 'Level ' + value}`, outcome);
  return outcome;
}

function resolveBattlefieldConditions(draft, parent, log) {
  const opening = rollCondition(parent, log);
  let groups = [[opening]];
  if (opening.disposition === 'directive') {
    const first = resolveConditionSlot(draft, parent, log, 1);
    const second = resolveConditionSlot(draft, parent, log, 2, first.effectId);
    groups = first.effectId === second.effectId ? [[first, second]] : [[first], [second]];
  }
  // Both slots must succeed before any severity dice are drawn.
  const effects = groups.map(lookups => {
    const {effectId, candidate, page} = lookups[0];
    const severity = resolveSeverity(parent, lookups, log);
    const label = !severity ? candidate
      : severity.unit === 'G' ? `${candidate} ${severity.value} G` : `${candidate} Level ${severity.value}`;
    return {effectId, label, origin:parent.origin, parent, lookups, severity, page};
  });
  for (const effect of effects) {
    log('Applied battlefield condition',
      `${parent.origin === 'primary' ? 'Primary' : 'Additional'} · Applies throughout the mission. Core Rulebook pp. ${effect.page}, 227.`,
      effect.label);
  }
  return effects;
}

function generateMission() {
  let draft;
  try {
    draft = build();
  } catch (error) {
    if (!(error instanceof GenerationError)) throw error;
    if (error instanceof VariantValidationError) {
      setVariantNotice(error.message + (state.mission ? ' Your previous mission is still available.' : '')
        + ' Edit the variant configuration and try again.');
      return;
    }
    const retained = state.mission ? ' Your previous mission and settings have been preserved.' : '';
    const prefix = state.mission ? 'Replacement mission could not be generated. ' : 'Mission could not be generated. ';
    setVariantNotice(prefix + error.message + retained + ' Please try again.');
    return;
  }

  state = draft;
  renderGeneration();
  renderSheet();
  renderRelatedRules();
  show('generate');
  setVariantNotice();
  const setup = draft.config.variant ? ' using Variant Mission Setup' : '';
  updateVariantText(variantField('variant-publication'),
    `${draft.mission.name} generated${setup}. Mission Sheet is available.`);
}

function build() {
  const c = config();
  const draft = {config:c, mission:null, complication:null, effects:[], conditions:[], log:[]};
  const log = (title, text, result, attempt) => draft.log.push({title, text, result, attempt});
  const pool = missionPool(c.scale);
  let m;
  if (c.variant) {
    m = validateMission(pool.find(mission => mission?.name === c.variant.choice));
    log('Mission selection', 'Variant Mission Setup (p. 213). ' + variantRecord(c.variant) + ' No mission die rolled.',
      m.name, {kind:'mission', mode:c.selection, tablePage:213, faces:[], mission:m.name, variant:c.variant});
    log('Participant decisions', variantDuties(m, c.variant).join(' '), 'Maps and home edge');
  } else if (c.selection === 'manual') {
    m = validateMission(pool.find(x => x.name === c.manual) || pool[0]);
    log('Mission selection','Manual mission selection — no mission die rolled.',m.name,
      {kind:'mission', mode:c.selection, tablePage:213, faces:[], mission:m.name});
  } else if (c.scale <= 2) {
    const a = roll(6);
    m = validateMission(pool[a-1]);
    log('Mission selection','Scale 1–2: one 1D6 applied to Ambush through General Melee.',`1D6 = ${a} · ${m.name}`,
      {kind:'mission', mode:c.selection, tablePage:213, faces:[a], mission:m.name});
  } else {
    const a = roll(6), b = roll(6);
    m = validateMission(pool[(a <= 3 ? 0 : 6) + (b - 1)]);
    log('Mission selection','Two-sided Standard Mission Table: first roll chooses the group, second chooses the mission.',`1D6 = ${a}, 1D6 = ${b} · ${m.name}`,
      {kind:'mission', mode:c.selection, tablePage:213, faces:[a,b], mission:m.name});
  }

  draft.mission = m;
  const primary = resolveComplication(draft, 'primary', null, log);
  let trigger = null;
  let additional = null;
  if (m.name === 'Annihilation') {
    const face = roll(6);
    trigger = {kind:'trigger', origin:'additional', page:214, faces:[face], total:face, rollAdditional:face >= 4};
    log('Additional complication trigger','Annihilation (p. 214): 1–3 ends selection; 4–6 requires an additional Master lookup.',
      `1D6 = ${face} · ${trigger.rollAdditional ? 'Roll an additional complication' : 'No additional roll'}`, trigger);
    if (trigger.rollAdditional) additional = resolveComplication(draft, 'additional', primary, log);
  }
  draft.complication = {primary, trigger, additional};
  draft.effects = [primary, additional].filter(outcome => outcome?.effectId && outcome.effectId !== 'conditions');
  for (const outcome of [primary, additional]) {
    if (outcome?.effectId === 'conditions') draft.conditions.push(...resolveBattlefieldConditions(draft, outcome, log));
  }
  for (const effect of draft.effects) {
    if (PLAY_GUIDANCE[effect.effectId]) log(effect.candidate, PLAY_GUIDANCE[effect.effectId], 'See p. ' + effect.page);
  }
  if (m.name === 'General Melee') log('Automatic mission effect', GENERAL_MELEE_FOG.text + ' ' + GENERAL_MELEE_FOG.reference, GENERAL_MELEE_FOG.label);
  return draft;
}
function show(which) {
  document.body.classList.toggle('work-view', which !== 'configure');
  $$('.view').forEach(view => view.classList.remove('active-view'));
  $(`#view-${which}`).classList.add('active-view');

  $$('.step').forEach(step => {
    const current = step.dataset.step === which;
    step.classList.toggle('active', current);
    step.disabled = step.dataset.step !== 'configure' && !state.mission;
    step.ariaCurrent = current ? 'step' : null;
  });

  const heading = which === 'sheet' ? $('#mission-sheet .mission-hero h2') : $(`#${which}-heading`);
  if (heading) {
    heading.tabIndex = -1;
    heading.focus?.({preventScroll:true});
  }
  window.scrollTo({top:0, behavior:'smooth'});
}
function renderGeneration() {
  const {config, mission, log} = state;
  const {variant, scale, selection, bfs} = config;
  const mode = variant ? 'Variant Mission Setup' : selection === 'random' ? 'Random' : 'Manual';
  const summary = [
    ['Mission', mission.name],
    ['Scale', `${scale} / ${fmt(scale * 2000)} BV`],
    ['Complications', mission.comp[0].toUpperCase() + mission.comp.slice(1)],
    ['Mode', mode],
  ];
  $('#generation-summary').innerHTML = summary.map(([label, value]) =>
    `<div class="summary-cell"><dt>${label}</dt><dd><strong>${value}</strong></dd></div>`).join('');
  $('#roll-log').innerHTML = log.map(({title, text, result}, index) =>
    `<li class="roll-card"><span class="roll-num" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
      <div><h4>${title}</h4><p class="roll-result">${result}</p><p>${text}</p></div></li>`).join('');
  $('#accepted-lookups').innerHTML = renderAcceptedResults(state);

  const playerDecisions = decisions(missionForSheet(mission, variant));
  if (variant) playerDecisions.unshift(...variantDuties(mission, variant));
  if (bfs) playerDecisions.push('Battlefield Support is enabled. Apply the Core Rulebook guidance for allocating and selecting Assets.');
  $('#generate-decisions').innerHTML = playerDecisions.map(decision => `<li>${decision}</li>`).join('');
  $('#generate-source').textContent = `Printed ${mission.pages}. Mission-specific rules: ${mission.refs}.`;
}

function decisions(m){const c=state.config;return[...m.decisions,...(c.options.includes('forced-withdrawal')?['Apply Forced Withdrawal and Crippled rules as written on p. 230.']:[]),...(c.options.includes('enhanced-probes')?['Apply Enhanced Probes only if all players agreed before play.']:[]),...(c.options.includes('unit-vp-control')?['Use Unit Victory Point Control for objective contests.']:[])]}
function renderAcceptedResults({mission, complication, conditions}) {
  const row = (heading, detail) => `<div class="outcome"><strong>${heading}</strong><p>${detail}</p></div>`;
  const accepted = (heading, outcome) => {
    const table = `${outcome.table} Complications Table, p. 213`;
    const reference = outcome.page ? `${table}. Rule p. ${outcome.page}.` : `${table}. No applied effect.`;
    const guidance = PLAY_GUIDANCE[outcome.effectId];
    return row(heading, `${complicationResult(outcome)}. ${reference}${guidance ? ' ' + guidance : ''}`);
  };
  const {primary, additional, trigger} = complication;
  const rows = [accepted('Primary complication', primary)];
  if (additional) rows.push(accepted('Additional complication', additional));
  else if (trigger) rows.push(row('Additional complication trigger', 'No additional roll (Annihilation, p. 214).'));
  for (const condition of conditions) {
    const {label, origin, lookups, severity, page, effectId} = condition;
    const adjustment = severity?.adjustment
      ? ` Matching results (${lookups.map(lookup => lookup.total).join(' and ')}) increase base Level ${severity.base} by one, to a maximum of Level 3.`
      : '';
    const note = CONDITIONS[effectId].note;
    rows.push(row((origin === 'primary' ? 'Primary' : 'Additional') + ' battlefield condition',
      `${label}. Applies throughout the mission. Core Rulebook pp. ${page}, 227.${adjustment}${note ? ' ' + note : ''}`));
  }
  if (mission.name === 'General Melee') {
    rows.push(row('Automatic mission effect', `${GENERAL_MELEE_FOG.label}. ${GENERAL_MELEE_FOG.text} ${GENERAL_MELEE_FOG.reference}`));
  }
  return rows.join('');
}

function missionForSheet(mission, variant) {
  const urban = mission.name === 'Urban Sweep';
  const steel = mission.name === 'Steel Rain';
  if (!variant && !urban) return mission;
  const m = {...mission};
  if (urban) {
    m.objectives += ' Where no suitable building is available, place a building counter in the same hex at the same time as the objective.';
    if (!variant) {
      m.setup += ' After objective placement, roll off to see who chooses their home edge first.';
      return m;
    }
  }
  if (steel || urban) {
    m.setup = variantDuties(m, variant).join(' ');
    m.decisions = steel ? ['Track the Defender’s Combat Drop arrivals.'] : ['Track scans, intel, objective removal, and collapse penalties.'];
  }
  if (m.name === 'Ambush') m.decisions = m.decisions.slice(1);
  if (m.name === 'Control the Field') m.objectives += ' When alternating placements, the first home-edge chooser places first.';
  return m;
}

function variantSheetRecord(mission, variant) {
  if (!variant) return '';
  return `<div class="outcome"><strong>Variant Mission Setup</strong><p>${variantRecord(variant)}</p><p>Core Rulebook p. 213.</p></div>
    <ul>${variantDuties(mission, variant).map(duty => `<li>${duty}</li>`).join('')}</ul>`;
}
function renderSheet(){const c=state.config,m=missionForSheet(state.mission,c.variant),out=renderAcceptedResults(state),dec=decisions(m).map(x=>`<li>${x}</li>`).join('');$('#mission-sheet').innerHTML=`<div class="mission-hero"><div class="eyebrow">STANDARD MISSION / ${m.pages}</div><h2>${m.name}</h2><p>${m.setup}</p><div class="mission-meta">${c.variant?'<span class="meta-pill">Variant Mission Setup</span>':''}<span class="meta-pill">Scale ${c.scale}</span><span class="meta-pill">${fmt(c.scale*2000)} BV / side</span><span class="meta-pill">${m.duration}</span><span class="meta-pill">${c.bfs?'BFS enabled':'BFS off'}</span></div></div><div class="sheet-grid"><article class="sheet-card" data-sheet-region="results"><h3>Generated results</h3>${out}<p class="reference">Core Rulebook pp. 213, 229–230; mission-specific rules ${m.refs}.</p></article><article class="sheet-card" data-sheet-region="decisions"><h3>Players still decide</h3>${variantSheetRecord(m,c.variant)}<ul>${dec}</ul><p class="reference">Map and objective choices follow pp. 223–224 and the mission entry.</p></article><article class="sheet-card full" data-sheet-region="setup"><h3>Setup & deployment</h3><div class="outcome"><strong>Setup</strong><p>${m.setup}</p></div><div class="outcome"><strong>Objective counters</strong><p>${m.objectives}</p></div><div class="outcome"><strong>Deployment</strong><p>${m.deployment}</p></div>${m.terrain?`<div class="ambiguity"><strong>Terrain contingency</strong><p>${m.terrain}</p></div>`:''}<p class="reference">Core Rulebook ${m.refs}. Standard setup/deployment: pp. 212–213, 223–224.</p></article><article class="sheet-card full" data-sheet-region="victory"><h3>Victory conditions</h3><p>${m.victory}</p><p class="reference">Victory conditions and VP procedures: pp. 225–227; mission-specific text: ${m.refs}.</p>${c.options.includes('forced-withdrawal')?'<div class="decision"><strong>Optional rule active</strong><p>Forced Withdrawal is selected. Crippled units and withdrawal scoring use p. 230.</p></div>':''}</article></div>
<div class="sheet-screen-stack" data-sheet-region="support" hidden>
<article class="sheet-screen-card">
  <h3>Optional rules selected</h3>
  <ul>
    ${c.options.includes('forced-withdrawal') ? '<li>Forced Withdrawal · p. 230</li>' : ''}
    ${c.options.includes('enhanced-probes') ? '<li>Enhanced Probes · p. 231</li>' : ''}
    ${c.options.includes('unit-vp-control') ? '<li>Unit Victory Point Control · p. 232</li>' : ''}
    ${c.variant ? '<li>Variant Mission Setup · p. 213</li>' : ''}
    ${!c.options.length && !c.variant ? '<li>No optional rules selected.</li>' : ''}
  </ul>
</article>
<article class="sheet-screen-card">
  <h3>Battlefield Support</h3>
  <p>${c.bfs ? 'If used, players may convert BV to BSP at 20 BV per 1 BSP, or use the applicable BFS force-building method.' : 'Battlefield Support is off for this mission.'}</p>
  ${c.bfs ? '<p class="reference">Core Rulebook pp. 157, 219.</p>' : ''}
</article>
</div>
<article class="sheet-screen-card" data-sheet-region="source" hidden>
  <h3>Printed source</h3>
  <p>BattleTech Core Rulebook</p>
  <p class="reference">Printed ${m.refs}. Page labels identify printed pages.</p>
</article>
<article class="sheet-screen-card" data-sheet-region="settings" hidden>
  <h3>Mission and settings</h3>
  <p>Edit configuration keeps the current mission in memory. Generate again uses the current form settings. Reloading or opening Hot Spots clears the result.</p>
</article>`}
function syncManualOptions(){const current=$('#manual-mission').value;$('#manual-mission').innerHTML=missionPool(Number($('#scale').value)||3).map(m=>`<option value="${m.name}">${m.name} · ${m.pages}</option>`).join('');if([...$('#manual-mission').options].some(o=>o.value===current))$('#manual-mission').value=current}
function updateOrdinaryScale() {
  $('#bv-readout').textContent=fmt(Math.max(1,Number($('#scale').value)||3)*2000)+' BV';
  syncManualOptions();
}
function bindScaleStepper(scale) {
  const buttons = $$('[data-scale-step]');
  const refresh = () => {
    const value = scale.valueAsNumber;
    buttons.forEach(button => {
      button.disabled = Number(button.dataset.scaleStep) < 0
        ? value <= Number(scale.min)
        : value >= Number(scale.max);
    });
  };

  buttons.forEach(button => button.addEventListener('click', () => {
    const previous = scale.value;
    try {
      if (Number(button.dataset.scaleStep) < 0) scale.stepDown();
      else scale.stepUp();
    } catch (error) {
      if (error.name !== 'InvalidStateError') throw error;
      return;
    }
    if (scale.value === previous) return;
    scale.dispatchEvent(new Event('input', {bubbles:true}));
    scale.dispatchEvent(new Event('change', {bubbles:true}));
    if (button.disabled) scale.focus();
  }));
  refresh();
  return refresh;
}

function init(){syncManualOptions();bindVariantSetup();const refreshScaleButtons = bindScaleStepper($('#scale'));$('#scale').addEventListener('input',()=>{
  refreshScaleButtons();
  if (variantEnabled() || variantScaleKey !== undefined) updateVariantDraft();
  if (variantEnabled()) setVariantNotice();
  else updateOrdinaryScale();
});$$('input[name="selection"]').forEach(x=>x.addEventListener('change',()=>$('#manual-mission-wrap').classList.toggle('hidden-field',x.value!=='manual'||!x.checked)));$('#bfs').addEventListener('change',e=>$('#bfs-note').classList.toggle('hidden-field',!e.target.checked));$('#generate-btn').addEventListener('click',generateMission);$('#back-config').addEventListener('click',()=>show('configure'));$('#open-sheet').addEventListener('click',()=>show('sheet'));$('#reroll').addEventListener('click',generateMission);$('#sheet-config').addEventListener('click',()=>show('configure'));$('#save-pdf').addEventListener('click',()=>window.openPrintDocument?window.openPrintDocument():window.print());$$('.step').forEach(s=>s.addEventListener('click',()=>{if(s.dataset.step==='configure')show('configure');if(s.dataset.step==='sheet'&&state.mission){renderSheet();renderRelatedRules();show('sheet')}if(s.dataset.step==='generate'&&state.mission){renderGeneration();show('generate')}}))}init();
function renderRelatedRules(){if(!state.mission||document.querySelector('#related-rules'))return;const c=state.config,m=state.mission,items=[['Force building & BV','Spend up to the Scale allotment per side, including skill upgrades and any selected BFS purchases. BV cannot be exceeded.','pp. 212, 218–219'],['Maps & home edges',c.variant?'Standard Missions assume two mapsheets. Use the published Attacker and Defender duties above.':'Standard Missions assume two mapsheets. The map selector chooses the map(s); the other side chooses a home edge unless the mission says otherwise.','pp. 212–213, 223–224'],['Movement onto the battlefield','Standard deployment uses Initiative, then forces move onto the field from home edges. Mission-specific deployment overrides it.','pp. 213, 223–224'],['Victory Points','After the last turn, total VPs. Objective VP and Unit VP are not normally combined except as a tiebreaker.','pp. 225–227'],['Scanning & probes','Default scanning range is 2 hexes with line of sight. Scanning is a sensor check with +3 TN. Review End Phase timing and eligibility under Scanning (p. 233). Active probes modify range and TN when unaffected by hostile ECM. Where applicable, see general active probes (p. 197), ECM (p. 200), the separate Fog of War probe procedure (p. 230), and minefield detection (p. 156 and v0.2 errata, PDF p. 4).','p. 233'],['Objectives','Control uses non-crippled units within the stated radius. Mobile, Fragile, and Potential variants have additional procedures.','pp. 231–233']];if(c.bfs)items.push(['Battlefield Support','If used, players may convert BV to BSP at 20 BV per 1 BSP, or use the applicable BFS force-building method.','pp. 157, 219']);if(c.options.includes('forced-withdrawal'))items.push(['Forced Withdrawal','Crippled units must retreat under the movement and surrender conditions; Forced Withdrawal also enables Crippled status.','p. 230']);if(c.options.includes('enhanced-probes'))items.push(['Enhanced Probes','A probe can detect hidden units while its unit moves.','p. 231']);if(c.options.includes('unit-vp-control'))items.push(['Unit Victory Point Control','This optional rule changes how ’Mechs contest Assets and non-’Mech units at objectives.','p. 232']);if(c.variant)items.push(['Variant Mission Setup','Use the published participant assignments and mission-specific setup sequence above.','p. 213']);if(state.conditions.length)items.push(['Battlefield Conditions','The resolved conditions apply throughout the mission. Use the individual condition rules and printed limitations with the table results above.','pp. 120–121, 227']);if(['Ambush','Steel Rain'].includes(m.name))items.push(['Combat Drop','Dropped ’Mechs follow the mission’s arrival and deployment instructions; Assets cannot Combat Drop.','p. 227']);$('#mission-sheet').insertAdjacentHTML('beforeend',`<article id="related-rules" class="sheet-card full"><h3>Related rules to have open</h3><div class="related-rules" aria-label="Core Rulebook references">${items.map(x=>`<div class="related-rule"><strong>${x[0]}</strong><p>${x[1]}</p><span>${x[2]}</span></div>`).join('')}</div></article>`)}
