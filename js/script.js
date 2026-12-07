(() => {
  const backToTop = document.querySelector(".back-to-top-floating");
  const sectionLinks = Array.from(
    document.querySelectorAll('.view-switcher a[href^="#"]')
  );
  const sectionIds = new Set(
    sectionLinks.map((link) => link.getAttribute("href").slice(1))
  );
  const sections = Array.from(sectionIds)
    .map((id) => document.getElementById(id))
    .filter((section) => section && !section.hidden);

  const setCurrentSection = (id) => {
    sectionLinks.forEach((link) => {
      if (link.getAttribute("href") === `#${id}`) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });

  };

  sectionLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const id = link.getAttribute("href").slice(1);
      setCurrentSection(id);
    });
  });

  document.querySelectorAll('a[href="#top"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      history.replaceState(null, "", location.pathname + location.search);
    });
  });

  const setSectionFromHash = () => {
    const id = decodeURIComponent(location.hash.slice(1));
    const target = document.getElementById(id);
    setCurrentSection(sectionIds.has(id) && target && !target.hidden ? id : "home");
  };

  window.addEventListener("hashchange", setSectionFromHash);
  window.addEventListener("popstate", setSectionFromHash);
  setSectionFromHash();

  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setCurrentSection(visible.target.id);
      },
      { rootMargin: "-18% 0px -65% 0px", threshold: [0, 0.1, 0.25, 0.5] }
    );
    sections.forEach((section) => sectionObserver.observe(section));
  }

  const updateScroll = () => {
    backToTop.classList.toggle("is-visible", window.scrollY > 550);
  };
  updateScroll();
  window.addEventListener("scroll", updateScroll, { passive: true });

  const faqItems = Array.from(document.querySelectorAll(".faq-item"));
  faqItems.forEach((item) => {
    item.addEventListener("toggle", () => {
      if (!item.open) return;
      faqItems.forEach((other) => {
        if (other !== item) other.open = false;
      });
    });
  });
})();
