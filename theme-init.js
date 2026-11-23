document.documentElement.classList.add('js');
// Keep the page visible if an animation module cannot initialize.
window.setTimeout(() => { if (!document.querySelector('.rv.is-in, .rv-done')) document.documentElement.classList.remove('js'); }, 5000);
