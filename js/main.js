(() => {
  const loader = document.getElementById("loader");
  const finishLoading = () => {
    window.setTimeout(() => loader?.classList.add("done"), 450);
    document.querySelectorAll(".hero .reveal").forEach((el, i) => {
      window.setTimeout(() => el.classList.add("visible"), 650 + i * 130);
    });
  };
  if (document.readyState === "complete") finishLoading();
  else window.addEventListener("load", finishLoading, { once: true });
})();
