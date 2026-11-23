// Make the process preview usable with the keyboard and on touch screens.
const stages = document.querySelectorAll('.stats [data-screen]');
function showStage(stage) {
  document.querySelectorAll('[data-shot]').forEach(image => image.classList.toggle('is-on', image.dataset.shot === stage));
}
for (const stage of stages) {
  stage.tabIndex = 0;
  stage.addEventListener('focus', () => showStage(stage.dataset.screen));
  stage.addEventListener('click', () => showStage(stage.dataset.screen));
  stage.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); showStage(stage.dataset.screen); } });
}
