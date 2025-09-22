// mobile nav toggle
const nav = document.getElementById('main-nav');
const togg = document.getElementById('nav-toggle');
togg.addEventListener('click', ()=> nav.classList.toggle('open'));

// set year
document.getElementById('year').textContent = new Date().getFullYear();

// simple reveal on scroll
const observer = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting) e.target.classList.add('reveal');
  });
},{threshold:0.15});

document.querySelectorAll('section, .card, .hero-image').forEach(el=>{
  el.classList.add('pre-reveal');
  observer.observe(el);
});
