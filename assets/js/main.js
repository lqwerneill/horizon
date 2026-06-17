/**
 * ГОРИЗОНТ — ГНБ
 * Main JavaScript
 */

(function() {
  'use strict';

  /* ========================================
     DOM Ready
     ======================================== */
  document.addEventListener('DOMContentLoaded', function() {
    initHeader();
    initMobileMenu();
    initScrollAnimations();
    initModal();
    initCalculator();
    initProjectFilters();
    initProjectModal();
    initChatFab();
    initLightbox();
    initFileInputs();
    initSmoothScroll();
    initPrivacyModal();
  });

  /* ========================================
     Header: scroll shadow
     ======================================== */
  function initHeader() {
    const header = document.querySelector('.header');
    if (!header) return;

    function onScroll() {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ========================================
     Mobile Menu
     ======================================== */
  function initMobileMenu() {
    const toggle = document.querySelector('.menu-toggle');
    const mobileNav = document.querySelector('.mobile-nav');
    const overlay = document.querySelector('.mobile-nav-overlay');
    if (!toggle || !mobileNav || !overlay) return;

    function open() {
      toggle.classList.add('active');
      mobileNav.classList.add('open');
      overlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    }

    function close() {
      toggle.classList.remove('active');
      mobileNav.classList.remove('open');
      overlay.classList.remove('open');
      document.body.style.overflow = '';
    }

    toggle.addEventListener('click', function() {
      if (mobileNav.classList.contains('open')) {
        close();
      } else {
        open();
      }
    });

    overlay.addEventListener('click', close);

    mobileNav.querySelectorAll('.nav-link').forEach(function(link) {
      link.addEventListener('click', close);
    });
  }

  /* ========================================
     Scroll Animations (IntersectionObserver)
     ======================================== */
  function initScrollAnimations() {
    const elements = document.querySelectorAll('.anim-fade-up');
    if (!elements.length) return;

    const observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    elements.forEach(function(el) {
      observer.observe(el);
    });
  }

  /* ========================================
     Modal (CTA Form)
     ======================================== */
  function initModal() {
    const overlay = document.getElementById('modalOverlay');
    if (!overlay) return;

    // Open triggers
    document.querySelectorAll('[data-open-modal]').forEach(function(btn) {
      btn.addEventListener('click', function(e) {
        e.preventDefault();
        openModal();
      });
    });

    // Close triggers
    overlay.querySelector('.modal-close').addEventListener('click', closeModal);
    overlay.addEventListener('click', function(e) {
      if (e.target === overlay) closeModal();
    });

    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && overlay.classList.contains('open')) {
        closeModal();
      }
    });

    // Form submission
    const form = overlay.querySelector('form');
    if (form) {
      form.addEventListener('submit', function(e) {
        e.preventDefault();
        submitModalForm(form);
      });
    }

    function openModal() {
      overlay.classList.add('open');
      document.body.style.overflow = 'hidden';
      resetModal();
    }

    function closeModal() {
      overlay.classList.remove('open');
      document.body.style.overflow = '';
    }

    function resetModal() {
      const formEl = overlay.querySelector('form');
      const success = overlay.querySelector('.modal-success');
      if (formEl) formEl.style.display = 'flex';
      if (success) success.style.display = 'none';
      if (formEl) formEl.reset();
    }

    function submitModalForm(formEl) {
      // Simulate form submission
      const form = overlay.querySelector('form');
      const success = overlay.querySelector('.modal-success');
      if (form) form.style.display = 'none';
      if (success) success.style.display = 'block';
    }
  }



  /* ========================================
     Privacy Policy Modal
     ======================================== */
  function initPrivacyModal() {
    var overlay = document.getElementById('privacyModal');
    if (!overlay) return;

    // Open triggers
    document.querySelectorAll('[data-open-privacy]').forEach(function(btn) {
      btn.addEventListener('click', function(e) {
        e.preventDefault();
        overlay.classList.add('open');
        document.body.style.overflow = 'hidden';
      });
    });

    // Close on overlay click
    overlay.addEventListener('click', function(e) {
      if (e.target === overlay) {
        overlay.classList.remove('open');
        document.body.style.overflow = '';
      }
    });

    // Close on Escape
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && overlay.classList.contains('open')) {
        overlay.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  }

  // Global function for inline close buttons
  window.closePrivacyModal = function() {
    var overlay = document.getElementById('privacyModal');
    if (overlay) {
      overlay.classList.remove('open');
      document.body.style.overflow = '';
    }
  };

  /* ========================================
     Calculator (Services Page)
     ======================================== */
  function initCalculator() {
    const form = document.getElementById('calculatorForm');
    if (!form) return;

    form.addEventListener('submit', function(e) {
      e.preventDefault();
      calculate();
    });

    function calculate() {
      const type = form.querySelector('[name="comm_type"]').value;
      const length = parseFloat(form.querySelector('[name="length"]').value) || 0;
      const diameter = parseFloat(form.querySelector('[name="diameter"]').value) || 0;
      const soil = form.querySelector('[name="soil"]').value;

      if (length <= 0 || diameter <= 0) {
        alert('Пожалуйста, заполните все поля корректно');
        return;
      }

      // Base rate: 1500 rub/m for water
      const baseRate = 1500;

      // Type multiplier
      const typeMultipliers = {
        water: 1.0,
        gas: 1.3,
        sewer: 1.1,
        cable: 0.9
      };

      // Soil multiplier
      const soilMultipliers = {
        sand: 1.0,
        loam: 1.15,
        clay: 1.3,
        rock: 1.8,
        fill: 1.2
      };

      const typeMult = typeMultipliers[type] || 1.0;
      const soilMult = soilMultipliers[soil] || 1.0;
      const diameterMult = diameter > 500 ? 1.2 : 1.0;

      const total = Math.round(length * baseRate * typeMult * soilMult * diameterMult);

      // Format number with spaces
      const formatted = total.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

      const resultBlock = document.getElementById('calculatorResult');
      if (resultBlock) {
        resultBlock.querySelector('.calculator-result-value').textContent = formatted + ' ₽';
        resultBlock.classList.add('show');
      }
    }
  }

  /* ========================================
     Project Filters
     ======================================== */
  function initProjectFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card[data-category]');
    if (!filterBtns.length || !projectCards.length) return;

    filterBtns.forEach(function(btn) {
      btn.addEventListener('click', function() {
        const filter = btn.dataset.filter;

        // Update active button
        filterBtns.forEach(function(b) { b.classList.remove('active'); });
        btn.classList.add('active');

        // Filter cards
        projectCards.forEach(function(card) {
          const category = card.dataset.category;
          if (filter === 'all' || category === filter) {
            card.style.display = '';
            card.classList.add('anim-fade-up', 'visible');
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  /* ========================================
     Project Detail Modal
     ======================================== */
  function initProjectModal() {
    const overlay = document.getElementById('projectModal');
    if (!overlay) return;

    const cards = document.querySelectorAll('.project-card[data-project-id]');
    const projectData = window.projectData || {};
    let currentProjectId = null;

    cards.forEach(function(card) {
      card.addEventListener('click', function() {
        const id = card.dataset.projectId;
        if (id && projectData[id]) {
          openProjectModal(projectData[id]);
        }
      });
    });

    overlay.querySelector('.modal-close').addEventListener('click', closeProjectModal);
    overlay.addEventListener('click', function(e) {
      if (e.target === overlay) closeProjectModal();
    });

    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && overlay.classList.contains('open')) {
        closeProjectModal();
      }
    });

    // Navigation
    const prevBtn = overlay.querySelector('[data-project-nav="prev"]');
    const nextBtn = overlay.querySelector('[data-project-nav="next"]');
    const ids = Object.keys(projectData);

    if (prevBtn) {
      prevBtn.addEventListener('click', function() {
        if (currentProjectId === null) return;
        const idx = ids.indexOf(currentProjectId);
        const prevIdx = idx > 0 ? idx - 1 : ids.length - 1;
        openProjectModal(projectData[ids[prevIdx]]);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function() {
        if (currentProjectId === null) return;
        const idx = ids.indexOf(currentProjectId);
        const nextIdx = idx < ids.length - 1 ? idx + 1 : 0;
        openProjectModal(projectData[ids[nextIdx]]);
      });
    }

    function openProjectModal(data) {
      currentProjectId = data.id;
      overlay.querySelector('.project-modal-image img').src = data.image;
      overlay.querySelector('.project-modal-image img').alt = data.title;
      overlay.querySelector('.project-modal-title').textContent = data.title;
      overlay.querySelector('.project-modal-category').textContent = data.category;
      overlay.querySelector('.project-modal-desc').textContent = data.description;

      const specsContainer = overlay.querySelector('.project-modal-specs');
      specsContainer.innerHTML = '';
      data.specs.forEach(function(spec) {
        const div = document.createElement('div');
        div.innerHTML = '<div class="spec-item-label">' + spec.label + '</div>' +
                        '<div class="spec-item-value">' + spec.value + '</div>';
        specsContainer.appendChild(div);
      });

      overlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    }

    function closeProjectModal() {
      overlay.classList.remove('open');
      document.body.style.overflow = '';
      currentProjectId = null;
    }
  }

  /* ========================================
     Floating Chat FAB
     ======================================== */
  function initChatFab() {
    const fab = document.querySelector('.chat-fab');
    if (!fab) return;

    const mainBtn = fab.querySelector('.chat-main-btn');
    const menu = fab.querySelector('.chat-menu');

    mainBtn.addEventListener('click', function() {
      menu.classList.toggle('open');
    });

    document.addEventListener('click', function(e) {
      if (!fab.contains(e.target)) {
        menu.classList.remove('open');
      }
    });
  }

  /* ========================================
     Lightbox (Certificates)
     ======================================== */
  function initLightbox() {
    const overlay = document.getElementById('lightbox');
    if (!overlay) return;

    document.querySelectorAll('[data-lightbox]').forEach(function(el) {
      el.addEventListener('click', function() {
        const imgSrc = el.dataset.lightbox;
        const img = overlay.querySelector('img');
        img.src = imgSrc;
        overlay.classList.add('open');
        document.body.style.overflow = 'hidden';
      });
    });

    overlay.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
    overlay.addEventListener('click', function(e) {
      if (e.target === overlay) closeLightbox();
    });

    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && overlay.classList.contains('open')) {
        closeLightbox();
      }
    });

    function closeLightbox() {
      overlay.classList.remove('open');
      document.body.style.overflow = '';
    }
  }

  /* ========================================
     File Input Labels
     ======================================== */
  function initFileInputs() {
    document.querySelectorAll('input[type="file"]').forEach(function(input) {
      input.addEventListener('change', function() {
        const wrapper = input.closest('.file-input-wrapper');
        if (!wrapper) return;

        const fileName = wrapper.querySelector('.file-name');
        if (fileName) {
          if (input.files && input.files[0]) {
            fileName.textContent = input.files[0].name;
          } else {
            fileName.textContent = '';
          }
        }
      });
    });
  }

  /* ========================================
     Smooth Scroll for anchor links
     ======================================== */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
      anchor.addEventListener('click', function(e) {
        const targetId = anchor.getAttribute('href');
        if (targetId === '#') return;

        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          const headerHeight = 72;
          const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      });
    });
  }

})();
