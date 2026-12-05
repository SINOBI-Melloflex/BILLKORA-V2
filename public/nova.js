/* BillKora NOVA - NOC topology visual. Visual only. */
(function(){
function ports(x,y,n,w,h,gap){var s='';for(var i=0;i<n;i++){s+='<rect x="'+(x+i*gap)+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="1" fill="#0b0e12" stroke="#566273" stroke-width=".6"/><rect x="'+(x+i*gap+1)+'" y="'+(y+1)+'" width="'+(w-2)+'" height="1.6" fill="'+(i%3===0?'#e8643c':'#3fd1c4')+'" opacity=".9"/>'}return s}
function lbl(x,y,t,a){return '<text x="'+x+'" y="'+y+'" text-anchor="'+(a||'middle')+'" font-size="11" font-weight="600" fill="#d4dae2" letter-spacing=".3">'+t+'</text>'}
function svg(rt,cu){
var s='<svg viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg" font-family="Bahnschrift,Segoe UI,Arial">'
+'<defs><linearGradient id="nvm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b4655"/><stop offset="1" stop-color="#171c23"/></linearGradient>'
+'<linearGradient id="nvc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f3b4a"/><stop offset="1" stop-color="#151a21"/></linearGradient>'
+'<filter id="nvg" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>'
+'<style>.fl{stroke-dasharray:5 11;animation:nvd 1.3s linear infinite}@keyframes nvd{to{stroke-dashoffset:-32}}.lg{animation:nvb 2.2s ease-in-out infinite}.lg2{animation:nvb 3.1s ease-in-out infinite}@keyframes nvb{50%{opacity:.3}}</style></defs>'
+'<text x="16" y="22" font-size="10" fill="#8f9aa8" letter-spacing="1.6">NETWORK TOPOLOGY</text><rect x="16" y="28" width="26" height="2" fill="#e8643c"/>';
var L=['M280 52 V109','M280 147 C280 190 110 176 110 214','M280 147 V223','M280 147 C280 190 450 176 450 214'];
L.forEach(function(d){s+='<path d="'+d+'" fill="none" stroke="#2a3441" stroke-width="4" stroke-linecap="round"/><path class="fl" d="'+d+'" fill="none" stroke="#3fd1c4" stroke-width="1.6" stroke-linecap="round" opacity=".85"/>'});
/* internet cloud */
s+='<g transform="translate(280,38)"><path d="M-34 12 C-52 12 -52 -9 -34 -11 C-34 -29 -4 -33 4 -17 C16 -29 43 -19 36 -3 C53 -3 53 13 34 12 Z" fill="url(#nvc)" stroke="#4a5666" stroke-width="1"/>'
+'<circle cx="0" cy="-3" r="11" fill="none" stroke="#3fd1c4" stroke-width=".9" opacity=".9"/><ellipse cx="0" cy="-3" rx="4.6" ry="11" fill="none" stroke="#3fd1c4" stroke-width=".7" opacity=".7"/><path d="M-11 -3H11M-9 -8H9M-9 2H9" stroke="#3fd1c4" stroke-width=".6" opacity=".6"/></g>'+lbl(325,40,'Internet','start');
/* core router */
s+='<g transform="translate(280,128)"><rect x="-64" y="-19" width="128" height="38" rx="7" fill="url(#nvm)" stroke="#4a5666"/><rect x="-62" y="-17" width="124" height="2" rx="1" fill="#ffffff" opacity=".12"/>'
+'<circle class="lg" cx="-50" cy="-7" r="2" fill="#3fd1c4" filter="url(#nvg)"/><circle class="lg2" cx="-50" cy="0" r="2" fill="#3fd1c4" filter="url(#nvg)"/><circle class="lg" cx="-50" cy="7" r="2" fill="#e8643c" filter="url(#nvg)"/>'
+'<text x="-24" y="-7" font-size="6.5" fill="#8f9aa8" letter-spacing="1.2">CORE ROUTER</text>'+ports(-24,-2,5,13,9,17)+'</g>'+lbl(352,132,'Core Router ('+rt+')','start');
/* OLT */
s+='<g transform="translate(110,238)"><rect x="-62" y="-24" width="124" height="48" rx="6" fill="url(#nvm)" stroke="#4a5666"/>';
for(var i=0;i<4;i++){var x=-56+i*29;s+='<rect x="'+x+'" y="-18" width="25" height="36" rx="3" fill="#10141a" stroke="#46515f" stroke-width=".8"/><circle class="'+(i%2?'lg2':'lg')+'" cx="'+(x+12.5)+'" cy="-12" r="1.8" fill="'+(i===3?'#e8643c':'#3fd1c4')+'" filter="url(#nvg)"/>'+ports(x+3,-4,2,8,6,10)+ports(x+3,6,2,8,6,10)}
s+='</g>'+lbl(110,282,'OLT / Customers '+cu);
/* switch */
s+='<g transform="translate(280,238)"><rect x="-64" y="-15" width="128" height="30" rx="5" fill="url(#nvm)" stroke="#4a5666"/><rect x="-62" y="-13" width="124" height="1.6" fill="#fff" opacity=".12"/>';
for(var k=0;k<12;k++){s+='<rect x="'+(-54+k*9)+'" y="-8" width="6" height="6" rx="1" fill="#0b0e12" stroke="#566273" stroke-width=".5"/><rect x="'+(-54+k*9)+'" y="2" width="6" height="6" rx="1" fill="#0b0e12" stroke="#566273" stroke-width=".5"/><circle class="'+(k%3?'lg':'lg2')+'" cx="'+(-51+k*9)+'" cy="-11" r="1" fill="#3fd1c4"/>'}
s+='</g>'+lbl(280,274,'Switch');
/* server */
s+='<g transform="translate(450,238)"><rect x="-56" y="-24" width="112" height="48" rx="6" fill="url(#nvm)" stroke="#4a5666"/>';
for(var j=0;j<3;j++){s+='<rect x="-48" y="'+(-17+j*12)+'" width="68" height="9" rx="2" fill="#0b0e12" stroke="#566273" stroke-width=".6"/><circle class="'+(j%2?'lg2':'lg')+'" cx="14" cy="'+(-12.5+j*12)+'" r="1.6" fill="'+(j===1?'#e8643c':'#3fd1c4')+'" filter="url(#nvg)"/>'}
s+='<path d="M30 -16H48M30 -10H48M30 -4H48M30 2H48M30 8H48" stroke="#566273" stroke-width="1.2" stroke-linecap="round"/><circle class="lg" cx="42" cy="15" r="2.2" fill="#3fd1c4" filter="url(#nvg)"/></g>'+lbl(450,282,'Server');
return s+'</svg>'}
function up(){var a=document.querySelectorAll('.pd-topo');for(var i=0;i<a.length;i++){var el=a[i];if(el.getAttribute('data-nv'))continue;var t=el.textContent||'',m1=t.match(/Core Router \((\d+)\)/),m2=t.match(/Customers (\d+)/);el.setAttribute('data-nv','1');el.innerHTML=svg(m1?m1[1]:'0',m2?m2[1]:'0')}}
new MutationObserver(up).observe(document.body,{childList:true,subtree:true});up();
})();