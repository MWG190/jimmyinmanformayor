/* Jimmy's Record ("Rooted in Covington"), carried over from the v3.3 mockup.
   The /record route calls window.InmanRecord.mount(el, signal); aborting the
   signal removes the window listeners when the page is left. */
window.InmanRecord={mount:async(root,signal)=>{
'use strict';
if(!root)return;
const base=root.dataset.base||'/photos/';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const svg={
water:'M12 2C8 8 5 10 5 15a7 7 0 0 0 14 0c0-5-3-7-7-13ZM9 15q0 3 3 3',
roads:'M3 21 8 3m13 18L16 3M12 4v3m0 4v3m0 4v3',
safe:'M12 2q4 3 9 3v7q-1 7-9 10-8-3-9-10V5q5 0 9-3ZM8 12l3 3 5-6',
local:'M2 11 12 3l10 8M5 9v12h14V9M10 21v-7h4v7',
school:'M2 9l10-5 10 5-10 5L2 9ZM6 11v6q6 4 12 0v-6m4-2v7',
sea:'M12 8a3 3 0 1 0-.01 0M12 8v13M8 11h8M3 14q0 6 9 7 9-1 9-7M1 16l2-2 3 2m12 0 3-2 2 2',
civic:'M9 12a4 4 0 1 0-.01 0M2 21v-2a7 6 0 0 1 14 0v2M16 5a3 3 0 0 1 0 7m2 3q4 1 4 6',
money:'M2 9h20L12 3 2 9ZM5 12v6m5-6v6m4-6v6m5-6v6M2 21h20',
Network:'M12 14a2 2 0 1 1 .01 0M12 10V6m0 0a2 2 0 1 1 .01 0M10 13l-4 4m-1 4a2 2 0 1 1 .01 0m9-8 4 4m1 4a2 2 0 1 1 .01 0',
Map:'M2 5l7-2 6 2 7-2v16l-7 2-6-2-7 2V5ZM9 3v16m6 2V5',
Timeline:'M5 3v18M10 5h11M10 12h7M10 19h11M3 12h4',
List:'M8 5h13M8 12h13M8 19h13M3 5h1M3 12h1M3 19h1',
doc:'M5 2h9l5 5v15H5ZM13 2v6h6M9 12h6m-6 4h6',
go:'M6 18 18 6M6 6h12v12',next:'M5 12h14m-6-6 6 6-6 6',back:'M19 12H5m6-6-6 6 6 6',
link:'M10 13a5 5 0 0 0 7 0l4-4a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7 0l-4 4a5 5 0 0 0 7 7l2-2',
play:'M5 3v18l15-9Z'};
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="'+svg[k]+'"/></svg>';
Object.assign(svg,{
 connected:'M8 5h12v12M4 9h12v11H4zM4 18l4-4 4 4 4-4M12 12a1 1 0 1 0 .01 0',
 classic:'M12 20a8 8 0 1 1 .01 0M12 15a3 3 0 1 1 .01 0M12 4v5m0 6v5M4 12h5m6 0h5',
 photographic:'M3 4h18v16H3zM3 16l5-5 5 5 4-4 4 4M15 9a1.3 1.3 0 1 1 .01 0',
 constellation:'M6 8l4 8m3 0 5-5M7 6l10 3M4 8a2 2 0 1 0 .01 0M11 20a2 2 0 1 0 .01 0M19 12a2 2 0 1 0 .01 0',
 pin:'M12 22Q3 13 4 9a8 8 0 0 1 16 0q0 5-8 13ZM12 12a3 3 0 1 0-.01 0',
 arrow:'M9 5l7 7-7 7',left:'M15 5l-7 7 7 7',close:'M5 5l14 14M5 19 19 5',down:'M5 9l7 7 7-7',plus:'M5 12h14M12 5v14',minus:'M5 12h14',reset:'M4 12a8 8 0 1 0 2-6L3 9m0-6v6h6',
 search:'M10 17a7 7 0 1 0-.01 0M15 15l6 6',expand:'M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6'
});
const $=s=>root.querySelector(s), $$=s=>[...root.querySelectorAll(s)];
const button=(a,label,cls='',attr='')=>`<button type="button" data-do="${esc(a)}" class="${cls}" ${attr}>${label}</button>`;
const aria=s=>'aria-label="'+esc(s)+'"';
const assets={};
const media=f=>assets[f]||base+f;
const bg=(f,p='50% 50%',size='cover')=>`background-image:url(${media(f)});background-size:${size};background-position:${p}`;
const niceDate=d=>d&&d.length===10?new Date(d+'T12:00:00').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}):d||'';
const urlLink=(l,u)=>/^https:\/\//.test(u)?`<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(l)} ${icon('go')}</a>`:'';
let db;
try {db=await fetch(root.dataset.json,{signal}).then(r=>{if(!r.ok)throw Error(r.status);return r.json()})}catch{if(!signal.aborted)root.innerHTML='<p style="padding:2rem">Jimmy’s Record could not load. Please refresh the page.</p>';return}
if(signal.aborted)return;
const {records:R,topics:T,places:P,photos:F}=db, keylist=Object.keys(T).filter(t=>R.some(r=>r.tags.includes(t)));
const by=id=>R.find(r=>r.id===id), group=t=>R.filter(r=>r.tags.includes(t)).sort((a,b)=>Number(b.tags[0]===t)-Number(a.tags[0]===t));
const locs=Object.keys(P).filter(k=>R.some(r=>r.place===k)),photos=Object.keys(F);
const tabs={Network:'Explore',Map:'Around Covington',Timeline:'Through the years',List:'All stories'};
if(!locs.length)delete tabs.Map;
const styles=['classic','photographic','constellation','connected'],star='<span class="star" aria-hidden="true">✦</span>';
const hero='hero-trailhead-1800',tiles={school:'graduation',sea:'navy-dress',civic:'family-stadium',money:'podium',local:hero,roads:'road',water:'river',safe:'storm-response'};
const heads={school:'Teaching, coaching and travel',sea:'Serving in the U.S. Navy',civic:'Life in the community',money:'Inside City Hall',safe:'Safety around town',roads:'Getting around Covington',water:'Water in the neighborhoods',local:'Neighborhood stories'};
const chapters=[
 ['Growing up in Covington','graduate','family-austin'],['Serving in the Navy','navy interdiction reserves','navy-dress'],['Returning to teach','classroom teacher','graduation'],['Learning abroad','travel ef2009 ef2011','family-austin'],['On the sidelines','soccer cysa','family-stadium'],['Community service','pantry sparks','kickoff'],['On the City Council','','podium']];
const groupIds=chapters.flatMap(c=>c[1].split(' '));
const chaptersData=chapters.map(([name,ids,photo])=>({name,photo,rows:ids?ids.split(' ').map(by).filter(Boolean):R.filter(r=>!groupIds.includes(r.id)).sort((a,b)=>a.date.localeCompare(b.date))})).filter(c=>c.rows.length);
let style,view,t,item,cards,mode,q,filter,chapter,light=0,slide=0,returnee,zoom=1,ox=0,oy=0,drag=null,focusPlace='';
const phone=()=>matchMedia('(max-width:960px)').matches;
function init(){
 const p=new URLSearchParams(location.hash.slice(1)||root.dataset.start||"");
 style=styles.includes(db.design)?db.design:styles.includes(p.get('design'))?p.get('design'):'photographic';
 view=Object.keys(tabs).find(k=>k===p.get('view'))||'Network';
 item=by(p.get('record'))||null;t=keylist.includes(p.get('topic'))&&view==='Network'?p.get('topic'):'';
 if(item&&t&&!item.tags.includes(t))t='';
 cards=p.get('layout')==='cards';mode=p.get('time')==='chapters'?'chapters':'dates';q='';filter='';
 chapter=Math.max(0,chaptersData.findIndex(c=>c.rows.includes(item)));
 focusPlace=item?.place||'';render();revealSelected()
}
function save(){
 let p=new URLSearchParams({view});if(!db.design)p.set('design',style);if(item)p.set('record',item.id);if(t)p.set('topic',t);
 if(cards)p.set('layout','cards');if(view==='Timeline'||mode==='chapters')p.set('time',mode);
 try{history.replaceState(history.state,'','#'+p)}catch{}
}
function pic(n,cls=''){
 return F[n]?`<img loading="eager" class="${cls}" src="${media(n+'.webp')}" alt="${esc(F[n][0])}" style="object-position:${F[n][2]}">`:''
}
function photoButton(n,cls=''){
 return button('photo:'+n,pic(n)+'<span class="enlarge">'+icon('expand')+'</span>',cls,aria('Enlarge photo · '+F[n][0]))
}
function designSelect(){return db.public?'':`<div class="compare"><span class="eyebrow">Design preview</span><div class="seg" role="group" aria-label="Compare wheel designs">${styles.map(k=>button('style:'+k,icon(k)+(k==='connected'?'Connected Photos':k),'choice','aria-pressed="'+(k===style)+'"')).join('')}</div></div>`}
function render(){
 root.className='ji '+(style==='connected'?'photo-links':style);
 root.innerHTML=`<header><div class="wrap"><div class="brand"><img src="${media('logo-header.jpg')}" alt="Jimmy Inman for Mayor"><div class="divider"></div><div><div class="place">Covington, Louisiana</div><h1>${esc(db.title)}</h1></div></div>${designSelect()}</div></header>
 <div class="wrap"><div class="toolbar"><nav aria-label="View the record">${Object.entries(tabs).map(([k,v])=>button('view:'+k,icon(k)+v,'tab','aria-pressed="'+(view===k)+'"')).join('')}</nav>
 <div class="galleryjump">${button('gallery',icon('photographic')+' Photo gallery','soft')}</div></div>
 <div class="layout"><section id="board" aria-label="${tabs[view]}"></section><aside tabindex="-1" id="reader" aria-label="Story panel"></aside></div>
 <section id="gallery" aria-label="Life in Covington"><div class="flex"><h2>Life in Covington</h2>${button('expandGallery','View all photos '+icon('down'),'soft','aria-expanded="false" aria-controls="ji-album"')}</div>
 <div class="strip" id="ji-album">${photos.map((k,i)=>button('photo:'+k,pic(k)+'<span>'+esc(F[k][1])+'</span>','snap',i>3?'hidden':'')).join('')}</div><p class="albumcredit">Photos courtesy of the Jimmy Inman campaign</p></section>
 <footer><span>Jimmy Inman &nbsp; · &nbsp; Covington, Louisiana</span><span>${db.public?'': 'Private preview &nbsp; / &nbsp; Version 3.3'}</span></footer></div>
 <dialog aria-label="Campaign photo album"></dialog>`;
 board();reader();save()
}
function revealSelected(){
 const sc=$('.scroller'),sel=$('.scroller .current');
 if(sc&&sel)sc.scrollTop+=sel.getBoundingClientRect().top-sc.getBoundingClientRect().top-68
}
function board(){
 const b=$('#board');b.className=view;
 b.innerHTML=view==='Network'?network():view==='Map'?mapPanel():view==='Timeline'?timeline():listView();
 if(view==='Map')mapPosition();
 if(view==='List')listResults()
}
function art(k){
 if(k==='road'||k==='river'||k==='shield'){
  const a=k==='road'?'50% 61%':k==='river'?'93% 88%':'39% 43%';
  return '<span class="image carto" style="'+bg('covington.svg',a,'380%')+'">'+icon(k==='road'?'roads':k==='river'?'water':'safe')+'</span>'
 }
 const spec=k===hero?bg(hero+'.webp','32% 10%','415%'):bg(k+'.webp',F[k][2]);
 return '<span class="image" style="'+spec+'"></span>'
}
function face(mini=false){
 return button('home','<span class="face" style="'+bg(hero+'.webp','51% 28%','355%')+'"></span><b>Jimmy Inman</b><small>District D Councilman</small>',mini?'mini':'hub',aria('Jimmy Inman. Return to all topics'))
}
function coords(i,n){
 if(style==='constellation'){
  const a=Math.ceil(n/2),left=i<a,count=left?a:n-a,j=left?i:i-a;
  return [(left?1:-1)*(Math.abs(j-(count-1)/2)*5)+(left?14:86),count===1?50:14+j*72/(count-1)]
 }
 const angle=(i/n)*Math.PI*2;
 return [50+36.4*Math.sin(angle),50-38*Math.cos(angle)]
}
function related(a,b){return t?a.tags.some(k=>k!==t&&b.tags.includes(k)):group(a).some(r=>r.tags.includes(b))}
// Curve shared links between points of the photographic wheel.
// Route longer connections around the portrait with more room for closer pairs.
function wheelPath(i,j,n,x,y,u,v){
 const gap=Math.min(j-i,n-j+i),turn=(j-i>n/2?-1:1);
 const half=Math.PI*gap/n,mid=i*2*Math.PI/n+turn*half;
 const radius=half<.49?1.15:half<.9?.80:half<1.3?.70:.65;
 const bend=2*radius-Math.cos(half);
 const cx=50+36.4*bend*Math.sin(mid),cy=50-38*bend*Math.cos(mid);
 return `M${x} ${y} Q${cx} ${cy} ${u} ${v}`
}
function network(){
 const all=t?group(t):keylist;
 // The two trips live under Student trips on the wheel. All ten entries stay in the list.
 const nested=t==='school'&&!cards&&by('travel')&&all.length>8;
 const rows=nested?all.filter(r=>!['ef2009','ef2011'].includes(r.id)):all,grid=cards||rows.length>8,space=style==='constellation',hybrid=style==='connected';
 let lines='',nodes='',curves='';
 rows.forEach((r,i)=>{
  const [x,y]=coords(i,rows.length),id=t?r.id:r,main=t?r.tags[0]:r;
  const on=item&&(t?r===item||(nested&&r.id==="travel"&&["ef2009","ef2011"].includes(item.id)):item.tags.includes(r)),kind=on?(t?' chosen':' connected'):'';
  const title=t?r.title:T[r],label=t&& !grid?r.short:title;
  const sub=t?niceDate(r.date)||r.status:group(r).length+(group(r).length===1?' story':' stories');
  const visual=(hybrid||style==='photographic')&&(!t||r.photo)?art(t?r.photo:tiles[r]):icon(main);
  const marker=on?'<span class="marker" aria-hidden="true">'+(t?'✓':'◆')+'</span>':'';
  nodes+=button((t?'item:':'topic:')+id,'<span class="disk">'+visual+marker+'</span><span class="caption">'+esc(label)+(grid?'<small>'+esc(sub)+'</small>':'')+'</span>',(grid?'tile':'node')+kind,(grid?'':`style="left:${x}%;top:${y}%"`)+` data-key="${id}" `+aria(title+', '+sub+(on?(t?', selected':', connected'):'')));
  lines+=`<line data-spoke="${id}" class="spoke${on?' lit':''}" x1="50%" y1="50%" x2="${x}%" y2="${y}%"/>`;
  if(space||hybrid)rows.slice(i+1).forEach((other,j)=>{
   if(!related(r,other))return;
   const [u,v]=coords(i+j+1,rows.length),id2=t?other.id:other;
   const same=(x<50)===(u<50),outer=x<50?3:97;
   const bow=y+v<100?-1:1,dy=bow*(Math.abs(y-v)>30?16:9);
   const path=hybrid?wheelPath(i,i+j+1,rows.length,x,y,u,v):same?`M${x} ${y} C${outer} ${y} ${outer} ${v} ${u} ${v}`:`M${x} ${y} C${x} ${y+dy} ${u} ${v+dy} ${u} ${v}`;
   curves+=`<path class="extra${item&&(t?(r===item||other===item):(item.tags.includes(r)&&item.tags.includes(other)))?' lit':''}" data-pair="${id} ${id2}" d="${path}"/>`;
  })
 });
 const heading=t?button('home',icon('left')+'All topics','up'):'<span class="eyebrow">Explore by topic</span>';
 const toggle=rows.length>8?'':button('cards',icon(grid?'Network':'List')+(grid?'Wheel':'Cards'),'switch');
 const ring=space||hybrid?'':'<ellipse cx="50%" cy="50%" rx="36.4%" ry="38%"/><ellipse class="inner" cx="50%" cy="50%" rx="25%" ry="26%"/>';
 const dots=space?Array.from({length:84},(_,i)=>`<circle cx="${(i*7.761+13)%99}%" cy="${(i*i*17.12+8)%99}%" r="${i%6===0?1.6:.8}" opacity="${.2+(i%5)*.12}"/>`).join(''):'';
 const main=grid?face(true)+'<div class="cards">'+nodes+'</div>':`<div class="orbit${item?' has-selection':''}"><svg class="lines" aria-hidden="true">${dots+ring}<svg class="curves" viewBox="0 0 100 100" preserveAspectRatio="none">${curves}</svg>${lines}</svg>${face()+nodes}</div>`;
 let hint=t?'Choose a story. Select Jimmy to see all topics.':space&&!grid?'Choose a topic. Curved lines connect topics that share a story.':'Choose a topic to explore Jimmy’s story.';
 if(hybrid&&!grid)hint=curves?(t?'Choose a story. Curves link stories that share another topic.':'Choose a topic. Curved lines connect topics that share a story.'):(t?'Choose a story. Select Jimmy to see all topics.':'Choose a topic to explore Jimmy’s story.');
 if(nested&&!item)hint='Select Student trips for Europe and the South Pacific.';
 if(item)hint=t?'<strong>✓ '+esc(item.short)+'</strong> '+button('home','Show connections '+icon('Network'),'hintbtn'):'<span class="diamond">◆</span> Topics linked to <b>'+esc(item.short)+'</b> '+button('clear','Clear','hintbtn');
 return `<div class="stage ${grid?'grid':''}"><div class="rail">${heading}<b>${t?esc(T[t])+' · '+all.length:rows.length+' topics'}</b>${toggle}</div>${main}<div class="hint">${hint}</div></div>`
}
function entry(r){return button('item:'+r.id,icon(r.tags[0])+'<span>'+esc(r.title)+'<small>'+esc([niceDate(r.date),r.status].filter(Boolean).join(' · '))+'</small></span>'+icon('arrow'),'entry'+(r===item?' current':''))}
function tag(k){return button('topic:'+k,icon(k)+esc(T[k]),'chip')}
function tags(r){return '<div class="tags">'+r.tags.map(tag).join('')+'</div>'}
function features(){
 const picks=['graduate','navy','village','roundabout'].map(by).filter(Boolean);
 return picks.length?picks:R.slice(0,4)
}
function homePanel(){
 const a=features(),r=a[slide%a.length];
 const ph=r.photo||hero;
 return `<div class="feature">${photoButton(ph,'cover')}<div class="body"><div class="flex"><span class="credit cap">${esc(F[ph][1])} · Campaign photo</span><span class="counter">${slide%a.length+1} / ${a.length}</span></div>
 <h2>${esc(r.title)}</h2><p>${esc(r.role)}</p>
 ${r.quote?.verified?quoted(r):r.result?'<p>'+esc(r.result)+'</p>':''}
 <div class="flex featurefoot">${button('item:'+r.id,'Read the story '+icon('next'),'primary')}<div class="controls">${button('slide:-1',icon('left'),'circle',aria('Previous story'))}${button('slide:1',icon('arrow'),'circle',aria('Next story'))}</div></div></div></div>`
}
function quoted(r){return `<blockquote>“${esc(r.quote.text)}”<cite>${urlLink(r.quote.credit,r.quote.url)}</cite></blockquote>`}
function choices(){
 if(view==='Network'&&!t)return homePanel();
 if(view==='Network'){
  const rows=group(t),image=tiles[t],others=keylist.filter(k=>k!==t&&rows.some(r=>r.tags.includes(k)));
  return (F[image]?photoButton(image,'cover shallow'):'')+`<div class="body"><div class="eyebrow">Choose a story</div><h2>${esc(heads[t]||T[t])}</h2>${db.intros?.[t]?'<p class="intro">'+esc(db.intros[t])+'</p>':''}${cards?'<p>Select a card to read more.</p><div class="eyebrow">Connected topics</div><div class="tags">'+others.map(tag).join('')+'</div>':rows.map(entry).join('')}</div>`
 }
 if(view==='Timeline'&&mode==='dates'){
  const first=dated()[0];
  return (first.photo?photoButton(first.photo,'cover')+'<div class="credit">'+esc(F[first.photo][1])+' · Campaign photo</div>':'')+`<div class="body"><div class="eyebrow">Through the years</div><h2>${esc(first.title)}</h2><p>${esc(first.role)}</p>${first.quote?.verified?quoted(first):''}${button('item:'+first.id,'Read the story '+icon('next'),'primary')}</div>`
 }
 if(view==='Map')return '<div class="body"><div class="eyebrow">Covington, Louisiana</div><h2>Explore by place</h2><p>Select a pin or a place below. Street markers show approximate locations.</p>'+placeList()+'</div>';
 if(view==='Timeline'&&mode==='chapters'){
  const c=chaptersData[chapter];return photoButton(c.photo,'cover shallow')+'<div class="body"><div class="eyebrow">Chapter '+(chapter+1)+'</div><h2>'+esc(c.name)+'</h2>'+c.rows.map(entry).join('')+'</div>'
 }
 return '<div class="body"><div class="eyebrow">Explore the record</div><h2>Choose a story</h2><p>Open any entry to read more, view supporting records or find a related story.</p></div>'+photoButton('kickoff','cover')
}
function reader(){
 const el=$('#reader');if(!item){el.innerHTML=choices();return}
 const r=item,v=r.video,place=P[r.place],clip=v&&Number.isInteger(v.start)&&v.start>=0&&Number.isInteger(v.end)&&v.end>v.start;
 const video=v?`<div id="video">${button('play',icon('play')+(clip?'Watch excerpt':'Watch the council meeting'),'primary')}<small>City of Covington · ${clip?'Excerpt':'Full meeting'} · Opens a YouTube player here</small></div>${urlLink('Open the full meeting on YouTube','https://www.youtube.com/watch?v='+v.id)}`:'';
 const more=(['Map','List'].includes(view)?filtered():R).filter(o=>o!==r&&(view==='Map'&&place?o.place===r.place:o.tags.some(k=>r.tags.includes(k)))).sort((a,b)=>b.tags.filter(k=>r.tags.includes(k)).length-a.tags.filter(k=>r.tags.includes(k)).length);
 const sequence={elected:['roundabout','study'],travel:['ef2009','ef2011'],ef2009:['travel','ef2011'],ef2011:['travel','ef2009'],navy:['interdiction','reserves'],interdiction:['navy','reserves'],reserves:['navy','interdiction']};
 const recs=view==='Map'&&place?more:sequence[r.id]?sequence[r.id].map(by).filter(x=>more.includes(x)):more.slice(0,2);
 const bar='<div class="readertop">'+button('return',icon('left')+' Back to '+(t?esc(T[t]):tabs[view].toLowerCase()),'up')+button('share',icon('link')+' Share','up')+'</div>';
 const maplink=r.place==='chambers'&&view==='Map'?'<p><strong>Covington Council Chambers</strong><br>222 East Kirkland Street</p>':place&&view!=='Map'?button('locate',icon('pin')+'View on map · '+esc(place[0]),'where'):'';
 const links=(r.sources||[]).map(([a,b])=>urlLink(a,b)).join('');
 el.innerHTML=bar+(r.photo?photoButton(r.photo,'cover')+'<div class="credit">'+esc(F[r.photo][1])+' · Campaign photo'+'</div>':'')+`<div class="body"><div id="message" role="status"></div><div class="eyebrow">${esc([niceDate(r.date),r.status].filter(Boolean).join(' · '))}</div><h2>${esc(r.title)}</h2>
 <p>${esc(r.role)}</p>${r.result?'<p>'+esc(r.result)+'</p>':''}${(r.more||[]).map(x=>'<p>'+esc(x)+'</p>').join('')}${r.quote?.verified?quoted(r):''}
 ${view==='Network'&&(t||cards)&&r.tags.length>1?button('home',icon('Network')+'Show connections','where reveal'):''}${maplink}${r.id==='sparks'&&r.sources?.length?'<div class="source">'+urlLink('Watch the NOLA Now segment',r.sources[0][1])+'</div>':''}
 ${video}

 ${recs.length?'<div class="eyebrow">'+(view==='Map'&&place?'At this location':'Related stories')+'</div>'+recs.map(entry).join(''):''}
 <div class="flex featurefoot">${button('prev',icon('left')+'Previous','soft')}${button('next','Next story'+icon('arrow'),'soft')}</div> ${links?`<details><summary>Supporting records ${icon('down')}</summary><small>${esc(r.sourceType)}</small>${links}</details>`:''}</div>`
}
function options(){return '<select id="filter" aria-label="Filter by topic"><option value="">All topics</option>'+keylist.map(k=>'<option value="'+k+'" '+(filter===k?'selected':'')+'>'+esc(T[k])+'</option>').join('')+'</select>'}
const filtered=()=>R.filter(r=>(!filter||r.tags.includes(filter))&&[r.title,r.role,r.result,r.status,r.date,r.short,P[r.place]?.[0],...r.tags.map(k=>T[k])].join(' ').toLowerCase().includes(q.trim().toLowerCase()));
function listView(){return '<div class="filters"><label>'+icon('search')+'<input id="search" type="search" placeholder="Search all stories" value="'+esc(q)+'" aria-label="Search stories"></label>'+options()+'</div><div class="scroller"></div>'}
function listResults(){const a=filtered();$('.scroller').innerHTML='<div class="flex"><div class="eyebrow" role="status">'+a.length+' stories</div>'+button('clearfilters','Clear filters','up')+'</div>'+a.map(entry).join('')+(a.length?'':'<p>No matches. Try a street, topic or year.</p>')}
// No invented dates. Place known life events in their relative order after graduation.
// Once a real date is supplied in projects.json it automatically takes precedence.
const early=['navy','interdiction','reserves','classroom','travel'];
function dateBlocks(){
 const datedRows=R.filter(r=>r.date).sort((a,b)=>a.date.localeCompare(b.date));
 const earlyRows=early.map(by).filter(r=>r&&!r.date);
 const later=R.filter(r=>!r.date&&!early.includes(r.id));
 const blocks=[];
 const put=(title,rows)=>{if(rows.length)blocks.push({title,rows})};
 const years=a=>[...new Set(a.map(r=>r.date.slice(0,4)))].forEach(y=>put(y,a.filter(r=>r.date.slice(0,4)===y)));
 const split=early.findIndex(id=>!by(id)?.date&&by(id));
 if(earlyRows.length){
  const previous=['graduate',...early.slice(0,split)].map(by).filter(r=>r?.date).at(-1);
  const before=previous?datedRows.indexOf(previous)+1:datedRows.filter(r=>r.date.slice(0,4)<='1987').length;
  years(datedRows.slice(0,before));
  put(split===0?'After high school':split===1?'After the Navy':'Student travel',earlyRows);
  years(datedRows.slice(before));
 }else years(datedRows);
 put(later.every(r=>['soccer','cysa','pantry'].includes(r.id))?'Coaching and volunteering':'More from Covington',later);
 return blocks
}
const dated=()=>dateBlocks().flatMap(g=>g.rows);
function timeline(){
 
 const body=mode==='chapters'?chaptersData.map((c,i)=>button('chapter:'+i,pic(c.photo)+'<span><small>Chapter '+(i+1)+'</small>'+esc(c.name)+'</span>'+icon('arrow'),'chapter'+(chapter===i?' current':''))).join(''):dateBlocks().map(g=>'<h3>'+esc(g.title)+'</h3>'+g.rows.map(entry).join('')).join('');
 return '<div class="rail"><span class="eyebrow">Through the years</span><div class="seg">'+['dates','chapters'].map(m=>button('time:'+m,m,'choice','aria-pressed="'+(mode===m)+'"')).join('')+'</div></div><div class="scroller">'+body+'</div>'
}
const visibleLocs=()=>locs.filter(k=>filtered().some(o=>o.place===k));
function placeList(){return visibleLocs().map(k=>button('place:'+k,'<b>'+(locs.indexOf(k)+1)+'</b><span>'+esc(P[k][0])+'</span>'+icon('arrow'),'entry placebtn')).join('')||'<p>No locations in this topic.</p>'}
const pos=k=>[(P[k][2]+90.141)/.056,(30.502-P[k][1])/.0386];
function mapPanel(){
 const places=visibleLocs();
 return `<div class="rail">${options()}<div class="controls">${button('zoom:out',icon('minus'),'circle',aria('Zoom out'))}${button('zoom:in',icon('plus'),'circle',aria('Zoom in'))}${button('resetmap',icon('reset'),'circle',aria('Reset map'))}</div></div>
 <div class="viewport" tabindex="0" aria-label="Covington map. Zoom using plus or minus, then drag or use arrow keys."><div class="ground" style="${bg('covington.svg','center','100% 100%')}"></div>
 ${places.map(k=>button('place:'+k,String(locs.indexOf(k)+1),'pin'+(focusPlace===k?' selected':''),'data-point="'+k+'" '+aria(P[k][0]))).join('')}<div class="tip"></div></div>
 <div class="mapnote"><strong>${places.length} locations · <span id="z"></span></strong><span>Zoom in to drag · Approximate locations</span></div>
 <div class="legend">${placeList()}</div><div class="credit">U.S. Census Bureau · TIGER/Line 2024 · North up</div>`
}
function mapPosition(){
 const el=$('.viewport');if(!el)return;
 const w=el.clientWidth,h=el.clientHeight;
 ox=Math.min(0,Math.max(ox,1-zoom));oy=Math.min(0,Math.max(oy,1-zoom));
 $('.ground').style.transform=`translate(${ox*w}px,${oy*h}px) scale(${zoom})`;
 el.classList.toggle('pan',zoom>1);$('#z').textContent=Number(zoom.toFixed(1))+'×';
 const done=[];
 $$('.pin').forEach(p=>{
  const k=p.dataset.point,[a,b]=pos(k);let x=(a*zoom+ox)*w,y=(b*zoom+oy)*h;
  const gap=p.offsetWidth+3;
  for(let n=0;n<18&&done.some(([u,v])=>Math.hypot(u-x,v-y)<gap);n++){x+=k==='new'?-2:2;y+=k==='new'?-4:4}
  done.push([x,y]);p.style.left=x+'px';p.style.top=y+'px';p.tabIndex=x<0||y<0||x>w||y>h?-1:0;
 });
 $('.tip').hidden=true
}
function centerMap(k){const [x,y]=pos(k);ox=.5-x*zoom;oy=.5-y*zoom;mapPosition()}
function zoomBy(f){
 const z=Math.min(5,Math.max(1,zoom*f));ox=.5-(.5-ox)*z/zoom;oy=.5-(.5-oy)*z/zoom;zoom=z;mapPosition()
}
function tip(p){
 const el=$('.tip');if(!el)return;
 if(!p){el.hidden=true;return}
 el.textContent=P[p.dataset.point][0];el.hidden=false;
 const w=$('.viewport').clientWidth,h=el.offsetWidth/2;
 el.style.left=Math.min(w-h-3,Math.max(h+3,p.offsetLeft))+'px';el.style.top=(p.offsetTop<65?p.offsetTop+26:p.offsetTop-el.offsetHeight-26)+'px'
}
root.addEventListener('pointerdown',e=>{
 const el=e.target.closest('.viewport');if(!el||e.target.closest('button')||zoom<=1)return;
 el.setPointerCapture(e.pointerId);drag=[e.pointerId,e.clientX,e.clientY,ox,oy];el.classList.add('moving')
});
root.addEventListener('pointermove',e=>{
 if(!drag||e.pointerId!==drag[0])return;const el=$('.viewport');if(!el)return;
 ox=drag[3]+(e.clientX-drag[1])/el.clientWidth;oy=drag[4]+(e.clientY-drag[2])/el.clientHeight;mapPosition()
});
for(const ev of ['pointerup','pointercancel','lostpointercapture'])root.addEventListener(ev,()=>{drag=null;$('.viewport')?.classList.remove('moving')});
window.addEventListener('resize',mapPosition,{signal});
function glow(target){
 if(style==='connected'&&item)return;
 const node=target?.closest?.('.node'),id=node?.dataset.key||'';
 if(style==='connected'&&$('.orbit')){
  $('.orbit').classList.toggle('tracing',!!id);
  $$('.node').forEach(n=>n.classList.toggle('origin',n===node))
 }
 $$('.lines line,.lines .extra').forEach(l=>l.classList.toggle('traced',!!id&&[l.dataset.spoke,...(l.dataset.pair||'').split(' ')].includes(id)));
 if(style==='constellation'||style==='connected'){
 const set=new Set($$('.extra.traced').flatMap(l=>l.dataset.pair.split(' ')));
 $$('.node').forEach(n=>n.classList.toggle('linked',set.has(n.dataset.key)&&n!==node))
 }
}
for(const ev of ['pointerover','focusin'])root.addEventListener(ev,e=>{tip(e.target.closest('.pin'));glow(e.target)});
for(const ev of ['pointerout','focusout'])root.addEventListener(ev,e=>{if(!e.relatedTarget?.closest?.('.pin'))tip(null);glow(e.relatedTarget)});
function photoShow(i){
 light=(i+photos.length)%photos.length;const n=photos[light],dlg=$('dialog');
 if(!dlg.open){
  dlg.innerHTML='<div class="lightbar"><span class="eyebrow">Campaign photos</span>'+button('close',icon('close'),'circle',aria('Close photo'))+'</div><div class="large"></div><div class="lightbar">'+button('light:-1',icon('left'),'circle',aria('Previous photo'))+'<span id="caption" aria-live="polite"></span>'+button('light:1',icon('arrow'),'circle',aria('Next photo'))+'</div>';
  dlg.showModal()
 }
 $('.large').innerHTML=pic(n);$('#caption').textContent=F[n][1]+' · Campaign photo · '+(light+1)+' / '+photos.length
}
root.addEventListener('keydown',e=>{
 if($('dialog')?.open){if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();photoShow(light+(e.key==='ArrowRight'?1:-1))}return}
 if(e.target.matches('.viewport')){
 const k=e.key;
 if(['+','=','-'].includes(k)){e.preventDefault();zoomBy(k==='-'?.667:1.5)}
 if(k.startsWith('Arrow')){e.preventDefault();ox+=k==='ArrowLeft'?.1:k==='ArrowRight'?-.1:0;oy+=k==='ArrowUp'?.1:k==='ArrowDown'?-.1:0;mapPosition()}
 }
});
function aim(el,move=false){if(!el)return;el.focus({preventScroll:true});if(move)el.scrollIntoView({block:'start',behavior:'instant'})}
function seePanel(){aim($('#reader'),phone()||$('#reader').getBoundingClientRect().top<0)}
function story(r,read=true){
 if(!r)return;const pos=$('.scroller')?.scrollTop||0;
 item=r;focusPlace=r.place;
 if(t&&!r.tags.includes(t))t='';
 if(view==='Timeline')chapter=Math.max(0,chaptersData.findIndex(c=>c.rows.includes(item)));
 board();reader();save();
 if($('.scroller'))$('.scroller').scrollTop=pos;
 if(view==='Timeline'&&item)revealSelected();
 if(view==='Map'&&r.place&&zoom>1)centerMap(r.place);
 if(read)seePanel()
}
function pool(){
 if(view==='Map')return filtered().filter(r=>r.place);
 if(view==='Timeline')return mode==='dates'?dated():chaptersData.flatMap(c=>c.rows);
 if(view==='List')return filtered();
 return t?group(t):R
}
root.addEventListener('input',e=>{if(e.target.id==='search'){q=e.target.value;listResults();$('.scroller').scrollTop=0;if(item&&!filtered().includes(item)){item=null;reader();save()}}});
root.addEventListener('change',e=>{if(e.target.id==='filter'){filter=e.target.value;item=null;focusPlace='';ox=oy=0;zoom=1;board();reader();save();aim($('#filter'))}});
root.addEventListener('click',async e=>{
 const b=e.target.closest('[data-do]');if(!b)return;
 const [act,k]=b.dataset.do.split(':');
 if(act==='photo'){returnee=b;photoShow(photos.indexOf(k));return}
 if(act==='close'){$('dialog').close();aim(returnee);return}
 if(act==='light'){photoShow(light+Number(k));return}
 if(act==='gallery'){$('#gallery').scrollIntoView({block:'start'});aim($('.snap'));return}
 if(act==='expandGallery'){
  const show=b.getAttribute('aria-expanded')!=='true';
  b.setAttribute('aria-expanded',show);b.innerHTML=show?'Show fewer photos '+icon('left'):'View all photos '+icon('down');
  $$('.snap').forEach((n,i)=>n.hidden=!show&&i>3);return
 }
 if(act==='gal'){const a=$('.strip');a.scrollBy({left:Number(k)*(.82*a.clientWidth),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});return}
 if(act==='slide'){const n=features().length;slide=(slide+Number(k)+n)%n;reader();aim($('[data-do="slide:'+k+'"]'));return}
 if(act==='share'){
  save();const el=$('#message');
  try{await navigator.clipboard.writeText(location.href);el.textContent='Story link copied.'}catch{el.textContent=location.href}return
 }
 if(act==='play'){
  const v=item.video;if(!/^[a-zA-Z0-9_-]{11}$/.test(v?.id))return;
  const range=Number.isInteger(v.start)&&v.start>=0&&Number.isInteger(v.end)&&v.end>v.start?'&start='+v.start+'&end='+v.end:'';
  $('#video').innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+v.id+'?cc_load_policy=1&playsinline=1'+range+'" referrerpolicy="strict-origin-when-cross-origin" title="Covington council recording" allowfullscreen></iframe><small>If the player doesn’t load, use the YouTube link below.</small>';return
 }
 if(act==='item'){story(by(k));return}
 if(act==='prev'||act==='next'){const a=pool(),i=a.indexOf(item);if(a.length)story(a[(i+(act==='prev'?-1:1)+a.length)%a.length]);return}
 if(act==='place'){story(filtered().find(r=>r.place===k));return}
 if(act==='zoom'){zoomBy(k==='in'?1.5:1/1.5);return}
 if(act==='resetmap'){ox=oy=0;zoom=1;mapPosition();return}
 if(act==='clearfilters'){filter=q='';board();aim($('#search'));return}
 if(act==='style'){style=k;view='Network';cards=false;render();aim($('[data-do="style:'+k+'"]'));return}
 if(act==='view'||act==='locate'){
 view=k||'Map';t='';filter=q='';focusPlace=item?.place||'';zoom=1;ox=oy=0;
 if(view==='Timeline')chapter=Math.max(0,chaptersData.findIndex(c=>c.rows.includes(item)));
 render();
 if(act==='locate'&&focusPlace){zoom=1.8;centerMap(focusPlace)}
 const sc=$('.scroller'),sel=$('.scroller .current');
 if(sc&&sel)sc.scrollTop=sel.getBoundingClientRect().top-sc.getBoundingClientRect().top-80;
 aim($('.tab[aria-pressed="true"]'));
 if(act==='locate'||$('#board').getBoundingClientRect().top<0)$('#board').scrollIntoView({block:'start'});return
 }
 if(act==='chapter'){chapter=+k;item=null;const y=$('.scroller').scrollTop;board();$('.scroller').scrollTop=y;reader();save();seePanel();return}
 if(act==='time'){mode=k;board();reader();save();revealSelected();aim($('[data-do="time:'+k+'"]'));return}
 if(act==='cards'){cards=!cards;board();reader();save();aim($('.switch'));return}
 if(act==='topic'){t=k;item=null;view='Network';filter=q='';render()}
 if(act==='home'){t='';cards=false;board();reader();save()}
 if(act==='clear'||act==='return'){item=null;focusPlace='';const y=$('.scroller')?.scrollTop;board();reader();save();if(y&&$('.scroller'))$('.scroller').scrollTop=y}
 const to=style==='connected'&&$('.hub')?$('.hub'):$('.node.connected,.tile.connected')||$('.node,.tile,.pin,.chapter.current,.entry')||$('#board');
 aim(to);if(phone()||$('#board').getBoundingClientRect().top<0)$('#board').scrollIntoView({block:'start'})
});
window.addEventListener('hashchange',init,{signal});init()
}};
