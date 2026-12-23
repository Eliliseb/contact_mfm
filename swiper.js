const grenouille = document.getElementById('grenouille');
const crapaud = document.getElementById('crapaud');
const imgGrenouille = document.querySelector('#grenouille img');
const imgCrapaud = document.querySelector('#crapaud img');
const swiper = document.getElementById('swiper');

crapaud.classList.add('active');

grenouille.addEventListener('click', () => {
swiper.classList.add('activeswiper');
grenouille.classList.add('active');
crapaud.classList.remove('active');

imgCrapaud.src = "img/crapaud-black.svg";
imgGrenouille.src = "img/grenouille-white.svg";


});

crapaud.addEventListener('click', () => {
swiper.classList.remove('activeswiper');
crapaud.classList.add('active');
grenouille.classList.remove('active');

imgCrapaud.src = "img/crapaud.svg";
imgGrenouille.src = "img/grenouille.svg";
});
