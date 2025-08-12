const acceptBtn = document.getElementById("accept");
const declineBtn = document.getElementById("decline");
const message = document.getElementById("message");
const container = document.querySelector(".container");

acceptBtn.addEventListener("click", () => {
  message.textContent =
    "🎉 Parabéns pela escolha! Leonardo te buscará às 20:00 no sábado! 💕";
  document.querySelector(".buttons").style.display = "none";
});

declineBtn.addEventListener("mouseover", () => {
  const maxX = window.innerWidth - declineBtn.offsetWidth;
  const maxY = window.innerHeight - declineBtn.offsetHeight;

  const randomX = Math.floor(Math.random() * maxX);
  const randomY = Math.floor(Math.random() * maxY);

  declineBtn.style.position = "absolute";
  declineBtn.style.left = `${randomX}px`;
  declineBtn.style.top = `${randomY}px`;
});