import assert from 'node:assert/strict';
import fs from 'node:fs';
import test, {after} from 'node:test';
import vm from 'node:vm';

const source = fs.readFileSync(new URL('../dist/app.js', import.meta.url), 'utf8');
const evidence = {};
after(() => {
  if (process.env.CR001_C3_EVIDENCE_PATH) {
    fs.writeFileSync(process.env.CR001_C3_EVIDENCE_PATH, JSON.stringify(evidence, null, 2) + '\n');
  }
});

function createApp(mission = 'Sensor Check', mode = 'manual') {
  const nodes = new Map();
  const views = ['configure', 'generate', 'sheet'];
  const alerts = [];
  const node = selector => {
    if (selector === '#related-rules') return node('#mission-sheet').innerHTML.includes('id="related-rules"') ? {} : null;
    if (!nodes.has(selector)) {
      const classes = new Set();
      nodes.set(selector, {
        value:'', checked:false, innerHTML:'', options:[], handlers:{}, dataset:{step:selector},
        classList:{
          add:key => classes.add(key), remove:key => classes.delete(key),
          contains:key => classes.has(key),
          toggle(key, active) { if (active) classes.add(key); else classes.delete(key); },
        },
        addEventListener(kind, handler) { this.handlers[kind] = handler; },
        insertAdjacentHTML(_, markup) { this.innerHTML += markup; },
      });
    }
    return nodes.get(selector);
  };
  node('#view-configure').classList.add('active-view');
  const document = {
    body:node('body'), querySelector:node,
    querySelectorAll:selector => selector === '.view' ? views.map(view => node('#view-' + view))
      : selector === '.step' ? views.map(node) : [],
  };
  const math = Object.create(Math);
  const context = vm.createContext({document, Math:math, window:{scrollTo(){}, alert:text => alerts.push(text)}});
  vm.runInContext(source, context);

  function execute(dice, action) {
    let cursor = 0;
    math.random = () => {
      assert.ok(cursor < dice.length, 'Unexpected extra die draw');
      return (dice[cursor++] - 0.5) / 6;
    };
    const result = action();
    return {used:cursor, result};
  }

  const app = {
    alerts, node,
    form(name, selection = 'manual', bfs = false) {
      node('#scale').value = '3';
      node('#manual-mission').value = name;
      node('input[name="selection"]:checked').value = selection;
      node('#bfs').checked = bfs;
    },
    click: selector => node(selector).handlers.click(),
    generate(dice, button = '#generate-btn') { return execute(dice, () => app.click(button)).used; },
    diagnose(dice) {
      return execute(dice, () => {
        try { vm.runInContext('build()', context); }
        catch (error) {
          assert.equal(error.constructor.name, 'GenerationError');
          return JSON.parse(JSON.stringify(error.log));
        }
        assert.fail('Expected GenerationError');
      });
    },
    snap: () => JSON.parse(vm.runInContext('JSON.stringify(state)', context)),
    get generated() { return node('#roll-log').innerHTML; },
    get sheet() { return node('#mission-sheet').innerHTML; },
    get view() { return views.find(view => node('#view-' + view).classList.contains('active-view')); },
  };
  app.form(mission, mode);
  return app;
}

const prefix = 'CR-001-B2-';
const ord = (scope, id) => scope + '-' + String(id).padStart(2, '0');
const lookupLabels = {
  2:'Extreme Cold', 3:'Extreme Cold', 4:'Wind', 5:'Snowfall', 6:'Night', 7:'Roll Twice',
  8:'Rain', 9:'Gravity', 10:'Low Visibility', 11:'Extreme Heat', 12:'Extreme Heat',
};
const effectIds = {2:'cold', 3:'cold', 4:'wind', 5:'snowfall', 6:'night', 7:null, 8:'rain', 9:'gravity', 10:'lowVisibility', 11:'heat', 12:'heat'};
const ignores = 'Further Roll Twice results are ignored.';
const duplicate = 'Duplicate battlefield condition.';
const precipitation = 'Rain and Snowfall are incompatible.';
const temperature = 'Extreme Heat and Extreme Cold are incompatible.';
const levels = [1, 1, 1, 2, 2, 3];
const gravities = [0.5, 0.8, 1.2, 1.5, 1.5, 2];
const repeated = (count, first, second) => Array.from({length:count}, () => [first, second]).flat();
const accepted = (slot, total, replacement = 0) => [slot, replacement, total, 'accepted', null];
const rejected = (slot, total, reason, replacement = 0) => [slot, replacement, total, 'rejected', reason];
const directive = [null, 0, 7, 'directive', null];

function checkDraws(log, dice, used) {
  const records = log.flatMap(row => row.attempt ? [row.attempt] : []);
  assert.deepEqual(records.flatMap(record => record.faces), dice.slice(0, used));
  const firstCondition = records.findIndex(record => record.kind === 'condition');
  if (firstCondition !== -1) {
    const environment = records.slice(firstCondition);
    assert.ok(environment.every(record => ['condition', 'severity'].includes(record.kind)));
    const firstSeverity = environment.findIndex(record => record.kind === 'severity');
    if (firstSeverity !== -1) assert.ok(environment.slice(firstSeverity).every(record => record.kind === 'severity'));
  }
  return records;
}

function checkEnvironment(records, selections, severities, parent) {
  const found = records.filter(record => record.kind === 'condition');
  assert.deepEqual(found.map(a => [a.slot, a.replacement, a.total, a.disposition, a.reason]), selections);
  for (const a of found) {
    assert.equal(a.faces.length, 2);
    assert.equal(a.total, a.faces[0] + a.faces[1]);
    assert.equal(a.candidate, lookupLabels[a.total]);
    assert.equal(a.effectId, effectIds[a.total]);
    assert.equal(a.tablePage, 227);
    assert.equal(a.origin, parent.origin);
    assert.deepEqual(a.parent, parent);
    if (a.effectId) assert.equal(a.page, [2,3,11,12].includes(a.total) ? 120 : 121);
  }
  const actual = records.filter(record => record.kind === 'severity');
  assert.deepEqual(actual.map(a => [a.lookups.map(x => x.total), a.faces[0], a.base, a.adjustment, a.value, a.unit]), severities);
  for (const a of actual) {
    assert.equal(a.faces.length, 1);
    assert.equal(a.origin, parent.origin);
    assert.deepEqual(a.parent, parent);
    assert.equal(a.effectId, a.lookups[0].effectId);
    assert.equal(a.page, a.effectId === 'gravity' ? 121 : 120);
    assert.ok(a.lookups.every(lookup => found.some(candidate => candidate.disposition === 'accepted'
      && candidate.slot === lookup.slot && candidate.replacement === lookup.replacement)));
  }
}

function checkSuccess(id, app, dice, used, selections, severities, labels, origin = 'primary') {
  assert.equal(app.generate(dice), used);
  assert.deepEqual(app.alerts, []);
  assert.equal(app.view, 'generate');
  const snap = app.snap();
  const records = checkDraws(snap.log, dice, used);
  const parent = snap.complication[origin];
  assert.equal(parent.effectId, 'conditions');
  checkEnvironment(records, selections, severities, parent);
  assert.deepEqual(snap.conditions.map(a => a.label), labels);
  assert.deepEqual(snap.conditions.flatMap(a => a.lookups), records.filter(a => a.kind === 'condition' && a.disposition === 'accepted'));
  assert.deepEqual(snap.log.filter(row => row.title === 'Applied battlefield condition').map(row => row.result), labels);
  for (const a of snap.conditions) {
    assert.deepEqual(a.parent, parent);
    assert.equal(a.origin, origin);
    assert.ok(a.lookups.every(lookup => lookup.effectId === a.effectId && lookup.page === a.page));
    assert.deepEqual(a.severity, records.find(record => record.kind === 'severity' && record.effectId === a.effectId) ?? null);
  }

  const published = snap.log.filter(row => row.attempt?.kind === 'condition' || row.attempt?.kind === 'severity');
  let last = -1;
  for (const {text, result} of published) {
    const index = app.generated.indexOf(result, last + 1);
    assert.ok(index > last, 'Generate renders each actual environmental outcome in order');
    assert.ok(app.generated.includes(text), 'Generate renders applicable rule, attempt and reason detail');
    last = index;
  }

  app.click('sheet');
  assert.equal(app.view, 'sheet');
  const rows = sheetResults(app.sheet);
  const actual = rows.filter(([heading]) => heading.endsWith('battlefield condition'));
  assert.equal(actual.length, labels.length);
  for (const [index, [heading, detail]] of actual.entries()) {
    assert.equal(heading.toLowerCase(), origin + ' battlefield condition');
    assert.ok(detail.startsWith(labels[index] + '.'));
    assert.ok(detail.includes('Applies throughout the mission.'));
    assert.ok(detail.includes('Core Rulebook pp. ' + snap.conditions[index].page + ', 227.'));
    const adjustment = snap.conditions[index].severity?.adjustment;
    assert.equal(detail.includes('Matching results'), Boolean(adjustment));
    if (adjustment) {
      assert.ok(detail.includes('(' + snap.conditions[index].lookups.map(a => a.total).join(' and ') + ')'));
      assert.ok(detail.includes('base Level ' + snap.conditions[index].severity.base));
      assert.match(detail, /maximum of Level 3/);
    }
  }
  assert.ok(rows.some(([heading, detail]) => heading.toLowerCase() === origin + ' complication'
    && detail.includes(parent.total + ' · Battlefield Conditions') && detail.includes('Rule p. 227')));
  assert.deepEqual(app.snap(), snap);
  evidence[prefix + id] = {dice, used, snap, rows, disposition:'published', views:['generate','sheet']};
  return rows;
}

function sheetResults(sheet) {
  const results = sheet.split('<h3>Generated results</h3>')[1].split('</article>')[0];
  assert.doesNotMatch(results, /Rejected:|Roll Twice|\bSlot \d|Replacement \d|complication reroll/i);
  return [...results.matchAll(/<strong>([^<]+)<\/strong><p>([^<]+)<\/p>/g)].map(([, heading, detail]) => [heading, detail]);
}

for (const [total, faces] of [
  [2,[1,1]], [3,[1,2]], [4,[1,3]], [5,[1,4]], [6,[1,5]], [8,[2,6]],
  [9,[3,6]], [10,[4,6]], [11,[5,6]], [12,[6,6]],
]) {
  const gravity = total === 9;
  const values = gravity ? gravities : [2,3,11,12].includes(total) ? levels : [null];
  for (const [index, value] of values.entries()) {
    const id = ord('BC', total) + (value === null ? '' : '-' + (index + 1));
    const face = index + 1;
    const dice = [3,4,...faces,...(value === null ? [] : [face])];
    const label = lookupLabels[total] + (value === null ? '' : gravity ? ' ' + value + ' G' : ' Level ' + value);
    const severity = value === null ? [] : [[[total],face,value,0,value,gravity ? 'G' : 'Level']];
    test(prefix + id, () => {
      const rows = checkSuccess(id, createApp(), dice, dice.length, [accepted(null,total)], severity, [label]);
      if (total === 4) assert.match(rows[1][1], /Smoke and fog terrain modifications.*Low Visibility/);
      if (total === 5) assert.match(rows[1][1], /Fire or Extreme Heat/);
      if (total === 8) assert.match(rows[1][1], /Extreme Temperatures.*Fire is disabled unless the mission specifies otherwise/);
    });
  }
}

const rt = [
  [1,[1,3,1,5], [accepted(1,4),accepted(2,6)], [], ['Wind','Night']],
  [2,[1,6,1,3,1,5], [rejected(1,7,ignores),accepted(1,4,1),accepted(2,6)], [], ['Wind','Night']],
  [3,[1,3,1,3,1,5], [accepted(1,4),rejected(2,4,duplicate),accepted(2,6,1)], [], ['Wind','Night']],
  [4,[2,6,1,4,1,5], [accepted(1,8),rejected(2,5,precipitation),accepted(2,6,1)], [], ['Rain','Night']],
  [5,[1,4,2,6,1,3], [accepted(1,5),rejected(2,8,precipitation),accepted(2,4,1)], [], ['Snowfall','Wind']],
  [6,[5,6,1,1,1,5,4], [accepted(1,11),rejected(2,2,temperature),accepted(2,6,1)], [[[11],4,2,0,2,'Level']], ['Extreme Heat Level 2','Night']],
  [7,[1,2,6,6,1,5,4], [accepted(1,3),rejected(2,12,temperature),accepted(2,6,1)], [[[3],4,2,0,2,'Level']], ['Extreme Cold Level 2','Night']],
  [8,[1,1,1,2,4], [accepted(1,2),accepted(2,3)], [[[2,3],4,2,1,3,'Level']], ['Extreme Cold Level 3']],
  [9,[5,6,6,6,6], [accepted(1,11),accepted(2,12)], [[[11,12],6,3,1,3,'Level']], ['Extreme Heat Level 3']],
  [10,[3,6,1,3,4], [accepted(1,9),accepted(2,4)], [[[9],4,1.5,0,1.5,'G']], ['Gravity 1.5 G','Wind']],
  [11,[5,6,1,3,4], [accepted(1,11),accepted(2,4)], [[[11],4,2,0,2,'Level']], ['Extreme Heat Level 2','Wind']],
  [12,[1,1,1,3,4], [accepted(1,2),accepted(2,4)], [[[2],4,2,0,2,'Level']], ['Extreme Cold Level 2','Wind']],
  [13,[1,3,3,6,4], [accepted(1,4),accepted(2,9)], [[[9],4,1.5,0,1.5,'G']], ['Wind','Gravity 1.5 G']],
  [14,[1,5,6,6,4], [accepted(1,6),accepted(2,12)], [[[12],4,2,0,2,'Level']], ['Night','Extreme Heat Level 2']],
  [15,[1,1,1,2,1], [accepted(1,2),accepted(2,3)], [[[2,3],1,1,1,2,'Level']], ['Extreme Cold Level 2']],
  [16,[5,6,6,6,3], [accepted(1,11),accepted(2,12)], [[[11,12],3,1,1,2,'Level']], ['Extreme Heat Level 2']],
  [17,[3,6,4,5,1,3,6], [accepted(1,9),rejected(2,9,duplicate),accepted(2,4,1)], [[[9],6,2,0,2,'G']], ['Gravity 2 G','Wind']],
  [18,[3,6,5,6,2,6], [accepted(1,9),accepted(2,11)], [[[9],2,0.8,0,0.8,'G'],[[11],6,3,0,3,'Level']], ['Gravity 0.8 G','Extreme Heat Level 3']],
  [19,[5,6,3,6,2,6], [accepted(1,11),accepted(2,9)], [[[11],2,1,0,1,'Level'],[[9],6,2,0,2,'G']], ['Extreme Heat Level 1','Gravity 2 G']],
  [20,[...repeated(20,1,6),1,3,1,5], [
    ...Array.from({length:20}, (_,i) => rejected(1,7,ignores,i)),accepted(1,4,20),accepted(2,6),
  ], [], ['Wind','Night']],
  [21,[...repeated(20,1,6),1,3,...repeated(20,1,3),1,5], [
    ...Array.from({length:20}, (_,i) => rejected(1,7,ignores,i)),accepted(1,4,20),
    ...Array.from({length:20}, (_,i) => rejected(2,4,duplicate,i)),accepted(2,6,20),
  ], [], ['Wind','Night']],
];

for (const [number, supplied, selections, severities, effects] of rt) {
  const id = ord('RT', number);
  test(prefix + id, () => {
    const dice = [3,4,1,6,...supplied];
    checkSuccess(id, createApp(), dice,
      dice.length, [directive,...selections], severities, effects);
  });
}

for (const [id, mission, prior, head, used, slot, origin, reason, rejectedTotal, faces] of [
  ['RT-22','Sensor Check',false,[3,4,1,6],46,1,'primary',ignores,7,[1,6]],
  ['RT-23','Sensor Check',true,[3,4,1,6,5,6],48,2,'primary',temperature,2,[1,1]],
  ['AN-BC-EXHAUSTION','Annihilation',true,[2,2,4,3,4,1,6,5,6],51,2,'additional',temperature,2,[1,1]],
]) {
  test(prefix + id, () => {
    const app = createApp();
    if (prior) {
      app.form('Focal Point', 'manual', true);
      assert.equal(app.generate([5,4,5,2]), 4);
      app.click('sheet');
      assert.match(app.sheet, /Gravity 0\.8 G/);
    }
    const before = app.snap();
    const sheet = app.sheet;
    const generated = app.generated;
    app.form(mission);
    const dice = [...head,...repeated(21,...faces),6,6];
    const publication = app.node('#variant-publication').textContent;
    assert.equal(app.generate(dice, prior ? '#reroll' : '#generate-btn'), used);
    assert.deepEqual(app.snap(), before);
    assert.deepEqual([app.sheet,app.generated], [sheet,generated]);
    assert.equal(app.view, prior ? 'sheet' : 'configure');
    assert.deepEqual([app.node('#manual-mission').value,app.node('#bfs').checked], [mission,false]);
    assert.equal(app.alerts.length, 0);
    const notice = app.node('#variant-action-error');
    assert.equal(notice.hidden, false);
    assert.equal(app.node('#variant-publication').textContent, publication);
    const failureNotice = notice.textContent;
    assert.ok(failureNotice.startsWith(prior
      ? 'Replacement mission could not be generated. '
      : 'Mission could not be generated. '));
    assert.match(notice.textContent, new RegExp(origin + ' Battlefield Conditions slot ' + slot + '.*21 attempts'));
    assert.equal(notice.textContent.includes('previous mission'), prior);
    assert.match(notice.textContent, /Please try again/);
    app.click('generate');
    assert.equal(app.view, prior ? 'generate' : 'configure');
    app.click('sheet');
    assert.equal(app.view, prior ? 'sheet' : 'configure');
    assert.deepEqual(app.snap(), before);
    assert.deepEqual([app.sheet,app.generated], [sheet,generated]);
    const failure = app.diagnose(dice);
    assert.equal(failure.used, used);
    const records = checkDraws(failure.result, dice, used);
    const parent = records.find(a => a.kind === 'complication' && a.origin === origin && a.disposition === 'accepted');
    assert.equal(parent.effectId, 'conditions');
    checkEnvironment(records, [
      directive,
      ...(slot === 2 ? [accepted(1,11)] : []),
      ...Array.from({length:21}, (_,i) => rejected(slot,rejectedTotal,reason,i)),
    ], [], parent);
    assert.ok(failure.result.every(row => row.title !== 'Applied battlefield condition'));

    const retry = mission === 'Annihilation' ? [2,2,4,3,4,2,2] : [3,4,1,5];
    assert.equal(app.generate(retry, prior ? '#reroll' : '#generate-btn'), retry.length);
    assert.equal(notice.hidden, true);
    assert.equal(notice.textContent, '');
    assert.equal(app.alerts.length, 0);
    assert.equal(app.view, 'generate');
    const snap = app.snap();
    assert.equal(snap.mission.name, mission);
    assert.equal(snap.config.bfs, false);
    assert.deepEqual(snap.conditions.map(a => a.label), [mission === 'Annihilation' ? 'Wind' : 'Night']);
    assert.ok(snap.log.every(row => row.attempt?.disposition !== 'rejected'));
    evidence[prefix + id] = {used, dice, disposition:'atomically aborted', notice:failureNotice,
      failureLog:failure.result, retained:before, retainedView:prior ? 'sheet' : 'configure',
      retainedDraft:mission, retainedSheet:sheet, retainedGenerate:generated, retry:snap};
  });
}

const complication = {
  2:['No Complication',null], 3:['Knife-Fight',231], 4:['Edge',229], 5:['Edge: Commanders',229],
  7:['Battlefield Conditions',227], 9:['Fog of War',229], 10:['Fog of War: Thicker Fog',229], 12:['No Complication',null],
};

function checkAnnihilationSheet(rows, primary, additional) {
  const top = rows.slice(0, 2);
  for (const [index, total] of [primary,additional].entries()) {
    const [heading, detail] = top[index];
    if (total === null) {
      assert.equal(heading, 'Additional complication trigger');
      assert.match(detail, /^No additional roll.*p\. 214/);
      continue;
    }
    const [label, page] = complication[total];
    assert.equal(heading, index === 0 ? 'Primary complication' : 'Additional complication');
    assert.ok(detail.startsWith('2D6 = ' + total + ' · ' + label + '.'));
    assert.match(detail, /Master Complications Table, p\. 213/);
    assert.ok(detail.includes(page ? 'Rule p. ' + page + '.' : 'No applied effect.'));
  }
}

for (const [id, dice, used, primary, additional, selectors, severity, labels, origin] of [
  ['BC-PRIMARY',[3,4,4,1,2,4,5,6],8,7,3,[accepted(null,9)],[[[9],6,2,0,2,'G']],['Gravity 2 G'],'primary'],
  ['BC-ADDITIONAL',[2,2,4,3,4,2,2],7,4,7,[accepted(null,4)],[],['Wind'],'additional'],
  ['BC-ADDITIONAL-EXTENDED',[2,2,4,3,4,2,2],7,4,7,[accepted(null,4)],[],['Wind'],'additional'],
  ['BC-ADDITIONAL-SEVERITY',[2,2,4,3,4,4,5,2],8,4,7,[accepted(null,9)],[[[9],2,0.8,0,0.8,'G']],['Gravity 0.8 G'],'additional'],
  ['BC-DUPLICATE',[3,4,4,3,4,1,2,2,2],9,7,3,[accepted(null,4)],[],['Wind'],'primary'],
  ['BC-ADDITIONAL-TWICE',[2,2,4,3,4,1,6,5,6,1,3,5],12,4,7,[directive,accepted(1,11),accepted(2,4)],[[[11],5,2,0,2,'Level']],['Extreme Heat Level 2','Wind'],'additional'],
  ['ORIGINAL',[1,2,3,3,3,4,4,2,3,3,4,4,5,2,2,2],16,7,5,[directive,accepted(1,9),accepted(2,4)],[[[9],2,0.8,0,0.8,'G']],['Gravity 0.8 G','Wind'],'primary'],
]) {
  test(prefix + 'AN-' + id, () => {
    const app = createApp('Annihilation', id === 'ORIGINAL' ? 'random' : 'manual');
    const rows = checkSuccess('AN-' + id, app, dice, used, selectors, severity, labels, origin);
    checkAnnihilationSheet(rows, primary, additional);
    if (id === 'ORIGINAL') assert.match(app.generated, /1D6 = 1, 1D6 = 2 · Annihilation/);
  });
}

for (const [id, dice, used, primary, additional] of [
  ['AN-TRIGGER-1',[2,2,1],3,4,null],
  ['AN-TRIGGER-2',[2,2,2,6,6],3,4,null],
  ['AN-TRIGGER-3',[2,2,3],3,4,null],
  ['AN-TRIGGER-4',[2,2,4,1,2],5,4,3],
  ['AN-TRIGGER-5',[2,2,5,1,2],5,4,3],
  ['AN-TRIGGER-6',[2,2,6,1,2],5,4,3],
  ['AN-DUPLICATE',[2,2,4,2,2,1,2],7,4,3],
  ['AN-DURATION',[2,2,4,3,3,1,2],7,4,3],
  ['AN-EDGE-FORWARD',[2,2,4,2,3,1,2],7,4,3],
  ['AN-EDGE-REVERSE',[2,3,4,2,2,1,2],7,5,3],
  ['AN-FOG-FORWARD',[4,5,4,4,6,1,2],7,9,3],
  ['AN-FOG-REVERSE',[4,6,4,4,5,1,2],7,10,3],
  ['AN-REPEAT-REJECT',[2,2,4,2,2,3,3,2,2,1,2],11,4,3],
  ['AN-ABSENCE',[2,2,4,6,6],5,4,12],
  ['AN-EDGE-EXACT',[2,2,4,2,3,1,2],7,4,3],
  ['AN-NONE-2-2',[1,1,4,1,1],5,2,2],
  ['AN-NONE-2-12',[1,1,4,6,6,1,2],5,2,12],
  ['AN-NONE-12-2',[6,6,4,1,1],5,12,2],
  ['AN-NONE-12-12',[6,6,4,6,6],5,12,12],
  ['AN-PRIMARY-ABSENCE',[1,1,4,1,2],5,2,3],
  ['GUARD-ADDITIONAL-LAST',[2,2,4,...Array(40).fill(2),1,2,6,6],45,4,3],
]) {
  test(prefix + id + ' Sheet projection', () => {
    const app = createApp('Annihilation');
    assert.equal(app.generate(dice), used);
    assert.deepEqual(app.alerts, []);
    assert.equal(app.view, 'generate');
    const snap = app.snap();
    const records = checkDraws(snap.log, dice, used);
    assert.deepEqual(snap.conditions, []);
    const actions = records.filter(a => a.kind === 'complication');
    for (const a of actions) {
      assert.ok(app.generated.includes(a.total + ' · ' + a.candidate));
      assert.ok(app.generated.includes('[' + a.faces.join(', ') + ']'));
      if (a.reason) assert.ok(app.generated.includes(a.reason));
    }
    assert.match(app.generated, additional === null ? /No additional roll/ : /Roll an additional complication/);
    app.click('sheet');
    assert.equal(app.view, 'sheet');
    const rows = sheetResults(app.sheet);
    assert.equal(rows.length, 2);
    checkAnnihilationSheet(rows, primary, additional);
    assert.deepEqual(app.snap(), snap);
    evidence[prefix + id] = {dice, used, snap, rows, disposition:'published', views:['generate','sheet']};
  });
}

for (const [id, mission, dice, programs] of [
  ['SHEET-DURATION','Focal Point',[4], [/Rule p\. 233/,/start of each applicable turn/,/roll 1D6/,/End Phase/,/1 on Turn 7/,/1–2 on Turns 8–9/,/1–4 on Turn 10 and each later turn/,/Edge.*reroll.*p\. 229/]],
  ['SHEET-WAVES','Urban Sweep',[5,6], [/Rule p\. 233/,/each side chooses half.*rounded down.*one wave/,/start of the Turn 2 Movement Phase.*before assigning movement selections/,/3\+.*deploys/,/next Movement Phase.*2\+/,/automatically on the following turn/,/mission’s deployment instructions/,/Combat Drop.*p\. 227/,/mission may specify different defaults/]],
  ['SHEET-AUTO-FOG','General Melee',[1], [/No Complication.*No applied effect/,/Automatic mission effect/,/Thicker Fog.*p\. 216 and pp\. 229–230/]],
]) {
  test(prefix + id + ' Sheet procedure', () => {
    const app = createApp(mission);
    assert.equal(app.generate(dice), dice.length);
    assert.equal(app.view, 'generate');
    const snap = app.snap();
    const records = checkDraws(snap.log, dice, dice.length);
    assert.equal(records.length, 2);
    app.click('sheet');
    assert.equal(app.view, 'sheet');
    const rows = sheetResults(app.sheet);
    for (const expression of programs) assert.match(rows.flat().join(' '), expression);
    if (mission === 'General Melee') {
      assert.match(app.sheet, /Alternate placing Fog of War counters/);
      assert.match(app.generated, /Automatic mission effect.*Thicker Fog/);
      assert.deepEqual(snap.effects, []);
    }
    assert.deepEqual(app.snap(), snap);
    evidence[prefix + id] = {dice, used:dice.length, snap, rows, disposition:'published', views:['generate','sheet']};
  });
}
