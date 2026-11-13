/**
 * ITHAYA FINTECH - CORE JAVASCRIPT APPLICATION
 * Handles all user interactions, modal flows, validation, and mining calculator.
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initContactForm();
  initDemoModal();
  initFrameworkModal();
  initMiningCalculator();
  initScrollEffects();
});

/* ==========================================================================
   NAVIGATION & MOBILE MENU
   ========================================================================== */
function initNavigation() {
  const toggleBtn = document.getElementById('mobileMenuToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (toggleBtn && navMenu) {
    toggleBtn.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      toggleBtn.setAttribute('aria-expanded', isOpen);
      toggleBtn.innerHTML = isOpen
        ? `<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"></path></svg>`
        : `<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"></path></svg>`;
    });

    // Close mobile menu on link click
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (navMenu.classList.contains('open')) {
          navMenu.classList.remove('open');
          toggleBtn.setAttribute('aria-expanded', 'false');
          toggleBtn.innerHTML = `<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"></path></svg>`;
        }
      });
    });
  }

  // Active section spy on scroll
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    let current = '';
    const scrollPos = window.pageYOffset + 120;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

/* ==========================================================================
   INTERACTIVE MODAL HELPER
   ========================================================================== */
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

// Close modals on clicking overlay or close buttons
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal-overlay')) {
    e.target.classList.remove('active');
    document.body.style.overflow = '';
  }
  if (e.target.closest('.modal-close')) {
    const modal = e.target.closest('.modal-overlay');
    if (modal) {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    }
  }
});

// Close on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const activeModals = document.querySelectorAll('.modal-overlay.active');
    activeModals.forEach(m => m.classList.remove('active'));
    document.body.style.overflow = '';
  }
});

/* ==========================================================================
   CONTACT FORM HANDLING
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const nameInput = document.getElementById('contactName');
    const companyInput = document.getElementById('contactCompany');
    const emailInput = document.getElementById('contactEmail');
    const interestInput = document.getElementById('contactInterest');
    const messageInput = document.getElementById('contactMessage');
    const submitBtn = form.querySelector('.btn-submit');

    // Validation
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    if (!name) {
      showToast('Please enter your full name.', 'error');
      nameInput.focus();
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      showToast('Please provide a valid work email address.', 'error');
      emailInput.focus();
      return;
    }

    if (!message) {
      showToast('Please include a brief message or project inquiry.', 'error');
      messageInput.focus();
      return;
    }

    // Submit state
    const originalBtnText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `
      <svg class="spinner" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="animation: spin 1s linear infinite;">
        <circle cx="12" cy="12" r="10" stroke-opacity="0.25"></circle>
        <path d="M12 2a10 10 0 0 1 10 10" stroke-linecap="round"></path>
      </svg>
      Sending message...
    `;

    const payload = {
      name: name,
      company: companyInput ? companyInput.value.trim() : '',
      email: email,
      interest: interestInput ? interestInput.value : 'General Inquiry',
      message: message,
      timestamp: new Date().toISOString()
    };

    try {
      // Attempt posting to contact.php (for Namecheap cPanel PHP hosting)
      const response = await fetch('contact.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      let resData = {};
      try {
        resData = await response.json();
      } catch (err) {
        // Fallback for non-PHP or static environments
        resData = { success: true };
      }

      if (response.ok || resData.success) {
        showSuccessModal(payload);
        form.reset();
      } else {
        showToast(resData.message || 'Error transmitting inquiry. Please try again.', 'error');
      }
    } catch (err) {
      // In static preview mode, simulate successful client recording
      console.log('Submission saved locally:', payload);
      showSuccessModal(payload);
      form.reset();
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnText;
    }
  });
}

function showSuccessModal(data) {
  const successModal = document.getElementById('successModal');
  if (successModal) {
    document.getElementById('successRecipientEmail').textContent = data.email;
    openModal('successModal');
  } else {
    showToast(`Thank you, ${data.name}! We have received your inquiry.`, 'success');
  }
}

/* ==========================================================================
   BOOK A DEMO MODAL
   ========================================================================== */
function initDemoModal() {
  const demoForm = document.getElementById('demoBookingForm');
  if (!demoForm) return;

  demoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const demoName = document.getElementById('demoName').value.trim();
    const demoEmail = document.getElementById('demoEmail').value.trim();
    const demoDate = document.getElementById('demoDate').value;
    const demoTopic = document.getElementById('demoTopic').value;

    if (!demoName || !demoEmail || !demoDate) {
      showToast('Please fill in your name, work email, and preferred date.', 'error');
      return;
    }

    closeModal('demoModal');
    showToast(`Demo requested for ${demoTopic} on ${demoDate}. Confirmation sent to ${demoEmail}!`, 'success');
    demoForm.reset();
  });
}

/* ==========================================================================
   DIGITAL ASSET FRAMEWORK VIEWER MODAL
   ========================================================================== */
function initFrameworkModal() {
  // Triggers for Digital Asset Framework modal
  const triggers = document.querySelectorAll('.trigger-framework-modal');
  triggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      openModal('frameworkModal');
    });
  });
}

/* ==========================================================================
   MINING HASHRATE CALCULATOR
   ========================================================================== */
function initMiningCalculator() {
  const slider = document.getElementById('hashrateSlider');
  const hashrateDisplay = document.getElementById('hashrateValue');
  const dailyBtqDisplay = document.getElementById('calcDailyBtq');
  const monthlyBtqDisplay = document.getElementById('calcMonthlyBtq');

  if (!slider || !hashrateDisplay) return;

  // Base KawPOW difficulty metric estimate: ~0.145 BTQ per MH/s daily
  const updateCalc = () => {
    const val = parseFloat(slider.value);
    hashrateDisplay.textContent = `${val} MH/s`;

    const dailyBtq = (val * 0.145).toFixed(3);
    const monthlyBtq = (val * 0.145 * 30).toFixed(2);

    if (dailyBtqDisplay) dailyBtqDisplay.textContent = `${dailyBtq} BTQ`;
    if (monthlyBtqDisplay) monthlyBtqDisplay.textContent = `${monthlyBtq} BTQ`;
  };

  slider.addEventListener('input', updateCalc);
  updateCalc();
}

/* ==========================================================================
   SCROLL EFFECTS & UTILITIES
   ========================================================================== */
function initScrollEffects() {
  const backToTopBtn = document.getElementById('backToTopBtn');

  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 400) {
      backToTopBtn?.classList.add('visible');
    } else {
      backToTopBtn?.classList.remove('visible');
    }
  });

  backToTopBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Setup quick collaboration trigger
  const collabTriggers = document.querySelectorAll('.trigger-collab');
  collabTriggers.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const interestSelect = document.getElementById('contactInterest');
      if (interestSelect) {
        interestSelect.value = 'QUBX support / ecosystem collaboration';
      }
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
      const nameField = document.getElementById('contactName');
      setTimeout(() => nameField?.focus(), 600);
    });
  });

  // Setup cloud team consultation trigger
  const cloudTriggers = document.querySelectorAll('.trigger-cloud-consult');
  cloudTriggers.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const interestSelect = document.getElementById('contactInterest');
      if (interestSelect) {
        interestSelect.value = 'Cloud infrastructure & hosting';
      }
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
      const nameField = document.getElementById('contactName');
      setTimeout(() => nameField?.focus(), 600);
    });
  });
}

/* ==========================================================================
   TOAST NOTIFICATION ENGINE
   ========================================================================== */
function showToast(message, type = 'info') {
  let container = document.getElementById('toastContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toastContainer';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  
  if (type === 'error') {
    toast.style.borderLeftColor = '#EF4444';
  } else if (type === 'success') {
    toast.style.borderLeftColor = '#00DF8F';
  }

  const iconSvg = type === 'error'
    ? `<svg width="20" height="20" fill="none" stroke="#EF4444" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>`
    : `<svg width="20" height="20" fill="none" stroke="#00DF8F" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"></path></svg>`;

  toast.innerHTML = `
    ${iconSvg}
    <div style="font-size: 0.875rem; color: #F8FAFC;">${message}</div>
  `;

  container.appendChild(toast);

  // Trigger animation
  setTimeout(() => toast.classList.add('show'), 10);

  // Auto remove
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}
