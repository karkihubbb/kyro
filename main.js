const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealTargets = document.querySelectorAll(".intro-left,.intro-right,.chapter-content,.manifesto h2,.footer-top");
revealTargets.forEach((el) => el.classList.add("reveal"));
if (!reduceMotion && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.16 });
  revealTargets.forEach((el) => observer.observe(el));
} else {
  revealTargets.forEach((el) => el.classList.add("is-visible"));
}
const chapters = document.querySelectorAll(".chapter");
let scheduled = false;
function updateScrollScenes() {
  const vh = window.innerHeight || 1;
  chapters.forEach((section) => {
    const rect = section.getBoundingClientRect();
    const progress = Math.max(-1, Math.min(1, (vh - rect.top) / (vh + rect.height)));
    const image = section.querySelector(".chapter-image");
    const content = section.querySelector(".chapter-content");
    if (!reduceMotion && image) image.style.transform = `scale(1.08) translate3d(0, ${(0.5 - progress) * 8}%, 0)`;
    if (!reduceMotion && content) {
      const distance = Math.max(-24, Math.min(24, (0.5 - progress) * 42));
      content.style.transform = `translate3d(0, ${distance}px, 0)`;
    }
  });
  scheduled = false;
}
window.addEventListener("scroll", () => {
  if (!scheduled) {
    requestAnimationFrame(updateScrollScenes);
    scheduled = true;
  }
}, { passive: true });
window.addEventListener("resize", updateScrollScenes, { passive: true });
updateScrollScenes();
const video = document.querySelector(".hero-video");
if (video) {
  const attempt = video.play();
  if (attempt && typeof attempt.catch === "function") attempt.catch(() => {});
}