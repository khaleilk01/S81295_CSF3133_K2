// 6) Scroll Progress Bar & Active Side Nav Highlight
const progressBar = document.getElementById("progressBar");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("section[id]");

function updateScrollUI() {
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const scrolled = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progressBar.style.width = `${Math.min(100, Math.max(0, scrolled))}%`;

  let currentId = sections[0]?.id || "";
  sections.forEach((sec) => {
    const top = sec.offsetTop - 120;
    if (scrollTop >= top) {
      currentId = sec.id;
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
  });
}

window.addEventListener("scroll", updateScrollUI);
window.addEventListener("load", updateScrollUI);

// 2) Form on Image: Tab Toggle & Simple Demo Submit
const signupTab = document.getElementById("signupTab");
const loginTab = document.getElementById("loginTab");
const signupForm = document.getElementById("signupForm");
const loginForm = document.getElementById("loginForm");
const signupMessage = document.getElementById("signupMessage");
const loginMessage = document.getElementById("loginMessage");

signupTab.addEventListener("click", () => {
  signupTab.classList.add("active");
  loginTab.classList.remove("active");
  signupTab.setAttribute("aria-selected", "true");
  loginTab.setAttribute("aria-selected", "false");
  signupForm.classList.add("active");
  loginForm.classList.remove("active");
});

loginTab.addEventListener("click", () => {
  loginTab.classList.add("active");
  signupTab.classList.remove("active");
  loginTab.setAttribute("aria-selected", "true");
  signupTab.setAttribute("aria-selected", "false");
  loginForm.classList.add("active");
  signupForm.classList.remove("active");
});

signupForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("signupName").value.trim();
  const breed = document.getElementById("signupBreed").value;
  signupMessage.textContent = `Welcome, ${name}! Registered with ${breed} as favorite breed.`;
  signupForm.reset();
});

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("loginEmail").value.trim();
  loginMessage.textContent = `Signed in as ${email}.`;
  loginForm.reset();
});

// 4) Automatic Slideshow for Cat Breeds
const slides = document.querySelectorAll(".slide");
const dotsContainer = document.getElementById("slideDots");
const prevBtn = document.getElementById("prevSlide");
const nextBtn = document.getElementById("nextSlide");
const toggleBtn = document.getElementById("toggleSlide");

let currentSlide = 0;
let isPlaying = true;
let slideTimer = null;

slides.forEach((_, idx) => {
  const dot = document.createElement("button");
  dot.type = "button";
  dot.className = "dot" + (idx === 0 ? " active" : "");
  dot.setAttribute("aria-label", `Go to slide ${idx + 1}`);
  dot.addEventListener("click", () => {
    showSlide(idx);
    restartTimer();
  });
  dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll(".dot");

function showSlide(index) {
  currentSlide = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => slide.classList.toggle("active", i === currentSlide));
  dots.forEach((dot, i) => dot.classList.toggle("active", i === currentSlide));
}

function startTimer() {
  stopTimer();
  slideTimer = setInterval(() => {
    showSlide(currentSlide + 1);
  }, 4000);
}

function stopTimer() {
  if (slideTimer) {
    clearInterval(slideTimer);
    slideTimer = null;
  }
}

function restartTimer() {
  if (isPlaying) {
    startTimer();
  }
}

prevBtn.addEventListener("click", () => {
  showSlide(currentSlide - 1);
  restartTimer();
});

nextBtn.addEventListener("click", () => {
  showSlide(currentSlide + 1);
  restartTimer();
});

toggleBtn.addEventListener("click", () => {
  isPlaying = !isPlaying;
  if (isPlaying) {
    toggleBtn.textContent = "Pause";
    startTimer();
  } else {
    toggleBtn.textContent = "Play";
    stopTimer();
  }
});

startTimer();

// 7) Collapsible Sections
const collapsibleBtns = document.querySelectorAll(".collapsible-btn");

collapsibleBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const expanded = btn.getAttribute("aria-expanded") === "true";
    const panel = btn.nextElementSibling;
    const symbol = btn.querySelector(".plus-minus");

    btn.setAttribute("aria-expanded", String(!expanded));
    if (!expanded) {
      panel.style.maxHeight = `${panel.scrollHeight}px`;
      symbol.textContent = "−";
    } else {
      panel.style.maxHeight = "0px";
      symbol.textContent = "+";
    }
  });
});
