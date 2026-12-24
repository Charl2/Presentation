(()=>{
const email='charlestaylor.pro@gmail.com',profile='https://www.linkedin.com/in/chucktaylor2002';
const panel=document.createElement('dialog');
panel.className='ct-contact';panel.setAttribute('aria-labelledby','ct-title');
const content='<div class="ct-identity"><h2>Let’s connect</h2><span>'+email+'</span></div><div class="ct-actions"><a href="mailto:'+email+'">Email me ↗</a><a href="'+profile+'" target="_blank" rel="noopener">LinkedIn ↗</a><button type="button" aria-live="polite">Copy email</button></div>';
panel.innerHTML='<button class="ct-close" aria-label="Close contact options" type="button">×</button>'+content;
panel.querySelector('h2').id='ct-title';
const strip=document.createElement('section');
strip.className='ct-contact ct-strip';strip.setAttribute('aria-label','Contact Charles');strip.innerHTML=content;
document.body.append(strip,panel);
document.body.classList.add('ct-ready');
panel.querySelector('.ct-close').onclick=()=>panel.close();
panel.onclick=e=>{if(e.target===panel){const r=panel.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)panel.close()}};
for(const box of [panel,strip]){
 const b=box.querySelector('.ct-actions button');let timer;
 b.onclick=async()=>{
 clearTimeout(timer);
 try{await navigator.clipboard.writeText(email);b.textContent='Copied ✓'}
 catch{const range=document.createRange();range.selectNodeContents(box.querySelector('.ct-identity span'));const selection=getSelection();selection.removeAllRanges();selection.addRange(range);b.textContent='Select & copy'}
 timer=setTimeout(()=>b.textContent='Copy email',2300)
 }
}
const open=()=>{panel.showModal();panel.querySelector('a').focus({preventScroll:true})};
document.querySelectorAll('a[href$="#contact"]').forEach(a=>a.setAttribute('aria-haspopup','dialog'));
document.addEventListener('click',e=>{
 const link=e.target.closest('a[href$="#contact"]');
 if(!link||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 e.preventDefault();open()
});
if(location.hash==='#contact')open();
})();
