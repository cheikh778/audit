const btn = document.getElementById('switchTheme');
const moon = document.getElementById('icon-moon');
const sun = document.getElementById('icon-sun');

// Classe sur <body> pour le mode sombre
function setTheme(isDark) {
  document.body.classList.toggle('dark-theme', isDark);
  moon.style.display = isDark ? "none" : "inline";
  sun.style.display = isDark ? "inline" : "none";
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
}

// bouton switch
btn.addEventListener('click', () => {
  setTheme(!document.body.classList.contains('dark-theme'));
});

// On applique le thème au chargement selon la préférence
window.onload = () => {
  const pref = localStorage.getItem('theme');
  setTheme(pref === 'dark');
}
