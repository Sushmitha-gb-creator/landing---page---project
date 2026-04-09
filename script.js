// 🌙 Dark / Light Mode Toggle
const toggleBtn = document.getElementById("toggleMode");

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  // Change icon (optional but looks professional)
  if (document.body.classList.contains("dark")) {
    toggleBtn.textContent = "☀️";
  } else {
    toggleBtn.textContent = "🌙";
  }
});

// 🎯 Smooth Scroll (optional upgrade)
document.querySelectorAll("a").forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
      });
    }
  });
});

// 🚀 Simple CTA Button Action
const ctaBtn = document.querySelector(".cta");

ctaBtn.addEventListener("click", () => {
  alert("🔥 Product added! (Demo Landing Page)");
});
