(function () {
  'use strict';

  var body = document.body;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var navToggle = document.getElementById('nav-toggle');
  var nav = document.getElementById('site-nav');
  var navBackdrop = document.getElementById('nav-backdrop');

  function setNav(open) {
    body.classList.toggle('nav-open', open);
    if (navToggle) navToggle.setAttribute('aria-expanded', String(open));
  }

  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      setNav(!body.classList.contains('nav-open'));
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setNav(false);
      });
    });
  }

  if (navBackdrop) {
    navBackdrop.addEventListener('click', function () {
      setNav(false);
    });
  }

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && body.classList.contains('nav-open')) {
      setNav(false);
      if (navToggle) navToggle.focus();
    }
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth > 980 && body.classList.contains('nav-open')) {
      setNav(false);
    }
  });

  document.querySelectorAll('.carousel').forEach(function (carousel) {
    var slides = Array.prototype.slice.call(carousel.querySelectorAll('.carousel-slide'));
    var dots = Array.prototype.slice.call(carousel.querySelectorAll('.carousel-dot'));
    var previous = carousel.querySelector('[data-carousel-prev]');
    var next = carousel.querySelector('[data-carousel-next]');
    var locationLabel = document.getElementById('slide-location');
    var delay = parseInt(carousel.dataset.interval, 10) || 4800;
    var current = Math.max(0, slides.findIndex(function (slide) {
      return slide.classList.contains('is-active');
    }));
    var timer = null;
    var paused = false;

    if (!slides.length) return;

    function render(index) {
      current = (index + slides.length) % slides.length;
      slides.forEach(function (slide, slideIndex) {
        var active = slideIndex === current;
        slide.classList.toggle('is-active', active);
        slide.setAttribute('aria-hidden', String(!active));
      });
      dots.forEach(function (dot, dotIndex) {
        var active = dotIndex === current;
        dot.classList.toggle('is-active', active);
        dot.setAttribute('aria-selected', String(active));
      });
      if (locationLabel && slides[current].dataset.location) {
        locationLabel.textContent = slides[current].dataset.location;
      }
    }

    function stop() {
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
    }

    function start() {
      stop();
      if (paused || reduceMotion.matches || document.hidden || slides.length < 2) return;
      timer = window.setInterval(function () {
        render(current + 1);
      }, delay);
    }

    function select(index) {
      render(index);
      start();
    }

    dots.forEach(function (dot) {
      dot.addEventListener('click', function () {
        select(parseInt(dot.dataset.slide, 10) || 0);
      });
    });

    if (previous) {
      previous.addEventListener('click', function () {
        select(current - 1);
      });
    }

    if (next) {
      next.addEventListener('click', function () {
        select(current + 1);
      });
    }

    carousel.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        select(current - 1);
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        select(current + 1);
      }
    });

    carousel.addEventListener('mouseenter', function () {
      paused = true;
      stop();
    });

    carousel.addEventListener('mouseleave', function () {
      paused = false;
      start();
    });

    carousel.addEventListener('focusin', function () {
      paused = true;
      stop();
    });

    carousel.addEventListener('focusout', function (event) {
      if (!carousel.contains(event.relatedTarget)) {
        paused = false;
        start();
      }
    });

    document.addEventListener('visibilitychange', start);
    render(current);
    start();
  });

  document.querySelectorAll('.faq-list').forEach(function (list) {
    var items = Array.prototype.slice.call(list.querySelectorAll('details'));
    items.forEach(function (item) {
      item.addEventListener('toggle', function () {
        if (!item.open) return;
        items.forEach(function (other) {
          if (other !== item) other.open = false;
        });
      });
    });
  });

  var modal = document.getElementById('download-modal');
  var modalClose = document.getElementById('download-modal-close');
  var lastFocused = null;

  function openModal() {
    if (!modal) return;
    lastFocused = document.activeElement;
    if (body.classList.contains('nav-open')) setNav(false);
    body.classList.add('modal-open');
    if (typeof modal.showModal === 'function') {
      if (!modal.open) modal.showModal();
    } else {
      modal.setAttribute('open', '');
    }
    if (modalClose) modalClose.focus();
  }

  function closeModal() {
    if (!modal) return;
    if (typeof modal.close === 'function' && modal.open) {
      modal.close();
    } else {
      modal.removeAttribute('open');
      body.classList.remove('modal-open');
    }
    if (lastFocused && typeof lastFocused.focus === 'function' && !(nav && nav.contains(lastFocused) && !body.classList.contains('nav-open'))) {
      lastFocused.focus();
    } else if (navToggle) {
      navToggle.focus();
    }
  }

  document.querySelectorAll('[data-open-download]').forEach(function (button) {
    button.addEventListener('click', function (event) {
      event.preventDefault();
      openModal();
    });
  });

  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }

  if (modal) {
    modal.addEventListener('close', function () {
      body.classList.remove('modal-open');
    });

    modal.addEventListener('cancel', function (event) {
      event.preventDefault();
      closeModal();
    });

    modal.addEventListener('click', function (event) {
      if (event.target !== modal) return;
      var rect = modal.getBoundingClientRect();
      var outside = event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
      if (outside) closeModal();
    });
  }

  if (reduceMotion.addEventListener) {
    reduceMotion.addEventListener('change', function () {
      if (reduceMotion.matches) setNav(false);
    });
  }
})();
