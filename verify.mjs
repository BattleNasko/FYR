// Run from the repository root with Node 20+. This validates data and HTML generation without network access.
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {gzipSync} from 'node:zlib';
const read=f=>fs.readFileSync(f,'utf8');
let data=Object.fromEntries(['guides','events','heroes','tips','sources','empire'].map(k=>[k,JSON.parse(read('data/'+k+'.json'))]));
const all=[...data.guides,...data.events,...data.heroes],ids=new Set(all.map(g=>g.id));
assert.equal(ids.size,all.length);
const checkDay=d=>assert.equal(new Date(d).toISOString().slice(0,10),d);
for(let g of all){
 assert.match(g.id,/^[a-z0-9-]+$/);assert(g.title&&g.sections.length&&g.summary&&g.sources.length);
 checkDay(g.published);checkDay(g.updated);
 for(let id of g.related)assert(ids.has(id),g.id+' missing '+id);
 for(let s of g.sources)assert(data.sources[s],s);
 for(let s of g.sections)for(let b of s.body)if(Array.isArray(b[0]))assert(b.every(r=>r.length===b[0].length))
}
for(let [n,u] of Object.values(data.sources)){assert(n);let url=new URL(u);assert.equal(url.protocol,'https:');assert(!url.password&&!url.username)}
let seen=new Set(),lengths=[],last;
for(let t of data.tips){
 let msg=t.title+'\n\n'+t.body;
 checkDay(t.date);if(last)assert.equal(Date.parse(t.date)-Date.parse(last),86400000,t.date);
 last=t.date;assert(msg.length<=500);lengths.push(msg.length);
 assert(ids.has(t.guide));assert(t.sources.length&&t.sources.every(k=>data.sources[k]));assert(!seen.has(t.body)&&!seen.has(t.title));seen.add(t.body);seen.add(t.title)
}
for(let m of data.empire.milestones){checkDay(m.date);assert(m.links.every(id=>ids.has(id)));assert(ids.has(m.guide))}
let nodes={},events={},clip='',cache={};
const mock=k=>nodes[k]??={classList:{add(){},remove(){},toggle(){},contains(){return false}},dataset:{},setAttribute(){},addEventListener(){},focus(){},innerHTML:'',textContent:'',querySelector(){return null}};
let doc={querySelector:mock,addEventListener:(k,cb)=>events[k]=cb},win={FYR_DATA:data,addEventListener(){},scrollTo(){}};
let env={document:doc,window:win,Intl,Date,URL,URLSearchParams,console,location:{hash:'',href:'https://example.invalid/#home'},navigator:{clipboard:{writeText:async text=>{clip=text}}},localStorage:{getItem:k=>cache[k],setItem:(k,v)=>cache[k]=v},history:{replaceState(){},pushState(){}},clearTimeout(){},setTimeout(){},setInterval(){}};
vm.createContext(env);
let run=code=>vm.runInContext(code,env);
run(read('art.js'));run(read('app.js'));
assert(mock('#content').innerHTML.includes('dashboard'));
let expect=(query,id)=>{let r=env.matches(query,'','','');assert(r.some(m=>m.g.id===id),query+' missing '+id);console.log(query,'>',r.slice(0,3).map(a=>a.g.id).join(', '))};
for(let p of [['Hera','hera'],['Mortis','mortis'],['Jack','jack'],['TC','tc30'],['F2P','f2p'],['Gen 2','gen2'],['R4','glossary'],['R5','glossary'],['SvS','svs'],['KE','all-out'],['construction','boosts'],['Sundering Wound','hera'],['Gen 2 heroes','gen2'],['Isabella','isabelle'],['castle','castle'],['research','hyeri']])expect(...p);
assert(env.matches('rita','Heroes','','').every(a=>a.g.category==='Heroes'));
assert.equal(env.matches('','Heroes','Gathering','').filter(a=>a.g.hero?.generation===1).length,4);
assert.equal(env.matches('','Heroes','','2').length,3);
assert.equal(env.matches('zzzz12345','Heroes','','').length,0);
assert.equal(run("clock(new Date('2027-07-14T06:00:00Z'))[1]"),9);
assert.equal(run("clock(new Date('2027-01-14T07:00:00Z'))[1]"),9);
for(let i=0;i<data.tips.length;i++){
 let t=data.tips[i];
 let start=new Date(t.date+'T09:00:00Z');
 while(run('clock(new Date('+start.getTime()+'))[1]')>9)start.setTime(+start-3600000);
 env.syncClock(new Date(+start-1));assert.equal(run('tips.length'),i);
 env.syncClock(start);assert.equal(run('tips[0].date'),t.date);assert.equal(run('tips.length'),i+1);
 assert(env.home().includes(run('date')(t.date)));assert(!env.matches(t.title,'Tips','','').some(a=>a.g.date>t.date));
 events.click({target:{closest:k=>k==='button'?{dataset:{copy:'tip-'+t.date},closest(){}}:null}});assert.equal(clip,t.title+'\n\n'+t.body)
}
// Check instant tips independently so future daily entries remain hidden until 09:00.
const quickIDs=new Set();
for(const t of data.empire.quickTips){
 assert.match(t.id,/^quick-[a-z0-9-]+$/);assert(!quickIDs.has(t.id));quickIDs.add(t.id);
 checkDay(t.date);assert(ids.has(t.guide));assert((t.also||[]).every(k=>ids.has(k)));
 assert(t.sources.length&&t.sources.every(k=>data.sources[k]));
 assert(t.title&&t.body&&(t.title+'\n\n'+t.body).length<=500);
 events.click({target:{closest:k=>k==='button'?{dataset:{copy:t.id},closest(){}}:null}});
 assert.equal(clip,t.title+'\n\n'+t.body);
 assert(env.article(run('byID')[t.guide]).includes('data-copy="'+t.id+'"'));
}
const rows=run('byID.trial.sections[0].body[0]').slice(1);
assert.equal(rows.length,6);for(let r of rows){
 assert.equal(r.slice(1).reduce((sum,n)=>sum+parseInt(n),0),100);
 assert(run("byID['quick-trial'].body").includes(r.join(' ')));
}
for(const pair of [['Lord Orders','orders'],['Lord’s Orders','quick-orders'],['construction boost','orders'],['Rush Job','orders'],['sleep gathering','quick-night'],['all marches','quick-night'],['King’s Castle','castle'],['turret','quick-turrets'],['Realm Trial formations','quick-trial'],['60/15/25','quick-trial'],['50% 20% 30%','trial'],['Forest of Life','quick-trial']])expect(...pair);
env.render(false,'#tips?kind=castle');
assert.equal((mock('#results').innerHTML.match(/data-copy="/g)||[]).length,data.empire.quickTips.filter(t=>t.topic==='castle').length);
env.render(false,'#tips?kind=daily');assert(!mock('#results').innerHTML.includes('data-copy="quick-'));
const badges=new Set();
for(const g of all){
 const html=env.brief(g);if(g.hero||g.category==='Events')assert(html.includes('class="badge '),g.id);
 if(g.hero)assert(html.includes('icons/'+g.id+'.webp'));
 const img=html.match(/src="(icons\/[^"]+)"/);
 if(img){
  const buffer=fs.readFileSync(img[1]);assert.equal(buffer.toString('ascii',8,12),'WEBP');badges.add(img[1])
 }
}
assert.equal(badges.size,fs.readdirSync('icons').length);
console.log(quickIDs.size+' shareable tips and '+badges.size+' WebP thumbnails checked');
let routes=new Set(['home','heroes','tips','events','guides','progress','about','search','saved','formations',...Object.keys(run('byID')).map(i=>'guide/'+i)]);
let links=new Set();
for(let route of routes){
 env.location.hash='#'+route;env.render();let s=mock('#content').innerHTML;
 assert(!s.includes('undefined')&&!s.includes('This page is unavailable'),route);
 for(let a of s.matchAll(/<a [^>]*href="#([^"]+)"/g))links.add(a[1].split('?')[0]);
 if(route==='formations')for(let m of s.matchAll(/<option>([^<]+)<\/option>/g)){
  if(m[1]==='Select activity')continue;
  events.change({target:{id:'job',value:m[1]}});assert(mock('#pick').innerHTML,m[1]);
 }
}
for(let link of links)assert(routes.has(link),link);
env.location.hash='#guide/hera';env.render();
events.click({target:{closest:k=>k==='button'?{dataset:{save:'hera'},closest(){}}:null}});assert.equal(JSON.parse(cache['fyr-saved'])[0],'hera');
events.click({target:{closest:k=>k==='button'?{dataset:{copy:'guide'},closest(){}}:null}});assert(clip.includes('Sundering Wound'));
events.click({target:{closest:k=>k==='button'?{dataset:{copy:'link'},closest(){}}:null}});assert.equal(clip,env.location.href);
data.guides.push({...data.guides[0],id:'qa-only',title:'Unique staging test'});
data.tips.push({...data.tips[0],date:new Date(Date.parse(last)+86400000).toISOString().slice(0,10),title:'Fresh publishing test'});
await env.boot();env.syncClock(new Date(Date.parse(last)+129600000));assert.equal(env.matches('Unique staging test','','','')[0].g.id,'qa-only');assert(env.home().includes('Fresh publishing test'));
let assets=['index.html','app.js','art.js','style.css','fonts.css',...fs.readdirSync('data').map(s=>'data/'+s)];
console.log('First visit',assets.map(read).join('').length,'characters,',assets.map(a=>gzipSync(read(a)).length).reduce((a,b)=>a+b),'bytes with gzip');
console.log({articles:all.length,sources:Object.keys(data.sources).length,routes:routes.size,links:links.size,tips:lengths.length,longestTip:Math.max(...lengths)});
console.log('All content, clock, route, filter, simulated clipboard and update tests passed.');

