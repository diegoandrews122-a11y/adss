document.addEventListener("DOMContentLoaded", () => {
  const photos = window.ALBUM_PHOTOS || [];
  if (!photos.length) return;
  const leftImg = document.getElementById("left-image");
  const rightImg = document.getElementById("right-image");
  const leftCaption = document.getElementById("left-caption");
  const rightCaption = document.getElementById("right-caption");
  const flip = document.getElementById("page-flip");
  const book = document.getElementById("open-book");
  let spread = 0, busy = false;
  const total = Math.ceil(photos.length / 2);
  const pad = n => String(n).padStart(2, "0");

  function fillPage(side, photo, number) {
    const img = side === "left" ? leftImg : rightImg;
    const cap = side === "left" ? leftCaption : rightCaption;
    const num = document.getElementById(side + "-number");
    if (photo) {
      img.src = window.STATIC_IMAGE_ROOT + photo.file;
      img.alt = photo.caption;
      img.style.visibility = "visible";
      cap.textContent = photo.caption;
      cap.style.visibility = "visible";
    } else {
      img.removeAttribute("src");
      img.alt = "";
      img.style.visibility = "hidden";
      cap.textContent = "";
      cap.style.visibility = "hidden";
    }
    num.textContent = photo ? pad(number) : "";
  }
  function render() {
    const first = spread * 2;
    fillPage("left", photos[first], first + 1);
    fillPage("right", photos[first + 1], first + 2);
    document.getElementById("page-count").textContent = `PÁGINAS ${pad(first+1)}–${pad(Math.min(first+2, photos.length))}`;
    document.getElementById("spread-count").textContent = `${spread+1} de ${total}`;
    document.getElementById("prev-photo").disabled = spread === 0 || busy;
    document.getElementById("next-photo").disabled = spread === total-1 || busy;
  }
  function turn(direction) {
    if (busy) return;
    const next = spread + direction;
    if (next < 0 || next >= total) return;
    busy = true;
    document.getElementById("prev-photo").disabled = true;
    document.getElementById("next-photo").disabled = true;
    flip.className = "page-flip " + (direction > 0 ? "flip-forward" : "flip-back");
    flip.style.display = "block";
    window.setTimeout(() => {
      spread = next;
      render();
      flip.className = "page-flip";
      flip.style.display = "none";
      busy = false;
      render();
    }, 560);
  }
  document.getElementById("prev-photo").addEventListener("click", () => turn(-1));
  document.getElementById("next-photo").addEventListener("click", () => turn(1));
  document.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft") turn(-1);
    if (e.key === "ArrowRight") turn(1);
  });
  let touchStartX = null;
  book.addEventListener("touchstart", e => { touchStartX = e.changedTouches[0].clientX; }, {passive:true});
  book.addEventListener("touchend", e => {
    if (touchStartX === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 45) turn(dx < 0 ? 1 : -1);
    touchStartX = null;
  }, {passive:true});
  render();
});
