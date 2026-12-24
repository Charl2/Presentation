(()=>{
const id=document.currentScript.dataset.case,root=document.querySelector('.demo'),q=(s,p=root)=>p.querySelector(s),all=(s,p=root)=>[...p.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const wrap=(body)=>'<div class="stage">'+body+'</div>';
function choose(rows,render,first=0,mode=''){
 root.innerHTML='<div class="pick '+mode+'">'+rows.map(([t],i)=>'<button type="button"><small>0'+(i+1)+'</small>'+t+'</button>').join('')+'</div><div class="art"></div><div class="caption" aria-live="polite"></div>';
 const btn=all('.pick button');
 const art=q('.art'),caption=q('.caption');
 const tour=Object.hasOwn(screens,id);
 let active=-1,requested=-1;
 if(tour){
   art.classList.add('tour-frames');
   caption.classList.add('tour-notes');
   art.innerHTML=rows.map((row,i)=>render(i,row)).join('');
   caption.innerHTML=rows.map(([,title,detail])=>'<div><b>'+title+'</b><span>'+detail+'</span></div>').join('');
 }
 async function set(i){
   requested=i;
   if(active===i)return;
   if(tour){
     const img=art.children[i].querySelector('img');
     if(active>=0 && img?.decode)await img.decode().catch(()=>{});
     if(requested!==i || active===i)return;
     btn.forEach((_,j)=>{
       art.children[j].inert=j!==i;
       caption.children[j].inert=j!==i;
     });
   }else{
     art.innerHTML=render(i,rows[i]);
     caption.innerHTML='<b>'+rows[i][1]+'</b><span>'+rows[i][2]+'</span>';
   }
   active=i;
   btn.forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
 }
 btn.forEach((b,i)=>{b.onclick=()=>set(i)});
 set(first);
}
const screens={
'psg':[
['Home','Give 180° a permanent home','Highlights competed with the stadium feed. I reserved the right column for 180° video so fans could see what the headset offered as soon as they arrived.','37.avif'],
['Access','Keep free content open','Sign-in for full replays also blocked highlights and stats. I redesigned the match list so only rights-restricted video required authentication.','38.avif'],
['Gallery','Two filters are enough','I cut the list of filters down to two choices, match highlights and immersive content. Fans could start browsing without learning our catalogue.','39.webp'],
['Live','Use the space around the match','The headset had space for more than a phone screen. I pushed to open lineups and statistics alongside the action and show momentum on the timeline.','40.webp']],
'freelance-platform':[
['Find work','Put availability next to opportunities','A freelancer can review missions, check upcoming events and signal availability from the same screen.','43.avif'],
['Edit profile','Make it clear what can change','I grouped editable details in a dedicated profile, separate from day-to-day opportunities.','44.webp'],
['Get help','Start with three categories','Three entry points narrow the search before someone reads a single FAQ.','45.webp'],
['Preferences','Separate settings from the public profile','Personal preferences have their own space, away from the information consultants share.','46.webp']],
'internal-tool':[
['Scan the list','Compare the same fields','Aligned roles, ratings and match percentages make differences easier to spot across rows.','17.webp'],
['Review cards','Bring experience into view','Larger cards give project highlights room beside the rating and portrait.','18.avif'],
['Inspect a profile','Check the evidence behind the score','The full profile brings previous projects and expertise together for the final review.','19.webp']],
'vodafone':[
['Find the pitch','Start from the seat','Fans select their section and scan the pitch to align the overlays.','68.avif'],
['AR available','Follow an event in place','Lineups and event graphics appear over the pitch as the game unfolds.','69.avif'],
['Player details','Pull up the numbers','Profiles bring live performance, season statistics and player details into one view.','70.avif'],
['Replay','Use the breaks in play','At half-time or after the game, fans can revisit events through replays, timelines and comparisons.','71.avif'],
['No pitch lock','Keep the match accessible','If detection fails, the app switches to a standard view. Fans can still check lineups, stats and match data.','']],
'v2x':[
['Bus leaving','A stopped vehicle starts moving','The alert needs to distinguish a bus pulling away from one parked at its stop.','55.png'],
['Overtaking','A car approaches from behind','The direction of the approaching vehicle is as important as the warning itself.','56.png'],
['School zone','The surroundings change','Here the information is about the area ahead, rather than a single moving vehicle.','64.png']]
};
if(screens[id]){
 choose(screens[id],(i,[t,h,p,file])=>{
 const photo=file?'<button class="zoomshot" aria-label="Enlarge '+t+'"><img src="../media/'+file+'" alt="'+h+'"><span>Expand ↗</span></button>':'<div class="fallback"><b>Standard view</b><span>Lineups</span><span>Match data</span><span>Statistics</span><small>Illustrative fallback</small></div>';
 if(id!=='v2x')return wrap(photo);
 const object=['<rect x="208" y="52" width="57" height="122" rx="12" fill="#115da4"/><path d="M219 69h35m-35 88h35" stroke="white" stroke-width="8"/>','<rect x="105" y="208" width="59" height="87" rx="16" fill="#145ad3"/><rect x="112" y="222" width="45" height="24" rx="7" fill="white"/>','<path stroke="white" stroke-width="12" stroke-dasharray="14 8" d="M88 80H274M88 100H274M88 120H274"/><path d="M304 43l-23 42h46z" fill="#fff" stroke="#cf6226" stroke-width="5"/>'][i];
 return wrap('<svg class="street" viewBox="0 0 360 320" aria-label="Illustrative road layout"><rect width="360" height="320" rx="22" fill="#c6e7dd"/><path d="M80 0h200v320H80z" fill="#7389a0"/><path stroke="white" stroke-width="4" stroke-dasharray="17 12" d="M180 0v320"/>'+object+'<circle cx="220" cy="228" r="32" fill="#fff7"/><circle cx="220" cy="228" r="19" fill="#006657" stroke="white" stroke-width="4"/><path d="M211 231l9-10 9 10" stroke="white" fill="none" stroke-width="4"/><path d="'+['M235 144Q195 121 201 37','M135 260Q100 163 174 85','M220 199V133'][i]+'" stroke="#ffb430" stroke-width="6" stroke-linecap="round" fill="none" stroke-dasharray="8 12"/></svg>'+photo);
 });
 root.onclick=e=>{const s=e.target.closest('.zoomshot');if(!s)return;const d=document.createElement('dialog');d.className='fullshot';d.innerHTML='<button autofocus aria-label="Close preview">×</button>'+q('img',s).outerHTML;document.body.append(d);d.onclick=()=>d.close();d.onclose=()=>d.remove();d.showModal()}
}
if(id==='nhl'){
 const lines='<rect x="22" y="18" width="656" height="294" rx="98" fill="#f3faff" stroke="#aac5df" stroke-width="5"/><path d="M220 20v290M480 20v290" stroke="#5599fa" stroke-width="5"/><path d="M350 20v290" stroke="#ea6575" stroke-width="4"/><circle cx="350" cy="165" r="49" fill="none" stroke="#5599fa" stroke-width="3"/>'+[154,546].map(x=>[100,230].map(y=>'<circle cx="'+x+'" cy="'+y+'" r="36" stroke="#ed8691" fill="none" stroke-width="2"/>').join('')).join('');
 const dot=(x,y,n,c,r=17)=>'<g transform="translate('+x+' '+y+')"><circle r="'+r+'" fill="'+c+'" stroke="white" stroke-width="3"/><text text-anchor="middle" y="5" fill="white" font-size="15" font-weight="bold">'+n+'</text></g>';
 root.innerHTML=wrap('<svg viewBox="0 0 700 330" aria-label="Illustrative hockey play"></svg>')+'<div class="transport"><button></button><input type="range" min="0" max="100" value="40" aria-label="Play position"><button>Player POV</button></div><div class="caption"><b></b><span></span></div>';
 let t=40,moving=false,pov=false,prev=0,frame=0;
 const [play,view]=all('button'),seek=q('input'),blue='#155ccc',red='#c73e53';
 function draw(){
 const x=182+2.35*t,y=192+33*Math.sin(t*.06);
 q('svg').innerHTML=pov?'<path fill="#f4fbff" d="M0 74H700V330H0Z"/><path d="M0 80H700M0 214H700" stroke="#91beed" stroke-width="7"/><path d="M300 92V45h100v47" fill="none" stroke="#de4450" stroke-width="7"/>'+dot(170+t,155,8,blue,31)+dot(482-t,140,4,red,26)+dot(565,190-t*.4,2,red,35)+'<path d="M600 330L410 264H340" fill="none" stroke="#233d5b" stroke-width="16"/><ellipse cx="355" cy="244" rx="13" ry="7" fill="#162137"/>':lines+'<path d="M'+x+' '+y+' L620 54V281Z" fill="#2575eb20"/>'+dot(x,y,9,blue)+dot(293+2*t,89,8,blue)+dot(135+t,248,3,blue)+dot(396+t,160,4,red)+dot(535,212-t*.6,2,red)+dot(606,165,1,red)+dot(x+24,y, '', '#162137',7);
 seek.value=t;
 }
 function state(){
 play.textContent=moving?'Pause':'Play';view.textContent=pov?'Overview':'Player POV';
 q('.caption b').textContent=pov?'Paused · Player view':'Third-person view';
 q('.caption span').textContent=pov?'Illustrative player perspective. Press Play to return to the overhead camera.':'Follow the play from above. Pause to switch to the player’s perspective. Illustrative sequence.';
 draw();
 }
 function tick(now){if(!moving)return;t=(t+Math.min(60,now-prev)/85)%100;prev=now;draw();frame=requestAnimationFrame(tick)}
 play.onclick=()=>{cancelAnimationFrame(frame);moving=!moving;pov=!moving;state();if(moving){prev=performance.now();frame=requestAnimationFrame(tick)}};
 view.onclick=()=>{cancelAnimationFrame(frame);pov=!pov;moving=false;state()};
 seek.oninput=()=>{cancelAnimationFrame(frame);moving=false;t=+seek.value;state()};state();
}
if(id==='usopen'){
 const pts=[[90,225],[504,89],[138,95],[542,204],[74,163],[493,248]];
 choose([['Rally','Read the sequence','A single line connects the bounce locations in order.'],['Placement','Find the angles','Numbered bounce points isolate placement from the speed of the rally.'],['Coverage','Compare depth','The shaded zones mark where this example point landed. Illustrative data, not tournament tracking.']],i=>wrap('<svg viewBox="0 0 620 310" aria-label="Illustrative tennis point"><rect width="620" height="310" rx="19" fill="#1c559d"/><path d="M48 32H572V278H48ZM48 62H572M48 248H572M155 62V248M465 62V248M155 155H465M310 17V293" stroke="#fff" stroke-width="3" fill="none"/>'+(i===0?'<polyline points="'+pts.join(' ')+'" fill="none" stroke="#d0fa54" stroke-width="3" class="trace"/>':'')+pts.map(([x,y],j)=>'<circle cx="'+x+'" cy="'+y+'" r="'+[6,14,34][i]+'" fill="#d6fa54" opacity="'+(i===2?.35:1)+'"/>'+(i===1?'<text x="'+x+'" y="'+(y+5)+'" text-anchor="middle" fill="#152744" font-weight="700">'+(j+1)+'</text>':'')).join('')+'</svg>'));
}
if(id==='cad-3d'){
 root.innerHTML='<div class="compare"><img src="../media/10.jpeg" alt="Printed chair"><img src="../media/7.webp" alt="Digital chair"><i></i><span>Rhino3D</span><span>3D print</span><input aria-label="Compare digital model with print" type="range" value="48"></div>';
 q('input').oninput=e=>q('.compare').style.setProperty('--pos',e.target.value+'%');
}
if(id==='automated-feedback'){
 root.innerHTML='<div class="survey"><b>How likely are you to recommend us?</b><div>'+Array.from({length:11},(_,n)=>'<button>'+n+'</button>').join('')+'</div><div class="meter"><span>0–6</span><span>7–8</span><span>9–10</span></div></div><div class="caption" aria-live="polite"></div>';
 const buttons=all('button');function score(n){buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===n));const [title,action]=n<7?['Detractor','Flag the response for personal follow-up and investigate what went wrong.']:n<9?['Passive','Find out what would have made the experience better.']:['Promoter','Identify what worked well and keep the relationship active.'];q('.caption').innerHTML='<b>'+n+'/10 · '+title+'</b><span>'+action+'</span>'}
 buttons.forEach((b,i)=>{b.onclick=()=>score(i)});score(6);
}
if(id==='parsing-automation'){
 const flow=[['Drive','Identify the source','Using the Drive document ID gave the workflow a stable way to fetch the CV.'],['Zapier','Handle different layouts','I adjusted the scripts to account for variations in the structure of incoming CVs.'],['GPT-4o','Narrow the extraction','I tightened the prompt to focus on the required fields and improve name recognition.'],['HubSpot','Update the right contact','The workflow matches the consultant to a contact so the extracted details appear in the right place.'],['Exceptions','Surface failed imports','When parsing fails, an email lets the team investigate that CV.']];
 choose(flow,i=>wrap('<div class="pipeline">'+flow.map(([t],j)=>'<div class="'+(j===i?'current':'')+'"><small>'+['FILE','PARSE','EXTRACT','RECORD','REVIEW'][j]+'</small><b>'+t+'</b></div>').join('')+'</div>'))
}
if(id==='storway'){
 const panel=document.querySelector('.flow');
 const notes=['The team starts with a supplier document containing the details needed for inventory.','Claude extracts the relevant fields through the Anthropic API and returns them in a consistent structure.','The team can review the structured entry before using it for inventory tracking.'];
 const out=document.createElement('p');out.setAttribute('aria-live','polite');panel.append(out);
 const buttons=all('span',panel).map((el,i)=>{const b=document.createElement('button');b.textContent=el.textContent;el.replaceWith(b);b.onclick=()=>{buttons.forEach(x=>x.setAttribute('aria-pressed',x===b));out.textContent=notes[i]};return b});buttons[1].click();
}
const chapters=all('main h2,main .scene h3',document).filter(h=>!h.closest('dialog'));
const nav=document.createElement('details');nav.className='chapters';
nav.innerHTML='<summary>Sections <span>⌄</span></summary><div><a href="#start">↑ Overview</a></div>';
document.querySelector('main').id='start';
chapters.forEach((h,i)=>{h.id=h.id||'chapter-'+i;const a=document.createElement('a');a.textContent=h.textContent.trim();a.href='#'+h.id;q('div',nav).append(a)});
document.body.append(nav);
nav.addEventListener('click',e=>{if(e.target.closest('a'))nav.open=false});
document.addEventListener('pointerdown',e=>{if(!nav.contains(e.target))nav.open=false});
document.addEventListener('keydown',e=>{if(e.key==='Escape')nav.open=false});
const update=()=>{
let active=chapters.filter(x=>x.getBoundingClientRect().top<innerHeight*.45).pop();
all('a',nav).forEach(a=>a.classList.toggle('here',a.hash==='#'+(active?.id||'start')))};
update();addEventListener('scroll',update,{passive:true});
if(!reduce&&root&&!root.querySelector('.pick'))new IntersectionObserver(([e],obs)=>{if(e.isIntersecting){root.classList.add('arrive');obs.disconnect()}},{threshold:.1}).observe(root);
})();
(()=>{
const main=document.querySelector('main'),tone=main.style.getPropertyValue('--tone'),toc=document.querySelector('.chapters'),topbar=document.querySelector('.top');
document.body.style.setProperty('--tone',tone);
if(toc){
 topbar.insertBefore(toc,topbar.querySelector('a:last-of-type'));
 const lock=()=>{topbar.classList.toggle('compact',scrollY>45)};
 lock();window.addEventListener('scroll',lock,{passive:true});
 toc.querySelector('summary').innerHTML='<span class="burger" aria-hidden="true">☰</span> Sections';
}
const hero=main.querySelector('.project-hero');
const plate=document.createElement('div');plate.className='lens';plate.setAttribute('aria-hidden','true');hero.append(plate);
const next=document.querySelector('a.follow');
if(next){
 const index=['nhl','psg','usopen','vodafone','v2x','storway','freelance-platform','internal-tool','cad-3d','automated-feedback','parsing-automation'].indexOf(next.getAttribute('href').split('.')[0]);
 const thumbs=['28.avif','37.avif','47.avif','69.avif','66.avif','storway/cover-cropped.webp','43.avif','17.webp','7.webp','22.webp','24.avif'];
 if(index>=0){const img=new Image();img.src='../media/'+thumbs[index];img.alt='';img.loading='lazy';next.prepend(img)}
}
if(matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches){
 document.addEventListener('pointermove',e=>{
 const t=e.target.closest('.decision-card,.follow,.brief,.jump,.project-hero,.road article,.insight-card');
 if(!t)return;
 const r=t.getBoundingClientRect();
 t.style.setProperty('--glint',Math.round((e.clientX-r.left)*100/r.width)+'%')
 },{passive:true});
}
const periods=document.querySelector('.period-lab');
if(periods){
const eventList=[[[3,'Faceoff'],[10,'Shot'],[17,'Goal']],[[2,'Shot'],[7,'Faceoff'],[12,'Goal'],[16,'Shot']],[[5,'Goal'],[9,'Shot'],[18,'Faceoff']]];
const arrows=periods.querySelectorAll('button'),track=periods.querySelector('.period-track');
let period=1;
function render(){
periods.querySelector('b').textContent='Period '+(period+1);arrows[0].disabled=!period;arrows[1].disabled=period===2;
track.replaceChildren();
eventList[period].forEach(([m,label],i)=>{
const pin=document.createElement('button');pin.style.left=m*5+'%';
const desc=String(m).padStart(2,'0')+':00 · '+label;pin.setAttribute('aria-label',desc);pin.title=desc;
pin.onclick=()=>{
for(const item of track.children)item.setAttribute('aria-pressed',String(item===pin));
periods.querySelector('p').textContent=desc};
track.append(pin);
});
track.children[1].click();
}
arrows.forEach((b,i)=>b.onclick=()=>{period+=i?1:-1;render()});render();
}
const meter=document.querySelector('.visibility');
if(meter)new IntersectionObserver(([entry],o)=>{if(entry.isIntersecting){meter.classList.add('show');o.disconnect()}}).observe(meter);
})();

// Wait for deliberate mouse movement. Scrolling past a control cannot select it.
(()=>{
 const targets='.demo .pick button, .pins button, .sketch, #tracks button, .flow button, .period-track button';
 let pending=null,timer;
 function cancel(){clearTimeout(timer);pending=null}
 document.addEventListener('pointermove',e=>{
   if(e.pointerType!=='mouse'||e.buttons)return cancel();
   const el=e.target.closest(targets);
   if(el===pending)return;
   cancel();
   if(!el||el.matches('[aria-pressed=true],.picked,:disabled'))return;
   pending=el;
   timer=setTimeout(()=>{
     cancel();
     if(el.isConnected&&el.matches(':hover')&&document.hasFocus())el.click();
   },280);
 },{passive:true});
 document.addEventListener('pointerout',e=>{
   if(pending&&!pending.contains(e.relatedTarget))cancel();
 });
 for(const event of ['pointerdown','pointercancel','keydown','scroll','blur'])
   window.addEventListener(event,cancel,{capture:true,passive:true});
})();
