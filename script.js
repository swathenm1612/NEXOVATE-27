const eventDate = new Date("2027-01-21T09:00:00+05:30").getTime();

function updateCountdown() {
  const now = Date.now();
  const distance = eventDate - now;
  const values = {
    days: Math.max(0, Math.floor(distance / (1000 * 60 * 60 * 24))),
    hours: Math.max(0, Math.floor((distance / (1000 * 60 * 60)) % 24)),
    minutes: Math.max(0, Math.floor((distance / (1000 * 60)) % 60)),
    seconds: Math.max(0, Math.floor((distance / 1000) % 60))
  };
  Object.entries(values).forEach(([id, value]) => {
    const element = document.getElementById(id);
    if (element) element.textContent = String(value).padStart(2, "0");
  });
  if (distance <= 0) {
    const label = document.querySelector(".countdown-label");
    if (label) label.textContent = "THE EVENT IS HERE";
  }
}
updateCountdown();
setInterval(updateCountdown, 1000);

const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.textContent = isOpen ? "×" : "☰";
  });
  navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = "☰";
  }));
}

document.querySelectorAll(".rule-toggle").forEach(button => {
  button.addEventListener("click", () => {
    const panel = document.getElementById(button.dataset.target);
    if (!panel) return;
    const isOpen = panel.classList.toggle("open");
    button.textContent = isOpen ? "Hide rules ↑" : "View rules ↗";
  });
});
