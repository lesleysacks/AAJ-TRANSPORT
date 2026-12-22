/**
 * AAJ TRANSPORT — INTERACTIVE BOOKING DEMONSTRATION WIZARD
 * 7-Step sequential booking demonstration with validation, slot selection,
 * localStorage persistence, and confirmation modal.
 */

const BookingWizard = {
  currentStep: 1,
  totalSteps: 7,

  state: {
    category: 'code-10',
    categoryLabel: 'Code 10 (Medium Motor Vehicle / C1)',
    packageId: 'c10-pkg-12',
    packageName: '12-Lesson Commercial Master Pack',
    samplePrice: 'Sample: R4,300 package',
    date: '',
    timeSlot: '08:00 – 10:00',
    customerName: '',
    phone: '',
    email: '',
    suburb: 'Paarl Central',
    hasLearnersLicence: 'Yes',
    notes: ''
  },

  init() {
    this.setupDateDefault();
    this.bindEvents();
    this.updateStepView();
    this.renderPackagesForCategory();
  },

  setupDateDefault() {
    const dateInput = document.getElementById('booking-date');
    if (dateInput) {
      // Default to 3 days in future
      const target = new Date();
      target.setDate(target.getDate() + 3);
      const iso = target.toISOString().split('T')[0];
      dateInput.min = new Date().toISOString().split('T')[0];
      dateInput.value = iso;
      this.state.date = iso;
    }
  },

  bindEvents() {
    // Category Selection Cards
    const categoryCards = document.querySelectorAll('.category-select-card');
    categoryCards.forEach(card => {
      card.addEventListener('click', (e) => {
        categoryCards.forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        const cat = card.dataset.category;
        this.state.category = cat;
        if (cat === 'code-8') {
          this.state.categoryLabel = 'Code 8 (Light Motor Vehicle)';
        } else if (cat === 'code-10') {
          this.state.categoryLabel = 'Code 10 (Medium Truck / C1)';
        } else if (cat === 'code-14') {
          this.state.categoryLabel = 'Code 14 (Heavy Articulated / EC)';
        }
        this.renderPackagesForCategory();
      });
    });

    // Step Navigation Buttons
    const nextBtn = document.getElementById('wizard-next-btn');
    const prevBtn = document.getElementById('wizard-prev-btn');

    if (nextBtn) {
      nextBtn.addEventListener('click', () => this.handleNext());
    }
    if (prevBtn) {
      prevBtn.addEventListener('click', () => this.handlePrev());
    }

    // Date change
    const dateInput = document.getElementById('booking-date');
    if (dateInput) {
      dateInput.addEventListener('change', (e) => {
        this.state.date = e.target.value;
      });
    }

    // Time Slot Pills
    const slotPills = document.querySelectorAll('.time-slot-pill');
    slotPills.forEach(pill => {
      pill.addEventListener('click', () => {
        slotPills.forEach(p => p.classList.remove('selected'));
        pill.classList.add('selected');
        this.state.timeSlot = pill.dataset.slot;
      });
    });

    // Customer Form Inputs
    ['customerName', 'phone', 'email', 'suburb', 'hasLearnersLicence', 'notes'].forEach(id => {
      const el = document.getElementById(`booking-${id}`);
      if (el) {
        el.addEventListener('input', (e) => {
          this.state[id] = e.target.value;
          FormValidator.clearField(el);
        });
      }
    });

    // Modal close button
    const closeBtn = document.getElementById('booking-modal-close');
    const closeBtn2 = document.getElementById('booking-modal-done');
    if (closeBtn) closeBtn.addEventListener('click', () => this.closeConfirmationModal());
    if (closeBtn2) closeBtn2.addEventListener('click', () => this.closeConfirmationModal());
  },

  async renderPackagesForCategory() {
    const container = document.getElementById('wizard-packages-container');
    if (!container) return;

    try {
      const data = await AppConfig.loadData('packages.json');
      const packages = (data && data.categoryPackages && data.categoryPackages[this.state.category]) 
        ? data.categoryPackages[this.state.category] 
        : [];

      container.innerHTML = packages.map((pkg, idx) => `
        <div class="package-select-card ${idx === 0 ? 'selected' : ''}" data-pkg-id="${pkg.id}" data-pkg-name="${pkg.name}" data-pkg-price="${pkg.samplePrice}">
          <div class="pkg-top-row">
            <h4>${pkg.name}</h4>
            <span class="badge ${pkg.isPopular ? 'badge-gold' : 'badge-navy'}">${pkg.badge}</span>
          </div>
          <div class="pkg-price-text">${pkg.samplePrice}</div>
          <ul class="pkg-features-mini">
            ${pkg.features.map(f => `<li>✓ ${f}</li>`).join('')}
          </ul>
        </div>
      `).join('');

      // Auto-select first package
      if (packages.length > 0) {
        this.state.packageId = packages[0].id;
        this.state.packageName = packages[0].name;
        this.state.samplePrice = packages[0].samplePrice;
      }

      // Bind package click
      const cards = container.querySelectorAll('.package-select-card');
      cards.forEach(card => {
        card.addEventListener('click', () => {
          cards.forEach(c => c.classList.remove('selected'));
          card.classList.add('selected');
          this.state.packageId = card.dataset.pkgId;
          this.state.packageName = card.dataset.pkgName;
          this.state.samplePrice = card.dataset.pkgPrice;
        });
      });
    } catch (e) {
      console.warn('[BookingWizard] Could not load packages for category:', e);
    }
  },

  validateStep(step) {
    if (step === 1) {
      return !!this.state.category;
    }
    if (step === 2) {
      return !!this.state.packageId;
    }
    if (step === 3) {
      const dateEl = document.getElementById('booking-date');
      const isValid = FormValidator.validateRequired(this.state.date);
      FormValidator.validateField(dateEl, isValid, "Please select a preferred lesson date.");
      return isValid;
    }
    if (step === 4) {
      return !!this.state.timeSlot;
    }
    if (step === 5) {
      const nameEl = document.getElementById('booking-customerName');
      const phoneEl = document.getElementById('booking-phone');
      const emailEl = document.getElementById('booking-email');

      const isNameValid = FormValidator.validateRequired(this.state.customerName);
      FormValidator.validateField(nameEl, isNameValid, "Please enter your full name.");

      const isPhoneValid = FormValidator.validatePhone(this.state.phone);
      FormValidator.validateField(phoneEl, isPhoneValid, "Please enter a valid South African phone number (e.g. 082 123 4567).");

      const isEmailValid = FormValidator.validateEmail(this.state.email);
      FormValidator.validateField(emailEl, isEmailValid, "Please enter a valid email address.");

      return isNameValid && isPhoneValid && isEmailValid;
    }
    return true;
  },

  handleNext() {
    if (!this.validateStep(this.currentStep)) {
      return;
    }

    if (this.currentStep < this.totalSteps - 1) {
      this.currentStep++;
      if (this.currentStep === 6) {
        this.populateSummary();
      }
      this.updateStepView();
    } else if (this.currentStep === 6) {
      // Step 6 -> Step 7 (Submission)
      this.submitBooking();
    }
  },

  handlePrev() {
    if (this.currentStep > 1) {
      this.currentStep--;
      this.updateStepView();
    }
  },

  updateStepView() {
    // Step panels
    for (let i = 1; i <= this.totalSteps; i++) {
      const panel = document.getElementById(`wizard-step-${i}`);
      const indicator = document.getElementById(`indicator-step-${i}`);
      if (panel) {
        panel.style.display = (i === this.currentStep) ? 'block' : 'none';
      }
      if (indicator) {
        if (i < this.currentStep) {
          indicator.className = 'wizard-step-indicator completed';
        } else if (i === this.currentStep) {
          indicator.className = 'wizard-step-indicator active';
        } else {
          indicator.className = 'wizard-step-indicator';
        }
      }
    }

    // Button states
    const prevBtn = document.getElementById('wizard-prev-btn');
    const nextBtn = document.getElementById('wizard-next-btn');

    if (prevBtn) {
      prevBtn.style.display = (this.currentStep === 1 || this.currentStep === 7) ? 'none' : 'inline-flex';
    }

    if (nextBtn) {
      if (this.currentStep === 6) {
        nextBtn.textContent = 'SUBMIT DEMO BOOKING';
        nextBtn.className = 'btn btn-primary';
      } else if (this.currentStep === 7) {
        nextBtn.style.display = 'none';
      } else {
        nextBtn.textContent = 'NEXT STEP →';
        nextBtn.className = 'btn btn-navy';
      }
    }

    // Scroll to wizard top
    const wizardCard = document.getElementById('booking-wizard-card');
    if (wizardCard && window.scrollY > 300) {
      wizardCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  },

  populateSummary() {
    document.getElementById('summary-category').textContent = this.state.categoryLabel;
    document.getElementById('summary-package').textContent = this.state.packageName;
    document.getElementById('summary-date').textContent = this.state.date;
    document.getElementById('summary-slot').textContent = this.state.timeSlot;
    document.getElementById('summary-price').textContent = this.state.samplePrice;
    document.getElementById('summary-customer').textContent = `${this.state.customerName} (${this.state.phone})`;
    document.getElementById('summary-suburb').textContent = this.state.suburb;
    document.getElementById('summary-learners').textContent = `Learner's Licence: ${this.state.hasLearnersLicence}`;
  },

  async submitBooking() {
    const nextBtn = document.getElementById('wizard-next-btn');
    if (nextBtn) {
      nextBtn.disabled = true;
      nextBtn.textContent = 'Processing Demo Submission...';
    }

    try {
      const created = await BookingService.createBooking(this.state);
      this.currentStep = 7;
      this.updateStepView();
      this.showConfirmationModal(created);
    } catch (e) {
      console.error('[BookingWizard] Submission error:', e);
      alert('Error saving demonstration booking. Please try again.');
    } finally {
      if (nextBtn) {
        nextBtn.disabled = false;
        nextBtn.textContent = 'NEXT STEP →';
      }
    }
  },

  showConfirmationModal(booking) {
    const modal = document.getElementById('booking-confirmation-modal');
    if (!modal) return;

    document.getElementById('modal-conf-ref').textContent = booking.reference;
    document.getElementById('modal-conf-category').textContent = booking.categoryLabel;
    document.getElementById('modal-conf-package').textContent = booking.packageName;
    document.getElementById('modal-conf-datetime').textContent = `${booking.date} at ${booking.timeSlot}`;
    document.getElementById('modal-conf-customer').textContent = `${booking.customerName} • ${booking.phone}`;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  },

  closeConfirmationModal() {
    const modal = document.getElementById('booking-confirmation-modal');
    if (modal) modal.classList.remove('active');
    document.body.style.overflow = '';
  }
};

window.BookingWizard = BookingWizard;
