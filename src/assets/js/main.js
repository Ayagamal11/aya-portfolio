(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Project filters
  const chips = document.querySelectorAll("[data-filter]");
  const cards = document.querySelectorAll(".card[data-cats]");
  chips.forEach((chip) =>
    chip.addEventListener("click", () => {
      const f = chip.dataset.filter;
      chips.forEach((c) => c.setAttribute("aria-pressed", c === chip ? "true" : "false"));
      cards.forEach((card) => {
        card.hidden = f !== "all" && !card.dataset.cats.split(" ").includes(f);
      });
    })
  );

  if (reduce) return;

  // Hero arch: banners fade one after another
  document.querySelectorAll("[data-slides]").forEach((arch) => {
    const slides = arch.querySelectorAll(".slide");
    let i = 0;
    if (slides.length > 1)
      setInterval(() => {
        slides[i].classList.remove("on");
        i = (i + 1) % slides.length;
        slides[i].classList.add("on");
      }, 2600);
  });

  // Rotating word in the headline
  document.querySelectorAll("[data-words]").forEach((el) => {
    const words = el.dataset.words.split("|");
    let i = 0;
    setInterval(() => {
      i = (i + 1) % words.length;
      el.textContent = words[i];
      el.classList.remove("word");
      void el.offsetWidth;
      el.classList.add("word");
    }, 2400);
  });

  const fine = matchMedia("(pointer: fine)").matches;
  if (!fine) return;

  // 3D tilt on the arch
  document.querySelectorAll("[data-tilt]").forEach((el) => {
    const wrap = el.parentElement;
    wrap.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
    });
    wrap.addEventListener("mouseleave", () => (el.style.transform = ""));
  });

  // Cursor image trail in the hero
  const hero = document.querySelector("[data-trail]");
  if (hero) {
    const imgs = hero.querySelectorAll(".trail");
    let last = null, k = 0;
    hero.addEventListener("mousemove", (e) => {
      const r = hero.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      if (last && Math.hypot(x - last.x, y - last.y) < 120) return;
      last = { x, y };
      const img = imgs[k++ % imgs.length];
      img.style.left = x - 75 + "px";
      img.style.top = y - 100 + "px";
      img.style.setProperty("--r", (k % 2 ? -8 : 8) + "deg");
      img.classList.remove("go");
      void img.offsetWidth;
      img.classList.add("go");
    });
  }
})();
