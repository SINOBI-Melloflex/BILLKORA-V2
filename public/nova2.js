/* BillKora NOVA 2 - interactions. Visual only. Switches itself OFF on Migration (#hub). */
(function(){
var LK=[].slice.call(document.querySelectorAll('link[href^="nova"]'));
function route(){var h=(location.hash||'#dashboard').slice(1),off=h==='hub';LK.forEach(function(l){l.disabled=off});document.body.classList.toggle('nv-off',off);document.body.setAttribute('data-pg',h)}
window.addEventListener('hashchange',route);route();
function off(){return document.body.classList.contains('nv-off')}
function cnt(el){if(el.getAttribute('data-nv'))return;el.setAttribute('data-nv','1');var n=el.firstChild;if(!n||n.nodeType!==3)return;var m=n.nodeValue.match(/^(\D*)([\d,]+)(.*)$/);if(!m)return;var v=parseInt(m[2].replace(/,/g,''),10);if(!v)return;var s=performance.now();(function f(t){var p=Math.min(1,(t-s)/900),e=1-Math.pow(1-p,3);n.nodeValue=m[1]+Math.round(v*e).toLocaleString('en-IN')+m[3];if(p<1)requestAnimationFrame(f)})(s)}
function clk(){var d=new Date(),h=d.getHours(),g=h<5?'Good night':h<12?'Good morning':h<17?'Good afternoon':h<21?'Good evening':'Good night',p=function(x){return('0'+x).slice(-2)};
 [].forEach.call(document.querySelectorAll('.nv-clock'),function(c){c.innerHTML='<b>'+p(d.getHours())+'<i>:</i>'+p(d.getMinutes())+'<i>:</i>'+p(d.getSeconds())+'</b><small>'+g+' &middot; '+d.toLocaleDateString('en-GB',{weekday:'short',day:'2-digit',month:'short'})+'</small>'})}
setInterval(clk,1000);
function up(){if(off())return;
 [].forEach.call(document.querySelectorAll('.pd-k .kv'),cnt);
 var w=document.querySelector('.pd-wel');if(w&&!w.querySelector('.nv-clock')){var c=document.createElement('div');c.className='nv-clock';var dt=w.querySelector('.pd-date');w.insertBefore(c,dt||null);clk()}
 [].forEach.call(document.querySelectorAll('.pd-r3 .pd-empty'),function(e,i){var pv=e.previousElementSibling;if(pv&&pv.classList.contains('nv-ill'))return;var d=document.createElement('div');d.className='nv-ill'+(e.closest('.card')===document.querySelectorAll('.pd-r3>.card')[1]?' i2':'');e.parentNode.insertBefore(d,e)})}
new MutationObserver(up).observe(document.body,{childList:true,subtree:true});up();
document.addEventListener('mousemove',function(e){if(off())return;var t=e.target.closest&&e.target.closest('.card,.pd-k');if(!t)return;var r=t.getBoundingClientRect();t.style.setProperty('--mx',(e.clientX-r.left)+'px');t.style.setProperty('--my',(e.clientY-r.top)+'px');
 if(t.classList.contains('pd-k')){var x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;t.style.transform='perspective(700px) rotateX('+(-y*7).toFixed(2)+'deg) rotateY('+(x*9).toFixed(2)+'deg) translateY(-4px)'}});
document.addEventListener('mouseout',function(e){var t=e.target.closest&&e.target.closest('.pd-k');if(t&&!t.contains(e.relatedTarget))t.style.transform=''});
document.addEventListener('click',function(e){if(off())return;var t=e.target.closest&&e.target.closest('.btn,.pd-pill,.pd-qa a');if(!t)return;var r=t.getBoundingClientRect(),s=Math.max(r.width,r.height),sp=document.createElement('span');sp.className='nv-rip';sp.style.cssText='width:'+s+'px;height:'+s+'px;left:'+(e.clientX-r.left-s/2)+'px;top:'+(e.clientY-r.top-s/2)+'px';t.appendChild(sp);setTimeout(function(){sp.remove()},650)});
})();