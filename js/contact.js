/**
 * ==========================================================================
 * RAWAN FARGHALY | UI/UX DESIGNER PORTFOLIO
 * Contact Form Validation & Email Integration (Formspree / EmailJS Ready)
 * ==========================================================================
 * CONFIGURATION INSTRUCTIONS:
 * Option A — Formspree (Recommended, zero-backend):
 *   1. Create a free form at https://formspree.io and copy your form endpoint ID.
 *   2. Set `provider: 'formspree'` and replace `YOUR_FORMSPREE_FORM_ID` below.
 *
 * Option B — EmailJS:
 *   1. Create a service & template at https://www.emailjs.com.
 *   2. Set `provider: 'emailjs'` and fill in `serviceId`, `templateId`, `publicKey`.
 */

(function () {
  const EMAIL_CONFIG = {
    provider: 'formspree', // 'formspree' | 'emailjs'
    formspreeEndpoint: 'https://formspree.io/f/YOUR_FORMSPREE_FORM_ID',
    emailjs: {
      serviceId: 'YOUR_EMAILJS_SERVICE_ID',
      templateId: 'YOUR_EMAILJS_TEMPLATE_ID',
      publicKey: 'YOUR_EMAILJS_PUBLIC_KEY'
    }
  };

  function isConfigured() {
    if (EMAIL_CONFIG.provider === 'formspree') {
      return (
        EMAIL_CONFIG.formspreeEndpoint &&
        !EMAIL_CONFIG.formspreeEndpoint.includes('YOUR_FORMSPREE_FORM_ID')
      );
    }
    if (EMAIL_CONFIG.provider === 'emailjs') {
      const { serviceId, templateId, publicKey } = EMAIL_CONFIG.emailjs;
      return (
        !serviceId.includes('YOUR_') &&
        !templateId.includes('YOUR_') &&
        !publicKey.includes('YOUR_')
      );
    }
    return false;
  }

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
  }

  function setFieldError(input, errorEl, message) {
    if (!input || !errorEl) return;
    if (message) {
      input.classList.add('is-invalid');
      input.setAttribute('aria-invalid', 'true');
      errorEl.textContent = message;
    } else {
      input.classList.remove('is-invalid');
      input.removeAttribute('aria-invalid');
      errorEl.textContent = '';
    }
  }

  function validateForm(fields, dict) {
    let valid = true;

    const nameVal = fields.fullName.value.trim();
    if (nameVal.length < 2) {
      setFieldError(fields.fullName, fields.fullNameError, dict.contact.validation.nameRequired);
      valid = false;
    } else {
      setFieldError(fields.fullName, fields.fullNameError, '');
    }

    const emailVal = fields.emailAddress.value.trim();
    if (!validateEmail(emailVal)) {
      setFieldError(fields.emailAddress, fields.emailAddressError, dict.contact.validation.emailRequired);
      valid = false;
    } else {
      setFieldError(fields.emailAddress, fields.emailAddressError, '');
    }

    const subjectVal = fields.subject.value.trim();
    if (subjectVal.length < 2) {
      setFieldError(fields.subject, fields.subjectError, dict.contact.validation.subjectRequired);
      valid = false;
    } else {
      setFieldError(fields.subject, fields.subjectError, '');
    }

    const msgVal = fields.message.value.trim();
    if (msgVal.length < 10) {
      setFieldError(fields.message, fields.messageError, dict.contact.validation.messageRequired);
      valid = false;
    } else {
      setFieldError(fields.message, fields.messageError, '');
    }

    return valid;
  }

  async function sendViaFormspree(payload) {
    const response = await fetch(EMAIL_CONFIG.formspreeEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      throw new Error(`Formspree error: ${response.status}`);
    }
    return response.json();
  }

  async function sendViaEmailJS(payload) {
    const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        service_id: EMAIL_CONFIG.emailjs.serviceId,
        template_id: EMAIL_CONFIG.emailjs.templateId,
        user_id: EMAIL_CONFIG.emailjs.publicKey,
        template_params: {
          from_name: payload.name,
          reply_to: payload.email,
          subject: payload.subject,
          message: payload.message
        }
      })
    });

    if (!response.ok) {
      throw new Error(`EmailJS error: ${response.status}`);
    }
  }

  function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    const fields = {
      fullName: document.getElementById('fullName'),
      fullNameError: document.getElementById('fullNameError'),
      emailAddress: document.getElementById('emailAddress'),
      emailAddressError: document.getElementById('emailAddressError'),
      subject: document.getElementById('subject'),
      subjectError: document.getElementById('subjectError'),
      message: document.getElementById('message'),
      messageError: document.getElementById('messageError')
    };

    const submitBtn = document.getElementById('submitBtn');
    const statusBox = document.getElementById('formStatus');

    // Clear individual field errors on input
    ['fullName', 'emailAddress', 'subject', 'message'].forEach((key) => {
      const input = fields[key];
      const err = fields[`${key}Error`];
      if (input) {
        input.addEventListener('input', () => setFieldError(input, err, ''));
      }
    });

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const dict = window.PortfolioI18n.getDictionary();

      statusBox.className = 'form-status';
      statusBox.innerHTML = '';

      if (!validateForm(fields, dict)) {
        return;
      }

      const payload = {
        name: fields.fullName.value.trim(),
        email: fields.emailAddress.value.trim(),
        subject: fields.subject.value.trim(),
        message: fields.message.value.trim()
      };

      // Honest feedback when email provider keys are still placeholders
      if (!isConfigured()) {
        const mailtoHref = `mailto:rawanfarghaly20@gmail.com?subject=${encodeURIComponent(
          payload.subject
        )}&body=${encodeURIComponent(
          `From: ${payload.name} (${payload.email})\n\n${payload.message}`
        )}`;

        statusBox.classList.add('is-info');
        statusBox.innerHTML = `${dict.contact.status.unconfiguredPrefix} <a href="${mailtoHref}">${dict.contact.status.unconfiguredAction}</a>.`;
        return;
      }

      const labelEl = submitBtn.querySelector('[data-i18n="contact.submitBtn"]');
      const originalText = labelEl ? labelEl.textContent : '';
      submitBtn.disabled = true;
      if (labelEl) labelEl.textContent = dict.contact.sendingBtn;

      try {
        if (EMAIL_CONFIG.provider === 'emailjs') {
          await sendViaEmailJS(payload);
        } else {
          await sendViaFormspree(payload);
        }
        statusBox.classList.add('is-success');
        statusBox.textContent = dict.contact.status.sentSuccess;
        form.reset();
      } catch (error) {
        console.error('Contact form submission error:', error);
        statusBox.classList.add('is-error');
        statusBox.textContent = dict.contact.status.sendError;
      } finally {
        submitBtn.disabled = false;
        if (labelEl) labelEl.textContent = originalText || dict.contact.submitBtn;
      }
    });
  }

  window.PortfolioContact = {
    init: initContactForm
  };
})();
