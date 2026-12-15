// Opt into the motion layer only when the visitor allows motion. A timeout releases the page if the script never loads.
if (matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  document.documentElement.classList.add('motion');
  setTimeout(function () {
    if (!window.__zineReady) document.documentElement.classList.remove('motion');
  }, 4000);
}
