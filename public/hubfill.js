/* BillKora HUBFILL - photo block on Migration page + footer credit. Visual only. */
(function(){
var SL=[['n01','50% 35%'],['n14','50% 50%'],['n04','62% 28%']];
var TL=[['01','Read your file','Users, packages, zones and prices','n01','50% 35%'],['02','Match packages','Plans and PPPoE profiles','n14','50% 50%'],['03','Sync routers','MikroTik POPs and IP pools','n04','62% 28%'],['04','Go live','Customers ready for billing','n09','65% 38%']];
function node(x,t,c){return '<rect x="'+(x-42)+'" y="36" width="84" height="48" rx="9" fill="#1b2027" stroke="'+c+'" stroke-width="1.3"/><text x="'+x+'" y="64" text-anchor="middle" font-size="11" font-weight="600" fill="#e7eaee" letter-spacing=".5">'+t+'</text>'}
function build(){
 var d=document.createElement('div');d.className='hf';
 var sl=SL.map(function(s){return '<div class="hf-s" style="--i:url(images/'+s[0]+'.jpg);--p:'+s[1]+'"></div>'}).join('');
 var fl='<svg viewBox="0 0 420 120" xmlns="http://www.w3.org/2000/svg"><path d="M92 60H168" stroke="#2a3441" stroke-width="4" stroke-linecap="round"/><path d="M252 60H328" stroke="#2a3441" stroke-width="4" stroke-linecap="round"/><path class="fl" d="M92 60H168" stroke="#3fd1c4" stroke-width="1.8" stroke-linecap="round"/><path class="fl" d="M252 60H328" stroke="#3fd1c4" stroke-width="1.8" stroke-linecap="round"/><circle r="3.2" fill="#e8643c"><animateMotion dur="2.2s" repeatCount="indefinite" path="M92 60H168"/></circle><circle r="3.2" fill="#e8643c"><animateMotion dur="2.2s" begin="1.1s" repeatCount="indefinite" path="M252 60H328"/></circle>'+node(50,'MikroTik','#e8643c')+node(210,'BillKora','#3fd1c4')+node(370,'Customers','#d9a441')+'</svg>';
 var tl=TL.map(function(x){return '<div style="--g:url(images/'+x[3]+'.jpg);--gp:'+x[4]+'"><span class="gn">'+x[0]+'</span><span class="gt"><b>'+x[1]+'</b><small>'+x[2]+'</small></span></div>'}).join('');
 d.innerHTML='<div class="hf-hero"><div class="hf-sl">'+sl+'</div><div class="hf-ov"></div><div class="hf-tx"><small>MIGRATION WORKSPACE</small><h3>Move your network over, safely</h3><p>Bring customers, packages and routers into BillKora without losing a single account.</p><div class="hf-ch"><span><i></i>Secure import</span><span><i></i>Router sync</span><span><i></i>Auto matching</span></div></div><div class="hf-fl">'+fl+'</div></div><div class="hf-row">'+tl+'</div>';
 return d}
function fill(){
 var ex=document.querySelector('.hf');
 if(location.hash!=='#hub'||!document.getElementById('x3drop')){if(ex)ex.remove();return}
 var v=document.getElementById('v');if(!v||ex||!v.children.length)return;
 v.appendChild(build())}
var RX=/Powered by\s+Innovation/i,TX='Powered by SD SIFAT (SINOBI-MELOFLEX)';
function foot(){
 var f=document.querySelector('.er-foot')||document.querySelector('footer');if(!f)return;
 var w=document.createTreeWalker(f,NodeFilter.SHOW_TEXT,null),n;
 while(n=w.nextNode()){if(RX.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(RX,TX)}}
function up(){fill();foot()}
window.addEventListener('hashchange',up);
new MutationObserver(up).observe(document.body,{childList:true,subtree:true});up();
})();