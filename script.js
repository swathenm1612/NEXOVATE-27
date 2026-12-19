
/* =====================================
   NEXOVATE'27 WEBSITE CONFIGURATION
===================================== */

// EVENT DATE: 21 JANUARY 2027
// Change the time if the organisers confirm a different start time.

const EVENT_DATE = new Date("2027-01-21T09:00:00+05:30").getTime();

// ADD GOOGLE FORM LINKS HERE LATER
const REGISTRATION_LINKS = {
  main: "",

  paper: "",
  code: "",
  ui: "",

  ipl: "",
  quest: "",
  bluff: ""
};

// ADD EVENT-WISE RULES HERE LATER
const EVENT_RULES = {
  paper: [
    "Event-specific rules will be announced by the organisers."
  ],
  code: [
    "Event-specific rules will be announced by the organisers."
  ],
  ui: [
    "Event-specific rules will be announced by the organisers."
  ],
  ipl: [
    "Event-specific rules will be announced by the organisers."
  ],
  quest: [
    "Event-specific rules will be announced by the organisers."
  ],
  bluff: [
    "Event-specific rules will be announced by the organisers."
  ]
};


/* =====================================
   COUNTDOWN
===================================== */

function updateCountdown() {

  const now = Date.now();
  const distance = EVENT_DATE - now;

  const days = document.getElementById("days");
  const hours = document.getElementById("hours");
  const minutes = document.getElementById("minutes");
  const seconds = document.getElementById("seconds");

  if (distance <= 0) {

    document.getElementById("countdown").innerHTML =
      "<h2>THE DAY IS HERE!</h2>";

    return;
  }

  const d = Math.floor(distance / (1000 * 60 * 60 * 24));
  const h = Math.floor(
    (distance % (1000 * 60 * 60 * 24)) /
    (1000 * 60 * 60)
  );

  const m = Math.floor(
    (distance % (1000 * 60 * 60)) /
    (1000 * 60)
  );

  const s = Math.floor(
    (distance % (1000 * 60)) / 1000
  );

  days.textContent = String(d).padStart(2, "0");
  hours.textContent = String(h).padStart(2, "0");
  minutes.textContent = String(m).padStart(2, "0");
  seconds.textContent = String(s).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);


/* =====================================
   MOBILE NAVIGATION
===================================== */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

  navLinks.classList.toggle("active");

  menuToggle.textContent =
    navLinks.classList.contains("active") ? "✕" : "☰";

});

document.querySelectorAll(".nav-links a").forEach(link => {

  link.addEventListener("click", () => {

    navLinks.classList.remove("active");
    menuToggle.textContent = "☰";

  });

});


/* =====================================
   EVENT-WISE RULES
===================================== */

document.querySelectorAll(".rules-btn").forEach(button => {

  button.addEventListener("click", () => {

    const eventName = button.dataset.event;
    const panel = document.getElementById(
      "rules-" + eventName
    );

    if (!panel) return;

    const wasOpen = panel.classList.contains("active");

    // Close other event rule panels
    document.querySelectorAll(".rules-panel").forEach(item => {
      item.classList.remove("active");
    });

    document.querySelectorAll(".rules-btn").forEach(item => {
      item.textContent = "VIEW RULES ↗";
    });

    // Toggle selected panel
    if (!wasOpen) {

      panel.classList.add("active");
      button.textContent = "CLOSE RULES ↑";

    }

  });

});


/* =====================================
   GOOGLE FORM REGISTRATION LINKS
===================================== */

const mainRegisterLink =
  document.getElementById("mainRegisterLink");

if (REGISTRATION_LINKS.main) {

  mainRegisterLink.href = REGISTRATION_LINKS.main;

} else {

  mainRegisterLink.href = "#events";

  mainRegisterLink.addEventListener("click", (event) => {
    event.preventDefault();
    document.getElementById("events").scrollIntoView({
      behavior: "smooth"
    });
    alert("Registration link will be announced soon!");
  });

}

// Individual event registration links
document.querySelectorAll(".event-register").forEach(link => {

  const card = link.closest(".event-card");
  const ruleButton = card?.querySelector(".rules-btn");
  const eventName = ruleButton?.dataset.event;

  if (eventName && REGISTRATION_LINKS[eventName]) {

    link.href = REGISTRATION_LINKS[eventName];
    link.target = "_blank";
    link.rel = "noopener";

  } else {

    link.href = "#register";

  }

});


/* =====================================
   SCROLL REVEAL ANIMATIONS
===================================== */

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries, observer) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add("visible");
        observer.unobserve(entry.target);

      }

    });

  },
  {
    threshold: 0.12,
    rootMargin: "0px 0px -40px 0px"
  }
);

revealElements.forEach(element => {
  revealObserver.observe(element);
});


/* =====================================
   PARALLAX SCROLL EFFECT
===================================== */

const parallaxItems = document.querySelectorAll(
  ".parallax-layer"
);

let scrollTicking = false;

function updateParallax() {

  const scrollY = window.scrollY;

  parallaxItems.forEach(element => {

    const speed = Number(element.dataset.speed || 0.1);

    const movement = scrollY * speed;

    element.style.transform =
      `translate3d(0, ${movement}px, 0)`;

  });

  scrollTicking = false;
}

window.addEventListener("scroll", () => {

  if (!scrollTicking) {

    window.requestAnimationFrame(updateParallax);
    scrollTicking = true;

  }

}, { passive: true });


/* =====================================
   SECTION ACTIVE NAVIGATION
===================================== */

const sections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll(
  ".nav-links a[href^='#']"
);

const sectionObserver = new IntersectionObserver(
  entries => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        navItems.forEach(link => {

          link.classList.toggle(
            "current-section",
            link.getAttribute("href") ===
            "#" + entry.target.id
          );

        });

      }

    });

  },
  {
    threshold: 0.25
  }
);

sections.forEach(section => {
  sectionObserver.observe(section);
});


/* =====================================
   CONSOLE MESSAGE
===================================== */

console.log(
  "NEXOVATE'27 website loaded successfully!"
);
