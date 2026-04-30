const slider = document.getElementById('certificates-container');
const leftBtn = document.getElementById('leftBtn');
const rightBtn = document.getElementById('rightBtn');

let speed = 0.5;
let paused = false;

// ✅ Clone only once
if (!slider.classList.contains('cloned')) {
  const items = Array.from(slider.children);
  items.forEach(item => {
    const clone = item.cloneNode(true);
    slider.appendChild(clone);
  });
  slider.classList.add('cloned');
}

// ✅ Auto scroll
function autoScroll() {
  if (!paused) {
    slider.scrollLeft += speed;

    if (slider.scrollLeft >= slider.scrollWidth / 2) {
      slider.scrollLeft = 0;
    }
  }
  requestAnimationFrame(autoScroll);
}
autoScroll();

// ✅ Pause on hover
slider.addEventListener('mouseenter', () => paused = true);
slider.addEventListener('mouseleave', () => paused = false);

// ✅ Buttons
leftBtn.addEventListener('click', () => {
  slider.scrollBy({ left: -300, behavior: 'smooth' });
});

rightBtn.addEventListener('click', () => {
  slider.scrollBy({ left: 300, behavior: 'smooth' });
});

// ✅ Drag scroll (mouse)
let isDown = false;
let startX;
let scrollLeft;

slider.addEventListener('mousedown', (e) => {
  isDown = true;
  startX = e.pageX - slider.offsetLeft;
  scrollLeft = slider.scrollLeft;
});

slider.addEventListener('mouseleave', () => isDown = false);
slider.addEventListener('mouseup', () => isDown = false);

slider.addEventListener('mousemove', (e) => {
  if (!isDown) return;
  e.preventDefault();
  const x = e.pageX - slider.offsetLeft;
  const walk = (x - startX) * 1.5;
  slider.scrollLeft = scrollLeft - walk;
});