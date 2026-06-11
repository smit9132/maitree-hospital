document.addEventListener('DOMContentLoaded', function () {

  // ===== HAMBURGER MENU =====
  const hamburger = document.querySelector('.hamburger');
  const nav = document.querySelector('.nav');
  if (hamburger) {
    hamburger.addEventListener('click', function () {
      this.classList.toggle('active');
      nav.classList.toggle('open');
    });
    document.addEventListener('click', function (e) {
      if (!hamburger.contains(e.target) && !nav.contains(e.target)) {
        hamburger.classList.remove('active');
        nav.classList.remove('open');
      }
    });
  }

  // ===== HERO SLIDER =====
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.dot');
  if (slides.length > 0) {
    let current = 0;
    const total = slides.length;
    let interval;

    function goToSlide(index) {
      slides.forEach(s => s.classList.remove('active'));
      dots.forEach(d => d.classList.remove('active'));
      slides[index].classList.add('active');
      dots[index].classList.add('active');
      current = index;
    }

    function nextSlide() {
      goToSlide((current + 1) % total);
    }

    function startSlider() {
      interval = setInterval(nextSlide, 5000);
    }

    dots.forEach((dot, i) => {
      dot.addEventListener('click', function () {
        clearInterval(interval);
        goToSlide(i);
        startSlider();
      });
    });

    goToSlide(0);
    startSlider();
  }

  // ===== GALLERY =====
  function initGallery() {
    const galleryBtns = document.querySelectorAll('.gallery-filters button');
    const galleryGrid = document.getElementById('galleryGrid');
    if (!galleryGrid) return;

    function animateItems() {
      const items = galleryGrid.querySelectorAll('.gallery-item:not(.hidden)');
      items.forEach(function (item, i) {
        setTimeout(function () { item.classList.add('visible'); }, i * 100);
      });
    }

    function filterGallery(category) {
      var items = galleryGrid.querySelectorAll('.gallery-item');
      for (var i = 0; i < items.length; i++) {
        var item = items[i];
        item.classList.remove('visible');
        if (category === 'all' || item.getAttribute('data-category') === category) {
          item.classList.remove('hidden');
        } else {
          item.classList.add('hidden');
        }
      }
      setTimeout(animateItems, 50);
    }

    if (galleryBtns.length > 0) {
      for (var i = 0; i < galleryBtns.length; i++) {
        galleryBtns[i].addEventListener('click', function () {
          for (var j = 0; j < galleryBtns.length; j++) {
            galleryBtns[j].classList.remove('active');
          }
          this.classList.add('active');
          filterGallery(this.getAttribute('data-filter'));
        });
      }
    }

    animateItems();

    // LIGHTBOX
    var lightbox = document.querySelector('.lightbox');
    if (!lightbox) {
      lightbox = document.createElement('div');
      lightbox.className = 'lightbox';
      lightbox.innerHTML = '<button class="lightbox-close">&times;</button><button class="lightbox-prev">&#10094;</button><img src="" alt="" /><button class="lightbox-next">&#10095;</button>';
      document.body.appendChild(lightbox);
    }
    var currentIndex = 0;
    var lightboxImgs = [];

    lightbox.querySelector('.lightbox-close').addEventListener('click', function () {
      lightbox.classList.remove('active');
      document.body.style.overflow = '';
    });

    lightbox.addEventListener('click', function (e) {
      if (e.target === this) {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
      }
    });

    lightbox.querySelector('.lightbox-prev').addEventListener('click', function () {
      if (lightboxImgs.length === 0) return;
      currentIndex = (currentIndex - 1 + lightboxImgs.length) % lightboxImgs.length;
      lightbox.querySelector('img').src = lightboxImgs[currentIndex];
    });

    lightbox.querySelector('.lightbox-next').addEventListener('click', function () {
      if (lightboxImgs.length === 0) return;
      currentIndex = (currentIndex + 1) % lightboxImgs.length;
      lightbox.querySelector('img').src = lightboxImgs[currentIndex];
    });

    document.addEventListener('keydown', function (e) {
      if (!lightbox.classList.contains('active')) return;
      if (e.key === 'Escape') { lightbox.classList.remove('active'); document.body.style.overflow = ''; }
      if (e.key === 'ArrowLeft') lightbox.querySelector('.lightbox-prev').click();
      if (e.key === 'ArrowRight') lightbox.querySelector('.lightbox-next').click();
    });

    var innerItems = galleryGrid.querySelectorAll('.gallery-item-inner');
    for (var k = 0; k < innerItems.length; k++) {
      innerItems[k].addEventListener('click', function () {
        var parent = this.closest('.gallery-item');
        var visible = galleryGrid.querySelectorAll('.gallery-item:not(.hidden).visible');
        if (visible.length === 0) return;
        var images = [];
        var idx = -1;
        for (var m = 0; m < visible.length; m++) {
          var img = visible[m].querySelector('img');
          if (img) images.push(img.src);
          if (visible[m] === parent) idx = m;
        }
        if (idx < 0) return;
        lightboxImgs = images;
        currentIndex = idx;
        lightbox.classList.add('active');
        lightbox.querySelector('img').src = images[idx];
        document.body.style.overflow = 'hidden';
      });
    }
  }

  initGallery();

  // ===== DISEASE FILTER =====
  const diseaseBtns = document.querySelectorAll('.disease-filters button');
  const diseaseCards = document.querySelectorAll('.disease-card');
  if (diseaseBtns.length > 0) {
    diseaseBtns.forEach(btn => {
      btn.addEventListener('click', function () {
        diseaseBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        const filter = this.getAttribute('data-filter');
        diseaseCards.forEach(card => {
          if (filter === 'all' || card.getAttribute('data-category') === filter) {
            card.classList.remove('hidden');
          } else {
            card.classList.add('hidden');
          }
        });
      });
    });
  }

  // ===== DISEASE "LEARN MORE" TOGGLE =====
  document.querySelectorAll('.learn-more').forEach(link => {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      const content = this.parentElement.querySelector('.full-content');
      if (content) {
        content.classList.toggle('show');
        this.textContent = content.classList.contains('show') ? 'Show less' : 'Learn more';
      }
    });
  });

  // ===== CONTACT FORM - WHATSAPP =====
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();
      const whatsappNumber = '918980955557';

      let fullMessage = 'Hello Maitree Hospital,';
      if (name) fullMessage += `%0AMy Name: ${name}`;
      if (phone) fullMessage += `%0APhone: ${phone}`;
      if (email) fullMessage += `%0AEmail: ${email}`;
      if (message) fullMessage += `%0AMessage: ${message}`;

      window.open(`https://wa.me/${whatsappNumber}?text=${fullMessage}`, '_blank');
    });
  }

  // ===== SMOOTH SCROLL FOR ANCHORS =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href !== '#') {
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });

  // ===== SCROLL REVEAL ANIMATIONS =====
  function applyRevealClasses() {
    document.querySelectorAll('.services-grid > *, .facilities-grid > *, .disease-grid > *, .stats-grid > *').forEach((el, i) => {
      if (!el.classList.contains('reveal') && !el.classList.contains('reveal-left') && !el.classList.contains('reveal-right')) {
        el.classList.add('reveal', `reveal-delay-${(i % 6) + 1}`);
      }
    });

    document.querySelectorAll('.about-grid > *, .about-story > *, .doctor-content > *, .contact-grid > *').forEach((el, i) => {
      if (!el.classList.contains('reveal') && !el.classList.contains('reveal-left') && !el.classList.contains('reveal-right')) {
        el.classList.add(i % 2 === 0 ? 'reveal-left' : 'reveal-right', `reveal-delay-${(i % 3) + 1}`);
      }
    });
    document.querySelectorAll('.section-title, .gallery-filters, .disease-filters').forEach(el => {
      if (!el.classList.contains('reveal')) el.classList.add('reveal');
    });
  }

  applyRevealClasses();

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => observer.observe(el));
});
