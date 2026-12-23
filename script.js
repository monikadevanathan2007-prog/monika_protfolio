const menu=document.querySelector('.menu'),nav=document.querySelector('.nav');
menu?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu?.setAttribute('aria-expanded','false');}));
const progress=document.querySelector('.progress');
function onScroll(){const max=document.documentElement.scrollHeight-innerHeight;if(progress)progress.style.width=(max>0?scrollY/max*100:0)+'%';}
addEventListener('scroll',onScroll,{passive:true});onScroll();
const items=document.querySelectorAll('.reveal');
if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target);}}),{threshold:.08,rootMargin:'0px 0px -20px 0px'});items.forEach((el,i)=>{el.style.transitionDelay=(i%4)*55+'ms';observer.observe(el);});}else{items.forEach(el=>el.classList.add('visible'));}
const year=document.querySelector('#year');if(year)year.textContent=new Date().getFullYear();
const glow=document.querySelector('.cursor-glow');if(glow&&matchMedia('(pointer:fine)').matches){addEventListener('pointermove',e=>{glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px';});}else glow?.remove();
// The email button opens the visitor's mail app. Copying the address gives a fallback if no mail app is configured.
const emailCta=document.querySelector('#email-cta'),toast=document.querySelector('.toast');
emailCta?.addEventListener('click',async()=>{try{await navigator.clipboard.writeText('monikadevanathan2007@gmail.com');if(toast){toast.textContent='Email address copied — just in case your mail app did not open.';toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),3200);}}catch(_){if(toast){toast.textContent='Email: monikadevanathan2007@gmail.com';toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),4000);}}});
