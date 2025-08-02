
// script.js

// Navbar shadow on scroll
window.addEventListener("scroll", () => {
  const header = document.querySelector("header");
  if(window.scrollY > 10) {
    header.classList.add("shadow-xl", "bg-gray-900", "bg-opacity-95");
  } else {
    header.classList.remove("shadow-xl", "bg-opacity-95");
  }
});
