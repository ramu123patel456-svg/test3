(() => {
  const enter = document.getElementById("enterButton");
  const welcome = document.getElementById("welcome");
  const back = document.getElementById("backToTop");
  const sound = document.getElementById("soundToggle");

  enter?.addEventListener("click", () => {
    welcome?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  back?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Audio is intentionally not autoplayed. Phase 2 can add a local music file.
  sound?.addEventListener("click", () => {
    sound.classList.toggle("active");
    const active = sound.classList.contains("active");
    sound.setAttribute("aria-label", active ? "Ambient sound unavailable until music is added" : "Toggle ambient sound");
    sound.title = active ? "No music file added yet" : "Ambient sound";
    sound.classList.remove("active");
  });

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: .12 });
  document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));
})();
