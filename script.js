document.addEventListener("DOMContentLoaded", () => {
  // التنقل بين الصفحات
  const navButtons = document.querySelectorAll(".nav-btn");
  const pages = document.querySelectorAll(".page");

  navButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-page");

      navButtons.forEach(b => b.classList.remove("active"));
      pages.forEach(p => p.classList.remove("active"));

      btn.classList.add("active");
      const page = document.getElementById(target);
      if (page) page.classList.add("active");
    });
  });

  // السلايدر الصور — يتغير تلقائيًا
  const slides = document.querySelectorAll(".slide");
  let currentSlide = 0;
  const slideInterval = 4500;

  function showSlide(i) {
    slides.forEach((slide, idx) => {
      slide.classList.toggle("active", idx === i);
    });
  }

  function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
  }

  showSlide(currentSlide);
  setInterval(() => {
    const homePage = document.getElementById("home");
    if (homePage.classList.contains("active")) {
      nextSlide();
    }
  }, slideInterval);

  // نافذة التكبير (Lightbox) للشموع
  const candleCards = document.querySelectorAll(".candle-card");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");

  candleCards.forEach(card => {
    card.addEventListener("click", () => {
      const img = card.querySelector("img");
      const caption = card.querySelector("h3").textContent + " - " + card.querySelector("p").textContent;

      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxCaption.textContent = caption;

      lightbox.hidden = false;
      lightbox.focus();
    });

    // تفعيل التكبير بالكيبورد (Enter)
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        card.click();
      }
    });
  });

  function closeLightbox() {
    lightbox.hidden = true;
    lightboxImg.src = "";
    lightboxCaption.textContent = "";
  }

  lightboxClose.addEventListener("click", (e) => {
    e.stopPropagation();
    closeLightbox();
  });

  lightbox.addEventListener("click", () => {
    closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox.hidden && (e.key === "Escape" || e.key === "Esc")) {
      closeLightbox();
    }
  });

  // زر "اقرأ المزيد" في حيل التداول
  const readMoreBtn = document.querySelector(".read-more-btn");
  const extraContent = document.getElementById("extra-tips");

  readMoreBtn.addEventListener("click", () => {
    const expanded = readMoreBtn.getAttribute("aria-expanded") === "true";
    if (expanded) {
      extraContent.hidden = true;
      readMoreBtn.setAttribute("aria-expanded", "false");
      readMoreBtn.textContent = "اقرأ المزيد";
    } else {
      extraContent.hidden = false;
      readMoreBtn.setAttribute("aria-expanded", "true");
      readMoreBtn.textContent = "اقرأ أقل";
      extraContent.scrollIntoView({ behavior: "smooth" });
    }
  });
});
