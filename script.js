const music = new Audio("golden-brown.mp3");

music.loop = true;
music.volume = 0.5;

document.addEventListener("click", () => {
  music.play().catch(() => {});
}, { once: true });
