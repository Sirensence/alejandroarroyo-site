const header = document.querySelector("[data-header]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const navigation = document.querySelector("[data-nav]");
const menuLabel = menuToggle.querySelector(".sr-only");
const sections = [...navigation.querySelectorAll('a[href^="#"]')].map(link => ({
  link,
  section: document.getElementById(link.hash.slice(1))
})).filter(item => item.section);

let currentLink = null;
function updateHeader() {
  header.classList.toggle("is-scrolled", window.scrollY > 18);
  const marker = Math.max(header.offsetHeight + 16, window.innerHeight * .3);
  let active = null;
  for (const { link, section } of sections) {
    if (section.getBoundingClientRect().top <= marker) active = link;
  }
  if (active === currentLink) return;
  currentLink?.removeAttribute("aria-current");
  active?.setAttribute("aria-current", "location");
  currentLink = active;
}

function setMenu(open) {
  menuToggle.setAttribute("aria-expanded", String(open));
  menuLabel.textContent = open ? "Cerrar menú" : "Abrir menú";
  navigation.classList.toggle("is-open", open);
}

menuToggle.addEventListener("click", () => {
  setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
});
document.addEventListener("click", event => {
  if (!menuToggle.contains(event.target) && navigation.classList.contains("is-open")) {
    setMenu(false);
  }
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && navigation.classList.contains("is-open")) {
    setMenu(false);
    menuToggle.focus();
  }
});
window.matchMedia("(max-width: 850px)").addEventListener("change", () => setMenu(false));

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.05 });
  document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));
  document.documentElement.classList.add("has-reveal");
}

document.querySelector("[data-year]").textContent = new Date().getFullYear();
window.addEventListener("scroll", updateHeader, { passive: true });
window.addEventListener("resize", updateHeader);
window.addEventListener("load", updateHeader);
updateHeader();
