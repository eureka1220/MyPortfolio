(function(){var d=document,rm=matchMedia('(prefers-reduced-motion:reduce)').matches;d.documentElement.classList.add('js');
var c=d.getElementById('bg'),x=c.getContext('2d'),W,H,P=[];
function rs(){W=c.width=innerWidth;H=c.height=innerHeight;var n=Math.min(Math.round(W*H/26000),W<700?16:55);P=[];for(var i=0;i<n;i++)P.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.3,vy:(Math.random()-.5)*.3,r:Math.random()*1.5+.6})}
function fr(){x.clearRect(0,0,W,H);for(var i=0;i<P.length;i++){var p=P[i];if(!rm){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1}x.fillStyle='rgba(255,50,60,.8)';x.beginPath();x.arc(p.x,p.y,p.r,0,6.3);x.fill();for(var j=i+1;j<P.length;j++){var q=P[j],dx=p.x-q.x,dy=p.y-q.y,s=dx*dx+dy*dy;if(s<14000){x.strokeStyle='rgba(255,40,60,'+.22*(1-s/14000)+')';x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke()}}}if(!rm)requestAnimationFrame(fr)}
addEventListener('resize',rs);rs();fr();
var mb=d.querySelector('.mb'),nv=d.getElementById('nav');mb.onclick=function(){var o=nv.classList.toggle('open');mb.setAttribute('aria-expanded',o)};nv.onclick=function(e){if(e.target.tagName=='A'){nv.classList.remove('open');mb.setAttribute('aria-expanded','false')}};
function cnt(el){var n=+el.dataset.n,s=el.dataset.s||'';if(rm){el.textContent=n+s;return}var t0;function f(t){t0=t0||t;var p=Math.min((t-t0)/1200,1);el.textContent=Math.round(n*(1-Math.pow(1-p,3)))+s;if(p<1)requestAnimationFrame(f)}requestAnimationFrame(f)}
d.querySelectorAll('.card,.st,.cs,.proj,.ai figure').forEach(function(e){e.classList.add('rv')});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');e.target.querySelectorAll('[data-n]').forEach(cnt);if(e.target.dataset&&e.target.dataset.n)cnt(e.target);io.unobserve(e.target)}})},{threshold:.12});
d.querySelectorAll('.rv').forEach(function(e){io.observe(e)});
var L=d.querySelectorAll('.top a'),so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)L.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')=='#'+e.target.id)})})},{rootMargin:'-45% 0px -50% 0px'});
d.querySelectorAll('main section[id]').forEach(function(s){so.observe(s)});
var lb=d.getElementById('lb');d.addEventListener('click',function(e){var i=e.target.closest('.vis img,.hm img,.ai img');if(i){lb.querySelector('img').src=i.src;lb.hidden=false}else if(e.target.closest('#lb'))lb.hidden=true});d.addEventListener('keydown',function(e){if(e.key=='Escape')lb.hidden=true});
d.getElementById('yr').textContent=new Date().getFullYear()})();
