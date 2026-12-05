(function(){
var OV,chat,ctl,D={},TM=null,RID=0,P={};
var A=function(){return (typeof api==='function')?api.apply(null,arguments):Promise.reject(new Error('The app is not ready. Reload the page.'))};
var CSS=[
'.ma-ov{position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(3,6,20,.78);backdrop-filter:blur(6px);font-family:Segoe UI,Arial,sans-serif}',
'.ma-p{width:100%;max-width:600px;height:min(640px,86vh);display:flex;flex-direction:column;background:linear-gradient(160deg,#0d1014,#151a21);border:1px solid rgba(255,138,92,.35);border-radius:22px;box-shadow:0 30px 80px rgba(0,0,0,.6);color:#f1f5f9;overflow:hidden}',
'.ma-h{display:flex;align-items:center;padding:16px 20px;border-bottom:1px solid rgba(255,255,255,.08);font-weight:700;font-size:15px}.ma-h span{flex:1}.ma-h small{display:block;font-weight:400;font-size:11px;color:#94a3b8;margin-top:2px}',
'.ma-x{cursor:pointer;color:#94a3b8;font-size:18px;width:30px;height:30px;line-height:30px;text-align:center;border-radius:8px}.ma-x:hover{background:rgba(255,255,255,.08);color:#f87171}',
'.ma-c{flex:1;overflow:auto;padding:18px 20px 8px;scroll-behavior:smooth}',
'.ma-r{display:flex;gap:10px;margin-bottom:12px;animation:maU .3s ease both}.ma-r.u{justify-content:flex-end}',
'.ma-o{flex:0 0 30px;height:30px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ffd2bd,#e8643c 55%,#4a1c0c);box-shadow:0 0 18px rgba(232,100,60,.7);animation:maO 2.4s ease-in-out infinite}',
'.ma-bb{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);border-radius:14px 14px 14px 4px;padding:11px 14px;font-size:14px;line-height:1.55;white-space:pre-line;max-width:86%}',
'.ma-bb.cur::after{content:"|";margin-left:1px;color:#ff8a5c;animation:maB .7s steps(1) infinite}',
'.ma-ub{background:linear-gradient(90deg,#e8643c,#ff8a5c);border-radius:14px 14px 4px 14px;padding:9px 14px;font-size:14px;max-width:80%;word-break:break-all}',
'.ma-k{padding:10px 20px 18px;min-height:96px;opacity:0;transition:opacity .3s}.ma-k.on{opacity:1}',
'.ma-in{display:flex;gap:8px}.ma-i{flex:1;box-sizing:border-box;padding:12px 14px;border-radius:12px;border:1px solid #3a4552;background:#0b0e12;color:#f1f5f9;font-size:15px;outline:none}',
'.ma-i:focus{border-color:#e8643c;box-shadow:0 0 0 3px rgba(232,100,60,.25)}',
'.ma-b{padding:11px 18px;border:0;border-radius:12px;cursor:pointer;font-weight:600;font-size:14px;color:#fff;background:linear-gradient(90deg,#e8643c,#ff8a5c)}.ma-b:hover{box-shadow:0 8px 22px rgba(232,100,60,.45)}',
'.ma-b.g{background:rgba(255,255,255,.07);border:1px solid rgba(148,163,184,.35)}',
'.ma-er{color:#f87171;font-size:12.5px;min-height:18px;margin-top:6px}.ma-row{display:flex;gap:10px;flex-wrap:wrap}',
'.ma-ck div{display:flex;align-items:center;gap:10px;padding:5px 0;font-size:13.5px;color:#94a3b8}.ma-ck i{width:16px;height:16px;border-radius:50%;border:2px solid #3a4552;box-sizing:border-box}',
'.ma-ck .a{color:#f1f5f9}.ma-ck .a i{border-color:#e8643c transparent #ff8a5c transparent;animation:maS .8s linear infinite}.ma-ck .d{color:#f1f5f9}.ma-ck .d i{background:#3fd1c4;border-color:#3fd1c4}',
' @keyframes maU{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}@keyframes maS{to{transform:rotate(360deg)}}@keyframes maB{50%{opacity:0}}',
' @keyframes maO{0%,100%{transform:scale(1)}50%{transform:scale(1.12);box-shadow:0 0 28px rgba(255,138,92,.9)}}'
].join('');
function el(t,c){var e=document.createElement(t);if(c)e.className=c;return e}
function sc(){if(chat)chat.scrollTop=chat.scrollHeight}
function btn(l,f,g){var b=el('button','ma-b'+(g?' g':''));b.type='button';b.textContent=l;b.onclick=f;return b}
function bot(text,cb){
 var my=RID,r=el('div','ma-r'),o=el('div','ma-o'),b=el('div','ma-bb');r.appendChild(o);r.appendChild(b);chat.appendChild(r);
 if(TM){clearInterval(TM);TM=null}
 var i=0;b.classList.add('cur');
 TM=setInterval(function(){i+=3;b.textContent=text.slice(0,i);sc();if(i>=text.length){clearInterval(TM);TM=null;b.classList.remove('cur');if(cb&&my===RID)cb()}},12);
 return b;
}
function usr(t){var r=el('div','ma-r u'),b=el('div','ma-ub');b.textContent=t;r.appendChild(b);chat.appendChild(r);sc()}
function clr(){ctl.innerHTML='';ctl.classList.remove('on')}
function ask(q,build){clr();bot(q,function(){build(ctl);ctl.classList.add('on')})}
function field(q,o,next){
 ask(q,function(c){
  var w=el('div','ma-in'),i=el('input','ma-i'),er=el('div','ma-er'),ok=btn('Continue \u2192',go);
  i.type=o.type||'text';i.placeholder=o.ph||'';i.value=o.def||'';
  function go(){var v=o.type==='password'?i.value:i.value.trim();var e=o.check?o.check(v):'';if(e){er.textContent=e;return}usr(o.mask?'\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022':(v||'(skip)'));next(v)}
  i.onkeydown=function(e){if(e.key==='Enter'){e.preventDefault();go()}};
  w.appendChild(i);w.appendChild(ok);c.appendChild(w);c.appendChild(er);setTimeout(function(){try{i.focus()}catch(x){}},60);
 });
}
function choices(q,list,next){
 ask(q,function(c){var r=el('div','ma-row');list.forEach(function(x){r.appendChild(btn(x[0],function(){usr(x[0]);next(x[1])},x[2]))});c.appendChild(r)});
}
function friendly(m){
 m=String(m||'');
 if(/Login failed|invalid user|cannot log/i.test(m))return 'The router refused that username or password. Let us try again.';
 if(/Cannot connect|timeout|did not answer|closed by router|ECONN|EHOST|ENET/i.test(m))return 'I could not reach the router.\nPlease check the IP address, and that IP > Services > api is enabled in WinBox (port 8728).';
 return 'Something went wrong: '+m;
}
function closeBox(){RID++;if(TM){clearInterval(TM);TM=null}if(OV&&OV.parentNode)OV.parentNode.removeChild(OV);OV=null;D={};P={}}
function fail(m){clr();bot(friendly(m),function(){var r=el('div','ma-row');r.appendChild(btn('Try again',creds));r.appendChild(btn('Close',closeBox,1));ctl.appendChild(r);ctl.classList.add('on')})}
function creds(){
 field('What is your MikroTik IP address? It is the one you use in WinBox, for example 192.168.88.1.',{ph:'192.168.88.1',def:D.ip,check:function(v){return /^[A-Za-z0-9.\-]{1,100}$/.test(v)?'':'Please type the router address'}},function(ip){D.ip=ip;
 field('Which API port? Most routers use 8728, so you can just continue.',{type:'number',def:D.port||'8728',check:function(v){var n=parseInt(v,10);return n>=1&&n<=65535?'':'Port must be 1 to 65535'}},function(p){D.port=p;
 field('Which username should I log in with? A read-only user is enough.',{ph:'admin',def:D.user,check:function(v){return v?'':'Please type the username'}},function(u){D.user=u;
 field('And its password? It is only used for this scan.',{type:'password',mask:1},function(pw){D.pass=pw;scan({ip:D.ip,port:D.port,user:D.user,pass:D.pass})})})})});
}
function scan(body){
 clr();RID++;var my=RID;
 var r=el('div','ma-r'),o=el('div','ma-o'),b=el('div','ma-bb'),ck=el('div','ma-ck'),it=[];
 ['Connecting to your router','Reading users and passwords','Reading profiles, IP pools and queues','Getting ready'].forEach(function(t){var d=el('div'),i=el('i'),s=el('span');s.textContent=t;d.appendChild(i);d.appendChild(s);ck.appendChild(d);it.push(d)});
 b.appendChild(ck);r.appendChild(o);r.appendChild(b);chat.appendChild(r);sc();
 var k=0;it[0].className='a';var tk=setInterval(function(){if(k<2){it[k].className='d';k++;it[k].className='a'}},1200);
 A('admin/mtscan','POST',body).then(function(j){
  clearInterval(tk);if(my!==RID)return;it.forEach(function(d){d.className='d'});
  P={prices:{},zone:'',cycle:30,info:j};
  var t='Done! I scanned your whole router.\n\n'+j.users+' PPPoE users ('+j.online+' online now)\n'+j.profiles.length+' profiles in use, '+j.pools+' IP pools, '+j.queues+' queues\n\nEverybody stays connected. I did not change anything on the router.\n\nEach user stays in the profile (package) they already have. Next I need the monthly bill of each package.';
  bot(t,function(){clr();var rw=el('div','ma-row');rw.appendChild(btn('Continue \u2192',function(){prices(0)}));ctl.appendChild(rw);ctl.classList.add('on')});
 }).catch(function(e){clearInterval(tk);if(my!==RID)return;fail(e.message)});
}
function prices(i){
 var L=P.info.profiles;if(i>=L.length)return cycle();
 var p=L[i];
 field('Monthly bill for "'+p.name+'"? ('+p.users+' users'+(p.rate?', '+p.rate:'')+')\nType 0 or leave empty to set it later.   ['+(i+1)+'/'+L.length+']',{type:'number',ph:'e.g. 500',check:function(v){return v===''||Number(v)>=0?'':'Please type a number'}},function(v){P.prices[p.name]=Number(v)||0;prices(i+1)});
}
function cycle(){choices('How many days is one billing month for your customers?',[['30 days',30],['40 days',40,1]],function(c){P.cycle=c;zone()})}
function zone(){
 A('admin/zones').then(function(z){
  z=Array.isArray(z)?z.filter(function(x){return !x.parent}).slice(0,8):[];
  var l=z.map(function(x){return [x.name,x.id,1]});l.unshift(['Create a new zone','__new']);l.push(['Skip for now','']);
  choices('Which zone should these customers go into?',l,function(v){
   if(v==='__new')return field('Name of the new zone?',{ph:'e.g. Main Area',check:function(v){return v?'':'Please type a name'}},function(n){
    A('admin/zones','POST',{name:n,parent:''}).then(function(){return A('admin/zones')}).then(function(all){var f=(all||[]).filter(function(x){return x.name===n})[0];P.zone=f?f.id:'';sure()}).catch(function(e){fail(e.message)})});
   P.zone=v;sure();
  });
 }).catch(function(){P.zone='';sure()});
}
function sure(){
 var j=P.info;
 choices('Ready! I will add '+j.users+' customers to BillKora.\n\n\u2022 Everyone keeps their package, password and router comment\n\u2022 Billing starts today and runs '+P.cycle+' days\n\u2022 Nothing is written to your router, nobody is disconnected\n\nShall I go ahead?',[['Yes, add them',1],['Cancel',0,1]],function(v){if(!v)return closeBox();commit()});
}
function commit(){
 clr();RID++;var my=RID;
 var b=bot('Adding customers, please wait...');
 A('admin/mtcommit','POST',{prices:P.prices,zone:P.zone,cycle:P.cycle}).then(function(r){
  if(my!==RID)return;
  bot('All done!\n\n'+r.added+' customers added'+(r.skipped?' ('+r.skipped+' were already here)':'')+'\n'+r.connected+' connected, '+r.disconnected+' not connected\n'+r.packagesAdded+' new packages, '+r.packagesUpdated+' updated\nBilling cycle: '+r.cycle+' days',function(){
   clr();var rw=el('div','ma-row');rw.appendChild(btn('Finish',function(){closeBox();location.reload()}));ctl.appendChild(rw);ctl.classList.add('on')});
 }).catch(function(e){if(my!==RID)return;fail(e.message)});
}
function openBox(){
 if(OV)return;
 if(!document.getElementById('maCss')){var s=document.createElement('style');s.id='maCss';s.textContent=CSS;document.head.appendChild(s)}
 RID++;D={};P={};
 OV=el('div','ma-ov');var p=el('div','ma-p'),h=el('div','ma-h'),x=el('div','ma-x');
 h.innerHTML='<span>Import from MikroTik<small>Read only. Your router stays untouched.</small></span>';x.textContent='\u2715';x.onclick=closeBox;h.appendChild(x);
 chat=el('div','ma-c');ctl=el('div','ma-k');p.appendChild(h);p.appendChild(chat);p.appendChild(ctl);OV.appendChild(p);document.body.appendChild(OV);
 A('admin/netdevices').then(function(l){return Array.isArray(l)?l.filter(function(d){return d.kind==='MikroTik'&&d.ip&&d.user}):[]}).catch(function(){return[]}).then(function(sv){
  var hi="Hi! I am your migration assistant.\nI will scan your whole MikroTik (users, packages, IP pools, queues) and set everything up for you.\n\nI only READ. Nobody gets disconnected.";
  bot(hi,function(){
   if(sv.length)choices('Which router should I read from?',[['Use my saved router',1],['Enter router details',0,1]],function(v){if(v){D.ip=sv[0].ip;scan({saved:true})}else creds()});
   else creds();
  });
 });
}
document.addEventListener('click',function(e){var t=e.target&&e.target.closest&&e.target.closest('#mtImpBtn');if(t){e.stopImmediatePropagation();e.preventDefault();openBox()}},true);
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&OV)closeBox()});
})();