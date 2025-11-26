function getParticlesColor() {
  return document.body.classList.contains('dark-theme')
    ? [ "#ffd700", "#fffbe4", "#bfa431" ]
    : [ "#4268A0", "#ffd700", "#f5b301" ];
}
function setupParticles() {
    tsParticles.load("particles-js", {
        fullScreen: { enable: false },
        background: { color: { value: "transparent" } },
        particles: {
            number: { value: 35, density: { enable: true, area: 800 } },
            color: { value: getParticlesColor() },
            shape: { type: "circle" },
            opacity: { value: 0.22, random: true },
            size: { value: 4, random: true },
            move: {
              enable: true,
              speed: 1.2,
              direction: "none",
              outModes: "bounce"
            },
            links: {
              enable: true,
              distance: 120,
              color: "#ffd700",
              opacity: 0.18,
              width: 1
            }
        },
        interactivity: {
            events: { onHover: { enable: false }, onClick: { enable: false } }
        },
        detectRetina: true
    });
    document.getElementById("particles-js").style.zIndex = "0";
}
// Initialisation au chargement
window.addEventListener("DOMContentLoaded", setupParticles);
// Mise à jour lors du switch de theme
window.addEventListener("storage", setupParticles);
document.getElementById('switchTheme').addEventListener('click', () =>
    setTimeout(setupParticles, 400) // Attente pour laisser le thème se mettre à jour
);
