(function () {
  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.querySelector("#nav-menu");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navMenu.addEventListener("click", (event) => {
      if (event.target instanceof HTMLAnchorElement) {
        navMenu.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  const emberField = document.querySelector("#ember-field");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (emberField && !reduceMotion) {
    const emberCount = window.innerWidth < 720 ? 10 : 18;
    const fragment = document.createDocumentFragment();

    for (let index = 0; index < emberCount; index += 1) {
      const ember = document.createElement("span");
      ember.className = "ember";
      ember.style.left = `${Math.random() * 100}%`;
      ember.style.setProperty("--size", `${Math.random() * 3 + 2}px`);
      ember.style.setProperty("--duration", `${Math.random() * 9 + 11}s`);
      ember.style.setProperty("--delay", `${Math.random() * -18}s`);
      ember.style.setProperty("--drift", `${Math.random() * 120 - 60}px`);
      fragment.appendChild(ember);
    }

    emberField.appendChild(fragment);
  }
})();
