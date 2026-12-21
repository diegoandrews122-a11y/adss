document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");
  if (toggle && nav) toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  const musicButton = document.getElementById("music-toggle");
  const musicState = document.getElementById("music-state");
  const audio = document.getElementById("site-audio");
  if (musicButton && musicState && audio) {
    audio.src = "/static/audio/eu-voce-o-mar-e-ela.mp3";
    audio.addEventListener("play", () => { musicState.textContent = "· tocando"; });
    audio.addEventListener("pause", () => { musicState.textContent = "· pausada"; });
    audio.addEventListener("ended", () => { musicState.textContent = "· finalizada"; });
    musicButton.addEventListener("click", async () => {
      try {
        if (audio.paused) {
          await audio.play();
        } else {
          audio.pause();
        }
      } catch (error) {
        musicState.textContent = "· não foi possível reproduzir";
        console.error("Falha ao reproduzir a música:", error);
      }
    });
  }
});
