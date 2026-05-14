document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".room-card");
  cards.forEach(card => {
    card.addEventListener("click", () => {
      alert(`You selected: ${card.querySelector("h3").textContent}`);
    });
  });
});
