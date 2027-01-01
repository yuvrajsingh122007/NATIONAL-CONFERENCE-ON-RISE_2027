// Carousel (auto-advance, buttons, native swipe) and lightbox
(() => {
  const box = document.createElement('dialog');
  box.className = 'lightbox';
  box.setAttribute('aria-label', 'Full screen photograph');
  box.innerHTML = '<button type="button" autofocus>&times; Close</button><img alt="">';
  document.body.append(box);
  const big = box.querySelector('img');
  box.onclick = () => box.close();      // click anywhere (or press Escape) to close

  document.querySelectorAll('.shot').forEach(shot => shot.onclick = () => {
    const img = shot.querySelector('img');
    big.src = img.src; big.alt = img.alt;
    box.showModal();
  });

  const car = document.querySelector('.carousel');
  if (!car) return;
  const track = car.querySelector('.track');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  let hover = false, touched = 0;
  function move(dir) {
    const step = track.querySelector('figure').offsetWidth + 16;
    const max = track.scrollWidth - track.clientWidth;
    let x = track.scrollLeft + dir * step;
    if (dir > 0 && track.scrollLeft >= max - 5) x = 0;
    if (dir < 0 && track.scrollLeft <= 5) x = max;
    track.scrollTo({ left: x, behavior: still.matches ? 'auto' : 'smooth' });
  }
  car.querySelector('.prev').onclick = () => move(-1);
  car.querySelector('.next').onclick = () => move(1);
  car.onmouseenter = () => hover = true;
  car.onmouseleave = () => hover = false;
  track.addEventListener('touchstart', () => touched = Date.now(), { passive: true });
  setInterval(() => {
    if (!hover && !still.matches && !box.open && !car.contains(document.activeElement) && Date.now() - touched > 8000) move(1);
  }, 4500);
})();