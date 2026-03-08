// ================= NAVBAR SCROLL =================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// ================= HERO SCALE =================

window.addEventListener("scroll", () => {
  const title = document.querySelector(".hero-title");
  let value = window.scrollY;

  let scaleValue = 1 - value * 0.0005;
  if (scaleValue < 0.6) scaleValue = 0.6;

  title.style.transform = `scale(${scaleValue})`;
});


// ================= ANIMATION OBSERVER =================

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    } else {
      entry.target.classList.remove("show");
    }
  });
}, {
  threshold: 0.2,
  rootMargin: "0px 0px -50px 0px"
});

// Cards
document.querySelectorAll(".card").forEach(card => {
  observer.observe(card);
});

// Steps
document.querySelectorAll(".step").forEach(step => {
  observer.observe(step);
});


// ================= COUNTER ANIMATION =================

const counters = document.querySelectorAll(".stat-number");

counters.forEach(counter => {
  counter.innerText = "0";

  const updateCount = () => {
    const target = +counter.getAttribute("data-target");
    const count = +counter.innerText;
    const increment = target / 200;

    if (count < target) {
      counter.innerText = Math.ceil(count + increment);
      setTimeout(updateCount, 30);
    } else {
      counter.innerText = target;
    }
  };

  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        updateCount();
        counterObserver.unobserve(counter);
      }
    });
  }, { threshold: 0.8 });

  counterObserver.observe(counter);
});