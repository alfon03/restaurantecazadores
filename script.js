const photos=[["assets/brasa.webp", "A la brasa · Carnes de la casa"], ["assets/chipirones-nuevo.webp", "De la mar · Chipirones a la plancha"], ["assets/costillar.webp", "Sugerencias · Costillar"], ["assets/caldereta.webp", "Especialidades · Calderetas de caza"], ["assets/croquetas-nuevas.webp", "Para compartir · Croquetas"], ["assets/langostinos.webp", "De la mar · Langostinos al ajillo"]];
let n=0;
function slide(d){n=(n+d+photos.length)%photos.length;
const el=document.getElementById('hero-img');
el.src=photos[n][0];
el.alt=photos[n][1];
document.getElementById('hero-cap').textContent=String(n+1).padStart(2,'0')+' / '+photos[n][1]}document.getElementById('prev').onclick=()=>slide(-1);
document.getElementById('next').onclick=()=>slide(1);
document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.tabs button').forEach(x=>{x.classList.toggle('active',x===b);
x.setAttribute('aria-pressed',String(x===b))});
document.querySelectorAll('.menu-group').forEach(g=>g.classList.toggle('hidden',b.dataset.filter!=='all'&&g.dataset.category!==b.dataset.filter))});
const ham=document.querySelector('.hamb'),nav=document.querySelector('.links');
ham.onclick=()=>{const v=nav.classList.toggle('open');
ham.setAttribute('aria-expanded',v)};
nav.querySelectorAll('a').forEach(a=>a.onclick=()=>{nav.classList.remove('open');
ham.setAttribute('aria-expanded','false')});
const lb=document.querySelector('.lightbox');
let last;
function closeLB(){lb.classList.remove('open');
if(last)last.focus()}document.querySelectorAll('.gallery button').forEach(b=>b.onclick=()=>{last=b;
lb.querySelector('img').src=b.querySelector('img').src;
lb.querySelector('img').alt=b.querySelector('img').alt;
lb.classList.add('open');
lb.querySelector('button').focus()});
lb.querySelector('button').onclick=closeLB;
lb.onclick=e=>{if(e.target===lb)closeLB()};
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeLB()});
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const ob=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');
ob.unobserve(e.target)}}),{threshold:.08});
document.querySelectorAll('.food-card,.story,.quote').forEach(el=>{el.classList.add('reveal');
ob.observe(el)})}
// Accessible controls and a gentle image transition.
const heroImage = document.getElementById('hero-img');

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (!reducedMotion.matches && heroImage.animate) {
  const oldSlide = slide;

  slide = function(direction) { oldSlide(direction);
 heroImage.animate([{opacity:.55},{opacity:1}], {duration:420,easing:'ease-out'});
 };

}
document.querySelectorAll('.tabs button').forEach(button=>button.setAttribute('aria-pressed',String(button.classList.contains('active'))));


// Only switch from the offline SVGs once the Google font has loaded.
if (document.fonts && document.fonts.load) {
  document.fonts.load('24px "Material Symbols Outlined"', 'menu').then(faces => {
    if (faces.length && faces.every(face => face.status === 'loaded')) document.documentElement.classList.add('material-ready');
  }).catch(() => {});
}
// Keep the mobile menu control's accessible name in sync.
const menuStateObserver = new MutationObserver(() => {
  ham.setAttribute('aria-label', ham.getAttribute('aria-expanded') === 'true' ? 'Cerrar menú' : 'Abrir menú');
});
menuStateObserver.observe(ham, {attributes:true, attributeFilter:['aria-expanded']});
