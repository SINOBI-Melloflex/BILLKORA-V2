/* BillKora NOVA 3 - photo interactions. Visual only. Stays OFF on Migration (#hub). */
(function(){
function off(){return document.body.classList.contains('nv-off')}
var SUB=[[/request/i,'New connection requests waiting for your approval'],[/mikrotik|radius/i,'Routers, PPPoE secrets and live sessions'],[/corporate/i,'Business clients, branches and SLA'],[/reseller/i,'Partners, wallets and commission'],[/inventory/i,'Routers, ONUs, switches and spare stock'],[/install|field/i,'Installations, technicians and job schedule'],[/support|ticket/i,'Tickets, replies and customer conversations'],[/package/i,'Plans, speeds and monthly pricing'],[/billing|invoice/i,'Invoices, due bills and monthly generation'],[/payment/i,'Collections, receipts and payment methods'],[/report|account/i,'Revenue, collection and growth at a glance'],[/\bhr|staff|employee/i,'Team members, roles and duty schedule'],[/setting/i,'Company profile, security and announcements'],[/customer/i,'Subscribers, zones, live status and recharge']];
function sub(){var p=document.querySelector('#v>.pt');if(!p||p.querySelector('.nv-sub'))return;var t=p.textContent;for(var i=0;i<SUB.length;i++){if(SUB[i][0].test(t)){var s=document.createElement('small');s.className='nv-sub';s.textContent=SUB[i][1];p.appendChild(s);return}}}
var SL=[['n14','50% 50%'],['n07','62% 40%'],['n09','65% 38%'],['n04','62% 28%']];
function wel(){var w=document.querySelector('.pd-wel');if(!w||w.querySelector('.nv-slides'))return;var d=document.createElement('div');d.className='nv-slides';d.innerHTML=SL.map(function(s){return '<div class="nv-s" style="--si:var(--'+s[0]+');--sp:'+s[1]+'"></div>'}).join('');w.insertBefore(d,w.firstChild);
 w.addEventListener('mousemove',function(e){var r=w.getBoundingClientRect();w.style.setProperty('--px',((e.clientX-r.left)/r.width-.5).toFixed(3));w.style.setProperty('--py',((e.clientY-r.top)/r.height-.5).toFixed(3))})}
var G=[['NETWORK','Network Operations','Devices, topology and migration','#hub','n01','50% 35%'],['FIELD','Field Service','Installations and technicians','#field','n04','62% 28%'],['SUPPORT','Support Desk','Tickets and conversations','#support','n03','50% 40%'],['STOCK','Inventory &amp; Assets','Routers, ONUs and spares','#inventory','n05','50% 35%'],['REPORTS','Accounts &amp; Reports','Revenue and growth','#reports','n08','50% 40%']];
function gal(){var r=document.querySelector('#v>.pd-r3');if(!r||document.querySelector('.nv-gal'))return;
 var h=document.createElement('div');h.className='nv-galh';h.innerHTML='<b>Operations</b><span>Jump straight into your teams\u2019 workspaces</span>';
 var g=document.createElement('div');g.className='nv-gal';
 g.innerHTML=G.map(function(x){return '<a href="'+x[3]+'" style="--g:var(--'+x[4]+');--gp:'+x[5]+'"><span class="gn">'+x[0]+'</span><div class="gt"><b>'+x[1]+'</b><small>'+x[2]+'</small></div></a>'}).join('');
 r.parentNode.insertBefore(h,r.nextSibling);r.parentNode.insertBefore(g,h.nextSibling)}
function up(){if(off())return;sub();wel();gal()}
new MutationObserver(up).observe(document.body,{childList:true,subtree:true});up();
})();