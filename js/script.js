document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.querySelector(".hamburger");
  const nav = document.querySelector(".nav");
  if (hamburger && nav) {
    hamburger.addEventListener("click", () => {
      nav.classList.toggle("mobile-open");
    });
  }

  const accordionItems = document.querySelectorAll(".accordion-item");
  accordionItems.forEach((item) => {
    const header = item.querySelector(".accordion-header");
    const body = item.querySelector(".accordion-body");
    const icon = item.querySelector(".accordion-icon");
    if (!item.classList.contains("active") && body) {
      body.style.display = "none";
    }
    header.addEventListener("click", () => {
      accordionItems.forEach((other) => {
        if (other !== item) {
          other.classList.remove("active");
          other.querySelector(".accordion-body").style.display = "none";
          other.querySelector(".accordion-icon").textContent = "+";
        }
      });
      const isActive = item.classList.contains("active");
      item.classList.toggle("active");
      body.style.display = isActive ? "none" : "block";
      icon.textContent = isActive ? "+" : "−";
    });
  });

  const subscriptionRadios = document.querySelectorAll('input[name="subscription"]');
  const subscriptionCards = document.querySelectorAll(".subscription-card");
  const fragranceRadios = document.querySelectorAll('input[name="fragrance"]');
  const fragranceOptions = document.querySelectorAll(".fragrance-option");
  const addToCartBtn = document.querySelector(".add-to-cart-btn");
  let selectedPurchase = "single";
  let selectedFragrance = "original";

  subscriptionRadios.forEach((radio) => {
    radio.addEventListener("change", () => {
      subscriptionCards.forEach((card) => card.classList.remove("active"));
      const activeCard = radio.closest(".subscription-card");
      activeCard.classList.add("active");
      selectedPurchase = activeCard.classList.contains("double") ? "double" : "single";
      updateAddToCart();
    });
  });

  const fragranceMap = ["original", "lily", "rose"];
  fragranceRadios.forEach((radio, index) => {
    radio.addEventListener("change", () => {
      fragranceOptions.forEach((opt) => opt.classList.remove("active"));
      radio.closest(".fragrance-option").classList.add("active");
      selectedFragrance = fragranceMap[index];
      updateAddToCart();
    });
  });

  function updateAddToCart() {
    if (!addToCartBtn) return;
    addToCartBtn.href = `/add-to-cart?fragrance=${selectedFragrance}&purchase=${selectedPurchase}`;
  }
  updateAddToCart();

  const mainImage = document.querySelector(".gallery-main-img");
  const prevBtn = document.querySelector(".gallery-arrow.left");
  const nextBtn = document.querySelector(".gallery-arrow.right");
  const dots = document.querySelectorAll(".gallery-dots .dot");
  const thumbnails = document.querySelectorAll(".gallery-thumbs img");
  const fragranceImages = [
    "images/product/fragrances/fragrances1.svg",
    "images/product/fragrances/fragrances2.svg",
    "images/product/fragrances/fragrances3.svg",
  ];
  let currentIndex = 0;

  function updateFragranceImage(index) {
    currentIndex = index;
    mainImage.src = fragranceImages[currentIndex];
    mainImage.classList.remove("thumb-preview");
    dots.forEach((dot, i) => dot.classList.toggle("active", i === currentIndex));
  }

  if (nextBtn && prevBtn) {
    nextBtn.addEventListener("click", () => {
      updateFragranceImage((currentIndex + 1) % fragranceImages.length);
    });
    prevBtn.addEventListener("click", () => {
      updateFragranceImage((currentIndex - 1 + fragranceImages.length) % fragranceImages.length);
    });
  }

  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => updateFragranceImage(i));
  });

  thumbnails.forEach((thumb) => {
    thumb.addEventListener("click", () => {
      mainImage.src = thumb.src;
      mainImage.classList.add("thumb-preview");
      dots.forEach((dot) => dot.classList.remove("active"));
    });
  });

  updateFragranceImage(0);

  const statNumbers = document.querySelectorAll(".stat-box h2");
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.textContent);
          let count = 0;
          const interval = setInterval(() => {
            count++;
            el.textContent = count + "%";
            if (count >= target) {
              clearInterval(interval);
              el.textContent = target + "%";
            }
          }, 20);
          obs.unobserve(el);
        }
      });
    },
    { threshold: 0.5 }
  );
  statNumbers.forEach((num) => observer.observe(num));
});