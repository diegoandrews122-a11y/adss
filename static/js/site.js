document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");
  if (toggle && nav) toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  const musicButton = document.getElementById("music-toggle");
  if (musicButton) musicButton.addEventListener("click", () => {
    const state = document.getElementById("music-state");
    state.textContent = "· adicione seu áudio em static/audio e configure no projeto";
    musicButton.setAttribute("aria-label", "A música ainda precisa ser configurada");
  });
});