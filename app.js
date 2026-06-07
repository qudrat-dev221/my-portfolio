// Initialize AOS with scroll animations
AOS.init({
  duration: 800,
  once: true,
  offset: 80,
  easing: "ease-in-out",
});

// Loading Screen
window.addEventListener("load", function () {
  const loadingScreen = document.querySelector(".loading-screen");
  if (loadingScreen) {
    loadingScreen.style.opacity = "0";
    setTimeout(() => {
      loadingScreen.style.display = "none";
    }, 500);
  }
});

// Navbar scroll effect
window.addEventListener("scroll", function () {
  const navbar = document.querySelector(".navbar");
  if (navbar) {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  }

  // Back to top button
  const backToTop = document.querySelector(".back-to-top");
  if (backToTop) {
    if (window.scrollY > 300) {
      backToTop.classList.add("active");
    } else {
      backToTop.classList.remove("active");
    }
  }
});

// Back to top functionality
const backToTopBtn = document.querySelector(".back-to-top");
if (backToTopBtn) {
  backToTopBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href");
    if (href && href !== "#" && href !== "#home" && href !== "#projects") {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  });
});

// Navbar active state on scroll
window.addEventListener("scroll", function () {
  let current = "";
  const sections = document.querySelectorAll("section");

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (window.scrollY >= sectionTop - 100) {
      current = section.getAttribute("id");
    }
  });

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});

// ========== PROJECT SLIDER (Swiper) ==========
const projectsSwiper = new Swiper(".projectsSwiper", {
  slidesPerView: 1,
  spaceBetween: 20,
  loop: true,
  autoplay: {
    delay: 4000,
    disableOnInteraction: false,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  breakpoints: {
    640: {
      slidesPerView: 1.5,
      spaceBetween: 20,
    },
    768: {
      slidesPerView: 2,
      spaceBetween: 20,
    },
    1024: {
      slidesPerView: 3,
      spaceBetween: 25,
    },
  },
});

// ========== DOWNLOAD RESUME FUNCTIONALITY ==========
const downloadBtn = document.getElementById("downloadResumeBtn");

function downloadResume() {
  const cvPath = "./cv/qudratcv.pdf";
  const link = document.createElement("a");
  link.href = cvPath;
  link.download = "Qudrat_Ali_Resume.pdf";
  link.style.display = "none";

  fetch(cvPath, { method: "HEAD", cache: "no-cache" })
    .then((response) => {
      if (response.ok) {
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } else {
        throw new Error("File not found");
      }
    })
    .catch(() => {
      // Try alternative path
      const altPath = "./qudratcv.pdf";
      link.href = altPath;
      fetch(altPath, { method: "HEAD", cache: "no-cache" })
        .then((res) => {
          if (res.ok) {
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
          } else {
            showFileNotFoundHelp();
          }
        })
        .catch(() => showFileNotFoundHelp());
    });
}

function showFileNotFoundHelp() {
  const modalHtml = `
        <div id="resumeHelpModal" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.85); z-index: 10000; display: flex; align-items: center; justify-content: center; font-family: 'Poppins', sans-serif;">
            <div style="background: #1a1a1a; border-radius: 20px; padding: 25px; max-width: 450px; margin: 20px; border: 1px solid #0d6efd; text-align: center;">
                <i class="fas fa-file-pdf" style="font-size: 50px; color: #ff4444;"></i>
                <h3 style="color: #0d6efd; margin: 15px 0;">CV File Not Found</h3>
                <p style="color: #ccc;">Please place your CV file in:</p>
                <code style="background: #2d2d2d; padding: 8px 12px; border-radius: 8px; display: inline-block; margin: 10px 0;">📁 cv/qudratcv.pdf</code>
                <p style="color: #aaa; font-size: 0.85rem; margin-top: 15px;">or in root folder as <strong>qudratcv.pdf</strong></p>
                <button onclick="document.getElementById('resumeHelpModal').remove()" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border: none; padding: 10px 24px; border-radius: 50px; color: white; cursor: pointer; margin-top: 15px; font-weight: 600;">Got It</button>
            </div>
        </div>
    `;
  const existingModal = document.getElementById("resumeHelpModal");
  if (existingModal) existingModal.remove();
  document.body.insertAdjacentHTML("beforeend", modalHtml);
}

if (downloadBtn) {
  downloadBtn.addEventListener("click", function (e) {
    e.preventDefault();
    downloadResume();
  });
}

// Contact Form Handler
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Thank you for your message! I will get back to you soon.");
    this.reset();
  });
}

// View Projects button smooth scroll
const viewProjectsBtn = document.querySelector('a[href="#projects"]');
if (viewProjectsBtn) {
  viewProjectsBtn.addEventListener("click", function (e) {
    e.preventDefault();
    const projectsSection = document.querySelector("#projects");
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
}

// Fix for navbar toggler icon
const toggler = document.querySelector(".navbar-toggler");
if (toggler) {
  toggler.addEventListener("click", function () {
    this.classList.toggle("collapsed");
  });
}
