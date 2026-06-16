const carousel = document.querySelector('.carousel');
const slides = document.querySelectorAll('.slide');
const controlLinks = document.querySelectorAll('.controls a');
const dishName = document.getElementById('dishName');
const dishPrice = document.getElementById('dishPrice');
let rotationStep = 0;
let activeIndex = 1;
let intervalId;

function setDish(index){
  const slide = slides[index - 1];
  dishName.textContent = slide.dataset.name;
  dishPrice.textContent = slide.dataset.price;
}

function activateSlide(index){
  document.querySelector('.slide.active')?.classList.remove('active');
  document.querySelector(`.slide:nth-child(${index})`)?.classList.add('active');
  document.querySelector('.controls a.active')?.classList.remove('active');
  document.querySelector(`.controls a:nth-child(${index})`)?.classList.add('active');
  setDish(index);
}

function startSlider(){
  intervalId = setInterval(() => {
    rotationStep += 1;
    activeIndex = activeIndex === 4 ? 1 : activeIndex + 1;
    carousel.style.rotate = `-${rotationStep * 90}deg`;
    activateSlide(activeIndex);
  }, 3600);
}

startSlider();

controlLinks.forEach(control => {
  control.addEventListener('click', e => {
    e.preventDefault();
    clearInterval(intervalId);
    const index = Number(control.dataset.index);
    rotationStep += index - activeIndex;
    activeIndex = index;
    carousel.style.rotate = `-${rotationStep * 90}deg`;
    activateSlide(index);
    startSlider();
  });
});

carousel.addEventListener('mouseenter', () => clearInterval(intervalId));
carousel.addEventListener('mouseleave', startSlider);

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting) entry.target.classList.add('show');
  });
},{threshold:.14});

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

const navItems = document.querySelectorAll('.timeline-nav a');
const storyPanels = document.querySelectorAll('.story-panel');
const storyObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      navItems.forEach(a => a.classList.remove('active'));
      document.querySelector(`.timeline-nav a[href="#${entry.target.id}"]`)?.classList.add('active');
    }
  });
},{threshold:.5});

storyPanels.forEach(panel => storyObserver.observe(panel));

navItems.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    document.querySelector(link.getAttribute('href'))?.scrollIntoView({behavior:'smooth', block:'center'});
  });
});

const glow = document.querySelector('.cursor-glow');
window.addEventListener('pointermove', e => {
  glow.style.left = `${e.clientX}px`;
  glow.style.top = `${e.clientY}px`;
});
