/* =========================================================
   APEX ACADEMY - Main JavaScript
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

  /* ---------- Page Loader ---------- */
  const loader = document.getElementById("page-loader");
  window.addEventListener("load", function () {
    setTimeout(() => loader.classList.add("loaded"), 300);
  });

  /* ---------- Initialize AOS Animations ---------- */
  if (typeof AOS !== "undefined") {
    AOS.init({
      duration: 900,
      easing: "ease-in-out",
      once: true,
      offset: 80
    });
  }

  /* ---------- Sticky Navbar on Scroll ---------- */
  const navbar = document.getElementById("mainNavbar");
  window.addEventListener("scroll", function () {
    if (window.scrollY > 60) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
    // Scroll to top button visibility
    const scrollBtn = document.querySelector(".scroll-top-btn");
    if (scrollBtn) {
      if (window.scrollY > 400) scrollBtn.classList.add("show");
      else scrollBtn.classList.remove("show");
    }
  });

  /* ---------- Scroll Spy / Active Nav Link ---------- */
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

  function activateNavLink() {
    let current = "";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 150;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute("id");
      }
    });
    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === "#" + current) {
        link.classList.add("active");
      }
    });
  }
  window.addEventListener("scroll", activateNavLink);

  /* ---------- Auto Close Mobile Navbar on Link Click ---------- */
  const navbarCollapse = document.querySelector(".navbar-collapse");
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navbarCollapse.classList.contains("show")) {
        new bootstrap.Collapse(navbarCollapse).hide();
      }
    });
  });

  /* ---------- Scroll To Top Button ---------- */
  const scrollTopBtn = document.querySelector(".scroll-top-btn");
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------- Animated Counters (Stats) ---------- */
  const counters = document.querySelectorAll(".stat-number");
  let countersStarted = false;

  function animateCounters() {
    counters.forEach((counter) => {
      const target = +counter.getAttribute("data-target");
      let count = 0;
      const increment = Math.max(target / 80, 1);

      function update() {
        count += increment;
        if (count < target) {
          counter.innerText = Math.ceil(count);
          requestAnimationFrame(update);
        } else {
          counter.innerText = target;
        }
      }
      update();
    });
  }

  const statsSection = document.querySelector(".stats-strip");
  if (statsSection) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !countersStarted) {
            animateCounters();
            countersStarted = true;
          }
        });
      },
      { threshold: 0.4 }
    );
    observer.observe(statsSection);
  }

  /* ---------- Gallery Filter ---------- */
  const filterBtns = document.querySelectorAll(".gallery-filter button");
  const galleryItems = document.querySelectorAll(".gallery-item");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      filterBtns.forEach((b) => b.classList.remove("active"));
      this.classList.add("active");
      const filterValue = this.getAttribute("data-filter");

      galleryItems.forEach((item) => {
        if (filterValue === "all" || item.classList.contains(filterValue)) {
          item.style.display = "block";
        } else {
          item.style.display = "none";
        }
      });
    });
  });

  /* ---------- Gallery Lightbox ---------- */
  const lightboxModal = document.getElementById("lightboxModal");
  const lightboxImg = document.getElementById("lightboxImage");

  galleryItems.forEach((item) => {
    item.addEventListener("click", function () {
      const imgSrc = this.querySelector("img").getAttribute("src");
      lightboxImg.setAttribute("src", imgSrc);
      const modal = new bootstrap.Modal(lightboxModal);
      modal.show();
    });
  });

  /* ---------- Mobile Number Validation (10 digits only) ---------- */
  const mobileInputs = document.querySelectorAll(".mobile-input");
  mobileInputs.forEach((input) => {
    input.addEventListener("input", function () {
      this.value = this.value.replace(/[^0-9]/g, "").slice(0, 10);
    });
  });

  /* ---------- Admission Form Submission ---------- */
  const admissionForm = document.getElementById("admissionForm");
  if (admissionForm) {
    admissionForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const mobile = document.getElementById("mobileNumber").value;
      if (mobile.length !== 10) {
        showFormMessage("Please enter a valid 10-digit mobile number.", "danger");
        return;
      }

      // Simulate success (Connect to backend / form API here)
      showFormMessage("Thank you! Your enquiry has been submitted successfully. Our counselor will contact you shortly.", "success");
      admissionForm.reset();
    });
  }

  function showFormMessage(msg, type) {
    const msgBox = document.getElementById("formMessage");
    if (!msgBox) return;
    msgBox.innerHTML = `<div class="alert alert-${type} mt-3">${msg}</div>`;
    setTimeout(() => { msgBox.innerHTML = ""; }, 6000);
  }

  /* ---------- Contact Form Submission ---------- */
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const msgBox = document.getElementById("contactFormMessage");
      msgBox.innerHTML = `<div class="alert alert-success mt-3">Thank you for reaching out! We will get back to you soon.</div>`;
      contactForm.reset();
      setTimeout(() => { msgBox.innerHTML = ""; }, 6000);
    });
  }

  /* ---------- Set Current Year in Footer ---------- */
  const yearSpan = document.getElementById("currentYear");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  /* ---------- Testimonial Carousel (Bootstrap handles core, just init) ---------- */
  // Bootstrap carousel auto-initializes via data attributes.

});
