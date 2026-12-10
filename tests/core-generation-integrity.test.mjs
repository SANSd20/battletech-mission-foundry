import assert from 'node:assert/strict';
import fs from 'node:fs';
import test, {after} from 'node:test';
import vm from 'node:vm';

const source = fs.readFileSync(new URL('../dist/app.js', import.meta.url), 'utf8');
const evidence = {};

after(() => {
  const target = process.env.CR001_C2_EVIDENCE_PATH;
  if (target) fs.writeFileSync(target, JSON.stringify(evidence, null, 2) + '\n');
});

function createApp() {
  const elements = new Map();
  const alerts = [];
  const faces = [];
  let cursor = 0;
  function node(selector) {
    if (selector === '#related-rules') return node('#mission-sheet').innerHTML.includes('id="related-rules"') ? {} : null;
    if (!elements.has(selector)) {
      const classes = new Set();
      elements.set(selector, {
        value: '', checked: false, innerHTML: '', options: [], handlers: {},
        classList: {
          add: key => classes.add(key),
          remove: key => classes.delete(key),
          contains: key => classes.has(key),
          toggle(key, active) { if (active) classes.add(key); else classes.delete(key); },
        },
        addEventListener(kind, handler) { this.handlers[kind] = handler; },
        insertAdjacentHTML(_, markup) { this.innerHTML += markup; },
      });
    }
    return elements.get(selector);
  }
  const views = ['configure', 'generate', 'sheet'];
  node('#view-configure').classList.add('active-view');
  const steps = views.map(step => Object.assign(node(step), {dataset:{step}}));
  const document = {
    body: node('body'),
    querySelector: node,
    querySelectorAll(selector) {
      if (selector === '.view') return views.map(view => node('#view-' + view));
      if (selector === '.step') return steps;
      return [];
    },
  };
  const math = Object.create(Math);
  math.random = () => {
    assert.ok(cursor < faces.length, 'Unexpected extra die draw');
    return (faces[cursor++] - 0.5) / 6;
  };
  const context = vm.createContext({document, Math:math, window:{scrollTo(){}, alert:text => alerts.push(text)}});
  vm.runInContext(source, context);
  const getState = () => vm.runInContext('state', context);
  const snap = () => JSON.parse(JSON.stringify(getState()));
  const setFaces = values => { faces.splice(0, faces.length, ...values); cursor = 0; };
  const click = (selector, values) => {
    setFaces(values);
    node(selector).handlers.click();
    return cursor;
  };
  return {
    node, alerts, getState, snap, click,
    step: name => node(name).handlers.click(),
    form(mission, scale = 3, mode = 'manual', bfs = false) {
      node('#scale').value = String(scale);
      node('#manual-mission').value = mission;
      node('input[name="selection"]:checked').value = mode;
      node('#bfs').checked = bfs;
    },
    diagnostic(values) {
      setFaces(values);
      try { vm.runInContext('build()', context); }
      catch (error) {
        assert.equal(error.constructor.name, 'GenerationError');
        return {message:error.message, count:cursor, log:JSON.parse(JSON.stringify(error.log))};
      }
      assert.fail('Expected bounded rejection');
    },
    get view() { return views.find(view => node('#view-' + view).classList.contains('active-view')); },
    get sheet() { return node('#mission-sheet').innerHTML; },
    get generated() { return node('#roll-log').innerHTML; },
  };
}

const idFor = name => 'CR-001-B2-' + name;
const labels = {
  Master: {2:'No Complication',3:'Knife-Fight',4:'Edge',5:'Edge: Commanders',6:'Random Duration',7:'Battlefield Conditions',9:'Fog of War',10:'Fog of War: Thicker Fog',11:'Waves',12:'No Complication'},
  Restricted: {1:'No Complication',2:'Edge',4:'Random Duration',5:'Battlefield Conditions'},
};
const reasons = {
  duration: 'Random Duration is prohibited for this mission.',
  duplicate: 'Duplicate applied complication.',
  edge: 'Incompatible Edge complications.',
  fog: 'Incompatible Fog of War complications.',
};
function checkRecords(log, supplied, expected, trigger) {
  const chronology = log.map(row => row.attempt).filter(Boolean);
  const rolls = chronology.filter(a => a.kind === 'complication');
  assert.deepEqual(rolls.map(a => [a.origin, a.total, a.reason]), expected.map(([o,t,why]) => [o,t,why ? reasons[why] : null]));
  const missionDice = chronology[0];
  assert.equal(missionDice.kind, 'mission');
  let cursor = 0;
  const indexes = {primary:0,additional:0};
  for (const a of chronology) {
    assert.deepEqual(a.faces, supplied.slice(cursor, cursor + a.faces.length));
    cursor += a.faces.length;
    if (a.kind !== 'complication') continue;
    assert.equal(a.tablePage, 213);
    assert.equal(a.replacement, indexes[a.origin]++);
    assert.equal(a.candidate, labels[a.table][a.total]);
    assert.equal(a.faces.length, a.table === 'Master' ? 2 : 1);
    assert.equal(a.total, a.faces.reduce((sum, face) => sum + face, 0));
    assert.equal(a.disposition, a.reason ? 'rejected' : 'accepted');
    assert.equal(a.effectId === null, a.candidate === 'No Complication');
    const row = log.find(entry => entry.attempt === a);
    assert.match(row.text, new RegExp(a.replacement === 0 ? 'Initial lookup' : 'Replacement ' + a.replacement));
    assert.ok(row.text.includes('[' + a.faces.join(', ') + ']'));
    assert.ok(row.result.endsWith(a.total + ' · ' + a.candidate));
  }
  const triggers = chronology.filter(a => a.kind === 'trigger');
  assert.deepEqual(triggers.map(a => a.total), trigger === null ? [] : [trigger]);
  if (trigger !== null) {
    const pos = chronology.indexOf(triggers[0]);
    assert.equal(chronology[pos - 1].origin, 'primary');
    assert.equal(chronology[pos - 1].disposition, 'accepted');
    assert.equal(triggers[0].rollAdditional, trigger >= 4);
    assert.ok(chronology.slice(pos + 1).filter(a => a.kind === 'complication').every(a => a.origin === 'additional'));
  }
  const firstEnvironment = chronology.findIndex(a => a.kind === 'condition');
  if (firstEnvironment !== -1) {
    assert.ok(chronology.slice(firstEnvironment).every(a => ['condition', 'severity'].includes(a.kind)));
  }
  return rolls;
}

// Each tuple preserves the approved deterministic input; trailing faces are sentinels.
const annihilation = [
  ["TRIGGER-1", [2, 2, 1], 3, 4, 1, null, []],
  ["TRIGGER-2", [2, 2, 2, 6, 6], 3, 4, 2, null, []],
  ["TRIGGER-3", [2, 2, 3], 3, 4, 3, null, []],
  ["TRIGGER-4", [2, 2, 4, 1, 2], 5, 4, 4, 3, []],
  ["TRIGGER-5", [2, 2, 5, 1, 2], 5, 4, 5, 3, []],
  ["TRIGGER-6", [2, 2, 6, 1, 2], 5, 4, 6, 3, []],
  ["DUPLICATE", [2, 2, 4, 2, 2, 1, 2], 7, 4, 4, 3, [[4, "duplicate"]]],
  ["DURATION", [2, 2, 4, 3, 3, 1, 2], 7, 4, 4, 3, [[6, "duration"]]],
  ["EDGE-FORWARD", [2, 2, 4, 2, 3, 1, 2], 7, 4, 4, 3, [[5, "edge"]]],
  ["EDGE-REVERSE", [2, 3, 4, 2, 2, 1, 2], 7, 5, 4, 3, [[4, "edge"]]],
  ["FOG-FORWARD", [4, 5, 4, 4, 6, 1, 2], 7, 9, 4, 3, [[10, "fog"]]],
  ["FOG-REVERSE", [4, 6, 4, 4, 5, 1, 2], 7, 10, 4, 3, [[9, "fog"]]],
  ["REPEAT-REJECT", [2, 2, 4, 2, 2, 3, 3, 2, 2, 1, 2], 11, 4, 4, 3, [[4, "duplicate"], [6, "duration"], [4, "duplicate"]]],
  ["ABSENCE", [2, 2, 4, 6, 6], 5, 4, 4, 12, []],
  ["EDGE-EXACT", [2, 2, 4, 2, 3, 1, 2], 7, 4, 4, 3, [[5, "edge"]]],
  ["NONE-2-2", [1, 1, 4, 1, 1], 5, 2, 4, 2, []],
  ["NONE-2-12", [1, 1, 4, 6, 6, 1, 2], 5, 2, 4, 12, []],
  ["NONE-12-2", [6, 6, 4, 1, 1], 5, 12, 4, 2, []],
  ["NONE-12-12", [6, 6, 4, 6, 6], 5, 12, 4, 12, []],
  ["PRIMARY-ABSENCE", [1, 1, 4, 1, 2], 5, 2, 4, 3, []],
  ["BC-PRIMARY", [3, 4, 4, 1, 2, 4, 5, 6], 8, 7, 4, 3, []],
  ["BC-ADDITIONAL", [2, 2, 4, 3, 4, 2, 2], 7, 4, 4, 7, []],
  ["BC-ADDITIONAL-EXTENDED", [2, 2, 4, 3, 4, 2, 2], 7, 4, 4, 7, []],
  ["BC-ADDITIONAL-SEVERITY", [2, 2, 4, 3, 4, 4, 5, 2], 8, 4, 4, 7, []],
  ["BC-DUPLICATE", [3, 4, 4, 3, 4, 1, 2, 2, 2], 9, 7, 4, 3, [[7, "duplicate"]]],
  ["BC-ADDITIONAL-TWICE", [2, 2, 4, 3, 4, 1, 6, 5, 6, 1, 3, 5], 12, 4, 4, 7, []],
  ["BC-EXHAUSTION", [2, 2, 4, 3, 4, 1, 6, 5, 6, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 6, 6], 51, 4, 4, 7, []],
  ["ORIGINAL", [1, 2, 3, 3, 3, 4, 4, 2, 3, 3, 4, 4, 5, 2, 2, 2], 16, 7, 4, 5, []],
];

function verifySuccess(name, {mission, scale = 3, mode = 'manual', dice, used, expected, trigger = null}) {
  const app = createApp();
  app.form(mission, scale, mode);
  assert.equal(app.click('#generate-btn', dice), used);
  assert.equal(app.alerts.length, 0);
  assert.equal(app.node('#variant-action-error').hidden, true);
  assert.equal(app.node('#variant-action-error').textContent, '');
  assert.equal(app.view, 'generate');
  const snapshot = app.snap();
  assert.equal(snapshot.mission.name, mission);
  assert.equal(snapshot.config.scale, scale);
  assert.equal(snapshot.config.selection, mode);
  const records = checkRecords(snapshot.log, dice, expected, trigger);
  const [primary, additional = null] = records.filter(a => a.disposition === 'accepted');
  assert.deepEqual(snapshot.complication.primary, primary);
  assert.deepEqual(snapshot.complication.additional, additional);
  assert.equal(snapshot.complication.trigger?.total ?? null, trigger);
  assert.deepEqual(snapshot.effects, [primary, additional].filter(a => a?.effectId && a.effectId !== 'conditions'));
  app.step('sheet');
  assert.equal(app.view, 'sheet');
  assert.ok(app.sheet.includes(primary.total + ' · ' + primary.candidate));
  assert.doesNotMatch(app.sheet, /Rejected:|complication reroll/i);
  assert.deepEqual(app.snap(), snapshot);
  evidence[idFor(name)] = {used, accepted:snapshot.complication, attempts:records, log:snapshot.log, effects:snapshot.effects,
    conditions:snapshot.conditions, publication:{mission, scale, mode, generatedView:'generate', sheetView:app.view}};
}

for (const [name,dice,used,primary,trigger,additional,rejected] of annihilation) {
  test(idFor('AN-' + name), () => {
    const expected = [
      ...(name === 'ORIGINAL' ? [['primary',6,'duration']] : []),
      ['primary',primary,null],
      ...rejected.map(([total, reason]) => ['additional',total,reason]),
      ...(additional === null ? [] : [['additional',additional,null]]),
    ];
    if (name === 'BC-EXHAUSTION') {
      verifyExhaustion('AN-' + name, {
        mission:'Annihilation', dice, used, expected, trigger, prior:'Focal Point', priorView:'sheet',
        environmentOrigin:'additional',
      });
      return;
    }
    verifySuccess('AN-' + name, {mission:'Annihilation', mode:name === 'ORIGINAL' ? 'random' : 'manual', dice, used, expected, trigger});
    const result = evidence[idFor('AN-' + name)];
    if (additional === 7) {
      assert.equal(result.conditions.length, name === 'BC-ADDITIONAL-TWICE' ? 2 : 1);
      assert.ok(result.conditions.every(condition => condition.origin === 'additional'));
    }
  });
}

for (const [name, mission, scale, dice, used] of [
  ['ATTR-AMBUSH-REROLL','Ambush',2,[4,2],2],
  ['ATTR-DOMINATE-REROLL','Dominate',2,[4,2],2],
  ['ATTR-AMBUSH-REPEATED-REROLLS','Ambush',1,[4,4,4,2],4],
  ['GUARD-PRIMARY-LAST','Ambush',1,[...Array(20).fill(4),2,6],21],
]) {
  test(idFor(name), () => {
    const expected = [...Array.from({length:used-1}, () => ['primary',4,'duration']), ['primary',2,null]];
    verifySuccess(name, {mission,scale,dice,used,expected});
  });
}

test(idFor('GUARD-ADDITIONAL-LAST'), () => {
  const dice = [2,2,4,...Array(40).fill(2),1,2,6,6];
  const expected = [['primary',4,null], ...Array.from({length:20}, () => ['additional',4,'duplicate']), ['additional',3,null]];
  verifySuccess('GUARD-ADDITIONAL-LAST', {mission:'Annihilation',dice,used:45,expected,trigger:4});
});

function verifyExhaustion(name, {mission, scale = 3, dice, used, expected, trigger = null, prior, priorView, environmentOrigin}) {
  const app = createApp();
  if (prior) {
    app.form(prior, 3, 'manual', true);
    const initial = prior === 'Focal Point' ? [5,2,2] : [3,4,2,2];
    assert.equal(app.click('#generate-btn', initial), initial.length);
    app.step(priorView);
    assert.equal(app.snap().conditions.length, 1);
  }
  app.form(mission, scale);
  const before = app.getState();
  const serialized = JSON.stringify(before);
  const view = app.view;
  const sheet = app.sheet;
  const log = app.generated;
  const publication = app.node('#variant-publication').textContent;
  const action = view === 'sheet' ? '#reroll' : '#generate-btn';
  assert.equal(app.click(action, dice), used);
  assert.strictEqual(app.getState(), before);
  assert.equal(JSON.stringify(app.getState()), serialized);
  assert.equal(app.sheet, sheet);
  assert.equal(app.generated, log);
  assert.equal(app.view, view);
  assert.equal(app.node('#manual-mission').value, mission);
  assert.equal(app.node('#scale').value, String(scale));
  assert.equal(app.node('#bfs').checked, false);
  assert.equal(app.alerts.length, 0);
  const notice = app.node('#variant-action-error');
  assert.equal(notice.hidden, false);
  assert.equal(app.node('#variant-publication').textContent, publication);
  const failureNotice = notice.textContent;
  assert.ok(failureNotice.startsWith(prior
    ? 'Replacement mission could not be generated. '
    : 'Mission could not be generated. '));
  const failure = environmentOrigin
    ? environmentOrigin + ' Battlefield Conditions slot 2'
    : (trigger === null ? 'primary' : 'additional') + ' complication';
  assert.match(notice.textContent, new RegExp('valid ' + failure + '.*21 attempts'));
  assert.equal(notice.textContent.includes('previous mission'), Boolean(prior));
  assert.match(notice.textContent, /Please try again/);
  if (!prior) {
    app.step('generate');
    app.step('sheet');
    assert.equal(app.view, 'configure');
    assert.equal(app.snap().mission, null);
  } else {
    app.step('generate');
    app.step('sheet');
    assert.equal(app.view, 'sheet');
    assert.equal(app.snap().mission.name, prior);
    assert.equal(app.snap().config.bfs, true);
    assert.match(app.sheet, /BFS enabled/);
  }
  const diagnostic = app.diagnostic(dice);
  assert.equal(diagnostic.count, used);
  const attempts = checkRecords(diagnostic.log, dice, expected, trigger);
  if (environmentOrigin) {
    assert.equal(attempts.at(-1).effectId, 'conditions');
    assert.equal(attempts.at(-1).origin, environmentOrigin);
    const environment = diagnostic.log.map(row => row.attempt).filter(a => a?.kind === 'condition');
    assert.deepEqual(environment.slice(0, 2).map(a => [a.total, a.disposition]), [[7, 'directive'], [11, 'accepted']]);
    assert.equal(environment.length, 23);
    assert.ok(environment.slice(2).every((a, index) => a.origin === environmentOrigin && a.slot === 2
      && a.replacement === index && a.total === 2 && a.disposition === 'rejected'));
    assert.ok(diagnostic.log.every(row => row.attempt?.kind !== 'severity'));
  }
  evidence[idFor(name)] = {used, attempts, log:diagnostic.log, notice:failureNotice,
    publication:{before:before.mission?.name ?? null, after:app.snap().mission?.name ?? null, unchanged:true, view, retainedDraft:{mission,scale}, retainedConditions:before.conditions}};
}

for (const [name, prior, priorView] of [['GUARD-PRIMARY-FRESH',null,null], ['GUARD-PRIMARY-EXISTING','Focal Point','generate']]) {
  test(idFor(name), () => {
    const fresh = prior === null;
    const dice = fresh ? [...Array(21).fill(4),6,6] : [...Array(42).fill(3),1];
    const expected = Array.from({length:21}, () => ['primary',fresh ? 4 : 6,'duration']);
    verifyExhaustion(name, {mission:fresh ? 'Ambush' : 'Annihilation',scale:fresh ? 1 : 3,dice,used:fresh ? 21 : 42,expected,prior,priorView});
  });
}

for (const [name, prior] of [['GUARD-ADDITIONAL-FRESH',null], ['GUARD-ADDITIONAL-EXISTING','Sensor Check']]) {
  test(idFor(name), () => {
    const dice = [2,2,4,...Array(42).fill(2),6,6];
    const expected = [['primary',4,null], ...Array.from({length:21}, () => ['additional',4,'duplicate'])];
    verifyExhaustion(name, {mission:'Annihilation',dice,used:45,expected,trigger:4,prior,priorView:'sheet'});
  });
}

test(idFor('GUARD-RETRY'), () => {
  const app = createApp();
  app.form('Ambush',1);
  assert.equal(app.click('#generate-btn', Array(21).fill(4)), 21);
  assert.equal(app.view, 'configure');
  assert.equal(app.snap().log.length, 0);
  assert.equal(app.node('#manual-mission').value, 'Ambush');
  const notice = app.node('#variant-action-error');
  assert.equal(notice.hidden, false);
  assert.equal(notice.textContent,
    'Mission could not be generated. A valid primary complication could not be rolled after 21 attempts. Please try again.');
  assert.equal(app.click('#generate-btn', [4,2]), 2);
  assert.equal(notice.hidden, true);
  assert.equal(notice.textContent, '');
  const result = app.snap();
  const attempts = checkRecords(result.log, [4,2], [['primary',4,'duration'],['primary',2,null]], null);
  assert.equal(result.config.scale, 1);
  assert.equal(app.view, 'generate');
  assert.equal(app.alerts.length, 0);
  assert.doesNotMatch(app.sheet, /Random Duration/);
  evidence[idFor('GUARD-RETRY')] = {used:2, attempts, accepted:result.complication, log:result.log,
    publication:{mission:result.mission.name, scale:result.config.scale, view:app.view, failedDraftRetained:true}};
});

for (const [name, mission, dice, total, table] of [
  ['SHEET-DURATION','Focal Point',[4],4,'Restricted'],
  ['SHEET-WAVES','Urban Sweep',[5,6],11,'Master'],
  ['SHEET-AUTO-FOG','General Melee',[1],1,'Restricted'],
]) {
  test(idFor(name), () => {
    verifySuccess(name, {mission,dice,used:dice.length,expected:[['primary',total,null]]});
    const result = evidence[idFor(name)];
    assert.equal(result.accepted.primary.table, table);
    if (name === 'SHEET-AUTO-FOG') {
      assert.deepEqual(result.effects, []);
      const app = createApp();
      app.form(mission);
      app.click('#generate-btn', dice);
      assert.match(app.sheet, /Fog of War.*Thicker Fog/);
    }
  });
}

test('Unexpected errors propagate without replacing the previous state', () => {
  const app = createApp();
  app.form('Focal Point');
  app.click('#generate-btn', [2]);
  const prior = app.getState();
  app.form('Annihilation');
  assert.throws(() => app.click('#generate-btn', [2]), /Unexpected extra die draw/);
  assert.strictEqual(app.getState(), prior);
  assert.equal(app.alerts.length, 0);
  assert.equal(app.node('#variant-action-error').hidden, true);
  assert.equal(app.node('#variant-action-error').textContent, '');
  assert.equal(app.view, 'generate');
});
