const eventDate = new Date("2027-01-21T09:00:00+05:30").getTime();
function updateCountdown(){
  const distance=eventDate-Date.now();
  const values={days:Math.max(0,Math.floor(distance/86400000)),hours:Math.max(0,Math.floor(distance/3600000)%24),minutes:Math.max(0,Math.floor(distance/60000)%60),seconds:Math.max(0,Math.floor(distance/1000)%60)};
  Object.entries(values).forEach(([id,value])=>{
    const el=document.getElementById(id);
    if(el){
      const next=String(value).padStart(2,"0");
      if(el.textContent!==next){
        el.textContent=next;
        el.classList.remove("tick");
        void el.offsetWidth;
        el.classList.add("tick");
      }
    }
  });
  if(distance<=0){const label=document.querySelector(".countdown-intro");if(label)label.textContent="THE EVENT IS HERE";}
}
updateCountdown();setInterval(updateCountdown,1000);
const menu=document.querySelector(".menu-toggle"),links=document.querySelector(".nav-links");
if(menu&&links){menu.addEventListener("click",()=>{const open=links.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));menu.textContent=open?"×":"☰"});links.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{links.classList.remove("open");menu.setAttribute("aria-expanded","false");menu.textContent="☰"}))}
document.querySelectorAll(".rule-toggle").forEach(btn=>btn.addEventListener("click",()=>{const panel=document.getElementById(btn.dataset.target);if(!panel)return;const open=panel.classList.toggle("open");btn.querySelector("span").textContent=open?"−":"＋"}));

// Countdown number tick animation class is reapplied only when a value changes.


// Playful countdown companion: the cat runs around the timer and waves hello
// every five seconds. The animation is decorative and does not affect the timer.
const catRunner = document.querySelector(".cat-runner");
if (catRunner) {
  const sayHi = () => {
    catRunner.classList.add("say-hi");
    window.setTimeout(() => catRunner.classList.remove("say-hi"), 1250);
  };
  window.setTimeout(sayHi, 900);
  window.setInterval(sayHi, 5000);
}


// NEXOVATE scroll reveal: sections and key cards enter smoothly as they appear.
document.documentElement.classList.add("motion-ready");
const revealItems = document.querySelectorAll(
  ".section, .event-card, .reel-card, .contact-person, .schedule-row, .bus-info"
);
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}
