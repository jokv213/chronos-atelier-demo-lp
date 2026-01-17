(() => {
  const dataLayer = window.dataLayer || [];
  const pushEvent = (event, data = {}) => {
    dataLayer.push({ event, ...data });
  };

  const applyReveal = () => {
    const items = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = entry.target.getAttribute('data-delay') || 0;
            entry.target.style.transitionDelay = `${delay}ms`;
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    items.forEach((item) => observer.observe(item));
  };

  const initAccordion = () => {
    document.querySelectorAll('.faq-q').forEach((btn) => {
      btn.addEventListener('click', () => {
        const expanded = btn.getAttribute('aria-expanded') === 'true';
        const panel = document.getElementById(btn.getAttribute('aria-controls'));
        btn.setAttribute('aria-expanded', String(!expanded));
        if (panel) {
          panel.hidden = expanded;
        }
      });
    });
  };

  const initCtaTracking = () => {
    document.querySelectorAll('[data-cta]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const type = btn.dataset.type || 'reserve';
        const position = btn.dataset.position || 'fv';
        pushEvent('cta_click', { position, type });
        if (type === 'tel') {
          pushEvent('tel_click');
        }
        if (type === 'map') {
          pushEvent('map_click');
        }
      });
    });
  };

  const initSmoothScroll = () => {
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener('click', (event) => {
        const targetId = link.getAttribute('href');
        if (!targetId || targetId === '#') {
          return;
        }
        const target = document.querySelector(targetId);
        if (target) {
          event.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  };

  const initStickyCta = () => {
    const sticky = document.querySelector('.sticky-cta');
    if (!sticky) return;

    const onScroll = () => {
      const shouldShow = window.scrollY > 240;
      sticky.classList.toggle('is-visible', shouldShow);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  };

  const initForm = () => {
    const form = document.getElementById('reserve-form');
    if (!form) return;

    const formErrors = document.getElementById('form-errors');
    const success = document.getElementById('form-success');
    const type = document.getElementById('type');
    const dateField = document.getElementById('date');
    const dateRequired = document.getElementById('date-required');
    const hpField = form.querySelector('.hp-field');
    let started = false;

    const setFieldError = (id, message) => {
      const el = document.getElementById(id);
      if (el) {
        el.textContent = message || '';
      }
    };

    const clearErrors = () => {
      ['type', 'name', 'email', 'phone', 'date', 'consent'].forEach((key) => {
        setFieldError(`error-${key}`, '');
      });
      if (formErrors) {
        formErrors.hidden = true;
        formErrors.textContent = '';
      }
    };

    const updateDateRequired = () => {
      const isReserve = type.value === 'reserve';
      if (dateRequired) {
        dateRequired.hidden = !isReserve;
      }
      dateField.required = isReserve;
    };

    const validate = () => {
      const errors = [];
      clearErrors();

      if (!type.value) {
        errors.push('種別を選択してください。');
        setFieldError('error-type', '選択してください。');
      }
      if (!form.name.value.trim()) {
        errors.push('お名前を入力してください。');
        setFieldError('error-name', '入力してください。');
      }
      if (!form.email.value.trim()) {
        errors.push('メールを入力してください。');
        setFieldError('error-email', '入力してください。');
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.value)) {
        errors.push('メール形式を確認してください。');
        setFieldError('error-email', '形式が不正です。');
      }
      if (type.value === 'reserve' && !dateField.value) {
        errors.push('来店予約の希望日時を入力してください。');
        setFieldError('error-date', '希望日時を入力してください。');
      }
      if (!form.consent.checked) {
        errors.push('個人情報の取り扱いに同意してください。');
        setFieldError('error-consent', '同意が必要です。');
      }

      if (errors.length && formErrors) {
        formErrors.hidden = false;
        formErrors.innerHTML = `<strong>入力内容を確認してください</strong><ul>${errors
          .map((msg) => `<li>${msg}</li>`)
          .join('')}</ul>`;
      }

      return errors.length === 0;
    };

    form.addEventListener('focusin', () => {
      if (!started) {
        started = true;
        pushEvent('form_start');
      }
    });

    type.addEventListener('change', updateDateRequired);
    updateDateRequired();

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      pushEvent('form_submit');

      if (hpField && hpField.value) {
        return;
      }

      if (!validate()) {
        if (formErrors) {
          formErrors.focus?.();
        }
        return;
      }

      if (success) {
        success.hidden = false;
      }
      pushEvent('form_success');

      form.querySelectorAll('input, select, textarea, button').forEach((el) => {
        el.disabled = true;
      });
    });
  };

  document.addEventListener('DOMContentLoaded', () => {
    applyReveal();
    initAccordion();
    initCtaTracking();
    initSmoothScroll();
    initStickyCta();
    initForm();
  });
})();
