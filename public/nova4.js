/* BillKora NOVA 4 - route loading bar. Visual only. */
(function(){
var b=document.createElement('div');b.id='nvBar';document.body.appendChild(b);
window.addEventListener('hashchange',function(){b.className='';void b.offsetWidth;b.className='go';setTimeout(function(){b.className='go done'},520)});
})();