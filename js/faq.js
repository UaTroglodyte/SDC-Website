document.querySelectorAll(".faq-toggle").forEach(btn => {
  btn.addEventListener("click", () => {
    const answer = btn.nextElementSibling;
    const isOpen = answer.classList.toggle("open");
    btn.classList.toggle("open", isOpen);
  });
});