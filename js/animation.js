function observeListingCards() {
  const cards = document.querySelectorAll(".listing-card");
  if (!cards.length) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
    cards.forEach((card) => card.classList.add("is-visible"));
    return;
  }

  cards.forEach((card, idx) => {
    card.classList.add("reveal-init");
    card.style.setProperty("--reveal-delay", `${Math.min(idx % 3, 2) * 70}ms`);
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.08,
      rootMargin: "0px 0px -24px 0px"
    }
  );

  cards.forEach((card) => observer.observe(card));
}