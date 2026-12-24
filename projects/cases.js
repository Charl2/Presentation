(function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0, rootMargin: '0px 0px -40px 0px' });

  els.forEach(el => observer.observe(el));
})();
(function initTryWidget() {
  const widget = document.querySelector('.try-widget');
  if (!widget) return;

  let hideTimer;
  const show = () => {
    widget.classList.add('visible');
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => widget.classList.remove('visible'), 2500);
  };

  window.addEventListener('scroll',    show, { passive: true });
  window.addEventListener('mousemove', show, { passive: true });
  window.addEventListener('touchstart', show, { passive: true });
})();
// Some static hosts ignore Range requests. In that case the browser can
// seek locally in the complete file without asking the server for offsets.
(function initSeekableMedia() {
  const videos = document.querySelectorAll('video[data-media]');
  if (!videos.length) return;
  async function prepare(video) {
    const src = video.dataset.media;
    if (location.protocol === 'file:') {
      video.src = src;
      return;
    }
    try {
      const response = await fetch(src, {headers: {Range: 'bytes=0-0'}});
      if (response.status === 200) {
        const file = await response.blob();
        if (!file.size) throw new Error('Empty video');
        const url = URL.createObjectURL(file);
        video.addEventListener('error', () => {
          URL.revokeObjectURL(url);
          video.src = src;
        }, {once: true});
        video.src = url;
        return;
      }
      response.body?.cancel().catch(() => {});
    } catch { /* Fall back to the native media loader. */ }
    video.src = src;
  }
  const near = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      near.unobserve(entry.target);
      prepare(entry.target);
    }
  }, {rootMargin:'900px'});
  videos.forEach(video => near.observe(video));
})();
(function initVideoAutoplay() {
  const videos = document.querySelectorAll('video[data-autoplay]');
  if (!videos.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        if (e.target.hasAttribute('src')) e.target.play().catch(() => {});
      }
      else e.target.pause();
    });
  }, { threshold: 0.4 });

  videos.forEach(v => {
    v.addEventListener('loadedmetadata', () => {
      const rect = v.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < innerHeight) v.play().catch(() => {});
    }, {once:true});
    observer.observe(v);
  });
})();
(function initCountUp() {
  const els = document.querySelectorAll('[data-count]');
  if (!els.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseFloat(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      const decimals = parseInt(el.dataset.decimals || '0', 10);
      const duration = 2500;
      const startTime = performance.now();

      function update(now) {
        const p = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = (el.dataset.prefix||"")+(target * eased).toFixed(decimals) + suffix;
        if (p < 1) requestAnimationFrame(update);
        else el.textContent = (el.dataset.prefix||"")+target.toFixed(decimals) + suffix;
      }
      requestAnimationFrame(update);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  els.forEach(el => observer.observe(el));
})();
const bar=document.querySelector('#reading');
function updateProgress(){
 bar.style.transform='scaleX('+Math.min(1,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))+')';
}
addEventListener('scroll',updateProgress,{passive:true});
addEventListener('resize',updateProgress);
updateProgress();
const gallery=document.querySelector('#gallery');
const pictures=Array.from(document.querySelectorAll('main img')).filter(x=>!x.closest('a,button'));
let index=0;
function showImage(i){
 index=(i+pictures.length)%pictures.length;
 const picture=pictures[index], img=gallery.querySelector('img');
 img.src=picture.src; img.alt=picture.alt;
 gallery.querySelector('p').textContent=picture.alt;
 gallery.querySelector('span').textContent=(index+1)+' / '+pictures.length;
 if(!gallery.open)gallery.showModal();
}
pictures.forEach((img,i)=>{
 img.tabIndex=0;img.setAttribute('role','button');img.setAttribute('aria-label','Enlarge '+(img.alt||'image'));
 img.addEventListener('click',()=>showImage(i));
 img.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();showImage(i)}};
});
const [closeView,prev,next]=gallery.querySelectorAll('button');
closeView.onclick=()=>gallery.close();
prev.onclick=()=>showImage(index-1);next.onclick=()=>showImage(index+1);
gallery.querySelector('div').hidden=pictures.length<2;
gallery.onkeydown=e=>{if(e.key==='ArrowRight')next.click();if(e.key==='ArrowLeft')prev.click()};
gallery.onclick=e=>{if(e.target===gallery)gallery.close()};
(()=>{
 const wrap=document.querySelector('#coverWrap'),v=document.querySelector('#coverFilm');
 if(!v)return;
 const frame=wrap.querySelector('.movie'),toggle=wrap.querySelector('.mini-switch'),close=wrap.querySelector('.mini-close'),back=wrap.querySelector('.restore-film');
 const isNHL=location.pathname.endsWith('nhl.html');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let pinned=false,visible=false,auto=!reduced,clip=0;
 const others=[...document.querySelectorAll('video')].filter(el=>el!==v);
 const play=()=>v.play().catch(()=>{});
 function dock(on,go=false){
  pinned=on;frame.classList.toggle('floating',on);
  close.hidden=back.hidden=!on;
  toggle.textContent=on?'Back to video':'Mini player';
  toggle.setAttribute('aria-pressed',String(on));
  if(on){others.forEach(el=>el.pause());if(v.paused)play()}
  else if(go){wrap.scrollIntoView({block:'center',behavior:'instant'});toggle.focus({preventScroll:true})}
 }
 toggle.onclick=()=>dock(!pinned,pinned);
 back.onclick=()=>dock(false,true);
 function dismiss(){auto=false;v.pause();dock(false);toggle.focus({preventScroll:true})}
 close.onclick=dismiss;
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&pinned&&!document.querySelector('dialog[open]'))dismiss()});
 v.addEventListener('pause',()=>{if((visible||pinned)&&!v.ended)auto=false});
 v.addEventListener('play',()=>{others.forEach(el=>el.pause())});
 v.addEventListener('loadedmetadata',()=>{v.playbackRate=isNHL?1.2:1.4;if(pinned||visible&&auto)play()});
 v.addEventListener('ended',()=>{
  if(!visible&&!pinned)return;
  if(isNHL){clip=1-clip;v.src='../media/'+(clip?'27':'35')+'.mp4'}
  else v.currentTime=0;
  play()
 });
 new IntersectionObserver(([e])=>{
  visible=e.isIntersecting&&e.intersectionRatio>=.2;
  if(pinned||document.pictureInPictureElement===v)return;
  if(!visible)v.pause();else if(auto&&v.readyState)play()
 },{threshold:[0,.2]}).observe(wrap);
 others.forEach(el=>{
  el.addEventListener('play',()=>{if(pinned)el.pause()});
  el.addEventListener('pointerdown',()=>{if(pinned)dismiss()},{capture:true});
 });
})();
