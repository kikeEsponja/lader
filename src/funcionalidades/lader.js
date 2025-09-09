const inst = document.getElementById('inst');
const instRec = document.getElementById('inst_rec');
inst.addEventListener('click', () => {
    window.location.href = '#inst_rec';
    instRec.scrollIntoView({ behavior: 'smooth', block: 'center' });
    instRec.classList.add('brinca');
    setTimeout(() =>{
        instRec.classList.remove('brinca');
    }, 800);
});

const ecom = document.getElementById('ecom');
const ecomRec = document.getElementById('ecom_rec');
ecom.addEventListener('click', () => {
    window.location.href = '#ecom_rec';
    ecomRec.scrollIntoView({ behavior: 'smooth', block: 'center' });
    ecomRec.classList.add('brinca');
    setTimeout(() =>{
        ecomRec.classList.remove('brinca');
    }, 800);
});

const land = document.getElementById('land');
const landRec = document.getElementById('land_rec');
land.addEventListener('click', () => {
    window.location.href = '#land_rec';
    landRec.scrollIntoView({ behavior: 'smooth', block: 'center' });
    landRec.classList.add('brinca');
    setTimeout(() =>{
        landRec.classList.remove('brinca');
    }, 800);
});

const learn = document.getElementById('learn');
const learnRec = document.getElementById('learn_rec');
learn.addEventListener('click', () => {
    window.location.href = '#learn_rec';
    learnRec.scrollIntoView({ behavior: 'smooth', block: 'center' });
    learnRec.classList.add('brinca');
    setTimeout(() =>{
        learnRec.classList.remove('brinca');
    }, 800);
});

const arriba = document.getElementById('arriba');
arriba.addEventListener('click', () => {
    window.location.href = '#top';
});

const fondos = ["url('src/imagen/bg_2.webp')", "url('src/imagen/bg_1.jpg')", "url('src/imagen/hero_4.jpg')", "url('src/imagen/bg_3.webp')", "url('src/imagen/bg_4.jpg')", "url('src/imagen/bg_5.webp')", "url('src/imagen/bg_6.jpg')", "url('src/imagen/bg_7.webp')", "url('src/imagen/LOGOTIPO-LADER-19.png')"];

const servicios = document.querySelectorAll('.servicios');

servicios.forEach((div, i) => {
    div.style.backgroundImage = fondos[i % fondos.length];
    div.style.backgroundSize = 'cover';
    div.style.backgroundPosition = 'center';
    div.style.color = '#fff';
});

document.addEventListener('DOMContentLoaded', () => {
  ScrollReveal().reveal('.servicios', {delay: 500});
  /*ScrollReveal().reveal('.card-container .card', {duration: 1000, origin: 'right', distance: '100px', interval: 200});
  ScrollReveal().reveal('.carrusel', {delay: 500});
  ScrollReveal().reveal('.formulario', {delay: 500});*/
  ScrollReveal().reveal('footer', {delay: 500});
});

document.addEventListener('DOMContentLoaded', () => {
  gsap.from('.logo', { opacity:0, y: -50, duration: 1, ease: 'bounce'});
  gsap.from('h1', { opacity:0, x: -100, duration: 1.5, delay: 0.5});
  gsap.from('h2', { opacity:0, x: -100, duration: 1.5, delay: 0.5});
});