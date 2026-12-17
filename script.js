(function(){
if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var els=document.querySelectorAll('.card,.article,.band,.banner,h2.t,.sub');
var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){var t=x.target;t.classList.add('in');io.unobserve(t);setTimeout(function(){t.style.transitionDelay=''},1600)}})},{threshold:.12});
els.forEach(function(e){e.classList.add('reveal');e.style.transitionDelay=(Array.prototype.indexOf.call(e.parentNode.children,e)%4*90)+'ms';io.observe(e)});
})();
