/**
 * AAJ TRANSPORT — FORM VALIDATION UTILITY
 * Reusable client-side validation rules for booking, school transport, and contact forms.
 */

const FormValidator = {
  validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  },

  validatePhone(phone) {
    // Accepts common South African numbers: e.g. 082 123 4567, 021 872 0000, +27821234567
    const cleaned = String(phone).replace(/[\s\-\(\)]/g, '');
    return /^((\+27|0)[1-9][0-9]{8})$/.test(cleaned);
  },

  validateRequired(val) {
    return val !== null && val !== undefined && String(val).trim().length > 0;
  },

  // Apply validation to a field element
  validateField(inputElement, isValid, errorMsg) {
    if (!inputElement) return isValid;
    const parent = inputElement.closest('.form-group') || inputElement.parentElement;
    let feedback = parent ? parent.querySelector('.invalid-feedback') : null;

    if (!isValid) {
      inputElement.classList.add('is-invalid');
      if (feedback) {
        feedback.textContent = errorMsg;
        feedback.style.display = 'block';
      }
    } else {
      inputElement.classList.remove('is-invalid');
      if (feedback) {
        feedback.style.display = 'none';
      }
    }
    return isValid;
  },

  clearField(inputElement) {
    if (!inputElement) return;
    inputElement.classList.remove('is-invalid');
    const parent = inputElement.closest('.form-group') || inputElement.parentElement;
    const feedback = parent ? parent.querySelector('.invalid-feedback') : null;
    if (feedback) feedback.style.display = 'none';
  }
};

window.FormValidator = FormValidator;
