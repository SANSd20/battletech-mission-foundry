import assert from 'node:assert/strict';import fs from 'node:fs';const app=fs.readFileSync(new URL('../dist/app.js',import.meta.url),'utf8');const html=fs.readFileSync(new URL('../dist/index.html',import.meta.url),'utf8');for(const name of ['Ambush','Annihilation','Dominate','Extraction','Focal Point','General Melee','Control the Field','Hold the Line','Objective Raid','Sensor Check','Steel Rain','Urban Sweep'])assert.ok(app.includes(`name:'${name}'`),`${name} is present`);assert.equal((app.match(/name:'/g)||[]).length,12);for(const table of ['MASTER','RESTRICTED','CONDITIONS'])assert.ok(app.includes(`const ${table}`),`${table} table is present`);for(const term of ['Battlefield Support','Variant Mission Setup','Enhanced Probes','Unit Victory Point Control','Forced Withdrawal','Random Duration','scan','Waves'])assert.ok((app+html).includes(term),`${term} support is present`);console.log('mission data smoke tests passed');


// Execute the shipped selection logic with deterministic dice and isolated DOM stubs.
const {default: vm}=await import('node:vm');
const first=['Ambush','Annihilation','Dominate','Extraction','Focal Point','General Melee'];
const second=['Control the Field','Hold the Line','Objective Raid','Sensor Check','Steel Rain','Urban Sweep'];
const published=[...first,...second];
function harness(source=app){
  const elements=new Map(),alerts=[],renders=[],dice=[];
  const element=selector=>{
    if(!elements.has(selector))elements.set(selector,{value:selector==='#scale'?'3':'',checked:false,options:[],handlers:{},classList:{toggle(){}},addEventListener(type,handler){this.handlers[type]=handler},set innerHTML(value){this.options=[...value.matchAll(/<option value="([^"]+)"/g)].map(m=>({value:m[1]}));if(!this.options.some(o=>o.value===this.value))this.value=this.options[0]?.value||''}});
    return elements.get(selector);
  };
  let rollCount=0;
  const math=Object.create(Math);math.random=()=>{rollCount++;return ((dice.length?dice.shift():1)-0.5)/6};
  const context=vm.createContext({document:{querySelector:element,querySelectorAll:()=>[]},window:{alert:message=>alerts.push(message)},Math:math});
  vm.runInContext(source,context);
  vm.runInContext("renderGeneration=()=>recordRender('generation');renderSheet=()=>recordRender('sheet');renderRelatedRules=()=>recordRender('rules');show=which=>{currentView=which};var currentView='configure';",context);
  context.recordRender=kind=>renders.push(kind);
  return {context,element,alerts,renders,set(scale,mode='random',manual=''){element('#scale').value=String(scale);element('input[name="selection"]:checked').value=mode;element('#manual-mission').value=manual},roll(...values){dice.splice(0,dice.length,...values);rollCount=0},get rolls(){return rollCount},click(selector='#generate-btn'){element(selector).handlers.click()},get state(){return vm.runInContext('state',context)},get view(){return vm.runInContext('currentView',context)}};
}
function assertGenerationError(run, replacing) {
  const notice = run.element('#variant-action-error');
  assert.equal(notice.hidden, false);
  const prefix = replacing ? 'Replacement mission' : 'Mission';
  const retained = replacing ? ' Your previous mission and settings have been preserved.' : '';
  assert.equal(notice.textContent,
    `${prefix} could not be generated. Unable to select a valid mission.${retained} Please try again.`);
  assert.equal(run.alerts.length, 0);
}

function assertNoticeCleared(run) {
  const notice = run.element('#variant-action-error');
  assert.equal(notice.hidden, true);
  assert.equal(notice.textContent, '');
}

const h=harness();
assert.deepEqual(Array.from(vm.runInContext('MISSIONS.map(m=>m.name)',h.context)),published);
let high=0,low=0,manual=0;
for(let scale=3;scale<=20;scale++){
  const frequencies=new Map(published.map(name=>[name,0]));
  for(let a=1;a<=6;a++)for(let b=1;b<=6;b++){
    const expected=(a<=3?first:second)[b-1];
    h.set(scale);h.roll(a,b);h.click();
    assert.equal(h.state.mission.name,expected,`Scale ${scale}, dice ${a}, ${b}`);
    assert.equal(h.rolls,2+(h.state.mission.comp==='master'?2:1)+(expected==='Annihilation'?1:0));
    assert.equal(h.alerts.length,0);
    assert.equal(h.state.log[0].result,`1D6 = ${a}, 1D6 = ${b} · ${expected}`);
    assert.equal(h.state.log.filter(x=>x.title==='Mission selection').length,1);
    frequencies.set(expected,frequencies.get(expected)+1);high++;
  }
  assert.ok([...frequencies.values()].every(count=>count===3));
}
for(let scale=1;scale<=2;scale++)for(let die=1;die<=6;die++){
  h.set(scale);h.roll(die);h.click();assert.equal(h.state.mission.name,first[die-1]);
  assert.equal(h.state.log[0].result,`1D6 = ${die} · ${first[die-1]}`);
  assert.equal(h.rolls,1+(h.state.mission.comp==='master'?2:1)+(die===2?1:0));low++;
}
for(let scale=1;scale<=20;scale++){
  h.element('#scale').value=String(scale);vm.runInContext('syncManualOptions()',h.context);
  const available=scale<=2?first:published;
  assert.deepEqual(h.element('#manual-mission').options.map(o=>o.value),available);
  for(const name of available){h.set(scale,'manual',name);h.roll();h.click();assert.equal(h.state.mission.name,name);assert.equal(h.state.log[0].result,name);assert.match(h.state.log[0].text,/no mission die rolled/);manual++}
}
assert.equal(high+low+manual,888);
assert.equal(h.element('#generate-btn').handlers.click,h.element('#reroll').handlers.click);
h.set(3);h.roll(3,6);h.click();const oldLog=h.state.log;
h.roll(4,1);h.click('#reroll');assert.equal(h.state.mission.name,'Control the Field');
assert.equal(h.state.log[0].result,'1D6 = 4, 1D6 = 1 · Control the Field');assert.notEqual(h.state.log,oldLog);assert.equal(h.rolls,4);
h.set(3,'manual','Objective Raid');h.roll();h.click('#reroll');assert.equal(h.state.mission.name,'Objective Raid');assert.equal(h.rolls,2);
// Remove a table entry only inside the isolated context, never from production data.
for(const button of ['#generate-btn','#reroll']){
  h.set(3);h.roll(1,1);h.click();const before=h.state,log=JSON.stringify(before.log),renderCount=h.renders.length;
  vm.runInContext("currentView='sheet';var removedMission=MISSIONS[6];MISSIONS[6]=undefined",h.context);
  const publication = h.element('#variant-publication').textContent;
  h.set(20);h.roll(4,1);h.click(button);
  assertGenerationError(h, true);
  assert.equal(h.element('#variant-publication').textContent, publication);
  assert.equal(h.state,before);assert.equal(JSON.stringify(h.state.log),log);assert.equal(h.element('#scale').value,'20');
  assert.equal(h.view,'sheet');assert.equal(h.renders.length,renderCount);assert.equal(h.rolls,2);
  vm.runInContext('MISSIONS[6]=removedMission',h.context);h.roll(4,1);h.click(button);assert.equal(h.state.mission.name,'Control the Field');assert.equal(h.view,'generate');
  assertNoticeCleared(h);
}
const fresh=harness();fresh.set(3);vm.runInContext('var removedMission=MISSIONS[6];MISSIONS[6]=undefined',fresh.context);fresh.roll(4,1);fresh.click();
assert.equal(fresh.state.mission,null);assert.equal(fresh.state.config,null);assert.equal(fresh.state.log.length,0);assert.equal(fresh.view,'configure');assert.equal(fresh.renders.length,0);assertGenerationError(fresh, false);
assert.equal(fresh.element('#variant-publication').textContent ?? '', '');
vm.runInContext('MISSIONS[6]=removedMission',fresh.context);
fresh.roll(4,1);fresh.click();
assert.equal(fresh.state.mission.name,'Control the Field');
assertNoticeCleared(fresh);
// Mutation check: the same executable oracle must reject the original defective lookup.
const originalLookup=app.replace('(a <= 3 ? 0 : 6) + (b - 1)','(a-1)*6+b-1');
assert.notEqual(originalLookup,app);
const mutant=harness(originalLookup);mutant.set(3);mutant.roll(2,1);mutant.click();
assert.throws(()=>assert.equal(mutant.state.mission.name,first[0]),{name:'AssertionError'});
console.log(`Core selection regressions passed: ${high} high-Scale random, ${low} low-Scale random, ${manual} manual (888 total); probabilities, regeneration, logs, failure preservation and original-defect detection passed`);
