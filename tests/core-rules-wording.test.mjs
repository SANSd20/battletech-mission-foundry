import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const source = fs.readFileSync(new URL('../dist/app.js', import.meta.url), 'utf8');
const configure = fs.readFileSync(new URL('../dist/index.html', import.meta.url), 'utf8');

function generate({mission = 'Sensor Check', mode = 'manual', scale = 3, probes = false, bfs = false, faces = [1, 1]} = {}) {
  const nodes = new Map();
  const classList = {add() {}, remove() {}, toggle() {}};
  const element = selector => {
    if (selector === '#related-rules') {
      return element('#mission-sheet').innerHTML.includes('id="related-rules"') ? {} : null;
    }
    if (!nodes.has(selector)) {
      nodes.set(selector, {
        classList,
        checked: false,
        value: '',
        innerHTML: '',
        on: {},
        addEventListener(kind, handler) { this.on[kind] = handler; },
        insertAdjacentHTML(_, markup) { this.innerHTML += markup; },
      });
    }
    return nodes.get(selector);
  };
  const document = {
    body: {classList},
    querySelector: element,
    querySelectorAll: selector => selector === '.check-list input:checked' && probes
      ? [{value: 'enhanced-probes'}]
      : [],
  };
  const draws = [];
  const math = Object.create(Math);
  math.random = () => {
    const face = faces[draws.length];
    assert.ok(Number.isInteger(face), 'Unexpected dice draw');
    draws.push(face);
    return (face - 0.5) / 6;
  };
  element('#scale').value = String(scale);
  element('input[name="selection"]:checked').value = mode;
  element('#bfs').checked = bfs;
  element('#manual-mission').options = [];
  const context = vm.createContext({
    document,
    Math: math,
    window: {scrollTo() {}, alert: message => assert.fail(message)},
  });
  vm.runInContext(source, context);
  element('#manual-mission').value = mission;
  element('#generate-btn').on.click();
  element('#open-sheet').on.click();
  assert.deepEqual(draws, faces);
  const result = vm.runInContext('JSON.stringify({mission:state.mission.name, log:state.log})', context);
  return {...JSON.parse(result), draws, sheet: element('#mission-sheet').innerHTML};
}

function card(sheet, heading) {
  const start = sheet.indexOf(`<h3>${heading}</h3>`);
  assert.notEqual(start, -1, heading);
  return sheet.slice(start, sheet.indexOf('</article>', start));
}

function assertProbeContext(sheet) {
  const scanning = sheet.match(/<strong>Scanning & probes<\/strong><p>([^<]+)<\/p><span>p\. 233<\/span>/);
  assert.ok(scanning, 'Separate scanning and probes reference');
  for (const text of ['2 hexes with line of sight', '+3 TN', 'End Phase timing and eligibility',
    'general active probes (p. 197)', 'ECM (p. 200)', 'Fog of War probe procedure (p. 230)',
    'minefield detection (p. 156 and v0.2 errata, PDF p. 4)']) {
    assert.ok(scanning[1].includes(text), text);
  }
}

function assertProbeHelper() {
  assert.match(configure, /<label><input type="checkbox" value="enhanced-probes"><span><strong>Enhanced Probes<\/strong><small>Optional hidden-unit detection · p\. 231<\/small>/);
  assert.match(configure, /Forced Withdrawal<\/strong><small>Optional in Standard Missions · p\. 230/);
}

test('CR-001-B1-EP-OFF and CR-001-B1-EP-ON preserve mission, log and exact dice', () => {
  assertProbeHelper();
  const off = generate();
  const on = generate({probes: true});
  assert.equal(off.mission, 'Sensor Check');
  assert.deepEqual(off.draws, [1, 1]);
  assert.ok(off.log.some(entry => entry.result.includes('2 · No Complication')));
  assert.doesNotMatch(off.sheet, /Enhanced Probes/);
  assert.match(on.sheet, /<strong>Enhanced Probes<\/strong><p>A probe can detect hidden units while its unit moves\.<\/p><span>p\. 231<\/span>/);
  assert.match(on.sheet, /Apply Enhanced Probes only if all players agreed before play\./);
  for (const result of [off, on]) assertProbeContext(result.sheet);
  for (const key of ['mission', 'log', 'draws']) assert.deepEqual(off[key], on[key], key);
});

test('Enhanced Probes toggle leaves all ordinary mission selection rolls and frequencies invariant', () => {
  const first = ['Ambush', 'Annihilation', 'Dominate', 'Extraction', 'Focal Point', 'General Melee'];
  const second = ['Control the Field', 'Hold the Line', 'Objective Raid', 'Sensor Check', 'Steel Rain', 'Urban Sweep'];

  function verify(scale, mission, faces) {
    const off = generate({mode: 'random', scale, faces});
    const on = generate({mode: 'random', scale, faces, probes: true});
    assert.equal(off.mission, mission);
    for (const key of ['mission', 'log', 'draws']) assert.deepEqual(on[key], off[key], key);
    return off.mission;
  }

  const frequencies = {};
  for (let group = 1; group <= 6; group++) {
    for (let pick = 1; pick <= 6; pick++) {
      const expected = (group <= 3 ? first : second)[pick - 1];
      const usesRestrictedTable = (group <= 3 && pick !== 2) || expected === 'Steel Rain';
      const complication = usesRestrictedTable ? [1] : [1, 1];
      const extraTrigger = expected === 'Annihilation' ? [1] : [];
      const actual = verify(3, expected, [group, pick, ...complication, ...extraTrigger]);
      frequencies[actual] = (frequencies[actual] ?? 0) + 1;
    }
  }
  assert.equal(Object.keys(frequencies).length, 12);
  assert.ok(Object.values(frequencies).every(count => count === 3));
  for (const scale of [1, 2]) {
    first.forEach((mission, i) => verify(scale, mission, [i + 1, ...(i === 1 ? [1, 1, 1] : [1])]));
  }
});

test('CR-001-B1-SC-01 through SC-08 render the exact accepted rules wording and departure reference', () => {
  const {sheet} = generate();
  const victory = card(sheet, 'Victory conditions');
  const wording = [
    'Keep a separate total of successful enemy-unit scans for each scanning unit.',
    'Beginning on Turn 5, a unit that has successfully scanned at least one enemy unit may exit through its own home edge.',
    'Upon qualifying departure, its side earns 1 VP for each successful scan performed by that unit.',
    'Successful scans of the same enemy unit on different turns count separately.',
    'A unit that does not make a qualifying departure earns no Sensor Check scan VP.',
  ].join(' ');
  assert.ok(victory.includes(wording));
  assert.match(victory, /A permitted displacement off the unit’s home edge can qualify under the departure rules \(p\. 225\)/);
  assert.match(victory, /pp\. 213, 217, 225, 227, 233/);
  assertProbeContext(sheet);
});

test('CR-001-B4-EXT-ODD, EXT-EVEN, EXT-LEGAL, EXT-CENTER, EXT-SPILL, EXT-MAPS and EXT-UNUSABLE application boundary', () => {
  const {sheet} = generate({mission: 'Extraction', bfs: true, faces: [1]});
  const setup = card(sheet, 'Setup & deployment');
  for (const text of [
    '<strong>Objective counters</strong><p>None.</p>',
    'two groups as evenly as possible and assigns any odd unit to either group',
    'The Attacker chooses one group.',
    'within two hexes of Hex 1509, using Hex 1509 on the left mapsheet when playing on two separate mapsheets',
    'For each unit, use only hexes it can legally reach from its own home edge with its available movement modes and MP.',
    'Fill the legal initial deployment area before placing excess units in legal adjacent hexes.',
    'The remaining Defender units enter from their home edge on Turn 1 using standard deployment.',
    'The Attacker uses standard deployment.',
    'If Battlefield Support is in use, the Attacker cannot place emplacements, minefields or artillery pre-designated hexes within two hexes of Hex 1509.',
    'If Hex 1509 itself is unsuitable, use the otherwise legal surrounding deployment hexes within two hexes of the fixed reference.',
    'If the entire initial deployment area is unusable, resolve placement with the other players outside the app.',
    'The deployment reference and Battlefield Support exclusion remain centered on Hex 1509.',
    'No alternate placement procedure is specified (p. 215).',
    'Box Canyon (paper), Crystalline Canyon (all versions)',
    'pp. 213, 215, 227',
  ]) assert.ok(setup.includes(text), text);
  assert.doesNotMatch(setup, /nearest|non-violating|p\. 231/);
  assert.match(sheet, /8 turns unless Random Duration/);
  assert.match(card(sheet, 'Victory conditions'), /Unit Victory Points\./);
});

test('CR-001-B4-FOCAL-LEGAL, FOCAL-FALLBACK and FOCAL-MAPS wording', () => {
  const {sheet} = generate({mission: 'Focal Point', faces: [1]});
  const setup = card(sheet, 'Setup & deployment');
  for (const text of [
    'Place one objective counter on Hex 1509, using Hex 1509 on the left mapsheet when playing on two separate mapsheets.',
    'a control radius of two hexes and no objective variants',
    '<strong>Deployment</strong><p>Standard deployment.</p>',
    'reachable by ’Mechs using ground movement from all home edges or deployment zones',
    'Exclude terrain that damages or instantly destroys units.',
    'place it in the nearest legal hex',
    'If several legal hexes are equally near, the placing player chooses.',
    'If all players agree that the required location would impede fair or enjoyable play, use the nearest legal hex everyone agrees on (p. 231).',
    'Box Canyon (paper), Crystalline Canyon (all versions)',
    'pp. 213, 216, 231–232',
  ]) assert.ok(setup.includes(text), text);
  assert.doesNotMatch(setup, /initial deployment area is unusable/);
  assert.match(sheet, /8 turns unless Random Duration/);
  assert.match(card(sheet, 'Victory conditions'), /3 Victory Points in the End Phase of each turn/);
});

test('CR-001-B4-UNRELATED-DOM preserves Dominate setup and victory', () => {
  const {sheet} = generate({mission: 'Dominate', faces: [1]});
  const setup = card(sheet, 'Setup & deployment');
  assert.match(setup, /short edges/);
  assert.match(setup, /<strong>Objective counters<\/strong><p>None\.<\/p>/);
  assert.doesNotMatch(setup, /Terrain contingency|Hex 1509|Forbidden maps/);
  assert.match(card(sheet, 'Victory conditions'), /Turn 6.*opponent’s home edge|opponent’s home edge.*Turn 6/);
});
