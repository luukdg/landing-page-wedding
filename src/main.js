import "./style.css";
import Swiper from "swiper/bundle";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-coverflow";
import { differenceInSeconds } from "date-fns";
import { addToCalendar } from "./scripts/calendar";

// Countdown
const weddingDate = new Date(2026, 8, 31, 0, 0, 0);
const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

function updateCountDownClock() {
  const now = new Date();
  let totalSeconds = Math.max(0, differenceInSeconds(weddingDate, now));

  const days = Math.floor(totalSeconds / (3600 * 24));
  totalSeconds -= days * 3600 * 24;

  const hours = Math.floor(totalSeconds / 3600);
  totalSeconds -= hours * 3600;

  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds - minutes * 60;

  // Update CSS variable and text content
  daysEl.textContent = days; // 0 to 999+
  daysEl.setAttribute("aria-label", days);

  hoursEl.style.setProperty("--value", hours);
  hoursEl.textContent = hours;
  hoursEl.setAttribute("aria-label", hours);

  minutesEl.style.setProperty("--value", minutes);
  minutesEl.textContent = minutes;
  minutesEl.setAttribute("aria-label", minutes);

  secondsEl.style.setProperty("--value", seconds);
  secondsEl.textContent = seconds;
  secondsEl.setAttribute("aria-label", seconds);
}

updateCountDownClock();
setInterval(updateCountDownClock, 1000);

addToCalendar();

// Image carousel
const swiperOne = new Swiper(".mySwiperOne", {
  modules: [Autoplay],
  speed: 5000,
  direction: "horizontal",
  autoplay: { delay: 1000 },
  loop: true,
  freeMode: true,
  slidesPerView: 3,
  spaceBetween: 30,

  breakpoints: {
    320: {
      slidesPerView: 2,
      spaceBetween: 20,
    },
    640: {
      slidesPerView: 2,
    },
    768: {
      slidesPerView: 3,
    },
    1024: {
      slidesPerView: 4,
    },
  },
});

const swiperTwo = new Swiper(".mySwiperTwo", {
  modules: [Autoplay],
  speed: 5000,
  direction: "horizontal",
  autoplay: {
    reverseDirection: true,
    delay: 1000,
  },
  loop: true,
  freeMode: true,
  slidesPerView: 3,
  spaceBetween: 30,

  breakpoints: {
    320: {
      slidesPerView: 3,
      spaceBetween: 20,
    },
    640: {
      slidesPerView: 3,
    },
    768: {
      slidesPerView: 4,
    },
    1024: {
      slidesPerView: 5,
    },
  },
});

const options = {
  root: null,
  rootMargin: "0px",
  threshold: 0.3,
};

const callback = (entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting && !entry.target.classList.contains("animated")) {
      setTimeout(() => {
        entry.target.classList.add("animated");
      }, 100); // 200ms delay
    }
  });
};

// Animation when scrolling
const observer = new IntersectionObserver(callback, options);

const animatedElements = document.querySelectorAll(".animate");

animatedElements.forEach((element) => observer.observe(element));

const arrowDown = document.getElementById("arrow");
const target = document.getElementById("section2");

arrowDown.addEventListener("click", () => {
  target.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
});
