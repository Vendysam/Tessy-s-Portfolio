document.addEventListener("DOMContentLoaded", function () {
  const app = document.getElementById("typewriter");

  if (app) {
    const typewriter = new Typewriter(app, {
      loop: true,
      delay: 60,
    });

    typewriter
      .typeString("Web Developer")
      .pauseFor(1500)
      .deleteAll()
      .typeString("Content Writer")
      .pauseFor(1500)
      .deleteAll()
      .typeString("Virtual Assistant")
      .pauseFor(1500)
      .deleteAll()
      .typeString("Freelancer")
      .pauseFor(2000)
      .deleteAll()
      .start();
  } else {
    console.error("Could not find #typewriter element");
  }
});

const elements = document.querySelectorAll(".scroll-element");

function revealOnScroll() {
  const windowHeight = window.innerHeight;

  elements.forEach((el) => {
    const elementsTop = el.getBoundingClientRect().top;

    if (elementsTop < windowHeight - 50) {
      el.classList.add("show");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();

// SCROLL TO TOP

// const html = document.documentElement;
// const scrollBtn = document.querySelector(".scroll-btn");
// const home = document.getElementById("home"); // your home section

// window.addEventListener("scroll", () => {
//   const homeHeight = home.offsetHeight;

//   if (window.scrollY > homeHeight) {
//     scrollBtn.style.display = "block"; // show the button
//   } else {
//     scrollBtn.style.display = "none"; // hide inside Home section
//   }
// });

// const hamburger = document.getElementById("hamburger");
// const navLinks = document.getElementById("nav-links");

// hamburger.addEventListener("click", () => {
//   navLinks.classList.toggle("active");
// });
