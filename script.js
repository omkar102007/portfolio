// Mobile menu
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.textContent = open ? "Close" : "Menu";
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.textContent = "Menu";
  });
});

// Highlight the link of the section being viewed
const sections = document.querySelectorAll("main section[id]");
const linkMap = {};
navLinks.querySelectorAll("a").forEach((a) => {
  linkMap[a.getAttribute("href").slice(1)] = a;
});

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && linkMap[entry.target.id]) {
          Object.values(linkMap).forEach((a) => a.classList.remove("active"));
          linkMap[entry.target.id].classList.add("active");
        }
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );
  sections.forEach((s) => observer.observe(s));
}

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();
