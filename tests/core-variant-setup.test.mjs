import assert from 'node:assert/strict';
import fs from 'node:fs';
import test, {after} from 'node:test';
import vm from 'node:vm';

const source = fs.readFileSync(new URL('../dist/app.js', import.meta.url), 'utf8');
const html = fs.readFileSync(new URL('../dist/index.html', import.meta.url), 'utf8');

// The empty alert container stays mounted while its child notice is hidden.
assert.match(html, /<div role="alert" aria-atomic="true">\s*<p id="variant-action-error"[^>]* hidden><\/p>\s*<\/div>/);
assert.equal((html.match(/id="variant-action-error"/g) ?? []).length, 1);
assert.match(html, /<p id="variant-publication"[^>]* role="status"><\/p>/);
assert.equal((html.match(/id="variant-publication"/g) ?? []).length, 1);

const evidence = {};
after(() => {
  if (process.env.CR001_C4_EVIDENCE_PATH) fs.writeFileSync(
    process.env.CR001_C4_EVIDENCE_PATH, JSON.stringify(evidence, null, 2) + '\n',
  );
});

function app() {
  const nodes = new Map(), alerts = [];
  const views = ['configure', 'generate', 'sheet'];
  const node = selector => {
    if (selector === '#related-rules') return node('#mission-sheet').innerHTML.includes('id="related-rules"') ? {} : null;
    if (!nodes.has(selector)) {
      const classes = new Set(), attributes = new Map();
      let html = '';
      nodes.set(selector, {
        value:selector === '#scale' ? '3' : '', checked:false, hidden:false, disabled:false,
        textContent:'', options:[], events:{}, dataset:{step:selector},
        set innerHTML(value) {
          html = value;
          this.options = [...value.matchAll(/<option value="([^"]*)"/g)].map(m => ({value:m[1]}));
          if (this.options.length && !this.options.some(o => o.value === this.value)) this.value = this.options[0].value;
        },
        get innerHTML() { return html; },
        setAttribute: (name, value) => attributes.set(name,String(value)),
        removeAttribute: name => attributes.delete(name),
        getAttribute: name => attributes.get(name) ?? null,
        classList:{
          add:key => classes.add(key), remove:key => classes.delete(key),
          contains:key => classes.has(key),
          toggle(key, on) { if (on) classes.add(key); else classes.delete(key); },
        },
        addEventListener(event, handler) { this.events[event] = handler; },
        insertAdjacentHTML(_, text) { html += text; },
      });
    }
    return nodes.get(selector);
  };
  node('#view-configure').classList.add('active-view');
  const document = {
    body:node('body'),
    querySelector:node,
    querySelectorAll:selector => selector === '.view' ? views.map(view => node('#view-' + view))
      : selector === '.step' ? views.map(node) : [],
  };
  const math = Object.create(Math);
  const context = vm.createContext({document, Math:math, window:{scrollTo(){}, alert:message => alerts.push(message)}});
  vm.runInContext(source, context);
  const field = id => node('#' + id);
  const change = (id, value) => {
    const input = field(id);
    if (typeof value === 'boolean') input.checked = value; else input.value = String(value);
    (input.events.input ?? input.events.change)?.({target:input});
  };
  let draws = 0;
  math.random = () => assert.fail('Changing the draft must consume no dice');
  return {
    field, change, alerts,
    get draws() { return draws; },
    get view() { return views.find(view => node('#view-' + view).classList.contains('active-view')); },
    get sheet() { return field('mission-sheet').innerHTML; },
    get log() { return field('roll-log').innerHTML; },
    get message() { return field('variant-action-error').textContent; },
    get state() { return vm.runInContext('state', context); },
    get snapshot() { return JSON.parse(vm.runInContext('JSON.stringify(state)', context)); },
    get draft() {
      return JSON.parse(vm.runInContext('JSON.stringify(inspectVariant())', context));
    },
    nav(view) { node(view).events.click(); },
    ordinary(scale,name) {
      change('scale',scale);
      node('input[name="selection"]:checked').value = name ? 'manual' : 'random';
      if (name) field('manual-mission').value = name;
    },
    variant({scale=3,a=6000,b=5200,agreed=true,manual='',offers=[],pick='' }={}) {
      change('scale',scale);
      change('variant-mode',true);
      change('variant-agreement',agreed);
      change('variant-bv-a',a);
      change('variant-bv-b',b);
      if (manual) change('variant-attacker',manual);
      change('variant-offer-one',offers[0] ?? '');
      change('variant-offer-two',offers[1] ?? '');
      change('variant-pick',pick);
    },
    generate(dice, button='generate-btn') {
      let used=0;
      math.random=()=>{
        assert.ok(used<dice.length,'Unexpected extra die draw');
        draws++;
        return (dice[used++]-0.5)/6;
      };
      try { field(button).events.click(); }
      finally { math.random = () => assert.fail('Changing the draft must consume no dice'); }
      return used;
    },
    run(code) { return vm.runInContext(code,context); },
  };
}

function identify(id, details) { evidence['CR-001-B3-'+id]=details; }
function choices(run) { return run.field('variant-offer-one').options.slice(1).map(o=>o.value); }
const firstSix = ['Ambush','Annihilation','Dominate','Extraction','Focal Point','General Melee'];
const valid = {offers:['Sensor Check','Focal Point'],pick:'Sensor Check'};
const variants = [
  ['HIGH-A-ATTACK',{...valid},[1,1],'A','Sensor Check',2,/qualifying departure/i],
  ['HIGH-B-ATTACK',{scale:20,a:39999,b:40000,offers:['Control the Field','Focal Point'],pick:'Control the Field'},[2,3],'B','Control the Field',5,/first home-edge chooser places first/],
  ['HIGH-RESTRICTED',{a:5000,b:5500,offers:['Extraction','Focal Point'],pick:'Extraction'},[1],'B','Extraction',1,/cannot place emplacements, minefields or artillery pre-designated hexes within two hexes of Hex 1509/],
  ['HIGH-NESTED',{a:5100,b:5400,offers:['Annihilation','Ambush'],pick:'Annihilation'},[2,2,4,3,4,4,5,2],'B','Annihilation',4,/Gravity 0\.8 G/],
  ['ALTERNATE-PICK',{a:5999,b:5998,offers:['Urban Sweep','Hold the Line'],pick:'Hold the Line'},[1,1],'A','Hold the Line',2,/starting with the map-selecting side/],
];

function verifyPublication(run,dice,mission,total,variant,button='generate-btn') {
  assert.equal(run.generate(dice,button),dice.length);
  assert.equal(run.alerts.length,0);
  assert.equal(run.view,'generate');
  const snapshot=run.snapshot;
  assert.equal(snapshot.mission.name,mission);
  assert.equal(snapshot.complication.primary.total,total);
  const attempts=snapshot.log.flatMap(row=>row.attempt?[row.attempt]:[]);
  assert.deepEqual(attempts.flatMap(a=>a.faces),dice);
  assert.equal(attempts[0].kind,'mission');
  if (variant) {
    const {scale=3,a=6000,b=5200,attacker,offers,pick,manual}=variant;
    const defender=attacker==='A'?'B':'A';
    assert.equal(snapshot.config.selection,'variant');
    const actual={scale,cap:scale*2000,agreement:true,spent:[a,b],attacker,defender,assignment:manual?'manual':'automatic',offers,choice:pick};
    assert.deepEqual(snapshot.config.variant,actual);
    assert.deepEqual(attempts[0].faces,[]);
    assert.deepEqual(attempts[0].variant,actual);
    assert.match(run.log,/All participants agreed.*Attacker offers, in order.*Defender chooses.*No mission die rolled/);
    assert.ok(run.sheet.includes('Variant Mission Setup'));
    assert.ok(run.sheet.includes('Participant '+attacker+' (Attacker) selects the maps'));
    assert.ok(run.sheet.includes('Participant '+defender+' (Defender) chooses their home edge'));
  } else {
    assert.equal(snapshot.config.variant,undefined);
    assert.doesNotMatch(run.sheet,/Variant Mission Setup/);
  }
  run.nav('sheet');
  assert.equal(run.view,'sheet');
  assert.deepEqual(run.snapshot,snapshot);
  return {dice,used:dice.length,snapshot,activeView:run.view,generate:run.log,sheet:run.sheet};
}

for(const [id,scale,manual,dice,mission,draws] of [
  ['ORDINARY-HIGH-RANDOM',3,'',[4,1,1,1],'Control the Field',2],
  ['ORDINARY-LOW-RANDOM',2,'',[1,1],'Ambush',1],
  ['ORDINARY-HIGH-MANUAL',3,'Sensor Check',[1,1],'Sensor Check',0],
  ['ORDINARY-LOW-MANUAL',2,'Focal Point',[1],'Focal Point',0],
]) test('CR-001-B3-'+id,()=>{
  const run=app();run.ordinary(scale,manual);
  const result=verifyPublication(run,dice,mission,scale>2?2:1);
  assert.equal(result.snapshot.log[0].attempt.faces.length,draws);
  assert.equal(result.snapshot.config.selection, manual?'manual':'random');
  identify(id,result);
});

for(const [id,draft,dice,attacker,mission,total,text] of variants) test('CR-001-B3-'+id,()=>{
  const run=app();run.variant(draft);
  const result=verifyPublication(run,dice,mission,total,{...draft,attacker});
  assert.match(result.sheet,text);
  if(id==='HIGH-A-ATTACK') assert.equal(result.snapshot.complication.primary.effectId,null);
  if(id==='HIGH-B-ATTACK') assert.match(result.sheet,/5 · Edge: Commanders.*Rule p\. 229/);
  if(id==='HIGH-RESTRICTED') assert.match(result.sheet,/Box Canyon.*Crystalline Canyon/);
  if(id==='HIGH-NESTED') {
    assert.match(result.sheet,/1–2 uses standard deployment; 3–6 deploys from the short edges/);
    assert.equal(result.snapshot.complication.primary.effectId,'edge');
    assert.equal(result.snapshot.complication.trigger.total,4);
    assert.equal(result.snapshot.complication.additional.effectId,'conditions');
    assert.equal(result.snapshot.conditions[0].origin,'additional');
    assert.match(result.sheet,/Additional battlefield condition.*Gravity 0\.8 G/);
  }
  if(id==='ALTERNATE-PICK') assert.doesNotMatch(result.sheet,/six printed buildings|collapse penalties/);
  identify(id,result);
});

function oldResult(run) {
  run.ordinary(3,'Focal Point');
  assert.equal(run.generate([1]),1);
  run.nav('sheet');
  return {state:run.state,sheet:run.sheet,log:run.log,view:run.view};
}

function intact(run, prior, view=prior.view) {
  assert.equal(run.state,prior.state);
  assert.equal(run.sheet,prior.sheet);
  assert.equal(run.log,prior.log);
  assert.equal(run.view,view);
}

function blocked(run, prior, error) {
  if (prior) run.nav('configure');
  const before=run.draft;
  assert.equal(run.generate([]),0);
  if (prior) intact(run,prior,'configure');
  assert.deepEqual(run.draft,before);
  assert.match(run.message,error);
  assert.equal(run.view,'configure');
  return {before,notice:run.message,publicationUnchanged:true,used:0,generate:run.log,sheet:run.sheet};
}

for(const [id,draft,key,error,inject] of [
  ['NO-AGREEMENT',{a:5998,b:5999,agreed:false},'variant-agreement',/agree/],
  ['MISSING-BV',{a:'',b:5900},'variant-bv-a',/actual BV spent/],
  ['BAD-BV',{b:5900},'variant-bv-a',/whole BV amount/],
  ['OVER-CAP',{a:6001,b:6000},'variant-bv-a',/6,000 BV or less/],
  ['ONE-OFFER',{offers:['Focal Point'],pick:''},'variant-offer-two',/eligible Standard Mission/],
  ['DUPLICATE-OFFER',{offers:['Focal Point','Focal Point'],pick:''},'variant-offer-two',/different mission/],
  ['INELIGIBLE',{offers:['Focal Point','Achernar'],pick:''},'variant-offer-two',/eligible Standard Mission/],
  ['NO-SELECTION',{pick:''},'variant-pick',/Defender must choose/],
  ['WRONG-PICK',{},'variant-pick',/current offers/,['variant-pick','Ambush']],
]) test('CR-001-B3-'+id,()=>{
  const results=[];
  for(const a of id==='BAD-BV'?[-1,1.5,'Infinity','not a number']:[draft.a??6000]){
    const run=app();const prior=oldResult(run);
    run.variant({...valid,...draft,a});
    if(inject) run.field(inject[0]).value=inject[1];
    const result=blocked(run,prior,error);
    assert.match(result.before.errors[key],error);
    if(!inject) assert.equal(run.field(key).getAttribute('aria-invalid'),'true');
    assert.equal(run.field('variant-bv-a').value,String(a));
    run.nav('generate');intact(run,prior,'generate');
    run.nav('sheet');intact(run,prior);
    results.push(result);
  }
  identify(id,{used:0,trials:results});
});

test('CR-001-B3-EQUAL',()=>{
  const run=app();const prior=oldResult(run);
  const initial={a:5500,b:5500};
  run.variant(initial);
  assert.equal(run.draft.attacker,'');
  assert.equal(run.field('variant-attacker').value,'');
  assert.equal(run.field('variant-attacker').getAttribute('aria-invalid'),'true');
  const invalid=[blocked(run,prior,/Choose the Attacker/)];
  run.field('variant-attacker').value='A and B';
  invalid.push(blocked(run,prior,/Choose the Attacker/));
  run.change('variant-attacker','A');
  run.change('variant-offer-one','Extraction');run.change('variant-offer-two','Focal Point');run.change('variant-pick','Extraction');
  assert.equal(run.draft.defender,'B');
  run.change('variant-attacker','B');
  assert.deepEqual(run.draft.offers,['','']);
  assert.equal(run.draft.choice,'');
  const final={...initial,attacker:'B',manual:'B',offers:['Focal Point','Sensor Check'],pick:'Focal Point'};
  run.change('variant-offer-one',final.offers[0]);run.change('variant-offer-two',final.offers[1]);run.change('variant-pick',final.pick);
  const published=verifyPublication(run,[1],'Focal Point',1,final);
  assert.match(published.sheet,/Manually assigned due to equal BV expenditure/);
  assert.doesNotMatch(published.sheet,/external roll-off/i);
  identify('EQUAL',{...published,invalid});
});

for(const [scale,a,b,offers,pick,face] of [
  [1,1999,1850,['Extraction','Focal Point'],'Focal Point',1],
  [2,3900,3875,['Ambush','General Melee'],'Ambush',2],
]) test('CR-001-B3-LOW-SCALE-'+scale,()=>{
  const run=app();
  run.ordinary(scale);
  assert.deepEqual(run.field('manual-mission').options.map(o=>o.value),firstSix);
  assert.equal(run.generate([1,1]),2);
  assert.equal(run.snapshot.log[0].attempt.faces.length,1);
  run.nav('configure');
  const draft={scale,a,b,offers,pick,attacker:'A'};
  run.variant(draft);
  assert.deepEqual(choices(run),firstSix);
  assert.deepEqual(run.field('variant-offer-two').options.slice(1).map(o=>o.value),firstSix);
  assert.equal(run.draft.cap,scale*2000);
  const prior={state:run.state,sheet:run.sheet,log:run.log,view:run.view};
  const invalid=[];
  if(scale===1) {
    run.field('variant-offer-one').value='Sensor Check';
    invalid.push(blocked(run,prior,/eligible Standard Mission/));
    run.field('variant-offer-one').value=offers[1];
    invalid.push(blocked(run,prior,/different mission/));
    run.change('variant-offer-one',offers[0]);
    run.field('variant-pick').value='Ambush';
  } else run.field('variant-pick').value='Steel Rain';
  invalid.push(blocked(run,prior,/current offers/));
  run.change('variant-pick',pick);
  identify('LOW-SCALE-'+scale,{...verifyPublication(run,[face],pick,face,draft),invalid});
});

for(const [id,name,dice,draft,total] of [
  ['STEEL-RAIN','Steel Rain',[2],{a:5999,b:5800,attacker:'A'},2],
  ['URBAN-SWEEP','Urban Sweep',[1,1],{a:5500,b:5500,attacker:'B',manual:'B'},2],
]) test('CR-001-B3-'+id,()=>{
  const variant=app(),ordinary=app(),ready={...draft,offers:[name,'Focal Point'],pick:name};
  variant.variant(ready);ordinary.ordinary(3,name);
  const v=verifyPublication(variant,dice,name,total,ready);
  const o=verifyPublication(ordinary,dice,name,total);
  assert.equal(v.snapshot.mission.deployment,o.snapshot.mission.deployment);
  assert.equal(v.snapshot.mission.victory,o.snapshot.mission.victory);
  if(name==='Steel Rain') {
    assert.match(v.sheet,/Participant A .*selects the maps.*Participant B .*places all five Mobile Objective counters.*Participant B .*chooses their home edge/);
    assert.match(v.sheet,/control radius 0.*5 hexes from any other and any home edge/);
    assert.match(v.sheet,/Combat Drop.*Turn 1 \(round up\).*Turn 2.*non-’Mechs enter.*Turn 1/);
    assert.doesNotMatch(v.sheet,/Roll off Attacker\/Defender|Attacker selects home edge first/);
    assert.match(o.sheet,/Roll off Attacker\/Defender.*Attacker selects home edge first/);
  } else {
    assert.match(v.sheet,/Participant B .*selects the maps.*six printed buildings.*Participant A .*places the first objective.*alternate.*Participant A .*chooses their home edge/);
    assert.match(v.sheet,/separate building hex at least 4 hexes.*ground level.*same hex at the same time/);
    assert.match(v.sheet,/scan objectives normally.*4\+ awards 2 VP/);
    assert.doesNotMatch(v.sheet,/Roll off to determine map selector|roll off to see who chooses/i);
    assert.match(o.sheet,/Roll off to determine map selector.*After objective placement, roll off to see who chooses their home edge first/);
  }
  identify(id,{dice:[...dice,...dice],used:dice.length*2,trials:[v,o]});
});

const changedDraft = {a:5900,b:5800,offers:['Sensor Check','Focal Point'],pick:'Sensor Check'};
for (const [id, verify] of [
  ['ZERO',run=>{
    run.variant({a:0,b:6000});
    assert.deepEqual(run.draft.spent,[0,6000]);
    assert.equal(run.draft.defender,'A');
    assert.equal(run.draft.errors['variant-bv-a'],undefined);
  }],
  ['ROLE-CHANGE',run=>{
    run.variant(changedDraft);
    run.change('variant-bv-a',5950);
    assert.deepEqual(run.draft.offers,changedDraft.offers);
    assert.equal(run.draft.choice,changedDraft.pick);
    run.change('variant-bv-a',5700);
    assert.equal(run.draft.attacker,'B');
    assert.deepEqual(run.draft.offers,['','']);
    assert.equal(run.draft.choice,'');
    run.change('variant-bv-a',5800);
    assert.equal(run.draft.attacker,'');
    run.change('variant-attacker','A');
    run.change('variant-offer-one','Sensor Check');run.change('variant-offer-two','Focal Point');run.change('variant-pick','Focal Point');
    run.change('variant-bv-a',5900);
    assert.equal(run.draft.attacker,'A');
    assert.equal(run.draft.equal,false);
    assert.equal(run.field('variant-attacker').value,'');
    assert.deepEqual(run.draft.offers,['','']);
    assert.equal(run.draft.choice,'');
  }],
  ['SCALE-CHANGE',run=>{
    run.variant(changedDraft);
    run.change('scale',2);
    assert.equal(run.draft.cap,4000);
    assert.equal(run.draft.agreed,false);
    assert.equal(run.draft.attacker,'');
    assert.equal(run.draft.choice,'');
    assert.deepEqual(run.draft.offers,['','']);
    assert.deepEqual(choices(run),firstSix);
    for(const id of ['variant-bv-a','variant-bv-b']) assert.match(run.draft.errors[id],/4,000/);
    assert.equal(run.field('variant-bv-a').value,'5900');
    assert.equal(run.field('variant-bv-b').value,'5800');
    run.change('variant-bv-a',3900);run.change('variant-bv-b',3875);
    assert.equal(run.draft.attacker,'A');
    assert.ok(run.draft.errors['variant-offer-one']);
    assert.equal(run.field('generate-btn').getAttribute('aria-disabled'),'true');
  }],
  ['OFF-ON',run=>{
    run.variant({a:5900,b:5800,offers:['Focal Point']});
    const variantDraft=run.draft;
    run.change('variant-mode',false);
    assert.equal(run.field('ordinary-mission-selection').hidden,false);
    assert.equal(run.field('variant-workflow').hidden,true);
    assert.equal(run.field('manual-mission').value,'Focal Point');
    assert.equal(run.run('config().selection'),'manual');
    run.change('variant-mode',true);
    assert.deepEqual(run.draft,variantDraft);
  }],
  ['OFFER-CHANGE',run=>{
    run.variant(changedDraft);
    run.change('variant-offer-one','Urban Sweep');
    assert.deepEqual(run.draft.offers,['Urban Sweep','Focal Point']);
    assert.equal(run.draft.choice,'');
    assert.ok(run.draft.errors['variant-pick']);
    assert.equal(run.field('generate-btn').getAttribute('aria-disabled'),'true');
    run.change('variant-pick','Focal Point');
    run.change('variant-offer-one','Steel Rain');
    assert.equal(run.draft.choice,'Focal Point');
  }],
  ['VIEW-RETENTION',(run,prior)=>{
    run.variant(changedDraft);
    const before=run.draft;
    run.nav('generate');intact(run,prior,'generate');
    run.nav('sheet');intact(run,prior,'sheet');
    run.nav('configure');intact(run,prior,'configure');
    assert.deepEqual(run.draft,before);
  }],
]) test('CR-001-B3-'+id,()=>{
  const run=app(); const prior=oldResult(run);
  run.nav('configure');
  const before=run.draws;
  verify(run,prior);
  assert.equal(run.draws,before);
  intact(run,prior,'configure');
  identify(id,{used:0,draft:run.draft,publicationUnchanged:true,generate:run.log,sheet:run.sheet});
});

test('CR-001-B3-REGENERATE',()=>{
  const run=app();const prior=oldResult(run);
  const current={a:5500,b:5999,offers:['Focal Point','Sensor Check'],pick:'Focal Point',attacker:'B'};
  run.variant(current);
  const result=verifyPublication(run,[4],'Focal Point',4,current,'reroll');
  assert.notEqual(run.state,prior.state);
  assert.match(result.sheet,/Hex 1509/);
  assert.match(result.sheet,/1–4 on Turn 10/);
  run.change('variant-mode',false);
  run.nav('generate');run.nav('sheet');
  assert.equal(run.sheet,result.sheet);
  identify('REGENERATE',result);
});

test('Variant Scale failures retain drafts and publication. Battlefield Support and ordinary fields remain shared',()=>{
  const run=app();const prior=oldResult(run);
  for(const scale of ['',0,-1,1.5,21,'Infinity']){
    run.variant({scale,...valid});
    const result=blocked(run,prior,/Scale from 1 through 20/);
    assert.match(result.before.errors.scale,/Scale from 1 through 20/);
  }
  run.variant(valid);
  run.change('bfs',true);
  assert.equal(run.run('config().bfs'),true);
  assert.deepEqual(run.draft.spent,[6000,5200]);
  run.change('variant-mode',false);
  assert.equal(run.run('config().bfs'),true);
  assert.equal(run.run('config().selection'),'manual');
  run.change('variant-mode',true);
  assert.equal(run.run('config().bfs'),true);
  evidence['supplement-scale-bfs']={shared:true,validation:true,used:0};
});

function assertComplicationNotice(run, replacing) {
  const notice = run.field('variant-action-error');
  assert.equal(notice.hidden, false);
  const prefix = replacing ? 'Replacement mission' : 'Mission';
  const retained = replacing ? ' Your previous mission and settings have been preserved.' : '';
  assert.equal(notice.textContent,
    `${prefix} could not be generated. A valid primary complication could not be rolled after 21 attempts.${retained} Please try again.`);
  assert.equal(run.alerts.length, 0);
  return notice.textContent;
}

function assertGenerationNoticeCleared(run) {
  const notice = run.field('variant-action-error');
  assert.equal(notice.hidden, true);
  assert.equal(notice.textContent, '');
  assert.equal(run.alerts.length, 0);
}

test('Variant first-run and existing-result generation failure preserve draft, state, content and active view',()=>{
  for(const priorExists of [false,true]){
    const run=app();
    if(priorExists) oldResult(run);
    run.variant({offers:['Annihilation','Ambush'],pick:'Annihilation'});
    const before={state:run.state,log:run.log,sheet:run.sheet,view:run.view}, form=run.draft;
    const failure=Array(42).fill(3);
    assert.equal(run.generate(failure,priorExists?'reroll':'generate-btn'),42);
    intact(run,before);
    assert.deepEqual(run.draft,form);
    const failureNotice = assertComplicationNotice(run, priorExists);
    if(!priorExists) {
      run.nav('generate');run.nav('sheet');intact(run,before);
    }
    const retry=[2,2,4,3,4,4,5,2];
    assert.equal(run.generate(retry,priorExists?'reroll':'generate-btn'),retry.length);
    assertGenerationNoticeCleared(run);
    assert.equal(run.view,'generate');
    assert.equal(run.snapshot.log[0].attempt.mode,'variant');
    assert.equal(run.snapshot.log[0].attempt.faces.length,0);
    assert.equal(run.snapshot.conditions[0].label,'Gravity 0.8 G');
    assert.doesNotMatch(run.log,/Rejected|Random Duration/);
    evidence[priorExists?'supplement-existing-rollback':'supplement-fresh-rollback']={
      failure,priorExists,view:before.view,retainedDraft:form,retry,publication:run.snapshot,notice:failureNotice,
    };
  }
});

const publicationStatus = run => run.field('variant-publication').textContent;
const focalVariant = {
  scale:2, a:3500, b:3500, attacker:'A', manual:'A',
  offers:['Focal Point','Extraction'], pick:'Focal Point',
};
const focalStatus = 'Focal Point generated using Variant Mission Setup. Mission Sheet is available.';
const extractionStatus = 'Extraction generated. Mission Sheet is available.';
const statusEvidence = {};
after(() => {
  if (process.env.CR001_C5_N01_EVIDENCE_PATH) fs.writeFileSync(
    process.env.CR001_C5_N01_EVIDENCE_PATH, JSON.stringify(statusEvidence, null, 2) + '\n',
  );
});

function verifyStatusPublication(run, id, {dice, mission, total, variant, expected, button}) {
  const published = verifyPublication(run,dice,mission,total,variant,button);
  assert.equal(publicationStatus(run),expected);
  assert.equal(published.snapshot.config.selection==='variant',Boolean(variant));
  assert.match(published.sheet,new RegExp('<h2>'+mission+'</h2>'));
  assert.ok(run.field('generation-summary').innerHTML.includes('<strong>'+mission+'</strong>'));
  statusEvidence[id] = {
    mission, selection:published.snapshot.config.selection, status:publicationStatus(run),
    dice, used:published.used, view:run.view,
  };
}

test('C5-N01 first ordinary random and manual publication announces the committed mission',()=>{
  const random=app();
  assert.equal(publicationStatus(random),'');
  random.ordinary(2);
  verifyStatusPublication(random,'ordinary-random',{
    dice:[1,1],mission:'Ambush',total:1,expected:'Ambush generated. Mission Sheet is available.',
  });
  const manual=app();
  assert.equal(publicationStatus(manual),'');
  manual.ordinary(2,'Extraction');
  verifyStatusPublication(manual,'ordinary-manual',{dice:[1],mission:'Extraction',total:1,expected:extractionStatus});
});

test('C5-N01 original variant to ordinary reproduction and reverse transition',()=>{
  const run=app();
  assert.equal(publicationStatus(run),'');
  run.variant(focalVariant);
  verifyStatusPublication(run,'variant-first',{dice:[1],mission:'Focal Point',total:1,variant:focalVariant,expected:focalStatus});
  const old=run.state;
  run.nav('configure');
  run.change('variant-mode',false);
  run.ordinary(2,'Extraction');
  assert.equal(run.state,old);
  assert.equal(publicationStatus(run),focalStatus);
  verifyStatusPublication(run,'variant-to-ordinary',{dice:[1],mission:'Extraction',total:1,expected:extractionStatus});
  const ordinary=run.state;
  run.nav('configure');
  run.change('variant-mode',true);
  assert.deepEqual(run.draft.offers,focalVariant.offers);
  assert.equal(run.draft.choice,focalVariant.pick);
  assert.equal(run.state,ordinary);
  assert.equal(publicationStatus(run),extractionStatus);
  verifyStatusPublication(run,'ordinary-to-variant',{dice:[1],mission:'Focal Point',total:1,variant:focalVariant,expected:focalStatus});
});

test('C5-N01 each mode regenerates using its current draft',()=>{
  const run=app();
  run.ordinary(2,'Extraction');
  verifyStatusPublication(run,'ordinary-seed',{dice:[1],mission:'Extraction',total:1,expected:extractionStatus});
  run.ordinary(2,'Focal Point');
  assert.equal(publicationStatus(run),extractionStatus);
  verifyStatusPublication(run,'ordinary-regenerate',{
    dice:[4],mission:'Focal Point',total:4,button:'reroll',expected:'Focal Point generated. Mission Sheet is available.',
  });
  run.variant(focalVariant);
  verifyStatusPublication(run,'variant-seed',{dice:[1],mission:'Focal Point',total:1,variant:focalVariant,expected:focalStatus});
  run.change('variant-pick','Extraction');
  assert.equal(publicationStatus(run),focalStatus);
  verifyStatusPublication(run,'variant-regenerate',{
    dice:[1],mission:'Extraction',total:1,button:'reroll',variant:{...focalVariant,pick:'Extraction'},
    expected:'Extraction generated using Variant Mission Setup. Mission Sheet is available.',
  });
});

test('C5-N01 mode toggles and invalid variant draft preserve the published status',()=>{
  const run=app();
  const prior=oldResult(run);
  const ordinaryStatus='Focal Point generated. Mission Sheet is available.';
  const draws=run.draws;
  assert.equal(publicationStatus(run),ordinaryStatus);
  run.nav('configure');
  run.change('variant-mode',true);
  run.change('variant-mode',false);
  assert.equal(run.draws,draws);
  assert.equal(publicationStatus(run),ordinaryStatus);
  run.variant({...focalVariant,agreed:false});
  const validation=blocked(run,prior,/agree/);
  assert.match(validation.notice,/Your previous mission is still available/);
  assert.equal(run.draws,draws);
  assert.equal(publicationStatus(run),ordinaryStatus);
  statusEvidence['draft-and-invalid']={status:publicationStatus(run),used:run.draws-draws,view:run.view};
});

test('C5-N01 expected generation errors retain status until successful retry',()=>{
  for(const hasPrior of [false,true]){
    const run=app();
    if(hasPrior){
      run.variant(focalVariant);
      verifyStatusPublication(run,'retention-seed',{
        dice:[1],mission:'Focal Point',total:1,variant:focalVariant,expected:focalStatus,
      });
    }
    const current={scale:3,a:6000,b:5200,attacker:'A',offers:['Annihilation','Ambush'],pick:'Annihilation'};
    run.variant(current);
    const prior={state:run.state,sheet:run.sheet,log:run.log,view:run.view};
    const form=run.draft;
    const expected=hasPrior?focalStatus:'';
    assert.equal(publicationStatus(run),expected);
    const failure=Array(42).fill(3);
    const button=hasPrior?'reroll':'generate-btn';
    assert.equal(run.generate(failure,button),failure.length);
    intact(run,prior);
    assert.deepEqual(run.draft,form);
    assert.equal(publicationStatus(run),expected);
    const failureNotice = assertComplicationNotice(run, hasPrior);
    const suffix=hasPrior?'existing':'first';
    statusEvidence['failure-'+suffix]={status:publicationStatus(run),view:run.view,dice:failure,used:failure.length,notice:failureNotice};
    const retry=[2,2,4,3,4,4,5,2];
    const beforeRetry=run.draws;
    assert.equal(run.generate(retry,button),retry.length);
    assertGenerationNoticeCleared(run);
    assert.equal(run.draws-beforeRetry,retry.length);
    assert.equal(run.view,'generate');
    assert.equal(run.snapshot.mission.name,'Annihilation');
    assert.equal(run.snapshot.config.selection,'variant');
    assert.deepEqual(run.snapshot.log[0].attempt.faces,[]);
    assert.deepEqual(run.snapshot.log.flatMap(row=>row.attempt?.faces??[]),retry);
    assert.equal(run.snapshot.conditions[0].label,'Gravity 0.8 G');
    assert.match(run.sheet,/<h2>Annihilation<\/h2>/);
    assert.equal(publicationStatus(run),'Annihilation generated using Variant Mission Setup. Mission Sheet is available.');
    statusEvidence['retry-'+suffix]={
      status:publicationStatus(run),mission:run.snapshot.mission.name,view:run.view,dice:retry,used:retry.length,
    };
  }
});
