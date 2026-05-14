// Book Now button → go to Contact page
document.getElementById("bookNowBtn").addEventListener("click", () => {
  window.location.href = "contact.html";
});

// Scroll reveal animation
window.addEventListener("scroll", () => {
  document.querySelectorAll(".card").forEach(card => {
    let pos = card.getBoundingClientRect().top;
    if (pos < window.innerHeight - 100) {
      card.style.opacity = 1;
      card.style.transform = "translateY(0)";
      card.style.transition = "all 1s ease";
    }
  });
});
