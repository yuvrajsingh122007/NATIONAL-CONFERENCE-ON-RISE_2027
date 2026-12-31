// Dates are edited in index.html (data-start and data-end on #countdown)
// (() => {
//   const el = document.getElementById('countdown');
//   const start = Date.parse(el.dataset.start), end = Date.parse(el.dataset.end);
//   function tick() {
//     const now = Date.now(), left = start - now;
//     el.hidden = now >= end;           // nothing is shown after the event
//     if (left <= 0) { el.textContent = 'The conference is under way.'; return; }
//     const d = Math.floor(left / 864e5), h = Math.floor(left / 36e5) % 24, m = Math.floor(left / 6e4) % 60;
//     el.textContent = `Starts in ${d} days, ${h} hours, ${m} minutes`;
//   }
//   tick(); setInterval(tick, 30000);
// })();

// Dates are edited in index.html (data-start and data-end on #countdown)
(() => {
  const el = document.getElementById('countdown');
  const start = Date.parse(el.dataset.start), end = Date.parse(el.dataset.end);
  function tick() {
    const now = Date.now(), left = start - now;
    el.hidden = now >= end;           // nothing is shown after the event
    if (left <= 0) { el.textContent = 'The conference is under way.'; return; }
    const d = Math.floor(left / 864e5),
          h = Math.floor(left / 36e5) % 24,
          m = Math.floor(left / 6e4) % 60,
          s = Math.floor(left / 1000) % 60;
    el.textContent = `Starts in ${d} days, ${h} hours, ${m} minutes, ${s} seconds`;
  }
  tick();
  setInterval(tick, 1000);            // update every second
})();
