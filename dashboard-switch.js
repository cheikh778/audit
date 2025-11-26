const btnDash = document.getElementById('switchThemeDash');
const moonDash = document.getElementById('icon-moon-dash');
const sunDash = document.getElementById('icon-sun-dash');
function setThemeDash(isDark) {
  document.body.classList.toggle('dark-theme', isDark);
  moonDash.style.display = isDark ? "none" : "inline";
  sunDash.style.display = isDark ? "inline" : "none";
  localStorage.setItem('theme-dash', isDark ? 'dark' : 'light');
}
btnDash.addEventListener('click', ()=>setThemeDash(!document.body.classList.contains('dark-theme')));
window.onload = () => setThemeDash(localStorage.getItem('theme-dash') === 'dark');
