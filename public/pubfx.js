(function(){
function q(s){return document.querySelector(s)}
var h=q('.hero');
if(h){var set=h.style.minHeight?['n04','n09','n14']:['n14','n07','n04','n09'],b=document.createElement('div');b.className='bg';
 b.innerHTML=set.map(function(n,i){return '<i'+(i?'':' class="on"')+' style="background-image:url(images/'+n+'.jpg)"></i>'}).join('');h.prepend(b);
 var k=0,s=b.children;if(!matchMedia('(prefers-reduced-motion:reduce)').matches)setInterval(function(){s[k].classList.remove('on');k=(k+1)%s.length;s[k].classList.add('on')},6000)}
function mosaic(list){return '<div class="mos">'+list.map(function(x){return '<figure><img loading="lazy" src="images/'+x[0]+'.jpg" alt="'+x[1]+'"><figcaption>'+x[1]+'</figcaption></figure>'}).join('')+'</div>'}
var f=q('.feat');
if(f){var g=document.createElement('section');g.className='gal';g.innerHTML='<h2>Behind your connection</h2>'+mosaic([['n07','Careful cabling'],['n01','Network monitoring'],['n14','Fast switching'],['n04','On-site checks'],['n09','Technical support']]);f.after(g)}
var p=q('.photos');
if(p)p.outerHTML=mosaic([['technician','Installation'],['server-room','Server care'],['n05','Maintenance'],['n03','Operations'],['n08','Network watch']]);
var r=q('.reg .l img');if(r)r.src='images/n14.jpg';
})();