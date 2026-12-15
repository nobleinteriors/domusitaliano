(function(){
var $=function(s,c){return(c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var tg=$('.nav-toggle'),nav=$('#nav');
tg.addEventListener('click',function(){var o=nav.classList.toggle('open');tg.classList.toggle('open',o);tg.setAttribute('aria-expanded',o)});
$$('#nav a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');tg.classList.remove('open');tg.setAttribute('aria-expanded',false)})});
var tabs=$$('.tab'),items=$$('.item');
tabs.forEach(function(t){t.addEventListener('click',function(){tabs.forEach(function(x){x.classList.remove('is-active')});t.classList.add('is-active');var f=t.dataset.filter;items.forEach(function(i){i.hidden=!(f==='all'||i.dataset.cat===f)})})});
var lb=$('#lightbox'),lbi=$('img',lb),cap=$('.lb-cap',lb),cur=0,list=[];
function vis(){return items.filter(function(i){return!i.hidden}).map(function(i){return $('a',i)})}
function open(n){cur=(n+list.length)%list.length;lbi.src=list[cur].getAttribute('href');lbi.alt=$('img',list[cur]).alt;cap.textContent=list[cur].dataset.caption;lb.hidden=false;document.body.style.overflow='hidden'}
function close(){lb.hidden=true;lbi.removeAttribute('src');document.body.style.overflow=''}
$('#grid').addEventListener('click',function(e){var a=e.target.closest('a');if(!a)return;e.preventDefault();list=vis();open(list.indexOf(a))});
$('.lb-close',lb).onclick=close;$('.lb-prev',lb).onclick=function(){open(cur-1)};$('.lb-next',lb).onclick=function(){open(cur+1)};
lb.addEventListener('click',function(e){if(e.target===lb)close()});
document.addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')open(cur-1);if(e.key==='ArrowRight')open(cur+1)});
var f=$('#enquiry'),note=$('#form-note');
f.addEventListener('submit',function(e){e.preventDefault();var d=new FormData(f),n=(d.get('name')||'').trim(),p=(d.get('phone')||'').trim(),ok=true;
['name','phone'].forEach(function(k){var el=f.elements[k];var bad=!(d.get(k)||'').trim();el.classList.toggle('err',bad);if(bad)ok=false});
if(!ok){note.textContent='Please add your name and phone number.';return}
var m="Hi Domus Italiano, I'd like to book a consultation.\nName: "+n+"\nPhone: "+p+((d.get('area')||'').trim()?"\nArea: "+d.get('area').trim():'')+((d.get('message')||'').trim()?"\nMessage: "+d.get('message').trim():'');
note.textContent='Opening WhatsApp...';window.open('https://wa.me/919600113324?text='+encodeURIComponent(m),'_blank','noopener')});
})();
