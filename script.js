const filterButtons = document.querySelectorAll(".filter-btn");
const productCards = document.querySelectorAll(".product-card");
const faqItems = document.querySelectorAll(".faq-item");
const revealItems = document.querySelectorAll(".section-reveal");
const contactForm = document.querySelector(".contact-form");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");

    productCards.forEach((card) => {
      const isMatch = filter === "all" || card.dataset.brand === filter;
      card.classList.toggle("is-hidden", !isMatch);
    });
  });
});

faqItems.forEach((item) => {
  const trigger = item.querySelector("button");

  trigger.addEventListener("click", () => {
    faqItems.forEach((faq) => {
      if (faq !== item) faq.classList.remove("is-open");
    });
    item.classList.toggle("is-open");
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

revealItems.forEach((item) => observer.observe(item));

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const button = contactForm.querySelector("button");
  const originalText = button.innerHTML;

  button.innerHTML = "Đã gửi yêu cầu";
  button.disabled = true;

  window.setTimeout(() => {
    button.innerHTML = originalText;
    button.disabled = false;
    contactForm.reset();
  }, 1800);
});
