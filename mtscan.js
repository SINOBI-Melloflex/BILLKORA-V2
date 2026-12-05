'use strict';
const crypto=require('crypto'),mt=require('./mt.js');
const H=s=>crypto.createHash('sha256').update(String(s)).digest('hex');
const p2=n=>String(n).padStart(2,'0');
const fmt=d=>d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate());
const addDays=(s,n)=>{const d=new Date(s+'T12:00:00');d.setDate(d.getDate()+n);return fmt(d)};
const speed=r=>{const m=/^(\d+(?:\.\d+)?)([kKmMgG]?)/.exec(r||'');if(!m)return 0;const n=parseFloat(m[1]),u=m[2].toLowerCase();return u==='k'?Math.round(n/1000):(u==='g'?n*1000:n)};
let LAST=null;
module.exports=function(col,id,act,M,b,ok,bad,db,save,uid,now,str){
 if(col==='mtscan'&&M==='POST'){
  b=b||{};let o;
  if(b.saved){const d=mt.dev(db);if(!d){bad('No saved router found');return true}o={host:d.ip,port:Number(d.port)||8728,user:d.user,pass:d.pass||'',name:d.name||d.ip}}
  else{const ip=String(b.ip||'').trim();if(!/^[A-Za-z0-9.\-]{1,100}$/.test(ip)){bad('The router address looks wrong');return true}
   const port=Number(b.port)||8728;if(port<1||port>65535){bad('The port looks wrong');return true}
   o={host:ip,port:port,user:String(b.user||''),pass:String(b.pass||''),name:''}}
  o.timeout=25000;
  // READ ONLY: print commands only
  mt.run(o,[['/ppp/secret/print'],['/ppp/active/print'],['/ppp/profile/print'],['/ip/pool/print']]).then(async r=>{
   let q=[];try{const rq=await mt.run(o,[['/queue/simple/print']]);q=rq[0].map(x=>({name:x.name||'',target:x.target||'',limit:x['max-limit']||''}))}catch(e){}
   const secrets=[];let skipped=0;
   r[0].forEach(s=>{const sv=String(s.service||'').toLowerCase();if(sv&&sv!=='pppoe'&&sv!=='any'){skipped++;return}if(!s.name)return;if(/^BillKora test/i.test(s.comment||''))return;
    secrets.push({name:s.name,password:s.password||'',profile:s.profile||'default',disabled:s.disabled==='true',comment:s.comment||''})});
   const active={};r[1].forEach(a=>{active[a.name]={ip:a.address||'',mac:a['caller-id']||''}});
   const profiles=r[2].map(p=>({name:p.name,pool:p['remote-address']||'',rate:p['rate-limit']||''}));
   const pools=r[3].map(p=>({name:p.name,ranges:p.ranges||''}));
   LAST={t:Date.now(),o:o,secrets:secrets,active:active,profiles:profiles,pools:pools,queues:q};
   const cnt={};secrets.forEach(s=>{cnt[s.profile]=(cnt[s.profile]||0)+1});
   ok({ok:true,users:secrets.length,online:secrets.filter(s=>active[s.name]).length,disabled:secrets.filter(s=>s.disabled).length,skipped:skipped,pools:pools.length,queues:q.length,
    profiles:Object.keys(cnt).map(n=>{const p=profiles.find(x=>x.name===n)||{};return{name:n,users:cnt[n],rate:p.rate||'',pool:p.pool||''}}).sort((x,y)=>y.users-x.users)});
  }).catch(e=>bad(e.message));
  return true;
 }
 if(col==='mtcommit'&&M==='POST'){
  b=b||{};const S=LAST;
  if(!S||Date.now()-S.t>1800000){bad('The scan is too old. Please scan again.');return true}
  const cy=parseInt(b.cycle,10);if(cy>0&&cy<=90)db.settings.cycleDays=cy;
  const cyc=parseInt(db.settings.cycleDays,10)>0?parseInt(db.settings.cycleDays,10):30;
  const t=fmt(new Date()),pr=b.prices||{};
  // software only: remember the router so the app can talk to it later
  let d=(db.netdevices||[]).find(x=>x.kind==='MikroTik'&&String(x.ip)===String(S.o.host));
  if(!d){d={id:uid('n'),name:S.o.name||('MikroTik '+S.o.host),kind:'MikroTik',method:'api',ip:S.o.host,port:String(S.o.port),user:S.o.user,pass:S.o.pass};db.netdevices=db.netdevices||[];db.netdevices.push(d)}
  const used={};S.secrets.forEach(s=>{used[s.profile]=1});
  let pa=0,pu=0;
  Object.keys(used).forEach(n=>{
   const pf=S.profiles.find(x=>x.name===n)||{name:n,pool:'',rate:''},price=Math.max(0,Number(pr[n])||0);
   const p=db.packages.find(x=>x.profile===n)||db.packages.find(x=>x.name===n);
   if(p){p.profile=n;if(pf.pool)p.pool=pf.pool;if(price>0)p.price=price;pu++}
   else{db.packages.push({id:uid('p'),name:n,speed:speed(pf.rate),price:price,desc:'Imported from MikroTik',profile:n,pool:pf.pool});pa++}
  });
  const pu2=c=>String(c.pppUser||c.username||'').toLowerCase();
  const mx=()=>Math.max(10457,...db.customers.map(c=>parseInt(String(c.cid).slice(3))||0))+1;
  const adm=String(db.settings.admin.user).toLowerCase();
  db.cmeta=db.cmeta||[];
  let added=0,skipped=0,conn=0,disc=0;
  S.secrets.forEach(s=>{
   const low=s.name.toLowerCase();
   if(db.customers.some(c=>pu2(c)===low||String(c.username).toLowerCase()===low)){skipped++;return}
   const cid='BK-'+mx(),pk=db.packages.find(p=>p.profile===s.profile)||db.packages[0],a=S.active[s.name]||{};
   const c={id:uid('c'),cid:cid,name:String(s.comment||s.name).slice(0,80),phone:'',email:'',address:'',nid:'',packageId:pk?pk.id:'',
    status:s.disabled?'disconnected':'active',username:low===adm?cid.toLowerCase():low,pass:H('123456'),pppUser:s.name,pppPass:s.password||'',
    mac:a.mac||'',ip:a.ip||'',joined:now(),usage:0,expiry:s.disabled?'':addDays(t,cyc),mtComment:s.comment||'',rProfile:s.profile};
   db.customers.push(c);added++;
   if(s.disabled)disc++;else if(S.active[s.name])conn++;else disc++;
   if(b.zone)db.cmeta.push({id:uid('m'),customerId:c.id,zone:String(b.zone),sub:'',type:'home'});
  });
  db.mtsnap={t:now(),router:S.o.host,pools:S.pools,profiles:S.profiles,queues:S.queues.slice(0,500)};
  save();LAST=null;
  ok({ok:true,added:added,skipped:skipped,packagesAdded:pa,packagesUpdated:pu,connected:conn,disconnected:disc,cycle:cyc});
  return true;
 }
 return false;
};