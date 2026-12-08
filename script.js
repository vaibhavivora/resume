(function(){
var d=document;
d.querySelectorAll('h1 .ln').forEach(function(l){var t=l.textContent;l.setAttribute('aria-label',t);l.textContent='';t.split('').forEach(function(c,i){var s=d.createElement('span');s.className='ch';s.setAttribute('aria-hidden','true');s.style.setProperty('--i',i);s.textContent=c;l.appendChild(s)});l.classList.add('sp')});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15});
d.querySelectorAll('.rv').forEach(function(el){io.observe(el)});
d.querySelectorAll('.bx').forEach(function(el){el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect();el.style.setProperty('--mx',(e.clientX-r.left)+'px');el.style.setProperty('--my',(e.clientY-r.top)+'px')})});
d.querySelectorAll('.tile').forEach(function(t){var ti=t.firstElementChild;t.addEventListener('pointermove',function(e){if(e.pointerType!=='mouse')return;var r=t.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;ti.style.transform='rotateX('+(-y*12)+'deg) rotateY('+(x*12)+'deg) translateY(-4px)'});t.addEventListener('pointerleave',function(){ti.style.transform=''})});
var h=d.querySelector('.hero');h.addEventListener('pointermove',function(e){var r=h.getBoundingClientRect();h.style.setProperty('--hx',(e.clientX-r.left)+'px');h.style.setProperty('--hy',(e.clientY-r.top)+'px')});
var b=d.querySelector('.bar'),de=d.documentElement;function p(){var m=de.scrollHeight-de.clientHeight;b.style.transform='scaleX('+(m>0?de.scrollTop/m:0)+')'}addEventListener('scroll',p,{passive:true});p();
d.getElementById('cp').addEventListener('click',function(){var btn=this,t=d.getElementById('em').textContent;
function ok(){btn.textContent='Copied!';setTimeout(function(){btn.textContent='Copy email'},1800)}
function fb(){var x=d.createElement('textarea');x.value=t;d.body.appendChild(x);x.select();try{d.execCommand('copy');ok()}catch(e){btn.textContent='Press Ctrl+C'}d.body.removeChild(x)}
try{navigator.clipboard.writeText(t).then(ok,fb)}catch(e){fb()}});
})();
