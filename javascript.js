document.addEventListener("DOMContentLoaded", function () {
  const tombolMenu = document.querySelector(".tombol-menu");
  const navMenu = document.querySelector("nav ul");

  if (tombolMenu && navMenu) {
    // Toggle buka/tutup menu
    tombolMenu.addEventListener("click", function (e) {
      e.preventDefault();
      navMenu.classList.toggle("active");
    });

    // Tutup otomatis kalau klik link di menu
    navMenu.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("active");
      });
    });

    // Tutup menu kalau klik area di luar nav
    document.addEventListener("click", function (e) {
      if (!navMenu.contains(e.target) && !tombolMenu.contains(e.target)) {
        navMenu.classList.remove("active");
      }
    });
  }
});


    // Efek scroll: nav putih hanya di halaman home
    if (!$("body").hasClass("page")) {
        $(document).scroll(function () {
            if ($(this).scrollTop() > 0) {
                $("nav").addClass("putih");
            } else {
                $("nav").removeClass("putih");
            }
        });
    } else {
        $("nav").addClass("putih"); // halaman lain: nav putih permanen
    };

// === SLIDESHOW ===
let slideIndex = 0;
showSlides();

function showSlides() {
    let slides = document.getElementsByClassName("slide");
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    slideIndex++;
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }
    if (slides.length > 0) {
        slides[slideIndex - 1].style.display = "block";
    }
    setTimeout(showSlides, 5000); // ganti gambar tiap 5 detik
}

function plusSlides(n) {
    slideIndex += n - 1;
    showSlides();
}

// === REVEAL ON SCROLL ===
const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-zoom');
window.addEventListener('scroll', () => {
    const windowHeight = window.innerHeight;
    reveals.forEach(el => {
        const top = el.getBoundingClientRect().top;
        if (top < windowHeight - 60) el.classList.add('active');
    });
});

// === GALLERY LIGHTBOX ===
function openLightbox(src) {
  const lightbox = document.getElementById("lightbox");
  const img = document.getElementById("lightbox-img");
  img.src = src;
  lightbox.style.display = "flex";
}

function closeLightbox() {
  document.getElementById("lightbox").style.display = "none";
}

// animasi judul muncul saat discroll
window.addEventListener("scroll", () => {
  const section = document.querySelector(".section-judul");
  const pos = section.getBoundingClientRect().top;
  const winHeight = window.innerHeight;

  if (pos < winHeight - 100) {
    section.classList.add("show");
  }
});
