(() => {
'use strict';
const {areas,faculty,members,news,intro}=window.SITE;
const page=document.body.dataset.page, home=page==='index', people=page==='members';
const params=new URLSearchParams(location.search);
const en=params.get('lang')==='en', L=en?1:0;
const t=(z,e)=>en?e:z, tr=a=>a[L];
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const href=(p,hash='')=>p+'.html'+(en?'?lang=en':'')+(hash?'#'+hash:'');
const keys=Object.keys(areas);
const tabs={papers:t('论文','Publications'),patents:t('专利','Patents'),awards:t('国际赛事获奖','International Awards')};
const types={journal:t('期刊','Journal'),conference:t('会议','Conference')};
const svg=(path,size=20)=>'<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+path+'</svg>';
const icon=(path,size)=>svg('<path d="'+path+'"/>',size);
const arrow=icon('M3 12h17m-7-7 7 7-7 7'), external=icon('M5 19 19 5M6 5h13v13',17);
const globe=svg('<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',18);
const mail=icon('M2 5h20v14H2z M2 6l10 7 10-7',16);
const logo='<img src="assets/hfut.png" width="484" height="91" alt="'+t('合肥工业大学','Hefei University of Technology')+'"><span>HFUT-VUT</span>';
const research=t('研究方向','Research'),team=t('团队成员','Members'),events=t('团队动态','Team News'),start=t('首页','Home');
const title=home?t('视觉理解团队','Visual Understanding Team'):people?team:tr(areas[page].name);
document.title=title+' · HFUT-VUT | '+t('合肥工业大学','Hefei University of Technology');
document.documentElement.lang=t('zh-CN','en');
function language(){
 const q=new URLSearchParams(location.search);
 if(!home&&!people){
   for(const key of ['search','year','kind']){
    const val=document.getElementById(key)?.value;
    if(val)q.set(key,val);else if(document.getElementById(key))q.delete(key);
   }
 }
 if(en)q.delete('lang'); else q.set('lang','en');
 return page+'.html'+(q.size?'?'+q:'')+location.hash;
}
const header=`<a class="skip" href="#main">${t('跳到正文','Skip to content')}</a><header><div class="wrap bar">
<a class="brand" href="${href('index')}">${logo}</a>
<nav id="nav" aria-label="${t('主导航','Main navigation')}">
<a data-nav="home" href="${href('index')}">${start}</a>
<div class="menu"><button id="directions" data-nav="research" aria-expanded="false" aria-controls="sub">${research} ${icon('M5 9l7 7 7-7',14)}</button>
<div id="sub" hidden><a href="${href('index','research')}">${t('全部方向','All research')}</a>${keys.map(k=>`<a href="${href(k)}">${tr(areas[k].name)}</a>`).join('')}</div></div>
<a data-nav="news" href="${href('index','news')}">${events}</a>
<a data-nav="people" href="${href('members')}">${team}</a>
</nav>
<a id="lang" class="lang" href="${language()}" lang="${t('en','zh-CN')}">${globe}${t('English','中文')}</a>
<button class="mobile" aria-expanded="false" aria-controls="nav" aria-label="${t('切换导航','Toggle navigation')}">${icon('M3 6h18M3 12h18M3 18h18',24)}</button>
</div></header>`;
const footer=`<footer><div class="wrap foot"><div><a href="${href('index')}" class="brand">${logo}</a>
<p>© 2026 ${t('合肥工业大学视觉理解团队','Visual Understanding Team, Hefei University of Technology')}</p></div>
<div class="footlinks"><a href="https://www.hfut.edu.cn/" target="_blank" rel="noopener">${t('合肥工业大学','HFUT')} ${external}</a><a href="https://ci.hfut.edu.cn/" target="_blank" rel="noopener">${t('计算机与信息学院','School of Computer Science')} ${external}</a></div>
<a class="top" href="#top" aria-label="${t('返回顶部','Back to top')}">${icon('M12 21V3m-7 7 7-7 7 7')}</a></div></footer>`;
const heading=(z,e)=>`<h2>${t(z,e)}${en?'':'<small>'+e+'</small>'}</h2>`;
const illustrations={rppg:'pulse',motion:'gesture',affect:'emotion'};
const card=k=>`<a class="card" href="${href(k)}">
  <img alt="" width="600" height="480" src="assets/${illustrations[k]}.png">
  <div><h3>${tr(areas[k].name)} ${arrow}</h3><p>${tr(areas[k].short)}</p></div>
</a>`;
const newsRow=([date,kind,g,z,e,query],i)=>`<li ${i>=5?'hidden':''}><a href="${href(g)+(en?'&':'?')+'year='+date.slice(0,4)+(query?'&search='+encodeURIComponent(query):'')+'#'+kind}"><time>${date}</time><span class="tag ${kind}">${kind==='awards'?t('获奖','Award'):t('论文','Paper')}</span><span>${t(z,e)}</span>${arrow}</a></li>`;
function landing(){
  return `<section class="hero">
    <div class="campus" role="group" aria-label="${t('校园风景','Campus photographs')}">
      <picture aria-hidden="false">
        <source media="(max-width: 700px)" srcset="assets/lake-small.jpg">
        <img src="assets/campus-lake.jpg" width="2807" height="1600" alt="${t('秋日的合工大校园，金色的树影倒映在湖面上','Golden autumn trees reflected in the lake on the HFUT campus')}" fetchpriority="high">
      </picture>
      <picture class="evening" aria-hidden="true">
        <img src="assets/campus-sunset.jpg" width="1091" height="543" alt="${t('湖边的白色天幕下，两个人并肩看晚霞','Two people watching the sunset under the lakeside canopy')}">
      </picture>
      <div class="photoControls">
        <button data-photo="0" aria-pressed="true" aria-label="${t('显示秋日湖景','Show autumn lake')}"></button>
        <button data-photo="1" aria-pressed="false" aria-label="${t('显示校园晚霞','Show campus sunset')}"></button>
        <button class="playback"></button>
      </div>
    </div>
    <div class="wrap">
      <div class="lead">
        <h1>${en?'Visual Understanding<br><span>Team</span>':title}</h1>
        <div class="subtitle">${t('Visual Understanding Team','Hefei University of Technology')}</div>
        <p>${tr(intro)}</p>
        <a class="heroLink" href="${href('members')}">${t('认识我们','Meet the team')}${arrow}</a>
      </div>
    </div>
  </section>
  <section class="wrap block" id="research">
    <h2>${t('我们的研究','Our Research')}</h2>
    <div class="grid">${keys.map(card).join('')}</div>
  </section>
  <section class="block" id="news">
    <div class="wrap newsLayout">
      <div class="row"><h2>${events}</h2><button id="more" aria-expanded="false" aria-controls="newsList"></button></div>
      <ul id="newsList">${news.map(newsRow).join('')}</ul>
    </div>
  </section>`;
}
const crumbs=(name)=>`<div class="crumb"><a href="${href('index')}">${start}</a><span>/</span>${name}</div>`;
function directory(){return `<div class="pagehead"><div class="wrap">${crumbs(team)}<h1>${team}</h1></div></div><section class="wrap block">${heading('教师','Faculty')}<div class="grid">
${faculty.map(f=>`<article class="faculty"><img width="109" height="140" src="assets/${f.photo}.jpg" alt="${tr(f.name)}"><div><h3>${tr(f.name)}</h3><div class="job">${tr(f.title)}</div>
<a href="mailto:${f.email}">${mail}${f.email}</a></div>
<p>${tr(f.field)}</p><a class="personal" href="${f.url}" target="_blank" rel="noopener">${t('个人主页','Homepage')}${external}</a></article>`).join('')}
</div></section>
${members.map(s=>`<section class="wrap roster">${heading(...s.title)}<div class="list">
<div class="member labels"><span>${t('姓名','Name')}</span><span>${t('级别','Position / cohort')}</span><span>${t('邮箱','Email')}</span><span>${research}</span></div>
${s.rows.map(m=>`<div class="member"><b>${m.name?esc(tr(m.name)):t('姓名待补充','Name pending')}</b><span>${esc(tr(m.level))}</span><span>${m.email?'<a href="mailto:'+esc(m.email)+'">'+esc(m.email)+'</a>':t('邮箱待补充','Email pending')}</span><span>${m.field?esc(tr(m.field)):t('研究方向待补充','Research area pending')}</span></div>`).join('')}</div></section>`).join('')}`}
const data=Object.fromEntries(Object.entries(RESULTS).map(([k,list])=>[k,list.filter(v=>v.group===page).sort((a,b)=>b.year-a.year)]));
let tab=Object.hasOwn(tabs,location.hash.slice(1))?location.hash.slice(1):'papers';
function detail(){
 const a=areas[page];
 return `<div class="pagehead ${page}"><div class="wrap">${crumbs('<a href="'+href('index','research')+'">'+research+'</a>')}<h1>${tr(a.name)}</h1>
${en?'':'<div class="subtitle">'+a.name[1]+'</div>'}</div></div>
<section class="wrap overview">${[['principle','基本原理','Principle'],['work','团队研究','Our work'],['venues','期刊与会议','Venues']].map(([key,z,e])=>`<div><h3>${t(z,e)}</h3><p>${tr(a[key])}</p></div>`).join('')}</section>
<section id="results" class="wrap"><div class="tabs" aria-label="${t('研究成果','Research outputs')}">${Object.keys(tabs).map(k=>`<button data-tab="${k}">${tabs[k]} <span>${data[k].length}</span></button>`).join('')}</div>
<div class="filters"><label>${svg('<circle cx="10" cy="10" r="6.5"/><path d="M15 15l6 6"/>',18)}<input id="search" type="search"></label>
<select id="year" aria-label="${t('按年份筛选','Filter by year')}"></select><select id="kind" aria-label="${t('按类型筛选','Filter by type')}"></select>
<button id="clear">${t('重置','Reset')}</button></div>
<p id="count" role="status"></p><div id="items"></div></section>`;
}
const $=s=>document.querySelector(s);
document.body.innerHTML=header+'<main id="main">'+(home?landing():people?directory():detail())+'</main>'+footer;
function item(i){
 if(tab==='papers')return `<article class="paper"><div class="meta">${esc(en&&i.venueEn?i.venueEn:i.venue)}<span>${types[i.kind]}</span></div>
<h3><a target="_blank" rel="noopener noreferrer" href="${esc(i.url)}">${esc(en&&i.english?i.english:i.title)} ${external}</a></h3><p>${esc(en&&i.authorsEn?i.authorsEn:i.authors)}</p></article>`;
 if(tab==='patents')return `<article><div class="meta">${tr(i.status)}${i.number?'<span>'+esc(i.number)+'</span>':''}${i.publication?'<span>'+esc(i.publication)+'</span>':''}</div><h3>${esc(tr(i.title))}</h3><p>${esc(i.inventors)}</p></article>`;
 return `<article class="award"><div><div class="meta">${esc(i.event)}</div><h3>${esc(tr(i.track))}</h3></div><strong>${tr(i.rank)}</strong></article>`;
}
function render(){
 $('#lang').href=language();
 const term=$('#search').value.trim().toLowerCase(),year=$('#year').value,kind=$('#kind').value;
 const matches=data[tab].filter(i=>(!year||+year===i.year)&&(!kind||(kind==='focus'?i.focus:kind==='other'?!i.focus:i.kind===kind||i.status?.[0]===kind))&&[i.title,i.english,i.venue,i.authors,i.inventors,i.number,i.publication,i.event,i.track,i.rank,i.status].flat().filter(Boolean).join(' ').toLowerCase().includes(term));
 $('#count').textContent=t('共 '+matches.length+' 项',matches.length+' result'+(matches.length===1?'':'s'));
 $('#items').innerHTML=[...new Set(matches.map(i=>i.year))].map(y=>`<div class="year"><h2>${y}</h2><div>${matches.filter(i=>i.year===y).map(item).join('')}</div></div>`).join('')||'<p class="empty">'+t('没有匹配的成果，请调整筛选条件。','No matching results. Try another filter.')+'</p>';
}
function setup(restore=false){
 document.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tab===tab));
 const search=$('#search');search.value='';
 search.placeholder={papers:t('搜索论文、作者或刊会','Title, author or venue'),patents:t('搜索专利、发明人或编号','Patent, inventor or number'),awards:t('搜索赛事、赛道或奖项','Competition, track or prize')}[tab];
 search.setAttribute('aria-label',search.placeholder);
 const options=(a,b)=>'<option value="">'+a+'</option>'+b.map(([v,label])=>'<option value="'+esc(v)+'">'+esc(label)+'</option>').join('');
 $('#year').innerHTML=options(t('全部年份','All years'),[...new Set(data[tab].map(i=>i.year))].map(y=>[y,y]));
 const list=tab==='papers'?Object.entries(types):tab==='patents'?[...new Map(data[tab].map(i=>[i.status[0],tr(i.status)]))]:[];
 if(page==='affect'&&tab==='papers')list.push(['focus',t('情感与脑电','Affect and EEG')],['other',t('其他相关研究','Related research')]);
 $('#kind').hidden=!list.length;$('#kind').innerHTML=options(t('全部类型','All types'),list);
 if(restore===true){
  const q=new URLSearchParams(location.search);
  for(const key of ['year','kind','search'])if(q.has(key))$('#'+key).value=q.get(key);
 }
 render();
}
function nav(){
 $('#lang').href=language();
 const active=home?(location.hash==='#news'?'news':location.hash==='#research'?'research':'home'):people?'people':'research';
 document.querySelectorAll('[data-nav]').forEach(n=>n.classList.toggle('current',n.dataset.nav===active));
 if(!home&&!people){
  const key=location.hash.slice(1);if(key==='top'||key==='main')return;tab=Object.hasOwn(tabs,key)?key:'papers';setup(true);
  if(Object.hasOwn(tabs,key))$('#results').scrollIntoView();
 }
}
function toggle(b,open){b.setAttribute('aria-expanded',open)}
function close(){toggle($('.mobile'),false);$('#nav').classList.remove('open');toggle($('#directions'),false);$('#sub').hidden=true}
$('.mobile').onclick=()=>{const open=!$('#nav').classList.contains('open');close();toggle($('.mobile'),open);$('#nav').classList.toggle('open',open)};
$('#directions').onclick=()=>{const b=$('#sub');b.hidden=!b.hidden;toggle($('#directions'),!b.hidden)};
document.addEventListener('click',e=>{if(!e.target.closest('header')||e.target.closest('a'))close()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
function initCampusPhotos(){
  const campus=$('.campus');
  const slides=[...campus.querySelectorAll('picture')];
  const buttons=[...campus.querySelectorAll('[data-photo]')];
  const playback=$('.playback');
  const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
  let active=0;
  let playing=!reducedMotion.matches;
  let timer;
  let touchStart;

  function schedule(){
    clearTimeout(timer);
    if(playing && !document.hidden){
      timer=setTimeout(()=>selectPhoto(1-active),6000);
    }
  }

  function selectPhoto(index){
    active=index;
    slides.forEach((slide,i)=>slide.setAttribute('aria-hidden',i!==active));
    buttons.forEach((button,i)=>button.setAttribute('aria-pressed',i===active));
    schedule();
  }

  function setPlaying(value){
    playing=value;
    playback.setAttribute('aria-label',playing?t('暂停轮播','Pause slideshow'):t('播放轮播','Play slideshow'));
    playback.title=playback.getAttribute('aria-label');
    playback.innerHTML=icon(playing?'M8 5v14M16 5v14':'M7 4l12 8-12 8z',18);
    schedule();
  }

  buttons.forEach((button,index)=>button.onclick=()=>selectPhoto(index));
  playback.onclick=()=>setPlaying(!playing);
  document.addEventListener('visibilitychange',schedule);
  reducedMotion.addEventListener('change',()=>{if(reducedMotion.matches)setPlaying(false)});
  campus.addEventListener('touchstart',event=>{
    touchStart=event.touches.length===1?event.touches[0]:null;
  },{passive:true});
  campus.addEventListener('touchend',event=>{
    if(!touchStart)return;
    const end=event.changedTouches[0];
    const dx=Math.abs(end.clientX-touchStart.clientX);
    const dy=Math.abs(end.clientY-touchStart.clientY);
    touchStart=null;
    if(dx>45 && dx>dy)selectPhoto(1-active);
  },{passive:true});
  setPlaying(playing);
}

if(home){
 initCampusPhotos();
 const more=$('#more');
 const show=all=>{document.querySelectorAll('#newsList li').forEach((li,i)=>li.hidden=!all&&i>=5);toggle(more,all);more.innerHTML=(all?t('收起','Show less'):t('全部动态','All updates'))+icon(all?'M5 15l7-7 7 7':'M5 9l7 7 7-7',16)};
 more.onclick=()=>show(more.getAttribute('aria-expanded')!=='true');show(false)
}else if(!people){
 document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{if(b.dataset.tab!==tab){history.pushState(null,'',href(page,b.dataset.tab));nav()}});
 $('#search').oninput=render;$('#year').onchange=render;$('#kind').onchange=render;$('#clear').onclick=setup;
}
window.addEventListener('hashchange',nav);nav();
})();
