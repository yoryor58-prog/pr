function smoothScrollTo(targetSelector) {
  var target = document.querySelector(targetSelector);
  if (!target) return;

  var targetPosition = target.getBoundingClientRect().top + window.pageYOffset;

  window.scrollTo({
    top: targetPosition - 64,
    behavior: "smooth",
  });
}

function setupSmoothScroll() {
  var triggers = document.querySelectorAll(".js-scroll-to");

  triggers.forEach(function (el) {
    el.addEventListener("click", function () {
      var target = el.getAttribute("data-target");
      if (!target) return;
      smoothScrollTo(target);
    });
  });
}

function setupScrollReveal() {
  var sections = document.querySelectorAll(".section");
  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        }
      });
    },
    { rootMargin: "0px 0px -40px 0px", threshold: 0.05 }
  );

  sections.forEach(function (section) {
    if (section.classList.contains("hero")) {
      section.classList.add("is-visible");
    } else {
      section.classList.add("reveal-on-scroll");
      observer.observe(section);
    }
  });
}

document.addEventListener("DOMContentLoaded", function () {
  setupSmoothScroll();
  setupScrollReveal();
});

