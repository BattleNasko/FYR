'use strict';
const $=s=>document.querySelector(s), root=$('#content');
const icons={
 book:'M12 6C8 3 4 4 2 4v15c4-1 7-1 10 1 3-2 6-2 10-1V4c-2 0-6-1-10 2v14M5 8h4M5 11h4m6-3h4m-4 3h4',
 saved:'M6 3h12v18l-6-4-6 4z',
 menu:'M3 5h18M3 12h18M3 19h18',close:'M5 5l14 14M19 5L5 19',
 search:'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0m-2 6 6 6',
 arrow:'M4 12h16m-6-6 6 6-6 6',right:'M9 5l7 7-7 7',
 copy:'M8 8h12v13H8zM15 5V3H4v13h1',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
 link:'M8 8l3-3a5 5 0 0 1 7 7l-3 3M9 9l-3 3a5 5 0 0 0 7 7l3-3M8 16l8-8',
 flag:'M5 22V3m0 1C10 0 13 8 21 3l-2 5 2 5c-8 5-11-3-16 1',
 swords:'M4 3l4 1 11 12-3 3L4 7zM14 20l6-6m-2 4 4 4M13 8l4-4 4-1-1 4-4 4M8 13l-3 3 3 3 3-3M4 14l6 6m-4-2-4 4',
 shield:'M12 2C8 5 5 5 3 5v6c0 6 4 9 9 11 5-2 9-5 9-11V5c-2 0-5 0-9-3Zm0 4v12M7 10h10',
 crown:'M3 6l5 5 4-8 4 8 5-5-2 12H5zM5 21h14M5 15h14',
 hero:'M5 13V9a7 7 0 0 1 14 0v4l-2 8-3 1v-8l5-3M5 11l5 3v8l-3-1zM12 3v6M4 9h16',
 gem:'M2 9l5-6h10l5 6-10 13zM2 9h20M12 22 8 9l4-6 4 6-4 13',
 calendar:'M3 5h18v16H3zM7 3v4m10-4v4M3 10h18M7 14h2m4 0h3m-9 3h2',
 grid:'M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z',
 leaf:'M4 20C1 5 12 7 21 2c1 13-6 19-17 18Zm-2 2 14-13m-7 6v-5m0 5h6',
 tower:'M4 3h3v3h3V3h4v3h3V3h3v7l-2 2 1 9H5l1-9-2-2zm1 7h14m-9 11v-4a2 2 0 0 1 4 0v4',
 star:'M12 1l2.4 8.6L23 12l-8.6 2.4L12 23l-2.4-8.6L1 12l8.6-2.4z',
 scroll:'M5 4h13a2 2 0 0 1 2 2v3h-4M7 17V6a2 2 0 1 0-4 0v1h4m9-1v12a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3v-1h11v1a2 2 0 0 0 3 0M10 9h3m-3 4h3',
 check:'M4 13l5 5L20 6',external:'M13 4h7v7m0-7L10 14M9 5H4v15h15v-5',
 formation:'M5 3h5v5H5zm9 0h5v5h-5zM2 15h4v5H2zm8 0h4v5h-4zm8 0h4v5h-4zM7 11h10'
};
const icon=(name,size=19)=>'<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[name]+'"/></svg>';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// Locally served portraits. Events without a matching thumbnail use an FYR emblem.
const illustrated=new Set('bear roulette vikings hall-lords sanctuary cesares desert fishing steel burst monument gear research tc30 pets'.split(' '));
Object.assign(icons,{
 keep:'M2 21V8h3v3h3V8h1V4l3-2 3 2v4h1v3h3V8h3v13h-8v-4a2 2 0 0 0-4 0v4zM5 15v2m14-2v2M12 6v3',
 cup:'M6 3h12v5a6 6 0 0 1-12 0zM6 5H2q0 7 6 7m10-7h4q0 7-6 7m-4 2v5m-5 2h10l-2-2H9z',
 sand:'M5 2h14M5 22h14M7 2v5l5 5-5 5v5M17 2v5l-5 5 5 5v5M8 6h8m-8 13h8',
 banner:'M12 22V2M3 5h18M5 5v10l7 4 7-4V5m-7 3-3 3 3 3 3-3z',
 flags:'M3 20 18 2l4 4-6 3-1-3M21 20 6 2 2 6l6 3 1-3M8 20h8',
 horn:'M3 10h6l10-6v15L9 14H3zM6 14l2 6h3l-2-6m0-4v4M21 9v5',
 target:'M21 12a9 9 0 1 1-9-9m5 9a5 5 0 1 1-5-5m0 5 8-8m-3 3V3l3-2v3h3l-2 3z',
 arch:'M2 19V9l4-5h12l4 5v10H2zM2 10h20M6 6h12M5 17v-2a2 2 0 0 1 4 0v2m6 0v-2a2 2 0 0 1 4 0v2M12 17v-4',
 tree:'M12 2 5 10h3l-5 6h7v5h4v-5h7l-5-6h3z',
 flame:'M12 22C4 21 2 15 7 8c0 3 2 4 2 4 3-3 4-6 3-10 5 4 8 9 7 14-1 4-4 6-7 6zm0 0q-5-3 0-8 5 5 0 8',
 obelisk:'M4 21h16M8 18l1-12 3-4 3 4 1 12zM12 8v7M3 8h3M18 8h3m-2 5h3M2 13h3',
 tent:'M12 5V1l6 2-6 2-9 7v9h18v-9L12 5zm0 0-4 7h8zM3 12h18M8 21l4-7 4 7',
 moon:'M19 16A9 9 0 0 1 8 3a10 10 0 1 0 11 13zM17 2l1 4 4 1-4 1-1 4-1-4-4-1 4-1z',
 pumpkin:'M12 7c-9-6-14 11-4 13h8C26 18 21 1 12 7Zm0 0q-1-5 4-5M6 11l3 2H6zM18 11l-3 2h3zM9 16l3 1 3-1',
 wheat:'M5 22 17 10m-3 3q-5 0-5-6 5 1 5 6zm-5 5q-5 0-5-6 5 1 5 6zm0 0q5 0 6 4-5 0-6-4zm5-5q5-1 6 3-4 1-6-3zm2-5q0-5 5-6 0 5-5 6z'
});
const symbols={'hall-heroes':'arch','hero-rally':'horn',castle:'keep',svs:'flags',swordland:'swords',championship:'cup',eternity:'sand','all-out':'target',mobilization:'scroll',outpost:'tower',arena:'hero',trial:'banner',coliseum:'arch',forest:'tree',cave:'gem',nexus:'book',molten:'flame',spire:'obelisk',forsaken:'moon',brawl:'swords',bounty:'target',sovereign:'crown',mystic:'star',fair:'tent',halloween:'pumpkin',thanksgiving:'wheat',orders:'scroll'};
function badge(g,mode=''){
 const picture=g.hero||illustrated.has(g.id),shape=symbols[g.id];
 if(!picture&&!shape)return mode?'':'<div class="tinyicon">'+icon(cats[g.category][0],23)+'</div>';
 const kind=g.hero?g.hero.rarity.split(' ')[0]:['forest','thanksgiving','fair','orders'].includes(g.id)?'jade':['spire','trial','cave','mystic','halloween','nexus'].includes(g.id)?'violet':'ruby';
 return '<span class="badge '+kind+' '+mode+(g.hero?' portrait':'')+'" aria-hidden="true">'+(picture?'<img loading="lazy" decoding="async" width="96" height="96" src="icons/'+g.id+'.webp" alt="">':icon(shape,29))+'</span>'
}
function heading(g){
 const medallion=badge(g,'large'),label='<h1>'+esc(g.title)+'</h1>';
 return medallion?'<div class="profileHeading">'+medallion+label+'</div>':label
}
function readyTips(g){
 let relevant=(empire.quickTips||[]).filter(t=>t.guide===g.id||t.also?.includes(g.id));
 return relevant.length?'<div class="readyTips">'+caption('Ready for alliance chat','copy')+relevant.map(t=>'<div>'+gl(t.id,esc(t.title))+'<button type="button" class="plain" data-copy="'+t.id+'">'+icon('copy',15)+'Copy tip</button></div>').join('')+'</div>':''
}
const nav=[['home','Home'],['guides','Guides'],['heroes','Heroes'],['formations','Formations'],['events','Events'],['tips','Tips']];
const cats={Beginner:['book','New players','Your first week and key terms'],Growth:['gem','F2P growth','Gems, shops and TC30'],Heroes:['hero','Hero Academy','Profiles, skills and boosts'],Formations:['formation','Formations','Quick picks by activity'],Combat:['swords','Combat','Rallies, troops and reports'],Defense:['shield','Defense','Reinforce and protect'],Gathering:['leaf','Gathering','Tiles, heroes and load'],Events:['calendar','Events','Scoring and preparation'],Mechanics:['tower','Game mechanics','VIP, teleporters and more'],'Low spend':['crown','Low spenders','Compare pack value'],Tips:['sun','Academy tips','Daily and quick tips']};
const roles={Combat:'Combat heroes',Defense:'Defense heroes',Gathering:'Gathering heroes',Boosts:'Development and boost heroes'};
let articles=[],src={},empire={},tipQueue=[],tips=[],byID={},searchData=[],activeDay='',lastStamp='',path='home',params=new URLSearchParams(),illustration='',saved=new Set(),timer;
try{saved=new Set(JSON.parse(localStorage.getItem('fyr-saved')||'[]'))}catch{}
const dayfmt=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Sofia',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',hourCycle:'h23'});
const clock=d=>{const p=Object.fromEntries(dayfmt.formatToParts(d).map(x=>[x.type,x.value]));return [p.year+'-'+p.month+'-'+p.day,Number(p.hour)]};
const date=(v,y=true)=>new Date(v+'T12:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:y?'numeric':undefined,timeZone:'UTC'});
const gl=(id,label)=>'<a href="#guide/'+id+'">'+(label||esc(byID[id].title))+'</a>';
const catURL=k=>({Heroes:'heroes',Events:'events',Tips:'tips',Formations:'formations'}[k]||'guides?c='+encodeURIComponent(k));
const chips=ids=>'<div class="chips">'+ids.map(id=>gl(id,badge(byID[id],'mini')+esc(byID[id].title))).join('')+'</div>';
function caption(text,ic){return '<span class="over">'+(ic?icon(ic,18):'')+esc(text)+'</span>'}
function title(text,href,action='View all'){return '<div class="line"><h2>'+esc(text)+'</h2>'+(href?'<a class="textlink" href="#'+href+'">'+esc(action)+icon('arrow',17)+'</a>':'<i></i>')+'</div>'}
function form(value=''){return '<form id="finder" role="search">'+icon('search',22)+'<input type="search" autocapitalize="off" autocomplete="off" id="query" aria-label="Search FYR Academy" placeholder="Search the Academy…" value="'+esc(value)+'"><button aria-label="Search Academy" type="submit">'+icon('arrow',22)+'</button></form>'}
function sources(keys,detail=false){
 return '<details class="sources"'+(detail?' open':'')+'><summary>Sources ('+keys.length+')</summary>'+keys.map(k=>{let [name,url]=src[k],host=new URL(url).hostname.replace(/^www\./,'');let isOfficial=host==='centurygames.helpshift.com'||host==='centurygames.com'||host==='apps.apple.com';
 return '<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer"><span><small>'+(isOfficial?'OFFICIAL':'COMMUNITY')+' · '+esc(host)+'</small>'+esc(name)+'</span>'+icon('external',16)+'</a>'}).join('')+'</details>'
}
function tipcard(t,home=false,single=false){
 if(!t)return '<article class="card"><h2>Daily Academy tips</h2><p>The first entry appears on '+date(tipQueue[0].date)+' at 09:00 Sofia time.</p></article>';
 let now=t.date===activeDay, id=t.id, tag=single?'h1':'h2';
 return '<article class="card tip"><div class="meta">'+caption(home?(now?'Today’s Academy tip':'Latest Academy tip'):t.quick?'Quick tip':'Academy tip',t.quick?'star':'sun')+'<time>'+date(t.date)+'</time></div><'+tag+'>'+esc(t.title)+'</'+tag+'><p>'+esc(t.body)+'</p><div class="cardactions"><button type="button" class="btn" data-copy="'+id+'">'+icon('copy',17)+'Copy tip</button>'+(home?'<a class="textlink" href="#tips?kind=quick">Quick tips '+icon('arrow',16)+'</a>':gl(t.guide,'Read guide '+icon('arrow',15)))+'</div><div class="tipfoot">'+sources(t.sources)+'<a href="#guide/'+id+'">'+(home?'Permalink':'View tip')+'</a></div></article>'
}
function milestone(m,all=false){
 let diff=Math.round((Date.parse(m.date)-Date.parse(activeDay))/86400000),status=diff>1?'In '+diff+' days':diff==1?'Tomorrow':diff==0?'Today':'Since '+date(m.date,false);
 return '<article class="card watch"><div class="meta">'+caption(diff>0?'Up next':'Empire progress','flag')+'<span class="status">'+status+'</span></div><h2>'+gl(m.guide,esc(m.title)+icon('right'))+'</h2><div class="verified">'+icon('calendar',15)+date(m.date)+' <span>·</span> '+esc(m.source)+' confirmed</div><p>'+esc(diff>0?m.prepare:m.after)+'</p>'+chips(m.links)+(all?'':'<a class="textlink" href="#progress">Empire timeline'+icon('arrow',16)+'</a>')+'</article>'
}
function featured(){let ms=empire.milestones.slice().sort((a,b)=>a.date.localeCompare(b.date));return ms.find(m=>m.date>=activeDay)||ms.at(-1)}
function brief(g,excerpt=''){
 return '<a class="brief" href="#guide/'+g.id+'">'+badge(g)+'<div><small>'+esc(g.hero?'Gen '+g.hero.generation+' · '+g.hero.troop:g.category)+' <span>·</span> '+date(g.updated,false)+'</small><h3>'+esc(g.title)+'</h3><p>'+esc(excerpt||(g.hero?g.hero.role:g.summary))+'</p></div>'+icon('right',17)+'</a>'
}
const group=ids=>'<div class="gridlist">'+ids.map(id=>brief(byID[id])).join('')+'</div>';
function alerts(){return '<div class="alerts">'+empire.announcements.map(x=>'<a href="#guide/'+x.guide+'"><div>'+caption(x.title,'shield')+'<p>'+esc(x.text)+'</p></div>'+icon('right')+'</a>').join('')+'</div>'}
function home(){
 let m=featured(),newest=articles.slice().sort((a,b)=>b.updated.localeCompare(a.updated)||(empire.featured.includes(a.id)?empire.featured.indexOf(a.id):999)-(empire.featured.includes(b.id)?empire.featured.indexOf(b.id):999));
 const picks=newest.slice(0,6).map(g=>g.id);
 return '<div class="hero"><div class="scene">'+(illustration||(illustration=panorama()))+'</div><div class="wrap intro"><div class="kicker"><i></i>Lordrush alliance guide<i></i></div><h1>FYR Academy</h1><p>Empire 79 <span>–</span> Learn, Grow, Conquer Together.</p>'+form()+'<div class="popular"><b>Quick links</b>'+gl('gen2','Gen 2')+gl('formations','Formations')+gl('start','New players')+'</div></div></div>'+
 '<div class="wrap dashboard"><div class="pair">'+tipcard(tips[0],true)+(m?milestone(m):'<div class="card"><h2>Empire 79</h2>'+gl('calendar')+'</div>')+'</div>'+
 title('Explore the Academy','guides','All guides')+'<div class="tiles">'+Object.entries(cats).slice(0,8).map(([k,[ic,t,s]])=>'<a href="#'+(k==='Beginner'?'guide/start':k==='Gathering'?'guide/gathering':catURL(k))+'"><div class="tileicon">'+icon(ic,29)+'</div><div><h3>'+t+'</h3><p>'+s+'</p></div>'+icon('right',15)+'</a>').join('')+'</div>'+
 title('Alliance notices','progress','Empire 79')+alerts()+
 title('Recently updated','guides','Browse guides')+group(picks)+title('New to Lordrush?')+chips(['start','alliance','gen1','research','resources','glossary','spenders'])+'</div>'
}
function renderBody(b){
 if(!Array.isArray(b))return '<p>'+esc(b)+'</p>';
 if(!Array.isArray(b[0]))return '<ol>'+b.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol>';
 return '<div class="tablewrap'+(b[0][0]==='Zone'?' zoneTable':'')+'" tabindex="0"><table><thead><tr>'+b[0].map(x=>'<th scope="col">'+esc(x)+'</th>').join('')+'</tr></thead><tbody>'+b.slice(1).map(row=>'<tr>'+row.map((x,j)=>j?'<td>'+esc(x)+'</td>':'<th scope="row">'+esc(x)+'</th>').join('')+'</tr>').join('')+'</tbody></table></div>'
}
function saveBtn(id){return '<button type="button" data-save="'+id+'" class="plain" aria-pressed="'+saved.has(id)+'">'+icon('saved',16)+(saved.has(id)?'Saved':'Save')+'</button>'}
function article(g){
 if(!g)return empty('This page is unavailable','Return to the Academy to find a current guide.');
 if(g.category==='Tips')return '<div class="narrow section"><a class="back" href="#tips">‹ Tip archive</a>'+tipcard(g,false,true)+'<div class="cardactions"><button class="plain" data-copy="link">'+icon('link')+'Copy link</button></div>'+title('Keep reading')+brief(byID[g.guide])+'</div>';
 const h=g.hero,authority=g.sources.some(s=>s.startsWith('help')||['patch','tele','shields'].includes(s));
 const extra=h?articles.filter(a=>!a.hero&&!g.related.includes(a.id)&&a.id!==g.id&&JSON.stringify(a.sections).includes(g.title)).map(a=>a.id):[];
 const related=[...new Set(g.related.concat(extra))].slice(0,12);
 const quick=g.id==='formations'?'<div class="picker"><label for="job">Find a job</label><select id="job">'+['Select activity','Attack joiner','Defense joiner','Bear joiner','Attack leader','Defense leader','Bear lead','King’s Castle and turrets','Swordland or SvS','Vikings','Solo city attack','Beasts and Terrors','Realm Trial formations','Coliseum and Radiant Spire','Arena and Conquest','Field gathering'].map(x=>'<option>'+x+'</option>').join('')+'</select><div id="pick" aria-live="polite"></div></div>':'';
 return '<article class="narrow section"><a class="back" href="#'+(g.category==='Formations'?'guides':catURL(g.category))+'">‹ '+esc(g.category==='Formations'?'All guides':cats[g.category][1])+'</a><div class="meta">'+caption(h?'Gen '+h.generation+' • '+h.troop+' • '+h.rarity:g.category,cats[g.category][0])+'</div>'+heading(g)+(h?'<h3 class="sub">'+esc(h.role)+'</h3>':'')+'<p class="lead">'+esc(g.summary)+'</p><div class="tools">'+saveBtn(g.id)+'<button class="plain" data-copy="link">'+icon('link',16)+'Copy link</button><button class="plain" data-copy="guide">'+icon('copy',16)+'Copy guide</button></div><div class="dateline">Published '+date(g.published)+' · Updated '+date(g.updated)+'<br>'+(authority?'Includes official references':'Community references')+' · Recommendations by FYR</div>'+quick+readyTips(g)+
 '<div class="switch"><button data-toggle="sections">Expand all sections</button></div>'+g.sections.map(({heading,body},i)=>'<details class="chapter" '+(i<2||g.id==='formations'?'open':'')+'><summary>'+esc(heading)+'</summary>'+body.map(renderBody).join('')+'</details>').join('')+
 '<div class="sourcebox">'+sources(g.sources,true)+'</div>'+title('Related reading')+chips(related)+(h?'<a class="textlink" href="#search?q='+encodeURIComponent(g.title)+'">All matches for '+esc(g.title)+' '+icon('arrow')+'</a>':'')+'</article>'
}
function empty(t,msg){return '<div class="narrow section"><h2>'+esc(t)+'</h2><p>'+esc(msg)+'</p><a class="btn" href="#home">Home</a></div>'}
function progress(){
 return '<div class="wrap section">'+caption('Empire 79','flag')+'<h1>Empire timeline</h1><p class="lead">Last reviewed '+date(empire.reviewed)+'. Only dates confirmed for Empire 79 appear here. Check the in-game timer for the exact start.</p><div class="gridlist">'+empire.milestones.map(m=>milestone(m,true)).join('')+'</div>'+title('Alliance notices')+alerts()+title('On the watchlist')+'<p>Dates are unconfirmed. Follow the event panel or Monument before spending.</p>'+group(empire.watch)+title('Preparation checklist')+brief(byID.calendar)+'</div>'
}
function about(){return '<div class="narrow section">'+caption('FYR Academy','book')+'<h1>Sources and accuracy</h1><p class="lead">An unofficial Lordrush community guide by BattleNasko for FYR, Empire 79.</p>'+
 '<h2>How to read a guide</h2><p>Official links go to Century Games support or the developer’s release history. Community links supply skill transcriptions, calculators and tested strategies. Our recommended lineups, ratios, spending priorities and play routines are FYR advice. They are starting points, not guaranteed results.</p><p>Empire 79 confirmations come from alliance observations in the game. A general release announcement does not set our event dates. Verify bonuses and prices in your client. If a guide differs, share the relevant screen with an officer after cropping private details.</p><h2>Updates and privacy</h2><p>Tips are prepared in advance and displayed from 09:00 Europe/Sofia. Older tips stay in the archive. This site has no live game feed. New unlocks and disputed mechanics need review. Saved guides are stored on your device. There are no tracking scripts or accounts.</p><h2>Artwork</h2><p>Lordrush artwork belongs to its respective owners. Small reference images come from the Lordrush Hub <a class="textlink" href="https://lordrushhub.com/heroes/browse/" rel="noopener noreferrer">hero roster</a> and <a class="textlink" href="https://lordrushhub.com/events/" rel="noopener noreferrer">events directory</a>. Gold line symbols are FYR illustrations. This site is independent of Century Games.</p>'+chips(['calendar','glossary'])+'<div class="sourcebox">'+sources(Object.keys(src))+'</div></div>'}

function normalize(s){
 return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'’]/g,'').replace(/\blords?\s+orders?\b/g,'lord orders').replace(/\b(?:asleep|sleeping|sleep|bedtime|overnight)\b/g,'overnight').replace(/\b(?:resources?|rss)\b/g,'rss').replace(/\b(?:gatherers?|gathering)\b/g,'gather').replace(/\bmarches\b/g,'march').replace(/(\d+)%/g,'$1').replace(/\b(?:generation|gen|g)\s*(\d+)\b/g,'gen$1').replace(/\bgen\s+ii\b/g,'gen2').replace(/\b(?:town cent(?:er|re)|town hall|tc|c)\s*(\d+)\b/g,'tc$1').replace(/\btown (?:cent(?:er|re)|hall)\b/g,'tc').replace(/\bfree[ -]to[ -]play\b/g,'f2p').replace(/\b(?:kill event|all.out)\b/g,'ke').replace(/\b(?:eve|kvk|empire of power)\b/g,'svs').replace(/\b(?:isabella)\b/g,'isabelle').replace(/\b(?:reinforc\w*|rein)\b/g,'reinforce').replace(/\b(?:defend\w*|defence|defensive)\b/g,'defense').replace(/\bgather\w*/g,'gather').replace(/\b(?:construct\w*|building)\b/g,'build').replace(/\b(?:joining|joiners?|participants?)\b/g,'join').replace(/\b(?:troops|heroes|rallies|shards|keys|formations|skills|boosts)\b/g,x=>({heroes:'hero',rallies:'rally'}[x]||x.slice(0,-1))).replace(/[^a-z0-9%]+/g,' ').trim()
}
const strings=g=>[g.summary,...(g.sections||[]).flatMap(s=>[s.heading,...s.body.flat(2)])];
function syncClock(now=new Date()){
 const [day,hour]=clock(now),stamp=day+(hour<9?'am':'pm');
 if(lastStamp===stamp)return false;
 activeDay=day; lastStamp=stamp;
 tips=tipQueue.filter(t=>t.date<day||(t.date===day&&hour>=9)).sort((a,b)=>b.date.localeCompare(a.date)).map(t=>({...t,id:'tip-'+t.date,category:'Tips',summary:t.body,keywords:t.date+' '+articles.find(g=>g.id===t.guide)?.title,updated:t.date}));
 const quick=(empire.quickTips||[]).map(t=>({...t,quick:true,category:'Tips',summary:t.body,keywords:t.keywords+' '+articles.find(g=>g.id===t.guide)?.title,updated:t.date}));
 byID=Object.fromEntries([...articles,...tips,...quick].map(a=>[a.id,a]));
 searchData=Object.values(byID).map(g=>{const parts=strings(g);return {g,parts,partsN:parts.map(normalize),name:normalize(g.title),tag:normalize(g.keywords+' '+g.category+' '+g.id)}});
 return true
}
function matches(query,cat,role,gen){
 let q=normalize(query),words=q.split(' ').filter(Boolean),out=[];
 for(const a of searchData){
  const g=a.g;
  if(cat==='Saved'&&!saved.has(g.id))continue;
  if(cat&&cat!=='Saved'&&cat!==g.category)continue;
  if(role&&!g.hero?.roles.includes(role))continue;
  if(gen&&String(g.hero?.generation)!==gen)continue;
  const full=[a.name,a.tag,...a.partsN].join(' ');
  const has=(s,w)=>['all','rush','job','ke','r4','r5','tg','hq','tp'].includes(w)?(' '+s+' ').includes(' '+w+' '):s.includes(w);
  if(words.some(w=>!has(full,w)))continue;
  let rank=!q?0:(a.name===q?150:a.name.includes(q)?50:0)+words.reduce((n,w)=>n+(a.name.includes(w)?20:0)+(a.tag.includes(w)?9:0)+(a.partsN[0].includes(w)?5:0),0);
  if(q&&byID[q]?.hero&&g.id==='formations')rank+=26;
  if(q&&g.id==='boosts'&&['build','research','boost','healing'].includes(q))rank+=28;
  if(q.startsWith('gen2')&&g.hero?.generation===2)rank+=22;
  if(q.startsWith('gen2')&&g.id==='gen2')rank+=72;
  if(['r4','r5'].includes(q)&&g.id==='glossary')rank+=45;
  if(g.id==='castle'&&['castle','kings castle','king castle','turrets'].includes(q))rank+=80;
  if(g.id==='gathering'&&q==='gather')rank+=65;
  if(q==='tc'&&g.id==='tc30')rank+=65;
  if(q==='ke'&&g.id==='all-out')rank+=65;
  if(!q&&g.hero?.generation===2)rank+=3;
  if(g.id==='quick-night'&&/all march|overnight/.test(q))rank+=50;
  if(g.id==='orders'&&/lord orders|rush job|double time|productivity day|build boost/.test(q))rank+=55;
  if(g.id==='trial'&&/realm trial/.test(q))rank+=28;
  if(g.id==='quick-trial'&&/\b(50|60) (15|20) (20|25|30|35)\b/.test(q))rank+=65;
  let ex='';
  if(q){
   const scores=a.partsN.map(s=>words.reduce((n,w)=>n+Number(s.includes(w)),0)+(s.includes(q)?3:0));
   let i=scores.indexOf(Math.max(...scores));
   if(scores[i]>0)ex=a.parts[i];
   if(ex.length<38||a.name===q)ex=g.summary;
   if(ex.length>164){let pos=Math.max(...words.map(w=>ex.toLowerCase().indexOf(w)));let start=Math.max(0,pos-48);ex=(start?'…':'')+ex.slice(start,start+164)+(start+164<ex.length?'…':'')}
  }
  out.push({g,rank,ex})
 }
 return out.sort((a,b)=>(cat==='Tips'?0:b.rank-a.rank)||b.g.updated.localeCompare(a.g.updated)||((a.g.hero?.generation||0)-(b.g.hero?.generation||0))||a.g.title.localeCompare(b.g.title))
}
function results(){
 const cat=path==='saved'?'Saved':path==='heroes'?'Heroes':path==='events'?'Events':path==='tips'?'Tips':params.get('c')||'';
 const q=params.get('q')||'',role=params.get('role')||'',gen=params.get('gen')||'';
 const kind=path==='tips'?params.get('kind')||'':'';
 const found=matches(q,cat,role,gen).filter(({g})=>!kind||(kind==='quick'?g.quick:kind==='daily'?!g.quick:g.topic===kind));
 if(path==='tips')found.sort((a,b)=>b.g.date.localeCompare(a.g.date)||Number(!!a.g.quick)-Number(!!b.g.quick)||(a.g.quick&&b.g.quick?empire.quickTips.findIndex(t=>t.id===a.g.id)-empire.quickTips.findIndex(t=>t.id===b.g.id):0));
 const filters=(key,opts,active)=>'<div class="filters">'+Object.entries(opts).map(([v,label])=>'<button type="button" aria-pressed="'+(active===v)+'" data-filter="'+key+'" data-value="'+esc(v)+'">'+esc(label)+'</button>').join('')+'</div>';
 let html=['guides','search'].includes(path)?filters('c',{'':'All',...Object.fromEntries(Object.keys(cats).map(k=>[k,k]))},cat):'';
 if(path==='heroes')html+=filters('role',{'':'All roles',...roles},role)+filters('gen',{'':'All generations','1':'Gen 1','2':'Gen 2','3':'Gen 3'},gen);
 if(path==='tips')html+=filters('kind',{'':'All tips',daily:'Daily',quick:'Quick tips',trial:'Realm Trial',castle:'King’s Castle',night:'Overnight',growth:'Growth & rallies'},kind);
 const count=found.length;
 html+='<div class="count" aria-live="polite">'+count+' '+(count===1?'result':'results')+(path==='tips'?' · Newest first':'')+'</div>';
 if(!count)html+='<p>'+(path==='saved'&&!saved.size?'Use Save on any guide to keep it on this device.':'Try a shorter name or remove a filter.')+'</p><a class="textlink" href="#guides">Browse the Academy '+icon('arrow')+'</a>';
 else if(path==='tips')html+='<div class="gridlist tiplist">'+found.map(o=>tipcard(o.g)).join('')+'</div>';
 else html+='<div class="gridlist">'+found.map(o=>brief(o.g,o.ex)).join('')+'</div>';
 $('#results').innerHTML=html
}
function browse(){
 const heads={search:'Search the Academy',heroes:'Hero Academy',events:'Event encyclopedia',guides:'All guides',tips:'Academy tips',saved:'Saved guides'};
 return '<div class="wrap section browse">'+caption('FYR Academy','book')+'<h1>'+heads[path]+'</h1>'+
 (path==='heroes'?chips(['gen2','formations','boosts','shards']):path==='events'?chips(['trial','castle','bear','swordland'])+'<a class="textlink" href="#progress">Empire timeline and preparation '+icon('arrow')+'</a>':path==='tips'?'<p>A daily tip at 09:00 Sofia time, plus quick tips for alliance chat. Copy includes only the title and text.</p>':'')+form(params.get('q')||'')+'<div id="results"></div></div>'
}
function setMenu(open){$('#nav').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open);$('#menu').innerHTML=icon(open?'close':'menu',24)}
function render(focus=false,hash=location.hash){
 let [route,query]=hash.slice(1).split('?');path=route||'home';params=new URLSearchParams(query||'');setMenu(false);
 const id=path==='formations'?'formations':path.split('/')[1],g=byID[id];
 const active=g?catURL(g.category).split('?')[0]:path;
 $('#nav').innerHTML=nav.map(([key,label])=>'<a '+(key===active?'aria-current="page"':'')+' href="#'+key+'">'+label+'</a>').join('');
 const isBrowse=['guides','tips','heroes','search','saved','events'].includes(path);
 root.innerHTML=path==='home'?home():isBrowse?browse():path==='about'?about():path==='progress'?progress():article(g);
 if(isBrowse)results();
 document.title=(g?g.title+' • ':path==='home'?'':(root.querySelector('h1')?.textContent||'Guides')+' • ')+'FYR Academy – Empire 79';
 if(focus){window.scrollTo(0,0);root.focus({preventScroll:true});if(path==='search')$('#query')?.focus({preventScroll:true})}
}
function setQuery(key,v){
 v?params.set(key,v):params.delete(key);
 history.replaceState(null,'','#'+path+(params.size?'?'+params.toString():''));
 results()
}
function inform(msg){clearTimeout(timer);$('#notice').textContent=msg;$('#notice').classList.add('visible');timer=setTimeout(()=>$('#notice').classList.remove('visible'),2700)}
async function copyText(s){
 try{await navigator.clipboard.writeText(s);inform('Copied to clipboard');return}catch{}
 let a=document.createElement('textarea');a.style.cssText='position:fixed;left:0;top:0;opacity:0';a.value=s;document.body.append(a);a.select();
 let ok=false;try{ok=document.execCommand('copy')}catch{}a.remove();if(ok){inform('Copied to clipboard');return}
 $('#share textarea').value=s;$('#share').showModal();$('#share textarea').select()
}
function plainGuide(g){return [g.title,g.summary,...g.sections.flatMap(s=>[s.heading,...s.body.map(b=>Array.isArray(b)?b.map(r=>Array.isArray(r)?r.join(' · '):r).join('\n'):b)])].join('\n\n')}
document.addEventListener('click',e=>{
 if(e.target.closest('.skip')){e.preventDefault();root.focus();return}
 let button=e.target.closest('button');
 if(e.target.closest('#nav a')||!e.target.closest('header'))setMenu(false);
 if(!button)return;
 let {save,copy,filter,value,toggle}=button.dataset;
 if(button.id==='menu')setMenu(!$('#nav').classList.contains('open'));
 if(save){saved.has(save)?saved.delete(save):saved.add(save);try{localStorage.setItem('fyr-saved',JSON.stringify([...saved]))}catch{inform('Saved for this visit only')}button.outerHTML=saveBtn(save)}
 if(copy){const t=byID[copy];copyText(copy==='link'?location.href:copy==='guide'?plainGuide(byID[path==='formations'?path:path.split('/')[1]]):t.title+'\n\n'+t.body)}
 if(filter)setQuery(filter,value);
 if(toggle){let all=[...document.querySelectorAll('.chapter')],open=all.some(d=>!d.open);all.forEach(d=>d.open=open);button.textContent=open?'Collapse all sections':'Expand all sections'}
 if(button.closest('dialog'))$('#share').close()
});
document.addEventListener('toggle',e=>{if(e.target.matches('.chapter'))$('.switch button').textContent=$('.chapter:not([open])')?'Expand all sections':'Collapse all sections'},true);
document.addEventListener('change',e=>{
 if(e.target.id!=='job')return;
 if(e.target.value==='Realm Trial formations'){
  const zone=byID.trial.sections.find(s=>s.heading===e.target.value);
  $('#pick').innerHTML=renderBody(zone.body[0])+gl('quick-trial','Open copyable tip '+icon('arrow',15));return
 }
 const row=byID.formations.sections.flatMap(s=>s.body.filter(Array.isArray).flat()).find(r=>r[0]===e.target.value);
 const picks=row?[...new Set((row[1]+' '+row[2]).toLowerCase().split(/[^a-z]+/).filter(id=>byID[id]?.hero))]:[];
 $('#pick').innerHTML=row?'<h3>'+esc(row[1])+'</h3><p>'+esc(row[2])+'</p>'+(picks.length?chips(picks):''):''
});
document.addEventListener('input',e=>{if(e.target.id!=='query')return;let v=e.target.value;if(path==='home'){if(!v)return;history.pushState(null,'','#search?q='+encodeURIComponent(v));render(true);$('#query').setSelectionRange(v.length,v.length)}else setQuery('q',v)});
document.addEventListener('submit',e=>{if(e.target.id!=='finder')return;e.preventDefault();let v=$('#query').value;if(path==='home')location.hash='search?q='+encodeURIComponent(v);else{setQuery('q',v);$('#query').blur()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false);if(e.key==='/'&&!e.target.matches('input,textarea,select')){e.preventDefault();if($('#query'))$('#query').focus();else location.hash='search'}});
window.addEventListener('hashchange',()=>render(true));
function refreshTips(){if(syncClock()&&['home','progress','tips','guides','search'].includes(path))render()}
async function boot(){
 try{
  const data=window.FYR_DATA||Object.fromEntries(await Promise.all(['sources','guides','heroes','events','tips','empire'].map(async k=>{const r=await fetch('data/'+k+'.json',{cache:'no-cache'});if(!r.ok)throw Error(k);return [k,await r.json()]})));
  src=data.sources;articles=[...data.guides,...data.heroes,...data.events];empire=data.empire;tipQueue=data.tips;
  $('#topsearch').innerHTML=icon('search',21);$('#savedLink').innerHTML=icon('saved',20);syncClock();render();
  setInterval(refreshTips,1000);document.addEventListener('visibilitychange',refreshTips);window.addEventListener('pageshow',refreshTips)
 }catch(e){console.error(e);root.innerHTML='<div class="wrap section"><h1>Unable to load the Academy</h1><p>Check your connection and reload the page.</p><button class="btn" id="retry">Try again</button></div>';$('#retry').onclick=()=>location.reload()}
}
boot();

