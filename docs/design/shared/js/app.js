/**
 * RumaKost Interactive Application Engine
 * Accessible, WCAG AA Compliant UI Interactivity
 */

function setButtonLoadingContent(btn, spinnerTheme, text) {
  const spinner = document.createElement('span');
  spinner.className = `spinner spinner-sm ${spinnerTheme}`;
  spinner.setAttribute('aria-hidden', 'true');
  const label = document.createElement('span');
  label.textContent = text;
  btn.replaceChildren(spinner, label);
}

document.addEventListener('DOMContentLoaded', () => {
  initModals();
  initToasts();
  initInputMasks();
  initSteppers();
  initPasswordToggles();
  initSearchClears();
  initLiveValidation();
  initForms();
  initDatepickers();
  initSelects();
  initPopoverMenus();
  initNotifPopovers();
  initBadges();
  initBooleanControls();

  // CMP-01 & CMP-07 Debounced Loading Button Demos
  document.querySelectorAll('[data-loading-demo]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.classList.contains('is-loading')) return;
      const origNodes = Array.from(btn.childNodes).map(n => n.cloneNode(true));
      const loadingText = btn.getAttribute('data-loading-text') || 'Memproses...';
      const spinnerTheme = btn.classList.contains('btn-secondary') ? 'spinner-brand' : 'spinner-white';
      btn.classList.add('is-loading');
      btn.setAttribute('aria-busy', 'true');
      setButtonLoadingContent(btn, spinnerTheme, loadingText);
      setTimeout(() => {
        btn.classList.remove('is-loading');
        btn.removeAttribute('aria-busy');
        btn.replaceChildren(...origNodes);
      }, 2000);
    });
  });

  const btnDemoLoading = document.getElementById('btn-demo-loading');
  if (btnDemoLoading) {
    btnDemoLoading.addEventListener('click', () => {
      if (btnDemoLoading.classList.contains('is-loading')) return;
      const origNodes = Array.from(btnDemoLoading.childNodes).map(n => n.cloneNode(true));
      btnDemoLoading.classList.add('is-loading');
      btnDemoLoading.setAttribute('aria-busy', 'true');
      setButtonLoadingContent(btnDemoLoading, 'spinner-brand', 'Menyimpan Kontrak...');
      setTimeout(() => {
        btnDemoLoading.classList.remove('is-loading');
        btnDemoLoading.removeAttribute('aria-busy');
        btnDemoLoading.replaceChildren(...origNodes);
        if (window.showToast) {
          window.showToast('Data kontrak sewa berhasil disimpan! (Async 2s Selesai)', 'brand', false);
        }
      }, 2000);
    });
  }

  // CMP-14 ConfirmDialog Destructive Guard (Wajib ketik HAPUS & isi alasan audit)
  initConfirmDialog();

  // CMP-17 SearchInput Live Filter Demo
  initSearchDemo();

  // CMP-18 PermissionGate RBAC Switcher Demo
  initPermissionGateDemo();

  // CMP-19 SupervisorOverrideModal Demo
  initSupervisorOverride();

  // CMP-02 Keyboard & Drag-and-Drop Uploads
  initCompactUploads();
  initDropzones();

  // CMP-11 & CMP-12 Interactive Composite Controllers
  initCardSelectGroups();
  initSegmentedArcGauges();
  initHeroBranchCarousels();
  initCopyButtons();
  initHatchedCharts();
  initEvidenceCards();
  initKycMaskedCards();
  initChecklistCards();
  initTicketTimelineCards();
  initDataTables();
  initLedgerTables();
  initEmptyStates();
  initAuditBadges();
  initDemoActionTriggers();
  initAvatarFallbacks();
  initTachometerGauges();
  initPillNavGroups();
  initCurrencySandbox();
  initMessageContactWidgets();
  initPublicLandingPage();
  initAuthPortalPage();
  initTenantPortalPage();
  initStaffPortalPage();
  initLegalPage();
});

function renderSegmentedArcSvg(container) {
  if (!container) return;
  const svg = container.querySelector('svg');
  if (!svg) return;

  const svgNs = 'http://www.w3.org/2000/svg';
  const tonePalette = {
    brand: ['#FF8A24', '#F97316', '#EA580C'],
    dark: ['#000000'],
    error: ['#B91C1C']
  };

  const rawPct = Number(container.getAttribute('data-arc-gauge') || 0);
  const pct = Math.max(0, Math.min(100, rawPct));
  const segments = Math.max(4, Number(container.getAttribute('data-arc-segments') || 12));
  const tone = container.getAttribute('data-arc-tone') || 'brand';
  const colors = tonePalette[tone] || tonePalette.brand;

  let activeCount = Math.round((pct / 100) * segments);
  if (pct > 0 && activeCount === 0) activeCount = 1;

  const cx = 66;
  const cy = 60;
  const rIn = 40.5;
  const rOut = 54.5;
  const slotDeg = 180 / segments;
  const gapDeg = 5.4;
  const segDeg = slotDeg - gapDeg;
  const toRad = deg => (deg * Math.PI) / 180;

  svg.textContent = '';

  for (let i = 0; i < segments; i++) {
    const a0 = 180 - (i * slotDeg + gapDeg / 2);
    const a1 = a0 - segDeg;

    const x0o = (cx + rOut * Math.cos(toRad(a0))).toFixed(2);
    const y0o = (cy - rOut * Math.sin(toRad(a0))).toFixed(2);
    const x1o = (cx + rOut * Math.cos(toRad(a1))).toFixed(2);
    const y1o = (cy - rOut * Math.sin(toRad(a1))).toFixed(2);
    const x1i = (cx + rIn * Math.cos(toRad(a1))).toFixed(2);
    const y1i = (cy - rIn * Math.sin(toRad(a1))).toFixed(2);
    const x0i = (cx + rIn * Math.cos(toRad(a0))).toFixed(2);
    const y0i = (cy - rIn * Math.sin(toRad(a0))).toFixed(2);

    const isActive = i < activeCount;
    const colorIdx = colors.length > 1
      ? Math.min(colors.length - 1, Math.floor((i / Math.max(1, activeCount - 1)) * colors.length))
      : 0;
    const fillColor = isActive ? colors[colorIdx] : '#E2E8F0';

    const path = document.createElementNS(svgNs, 'path');
    path.setAttribute('d', `M ${x0o} ${y0o} A ${rOut} ${rOut} 0 0 1 ${x1o} ${y1o} L ${x1i} ${y1i} A ${rIn} ${rIn} 0 0 0 ${x0i} ${y0i} Z`);
    path.setAttribute('fill', fillColor);
    path.setAttribute('stroke', fillColor);
    path.setAttribute('stroke-width', '2.5');
    path.setAttribute('stroke-linejoin', 'round');
    svg.appendChild(path);
  }
}

function initSegmentedArcGauges() {
  document.querySelectorAll('[data-arc-gauge]').forEach(renderSegmentedArcSvg);
}

function initCardSelectGroups() {
  document.querySelectorAll('[data-card-select-group]').forEach(card => {
    card.addEventListener('click', () => {
      const groupName = card.getAttribute('data-card-select-group');
      if (!groupName) return;
      document.querySelectorAll(`[data-card-select-group="${groupName}"]`).forEach(sibling => {
        const isCurrent = sibling === card;
        sibling.classList.toggle('is-selected', isCurrent);
        sibling.setAttribute('aria-pressed', String(isCurrent));
        const iconBox = sibling.querySelector('.icon-box');
        if (iconBox) {
          iconBox.classList.toggle('icon-box-brand', isCurrent);
          iconBox.classList.toggle('icon-box-neutral', !isCurrent);
        }
        const badge = sibling.querySelector('.badge[data-select-badge]');
        if (badge) {
          badge.classList.toggle('badge-brand', isCurrent);
          badge.classList.toggle('badge-neutral', !isCurrent);
          badge.textContent = isCurrent ? 'Terpilih' : 'Interaktif';
        }
      });
    });
  });
}

function formatWithDigitCaret(input, formatFn) {
  const raw = input.value;
  const caret = input.selectionStart ?? raw.length;
  const atEnd = caret >= raw.length;
  const digitsBefore = raw.slice(0, caret).replace(/[^0-9]/g, '').length;
  const formatted = formatFn(raw);
  if (raw === formatted) return;
  input.value = formatted;
  if (document.activeElement === input && typeof input.setSelectionRange === 'function') {
    if (atEnd) {
      input.setSelectionRange(formatted.length, formatted.length);
      return;
    }
    let pos = 0;
    let seen = 0;
    while (pos < formatted.length && seen < digitsBefore) {
      if (/[0-9]/.test(formatted[pos])) seen++;
      pos++;
    }
    input.setSelectionRange(pos, pos);
  }
}

function normalizeCurrencyPaste(raw, maxDigits) {
  const trimmed = String(raw || '').trim();
  const isNegative = /^-/.test(trimmed) || /^\(.*\)$/.test(trimmed);
  let normalizedText = trimmed.replace(/,\d{1,2}$/, '');
  if (/,/.test(trimmed)) {
    normalizedText = normalizedText.replace(/\.\d{1,2}$/, '');
  }
  const rawDigits = normalizedText.replace(/[^0-9]/g, '');
  const digits = rawDigits.slice(0, maxDigits);
  return { digits, isNegative, wasTruncated: rawDigits.length > maxDigits };
}

function formatCurrencyDigits(digits, maxDigits) {
  const clean = String(digits || '').replace(/[^0-9]/g, '').slice(0, maxDigits);
  if (!clean) return '';
  const normalized = clean.replace(/^0+(?=\d)/, '');
  return normalized.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

function initInputMasks() {
  document.querySelectorAll('[data-currency-input]').forEach(input => {
    const maxDigits = parseInt(input.getAttribute('data-max-digits') || '13', 10);
    const formatCurrency = (raw) => formatCurrencyDigits(raw, maxDigits);
    const syncRawAttr = () => {
      const clean = input.value.replace(/[^0-9]/g, '');
      input.setAttribute('data-raw-value', clean);
    };

    syncRawAttr();

    input.addEventListener('keydown', (e) => {
      if (e.key === '-' || e.key === 'e' || e.key === 'E' || e.key === '+') {
        e.preventDefault();
        input.dispatchEvent(new CustomEvent('currency:rejected', {
          detail: { reason: 'negative', message: 'Nominal Rupiah tidak boleh bernilai negatif.' }
        }));
        return;
      }

      if (e.key === 'Backspace' && input.selectionStart === input.selectionEnd) {
        const pos = input.selectionStart ?? 0;
        if (pos > 1 && input.value[pos - 1] === '.') {
          e.preventDefault();
          const before = input.value.slice(0, pos - 2);
          const after = input.value.slice(pos);
          const nextRaw = before + after;
          const digitsBefore = before.replace(/[^0-9]/g, '').length;
          const formatted = formatCurrency(nextRaw);
          input.value = formatted;
          let nextPos = 0;
          let seen = 0;
          while (nextPos < formatted.length && seen < digitsBefore) {
            if (/[0-9]/.test(formatted[nextPos])) seen++;
            nextPos++;
          }
          input.setSelectionRange(nextPos, nextPos);
          syncRawAttr();
          input.dispatchEvent(new Event('input', { bubbles: true }));
        }
      }
    });

    input.addEventListener('paste', (e) => {
      const pasted = e.clipboardData?.getData('text');
      if (typeof pasted !== 'string') return;
      e.preventDefault();
      const parsed = normalizeCurrencyPaste(pasted, maxDigits);
      if (parsed.isNegative) {
        input.dispatchEvent(new CustomEvent('currency:rejected', {
          detail: { reason: 'negative', message: 'Tempelan nominal negatif ditolak; masukkan nilai positif.' }
        }));
        return;
      }
      if (!parsed.digits) {
        input.dispatchEvent(new CustomEvent('currency:rejected', {
          detail: { reason: 'non-numeric', message: 'Tempelan tidak memuat angka nominal yang valid.' }
        }));
        return;
      }
      input.value = formatCurrency(parsed.digits);
      syncRawAttr();
      input.dispatchEvent(new Event('input', { bubbles: true }));
      if (parsed.wasTruncated) {
        input.dispatchEvent(new CustomEvent('currency:rejected', {
          detail: { reason: 'max-digits', message: `Nominal dibatasi maksimal ${maxDigits} digit.` }
        }));
      }
    });

    input.addEventListener('input', () => {
      formatWithDigitCaret(input, formatCurrency);
      syncRawAttr();
    });
  });

  document.querySelectorAll('[data-phone-id]').forEach(input => {
    const formatPhone = (raw) => {
      let digits = raw.replace(/[^0-9]/g, '');
      if (digits.startsWith('62') && (raw.trim().startsWith('+62') || digits.startsWith('628'))) {
        digits = digits.slice(2);
      }
      digits = digits.replace(/^0+/, '').slice(0, 12);
      if (!digits) return '';
      return digits.replace(/(\d{1,3})(\d{0,4})(\d{0,5})/, (_, a, b, c) => a + (b ? '-' + b : '') + (c ? '-' + c : ''));
    };
    input.addEventListener('input', () => formatWithDigitCaret(input, formatPhone));
  });
}

function initSteppers() {
  document.querySelectorAll('[data-stepper]').forEach(stepper => {
    const decBtn = stepper.querySelector('[data-stepper-dec]');
    const incBtn = stepper.querySelector('[data-stepper-inc]');
    const valEl = stepper.querySelector('[data-stepper-val]');
    const hiddenInput = stepper.querySelector('[data-stepper-input]');
    if (!decBtn || !incBtn || !valEl) return;

    const min = parseInt(stepper.getAttribute('data-min') || '1', 10);
    const max = parseInt(stepper.getAttribute('data-max') || '3', 10);

    const sync = (nextVal) => {
      const clamped = Math.max(min, Math.min(max, nextVal));
      valEl.textContent = String(clamped);
      if (hiddenInput) hiddenInput.value = String(clamped);
      decBtn.disabled = clamped <= min;
      incBtn.disabled = clamped >= max;
    };

    sync(parseInt(valEl.textContent, 10) || min);
    decBtn.addEventListener('click', () => sync((parseInt(valEl.textContent, 10) || min) - 1));
    incBtn.addEventListener('click', () => sync((parseInt(valEl.textContent, 10) || min) + 1));
  });
}

function initPasswordToggles() {
  const eyeOpenSvg = '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';
  const eyeClosedSvg = '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>';

  document.querySelectorAll('[data-password-toggle]').forEach(btn => {
    const target = document.getElementById(btn.getAttribute('data-password-toggle'));
    if (!target) return;
    btn.addEventListener('click', () => {
      const showText = target.type === 'password';
      target.type = showText ? 'text' : 'password';
      btn.setAttribute('aria-pressed', String(showText));
      btn.setAttribute('aria-label', showText ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi');
      btn.innerHTML = showText ? eyeClosedSvg : eyeOpenSvg;
    });
  });
}

function initSearchClears() {
  document.querySelectorAll('[data-search-clear]').forEach(btn => {
    const input = document.getElementById(btn.getAttribute('data-search-clear'));
    if (!input) return;
    const syncVisibility = () => {
      btn.hidden = !input.value;
    };
    syncVisibility();
    input.addEventListener('input', syncVisibility);
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && input.value) {
        e.preventDefault();
        e.stopPropagation();
        input.value = '';
        syncVisibility();
        input.dispatchEvent(new Event('input', { bubbles: true }));
      }
    });
    btn.addEventListener('click', () => {
      input.value = '';
      syncVisibility();
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.focus();
    });
  });
}

function validateUploadFile(file, maxMb = 5, allowedKind = 'image') {
  if (!file) return { valid: false, message: 'Tidak ada berkas yang dipilih.' };
  const isPdf = allowedKind === 'pdf';
  const allowedTypes = isPdf ? ['application/pdf'] : ['image/jpeg', 'image/png'];
  const extPattern = isPdf ? /\.pdf$/i : /\.(jpe?g|png)$/i;
  const hasValidMime = allowedTypes.includes(file.type);
  const hasValidExt = extPattern.test(file.name);
  if (!hasValidMime && !(file.type === '' && hasValidExt)) {
    return {
      valid: false,
      message: isPdf ? 'Format berkas harus PDF.' : 'Format berkas harus JPG atau PNG.'
    };
  }
  if (file.size > maxMb * 1024 * 1024) {
    return { valid: false, message: `Ukuran berkas melebihi batas maksimal ${maxMb} MB.` };
  }
  return { valid: true };
}

function formatUploadSize(bytes) {
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function setErrorMessageContent(errEl, message) {
  if (!errEl || !message) return;
  let textSpan = errEl.querySelector('.error-message-text');
  if (!textSpan) {
    const svg = errEl.querySelector('svg');
    Array.from(errEl.childNodes).forEach(node => {
      if (node !== svg) node.remove();
    });
    textSpan = document.createElement('span');
    textSpan.className = 'error-message-text';
    errEl.appendChild(textSpan);
  }
  textSpan.textContent = message;
}

function prependDescribedById(targetEl, id) {
  if (!targetEl || !id) return;
  const prev = (targetEl.getAttribute('aria-describedby') || '')
    .split(/\s+/)
    .filter(token => token && token !== id);
  prev.unshift(id);
  targetEl.setAttribute('aria-describedby', prev.join(' '));
}

function renderFieldError(wrapper, targetEl, message, isStatic = false) {
  if (!wrapper) return;
  wrapper.classList.add('has-error');
  if (targetEl) {
    targetEl.classList.add('has-error');
    const pillBox = targetEl.closest('.pill-input-box');
    if (pillBox) pillBox.classList.add('has-error');
    targetEl.setAttribute('aria-invalid', 'true');
  }
  const existingStatic = wrapper.querySelector('.error-message[data-static-error="true"]');
  if (isStatic && existingStatic) {
    if (message) setErrorMessageContent(existingStatic, message);
    existingStatic.style.display = 'flex';
    if (targetEl && existingStatic.id) prependDescribedById(targetEl, existingStatic.id);
    return;
  }
  const existingGen = wrapper.querySelector('.error-message[data-generated-error="true"]');
  if (existingGen) existingGen.remove();

  const err = document.createElement('span');
  err.className = 'error-message';
  if (targetEl && targetEl.type === 'checkbox') {
    err.classList.add('is-flush');
  }
  err.setAttribute('data-generated-error', 'true');
  err.setAttribute('role', 'alert');
  const errId = `${(targetEl && targetEl.id) || 'field'}-err`;
  err.id = errId;
  err.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>';
  const textNode = document.createElement('span');
  textNode.className = 'error-message-text';
  textNode.textContent = message;
  err.appendChild(textNode);

  if (targetEl) prependDescribedById(targetEl, errId);

  const hintEl = Array.from(wrapper.children).find(el => el.classList.contains('input-hint'));
  if (hintEl) {
    wrapper.insertBefore(err, hintEl);
  } else {
    wrapper.appendChild(err);
  }
}

function clearFieldError(wrapper, targetEl) {
  const staticIds = [];
  if (wrapper) {
    wrapper.classList.remove('has-error');
    wrapper.querySelectorAll('.error-message[data-generated-error="true"]').forEach(gen => gen.remove());
    wrapper.querySelectorAll('.error-message[data-static-error="true"]').forEach(st => {
      if (st.id) staticIds.push(st.id);
      st.style.display = 'none';
    });
  }
  if (targetEl) {
    targetEl.classList.remove('has-error');
    const pillBox = targetEl.closest('.pill-input-box');
    if (pillBox) pillBox.classList.remove('has-error');
    targetEl.removeAttribute('aria-invalid');
    const removeIds = new Set(staticIds);
    if (targetEl.id) removeIds.add(`${targetEl.id}-err`);
    else removeIds.add('field-err');
    const described = (targetEl.getAttribute('aria-describedby') || '')
      .split(/\s+/)
      .filter(id => id && !removeIds.has(id));
    if (described.length) targetEl.setAttribute('aria-describedby', described.join(' '));
    else targetEl.removeAttribute('aria-describedby');
  }
}

function initCompactUploads() {
  document.querySelectorAll('[data-compact-upload]').forEach(box => {
    const fileInput = box.querySelector('input[type="file"]');
    const nameEl = box.querySelector('[data-upload-filename]');
    if (!fileInput || !nameEl) return;

    const maxMb = parseInt(box.getAttribute('data-max-mb') || '5', 10);
    const uploadKind = box.getAttribute('data-upload-kind') || 'image';
    const wrapper = box.closest('.input-wrapper');
    const defaultText = nameEl.textContent.trim() || 'Belum ada berkas terpilih';
    const parentForm = box.closest('form');

    fileInput.addEventListener('change', () => {
      const file = fileInput.files && fileInput.files[0];
      if (!file) {
        nameEl.textContent = defaultText;
        box.classList.remove('has-error');
        clearFieldError(wrapper, fileInput);
        return;
      }
      const check = validateUploadFile(file, maxMb, uploadKind);
      if (!check.valid) {
        fileInput.value = '';
        nameEl.textContent = 'Berkas ditolak';
        box.classList.add('has-error');
        renderFieldError(wrapper, fileInput, check.message);
        if (window.showToast) window.showToast(check.message, 'error', true);
        return;
      }
      box.classList.remove('has-error');
      clearFieldError(wrapper, fileInput);
      nameEl.textContent = `${file.name} (${formatUploadSize(file.size)})`;
      if (window.showToast) {
        window.showToast(`Berkas "${file.name}" siap diunggah.`, 'success', false);
      }
    });

    if (parentForm) {
      parentForm.addEventListener('reset', () => {
        setTimeout(() => {
          nameEl.textContent = defaultText;
          box.classList.remove('has-error');
          clearFieldError(wrapper, fileInput);
        }, 0);
      });
    }
  });
}

function initDropzones() {
  document.querySelectorAll('[data-dropzone]').forEach(zone => {
    const inputId = zone.getAttribute('data-dropzone');
    const fileInput = document.getElementById(inputId);
    const statusEl = zone.querySelector('[data-dropzone-status]');
    if (!fileInput) return;

    const maxMb = parseInt(zone.getAttribute('data-max-mb') || '5', 10);
    const wrapper = zone.closest('.input-wrapper');

    const handleSelectedFile = (file) => {
      if (!file) return;
      const check = validateUploadFile(file, maxMb);
      if (!check.valid) {
        fileInput.value = '';
        zone.classList.add('has-error');
        if (statusEl) {
          statusEl.textContent = 'Unggah ulang foto berformat JPG atau PNG maksimal 5 MB.';
        }
        renderFieldError(wrapper, zone, check.message);
        if (window.showToast) window.showToast(check.message, 'error', true);
        return;
      }
      zone.classList.remove('has-error');
      clearFieldError(wrapper, zone);
      if (statusEl) {
        statusEl.textContent = `Berkas terpilih: ${file.name} (${formatUploadSize(file.size)})`;
      }
      if (window.showToast) {
        window.showToast(`Berkas "${file.name}" siap diunggah.`, 'success', false);
      }
      fileInput.dispatchEvent(new CustomEvent('dropzone:selected', {
        detail: { file, zone, statusEl, wrapper }
      }));
    };

    const isDisabled = () => zone.classList.contains('is-disabled') || fileInput.disabled;

    zone.addEventListener('click', (e) => {
      if (isDisabled()) return;
      if (e.target !== fileInput) fileInput.click();
    });

    zone.addEventListener('keydown', (e) => {
      if (isDisabled()) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        fileInput.click();
      }
    });

    zone.addEventListener('dragenter', (e) => {
      if (isDisabled()) return;
      e.preventDefault();
      e.stopPropagation();
      zone.classList.add('is-dragover');
    });

    zone.addEventListener('dragover', (e) => {
      if (isDisabled()) return;
      e.preventDefault();
      e.stopPropagation();
      if (e.dataTransfer) e.dataTransfer.dropEffect = 'copy';
      zone.classList.add('is-dragover');
    });

    zone.addEventListener('dragleave', (e) => {
      e.stopPropagation();
      if (!e.relatedTarget || !zone.contains(e.relatedTarget)) {
        zone.classList.remove('is-dragover');
      }
    });

    zone.addEventListener('drop', (e) => {
      if (isDisabled()) return;
      e.preventDefault();
      e.stopPropagation();
      zone.classList.remove('is-dragover');
      const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (!file) return;
      try {
        const dt = new DataTransfer();
        dt.items.add(file);
        fileInput.files = dt.files;
      } catch (_) {
        // Fallback for environments where DataTransfer constructor is restricted
      }
      handleSelectedFile(file);
    });

    fileInput.addEventListener('change', () => {
      const file = fileInput.files && fileInput.files[0];
      handleSelectedFile(file);
    });
  });
}

function renderHighlightText(el, rawQuery) {
  const original = el.getAttribute('data-hl-text') || el.textContent || '';
  const q = rawQuery.trim();
  while (el.firstChild) el.removeChild(el.firstChild);
  if (!q) {
    el.appendChild(document.createTextNode(original));
    return;
  }

  const lower = original.toLowerCase();
  const qLower = q.toLowerCase();
  let cursor = 0;
  let idx = lower.indexOf(qLower, cursor);
  while (idx !== -1) {
    if (idx > cursor) {
      el.appendChild(document.createTextNode(original.slice(cursor, idx)));
    }
    const mark = document.createElement('mark');
    mark.className = 'search-highlight';
    mark.textContent = original.slice(idx, idx + q.length);
    el.appendChild(mark);
    cursor = idx + q.length;
    idx = lower.indexOf(qLower, cursor);
  }
  if (cursor < original.length) {
    el.appendChild(document.createTextNode(original.slice(cursor)));
  }
}

function initSearchDemo() {
  const root = document.getElementById('cmp-17');
  const input = document.getElementById('cmp17-search-input');
  const clearBtn = document.getElementById('cmp17-clear-btn');
  const resetBtn = document.getElementById('cmp17-reset-btn');
  const emptyBox = document.getElementById('cmp17-empty');
  const emptyDesc = document.getElementById('cmp17-empty-desc');
  const countEl = document.getElementById('cmp17-result-count');
  const spinnerWrap = document.getElementById('cmp17-spinner');
  const loadingToggle = document.getElementById('cmp17-loading-toggle');
  const skeletonBox = document.getElementById('cmp17-skeleton');
  if (!root || !input || !clearBtn) return;

  const rows = Array.from(root.querySelectorAll('[data-search-item]'));
  const presetBtns = Array.from(root.querySelectorAll('[data-search-preset]'));
  let loadingTimer = null;

  const syncLabel = loadingToggle ? loadingToggle.querySelector('[data-sync-label]') : null;

  function setSyncButtonState(isSyncing) {
    if (!loadingToggle) return;
    loadingToggle.setAttribute('aria-pressed', isSyncing ? 'true' : 'false');
    loadingToggle.classList.toggle('is-syncing', isSyncing);
    if (syncLabel) {
      syncLabel.textContent = isSyncing ? 'Menyinkronkan...' : 'Segarkan';
    }
  }

  function clearLoadingState() {
    if (loadingTimer) {
      clearTimeout(loadingTimer);
      loadingTimer = null;
    }
    if (spinnerWrap) spinnerWrap.hidden = true;
    if (skeletonBox) skeletonBox.hidden = true;
    input.removeAttribute('aria-busy');
    setSyncButtonState(false);
  }

  function syncPresetActive() {
    const val = input.value.trim().toLowerCase();
    presetBtns.forEach(btn => {
      const preset = (btn.getAttribute('data-search-preset') || '').toLowerCase();
      btn.classList.toggle('active', val === preset);
    });
  }

  function applyFilter() {
    clearLoadingState();
    const raw = input.value;
    const q = raw.trim().toLowerCase();
    clearBtn.hidden = raw.length === 0;

    const visibleRows = [];
    rows.forEach(row => {
      const text = (row.getAttribute('data-search-item') || '').toLowerCase();
      const match = !q || text.includes(q);
      row.hidden = !match;
      row.classList.remove('is-last-visible');
      row.querySelectorAll('[data-hl-text]').forEach(el => {
        renderHighlightText(el, match ? raw.trim() : '');
      });
      if (match) visibleRows.push(row);
    });

    if (visibleRows.length > 0) {
      visibleRows[visibleRows.length - 1].classList.add('is-last-visible');
    }

    if (countEl && (!spinnerWrap || spinnerWrap.hidden)) {
      countEl.textContent = 'Menampilkan ' + visibleRows.length + ' dari ' + rows.length + ' unit';
    }

    if (emptyBox) {
      emptyBox.hidden = visibleRows.length > 0;
      if (emptyDesc) {
        emptyDesc.textContent = visibleRows.length === 0 && q
          ? 'Tidak ada unit atau penghuni yang cocok dengan "' + raw.trim() + '".'
          : 'Tidak ada hasil yang cocok dengan kata kunci pencarian.';
      }
    }

    syncPresetActive();
  }

  function clearSearch() {
    input.value = '';
    applyFilter();
    input.focus();
  }

  input.addEventListener('input', applyFilter);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && input.value.length > 0) {
      e.preventDefault();
      clearSearch();
    }
  });
  clearBtn.addEventListener('click', clearSearch);
  if (resetBtn) resetBtn.addEventListener('click', clearSearch);

  presetBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      input.value = btn.getAttribute('data-search-preset') || '';
      applyFilter();
      input.focus();
    });
  });

  rows.forEach(row => {
    row.addEventListener('click', () => {
      const label = row.getAttribute('data-row-label') || 'unit kamar';
      if (typeof window.showToast === 'function') {
        window.showToast('Membuka ringkasan ' + label + '.', 'info');
      }
    });
  });

  if (loadingToggle && spinnerWrap) {
    const stopLoading = () => {
      clearLoadingState();
      applyFilter();
    };

    loadingToggle.addEventListener('click', () => {
      if (!spinnerWrap.hidden) {
        stopLoading();
        return;
      }
      spinnerWrap.hidden = false;
      rows.forEach(row => { row.hidden = true; });
      if (emptyBox) emptyBox.hidden = true;
      if (skeletonBox) skeletonBox.hidden = false;
      input.setAttribute('aria-busy', 'true');
      setSyncButtonState(true);
      if (countEl) countEl.textContent = 'Menyinkronkan direktori kamar...';
      loadingTimer = setTimeout(stopLoading, 1200);
    });
  }

  applyFilter();

  // Varian 2: Inset Search inside White Card
  const insetInput = document.getElementById('cmp17-inset-input');
  const insetClear = document.getElementById('cmp17-inset-clear');
  const insetReset = document.getElementById('cmp17-inset-reset-btn');
  const insetEmpty = document.getElementById('cmp17-inset-empty');
  const insetCount = document.getElementById('cmp17-inset-count');
  const insetItems = Array.from(root.querySelectorAll('[data-inset-search-item]'));

  if (insetInput && insetClear) {
    const applyInsetFilter = () => {
      const raw = insetInput.value;
      const q = raw.trim().toLowerCase();
      insetClear.hidden = raw.length === 0;
      const visible = [];
      insetItems.forEach(item => {
        const text = (item.getAttribute('data-inset-search-item') || '').toLowerCase();
        const match = !q || text.includes(q);
        item.hidden = !match;
        item.classList.remove('is-last-visible');
        if (match) visible.push(item);
      });
      if (visible.length > 0) visible[visible.length - 1].classList.add('is-last-visible');
      if (insetCount) insetCount.textContent = visible.length + ' antrean';
      if (insetEmpty) insetEmpty.hidden = visible.length > 0;
    };

    const clearInset = () => {
      insetInput.value = '';
      applyInsetFilter();
      insetInput.focus();
    };

    insetInput.addEventListener('input', applyInsetFilter);
    insetInput.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && insetInput.value.length > 0) {
        e.preventDefault();
        clearInset();
      }
    });
    insetClear.addEventListener('click', clearInset);
    if (insetReset) insetReset.addEventListener('click', clearInset);
    applyInsetFilter();
  }

  // Varian 3A & 3B: Public Hero Search Bars (Orange Atmospheric & Photo Backdrop SCR-001)
  const heroCatalog = [
    { branch: 'Cilandak', branchKey: 'cilandak', type: 'standard', label: 'Standard AC', price: 1450000 },
    { branch: 'Cilandak', branchKey: 'cilandak', type: 'deluxe', label: 'Deluxe Balkon', price: 1950000 },
    { branch: 'Cilandak', branchKey: 'cilandak', type: 'suite', label: 'Suite Executive', price: 2650000 },
    { branch: 'Setiabudi', branchKey: 'setiabudi', type: 'standard', label: 'Standard AC', price: 1550000 },
    { branch: 'Setiabudi', branchKey: 'setiabudi', type: 'deluxe', label: 'Deluxe Balkon', price: 2150000 },
    { branch: 'Kemang', branchKey: 'kemang', type: 'suite', label: 'Suite Executive', price: 2800000 }
  ];

  function bindHeroSearchShowcase({ inputId, clearId, selectWrapId, submitId, feedbackId, filterKey, matchBadgeClass, emptyBadgeClass }) {
    const hInput = document.getElementById(inputId);
    const hClear = document.getElementById(clearId);
    const hSelectWrap = document.getElementById(selectWrapId);
    const hSubmit = document.getElementById(submitId);
    const hFeedback = document.getElementById(feedbackId);
    if (!hInput || !hClear || !hFeedback) return;

    const hiddenSelect = hSelectWrap ? hSelectWrap.querySelector('input.select-value') : null;

    const renderFeedback = (announceToast) => {
      const raw = hInput.value.trim();
      const q = raw.toLowerCase();
      const filterVal = hiddenSelect ? hiddenSelect.value : 'all';
      hClear.hidden = hInput.value.length === 0;

      const matches = heroCatalog.filter(item => {
        const keyOk = filterVal === 'all' || item[filterKey] === filterVal;
        const text = (item.branch + ' ' + item.label).toLowerCase();
        const queryOk = !q || text.includes(q);
        return keyOk && queryOk;
      });

      while (hFeedback.firstChild) hFeedback.removeChild(hFeedback.firstChild);
      const summary = document.createElement('span');
      const badge = document.createElement('span');

      if (matches.length === 0) {
        summary.textContent = 'Belum ada unit siap huni untuk kata kunci "' + (raw || filterVal) + '".';
        badge.className = 'badge ' + (emptyBadgeClass || 'badge-neutral') + ' badge-sm';
        badge.textContent = '0 unit cocok';
      } else {
        const minPrice = Math.min(...matches.map(m => m.price));
        const branches = Array.from(new Set(matches.map(m => m.branch))).join(', ');
        summary.textContent = matches.length + ' unit siap huni ditemukan di ' + branches;
        badge.className = 'badge ' + (matchBadgeClass || 'badge-brand') + ' badge-sm';
        badge.textContent = 'Mulai Rp ' + minPrice.toLocaleString('id-ID') + '/bln';
      }

      hFeedback.appendChild(summary);
      hFeedback.appendChild(badge);

      if (announceToast && typeof window.showToast === 'function') {
        window.showToast(
          matches.length > 0
            ? 'Menemukan ' + matches.length + ' unit tersedia yang cocok.'
            : 'Tidak ada unit tersedia untuk filter tersebut.',
          matches.length > 0 ? 'success' : 'info'
        );
      }
    };

    const clearHero = () => {
      hInput.value = '';
      renderFeedback(false);
      hInput.focus();
    };

    hInput.addEventListener('input', () => renderFeedback(false));
    hInput.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && hInput.value.length > 0) {
        e.preventDefault();
        clearHero();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        renderFeedback(true);
      }
    });
    hClear.addEventListener('click', clearHero);
    if (hiddenSelect) hiddenSelect.addEventListener('change', () => renderFeedback(false));
    if (hSubmit) hSubmit.addEventListener('click', () => renderFeedback(true));

    renderFeedback(false);
  }

  bindHeroSearchShowcase({
    inputId: 'cmp17-hero-input',
    clearId: 'cmp17-hero-clear',
    selectWrapId: 'cmp17-hero-type-select',
    submitId: 'cmp17-hero-submit',
    feedbackId: 'cmp17-hero-feedback',
    filterKey: 'type',
    matchBadgeClass: 'badge-white',
    emptyBadgeClass: 'badge-white'
  });

  bindHeroSearchShowcase({
    inputId: 'cmp17-photo-input',
    clearId: 'cmp17-photo-clear',
    selectWrapId: 'cmp17-photo-branch-select',
    submitId: 'cmp17-photo-submit',
    feedbackId: 'cmp17-photo-feedback',
    filterKey: 'branchKey',
    matchBadgeClass: 'badge-brand',
    emptyBadgeClass: 'badge-neutral'
  });
}

function initPermissionGateDemo() {
  const root = document.getElementById('cmp18-permission-gate');
  if (!root) return;

  const buttons = Array.from(root.querySelectorAll('[data-role-switch]'));
  const roleBadge = document.getElementById('rbac-active-role');
  const roleCodeEl = document.getElementById('rbac-role-code');
  const roleScopeEl = document.getElementById('rbac-role-scope');

  const bankAllowPanel = root.querySelector('[data-rbac-panel="bank-allow"]');
  const bankDenyPanel = root.querySelector('[data-rbac-panel="bank-deny"]');
  const bankBadgeEl = document.getElementById('gate-bank-badge');
  const bankDenyTextEl = document.getElementById('gate-bank-deny-text');

  const voidOwnerPanel = root.querySelector('[data-rbac-panel="void-owner"]');
  const voidFinancePanel = root.querySelector('[data-rbac-panel="void-finance"]');
  const voidDenyPanel = root.querySelector('[data-rbac-panel="void-deny"]');
  const voidBadgeEl = document.getElementById('gate-void-badge');
  const voidDenyTextEl = document.getElementById('gate-void-deny-text');

  const rateEditBtn = document.getElementById('gate-rate-edit-btn');
  const rateBadgeEl = document.getElementById('gate-rate-badge');
  const rateCaptionEl = document.getElementById('gate-rate-caption');

  const kycDataPanel = root.querySelector('[data-rbac-panel="kyc-data"]');
  const kycDenyPanel = root.querySelector('[data-rbac-panel="kyc-deny"]');
  const kycBadgeEl = document.getElementById('gate-kyc-badge');
  const kycNikEl = document.getElementById('gate-kyc-nik');
  const kycMaskPillEl = document.getElementById('gate-kyc-mask-pill');
  const kycFullBtn = document.getElementById('gate-kyc-full-btn');
  const kycAuditBtn = document.getElementById('gate-kyc-audit-btn');
  const kycCaptionEl = document.getElementById('gate-kyc-caption');
  const kycDenyTextEl = document.getElementById('gate-kyc-deny-text');

  const ROLE_POLICIES = {
    owner: {
      code: 'Otoritas Utama',
      label: 'Owner',
      scope: 'Kendali penuh seluruh cabang properti, rekening bank resmi, & otorisasi transaksi kas.',
      bank: { allowed: true, badge: 'Akses Penuh', tone: 'badge-brand' },
      void: { mode: 'owner', badge: 'Otorisasi Langsung', tone: 'badge-dark' },
      rate: { allowed: true, badge: 'Kontrol Aktif', tone: 'badge-brand', caption: 'Tombol pengelolaan tarif dan kontrak ditampilkan penuh untuk Owner & Branch Manager.' },
      kyc: { mode: 'full', badge: 'Data Penuh', tone: 'badge-brand', nik: '3273014508960004', caption: 'Foto KTP diakses melalui tautan aman terenkripsi.' }
    },
    branch_manager: {
      code: 'Manajemen Cabang',
      label: 'Branch Manager',
      scope: 'Operasional cabang tugas: inventaris kamar, tarif, handover, tiket, & data penghuni cabang.',
      bank: { allowed: false, badge: 'Terkunci', tone: 'badge-neutral', deny: 'Ditolak (403) — Branch Manager tidak dapat mengubah rekening bank resmi cabang.' },
      void: { mode: 'deny', badge: 'Akses Diblokir', tone: 'badge-error', deny: 'Modul void buku kas hanya untuk Finance (ajukan) & Owner (persetujuan).' },
      rate: { allowed: true, badge: 'Kontrol Aktif', tone: 'badge-brand', caption: 'Branch Manager dapat memperbarui tarif kamar & kontrak di cabang penugasannya.' },
      kyc: { mode: 'full', badge: 'Data Penuh', tone: 'badge-brand', nik: '3273014508960004', caption: 'Foto KTP penghuni cabang diakses melalui tautan terenkripsi.' }
    },
    finance: {
      code: 'Keuangan Cabang',
      label: 'Finance',
      scope: 'Verifikasi bukti transfer, kelola invoice, & pengajuan void kas dengan aturan Zero Self-Approval.',
      bank: { allowed: false, badge: 'Terkunci', tone: 'badge-neutral', deny: 'Ditolak (403) — Finance tidak berwenang mengubah rekening bank cabang.' },
      void: { mode: 'finance', badge: 'Butuh Approval', tone: 'badge-brand' },
      rate: { allowed: false, badge: 'Disembunyikan', tone: 'badge-neutral', caption: 'Tombol ubah tarif & kontrak dihilangkan oleh PermissionGate; hanya ringkasan baca-saja yang tampil.' },
      kyc: { mode: 'deny', badge: 'Dibatasi UU PDP', tone: 'badge-neutral', deny: 'Finance memeriksa bukti pembayaran & invoice tanpa akses dokumen KTP penghuni.' }
    },
    caretaker: {
      code: 'Operasional Unit',
      label: 'Caretaker',
      scope: 'Pencatatan meteran listrik + foto, housekeeping checklist, tamu, & progres tiket tanpa akses kas/KTP.',
      bank: { allowed: false, badge: 'Terkunci', tone: 'badge-neutral', deny: 'Hanya Owner yang berwenang mengakses konfigurasi rekening cabang.' },
      void: { mode: 'deny', badge: 'Akses Diblokir', tone: 'badge-error', deny: 'Segregation of Duties — Caretaker dilarang menyentuh transaksi kas atau pembatalan.' },
      rate: { allowed: false, badge: 'Disembunyikan', tone: 'badge-neutral', caption: 'Aksi ubah tarif & kontrak dihilangkan dari toolbar staf lapangan.' },
      kyc: { mode: 'masked', badge: 'Masking UU PDP', tone: 'badge-neutral', nik: '3273********0004', caption: 'Foto KTP disembunyikan (ZERO ACCESS) — Caretaker hanya melihat NIK ter-mask.' }
    },
    tenant: {
      code: 'Portal Penghuni',
      label: 'Tenant',
      scope: 'Portal mandiri penghuni (Anti-IDOR): hanya lihat kontrak, tagihan, bukti meteran, & tiket milik sendiri.',
      bank: { allowed: false, badge: 'Baca Rekening', tone: 'badge-neutral', deny: 'Penghuni hanya melihat rekening tujuan transfer resmi (hanya-baca) pada invoice.' },
      void: { mode: 'deny', badge: 'Akses Diblokir', tone: 'badge-error', deny: 'Penghuni tidak memiliki akses ke buku kas operasional cabang.' },
      rate: { allowed: false, badge: 'Disembunyikan', tone: 'badge-neutral', caption: 'Kontrol manajemen tarif internal tidak pernah dimuat di portal penghuni.' },
      kyc: { mode: 'deny', badge: 'Anti-IDOR', tone: 'badge-neutral', deny: 'Tenant tidak dapat mengakses data identitas atau KTP penghuni kamar lain.' }
    },
    super_admin: {
      code: 'Audit Platform',
      label: 'Super Admin',
      scope: 'Administrasi tenant platform & pengawasan audit global; mutasi kas & operasional harian milik Owner.',
      bank: { allowed: false, badge: 'Milik Owner', tone: 'badge-neutral', deny: 'Perubahan rekening cabang dikunci khusus untuk Owner organisasi terkait.' },
      void: { mode: 'deny', badge: 'Akses Diblokir', tone: 'badge-error', deny: 'Void transaksi kas merupakan wewenang operasional internal organisasi Owner.' },
      rate: { allowed: false, badge: 'Disembunyikan', tone: 'badge-neutral', caption: 'Konfigurasi tarif sewa kamar cabang dikelola langsung oleh Owner / Branch Manager.' },
      kyc: { mode: 'audited', badge: 'Teraudit Global', tone: 'badge-dark', nik: '3273014508960004', caption: 'Akses KTP lintas Owner memicu tautan sementara & wajib tercatat di audit log platform.' }
    }
  };

  function setBadgeTone(el, label, toneClass) {
    if (!el) return;
    el.textContent = label;
    el.className = 'badge badge-sm ' + toneClass;
  }

  function applyRolePolicy(roleKey) {
    const policy = ROLE_POLICIES[roleKey];
    if (!policy) return;

    buttons.forEach(btn => {
      const isMatch = btn.getAttribute('data-role-switch') === roleKey;
      btn.classList.toggle('active', isMatch);
      btn.setAttribute('aria-selected', isMatch ? 'true' : 'false');
      btn.setAttribute('tabindex', isMatch ? '0' : '-1');
    });

    if (roleBadge) roleBadge.textContent = policy.label;
    if (roleCodeEl) roleCodeEl.textContent = policy.code;
    if (roleScopeEl) roleScopeEl.textContent = policy.scope;

    if (bankAllowPanel) bankAllowPanel.hidden = !policy.bank.allowed;
    if (bankDenyPanel) bankDenyPanel.hidden = policy.bank.allowed;
    setBadgeTone(bankBadgeEl, policy.bank.badge, policy.bank.tone);
    if (bankDenyTextEl && policy.bank.deny) bankDenyTextEl.textContent = policy.bank.deny;

    if (voidOwnerPanel) voidOwnerPanel.hidden = policy.void.mode !== 'owner';
    if (voidFinancePanel) voidFinancePanel.hidden = policy.void.mode !== 'finance';
    if (voidDenyPanel) voidDenyPanel.hidden = policy.void.mode !== 'deny';
    setBadgeTone(voidBadgeEl, policy.void.badge, policy.void.tone);
    if (voidDenyTextEl && policy.void.deny) voidDenyTextEl.textContent = policy.void.deny;

    if (rateEditBtn) rateEditBtn.hidden = !policy.rate.allowed;
    setBadgeTone(rateBadgeEl, policy.rate.badge, policy.rate.tone);
    if (rateCaptionEl) rateCaptionEl.textContent = policy.rate.caption;

    const hasKycAccess = policy.kyc.mode !== 'deny';
    if (kycDataPanel) kycDataPanel.hidden = !hasKycAccess;
    if (kycDenyPanel) kycDenyPanel.hidden = hasKycAccess;
    setBadgeTone(kycBadgeEl, policy.kyc.badge, policy.kyc.tone);
    if (hasKycAccess) {
      if (kycNikEl) kycNikEl.textContent = policy.kyc.nik;
      if (kycMaskPillEl) kycMaskPillEl.hidden = policy.kyc.mode !== 'masked';
      if (kycFullBtn) kycFullBtn.hidden = policy.kyc.mode !== 'full';
      if (kycAuditBtn) kycAuditBtn.hidden = policy.kyc.mode !== 'audited';
      if (kycCaptionEl) kycCaptionEl.textContent = policy.kyc.caption;
    } else if (kycDenyTextEl && policy.kyc.deny) {
      kycDenyTextEl.textContent = policy.kyc.deny;
    }
  }

  buttons.forEach((btn, index) => {
    btn.addEventListener('click', () => {
      applyRolePolicy(btn.getAttribute('data-role-switch'));
    });

    btn.addEventListener('keydown', (e) => {
      let nextIndex = null;
      if (e.key === 'ArrowRight') nextIndex = (index + 1) % buttons.length;
      else if (e.key === 'ArrowLeft') nextIndex = (index - 1 + buttons.length) % buttons.length;
      else if (e.key === 'Home') nextIndex = 0;
      else if (e.key === 'End') nextIndex = buttons.length - 1;
      if (nextIndex === null) return;
      e.preventDefault();
      const targetBtn = buttons[nextIndex];
      applyRolePolicy(targetBtn.getAttribute('data-role-switch'));
      targetBtn.focus();
    });
  });

  root.addEventListener('click', (e) => {
    const toastTrigger = e.target.closest('[data-rbac-toast]');
    if (!toastTrigger) return;
    const msg = toastTrigger.getAttribute('data-rbac-toast');
    const tone = toastTrigger.getAttribute('data-rbac-tone') || 'neutral';
    if (msg && typeof window.showToast === 'function') {
      window.showToast(msg, tone, false);
    }
  });

  applyRolePolicy('owner');
}

function initSupervisorOverride() {
  const modal = document.getElementById('modal-override-demo');
  if (!modal) return;

  const iconEl = document.getElementById('override-modal-icon');
  const titleEl = document.getElementById('modal-override-title');
  const subtitleEl = document.getElementById('modal-override-subtitle');
  const targetBoxEl = document.getElementById('override-target-box');
  const targetTitleEl = document.getElementById('override-target-title');
  const targetSubEl = document.getElementById('override-target-sub');
  const targetAmtEl = document.getElementById('override-target-amt');

  const pinPanel = document.getElementById('override-pin-panel');
  const pinGrid = document.getElementById('override-pin-grid');
  const pinSlots = Array.from(modal.querySelectorAll('[data-override-pin-slot]'));
  const pinToggle = document.getElementById('override-pin-toggle');

  const passwordPanel = document.getElementById('override-password-panel');
  const passwordInput = document.getElementById('override-password-input');
  const passwordToggle = document.getElementById('override-password-toggle');

  const reasonPanel = document.getElementById('override-reason-panel');
  const reasonInput = document.getElementById('override-reason-input');
  const submitBtn = document.getElementById('override-submit-btn');
  if (!pinPanel || !pinSlots.length || !passwordInput || !reasonInput || !submitBtn) return;

  const SCENARIOS = {
    bad_debt: {
      authMode: 'pin',
      iconTone: 'icon-box-error',
      title: 'Otorisasi Penghapusan Piutang Macet',
      subtitle: 'Memerlukan PIN 6-digit Owner & alasan audit permanen.',
      targetWhisper: false,
      targetTitle: '#INV-088 • Tunggakan Kamar 204 (Skip-Out)',
      targetSub: 'Diajukan oleh: Finance • Rina A. • Cabang Cilandak',
      targetAmt: 'Rp 4.200.000',
      submitLabel: 'Setujui Write-Off',
      submitClass: 'btn-destructive-solid',
      successToast: 'Otorisasi Owner disetujui: penghapusan #INV-088 tercatat di audit trail.'
    },
    void_cash: {
      authMode: 'pin',
      iconTone: 'icon-box-dark',
      title: 'Otorisasi Void Transaksi Kas',
      subtitle: 'Pembatalan entri kas berstatus VOIDED & memerlukan PIN 6-digit Owner.',
      targetWhisper: false,
      targetTitle: '#KAS-083 • Setoran Kamar 201',
      targetSub: 'Pelaksana: Owner • Buku Kas Cabang Cilandak',
      targetAmt: '- Rp 2.650.000',
      submitLabel: 'Setujui Void Kas',
      submitClass: 'btn-destructive-solid',
      successToast: 'Otorisasi Owner disetujui: entri kas #KAS-083 ditandai VOIDED.'
    },
    bank_policy: {
      authMode: 'password',
      iconTone: 'icon-box-brand',
      title: 'Re-Autentikasi Ubah Rekening Resmi',
      subtitle: 'Konfirmasi kata sandi Owner sebelum mengganti rekening transfer cabang.',
      targetWhisper: true,
      targetTitle: 'Rekening Resmi Cabang Cilandak',
      targetSub: 'Perubahan ke: Bank Mandiri a.n. PT RumaKost',
      targetAmt: 'BCA → Mandiri',
      submitLabel: 'Konfirmasi Perubahan',
      submitClass: 'btn-primary',
      successToast: 'Re-autentikasi Owner terverifikasi: perubahan rekening cabang tercatat di audit trail.'
    }
  };

  let activeScenarioKey = 'bad_debt';

  function getPinValue() {
    return pinSlots.map(slot => slot.value).join('');
  }

  function clearPinErrorUI() {
    clearFieldError(pinPanel, pinGrid);
    if (pinGrid) pinGrid.setAttribute('aria-describedby', 'override-pin-hint');
    pinSlots.forEach(slot => {
      slot.classList.remove('has-error');
      slot.removeAttribute('aria-invalid');
      slot.removeAttribute('aria-describedby');
    });
  }

  function setPinVisibility(showDigits) {
    pinSlots.forEach(slot => {
      slot.type = showDigits ? 'text' : 'password';
    });
    if (pinToggle) {
      pinToggle.setAttribute('aria-pressed', String(showDigits));
      pinToggle.textContent = showDigits ? 'Sembunyikan PIN' : 'Tampilkan PIN';
    }
  }

  function resetOverrideState() {
    pinSlots.forEach(slot => {
      slot.value = '';
      slot.classList.remove('is-filled', 'has-error');
      slot.removeAttribute('aria-invalid');
    });
    setPinVisibility(false);
    clearFieldError(pinPanel, null);

    passwordInput.value = '';
    if (passwordInput.type === 'text' && passwordToggle) {
      passwordToggle.click();
    } else {
      passwordInput.type = 'password';
    }
    clearFieldError(passwordPanel, passwordInput);

    reasonInput.value = '';
    reasonInput.dispatchEvent(new Event('input'));
    clearFieldError(reasonPanel, reasonInput);
  }

  function applyScenario(scenarioKey) {
    activeScenarioKey = SCENARIOS[scenarioKey] ? scenarioKey : 'bad_debt';
    const cfg = SCENARIOS[activeScenarioKey];
    const isPassword = cfg.authMode === 'password';

    if (iconEl) iconEl.className = 'icon-box icon-box-md is-circle ' + cfg.iconTone;
    if (titleEl) titleEl.textContent = cfg.title;
    if (subtitleEl) subtitleEl.textContent = cfg.subtitle;
    if (targetBoxEl) targetBoxEl.classList.toggle('is-whisper-target', cfg.targetWhisper);
    if (targetTitleEl) targetTitleEl.textContent = cfg.targetTitle;
    if (targetSubEl) targetSubEl.textContent = cfg.targetSub;
    if (targetAmtEl) targetAmtEl.textContent = cfg.targetAmt;

    pinPanel.hidden = isPassword;
    passwordPanel.hidden = !isPassword;

    submitBtn.textContent = cfg.submitLabel;
    submitBtn.className = 'btn ' + cfg.submitClass;
  }

  modal.addEventListener('modal:opening', (e) => {
    resetOverrideState();
    const opener = e.detail && e.detail.opener;
    const scenario = opener && opener.getAttribute('data-override-scenario')
      ? opener.getAttribute('data-override-scenario')
      : (opener && opener.closest('#cmp-18') ? 'void_cash' : 'bad_debt');
    applyScenario(scenario);
  });

  modal.addEventListener('modal:closed', resetOverrideState);

  pinSlots.forEach((slot, idx) => {
    slot.addEventListener('input', (e) => {
      const cleaned = slot.value.replace(/\D/g, '');
      slot.value = cleaned ? cleaned.charAt(0) : '';
      slot.classList.toggle('is-filled', slot.value.length === 1);
      clearPinErrorUI();
      if (slot.value && idx < pinSlots.length - 1 && e.inputType !== 'deleteContentBackward') {
        pinSlots[idx + 1].focus();
      }
    });

    slot.addEventListener('keydown', (e) => {
      if (e.key === 'Backspace' && !slot.value && idx > 0) {
        e.preventDefault();
        pinSlots[idx - 1].value = '';
        pinSlots[idx - 1].classList.remove('is-filled');
        pinSlots[idx - 1].focus();
        clearPinErrorUI();
      } else if (e.key === 'ArrowLeft' && idx > 0) {
        e.preventDefault();
        pinSlots[idx - 1].focus();
      } else if (e.key === 'ArrowRight' && idx < pinSlots.length - 1) {
        e.preventDefault();
        pinSlots[idx + 1].focus();
      }
    });

    slot.addEventListener('paste', (e) => {
      const pasted = (e.clipboardData || window.clipboardData).getData('text') || '';
      const digits = pasted.replace(/\D/g, '').slice(0, pinSlots.length);
      if (!digits) return;
      e.preventDefault();
      pinSlots.forEach((s, i) => {
        s.value = digits[i] || '';
        s.classList.toggle('is-filled', s.value.length === 1);
      });
      clearPinErrorUI();
      const focusIdx = Math.min(digits.length, pinSlots.length - 1);
      pinSlots[focusIdx].focus();
    });
  });

  if (pinToggle) {
    pinToggle.addEventListener('click', () => {
      const nextShow = pinToggle.getAttribute('aria-pressed') !== 'true';
      setPinVisibility(nextShow);
    });
  }

  passwordInput.addEventListener('input', () => {
    if (passwordInput.value.trim().length >= 6) {
      clearFieldError(passwordPanel, passwordInput);
    }
  });

  reasonInput.addEventListener('input', () => {
    if (reasonInput.value.trim().length >= 5) {
      clearFieldError(reasonPanel, reasonInput);
    }
  });

  submitBtn.addEventListener('click', () => {
    const cfg = SCENARIOS[activeScenarioKey] || SCENARIOS.bad_debt;
    const reason = reasonInput.value.trim();
    let firstInvalidEl = null;

    if (cfg.authMode === 'password') {
      if (passwordInput.value.trim().length < 6) {
        renderFieldError(passwordPanel, passwordInput, 'Kata sandi Owner wajib diisi minimal 6 karakter.');
        firstInvalidEl = passwordInput;
      } else {
        clearFieldError(passwordPanel, passwordInput);
      }
    } else {
      const pin = getPinValue();
      if (!/^\d{6}$/.test(pin)) {
        renderFieldError(pinPanel, pinGrid, 'PIN Otorisasi Owner harus lengkap 6 digit angka.');
        if (pinGrid) {
          prependDescribedById(pinGrid, 'override-pin-hint');
          const errNode = pinPanel.querySelector('.error-message');
          const errId = errNode ? errNode.id : 'override-pin-grid-err';
          pinSlots.forEach(slot => {
            slot.classList.add('has-error');
            slot.setAttribute('aria-invalid', 'true');
            slot.setAttribute('aria-describedby', errId);
          });
        } else {
          pinSlots.forEach(slot => {
            slot.classList.add('has-error');
            slot.setAttribute('aria-invalid', 'true');
          });
        }
        firstInvalidEl = pinSlots.find(s => !s.value) || pinSlots[0];
      } else {
        clearPinErrorUI();
      }
    }

    if (reason.length < 5) {
      renderFieldError(reasonPanel, reasonInput, 'Alasan otorisasi audit wajib diisi minimal 5 karakter.');
      if (!firstInvalidEl) firstInvalidEl = reasonInput;
    } else {
      clearFieldError(reasonPanel, reasonInput);
    }

    if (firstInvalidEl) {
      firstInvalidEl.focus();
      return;
    }

    if (typeof window.closeActiveModal === 'function') {
      window.closeActiveModal(modal);
    } else {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      resetOverrideState();
    }

    if (window.showToast) {
      window.showToast(cfg.successToast, 'brand', false);
    }
  });

  applyScenario('bad_debt');
}

function initConfirmDialog() {
  const keywordInput = document.getElementById('confirm-keyword-input');
  const reasonInput = document.getElementById('confirm-reason-input');
  const submitBtn = document.getElementById('confirm-destructive-btn');
  const keywordHint = document.querySelector('[data-confirm-keyword-hint]');
  if (!keywordInput || !reasonInput || !submitBtn) return;

  const modal = submitBtn.closest('.modal-backdrop');

  function syncConfirmState() {
    const keywordOk = keywordInput.value.trim() === 'HAPUS';
    const reasonOk = reasonInput.value.trim().length >= 5;
    submitBtn.disabled = !(keywordOk && reasonOk);
    if (keywordHint) {
      keywordHint.textContent = keywordOk
        ? 'Kata kunci HAPUS terverifikasi.'
        : 'Harus persis huruf kapital: HAPUS';
      keywordHint.classList.toggle('is-confirmed', keywordOk);
    }
  }

  function resetConfirmFields() {
    keywordInput.value = '';
    reasonInput.value = '';
    reasonInput.dispatchEvent(new Event('input'));
    syncConfirmState();
  }

  keywordInput.addEventListener('input', syncConfirmState);
  reasonInput.addEventListener('input', syncConfirmState);

  if (modal) {
    modal.addEventListener('modal:closed', resetConfirmFields);
  }

  submitBtn.addEventListener('click', () => {
    if (modal && typeof window.closeActiveModal === 'function') {
      window.closeActiveModal(modal);
    } else if (modal) {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      resetConfirmFields();
    }
    if (window.showToast) {
      window.showToast('Entri kas #KAS-083 ditandai VOIDED permanen dan dicatat ke audit trail.', 'brand', false);
    }
  });

  syncConfirmState();
}

function initModals() {
  const openButtons = document.querySelectorAll('[data-modal-open]');
  const closeButtons = document.querySelectorAll('[data-modal-close]');
  const modalBackdrops = document.querySelectorAll('.modal-backdrop');
  let lastFocusedElement = null;

  const getFocusableElements = (modal) => {
    const selector = 'a[href], button:not(:disabled), input:not(:disabled):not([type="hidden"]), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])';
    return Array.from(modal.querySelectorAll(selector)).filter(el => el.offsetParent !== null);
  };

  function openModal(modal, opener) {
    if (!modal) return;
    lastFocusedElement = opener || document.activeElement;
    modal.dispatchEvent(new CustomEvent('modal:opening', { detail: { opener: opener || null } }));
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-modal-open');

    const firstInput = Array.from(
      modal.querySelectorAll('.modal-body input:not(:disabled):not([type="hidden"]), .modal-body textarea:not(:disabled), .modal-body select:not(:disabled)')
    ).find(el => el.offsetParent !== null);
    const focusable = getFocusableElements(modal);
    if (firstInput) {
      firstInput.focus();
    } else if (focusable.length > 0) {
      focusable[0].focus();
    }
  }

  function closeModal(modal) {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');

    if (!document.querySelector('.modal-backdrop.is-open')) {
      document.body.classList.remove('is-modal-open');
    }

    modal.querySelectorAll('form').forEach(f => f.reset());
    modal.dispatchEvent(new CustomEvent('modal:closed'));

    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
    lastFocusedElement = null;
  }

  window.openModalById = (id, opener) => openModal(document.getElementById(id), opener);
  window.closeActiveModal = closeModal;

  openButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const modalId = btn.getAttribute('data-modal-open');
      openModal(document.getElementById(modalId), btn);
    });
  });

  closeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      closeModal(btn.closest('.modal-backdrop'));
    });
  });

  modalBackdrops.forEach(backdrop => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) {
        closeModal(backdrop);
      }
    });
  });

  window.addEventListener('keydown', (e) => {
    const openModalEl = document.querySelector('.modal-backdrop.is-open');
    if (!openModalEl) return;

    if (e.key === 'Escape') {
      if (document.querySelector('.datepicker-container.is-open, .custom-select-wrapper.is-open, .popover-menu-wrapper.is-open, .notif-popover-wrap.is-open')) {
        return;
      }
      closeModal(openModalEl);
      return;
    }

    if (e.key === 'Tab') {
      const focusable = getFocusableElements(openModalEl);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey) {
        if (document.activeElement === first || !openModalEl.contains(document.activeElement)) {
          e.preventDefault();
          last.focus();
        }
      } else if (document.activeElement === last || !openModalEl.contains(document.activeElement)) {
        e.preventDefault();
        first.focus();
      }
    }
  });
}

function initToasts() {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    container.setAttribute('aria-live', 'polite');
    container.setAttribute('aria-atomic', 'false');
    document.body.appendChild(container);
  }

  const TOAST_META = {
    brand: {
      title: 'Berhasil',
      cls: 'toast-brand',
      iconCls: 'icon-box-brand',
      svg: '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>'
    },
    success: {
      title: 'Berhasil',
      cls: 'toast-brand',
      iconCls: 'icon-box-brand',
      svg: '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>'
    },
    neutral: {
      title: 'Informasi',
      cls: 'toast-neutral',
      iconCls: 'icon-box-neutral',
      svg: '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>'
    },
    info: {
      title: 'Informasi',
      cls: 'toast-neutral',
      iconCls: 'icon-box-neutral',
      svg: '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>'
    },
    error: {
      title: 'Perlu Perhatian',
      cls: 'toast-error',
      iconCls: 'icon-box-error',
      svg: '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>'
    },
    offline: {
      title: 'Mode Offline',
      cls: 'toast-offline',
      iconCls: 'toast-offline-icon',
      svg: '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="2" y1="2" x2="22" y2="22"/><path d="M8.5 16.5a5 5 0 0 1 7 0"/><path d="M2 8.82a15 15 0 0 1 4.17-2.65"/><path d="M10.66 5c4.01-.36 8.14.9 11.34 3.76"/><path d="M16.85 11.25a10 10 0 0 1 2.22 1.68"/><path d="M5 13a10 10 0 0 1 5.24-2.76"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>'
    }
  };

  window.showToast = function(message, type = 'neutral', persistent = false) {
    const meta = TOAST_META[type] || TOAST_META.neutral;
    const isPersistent = Boolean(persistent) || type === 'error' || type === 'offline';

    while (container.children.length >= 4) {
      const oldestTransient = container.querySelector('.toast:not([data-persistent="true"])');
      (oldestTransient || container.firstElementChild).remove();
    }

    const toast = document.createElement('div');
    toast.className = `toast ${meta.cls}`;
    toast.setAttribute('data-persistent', String(isPersistent));
    toast.setAttribute('role', isPersistent ? 'alert' : 'status');
    toast.setAttribute('aria-live', isPersistent ? 'assertive' : 'polite');

    const parser = new DOMParser();
    const parseStaticSvg = (markup) => {
      const doc = parser.parseFromString(markup, 'image/svg+xml');
      return document.importNode(doc.documentElement, true);
    };

    const iconWrap = document.createElement('div');
    iconWrap.className = `icon-box icon-box-sm ${meta.iconCls} is-circle`;
    iconWrap.setAttribute('aria-hidden', 'true');
    iconWrap.appendChild(parseStaticSvg(meta.svg));

    const body = document.createElement('div');
    body.className = 'toast-body';
    const head = document.createElement('div');
    head.className = 'toast-head';
    const titleEl = document.createElement('span');
    titleEl.className = 'toast-title';
    titleEl.textContent = meta.title;
    head.appendChild(titleEl);
    const msgEl = document.createElement('p');
    msgEl.className = 'toast-message';
    msgEl.textContent = String(message || '');
    body.append(head, msgEl);

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'toast-close-btn';
    closeBtn.setAttribute('aria-label', 'Tutup notifikasi');
    closeBtn.appendChild(parseStaticSvg('<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>'));

    toast.append(iconWrap, body, closeBtn);

    let hideTimer = null;
    const dismiss = () => {
      if (hideTimer) clearTimeout(hideTimer);
      toast.classList.add('is-leaving');
      setTimeout(() => toast.remove(), 180);
    };

    const startAutoDismiss = () => {
      if (isPersistent) return;
      if (hideTimer) clearTimeout(hideTimer);
      hideTimer = setTimeout(dismiss, 4500);
    };

    const pauseAutoDismiss = () => {
      if (hideTimer) {
        clearTimeout(hideTimer);
        hideTimer = null;
      }
    };

    toast.querySelector('.toast-close-btn').addEventListener('click', dismiss);
    if (!isPersistent) {
      toast.addEventListener('mouseenter', pauseAutoDismiss);
      toast.addEventListener('mouseleave', startAutoDismiss);
      toast.addEventListener('focusin', pauseAutoDismiss);
      toast.addEventListener('focusout', (e) => {
        if (!toast.contains(e.relatedTarget)) startAutoDismiss();
      });
      startAutoDismiss();
    }

    container.appendChild(toast);
  };

  document.querySelectorAll('[data-toast-trigger]').forEach(btn => {
    btn.addEventListener('click', () => {
      const tone = btn.getAttribute('data-toast-trigger') || 'neutral';
      const msg = btn.getAttribute('data-toast-msg') || '';
      const persistent = btn.getAttribute('data-toast-persistent') === 'true';
      window.showToast(msg, tone, persistent);
    });
  });

  document.querySelectorAll('[data-toast-preview-close]').forEach(btn => {
    btn.addEventListener('click', () => {
      window.showToast('Ini kartu pratinjau statis. Gunakan tombol trigger untuk uji toast melayang.', 'neutral', false);
    });
  });
}

function isEmailValid(val) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());
}

function initLiveValidation() {
  document.querySelectorAll('[data-char-counter]').forEach(field => {
    const counter = document.getElementById(field.getAttribute('data-char-counter'));
    if (!counter) return;
    const maxLen = parseInt(field.getAttribute('maxlength') || '250', 10);
    const syncCount = () => {
      const len = field.value.length;
      counter.textContent = `${len} / ${maxLen} karakter`;
      counter.classList.toggle('input-counter-warning', maxLen > 0 && len >= Math.floor(maxLen * 0.9));
    };
    syncCount();
    field.addEventListener('input', syncCount);
  });

  document.querySelectorAll('[data-validate-email]').forEach(input => {
    const errorEl = document.getElementById(input.getAttribute('data-error-target') || '');
    const container = input.closest('.pill-input-box') || input;
    const wrapper = input.closest('.input-wrapper');
    const defaultFormatMsg = errorEl ? errorEl.textContent.trim() : "Format email tidak valid; wajib memuat '@' dan domain (contoh: .com).";
    const requiredMsg = input.getAttribute('data-error-msg') || 'Alamat email wajib diisi.';
    const syncEmail = () => {
      const trimmed = input.value.trim();
      const ok = Boolean(trimmed) && isEmailValid(trimmed);
      container.classList.toggle('has-error', !ok);
      if (wrapper) wrapper.classList.toggle('has-error', !ok);
      if (ok) {
        input.removeAttribute('aria-invalid');
        if (errorEl) errorEl.style.display = 'none';
      } else {
        input.setAttribute('aria-invalid', 'true');
        if (errorEl) {
          setErrorMessageContent(errorEl, !trimmed && input.hasAttribute('required') ? requiredMsg : defaultFormatMsg);
          errorEl.style.display = 'flex';
        }
      }
    };
    input.addEventListener('input', syncEmail);
  });

  document.querySelectorAll('[data-min-length]').forEach(field => {
    const minLen = parseInt(field.getAttribute('data-min-length') || '1', 10);
    const errorEl = document.getElementById(field.getAttribute('data-error-target') || '');
    const wrapper = field.closest('.input-wrapper');
    const syncLength = () => {
      const ok = field.value.trim().length >= minLen;
      field.classList.toggle('has-error', !ok);
      if (wrapper) wrapper.classList.toggle('has-error', !ok);
      if (ok) field.removeAttribute('aria-invalid');
      else field.setAttribute('aria-invalid', 'true');
      if (errorEl) errorEl.style.display = ok ? 'none' : 'flex';
    };
    field.addEventListener('input', syncLength);
  });
}

function getFormFieldTarget(input) {
  const selectWrapper = input.closest('.custom-select-wrapper');
  if (selectWrapper) {
    return selectWrapper.querySelector('.select-trigger') || input;
  }
  const dateWrapper = input.closest('.datepicker-container');
  if (dateWrapper) {
    return dateWrapper.querySelector('.datepicker-trigger') || input;
  }
  return input;
}

function validateRequiredField(input) {
  if (input.disabled || input.closest('.is-disabled')) return null;

  const wrapper = input.closest('.input-wrapper');
  const focusTarget = getFormFieldTarget(input);

  let isEmpty = false;
  if (input.type === 'checkbox') {
    isEmpty = !input.checked;
  } else if (input.type === 'radio') {
    const scope = input.form || document;
    isEmpty = !scope.querySelector(`input[type="radio"][name="${input.name}"]:checked`);
  } else {
    isEmpty = !input.value.trim();
  }

  const emailInvalid = input.type === 'email' && !isEmpty && !isEmailValid(input.value);

  if (isEmpty || emailInvalid) {
    const hasStatic = Boolean(wrapper && wrapper.querySelector('.error-message[data-static-error="true"]'));
    const msg = emailInvalid
      ? (input.getAttribute('data-email-error-msg') || "Format email tidak valid; wajib memuat '@' dan domain (contoh: .com).")
      : (input.getAttribute('data-error-msg') || 'Bidang ini wajib diisi.');
    renderFieldError(wrapper, focusTarget, msg, hasStatic);
    return focusTarget;
  }

  clearFieldError(wrapper, focusTarget);
  return null;
}

function syncFormErrorSummary(form) {
  const summary = form.querySelector('[data-form-error-summary]');
  if (!summary) return;
  const invalidCount = form.querySelectorAll('.input-wrapper.has-error').length;
  const textEl = summary.querySelector('[data-form-error-summary-text]');
  if (invalidCount > 0) {
    if (textEl) {
      textEl.textContent = `Harap periksa ${invalidCount} kolom yang ditandai merah sebelum menyimpan data.`;
    }
    summary.classList.add('is-visible');
  } else {
    summary.classList.remove('is-visible');
  }
}

function bindLiveFieldValidation(form, onValidated) {
  if (!form || form.dataset.liveBound === 'true') return;
  form.dataset.liveBound = 'true';

  form.querySelectorAll('[required], input[type="email"]').forEach(input => {
    if (input.dataset.customValidate === 'true') return;
    const eventName = (input.type === 'hidden' || input.type === 'checkbox' || input.type === 'radio')
      ? 'change'
      : 'input';

    input.addEventListener(eventName, () => {
      input.dataset.ffTouched = 'true';
      const wrapper = input.closest('.input-wrapper');
      const focusTarget = getFormFieldTarget(input);
      if (
        (wrapper && wrapper.classList.contains('has-error')) ||
        (focusTarget && focusTarget.classList.contains('has-error'))
      ) {
        validateRequiredField(input);
        if (typeof onValidated === 'function') onValidated(input);
      }
    });

    if (input.type !== 'hidden' && input.type !== 'checkbox' && input.type !== 'radio') {
      input.addEventListener('blur', () => {
        const val = input.value.trim();
        const malformedEmail = input.type === 'email' && Boolean(val) && !isEmailValid(val);
        if (malformedEmail || input.dataset.ffTouched === 'true') {
          validateRequiredField(input);
          if (typeof onValidated === 'function') onValidated(input);
        }
      });
    }
  });
}

function initForms() {
  const forms = document.querySelectorAll('form[data-validate]');

  forms.forEach(form => {
    bindLiveFieldValidation(form, () => syncFormErrorSummary(form));

    form.addEventListener('reset', () => {
      setTimeout(() => {
        form.querySelectorAll('.input-wrapper').forEach(w => {
          const ctrl = w.querySelector('input:not([type="hidden"]), textarea, .select-trigger, .datepicker-trigger');
          clearFieldError(w, ctrl);
          const pillBox = w.querySelector('.pill-input-box');
          if (pillBox) pillBox.classList.remove('has-error');
        });
        form.querySelectorAll('[data-ff-touched]').forEach(el => delete el.dataset.ffTouched);

        form.querySelectorAll('.custom-select-wrapper').forEach(selectWrap => {
          const hiddenInput = selectWrap.querySelector('.select-value');
          const displayInput = selectWrap.querySelector('.select-display');
          const trigger = selectWrap.querySelector('.select-trigger');
          const options = selectWrap.querySelectorAll('.select-option');
          if (hiddenInput) hiddenInput.value = '';
          if (displayInput) displayInput.value = '';
          selectWrap.classList.remove('has-value', 'is-open');
          if (trigger) {
            trigger.classList.remove('has-value', 'has-error');
            trigger.setAttribute('aria-expanded', 'false');
          }
          options.forEach(opt => {
            opt.classList.remove('is-selected');
            opt.setAttribute('aria-selected', 'false');
          });
        });

        form.querySelectorAll('[data-char-counter]').forEach(field => {
          const counter = document.getElementById(field.getAttribute('data-char-counter'));
          if (counter) {
            const maxLen = field.getAttribute('maxlength') || '250';
            counter.textContent = `${field.value.length} / ${maxLen} karakter`;
            counter.classList.remove('input-counter-warning');
          }
        });

        syncFormErrorSummary(form);
      }, 0);
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = form.querySelector('[type="submit"]') || form.querySelector('[data-submit-btn]');
      if (submitBtn && submitBtn.classList.contains('is-loading')) return;

      const requiredInputs = form.querySelectorAll('[required]');
      let firstInvalid = null;

      form.querySelectorAll('.input-wrapper').forEach(w => {
        if (!w.querySelector('[data-static-error="true"]')) {
          w.classList.remove('has-error');
        }
      });
      form.querySelectorAll('.error-message[data-generated-error="true"]').forEach(m => m.remove());

      requiredInputs.forEach(input => {
        const invalidTarget = validateRequiredField(input);
        if (invalidTarget && !firstInvalid) {
          firstInvalid = invalidTarget;
        }
      });

      syncFormErrorSummary(form);

      if (firstInvalid) {
        firstInvalid.focus();
        if (window.showToast) {
          window.showToast('Harap periksa kolom yang ditandai merah.', 'error', true);
        }
        return;
      }

      if (submitBtn) {
        const origNodes = Array.from(submitBtn.childNodes).map(n => n.cloneNode(true));
        const loadingText = submitBtn.getAttribute('data-loading-text') || 'Menyimpan...';
        const successToast = form.getAttribute('data-success-toast') || 'Data penghuni berhasil disimpan ke sistem.';
        const successTone = form.getAttribute('data-success-tone') || 'success';
        submitBtn.classList.add('is-loading');
        submitBtn.setAttribute('aria-busy', 'true');
        setButtonLoadingContent(submitBtn, 'spinner-white', loadingText);
        setTimeout(() => {
          submitBtn.classList.remove('is-loading');
          submitBtn.removeAttribute('aria-busy');
          submitBtn.replaceChildren(...origNodes);
          const parentModal = form.closest('.modal-backdrop');
          if (parentModal && typeof window.closeActiveModal === 'function') {
            window.closeActiveModal(parentModal);
          }
          if (window.showToast) {
            window.showToast(successToast, successTone, false);
          }
        }, 1200);
      }
    });
  });
}

// 4. Interactive Custom Datepicker Engine (CMP-02 / Estify Signature)
function initDatepickers() {
  const monthNames = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ];
  const monthShort = [
    'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
    'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'
  ];
  const dayNames = [
    'Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'
  ];

  function formatDisplayDate(date) {
    const dayName = dayNames[date.getDay()];
    const dayNum = date.getDate();
    const month = monthShort[date.getMonth()];
    const year = date.getFullYear();
    return `${dayName}, ${dayNum} ${month} ${year}`;
  }

  function formatIsoDate(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  const containers = document.querySelectorAll('.datepicker-container');
  containers.forEach(container => {
    const displayInput = container.querySelector('.datepicker-display');
    const hiddenInput = container.querySelector('.datepicker-value');
    const popover = container.querySelector('.datepicker-popover');
    if (!displayInput || !popover) return;

    let initialIso = hiddenInput ? hiddenInput.value : '2026-11-25';
    let selectedDate = initialIso ? new Date(initialIso + 'T00:00:00') : new Date(2026, 10, 25);
    let viewYear = selectedDate.getFullYear();
    let viewMonth = selectedDate.getMonth();

    const titleEl = popover.querySelector('.datepicker-title');
    const daysEl = popover.querySelector('.datepicker-days');
    const prevBtn = popover.querySelector('.prev-month');
    const nextBtn = popover.querySelector('.next-month');
    const todayBtn = popover.querySelector('.datepicker-today-btn');
    const clearBtn = popover.querySelector('.datepicker-clear-btn');
    const trigger = container.querySelector('.datepicker-trigger');

    function renderCalendar() {
      if (titleEl) {
        titleEl.textContent = `${monthNames[viewMonth]} ${viewYear}`;
      }
      if (!daysEl) return;
      daysEl.innerHTML = '';

      const firstDay = new Date(viewYear, viewMonth, 1).getDay();
      const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
      const daysInPrevMonth = new Date(viewYear, viewMonth, 0).getDate();

      const today = new Date();
      const isTodayCurrentMonth = today.getFullYear() === viewYear && today.getMonth() === viewMonth;
      const todayDate = today.getDate();

      // Leading padding days from previous month
      for (let i = firstDay - 1; i >= 0; i--) {
        const dayNum = daysInPrevMonth - i;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'datepicker-day is-outside';
        btn.textContent = dayNum;
        btn.setAttribute('aria-label', `${dayNum} ${monthNames[(viewMonth + 11) % 12]}`);
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          viewMonth--;
          if (viewMonth < 0) {
            viewMonth = 11;
            viewYear--;
          }
          selectDate(new Date(viewYear, viewMonth, dayNum));
        });
        daysEl.appendChild(btn);
      }

      // Days of current month
      for (let d = 1; d <= daysInMonth; d++) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'datepicker-day';
        btn.textContent = d;
        btn.setAttribute('aria-label', `${d} ${monthNames[viewMonth]} ${viewYear}`);

        const isSelected = selectedDate &&
          selectedDate.getFullYear() === viewYear &&
          selectedDate.getMonth() === viewMonth &&
          selectedDate.getDate() === d;

        if (isSelected) {
          btn.classList.add('is-selected');
        } else if (isTodayCurrentMonth && d === todayDate) {
          btn.classList.add('is-today');
        }

        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          selectDate(new Date(viewYear, viewMonth, d));
        });
        daysEl.appendChild(btn);
      }

      // Trailing padding days to fill 35 or 42 slots
      const totalCells = firstDay + daysInMonth;
      const remainingCells = (totalCells > 35 ? 42 : 35) - totalCells;
      for (let j = 1; j <= remainingCells; j++) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'datepicker-day is-outside';
        btn.textContent = j;
        btn.setAttribute('aria-label', `${j} ${monthNames[(viewMonth + 1) % 12]}`);
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          viewMonth++;
          if (viewMonth > 11) {
            viewMonth = 0;
            viewYear++;
          }
          selectDate(new Date(viewYear, viewMonth, j));
        });
        daysEl.appendChild(btn);
      }
    }

    const srValueEl = trigger ? trigger.querySelector('.datepicker-sr-value') : null;

    function syncSrValue(text) {
      if (srValueEl) srValueEl.textContent = text || 'Belum dipilih';
    }

    if (displayInput.value) {
      syncSrValue(displayInput.value);
    }

    function selectDate(date) {
      selectedDate = date;
      viewYear = date.getFullYear();
      viewMonth = date.getMonth();
      const formatted = formatDisplayDate(date);
      displayInput.value = formatted;
      syncSrValue(formatted);
      if (hiddenInput) {
        hiddenInput.value = formatIsoDate(date);
        hiddenInput.dispatchEvent(new Event('change', { bubbles: true }));
      }
      displayInput.dispatchEvent(new Event('input', { bubbles: true }));
      if (trigger) {
        trigger.classList.remove('has-error');
        clearFieldError(container.closest('.input-wrapper'), trigger);
      }
      renderCalendar();
      closePicker(true);
    }

    function clearDate() {
      selectedDate = null;
      displayInput.value = '';
      syncSrValue('');
      if (hiddenInput) {
        hiddenInput.value = '';
        hiddenInput.dispatchEvent(new Event('change', { bubbles: true }));
      }
      displayInput.dispatchEvent(new Event('input', { bubbles: true }));
      renderCalendar();
      closePicker(true);
    }

    function openPicker(focusCalendar = false) {
      closeOtherFloatingMenus(container);
      container.classList.add('is-open');
      if (trigger) trigger.setAttribute('aria-expanded', 'true');
      renderCalendar();
      if (trigger) {
        applyPopoverPlacement(trigger, popover, container);
      }
      if (focusCalendar && daysEl) {
        const focusTarget =
          daysEl.querySelector('.datepicker-day.is-selected') ||
          daysEl.querySelector('.datepicker-day:not(.is-outside)');
        if (focusTarget) focusTarget.focus();
      }
    }

    function closePicker(restoreFocus = false) {
      container.classList.remove('is-open', 'is-open-up', 'is-flip-right', 'is-flip-left');
      if (trigger) {
        trigger.setAttribute('aria-expanded', 'false');
        if (restoreFocus) trigger.focus();
      }
    }

    function togglePicker(viaKeyboard = false) {
      if (container.classList.contains('is-open')) {
        closePicker(viaKeyboard);
      } else {
        openPicker(viaKeyboard);
      }
    }

    if (trigger) {
      const label = container.closest('.input-wrapper')?.querySelector('label');
      if (label) {
        label.addEventListener('click', (e) => {
          e.preventDefault();
          trigger.focus();
        });
      }
      trigger.addEventListener('click', () => {
        togglePicker(false);
      });
      trigger.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
          e.preventDefault();
          togglePicker(true);
        }
      });
    }

    if (daysEl) {
      daysEl.addEventListener('keydown', (e) => {
        const dayBtn = e.target.closest('.datepicker-day');
        if (!dayBtn) return;
        const buttons = Array.from(daysEl.querySelectorAll('.datepicker-day'));
        const idx = buttons.indexOf(dayBtn);
        let nextIdx = -1;
        if (e.key === 'ArrowRight') nextIdx = Math.min(buttons.length - 1, idx + 1);
        else if (e.key === 'ArrowLeft') nextIdx = Math.max(0, idx - 1);
        else if (e.key === 'ArrowDown') nextIdx = Math.min(buttons.length - 1, idx + 7);
        else if (e.key === 'ArrowUp') nextIdx = Math.max(0, idx - 7);
        else if (e.key === 'Escape') {
          e.preventDefault();
          closePicker(true);
          return;
        }
        if (nextIdx >= 0 && buttons[nextIdx]) {
          e.preventDefault();
          buttons[nextIdx].focus();
        }
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        viewMonth--;
        if (viewMonth < 0) {
          viewMonth = 11;
          viewYear--;
        }
        renderCalendar();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        viewMonth++;
        if (viewMonth > 11) {
          viewMonth = 0;
          viewYear++;
        }
        renderCalendar();
      });
    }

    if (todayBtn) {
      todayBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const now = new Date();
        selectDate(new Date(now.getFullYear(), now.getMonth(), now.getDate()));
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        clearDate();
      });
    }

    container.addEventListener('focusout', (e) => {
      if (container.classList.contains('is-open') && e.relatedTarget && !container.contains(e.relatedTarget)) {
        closePicker(false);
      }
    });

    const parentForm = container.closest('form');
    if (parentForm) {
      parentForm.addEventListener('reset', () => {
        setTimeout(() => {
          const nextIso = hiddenInput ? hiddenInput.value : '';
          selectedDate = nextIso ? new Date(nextIso + 'T00:00:00') : null;
          if (selectedDate && !Number.isNaN(selectedDate.getTime())) {
            viewYear = selectedDate.getFullYear();
            viewMonth = selectedDate.getMonth();
            syncSrValue(formatDisplayDate(selectedDate));
          } else {
            selectedDate = null;
            syncSrValue('');
          }
          renderCalendar();
        }, 0);
      });
    }

    renderCalendar();
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.datepicker-container')) {
      document.querySelectorAll('.datepicker-container.is-open').forEach(c => {
        c.classList.remove('is-open', 'is-open-up', 'is-flip-right', 'is-flip-left');
        const trigger = c.querySelector('.datepicker-trigger');
        if (trigger) trigger.setAttribute('aria-expanded', 'false');
      });
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.datepicker-container.is-open').forEach(c => {
        const hasFocusInside = c.contains(document.activeElement);
        c.classList.remove('is-open', 'is-open-up', 'is-flip-right', 'is-flip-left');
        const trigger = c.querySelector('.datepicker-trigger');
        if (trigger) {
          trigger.setAttribute('aria-expanded', 'false');
          if (hasFocusInside) trigger.focus();
        }
      });
    }
  });
}

// 6. Custom Select / PopoverMenu Engine (CMP-04 — Zero Raw Native Select, 100% Borderless)
let selectAutoIdCounter = 0;

function applyPopoverPlacement(trigger, popover, wrapper) {
  wrapper.classList.remove('is-open-up', 'is-flip-right', 'is-flip-left');
  const triggerRect = trigger.getBoundingClientRect();
  const vw = document.documentElement.clientWidth || window.innerWidth;
  const scrollContainer = trigger.closest('.modal-body');
  const boundRect = scrollContainer ? scrollContainer.getBoundingClientRect() : null;
  const boundTop = boundRect ? Math.max(0, boundRect.top) : 0;
  const boundBottom = boundRect ? Math.min(window.innerHeight, boundRect.bottom) : window.innerHeight;
  const boundLeft = boundRect ? Math.max(12, boundRect.left) : 12;
  const boundRight = boundRect ? Math.min(vw - 12, boundRect.right) : vw - 12;

  const popHeight = Math.min(popover.scrollHeight || 240, 380);
  const spaceBelow = boundBottom - triggerRect.bottom;
  const spaceAbove = triggerRect.top - boundTop;
  if (spaceBelow < popHeight + 12 && spaceAbove > spaceBelow) {
    wrapper.classList.add('is-open-up');
  }

  const popRect = popover.getBoundingClientRect();
  const alignRight = wrapper.classList.contains('is-align-right');
  if (!alignRight && popRect.right > boundRight && (triggerRect.right - boundLeft) > (boundRight - triggerRect.left)) {
    wrapper.classList.add('is-flip-right');
  } else if (alignRight && popRect.left < boundLeft && (boundRight - triggerRect.left) > (triggerRect.right - boundLeft)) {
    wrapper.classList.add('is-flip-left');
  }
}

function closeOtherFloatingMenus(excludeWrapper) {
  document.querySelectorAll('.custom-select-wrapper.is-open').forEach(w => {
    if (w !== excludeWrapper) {
      if (typeof w._closeSelect === 'function') {
        w._closeSelect(false);
      } else {
        w.classList.remove('is-open', 'is-open-up', 'is-flip-right', 'is-flip-left');
        const t = w.querySelector('.select-trigger');
        if (t) {
          t.setAttribute('aria-expanded', 'false');
          t.removeAttribute('aria-activedescendant');
        }
      }
    }
  });
  document.querySelectorAll('.popover-menu-wrapper.is-open').forEach(m => {
    if (m !== excludeWrapper) {
      if (typeof m._closeMenu === 'function') {
        m._closeMenu(false);
      } else {
        m.classList.remove('is-open', 'is-open-up', 'is-flip-right', 'is-flip-left');
        const t = m.querySelector('[data-popover-menu-trigger]');
        if (t) t.setAttribute('aria-expanded', 'false');
      }
    }
  });
  document.querySelectorAll('.datepicker-container.is-open').forEach(d => {
    if (d !== excludeWrapper) {
      d.classList.remove('is-open', 'is-open-up', 'is-flip-right', 'is-flip-left');
      const t = d.querySelector('.datepicker-trigger');
      if (t) t.setAttribute('aria-expanded', 'false');
    }
  });
  document.querySelectorAll('.notif-popover-wrap.is-open').forEach(n => {
    if (n !== excludeWrapper) {
      if (typeof n._closeNotif === 'function') {
        n._closeNotif(false);
      } else {
        n.classList.remove('is-open', 'is-flip-left');
        const t = n.querySelector('[data-notif-popover-trigger]');
        const p = n.querySelector('.notif-popover');
        if (t) t.setAttribute('aria-expanded', 'false');
        if (p) p.hidden = true;
      }
    }
  });
}

function initSelects() {
  const wrappers = document.querySelectorAll('.custom-select-wrapper:not([data-initialized])');
  wrappers.forEach(wrapper => {
    wrapper.setAttribute('data-initialized', 'true');
    const trigger = wrapper.querySelector('.select-trigger');
    const popover = wrapper.querySelector('.select-popover');
    const hiddenInput = wrapper.querySelector('.select-value');
    const displayInput = wrapper.querySelector('.select-display');
    const labelDisplay = wrapper.querySelector('.select-label-text');
    const options = Array.from(wrapper.querySelectorAll('.select-option'));
    const inputWrapper = wrapper.closest('.input-wrapper');
    if (!trigger || !popover) return;

    selectAutoIdCounter += 1;
    if (!popover.id) {
      popover.id = `${wrapper.id || `select-${selectAutoIdCounter}`}-listbox`;
    }
    if (!trigger.hasAttribute('aria-controls')) {
      trigger.setAttribute('aria-controls', popover.id);
    }

    options.forEach((opt, idx) => {
      if (!opt.id) {
        opt.id = `${popover.id}-opt-${idx}`;
      }
    });

    function isSelectDisabled() {
      return (
        trigger.hasAttribute('disabled') ||
        trigger.classList.contains('is-disabled') ||
        trigger.getAttribute('aria-disabled') === 'true' ||
        Boolean(displayInput && displayInput.hasAttribute('disabled'))
      );
    }

    function isOptionDisabled(opt) {
      return !opt || opt.hidden || opt.classList.contains('is-disabled') || opt.getAttribute('aria-disabled') === 'true';
    }

    function getEnabledIndices() {
      return options.reduce((acc, opt, idx) => {
        if (!isOptionDisabled(opt)) acc.push(idx);
        return acc;
      }, []);
    }

    // Initial check for pre-selected value
    const hasInitialVal = Boolean(
      (hiddenInput && hiddenInput.value && hiddenInput.value.trim() !== '') ||
      (displayInput && displayInput.value && displayInput.value.trim() !== '') ||
      (labelDisplay && labelDisplay.textContent && labelDisplay.textContent.trim() !== '')
    );
    if (hasInitialVal && !isSelectDisabled()) {
      trigger.classList.add('has-value');
      wrapper.classList.add('has-value');
      const prefixIcon = trigger.querySelector('.select-prefix-icon');
      if (prefixIcon) prefixIcon.classList.remove('text-muted');
    }

    const label = inputWrapper?.querySelector('label');
    if (label) {
      label.addEventListener('click', (e) => {
        e.preventDefault();
        if (!isSelectDisabled()) trigger.focus();
      });
    }

    let highlightedIndex = -1;

    function updateHighlight() {
      options.forEach((opt, idx) => {
        if (idx === highlightedIndex && !isOptionDisabled(opt)) {
          opt.classList.add('is-highlighted');
          trigger.setAttribute('aria-activedescendant', opt.id);
          opt.scrollIntoView({ block: 'nearest' });
        } else {
          opt.classList.remove('is-highlighted');
        }
      });
      if (highlightedIndex < 0 || highlightedIndex >= options.length || isOptionDisabled(options[highlightedIndex])) {
        trigger.removeAttribute('aria-activedescendant');
      }
    }

    function closeSelect(restoreFocus = false) {
      wrapper.classList.remove('is-open', 'is-open-up', 'is-flip-right', 'is-flip-left');
      trigger.setAttribute('aria-expanded', 'false');
      trigger.removeAttribute('aria-activedescendant');
      options.forEach(o => o.classList.remove('is-highlighted'));
      highlightedIndex = -1;
      if (restoreFocus && !isSelectDisabled()) {
        trigger.focus();
      }
    }

    wrapper._closeSelect = closeSelect;

    function openSelect(direction = 'down') {
      if (isSelectDisabled()) return;

      closeOtherFloatingMenus(wrapper);

      wrapper.classList.add('is-open');
      trigger.setAttribute('aria-expanded', 'true');
      applyPopoverPlacement(trigger, popover, wrapper);

      const enabled = getEnabledIndices();
      if (!enabled.length) {
        highlightedIndex = -1;
      } else {
        const selectedIdx = enabled.find(i => options[i].classList.contains('is-selected'));
        if (selectedIdx !== undefined) {
          highlightedIndex = selectedIdx;
        } else {
          highlightedIndex = direction === 'up' ? enabled[enabled.length - 1] : enabled[0];
        }
      }
      updateHighlight();
    }

    function toggleSelect() {
      if (isSelectDisabled()) return;
      if (wrapper.classList.contains('is-open')) {
        closeSelect(false);
      } else {
        openSelect('down');
      }
    }

    function clearFieldErrorUI() {
      trigger.classList.remove('has-error');
      clearFieldError(inputWrapper, trigger);
      if (!inputWrapper) return;

      const staticIds = [];
      inputWrapper.querySelectorAll('.error-message[data-static-error="true"]').forEach(err => {
        if (err.id) staticIds.push(err.id);
        err.style.display = 'none';
      });

      if (staticIds.length && trigger.hasAttribute('aria-describedby')) {
        const remaining = trigger
          .getAttribute('aria-describedby')
          .split(/\s+/)
          .filter(id => id && !staticIds.includes(id));
        if (remaining.length) trigger.setAttribute('aria-describedby', remaining.join(' '));
        else trigger.removeAttribute('aria-describedby');
      }
    }

    function selectOption(opt) {
      if (!opt || isOptionDisabled(opt)) return;
      const rawVal = opt.getAttribute('data-value');
      const val = rawVal !== null ? rawVal : opt.textContent.trim();
      const titleSpan = opt.querySelector('.option-title');
      const text = titleSpan ? titleSpan.textContent.trim() : opt.textContent.trim();

      if (displayInput) {
        displayInput.value = text;
        displayInput.dispatchEvent(new Event('input', { bubbles: true }));
      }
      if (labelDisplay) {
        const prefix = labelDisplay.getAttribute('data-label-prefix') || '';
        labelDisplay.textContent = prefix ? `${prefix}${text}` : text;
        labelDisplay.classList.remove('text-muted');
      }

      const prefixIcon = trigger.querySelector('.select-prefix-icon');
      if (val) {
        clearFieldErrorUI();
        trigger.classList.add('has-value');
        wrapper.classList.add('has-value');
        if (prefixIcon) prefixIcon.classList.remove('text-muted');
      } else {
        trigger.classList.remove('has-value');
        wrapper.classList.remove('has-value');
        if (prefixIcon) prefixIcon.classList.add('text-muted');
      }

      options.forEach(o => {
        o.classList.remove('is-selected');
        o.setAttribute('aria-selected', 'false');
      });
      opt.classList.add('is-selected');
      opt.setAttribute('aria-selected', 'true');

      if (hiddenInput) {
        hiddenInput.value = val;
        hiddenInput.dispatchEvent(new Event('change', { bubbles: true }));
      }

      closeSelect(true);
    }

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleSelect();
    });

    trigger.addEventListener('keydown', (e) => {
      if (isSelectDisabled()) return;
      const isOpen = wrapper.classList.contains('is-open');
      const enabled = getEnabledIndices();

      if (!isOpen) {
        if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault();
          openSelect(e.key === 'ArrowUp' ? 'up' : 'down');
        }
        return;
      }

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (!enabled.length) return;
        const pos = enabled.indexOf(highlightedIndex);
        highlightedIndex = enabled[(pos + 1) % enabled.length];
        updateHighlight();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (!enabled.length) return;
        const pos = enabled.indexOf(highlightedIndex);
        highlightedIndex = pos <= 0 ? enabled[enabled.length - 1] : enabled[pos - 1];
        updateHighlight();
      } else if (e.key === 'Home') {
        e.preventDefault();
        if (!enabled.length) return;
        highlightedIndex = enabled[0];
        updateHighlight();
      } else if (e.key === 'End') {
        e.preventDefault();
        if (!enabled.length) return;
        highlightedIndex = enabled[enabled.length - 1];
        updateHighlight();
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (highlightedIndex >= 0 && highlightedIndex < options.length && !isOptionDisabled(options[highlightedIndex])) {
          selectOption(options[highlightedIndex]);
        }
      } else if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        closeSelect(true);
      } else if (e.key === 'Tab') {
        closeSelect(false);
      } else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const needle = e.key.toLowerCase();
        if (!enabled.length) return;
        const startPos = Math.max(0, enabled.indexOf(highlightedIndex) + 1);
        const rotated = enabled.slice(startPos).concat(enabled.slice(0, startPos));
        const matchIdx = rotated.find(idx => {
          const titleSpan = options[idx].querySelector('.option-title');
          const labelText = (titleSpan ? titleSpan.textContent : options[idx].textContent).trim().toLowerCase();
          return labelText.startsWith(needle);
        });
        if (matchIdx !== undefined) {
          e.preventDefault();
          highlightedIndex = matchIdx;
          updateHighlight();
        }
      }
    });

    options.forEach((opt, idx) => {
      opt.addEventListener('mouseenter', () => {
        if (isOptionDisabled(opt)) return;
        highlightedIndex = idx;
        updateHighlight();
      });

      opt.addEventListener('click', (e) => {
        e.stopPropagation();
        if (isOptionDisabled(opt)) return;
        selectOption(opt);
      });
    });

    wrapper.addEventListener('focusout', (e) => {
      if (wrapper.classList.contains('is-open') && e.relatedTarget && !wrapper.contains(e.relatedTarget)) {
        closeSelect(false);
      }
    });
  });

  // Interactive anatomy preview listbox inside CMP-04 showcase
  document.querySelectorAll('.select-popover-preview:not([data-initialized])').forEach(preview => {
    preview.setAttribute('data-initialized', 'true');
    const previewOptions = Array.from(preview.querySelectorAll('.select-option'));
    previewOptions.forEach(opt => {
      opt.addEventListener('click', () => {
        if (opt.classList.contains('is-disabled') || opt.getAttribute('aria-disabled') === 'true') return;
        previewOptions.forEach(o => {
          o.classList.remove('is-selected');
          o.setAttribute('aria-selected', 'false');
        });
        opt.classList.add('is-selected');
        opt.setAttribute('aria-selected', 'true');
      });
    });
  });

  if (!initSelects._boundGlobal) {
    initSelects._boundGlobal = true;

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.custom-select-wrapper')) {
        document.querySelectorAll('.custom-select-wrapper.is-open').forEach(w => {
          if (typeof w._closeSelect === 'function') {
            w._closeSelect(false);
          } else {
            w.classList.remove('is-open', 'is-open-up', 'is-flip-right', 'is-flip-left');
            const trigger = w.querySelector('.select-trigger');
            if (trigger) {
              trigger.setAttribute('aria-expanded', 'false');
              trigger.removeAttribute('aria-activedescendant');
            }
          }
        });
      }
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.custom-select-wrapper.is-open').forEach(w => {
          const hasFocusInside = w.contains(document.activeElement);
          if (typeof w._closeSelect === 'function') {
            w._closeSelect(hasFocusInside);
          } else {
            w.classList.remove('is-open', 'is-open-up', 'is-flip-right', 'is-flip-left');
            const trigger = w.querySelector('.select-trigger');
            if (trigger) {
              trigger.setAttribute('aria-expanded', 'false');
              trigger.removeAttribute('aria-activedescendant');
              if (hasFocusInside) trigger.focus();
            }
          }
        });
      }
    });

    window.addEventListener('resize', () => {
      document.querySelectorAll('.custom-select-wrapper.is-open').forEach(w => {
        const trigger = w.querySelector('.select-trigger');
        const popover = w.querySelector('.select-popover');
        if (trigger && popover) applyPopoverPlacement(trigger, popover, w);
      });
      document.querySelectorAll('.popover-menu-wrapper.is-open').forEach(m => {
        const trigger = m.querySelector('[data-popover-menu-trigger]');
        const menu = m.querySelector('.popover-menu');
        if (trigger && menu) applyPopoverPlacement(trigger, menu, m);
      });
    });
  }
}

// 7. Action PopoverMenu Engine (CMP-04 — WAI-ARIA Menu Button, 100% Borderless)
function initPopoverMenus() {
  const wrappers = document.querySelectorAll('.popover-menu-wrapper:not([data-initialized])');
  wrappers.forEach(wrapper => {
    wrapper.setAttribute('data-initialized', 'true');
    const trigger = wrapper.querySelector('[data-popover-menu-trigger]');
    const menu = wrapper.querySelector('.popover-menu');
    const items = Array.from(wrapper.querySelectorAll('.popover-menu-item'));
    if (!trigger || !menu) return;

    function isItemDisabled(item) {
      return !item || item.disabled || item.getAttribute('aria-disabled') === 'true';
    }

    function getEnabledItems() {
      return items.filter(item => !isItemDisabled(item));
    }

    function closeMenu(restoreFocus = false) {
      wrapper.classList.remove('is-open', 'is-open-up', 'is-flip-right', 'is-flip-left');
      trigger.setAttribute('aria-expanded', 'false');
      if (restoreFocus && !trigger.disabled) {
        trigger.focus();
      }
    }

    wrapper._closeMenu = closeMenu;

    function openMenu(focusTarget = 'none') {
      if (trigger.disabled) return;
      closeOtherFloatingMenus(wrapper);
      wrapper.classList.add('is-open');
      trigger.setAttribute('aria-expanded', 'true');
      applyPopoverPlacement(trigger, menu, wrapper);

      const enabled = getEnabledItems();
      if (enabled.length && focusTarget === 'first') {
        enabled[0].focus();
      } else if (enabled.length && focusTarget === 'last') {
        enabled[enabled.length - 1].focus();
      }
    }

    function activateItem(item) {
      if (isItemDisabled(item)) return;
      const msg = item.getAttribute('data-menu-toast');
      const tone = item.getAttribute('data-menu-tone') || (item.classList.contains('is-destructive') ? 'error' : 'neutral');
      closeMenu(true);
      if (msg && window.showToast) {
        window.showToast(msg, tone, tone === 'error');
      }
    }

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      if (wrapper.classList.contains('is-open')) {
        closeMenu(false);
      } else {
        openMenu('none');
      }
    });

    trigger.addEventListener('keydown', (e) => {
      const isOpen = wrapper.classList.contains('is-open');
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (isOpen) {
          const enabled = getEnabledItems();
          if (enabled.length) enabled[0].focus();
        } else {
          openMenu('first');
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (isOpen) {
          const enabled = getEnabledItems();
          if (enabled.length) enabled[enabled.length - 1].focus();
        } else {
          openMenu('last');
        }
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (isOpen) {
          closeMenu(true);
        } else {
          openMenu('first');
        }
      } else if (e.key === 'Tab' && isOpen) {
        closeMenu(false);
      } else if (e.key === 'Escape' && isOpen) {
        e.preventDefault();
        e.stopPropagation();
        closeMenu(true);
      }
    });

    items.forEach(item => {
      item.addEventListener('click', (e) => {
        e.stopPropagation();
        activateItem(item);
      });

      item.addEventListener('keydown', (e) => {
        const enabled = getEnabledItems();
        if (!enabled.length) return;
        const idx = enabled.indexOf(item);

        if (e.key === 'ArrowDown') {
          e.preventDefault();
          enabled[(idx + 1) % enabled.length].focus();
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          enabled[(idx - 1 + enabled.length) % enabled.length].focus();
        } else if (e.key === 'Home') {
          e.preventDefault();
          enabled[0].focus();
        } else if (e.key === 'End') {
          e.preventDefault();
          enabled[enabled.length - 1].focus();
        } else if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          activateItem(item);
        } else if (e.key === 'Escape') {
          e.preventDefault();
          e.stopPropagation();
          closeMenu(true);
        } else if (e.key === 'Tab') {
          closeMenu(false);
        } else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
          const needle = e.key.toLowerCase();
          const rotated = enabled.slice(idx + 1).concat(enabled.slice(0, idx + 1));
          const match = rotated.find(el => el.textContent.trim().toLowerCase().startsWith(needle));
          if (match) {
            e.preventDefault();
            match.focus();
          }
        }
      });
    });

    wrapper.addEventListener('focusout', (e) => {
      if (wrapper.classList.contains('is-open') && e.relatedTarget && !wrapper.contains(e.relatedTarget)) {
        closeMenu(false);
      }
    });
  });

  if (!initPopoverMenus._boundGlobal) {
    initPopoverMenus._boundGlobal = true;

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.popover-menu-wrapper')) {
        document.querySelectorAll('.popover-menu-wrapper.is-open').forEach(m => {
          if (typeof m._closeMenu === 'function') m._closeMenu(false);
        });
      }
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.popover-menu-wrapper.is-open').forEach(m => {
          const hasFocusInside = m.contains(document.activeElement);
          if (typeof m._closeMenu === 'function') m._closeMenu(hasFocusInside);
        });
      }
    });
  }
}

// 7A. Notification Popover Engine (Bell Dropdown — Scrollable & Accessible)
function initNotifPopovers() {
  const wrappers = document.querySelectorAll('.notif-popover-wrap:not([data-initialized])');
  wrappers.forEach(wrapper => {
    wrapper.setAttribute('data-initialized', 'true');
    const trigger = wrapper.querySelector('[data-notif-popover-trigger]');
    const popover = wrapper.querySelector('.notif-popover');
    if (!trigger || !popover) return;

    const closeNotif = (restoreFocus = false) => {
      wrapper.classList.remove('is-open', 'is-flip-left');
      popover.hidden = true;
      trigger.setAttribute('aria-expanded', 'false');
      if (restoreFocus && !trigger.disabled) {
        trigger.focus();
      }
    };

    wrapper._closeNotif = closeNotif;

    const openNotif = () => {
      if (trigger.disabled) return;
      closeOtherFloatingMenus(wrapper);

      const navShell = wrapper.closest('header')?.parentElement || document;
      navShell.querySelectorAll('.nav-mobile-drawer:not([hidden])').forEach(drawer => {
        drawer.hidden = true;
        const mobBtn = document.querySelector(`[data-nav-mobile-toggle][aria-controls="${drawer.id}"]`);
        if (mobBtn) mobBtn.setAttribute('aria-expanded', 'false');
      });

      wrapper.classList.remove('is-flip-left');
      popover.hidden = false;
      wrapper.classList.add('is-open');
      trigger.setAttribute('aria-expanded', 'true');

      if (window.innerWidth > 768) {
        const vw = document.documentElement.clientWidth || window.innerWidth;
        const trigRect = trigger.getBoundingClientRect();
        const popRect = popover.getBoundingClientRect();
        if (popRect.left < 12 && (vw - trigRect.left) > trigRect.right) {
          wrapper.classList.add('is-flip-left');
        }
      }
    };

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      if (wrapper.classList.contains('is-open')) {
        closeNotif(false);
      } else {
        openNotif();
      }
    });

    wrapper.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && wrapper.classList.contains('is-open')) {
        e.preventDefault();
        e.stopPropagation();
        closeNotif(true);
      }
    });

    wrapper.addEventListener('focusout', (e) => {
      if (wrapper.classList.contains('is-open') && e.relatedTarget && !wrapper.contains(e.relatedTarget)) {
        closeNotif(false);
      }
    });
  });

  if (!initNotifPopovers._boundGlobal) {
    initNotifPopovers._boundGlobal = true;

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.notif-popover-wrap')) {
        document.querySelectorAll('.notif-popover-wrap.is-open').forEach(w => {
          if (typeof w._closeNotif === 'function') w._closeNotif(false);
        });
      }
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.notif-popover-wrap.is-open').forEach(w => {
          const hasFocusInside = w.contains(document.activeElement);
          if (typeof w._closeNotif === 'function') w._closeNotif(hasFocusInside);
        });
      }
    });
  }
}

// 7. Operational Badges Dismissible & Keyboard Focus Handoff (CMP-05)
function initBadges() {
  document.querySelectorAll('[data-badge-dismiss]').forEach(btn => {
    const tag = btn.closest('[data-dismissible-badge]');
    const row = btn.closest('#cmp05-tag-row') || (tag && tag.parentElement);
    if (!tag || !row) return;

    btn.addEventListener('click', () => {
      const label = btn.getAttribute('data-badge-dismiss') || 'Filter';
      const restoreBtn = row.querySelector('[data-badge-restore]');
      tag.hidden = true;

      const remainingVisibleDismissBtns = Array.from(row.querySelectorAll('[data-dismissible-badge]'))
        .filter(el => !el.hidden)
        .map(el => el.querySelector('.badge-close-btn'))
        .filter(Boolean);

      if (restoreBtn) {
        restoreBtn.hidden = false;
      }

      if (remainingVisibleDismissBtns.length > 0) {
        remainingVisibleDismissBtns[0].focus();
      } else if (restoreBtn) {
        restoreBtn.focus();
      } else {
        const nextInteractive = row.querySelector('button.badge, a.badge');
        if (nextInteractive) nextInteractive.focus();
      }

      if (window.showToast) {
        window.showToast(`Tag filter "${label}" dihapus.`, 'neutral', false);
      }
    });
  });

  document.querySelectorAll('[data-badge-toggle]').forEach(btn => {
    btn.addEventListener('click', () => {
      const nextPressed = btn.getAttribute('aria-pressed') !== 'true';
      btn.setAttribute('aria-pressed', String(nextPressed));
      btn.classList.toggle('badge-brand', nextPressed);
      btn.classList.toggle('badge-neutral', !nextPressed);
      if (window.showToast) {
        window.showToast(
          nextPressed ? 'Filter cepat "Unit Tersedia" diaktifkan.' : 'Filter cepat "Unit Tersedia" dinonaktifkan.',
          nextPressed ? 'brand' : 'neutral',
          false
        );
      }
    });
  });

  document.querySelectorAll('[data-badge-restore]').forEach(restoreBtn => {
    restoreBtn.addEventListener('click', () => {
      const targetId = restoreBtn.getAttribute('data-badge-restore');
      const row = document.getElementById(targetId) || restoreBtn.parentElement;
      if (!row) return;
      const tags = Array.from(row.querySelectorAll('[data-dismissible-badge]'));
      tags.forEach(t => {
        t.hidden = false;
      });
      restoreBtn.hidden = true;
      const firstClose = tags[0] && tags[0].querySelector('.badge-close-btn');
      if (firstClose) firstClose.focus();
      if (window.showToast) {
        window.showToast('Tag filter dipulihkan.', 'brand', false);
      }
    });
  });
}

// 8. Boolean Controls System (CMP-06: Indeterminate Demo & Required Consent Error Recovery)
function initBooleanControls() {
  const indetChk = document.getElementById('chk-indeterminate-demo');
  const indetLabel = document.getElementById('chk-indeterminate-label');
  const resetIndetBtn = document.getElementById('btn-reset-indeterminate');

  if (indetChk) {
    const applyIndeterminateState = () => {
      indetChk.checked = false;
      indetChk.indeterminate = true;
      indetChk.setAttribute('aria-checked', 'mixed');
      if (indetLabel) indetLabel.textContent = 'Pilih Semua Kamar Terisi (8 dari 12 Terpilih)';
      if (resetIndetBtn) resetIndetBtn.hidden = true;
    };

    applyIndeterminateState();

    indetChk.addEventListener('change', () => {
      indetChk.indeterminate = false;
      indetChk.setAttribute('aria-checked', String(indetChk.checked));
      if (indetLabel) {
        indetLabel.textContent = indetChk.checked
          ? 'Pilih Semua Kamar Terisi (12 dari 12 Terpilih)'
          : 'Pilih Semua Kamar Terisi (0 dari 12 Terpilih)';
      }
      if (resetIndetBtn) {
        resetIndetBtn.hidden = false;
      }
    });

    if (resetIndetBtn) {
      resetIndetBtn.addEventListener('click', () => {
        applyIndeterminateState();
        indetChk.focus();
      });
    }
  }

  const consentChk = document.getElementById('chk-consent-error');
  const consentLabel = document.getElementById('chk-consent-label');
  const consentWrapper = document.getElementById('chk-consent-wrapper');
  const consentErrMsg = document.getElementById('chk-consent-err-msg');

  if (consentChk && consentLabel && consentWrapper && consentErrMsg) {
    consentChk.addEventListener('change', () => {
      const isValid = consentChk.checked;
      consentChk.setAttribute('aria-invalid', String(!isValid));
      consentLabel.classList.toggle('has-error', !isValid);
      consentWrapper.classList.toggle('has-error', !isValid);
      consentErrMsg.style.display = isValid ? 'none' : 'flex';
    });
  }

  const electricWrapper = document.getElementById('radio-electric-wrapper');
  const electricErrMsg = document.getElementById('radio-electric-err-msg');
  const electricLabels = Array.from(document.querySelectorAll('[data-electric-radio-label]'));
  const electricRadios = electricLabels.map(l => l.querySelector('input[type="radio"]')).filter(Boolean);

  if (electricWrapper && electricErrMsg && electricRadios.length > 0) {
    electricRadios.forEach(radio => {
      radio.addEventListener('change', () => {
        const hasSelection = electricRadios.some(r => r.checked);
        electricWrapper.classList.toggle('has-error', !hasSelection);
        electricErrMsg.style.display = hasSelection ? 'none' : 'flex';
        electricLabels.forEach(lbl => lbl.classList.toggle('has-error', !hasSelection));
        electricRadios.forEach(r => r.setAttribute('aria-invalid', String(!hasSelection)));
      });
    });
  }
}

function initHeroBranchCarousels() {
  const branches = [
    {
      name: 'Rumakost Cilandak Executive',
      ctaLabel: 'Kelola Cilandak',
      location: 'Cilandak, Jakarta Selatan',
      occupancyBadge: 'Okupansi 83%',
      titleLine1: 'Rumakost Cilandak',
      titleLine2: 'Executive',
      occupiedStrong: '20 / 24',
      roomSub: 'Kamar Terisi • 1 Siap Huni',
      caretakerLabel: 'Penjaga Lapangan',
      caretakerName: 'Pak Joko',
      pendingNote: '2 Approval • 1 Kosong',
      tenantCounter: '+17',
      tenantSummary: '20 penghuni aktif • 1 siap huni',
      image: '../../../assets/images/hero-kost-building.png',
      imageAlt: 'Render bangunan Rumakost Cilandak Executive'
    },
    {
      name: 'Rumakost Kemang Residence',
      ctaLabel: 'Kelola Kemang',
      location: 'Kemang Timur, Jakarta Selatan',
      occupancyBadge: 'Okupansi 92%',
      titleLine1: 'Rumakost Kemang',
      titleLine2: 'Residence',
      occupiedStrong: '22 / 24',
      roomSub: 'Kamar Terisi • 2 Siap Huni',
      caretakerLabel: 'Penjaga Lapangan',
      caretakerName: 'Pak Hendra',
      pendingNote: '1 Screening • 2 Kosong',
      tenantCounter: '+19',
      tenantSummary: '22 penghuni aktif • 2 siap huni',
      image: '../../../assets/images/hero-kemang-building.png',
      imageAlt: 'Render bangunan Rumakost Kemang Residence'
    },
    {
      name: 'Rumakost Menteng Signature',
      ctaLabel: 'Kelola Menteng',
      location: 'Menteng, Jakarta Pusat',
      occupancyBadge: 'Okupansi 100%',
      titleLine1: 'Rumakost Menteng',
      titleLine2: 'Signature',
      occupiedStrong: '18 / 18',
      roomSub: 'Kamar Terisi • Penuh',
      caretakerLabel: 'Penjaga Lapangan',
      caretakerName: 'Pak Darmo',
      pendingNote: '1 Kontrak H-5 • Penuh',
      tenantCounter: '+15',
      tenantSummary: '18 penghuni aktif • Penuh terisi',
      image: '../../../assets/images/hero-menteng-building.png',
      imageAlt: 'Render bangunan Rumakost Menteng Signature'
    }
  ];

  document.querySelectorAll('[data-hero-carousel]').forEach(card => {
    const dots = Array.from(card.querySelectorAll('[data-hero-slide]'));
    const ctaBtn = card.querySelector('[data-hero-cta]');
    const buildingImg = card.querySelector('.hero-pop-cutout');
    if (!dots.length) return;

    let activeIndex = 0;

    const setField = (key, value) => {
      const el = card.querySelector(`[data-hero-field="${key}"]`);
      if (el) el.textContent = value;
    };

    const activateSlide = (index, moveFocus = false) => {
      const safeIndex = ((index % branches.length) + branches.length) % branches.length;
      activeIndex = safeIndex;
      const item = branches[safeIndex];
      if (!item) return;

      setField('location', item.location);
      setField('occupancyBadge', item.occupancyBadge);
      setField('titleLine1', item.titleLine1);
      setField('titleLine2', item.titleLine2);
      setField('occupiedStrong', item.occupiedStrong);
      setField('roomSub', item.roomSub);
      setField('caretakerLabel', item.caretakerLabel);
      setField('caretakerName', item.caretakerName);
      setField('pendingNote', item.pendingNote);
      setField('tenantCounter', item.tenantCounter);
      setField('tenantSummary', item.tenantSummary);
      setField('ctaLabel', item.ctaLabel);

      if (buildingImg && item.image) {
        buildingImg.src = item.image;
        buildingImg.alt = item.imageAlt;
      }

      if (ctaBtn) {
        ctaBtn.setAttribute('data-hero-branch-name', item.name);
        ctaBtn.setAttribute('aria-label', `Buka inventaris kamar ${item.name}`);
      }

      dots.forEach((dot, idx) => {
        const isActive = idx === safeIndex;
        dot.classList.toggle('is-active', isActive);
        dot.setAttribute('aria-selected', String(isActive));
        dot.setAttribute('tabindex', isActive ? '0' : '-1');
        if (isActive && moveFocus) {
          dot.focus();
        }
      });
    };

    dots.forEach(dot => {
      dot.addEventListener('click', () => {
        const idx = Number(dot.getAttribute('data-hero-slide'));
        if (!Number.isNaN(idx)) activateSlide(idx, false);
      });

      dot.addEventListener('keydown', e => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          activateSlide(activeIndex + 1, true);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          activateSlide(activeIndex - 1, true);
        } else if (e.key === 'Home') {
          e.preventDefault();
          activateSlide(0, true);
        } else if (e.key === 'End') {
          e.preventDefault();
          activateSlide(branches.length - 1, true);
        }
      });
    });

    if (ctaBtn) {
      ctaBtn.addEventListener('click', () => {
        if (ctaBtn.hasAttribute('data-staff-nav')) return;
        const current = branches[activeIndex];
        if (current && window.showToast) {
          window.showToast(`Membuka detail cabang ${current.name}.`, 'brand', false);
        }
      });
    }
  });
}

function copyTextFallback(value) {
  const ta = document.createElement('textarea');
  ta.value = value;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
  } finally {
    ta.remove();
  }
}

function initCopyButtons() {
  document.querySelectorAll('[data-copy-text]').forEach(btn => {
    const defaultLabel = btn.textContent.trim();
    let resetTimer = null;

    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy-text') || '';
      const toastMsg = btn.getAttribute('data-copy-toast') || 'Berhasil disalin ke clipboard.';
      if (!value) return;

      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(value);
        } else {
          copyTextFallback(value);
        }
      } catch {
        copyTextFallback(value);
      }

      btn.classList.add('is-copied');
      btn.textContent = btn.getAttribute('data-copied-label') || 'Tersalin';
      if (resetTimer) clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        btn.classList.remove('is-copied');
        btn.textContent = defaultLabel;
      }, 2000);

      if (window.showToast) {
        window.showToast(toastMsg, 'brand', false);
      }
    });
  });
}

function initHatchedCharts() {
  const defaultDatasets = {
    monthly: [
      { label: 'Jun', period: 'Jun 2026', rentPct: 54, rentCap: 66, netPct: 44, netCap: 56, rentVal: 'Rp 33,2 jt', netVal: 'Rp 26,8 jt' },
      { label: 'Jul', period: 'Jul 2026', rentPct: 62, rentCap: 74, netPct: 50, netCap: 64, rentVal: 'Rp 37,0 jt', netVal: 'Rp 31,1 jt' },
      { label: 'Agu', period: 'Agu 2026', rentPct: 68, rentCap: 82, netPct: 56, netCap: 70, rentVal: 'Rp 39,0 jt', netVal: 'Rp 32,8 jt' },
      { label: 'Sep', period: 'Sep 2026', rentPct: 84, rentCap: 96, netPct: 72, netCap: 84, rentVal: 'Rp 43,1 jt', netVal: 'Rp 36,5 jt' },
      { label: 'Okt', period: 'Okt 2026', rentPct: 78, rentCap: 90, netPct: 66, netCap: 78, rentVal: 'Rp 42,0 jt', netVal: 'Rp 35,4 jt' },
      { label: 'Nov', period: 'Nov 2026', rentPct: 90, rentCap: 100, netPct: 78, netCap: 90, rentVal: 'Rp 46,2 jt', netVal: 'Rp 39,6 jt' }
    ],
    quarterly: [
      { label: 'Q1', period: 'Kuartal I 2026', rentPct: 58, rentCap: 70, netPct: 46, netCap: 58, rentVal: 'Rp 104,5 jt', netVal: 'Rp 86,8 jt' },
      { label: 'Q2', period: 'Kuartal II 2026', rentPct: 68, rentCap: 80, netPct: 56, netCap: 68, rentVal: 'Rp 114,2 jt', netVal: 'Rp 95,4 jt' },
      { label: 'Q3', period: 'Kuartal III 2026', rentPct: 82, rentCap: 94, netPct: 70, netCap: 82, rentVal: 'Rp 126,1 jt', netVal: 'Rp 106,3 jt' },
      { label: 'Q4', period: 'Kuartal IV (Berjalan)', rentPct: 90, rentCap: 100, netPct: 78, netCap: 90, rentVal: 'Rp 131,3 jt', netVal: 'Rp 111,5 jt' }
    ]
  };

  const occupancyDatasets = {
    monthly: [
      { label: 'Jun', period: 'Jun 2026', rentPct: 83, rentCap: 93, netPct: 67, netCap: 77, rentVal: '62 kmr', netVal: '50 kmr' },
      { label: 'Jul', period: 'Jul 2026', rentPct: 83, rentCap: 93, netPct: 69, netCap: 79, rentVal: '62 kmr', netVal: '52 kmr' },
      { label: 'Agu', period: 'Agu 2026', rentPct: 85, rentCap: 96, netPct: 73, netCap: 83, rentVal: '64 kmr', netVal: '55 kmr' },
      { label: 'Sep', period: 'Sep 2026', rentPct: 88, rentCap: 98, netPct: 76, netCap: 86, rentVal: '66 kmr', netVal: '57 kmr' },
      { label: 'Okt', period: 'Okt 2026', rentPct: 88, rentCap: 98, netPct: 77, netCap: 88, rentVal: '66 kmr', netVal: '58 kmr' },
      { label: 'Nov', period: 'Nov 2026', rentPct: 88, rentCap: 100, netPct: 80, netCap: 90, rentVal: '66 kmr', netVal: '60 kmr' }
    ],
    quarterly: [
      { label: 'Q1', period: 'Kuartal I 2026', rentPct: 80, rentCap: 90, netPct: 61, netCap: 72, rentVal: '60 kmr', netVal: '46 kmr' },
      { label: 'Q2', period: 'Kuartal II 2026', rentPct: 83, rentCap: 93, netPct: 68, netCap: 78, rentVal: '62 kmr', netVal: '51 kmr' },
      { label: 'Q3', period: 'Kuartal III 2026', rentPct: 87, rentCap: 97, netPct: 73, netCap: 84, rentVal: '65 kmr', netVal: '55 kmr' },
      { label: 'Q4', period: 'Kuartal IV (Berjalan)', rentPct: 88, rentCap: 100, netPct: 80, netCap: 90, rentVal: '66 kmr', netVal: '60 kmr' }
    ]
  };

  document.querySelectorAll('[data-hatched-chart]').forEach(card => {
    const colsWrap = card.querySelector('.hatched-cols');
    const tooltip = card.querySelector('.hatched-tooltip');
    const periodInput = card.querySelector('.select-value');
    if (!colsWrap || !tooltip) return;

    const isOccupancy = card.getAttribute('data-hatched-mode') === 'occupancy';
    const datasets = isOccupancy ? occupancyDatasets : defaultDatasets;
    let currentMode = periodInput && datasets[periodInput.value] ? periodInput.value : 'monthly';
    let activeIdx = datasets[currentMode].length - 1;
    const prefixA = card.getAttribute('data-hatched-prefix-a') || (isOccupancy ? 'Kapasitas' : 'Sewa');
    const prefixB = card.getAttribute('data-hatched-prefix-b') || (isOccupancy ? 'Terisi' : 'Kas');
    const nameA = card.getAttribute('data-hatched-name-a') || (isOccupancy ? 'Unit Aktif Cabang' : 'Pendapatan Sewa');
    const nameB = card.getAttribute('data-hatched-name-b') || (isOccupancy ? 'Kamar Terisi' : 'Kas Bersih');

    const positionTooltip = (colEl) => {
      if (!colEl) return;
      const cols = Array.from(colsWrap.querySelectorAll('.hatched-col'));
      const idx = cols.indexOf(colEl);
      if (idx < 0 || cols.length === 0) return;

      tooltip.style.left = '';
      tooltip.style.right = '';
      tooltip.style.transform = '';

      if (idx === 0) {
        tooltip.style.left = '8%';
      } else if (idx >= cols.length - 1) {
        tooltip.style.right = 'calc(16% + 8px)';
      } else if (idx >= cols.length - 2) {
        const pct = ((idx + 0.1) / cols.length) * 100;
        tooltip.style.left = `${pct}%`;
        tooltip.style.transform = 'translateX(-78%)';
      } else {
        const pct = ((idx + 0.85) / cols.length) * 100;
        tooltip.style.left = `${pct}%`;
      }
    };

    const syncActive = (idx) => {
      const items = datasets[currentMode];
      const cols = Array.from(colsWrap.querySelectorAll('.hatched-col'));
      if (!items.length || !cols.length) return;
      activeIdx = Math.max(0, Math.min(items.length - 1, idx));
      const item = items[activeIdx];

      cols.forEach((col, i) => {
        const isActive = i === activeIdx;
        col.classList.toggle('is-active', isActive);
        col.setAttribute('aria-pressed', String(isActive));
      });

      const periodEl = tooltip.querySelector('[data-tt-period]');
      const rentEl = tooltip.querySelector('[data-tt-rent]');
      const netEl = tooltip.querySelector('[data-tt-net]');
      if (periodEl) periodEl.textContent = item.period;
      if (rentEl) rentEl.textContent = `${prefixA} ${item.rentVal}`;
      if (netEl) netEl.textContent = `${prefixB} ${item.netVal}`;

      positionTooltip(cols[activeIdx]);
    };

    const renderMode = (mode) => {
      currentMode = datasets[mode] ? mode : 'monthly';
      const items = datasets[currentMode];
      colsWrap.innerHTML = items.map((item, idx) => {
        const rentFillInCap = Math.min(100, Math.round((item.rentPct / item.rentCap) * 100));
        const netFillInCap = Math.min(100, Math.round((item.netPct / item.netCap) * 100));
        return `
        <button type="button" class="hatched-col" data-chart-idx="${idx}" aria-pressed="false" aria-label="${item.period}: ${nameA} ${item.rentVal}, ${nameB} ${item.netVal}">
          <span class="hatched-pair" aria-hidden="true">
            <span class="hatched-track" style="height:${item.rentCap}%"><span class="hatched-fill is-rent" style="height:${rentFillInCap}%"></span></span>
            <span class="hatched-track" style="height:${item.netCap}%"><span class="hatched-fill is-net" style="height:${netFillInCap}%"></span></span>
          </span>
          <span class="hatched-label tabular">${item.label}</span>
        </button>`;
      }).join('');

      colsWrap.querySelectorAll('.hatched-col').forEach(btn => {
        btn.addEventListener('click', () => {
          const i = Number(btn.getAttribute('data-chart-idx'));
          if (!Number.isNaN(i)) syncActive(i);
        });
      });

      syncActive(items.length - 1);
    };

    if (periodInput) {
      periodInput.addEventListener('change', () => {
        renderMode(periodInput.value);
      });
    }

    renderMode(currentMode);
  });
}

function initEvidenceCards() {
  document.querySelectorAll('[data-evidence-card]').forEach(card => {
    const tabs = Array.from(card.querySelectorAll('[data-proof-tab]'));
    const panels = Array.from(card.querySelectorAll('[data-proof-panel]'));
    const kvs = Array.from(card.querySelectorAll('[data-proof-kv]'));
    const dupBtn = card.querySelector('[data-proof-dup-toggle]');
    const tsBadge = card.querySelector('[data-proof-timestamp]');
    const zoomBtn = card.querySelector('[data-proof-zoom]');
    const statusBadge = card.querySelector('[data-proof-status-badge]');
    const heroLabel = card.querySelector('[data-proof-hero-label]');
    const heroVal = card.querySelector('[data-proof-hero-val]');
    const integrityStrip = card.querySelector('[data-proof-integrity]');
    const integrityText = card.querySelector('[data-proof-integrity-text]');
    const integrityBadge = card.querySelector('[data-proof-integrity-badge]');
    const footerNote = card.querySelector('[data-proof-footer-note]');
    const approveBtn = card.querySelector('[data-proof-approve]');
    const rejectBtn = card.querySelector('[data-proof-reject]');

    let activeTab = 'transfer';
    let isDuplicate = false;
    let verificationState = 'pending';

    const syncUi = () => {
      tabs.forEach(tab => {
        const match = tab.getAttribute('data-proof-tab') === activeTab;
        tab.classList.toggle('active', match);
        tab.setAttribute('aria-selected', String(match));
      });
      panels.forEach(panel => {
        panel.hidden = panel.getAttribute('data-proof-panel') !== activeTab;
      });
      kvs.forEach(kv => {
        kv.hidden = kv.getAttribute('data-proof-kv') !== activeTab;
      });

      if (dupBtn) {
        dupBtn.hidden = activeTab !== 'transfer';
        dupBtn.setAttribute('aria-pressed', String(isDuplicate));
        dupBtn.textContent = isDuplicate ? 'Reset Uji Ganda' : 'Uji Berkas Ganda';
      }

      if (tsBadge) {
        tsBadge.textContent = activeTab === 'transfer' ? '28 Nov • 14:10 WIB' : '25 Nov • 09:15 WIB';
      }

      if (heroLabel && heroVal) {
        heroLabel.textContent = activeTab === 'transfer' ? 'Nominal Transfer' : 'Tagihan Sub-Meter';
        heroVal.textContent = activeTab === 'transfer' ? 'Rp 2.905.000' : 'Rp 255.000';
      }

      if (integrityStrip && integrityText && integrityBadge) {
        if (activeTab === 'meter') {
          integrityStrip.classList.remove('is-error');
          integrityText.textContent = 'Selisih wajar (+150 kWh)';
          integrityBadge.className = 'badge badge-brand badge-sm';
          integrityBadge.textContent = 'Terlampir di Invoice';
        } else if (isDuplicate) {
          integrityStrip.classList.add('is-error');
          integrityText.textContent = 'Identik dgn TRF-1042 (Okt)';
          integrityBadge.className = 'badge badge-error is-solid badge-sm';
          integrityBadge.textContent = 'Peringatan Duplikat';
        } else {
          integrityStrip.classList.remove('is-error');
          integrityText.textContent = 'Jejak 9f4e...c18a • 0 duplikat';
          integrityBadge.className = 'badge badge-brand badge-sm';
          integrityBadge.textContent = 'Sidik Berkas Aman';
        }
      }

      if (statusBadge) {
        if (activeTab === 'meter') {
          statusBadge.className = 'badge badge-dark badge-sm';
          statusBadge.innerHTML = '<span class="badge-dot"></span>Foto Terlampir';
        } else if (isDuplicate && verificationState === 'pending') {
          statusBadge.className = 'badge badge-error badge-sm';
          statusBadge.innerHTML = '<span class="badge-dot"></span>Indikasi Duplikat';
        } else if (verificationState === 'approved') {
          statusBadge.className = 'badge badge-dark badge-sm';
          statusBadge.innerHTML = '<span class="badge-dot"></span>Terverifikasi';
        } else if (verificationState === 'rejected') {
          statusBadge.className = 'badge badge-error badge-sm';
          statusBadge.innerHTML = '<span class="badge-dot"></span>Ditolak';
        } else {
          statusBadge.className = 'badge badge-brand badge-sm';
          statusBadge.innerHTML = '<span class="badge-dot"></span>Perlu Verifikasi';
        }
      }

      if (footerNote && approveBtn && rejectBtn) {
        if (activeTab === 'meter') {
          footerNote.textContent = 'Dicatat Caretaker • Masuk ke Invoice Nov';
          rejectBtn.textContent = 'Minta Foto Ulang';
          approveBtn.textContent = 'Terlampir di Tagihan';
        } else {
          footerNote.textContent = isDuplicate
            ? 'Verifikasi otomatis diblokir oleh anti-duplikasi'
            : 'Otoritas Finance / Pemilik';
          rejectBtn.textContent = 'Tolak';
          approveBtn.textContent = verificationState === 'approved' ? 'Sudah Disetujui' : 'Setujui Bayar';
        }
      }
    };

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        activeTab = tab.getAttribute('data-proof-tab') || 'transfer';
        syncUi();
      });
    });

    if (dupBtn) {
      dupBtn.addEventListener('click', () => {
        isDuplicate = !isDuplicate;
        verificationState = 'pending';
        syncUi();
        if (window.showToast) {
          window.showToast(
            isDuplicate
              ? 'Peringatan: Berkas transfer ini identik dengan TRF-1042. Persetujuan otomatis diblokir.'
              : 'Status pemeriksaan duplikat direset ke kondisi berkas unik.',
            isDuplicate ? 'error' : 'brand',
            isDuplicate
          );
        }
      });
    }

    if (zoomBtn) {
      zoomBtn.addEventListener('click', () => {
        if (window.showToast) {
          window.showToast(
            activeTab === 'transfer'
              ? 'Membuka pratinjau penuh bukti transfer #TRF-261128-9042.'
              : 'Membuka foto resolusi penuh sub-meter Kamar 202 (01250.4 kWh).',
            'neutral',
            false
          );
        }
      });
    }

    if (approveBtn) {
      approveBtn.addEventListener('click', () => {
        if (activeTab === 'meter') {
          if (window.showToast) {
            window.showToast('Foto sub-meter 1.250 kWh (+150 kWh) terkonfirmasi pada #INV-2026-1102.', 'brand', false);
          }
          return;
        }
        if (isDuplicate) {
          if (window.showToast) {
            window.showToast('Ditolak: Bukti transfer terdeteksi duplikat (TRF-1042). Wajib tolak atau minta bukti baru.', 'error', true);
          }
          return;
        }
        verificationState = verificationState === 'approved' ? 'pending' : 'approved';
        syncUi();
        if (window.showToast && verificationState === 'approved') {
          window.showToast('Pembayaran #INV-2026-1102 (Rp 2.905.000) disetujui & kwitansi diterbitkan.', 'brand', false);
        }
      });
    }

    if (rejectBtn) {
      rejectBtn.addEventListener('click', () => {
        if (activeTab === 'meter') {
          if (window.showToast) {
            window.showToast('Permintaan foto ulang sub-meter dikirim ke Caretaker Cabang Cilandak.', 'brand', false);
          }
          return;
        }
        verificationState = verificationState === 'rejected' ? 'pending' : 'rejected';
        syncUi();
        if (window.showToast && verificationState === 'rejected') {
          window.showToast('Bukti bayar #INV-2026-1102 ditolak. Penghuni diminta mengunggah ulang bukti valid.', 'error', true);
        }
      });
    }

    syncUi();
  });
}

function initKycMaskedCards() {
  document.querySelectorAll('[data-kyc-card]').forEach(card => {
    const roleTabs = Array.from(card.querySelectorAll('[data-kyc-role]'));
    const vault = card.querySelector('[data-kyc-vault]');
    const vaultIcon = card.querySelector('[data-kyc-vault-icon]');
    const vaultTitle = card.querySelector('[data-kyc-vault-title]');
    const vaultDesc = card.querySelector('[data-kyc-vault-desc]');
    const lockIcon = card.querySelector('[data-kyc-lock-icon]');
    const shieldIcon = card.querySelector('[data-kyc-shield-icon]');
    const lockBadge = card.querySelector('[data-kyc-lock-badge]');
    const previewBtn = card.querySelector('[data-kyc-preview-btn]');
    const nikVal = card.querySelector('[data-kyc-nik]');
    const stripBadge = card.querySelector('[data-kyc-strip-badge]');
    const revealBtn = card.querySelector('[data-kyc-reveal-btn]');
    const domicileVal = card.querySelector('[data-kyc-domicile]');
    const emergencyVal = card.querySelector('[data-kyc-emergency]');
    const footerBtn = card.querySelector('[data-kyc-footer-btn]');

    let role = 'caretaker';
    let unmasked = false;

    const syncUi = () => {
      const isManager = role === 'manager';
      if (!isManager) unmasked = false;

      roleTabs.forEach(tab => {
        const match = tab.getAttribute('data-kyc-role') === role;
        tab.classList.toggle('active', match);
        tab.setAttribute('aria-selected', String(match));
      });

      if (vault) vault.classList.toggle('is-unlocked', isManager);
      if (vaultIcon) {
        vaultIcon.className = isManager
          ? 'icon-box icon-box-sm icon-box-brand'
          : 'icon-box icon-box-sm icon-box-neutral';
      }
      if (vaultTitle) {
        vaultTitle.textContent = isManager ? 'Akses e-KTP Dibuka (Manajer)' : 'Arsip e-KTP Terenkripsi';
      }
      if (vaultDesc) {
        vaultDesc.textContent = isManager
          ? 'Pratinjau privat aktif 15 menit & tercatat di Log Audit.'
          : 'Foto KTP & data lengkap dibatasi bagi Penjaga Kos (UU PDP).';
      }
      if (lockIcon) lockIcon.hidden = isManager;
      if (shieldIcon) shieldIcon.hidden = !isManager;
      if (lockBadge) lockBadge.hidden = isManager;
      if (previewBtn) previewBtn.hidden = !isManager;

      const fullNik = '3174 0914 0599 0008';
      const maskedNik = '3174 **** **** 0008';
      if (nikVal) nikVal.textContent = unmasked ? fullNik : maskedNik;

      if (stripBadge) stripBadge.hidden = isManager;
      if (revealBtn) {
        revealBtn.hidden = !isManager;
        revealBtn.setAttribute('aria-pressed', String(unmasked));
        revealBtn.textContent = unmasked ? 'Samarkan Kembali' : 'Tampilkan Penuh';
      }

      if (domicileVal) {
        domicileVal.textContent = unmasked
          ? 'Cilandak Barat, Jakarta Selatan'
          : (isManager ? 'Klik Tampilkan Penuh untuk melihat' : 'Disamarkan (Khusus Manajer)');
      }

      if (emergencyVal) {
        emergencyVal.textContent = unmasked
          ? 'Ibu Ratna Dewi • 0812-8871-4409'
          : 'Ibu Ratna Dewi • 0812-****-4409';
      }

      if (footerBtn) {
        footerBtn.textContent = isManager ? 'Ekspor Data RT/RW' : 'Log Kepatuhan';
      }
    };

    roleTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        role = tab.getAttribute('data-kyc-role') || 'caretaker';
        syncUi();
      });
    });

    if (revealBtn) {
      revealBtn.addEventListener('click', () => {
        if (role !== 'manager') return;
        unmasked = !unmasked;
        syncUi();
        if (window.showToast && unmasked) {
          window.showToast('Akses data NIK penuh tercatat di Log Audit sistem (UU PDP).', 'brand', false);
        }
      });
    }

    if (previewBtn) {
      previewBtn.addEventListener('click', () => {
        if (window.showToast) {
          window.showToast('Membuka pratinjau e-KTP privat (berlaku 15 menit, tercatat di audit).', 'brand', false);
        }
      });
    }

    if (footerBtn) {
      footerBtn.addEventListener('click', () => {
        if (!window.showToast) return;
        if (role === 'manager') {
          window.showToast('Menyiapkan ekspor registrasi wajib lapor RT/RW Cabang Cilandak (CSV aman).', 'brand', false);
        } else {
          window.showToast('Catatan audit akses data penghuni terbuka (NIK & e-KTP tetap disamarkan).', 'neutral', false);
        }
      });
    }

    syncUi();
  });
}

function initChecklistCards() {
  document.querySelectorAll('[data-checklist-card]').forEach(card => {
    const tabs = Array.from(card.querySelectorAll('[data-checklist-tab]'));
    const panels = Array.from(card.querySelectorAll('[data-checklist-panel]'));
    const turnoverBoxes = Array.from(card.querySelectorAll('[data-turnover-item]'));
    const subtitleEl = card.querySelector('[data-checklist-subtitle]');
    const badgeEl = card.querySelector('[data-checklist-status-badge]');
    const scopeEl = card.querySelector('[data-checklist-scope]');
    const heroEl = card.querySelector('[data-checklist-hero]');
    const heroLabelEl = card.querySelector('[data-checklist-hero-label]');
    const pctEl = card.querySelector('[data-checklist-pct]');
    const countEl = card.querySelector('[data-checklist-count]');
    const barEl = card.querySelector('[data-checklist-bar]');
    const fillEl = card.querySelector('[data-checklist-fill]');
    const footerNoteEl = card.querySelector('[data-checklist-footer-note]');
    const ctaBtn = card.querySelector('[data-checklist-cta]');

    let mode = 'turnover';

    const syncUi = () => {
      tabs.forEach(tab => {
        const match = tab.getAttribute('data-checklist-tab') === mode;
        tab.classList.toggle('active', match);
        tab.setAttribute('aria-selected', String(match));
      });
      panels.forEach(panel => {
        panel.hidden = panel.getAttribute('data-checklist-panel') !== mode;
      });

      if (mode === 'handover') {
        if (subtitleEl) subtitleEl.textContent = 'Handover Kamar 202 • Dimas Pratama';
        if (scopeEl) scopeEl.textContent = 'Arsip Check-In';
        if (heroEl) heroEl.classList.add('is-settled');
        if (heroLabelEl) heroLabelEl.textContent = 'Berita Acara Handover';
        if (pctEl) pctEl.textContent = '100%';
        if (badgeEl) {
          badgeEl.className = 'badge badge-dark badge-sm tabular';
          badgeEl.innerHTML = '<span class="badge-dot"></span>Terkunci';
        }
        if (countEl) {
          countEl.className = 'badge badge-neutral badge-sm tabular';
          countEl.textContent = '3 / 3 arsip tetap';
        }
        if (barEl) barEl.setAttribute('aria-valuenow', '100');
        if (fillEl) {
          fillEl.className = 'condition-fill is-dark';
          fillEl.style.width = '100%';
        }
        if (footerNoteEl) footerNoteEl.textContent = 'Berita acara permanen pasca check-in';
        if (ctaBtn) {
          ctaBtn.className = 'btn btn-secondary btn-sm';
          ctaBtn.textContent = 'Lihat Foto Before';
        }
        return;
      }

      const total = turnoverBoxes.length;
      const done = turnoverBoxes.filter(cb => cb.checked).length;
      const pct = total > 0 ? Math.round((done / total) * 100) : 0;
      const isComplete = total > 0 && done === total;

      turnoverBoxes.forEach(cb => {
        const row = cb.closest('.checklist-row');
        if (row) row.classList.toggle('is-checked', cb.checked);
      });

      if (subtitleEl) subtitleEl.textContent = 'Turnover Kamar 103 • Pasca Check-Out';
      if (scopeEl) scopeEl.textContent = isComplete ? 'Siap Dibuka' : 'Status: Pembersihan';
      if (heroEl) heroEl.classList.toggle('is-settled', isComplete);
      if (heroLabelEl) heroLabelEl.textContent = isComplete ? 'Pemeriksaan Lengkap' : 'Progres Penyelesaian';
      if (pctEl) pctEl.textContent = `${pct}%`;
      if (countEl) {
        countEl.className = isComplete
          ? 'badge badge-brand badge-sm tabular'
          : 'badge badge-white badge-sm tabular';
        countEl.textContent = `${done} dari ${total} wajib`;
      }
      if (barEl) barEl.setAttribute('aria-valuenow', String(pct));
      if (fillEl) {
        fillEl.className = 'condition-fill is-brand';
        fillEl.style.width = `${pct}%`;
      }
      if (badgeEl) {
        badgeEl.className = isComplete
          ? 'badge badge-brand badge-sm tabular'
          : 'badge badge-neutral badge-sm tabular';
        badgeEl.innerHTML = isComplete
          ? '<span class="badge-dot"></span>Siap Huni'
          : `<span class="badge-dot"></span>Proses ${done} / ${total}`;
      }
      if (footerNoteEl) {
        footerNoteEl.textContent = isComplete
          ? 'Checklist terpenuhi • Siap dibuka'
          : 'Wajib 100% item wajib selesai';
      }
      if (ctaBtn) {
        ctaBtn.className = 'btn btn-primary btn-sm';
        ctaBtn.textContent = isComplete ? 'Konfirmasi Siap Huni' : 'Tandai Siap Huni';
      }
    };

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        mode = tab.getAttribute('data-checklist-tab') || 'turnover';
        syncUi();
      });
    });

    turnoverBoxes.forEach(cb => {
      cb.addEventListener('change', syncUi);
    });

    if (ctaBtn) {
      ctaBtn.addEventListener('click', () => {
        if (!window.showToast) return;
        if (mode === 'handover') {
          window.showToast('Membuka arsip 4 foto kondisi awal Kamar 202 (terkunci permanen).', 'neutral', false);
          return;
        }
        const total = turnoverBoxes.length;
        const done = turnoverBoxes.filter(cb => cb.checked).length;
        if (done < total) {
          window.showToast(`Checklist belum lengkap (${done}/${total}). Selesaikan seluruh item wajib sebelum kamar dibuka.`, 'error', true);
          return;
        }
        window.showToast('Kamar 103 berhasil dialihkan ke status Siap Huni.', 'brand', false);
      });
    }

    syncUi();
  });
}

function initTicketTimelineCards() {
  document.querySelectorAll('[data-ticket-card]').forEach(card => {
    const iconBox = card.querySelector('[data-ticket-icon]');
    const slaBadge = card.querySelector('[data-ticket-sla-badge]');
    const repairStep = card.querySelector('[data-ticket-step="repair"]');
    const confirmStep = card.querySelector('[data-ticket-step="confirm"]');
    const repairTime = card.querySelector('[data-ticket-repair-time]');
    const confirmTime = card.querySelector('[data-ticket-confirm-time]');
    const footerNote = card.querySelector('[data-ticket-footer-note]');
    const receiptBtn = card.querySelector('[data-ticket-receipt-btn]');
    const completeBtn = card.querySelector('[data-ticket-complete-btn]');

    const checkSvg = '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>';
    let isDone = false;

    const syncUi = () => {
      if (iconBox) {
        iconBox.className = isDone
          ? 'icon-box icon-box-sm icon-box-brand is-circle'
          : 'icon-box icon-box-sm icon-box-error is-circle';
      }
      if (slaBadge) {
        slaBadge.className = isDone
          ? 'badge badge-brand badge-sm tabular'
          : 'badge badge-error badge-sm tabular';
        slaBadge.innerHTML = isDone
          ? '<span class="badge-dot"></span>Selesai • Tepat SLA'
          : '<span class="badge-dot"></span>Sisa SLA 1 Jam';
      }
      if (repairStep) {
        repairStep.className = isDone ? 'timeline-item is-done' : 'timeline-item is-active';
        const marker = repairStep.querySelector('.timeline-marker');
        if (marker) marker.innerHTML = isDone ? checkSvg : '';
      }
      if (confirmStep) {
        confirmStep.className = isDone ? 'timeline-item is-done' : 'timeline-item is-pending';
        const marker = confirmStep.querySelector('.timeline-marker');
        if (marker) marker.innerHTML = isDone ? checkSvg : '';
      }
      if (repairTime) repairTime.textContent = isDone ? '28 Nov, 15:40 WIB' : 'Sedang dikerjakan';
      if (confirmTime) confirmTime.textContent = isDone ? '28 Nov, 15:45 WIB' : 'Menunggu selesai';
      if (footerNote) {
        footerNote.textContent = isDone
          ? 'Ditutup dalam 2 jam 35 mnt (SLA tercapai)'
          : 'Batas respons SLA: 17:10 WIB';
      }
      if (completeBtn) {
        completeBtn.className = isDone ? 'btn btn-secondary btn-sm' : 'btn btn-primary btn-sm';
        completeBtn.textContent = isDone ? 'Buka Ulang Tiket' : 'Tandai Selesai';
      }
    };

    if (receiptBtn) {
      receiptBtn.addEventListener('click', () => {
        if (window.showToast) {
          window.showToast('Membuka lampiran kwitansi sparepart AC Rp 185.000 (#TK-205).', 'neutral', false);
        }
      });
    }

    if (completeBtn) {
      completeBtn.addEventListener('click', () => {
        isDone = !isDone;
        syncUi();
        if (window.showToast) {
          window.showToast(
            isDone
              ? 'Tiket #TK-205 selesai ditangani. Penghuni Suite 201 diberi notifikasi.'
              : 'Tiket #TK-205 dikembalikan ke status pengerjaan aktif.',
            isDone ? 'brand' : 'neutral',
            false
          );
        }
      });
    }

    syncUi();
  });
}

function initDataTables() {
  document.querySelectorAll('[data-table-demo]').forEach(container => {
    const searchInput = container.querySelector('[data-table-search]');
    const clearBtn = container.querySelector('[data-table-search-clear]');
    const filterBtns = Array.from(container.querySelectorAll('[data-table-filter]'));
    const typeSelectWrap = container.querySelector('[data-table-type-select]');
    const typeHiddenInput = typeSelectWrap ? typeSelectWrap.querySelector('input.select-value') : null;
    const sortBtns = Array.from(container.querySelectorAll('[data-sort-col]'));
    const tbody = container.querySelector('[data-table-body]');
    const emptyRow = container.querySelector('[data-table-empty]');
    const resetBtn = container.querySelector('[data-table-reset]');
    const countEl = container.querySelector('[data-table-count]');
    const sumEl = container.querySelector('[data-table-sum]');
    const selectAllChk = container.querySelector('[data-table-select-all]');
    const bulkBar = container.querySelector('[data-table-bulk]');
    const bulkCountEl = container.querySelector('[data-bulk-count]');
    const bulkSumEl = container.querySelector('[data-bulk-sum]');
    const bulkRemindBtn = container.querySelector('[data-bulk-remind]');
    const bulkMarkPaidBtn = container.querySelector('[data-bulk-mark-paid]');
    const bulkClearBtn = container.querySelector('[data-bulk-clear]');
    const verbBtns = Array.from(container.querySelectorAll('[data-verb-toast]'));
    const prevBtn = container.querySelector('[data-page-prev]');
    const nextBtn = container.querySelector('[data-page-next]');
    const pageNumsEl = container.querySelector('[data-page-numbers]');
    if (!tbody) return;

    const pageSize = Math.max(1, Number(container.getAttribute('data-page-size') || 5));
    const dataRows = Array.from(tbody.querySelectorAll('tr:not([data-table-empty])'));
    let activeFilter = 'all';
    let activeType = 'all';
    let sortCol = '';
    let sortDir = 'none';
    let currentPage = 1;

    const formatIdr = (num) => `Rp ${Number(num || 0).toLocaleString('id-ID')}`;

    const syncBulkSelection = () => {
      const visibleRows = dataRows.filter(row => !row.hidden);
      const visibleChecks = visibleRows
        .map(row => row.querySelector('[data-table-row-check]'))
        .filter(Boolean);
      const checkedAllRows = dataRows.filter(row => {
        const cb = row.querySelector('[data-table-row-check]');
        row.classList.toggle('is-row-selected', Boolean(cb && cb.checked));
        return Boolean(cb && cb.checked);
      });

      const checkedVisibleCount = visibleChecks.filter(cb => cb.checked).length;
      if (selectAllChk) {
        selectAllChk.checked = visibleChecks.length > 0 && checkedVisibleCount === visibleChecks.length;
        selectAllChk.indeterminate = checkedVisibleCount > 0 && checkedVisibleCount < visibleChecks.length;
      }

      const selectedSum = checkedAllRows.reduce((acc, row) => acc + Number(row.getAttribute('data-amount') || 0), 0);
      if (bulkBar) bulkBar.hidden = checkedAllRows.length === 0;
      if (bulkCountEl) bulkCountEl.textContent = `${checkedAllRows.length} dipilih`;
      if (bulkSumEl) bulkSumEl.textContent = `Total terpilih: ${formatIdr(selectedSum)}`;
    };

    const applyFilterAndSummary = () => {
      const q = (searchInput ? searchInput.value : '').trim().toLowerCase();
      if (clearBtn) clearBtn.hidden = q.length === 0;

      const matchedRows = [];
      let matchedSum = 0;

      dataRows.forEach(row => {
        const status = row.getAttribute('data-status') || '';
        const haystack = (row.getAttribute('data-search') || row.textContent || '').toLowerCase();
        const matchStatus = activeFilter === 'all' || status === activeFilter;
        const matchType = activeType === 'all' || haystack.includes(activeType);
        const matchQuery = q.length === 0 || haystack.includes(q);
        if (matchStatus && matchType && matchQuery) {
          matchedRows.push(row);
          matchedSum += Number(row.getAttribute('data-amount') || 0);
        }
      });

      const totalPages = Math.max(1, Math.ceil(matchedRows.length / pageSize));
      currentPage = Math.max(1, Math.min(totalPages, currentPage));
      const startIdx = (currentPage - 1) * pageSize;
      const endIdx = startIdx + pageSize;
      const pageSet = new Set(matchedRows.slice(startIdx, endIdx));

      dataRows.forEach(row => {
        row.hidden = !pageSet.has(row);
      });

      if (emptyRow) emptyRow.hidden = matchedRows.length > 0;
      if (countEl) {
        if (matchedRows.length === 0) {
          countEl.textContent = `0 dari ${dataRows.length} tagihan`;
        } else {
          const from = startIdx + 1;
          const to = Math.min(endIdx, matchedRows.length);
          countEl.textContent = `Menampilkan ${from}–${to} dari ${matchedRows.length} tagihan`;
        }
      }
      if (sumEl) {
        sumEl.innerHTML = `Total Terfilter: <strong>${formatIdr(matchedSum)}</strong>`;
      }

      if (prevBtn) prevBtn.disabled = currentPage <= 1 || matchedRows.length === 0;
      if (nextBtn) nextBtn.disabled = currentPage >= totalPages || matchedRows.length === 0;
      if (pageNumsEl) {
        pageNumsEl.innerHTML = Array.from({ length: totalPages }, (_, i) => {
          const p = i + 1;
          const activeClass = p === currentPage ? ' is-active' : '';
          return `<button type="button" class="page-btn${activeClass} tabular" data-page-num="${p}" aria-label="Halaman ${p}" aria-current="${p === currentPage ? 'page' : 'false'}">${p}</button>`;
        }).join('');
        pageNumsEl.querySelectorAll('[data-page-num]').forEach(btn => {
          btn.addEventListener('click', () => {
            currentPage = Number(btn.getAttribute('data-page-num') || 1);
            applyFilterAndSummary();
          });
        });
      }

      syncBulkSelection();
    };

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        activeFilter = btn.getAttribute('data-table-filter') || 'all';
        currentPage = 1;
        filterBtns.forEach(b => {
          const match = b === btn;
          b.classList.toggle('active', match);
          b.setAttribute('aria-selected', String(match));
        });
        applyFilterAndSummary();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', () => {
        currentPage = 1;
        applyFilterAndSummary();
      });
    }

    if (clearBtn && searchInput) {
      clearBtn.addEventListener('click', () => {
        searchInput.value = '';
        currentPage = 1;
        applyFilterAndSummary();
        searchInput.focus();
      });
    }

    if (typeHiddenInput) {
      typeHiddenInput.addEventListener('change', () => {
        activeType = (typeHiddenInput.value || 'all').toLowerCase();
        currentPage = 1;
        applyFilterAndSummary();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        activeFilter = 'all';
        activeType = 'all';
        currentPage = 1;
        if (searchInput) searchInput.value = '';
        if (typeSelectWrap && typeHiddenInput) {
          typeHiddenInput.value = 'all';
          const lbl = typeSelectWrap.querySelector('.select-label-text');
          if (lbl) lbl.textContent = 'Semua Tipe';
          typeSelectWrap.querySelectorAll('.select-option').forEach(opt => {
            const isAll = opt.getAttribute('data-value') === 'all';
            opt.classList.toggle('is-selected', isAll);
            opt.setAttribute('aria-selected', String(isAll));
          });
        }
        filterBtns.forEach(b => {
          const match = b.getAttribute('data-table-filter') === 'all';
          b.classList.toggle('active', match);
          b.setAttribute('aria-selected', String(match));
        });
        applyFilterAndSummary();
      });
    }

    if (selectAllChk) {
      selectAllChk.addEventListener('change', () => {
        const checked = selectAllChk.checked;
        dataRows.forEach(row => {
          if (!row.hidden) {
            const cb = row.querySelector('[data-table-row-check]');
            if (cb) cb.checked = checked;
          }
        });
        syncBulkSelection();
      });
    }

    dataRows.forEach(row => {
      const cb = row.querySelector('[data-table-row-check]');
      if (cb) cb.addEventListener('change', syncBulkSelection);
    });

    if (bulkRemindBtn) {
      bulkRemindBtn.addEventListener('click', () => {
        const selected = dataRows.filter(r => r.querySelector('[data-table-row-check]')?.checked);
        const unpaid = selected.filter(r => r.getAttribute('data-status') !== 'paid');
        if (selected.length && window.showToast) {
          if (unpaid.length > 0) {
            window.showToast(`Mengirim pengingat tagihan WhatsApp massal ke ${unpaid.length} penghuni belum lunas.`, 'brand', false);
          } else {
            window.showToast('Seluruh tagihan yang dipilih sudah berstatus Lunas; tidak ada pengingat yang perlu dikirim.', 'neutral', false);
          }
        }
      });
    }

    if (bulkMarkPaidBtn) {
      bulkMarkPaidBtn.addEventListener('click', () => {
        const selected = dataRows.filter(r => r.querySelector('[data-table-row-check]')?.checked);
        const unpaid = selected.filter(r => r.getAttribute('data-status') !== 'paid');
        if (selected.length && window.showToast) {
          if (unpaid.length > 0) {
            window.showToast(`Menandai ${unpaid.length} tagihan belum lunas terpilih sebagai Lunas (audit trail tercatat).`, 'brand', false);
          } else {
            window.showToast('Tagihan yang dipilih sudah berstatus Lunas.', 'neutral', false);
          }
        }
      });
    }

    verbBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const msg = btn.getAttribute('data-verb-toast');
        const tone = btn.getAttribute('data-verb-tone') || 'brand';
        if (msg && window.showToast) {
          window.showToast(msg, tone, tone === 'error');
        }
      });
    });

    if (bulkClearBtn) {
      bulkClearBtn.addEventListener('click', () => {
        dataRows.forEach(r => {
          const cb = r.querySelector('[data-table-row-check]');
          if (cb) cb.checked = false;
        });
        syncBulkSelection();
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        if (currentPage > 1) {
          currentPage -= 1;
          applyFilterAndSummary();
        }
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        currentPage += 1;
        applyFilterAndSummary();
      });
    }

    sortBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const col = btn.getAttribute('data-sort-col') || '';
        const type = btn.getAttribute('data-sort-type') || 'text';
        const th = btn.closest('th');

        if (sortCol === col && sortDir === 'ascending') {
          sortDir = 'descending';
        } else {
          sortCol = col;
          sortDir = 'ascending';
        }

        container.querySelectorAll('thead th[aria-sort]').forEach(h => {
          h.setAttribute('aria-sort', h === th ? sortDir : 'none');
        });

        dataRows.sort((a, b) => {
          const va = a.getAttribute(`data-${col}`) || '';
          const vb = b.getAttribute(`data-${col}`) || '';
          const cmp = type === 'number'
            ? Number(va) - Number(vb)
            : va.localeCompare(vb, 'id');
          return sortDir === 'ascending' ? cmp : -cmp;
        });

        dataRows.forEach(row => tbody.insertBefore(row, emptyRow || null));
        currentPage = 1;
        applyFilterAndSummary();
      });
    });

    applyFilterAndSummary();
  });
}

function initLedgerTables() {
  document.querySelectorAll('[data-ledger-demo]').forEach(card => {
    const filterBtns = Array.from(card.querySelectorAll('[data-ledger-filter]'));
    const rows = Array.from(card.querySelectorAll('[data-ledger-body] tr'));
    const metaEl = card.querySelector('[data-ledger-meta]');

    let activeKind = 'all';

    const syncUi = () => {
      let visible = 0;
      rows.forEach(row => {
        const show = activeKind === 'all' || row.getAttribute('data-kind') === activeKind;
        row.hidden = !show;
        if (show) visible += 1;
      });
      if (metaEl) {
        metaEl.textContent = activeKind === 'all'
          ? `${visible} entri tercatat (1 VOIDED)`
          : `Menampilkan ${visible} entri kategori terpilih`;
      }
    };

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        activeKind = btn.getAttribute('data-ledger-filter') || 'all';
        filterBtns.forEach(b => {
          const match = b === btn;
          b.classList.toggle('active', match);
          b.setAttribute('aria-selected', String(match));
        });
        syncUi();
      });
    });

    syncUi();
  });
}

function initEmptyStates() {
  document.querySelectorAll('[data-empty-action]').forEach(btn => {
    btn.addEventListener('click', () => {
      const msg = btn.getAttribute('data-empty-action') || '';
      const tone = btn.getAttribute('data-empty-tone') || 'neutral';
      if (msg && window.showToast) {
        window.showToast(msg, tone, false);
      }
    });
  });
}

function initAuditBadges() {
  const wrappers = Array.from(document.querySelectorAll('[data-audit-badge]'));
  if (!wrappers.length) return;

  const positionTooltip = (wrapper) => {
    const trigger = wrapper.querySelector('button.badge, [aria-describedby]');
    const tooltip = wrapper.querySelector('.audit-tooltip');
    if (!trigger || !tooltip) return;

    const tr = trigger.getBoundingClientRect();
    const tipW = tooltip.offsetWidth || 280;
    const tipH = tooltip.offsetHeight || 140;
    const pad = 12;

    const spaceAbove = tr.top - pad;
    const spaceBelow = window.innerHeight - tr.bottom - pad;
    const useBelow = spaceAbove < tipH + 16 && spaceBelow > spaceAbove;
    tooltip.classList.toggle('is-below', useBelow);

    const cx = tr.left + tr.width / 2;
    let shift = 0;
    if (cx - tipW / 2 < pad) {
      shift = pad - (cx - tipW / 2);
    } else if (cx + tipW / 2 > window.innerWidth - pad) {
      shift = window.innerWidth - pad - (cx + tipW / 2);
    }
    const maxArrowOffset = Math.max(0, tipW / 2 - 18);
    shift = Math.max(-maxArrowOffset, Math.min(maxArrowOffset, shift));
    tooltip.style.setProperty('--audit-shift', `${Math.round(shift)}px`);
  };

  const setExpanded = (wrapper, expanded) => {
    const trigger = wrapper.querySelector('button.badge, [aria-describedby]');
    if (trigger) trigger.setAttribute('aria-expanded', String(expanded));
  };

  const closeAll = (exceptWrapper) => {
    wrappers.forEach(w => {
      if (w === exceptWrapper) return;
      w.classList.remove('is-open');
      setExpanded(w, false);
    });
  };

  wrappers.forEach(wrapper => {
    const trigger = wrapper.querySelector('button.badge, [aria-describedby]');
    if (!trigger) return;

    wrapper.addEventListener('mouseenter', () => {
      wrapper.classList.remove('is-dismissed');
      positionTooltip(wrapper);
      setExpanded(wrapper, true);
    });

    wrapper.addEventListener('mouseleave', () => {
      wrapper.classList.remove('is-dismissed');
      if (!wrapper.classList.contains('is-open') && !wrapper.contains(document.activeElement)) {
        setExpanded(wrapper, false);
      }
    });

    wrapper.addEventListener('focusin', () => {
      wrapper.classList.remove('is-dismissed');
      positionTooltip(wrapper);
      setExpanded(wrapper, true);
    });

    wrapper.addEventListener('focusout', (e) => {
      if (e.relatedTarget && wrapper.contains(e.relatedTarget)) return;
      wrapper.classList.remove('is-open', 'is-dismissed');
      setExpanded(wrapper, false);
    });

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !wrapper.classList.contains('is-open');
      closeAll(wrapper);
      if (willOpen) {
        wrapper.classList.remove('is-dismissed');
        positionTooltip(wrapper);
        wrapper.classList.add('is-open');
        setExpanded(wrapper, true);
      } else {
        wrapper.classList.remove('is-open');
        wrapper.classList.add('is-dismissed');
        setExpanded(wrapper, false);
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    wrappers.forEach(w => {
      if (w.classList.contains('is-open') || w.contains(document.activeElement) || w.matches(':hover')) {
        w.classList.remove('is-open');
        w.classList.add('is-dismissed');
        setExpanded(w, false);
      }
    });
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('[data-audit-badge]')) {
      closeAll(null);
    }
  });

  const repositionActive = () => {
    wrappers.forEach(w => {
      if (w.classList.contains('is-open') || w.matches(':hover') || w.contains(document.activeElement)) {
        positionTooltip(w);
      }
    });
  };
  window.addEventListener('resize', repositionActive);
  window.addEventListener('scroll', repositionActive, { passive: true });
}

function initDemoActionTriggers() {
  document.querySelectorAll('[data-pill-group]').forEach(group => {
    const items = Array.from(group.querySelectorAll('.btn-group-item'));
    items.forEach(item => {
      item.addEventListener('click', () => {
        items.forEach(b => {
          const isTarget = b === item;
          b.classList.toggle('active', isTarget);
          b.setAttribute('aria-pressed', String(isTarget));
        });
      });
    });
  });

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-demo-toast]');
    if (!trigger) return;
    const copyVal = trigger.getAttribute('data-demo-copy');
    if (copyVal && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(copyVal).catch(() => {});
    }
    const msg = trigger.getAttribute('data-demo-toast');
    const tone = trigger.getAttribute('data-demo-toast-tone') || 'neutral';
    const persistent = trigger.getAttribute('data-demo-toast-persistent') === 'true';
    if (msg && typeof window.showToast === 'function') {
      window.showToast(msg, tone, persistent);
    }
  });

  document.addEventListener('change', (e) => {
    const sw = e.target.closest('[data-demo-switch-toast]');
    if (!sw) return;
    const msg = sw.checked
      ? sw.getAttribute('data-toast-on')
      : sw.getAttribute('data-toast-off');
    if (msg && typeof window.showToast === 'function') {
      window.showToast(msg, sw.checked ? 'brand' : 'neutral', false);
    }
  });
}

function initAvatarFallbacks() {
  const applyFallback = (img) => {
    const avatar = img.closest('.avatar');
    if (!avatar || img.dataset.fallbackApplied === 'true') return;
    img.dataset.fallbackApplied = 'true';
    img.hidden = true;
    const explicitInitials = avatar.getAttribute('data-avatar-initials');
    const cleanAlt = (img.getAttribute('alt') || '')
      .replace(/^(foto|penghuni|profil|avatar)\s+/i, '')
      .trim();
    const parts = cleanAlt.split(/\s+/).filter(Boolean);
    const derived = parts.length >= 2
      ? (parts[0][0] + parts[1][0]).toUpperCase()
      : (cleanAlt.slice(0, 2) || 'RK').toUpperCase();
    avatar.classList.add('avatar-initials-neutral');
    if (!avatar.querySelector('.avatar-fallback-label')) {
      const span = document.createElement('span');
      span.className = 'avatar-fallback-label';
      span.setAttribute('aria-hidden', 'true');
      span.textContent = explicitInitials || derived;
      avatar.appendChild(span);
    }
  };

  document.querySelectorAll('.avatar img').forEach(img => {
    if (img.complete && img.naturalWidth === 0) {
      applyFallback(img);
    } else {
      img.addEventListener('error', () => applyFallback(img), { once: true });
    }
  });
}

function renderTachometerSvg(container, rawPct, tone, mode) {
  const svg = container.querySelector('svg');
  if (!svg) return;

  const svgNs = 'http://www.w3.org/2000/svg';
  const pct = Math.max(0, Math.min(100, Number(rawPct) || 0));
  const tickCount = 25;
  const cx = 72;
  const cy = 66;
  const rIn = 43;
  const rOut = 59;
  const toRad = deg => (deg * Math.PI) / 180;

  const palette = {
    brand: { active: '#F97316', activeEnd: '#EA580C', track: '#FED7AA' },
    dark: { active: '#000000', activeEnd: '#000000', track: '#CBD5E1' },
    error: { active: '#B91C1C', activeEnd: '#B91C1C', track: '#FECACA' }
  };
  const colors = palette[tone] || palette.brand;

  svg.textContent = '';

  const activeTicks = pct > 0 ? Math.max(1, Math.round((pct / 100) * tickCount)) : 0;

  for (let i = 0; i < tickCount; i++) {
    const deg = 180 - (i / (tickCount - 1)) * 180;
    const rad = toRad(deg);
    const x1 = (cx + rIn * Math.cos(rad)).toFixed(2);
    const y1 = (cy - rIn * Math.sin(rad)).toFixed(2);
    const x2 = (cx + rOut * Math.cos(rad)).toFixed(2);
    const y2 = (cy - rOut * Math.sin(rad)).toFixed(2);

    const line = document.createElementNS(svgNs, 'line');
    line.setAttribute('x1', x1);
    line.setAttribute('y1', y1);
    line.setAttribute('x2', x2);
    line.setAttribute('y2', y2);
    line.setAttribute('stroke-linecap', 'round');

    if (mode === 'rays') {
      const isActive = i < activeTicks;
      line.setAttribute('stroke', isActive ? (i > activeTicks * 0.65 ? colors.activeEnd : colors.active) : '#E2E8F0');
      line.setAttribute('stroke-width', isActive ? '3' : '2');
    } else {
      line.setAttribute('stroke', colors.track);
      line.setAttribute('stroke-width', '1.6');
    }
    svg.appendChild(line);
  }

  if (mode !== 'rays' && pct > 0) {
    const startDeg = 180;
    const endDeg = 180 - (pct / 100) * 180;
    const x0o = (cx + rOut * Math.cos(toRad(startDeg))).toFixed(2);
    const y0o = (cy - rOut * Math.sin(toRad(startDeg))).toFixed(2);
    const x0i = (cx + rIn * Math.cos(toRad(startDeg))).toFixed(2);
    const y0i = (cy - rIn * Math.sin(toRad(startDeg))).toFixed(2);
    const x1o = (cx + rOut * Math.cos(toRad(endDeg))).toFixed(2);
    const y1o = (cy - rOut * Math.sin(toRad(endDeg))).toFixed(2);
    const x1i = (cx + rIn * Math.cos(toRad(endDeg))).toFixed(2);
    const y1i = (cy - rIn * Math.sin(toRad(endDeg))).toFixed(2);

    let d;
    if (pct >= 99.5) {
      const topYOut = (cy - rOut).toFixed(2);
      const topYIn = (cy - rIn).toFixed(2);
      d = `M ${x0o} ${y0o} A ${rOut} ${rOut} 0 0 1 ${cx} ${topYOut} A ${rOut} ${rOut} 0 0 1 ${x1o} ${y1o} L ${x1i} ${y1i} A ${rIn} ${rIn} 0 0 0 ${cx} ${topYIn} A ${rIn} ${rIn} 0 0 0 ${x0i} ${y0i} Z`;
    } else {
      d = `M ${x0o} ${y0o} A ${rOut} ${rOut} 0 0 1 ${x1o} ${y1o} L ${x1i} ${y1i} A ${rIn} ${rIn} 0 0 0 ${x0i} ${y0i} Z`;
    }

    const arcPath = document.createElementNS(svgNs, 'path');
    arcPath.setAttribute('d', d);
    arcPath.setAttribute('fill', colors.active);
    arcPath.setAttribute('stroke', colors.active);
    arcPath.setAttribute('stroke-width', '3');
    arcPath.setAttribute('stroke-linejoin', 'round');
    svg.appendChild(arcPath);
  }
}

function initTachometerGauges() {
  document.querySelectorAll('[data-tachometer-gauge]').forEach(container => {
    const pct = container.getAttribute('data-tachometer-gauge') || '0';
    const tone = container.getAttribute('data-tachometer-tone') || 'brand';
    const mode = container.getAttribute('data-tachometer-mode') || 'arc';
    renderTachometerSvg(container, pct, tone, mode);
  });

  document.querySelectorAll('[data-tachometer-sandbox]').forEach(sandbox => {
    const gauge = sandbox.querySelector('[data-tachometer-gauge]');
    const rangeInput = sandbox.querySelector('[data-tachometer-range]');
    const rangeLabel = sandbox.querySelector('[data-tachometer-range-val]');
    const pillEl = sandbox.querySelector('[data-tachometer-pill]');
    const pillText = sandbox.querySelector('[data-tachometer-pill-text]');
    const readoutEl = sandbox.querySelector('[data-tachometer-readout]');
    const modeBtns = Array.from(sandbox.querySelectorAll('[data-tachometer-mode-btn]'));
    const toneBtns = Array.from(sandbox.querySelectorAll('[data-tachometer-tone-btn]'));
    const presetBtns = Array.from(sandbox.querySelectorAll('[data-tachometer-preset]'));
    if (!gauge || !rangeInput) return;

    let currentPct = Number(rangeInput.value || 78);
    let currentTone = gauge.getAttribute('data-tachometer-tone') || 'brand';
    let currentMode = gauge.getAttribute('data-tachometer-mode') || 'arc';

    const syncSandbox = () => {
      const clamped = Math.max(0, Math.min(100, currentPct));
      const activeRays = clamped > 0 ? Math.max(1, Math.round((clamped / 100) * 25)) : 0;
      gauge.setAttribute('data-tachometer-gauge', String(clamped));
      gauge.setAttribute('data-tachometer-tone', currentTone);
      gauge.setAttribute('data-tachometer-mode', currentMode);
      gauge.setAttribute('aria-valuenow', String(clamped));
      renderTachometerSvg(gauge, clamped, currentTone, currentMode);

      if (rangeInput) rangeInput.value = String(clamped);
      if (rangeLabel) rangeLabel.textContent = `${clamped}%`;
      if (pillEl) {
        pillEl.className = `tachometer-center-pill is-${currentTone} tabular`;
      }
      if (pillText) {
        pillText.textContent = `${clamped}%`;
      }
      if (readoutEl) {
        readoutEl.textContent = `${activeRays} / 25 garis jarum aktif • Sudut ${Math.round((clamped / 100) * 180)}°`;
      }

      modeBtns.forEach(btn => {
        const match = btn.getAttribute('data-tachometer-mode-btn') === currentMode;
        btn.classList.toggle('active', match);
        btn.setAttribute('aria-pressed', String(match));
      });
      toneBtns.forEach(btn => {
        const match = btn.getAttribute('data-tachometer-tone-btn') === currentTone;
        btn.classList.toggle('active', match);
        btn.setAttribute('aria-pressed', String(match));
      });
    };

    rangeInput.addEventListener('input', () => {
      currentPct = Number(rangeInput.value || 0);
      syncSandbox();
    });

    modeBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        currentMode = btn.getAttribute('data-tachometer-mode-btn') || 'arc';
        syncSandbox();
      });
    });

    toneBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        currentTone = btn.getAttribute('data-tachometer-tone-btn') || 'brand';
        syncSandbox();
      });
    });

    presetBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        currentPct = Number(btn.getAttribute('data-tachometer-preset') || 0);
        syncSandbox();
      });
    });

    syncSandbox();
  });
}

function initPillNavGroups() {
  const ROLE_NAV_PRESETS = {
    owner: {
      roleLabel: 'Pemilik Kos (Owner)',
      userName: 'Hendra Wijaya',
      initials: 'HW',
      unreadCount: '4',
      pills: ['Portofolio', 'Cabang', 'Kamar', 'Keuangan', 'Audit']
    },
    manager: {
      roleLabel: 'Branch Manager',
      userName: 'Budi Santoso',
      initials: 'BS',
      unreadCount: '7',
      pills: ['Dashboard', 'Kamar', 'Penghuni', 'Tiket', 'Booking']
    },
    finance: {
      roleLabel: 'Finance Cabang',
      userName: 'Rina Amelia',
      initials: 'RA',
      unreadCount: '6',
      pills: ['Dashboard', 'Tagihan', 'Verifikasi', 'Buku Kas']
    },
    caretaker: {
      roleLabel: 'Caretaker Cabang',
      userName: 'Andi Pratama',
      initials: 'AP',
      unreadCount: '3',
      pills: ['Tugas Harian', 'Kamar', 'Meteran', 'Tiket']
    },
    tenant: {
      roleLabel: 'Penghuni Aktif',
      userName: 'Dewi Kartika',
      initials: 'DK',
      unreadCount: '2',
      pills: ['Beranda', 'Tagihan', 'Kontrak', 'Tiket', 'Tamu']
    },
    admin: {
      roleLabel: 'Super Admin Platform',
      userName: 'Surya Darma',
      initials: 'SD',
      unreadCount: '1',
      pills: ['Platform', 'Organisasi', 'Konfigurasi', 'Audit']
    }
  };

  function bindPillGroupKeyboard(group, onSelect) {
    const pills = () => Array.from(group.querySelectorAll('.nav-pill'));
    group.addEventListener('click', (e) => {
      const target = e.target.closest('.nav-pill');
      if (!target || !group.contains(target)) return;
      const list = pills();
      const idx = list.indexOf(target);
      if (idx >= 0) onSelect(idx, false);
    });

    group.addEventListener('keydown', (e) => {
      const current = e.target.closest('.nav-pill');
      if (!current || !group.contains(current)) return;
      const list = pills();
      const idx = list.indexOf(current);
      if (idx < 0) return;

      let nextIdx = -1;
      if (e.key === 'ArrowRight') nextIdx = (idx + 1) % list.length;
      else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + list.length) % list.length;
      else if (e.key === 'Home') nextIdx = 0;
      else if (e.key === 'End') nextIdx = list.length - 1;

      if (nextIdx >= 0) {
        e.preventDefault();
        onSelect(nextIdx, true);
      }
    });
  }

  document.querySelectorAll('[data-pill-nav-demo]').forEach(demo => {
    const group = demo.querySelector('[data-pill-nav]');
    const roleBtns = Array.from(demo.querySelectorAll('[data-nav-role-switch]'));
    const statusReadout = demo.querySelector('[data-nav-active-readout]');
    const userNameEl = demo.querySelector('[data-nav-user-name]');
    const userRoleEl = demo.querySelector('[data-nav-user-role]');
    const userInitialsEl = demo.querySelector('[data-nav-user-initials]');
    const bellBadgeEl = demo.querySelector('[data-nav-bell-count]');
    const mobileDrawerList = demo.querySelector('[data-nav-mobile-list]');
    if (!group) return;

    let currentRole = 'manager';
    let activeIdx = 0;

    const syncPillsState = (nextIdx, moveFocus = false) => {
      const list = Array.from(group.querySelectorAll('.nav-pill'));
      if (!list.length) return;
      activeIdx = Math.max(0, Math.min(list.length - 1, nextIdx));

      list.forEach((pill, i) => {
        const isActive = i === activeIdx;
        pill.classList.toggle('active', isActive);
        pill.setAttribute('aria-current', isActive ? 'page' : 'false');
        pill.setAttribute('tabindex', isActive ? '0' : '-1');
        if (isActive && moveFocus) pill.focus();
      });

      if (mobileDrawerList) {
        Array.from(mobileDrawerList.querySelectorAll('.nav-mobile-drawer-item')).forEach((item, i) => {
          item.classList.toggle('active', i === activeIdx);
          item.setAttribute('aria-current', i === activeIdx ? 'page' : 'false');
        });
      }

      const activePill = list[activeIdx];
      const preset = ROLE_NAV_PRESETS[currentRole];
      if (statusReadout && activePill && preset) {
        statusReadout.textContent = `Menu aktif: ${activePill.textContent.trim()} (${preset.roleLabel})`;
      }
    };

    const renderRole = (roleKey) => {
      const preset = ROLE_NAV_PRESETS[roleKey] || ROLE_NAV_PRESETS.manager;
      currentRole = ROLE_NAV_PRESETS[roleKey] ? roleKey : 'manager';
      activeIdx = 0;

      group.textContent = '';
      preset.pills.forEach((label, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = idx === 0 ? 'nav-pill active' : 'nav-pill';
        btn.setAttribute('aria-current', idx === 0 ? 'page' : 'false');
        btn.setAttribute('tabindex', idx === 0 ? '0' : '-1');
        btn.textContent = label;
        group.appendChild(btn);
      });

      if (mobileDrawerList) {
        mobileDrawerList.textContent = '';
        preset.pills.forEach((label, idx) => {
          const item = document.createElement('button');
          item.type = 'button';
          item.className = idx === 0 ? 'nav-mobile-drawer-item active' : 'nav-mobile-drawer-item';
          item.setAttribute('aria-current', idx === 0 ? 'page' : 'false');
          item.textContent = label;
          item.addEventListener('click', () => syncPillsState(idx, false));
          mobileDrawerList.appendChild(item);
        });
      }

      if (userNameEl) userNameEl.textContent = preset.userName;
      if (userRoleEl) userRoleEl.textContent = preset.roleLabel;
      const profileAvatar = demo.querySelector('.user-profile-pill .avatar');
      if (profileAvatar) {
        profileAvatar.setAttribute('data-avatar-initials', preset.initials);
        const profileImg = profileAvatar.querySelector('img');
        if (profileImg) profileImg.alt = `Foto ${preset.userName}`;
        const fallbackLabel = profileAvatar.querySelector('.avatar-fallback-label');
        if (fallbackLabel) fallbackLabel.textContent = preset.initials;
      }
      if (userInitialsEl) userInitialsEl.textContent = preset.initials;
      if (bellBadgeEl) bellBadgeEl.textContent = preset.unreadCount;

      roleBtns.forEach(btn => {
        const match = btn.getAttribute('data-nav-role-switch') === currentRole;
        btn.classList.toggle('active', match);
        btn.setAttribute('aria-pressed', String(match));
      });

      syncPillsState(0, false);
    };

    bindPillGroupKeyboard(group, (idx, moveFocus) => syncPillsState(idx, moveFocus));

    roleBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-nav-role-switch') || 'manager';
        renderRole(key);
      });
    });

    if (roleBtns.length) {
      renderRole('manager');
    } else {
      syncPillsState(0, false);
    }
  });

  document.querySelectorAll('[data-pill-nav]').forEach(group => {
    if (group.closest('[data-pill-nav-demo]')) return;
    const syncStandalonePills = (nextIdx, moveFocus = false) => {
      const list = Array.from(group.querySelectorAll('.nav-pill'));
      if (!list.length) return;
      const safeIdx = Math.max(0, Math.min(list.length - 1, nextIdx));
      list.forEach((pill, i) => {
        const isActive = i === safeIdx;
        pill.classList.toggle('active', isActive);
        pill.setAttribute('aria-current', isActive ? 'page' : 'false');
        pill.setAttribute('tabindex', isActive ? '0' : '-1');
        if (isActive && moveFocus) pill.focus();
      });
    };
    bindPillGroupKeyboard(group, (idx, moveFocus) => syncStandalonePills(idx, moveFocus));
  });

  document.querySelectorAll('[data-nav-mobile-toggle]').forEach(toggleBtn => {
    const targetId = toggleBtn.getAttribute('aria-controls');
    const drawer = targetId ? document.getElementById(targetId) : null;
    if (!drawer) return;

    const setOpen = (open, restoreFocus = false) => {
      drawer.hidden = !open;
      toggleBtn.setAttribute('aria-expanded', String(open));
      if (!open && restoreFocus) toggleBtn.focus();
    };

    toggleBtn.addEventListener('click', () => {
      const nextOpen = drawer.hidden;
      if (nextOpen) closeOtherFloatingMenus(null);
      setOpen(nextOpen, false);
    });

    drawer.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !drawer.hidden) {
        e.preventDefault();
        setOpen(false, true);
      }
    });
  });
}

function initCurrencySandbox() {
  document.querySelectorAll('[data-currency-sandbox]').forEach(sandbox => {
    const input = sandbox.querySelector('[data-currency-input]');
    const wrapper = input?.closest('.input-wrapper');
    const pillBox = input?.closest('.pill-input-box');
    const errEl = sandbox.querySelector('[data-currency-error]');
    const errText = sandbox.querySelector('[data-currency-error-text]');
    const rentOut = sandbox.querySelector('[data-currency-out-rent]');
    const depositOut = sandbox.querySelector('[data-currency-out-deposit]');
    const totalOut = sandbox.querySelector('[data-currency-out-total]');
    const presetBtns = Array.from(sandbox.querySelectorAll('[data-currency-preset]'));
    if (!input) return;

    const maxDigits = parseInt(input.getAttribute('data-max-digits') || '13', 10);
    const minNominal = parseInt(input.getAttribute('data-min-nominal') || '500000', 10);

    const setError = (msg) => {
      if (wrapper) wrapper.classList.add('has-error');
      if (pillBox) pillBox.classList.add('has-error');
      input.setAttribute('aria-invalid', 'true');
      if (errEl && errText) {
        errText.textContent = msg;
        errEl.style.display = 'flex';
      }
    };

    const clearError = () => {
      if (wrapper) wrapper.classList.remove('has-error');
      if (pillBox) pillBox.classList.remove('has-error');
      input.removeAttribute('aria-invalid');
      if (errEl) errEl.style.display = 'none';
    };

    const formatRp = (num) => `Rp ${formatCurrencyDigits(String(Math.max(0, num)), maxDigits) || '0'}`;

    const syncCalculator = (overrideMsg) => {
      const rawDigits = input.value.replace(/[^0-9]/g, '');
      const numVal = rawDigits ? Number(rawDigits) : 0;

      if (rentOut) rentOut.textContent = formatRp(numVal);
      if (depositOut) depositOut.textContent = formatRp(numVal);
      if (totalOut) totalOut.textContent = formatRp(numVal * 2);

      presetBtns.forEach(btn => {
        const match = btn.getAttribute('data-currency-preset') === rawDigits;
        btn.classList.toggle('active', match);
        btn.setAttribute('aria-pressed', String(match));
      });

      if (overrideMsg) {
        setError(overrideMsg);
        return;
      }

      if (!rawDigits || numVal < minNominal) {
        setError(`Tarif sewa bulanan minimal ${formatRp(minNominal)}.`);
      } else {
        clearError();
      }
    };

    input.addEventListener('input', () => syncCalculator());
    input.addEventListener('currency:rejected', (e) => {
      syncCalculator(e.detail?.message || 'Nominal tidak valid.');
    });

    presetBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const val = btn.getAttribute('data-currency-preset') || '';
        input.value = formatCurrencyDigits(val, maxDigits);
        input.setAttribute('data-raw-value', input.value.replace(/[^0-9]/g, ''));
        syncCalculator();
        input.focus();
      });
    });

    syncCalculator();
  });
}

function initMessageContactWidgets() {
  const MESSAGE_THREADS = {
    'msg-1': {
      name: 'Budi Santoso',
      meta: '#TK-104 • Kran Wastafel Kamar 101',
      ticketBadge: 'Dalam Proses',
      ticketTone: 'brand',
      phone: '6281234567890',
      messages: [
        { dir: 'incoming', sender: 'Budi Santoso', time: '09:12 WIB', text: 'Pagi Pak Hendra, kran wastafel Kamar 101 sedikit rembes di bagian sambungan pipa.' },
        { dir: 'outgoing', sender: 'Pak Hendra (Caretaker)', time: '09:24 WIB', text: 'Sudah saya ganti seal karetnya Pak Budi. Foto hasil perbaikan sudah saya unggah di tiket.' },
        { dir: 'incoming', sender: 'Budi Santoso', time: '09:30 WIB', text: 'Terima kasih, aliran air sudah lancar dan tidak rembes lagi.' }
      ]
    },
    'msg-2': {
      name: 'Sari Melati',
      meta: '#TK-101 • Servis AC Kamar 201',
      ticketBadge: 'Urgent SLA',
      ticketTone: 'error',
      phone: '6281198765432',
      messages: [
        { dir: 'incoming', sender: 'Sari Melati', time: '10:02 WIB', text: 'Permisi, AC kamar 201 sejak semalam menetes air di atas meja belajar dan suaranya agak berisik.' },
        { dir: 'outgoing', sender: 'Pak Hendra (Caretaker)', time: '10:15 WIB', text: 'Siap Bu Sari, saya sudah jadwalkan teknisi AC naik pukul 13:30 WIB beserta pembersihan drainase.' },
        { dir: 'incoming', sender: 'Sari Melati', time: '10:21 WIB', text: 'Baik terima kasih banyak, kunci cadangan bisa dipakai jika saya sedang ke kantor.' }
      ]
    },
    'msg-3': {
      name: 'Pak Hendra',
      meta: '#TK-205 • Pipa Kamar 205',
      ticketBadge: 'Lampiran Struk',
      ticketTone: 'dark',
      phone: '6281322223344',
      messages: [
        { dir: 'incoming', sender: 'Pak Hendra (Caretaker)', time: '08:40 WIB', text: 'Nota pembelian seal pipa Rp 45.000 sudah saya lampirkan di tiket untuk persetujuan Manajer Cabang.' }
      ]
    },
    'msg-4': {
      name: 'Dimas Pratama',
      meta: '#TK-108 • Akses Wi-Fi Kamar 202',
      ticketBadge: 'Selesai',
      ticketTone: 'neutral',
      phone: '6285611223344',
      messages: [
        { dir: 'incoming', sender: 'Dimas Pratama', time: 'Kemarin', text: 'Koneksi Wi-Fi Lantai 2 sempat terputus sekitar pukul 19:00 WIB.' },
        { dir: 'outgoing', sender: 'Manajer Cabang', time: 'Kemarin', text: 'Router lantai 2 sudah di-restart oleh Pak Hendra, silakan cek kembali.' },
        { dir: 'incoming', sender: 'Dimas Pratama', time: 'Kemarin', text: 'Wi-Fi Lantai 2 sudah kembali stabil setelah reset router.' }
      ]
    },
    'msg-5': {
      name: 'Rina Novita',
      meta: '#TK-112 • Lampu Koridor Kamar 105',
      ticketBadge: 'Baru Masuk',
      ticketTone: 'brand',
      phone: '6287844556677',
      messages: [
        { dir: 'incoming', sender: 'Rina Novita', time: 'Kemarin', text: 'Mohon cek lampu koridor depan Kamar 105 yang mulai berkedip sejak sore tadi.' }
      ]
    }
  };

  document.querySelectorAll('[data-msg-widget]').forEach(widget => {
    const filterHidden = widget.querySelector('[data-msg-filter-input]');
    const rows = Array.from(widget.querySelectorAll('[data-msg-contact]'));
    const emptyEl = widget.querySelector('[data-msg-empty]');
    const resetFilterBtn = widget.querySelector('[data-msg-reset-filter]');
    const totalUnreadBadge = widget.querySelector('[data-msg-total-unread]');
    const threadNameEl = widget.querySelector('[data-msg-thread-name]');
    const threadMetaEl = widget.querySelector('[data-msg-thread-meta]');
    const threadBadgeEl = widget.querySelector('[data-msg-thread-badge]');
    const threadLogEl = widget.querySelector('[data-msg-thread-log]');
    const composerForm = widget.querySelector('[data-msg-composer]');
    const composerInput = widget.querySelector('[data-msg-composer-input]');
    const waFallbackBtn = widget.querySelector('[data-msg-wa-fallback]');

    let activeId = rows[0]?.getAttribute('data-msg-contact') || 'msg-1';
    let activeFilter = filterHidden?.value || 'all';

    const syncTotalUnread = () => {
      let total = 0;
      rows.forEach(r => {
        total += Number(r.getAttribute('data-unread') || 0);
      });
      if (totalUnreadBadge) {
        totalUnreadBadge.textContent = String(total);
        totalUnreadBadge.hidden = total <= 0;
      }
    };

    const renderThread = () => {
      const data = MESSAGE_THREADS[activeId];
      if (!data || !threadLogEl) return;
      if (threadNameEl) threadNameEl.textContent = data.name;
      if (threadMetaEl) threadMetaEl.textContent = data.meta;
      if (threadBadgeEl) {
        threadBadgeEl.className = `badge badge-${data.ticketTone} badge-sm`;
        threadBadgeEl.textContent = data.ticketBadge;
      }

      threadLogEl.textContent = '';
      data.messages.forEach(msg => {
        const wrap = document.createElement('div');
        wrap.className = `msg-bubble-wrap is-${msg.dir}`;

        const bubble = document.createElement('div');
        bubble.className = 'msg-bubble';
        bubble.textContent = msg.text;

        const meta = document.createElement('span');
        meta.className = 'msg-bubble-meta tabular';
        meta.textContent = `${msg.sender} • ${msg.time}`;

        wrap.append(bubble, meta);
        threadLogEl.appendChild(wrap);
      });
      threadLogEl.scrollTop = threadLogEl.scrollHeight;
    };

    const applyFilter = () => {
      let visibleCount = 0;
      rows.forEach(row => {
        const unread = Number(row.getAttribute('data-unread') || 0);
        const category = row.getAttribute('data-category') || 'general';
        let show = true;
        if (activeFilter === 'unread') show = unread > 0 || row.classList.contains('is-active');
        else if (activeFilter === 'sla') show = category === 'sla';
        row.hidden = !show;
        if (show) visibleCount += 1;
      });
      if (emptyEl) emptyEl.hidden = visibleCount > 0;
    };

    const selectContact = (row) => {
      const id = row.getAttribute('data-msg-contact');
      if (!id) return;
      activeId = id;
      row.setAttribute('data-unread', '0');
      row.classList.remove('is-unread');
      const countBadge = row.querySelector('[data-msg-row-unread]');
      if (countBadge) countBadge.hidden = true;

      rows.forEach(r => {
        const isCurrent = r === row;
        r.classList.toggle('is-active', isCurrent);
        r.setAttribute('aria-current', isCurrent ? 'true' : 'false');
      });

      syncTotalUnread();
      renderThread();
      applyFilter();
    };

    rows.forEach(row => {
      row.addEventListener('click', () => selectContact(row));
    });

    if (filterHidden) {
      filterHidden.addEventListener('change', () => {
        activeFilter = filterHidden.value || 'all';
        applyFilter();
      });
    }

    if (resetFilterBtn && filterHidden) {
      resetFilterBtn.addEventListener('click', () => {
        activeFilter = 'all';
        filterHidden.value = 'all';
        const wrap = filterHidden.closest('.custom-select-wrapper');
        if (wrap) {
          const lbl = wrap.querySelector('.select-label-text');
          if (lbl) lbl.textContent = 'Semua Tiket';
          wrap.querySelectorAll('.select-option').forEach(opt => {
            const isAll = opt.getAttribute('data-value') === 'all';
            opt.classList.toggle('is-selected', isAll);
            opt.setAttribute('aria-selected', String(isAll));
          });
        }
        applyFilter();
      });
    }

    if (composerForm && composerInput) {
      composerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = composerInput.value.trim();
        if (!text) return;
        const thread = MESSAGE_THREADS[activeId];
        if (!thread) return;
        thread.messages.push({
          dir: 'outgoing',
          sender: 'Manajer Cabang',
          time: 'Baru saja • WIB',
          text
        });
        const activeRow = rows.find(r => r.getAttribute('data-msg-contact') === activeId);
        if (activeRow) {
          const snip = activeRow.querySelector('.msg-contact-snippet');
          const timeEl = activeRow.querySelector('.msg-contact-time');
          if (snip) snip.textContent = `Anda: ${text}`;
          if (timeEl) timeEl.textContent = 'Baru saja';
        }
        composerInput.value = '';
        renderThread();
        if (window.showToast) {
          window.showToast(`Catatan tiket tersimpan & dikirim ke ${thread.name}.`, 'brand', false);
        }
      });
    }

    if (waFallbackBtn) {
      waFallbackBtn.addEventListener('click', () => {
        const thread = MESSAGE_THREADS[activeId];
        if (thread && window.showToast) {
          window.showToast(`Membuka tautan fallback wa.me/${thread.phone} untuk ${thread.name} (Outbox F-15).`, 'neutral', false);
        }
      });
    }

    syncTotalUnread();
    renderThread();
    applyFilter();
  });
}

function initPublicLandingPage() {
  const pageRoot = document.querySelector('[data-landing-page]');
  if (!pageRoot) return;

  const LANDING_ROOMS = {
    'room-102': {
      title: 'Kamar 102 — Standard Single',
      branch: 'Cabang Cilandak Executive • Lantai 1',
      statusText: 'Siap Huni',
      statusClass: 'badge-brand',
      price: 'Rp 1.850.000 / bln',
      deposit: 'Rp 1.850.000 (1× Sewa Bulanan)',
      utility: 'Sub-Meter Listrik & Air (Dilengkapi foto angka meteran di invoice)',
      specs: '12 m² • Wi-Fi + AC • Kamar Mandi Dalam • Lemari & Meja Kerja',
      schemes: 'Bulanan (Pro-Rata masuk tengah bulan) atau Tahunan',
      imgSrc: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=500&fit=crop',
      imgAlt: 'Interior Kamar 102 Standard Single Rumakost Cilandak',
      selectVal: 'cilandak-102',
      ctaText: 'Ajukan Survei Kamar Ini'
    },
    'room-204': {
      title: 'Kamar 204 — Deluxe Balkon',
      branch: 'Cabang Kemang Residence • Lantai 2',
      statusText: 'Siap Huni',
      statusClass: 'badge-brand',
      price: 'Rp 2.450.000 / bln',
      deposit: 'Rp 2.450.000 (1× Sewa Bulanan)',
      utility: 'Token PLN Mandiri (ID meter & saldo kWh tercatat saat check-in)',
      specs: '16 m² • Balkon Pribadi • Meja Kerja • Wi-Fi + AC • KM Dalam',
      schemes: 'Bulanan (Pro-Rata tersedia), Mingguan, atau Tahunan',
      imgSrc: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&h=500&fit=crop',
      imgAlt: 'Interior Kamar 204 Deluxe Balkon Rumakost Kemang',
      selectVal: 'kemang-204',
      ctaText: 'Ajukan Survei Kamar Ini'
    },
    'room-301': {
      title: 'Suite 301 — Executive Balcony',
      branch: 'Cabang Cilandak Executive • Lantai 3',
      statusText: 'Siap Huni',
      statusClass: 'badge-brand',
      price: 'Rp 3.500.000 / bln',
      deposit: 'Rp 3.500.000 (1× Sewa Bulanan)',
      utility: 'Sub-Meter Listrik & Air • Kuota Parkir Mobil Cabang Tersedia',
      specs: '24 m² • Balkon Luas • Water Heater • Sofa Lounge • KM Dalam',
      schemes: 'Bulanan (Pro-Rata tersedia) atau Tahunan',
      imgSrc: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=500&fit=crop',
      imgAlt: 'Fasad Suite 301 Executive Balcony Rumakost Cilandak',
      selectVal: 'cilandak-301',
      ctaText: 'Ajukan Survei Kamar Ini'
    },
    'room-105': {
      title: 'Kamar 105 — Compact Smart',
      branch: 'Cabang Menteng Pavilion • Lantai 1',
      statusText: 'Siap Huni',
      statusClass: 'badge-brand',
      price: 'Rp 1.450.000 / bln',
      deposit: 'Rp 1.450.000 (Bebas deposit khusus sewa harian)',
      utility: 'Token PLN Mandiri • Akses Coworking Lounge Lantai 1',
      specs: '10 m² • Wi-Fi + AC • Dekat Stasiun MRT & KRL • KM Dalam',
      schemes: 'Harian / Menginap, Mingguan, atau Bulanan (Pro-Rata)',
      imgSrc: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&h=500&fit=crop',
      imgAlt: 'Interior Kamar 105 Compact Smart Rumakost Menteng',
      selectVal: 'menteng-105',
      ctaText: 'Ajukan Survei Kamar Ini'
    },
    'room-104': {
      title: 'Kamar 104 — Deluxe Queen',
      branch: 'Cabang Kemang Residence • Lantai 1',
      statusText: 'Dipesan (Hold 48 Jam)',
      statusClass: 'badge-neutral',
      price: 'Rp 2.250.000 / bln',
      deposit: 'Rp 2.250.000 (1× Sewa Bulanan)',
      utility: 'Sub-Meter Listrik & Air Berfoto • Hold DP berlaku 48 jam',
      specs: '15 m² • Ranjang Queen • AC + Kulkas Mini • KM Dalam',
      schemes: 'Bulanan atau Tahunan (Masuk daftar tunggu jika DP kedaluwarsa)',
      imgSrc: null,
      imgAlt: '',
      selectVal: 'kemang-104',
      ctaText: 'Ajukan Antrean Survei'
    },
    'room-208': {
      title: 'Suite 208 — Co-Tenant Twin',
      branch: 'Cabang Menteng Pavilion • Lantai 2',
      statusText: 'Siap Huni',
      statusClass: 'badge-brand',
      price: 'Rp 2.950.000 / bln',
      deposit: 'Rp 2.950.000 (1× Sewa Bulanan)',
      utility: 'Sub-Meter Listrik & Air Berfoto • Mendukung Sekamar Berdua',
      specs: '22 m² • 2 Tempat Tidur Single • Lemari Ganda • Wi-Fi + AC',
      schemes: 'Bulanan (Opsi Co-Tenant Resmi) atau Tahunan',
      imgSrc: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=500&fit=crop',
      imgAlt: 'Interior Suite 208 Co-Tenant Twin Rumakost Menteng',
      selectVal: 'menteng-208',
      ctaText: 'Ajukan Survei Kamar Ini'
    },
    'room-202': {
      title: 'Kamar 202 — Deluxe Mezzanine',
      branch: 'Cabang Cilandak Executive • Lantai 2',
      statusText: 'Siap Huni',
      statusClass: 'badge-brand',
      price: 'Rp 2.350.000 / bln',
      deposit: 'Rp 2.350.000 (1× Sewa Bulanan)',
      utility: 'Meteran Sub-Meter Berfoto + Air & Wi-Fi Termasuk',
      specs: '17 m² • Area Mezzanine • Water Heater • AC • Kamar Mandi Dalam',
      schemes: 'Bulanan Fleksibel (Prorata) atau Tahunan',
      imgSrc: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&h=500&fit=crop',
      imgAlt: 'Interior Kamar 202 Deluxe Mezzanine Rumakost Cilandak',
      selectVal: 'cilandak-202',
      ctaText: 'Ajukan Survei Kamar Ini'
    },
    'room-305': {
      title: 'Suite 305 — Garden Loft',
      branch: 'Cabang Kemang Residence • Lantai 3',
      statusText: 'Siap Huni',
      statusClass: 'badge-brand',
      price: 'Rp 3.750.000 / bln',
      deposit: 'Rp 3.750.000 (1× Sewa Bulanan)',
      utility: 'Token PLN Mandiri + Gratis 1 Slot Parkir Mobil',
      specs: '25 m² • Teras Pribadi • Queen Bed • Sofa + Pantry Mini • Water Heater',
      schemes: 'Bulanan • Kuartalan • Tahunan',
      imgSrc: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=500&fit=crop',
      imgAlt: 'Interior Suite 305 Garden Loft Rumakost Kemang',
      selectVal: 'kemang-305',
      ctaText: 'Ajukan Survei Kamar Ini'
    },
    'room-201': {
      title: 'Kamar 201 — Deluxe Corner',
      branch: 'Cabang Menteng Pavilion • Lantai 2',
      statusText: 'Siap Huni',
      statusClass: 'badge-brand',
      price: 'Rp 2.600.000 / bln',
      deposit: 'Rp 2.600.000 (1× Sewa Bulanan)',
      utility: 'Sub-Meter Listrik Berfoto + Air & Wi-Fi 150 Mbps',
      specs: '16 m² • Posisi Sudut Jendela Ganda • Meja Kerja Ergonomis • Water Heater',
      schemes: 'Bulanan Fleksibel (Prorata) atau Kuartalan',
      imgSrc: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=500&fit=crop',
      imgAlt: 'Interior Kamar 201 Deluxe Corner Rumakost Menteng',
      selectVal: 'menteng-201',
      ctaText: 'Ajukan Survei Kamar Ini'
    },
    'room-108': {
      title: 'Kamar 108 — Standard Garden',
      branch: 'Cabang Cilandak Executive • Lantai 1',
      statusText: 'Sedang Dipesan (Tersedia 10 Des)',
      statusClass: 'badge-neutral',
      price: 'Rp 1.900.000 / bln',
      deposit: 'Rp 1.900.000 (1× Sewa Bulanan)',
      utility: 'Meteran Sub-Meter Berfoto • Tanpa Biaya Tersembunyi',
      specs: '13 m² • Akses Pintu Taman Dalam • AC • Wi-Fi • Kamar Mandi Dalam',
      schemes: 'Bulanan (Daftar Antrean Jika DP Sebelumnya Berakhir)',
      imgSrc: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&h=500&fit=crop',
      imgAlt: 'Interior Kamar 108 Standard Garden Rumakost Cilandak',
      selectVal: 'cilandak-108',
      ctaText: 'Ajukan Antrean Survei'
    },
    'room-109': {
      title: 'Kamar 109 — Studio Smart',
      branch: 'Cabang Kemang Residence • Lantai 1',
      statusText: 'Siap Huni',
      statusClass: 'badge-brand',
      price: 'Rp 2.050.000 / bln',
      deposit: 'Rp 2.050.000 (1× Sewa Bulanan)',
      utility: 'Token PLN Mandiri + Gratis Cuci 12 Kg/Bln',
      specs: '13 m² • Smart Door Lock • AC • Lemari Tanam • Kamar Mandi Dalam',
      schemes: 'Bulanan • Harian/Mingguan Tersedia',
      imgSrc: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=500&fit=crop',
      imgAlt: 'Interior Kamar 109 Studio Smart Rumakost Kemang',
      selectVal: 'kemang-109',
      ctaText: 'Ajukan Survei Kamar Ini'
    },
    'room-303': {
      title: 'Suite 303 — Penthouse View',
      branch: 'Cabang Menteng Pavilion • Lantai 3',
      statusText: 'Perawatan Berkala (Siap 5 Des)',
      statusClass: 'badge-neutral',
      price: 'Rp 3.850.000 / bln',
      deposit: 'Rp 3.850.000 (1× Sewa Bulanan)',
      utility: 'Sub-Meter Listrik Berfoto + Parkir Mobil Prioritas',
      specs: '26 m² • Sedang Servis AC & Cat Ulang • Balkon Panorama • Water Heater',
      schemes: 'Bulanan atau Tahunan (Siap Huni Setelah 5 Des)',
      imgSrc: '',
      imgAlt: 'Pratinjau Suite 303 Penthouse View Rumakost Menteng',
      selectVal: 'menteng-303',
      ctaText: 'Ajukan Antrean Survei'
    }
  };

  const publicBranches = [
    {
      key: 'cilandak',
      shortName: 'Cilandak',
      activeTenants: 28,
      imgSrc: '../../../assets/images/hero-kost-building.png',
      imgAlt: 'Render bangunan properti Rumakost Cilandak Executive',
      location: 'Cilandak, Jakarta Selatan',
      titleLine1: 'Rumakost Cilandak',
      titleLine2: 'Executive',
      occupiedStrong: '8 mnt MRT Fatmawati',
      revenueVal: 'Rp 1,85 Jt'
    },
    {
      key: 'kemang',
      shortName: 'Kemang',
      activeTenants: 24,
      imgSrc: '../../../assets/images/hero-kemang-building.png',
      imgAlt: 'Render bangunan properti Rumakost Kemang Residence',
      location: 'Kemang Timur, Jakarta Selatan',
      titleLine1: 'Rumakost Kemang',
      titleLine2: 'Residence',
      occupiedStrong: 'Balkon & Area Kuliner',
      revenueVal: 'Rp 2,25 Jt'
    },
    {
      key: 'menteng',
      shortName: 'Menteng',
      activeTenants: 22,
      imgSrc: '../../../assets/images/hero-menteng-building.png',
      imgAlt: 'Render bangunan properti Rumakost Menteng Pavilion',
      location: 'Menteng, Jakarta Pusat',
      titleLine1: 'Rumakost Menteng',
      titleLine2: 'Pavilion',
      occupiedStrong: '5 mnt Stasiun Gondangdia',
      revenueVal: 'Rp 1,45 Jt'
    }
  ];

  // 1. Sync Public Top-Nav Pills & Mobile Drawer Links (Click + Scroll)
  const landingTopNav = pageRoot.querySelector('.top-nav');
  if (landingTopNav) {
    const syncLandingNavScroll = () => {
      landingTopNav.classList.toggle('is-scrolled', window.scrollY > 48);
    };
    syncLandingNavScroll();
    window.addEventListener('scroll', syncLandingNavScroll, { passive: true });
  }
  const navGroup = pageRoot.querySelector('[data-pill-nav]');
  const mobileDrawer = document.getElementById('landing-mobile-drawer');
  const mobileToggle = pageRoot.querySelector('[data-nav-mobile-toggle]');
  let navScrollLockTimer = null;
  let suppressNavScrollSync = false;

  const setActiveNavHref = (href) => {
    if (navGroup) {
      const pills = Array.from(navGroup.querySelectorAll('.nav-pill'));
      pills.forEach(p => {
        const match = p.getAttribute('href') === href;
        p.classList.toggle('active', match);
        p.setAttribute('aria-current', match ? 'page' : 'false');
        p.setAttribute('tabindex', match ? '0' : '-1');
      });
    }
    if (mobileDrawer) {
      mobileDrawer.querySelectorAll('.nav-mobile-drawer-item').forEach(item => {
        const match = item.getAttribute('href') === href;
        item.classList.toggle('active', match);
        item.setAttribute('aria-current', match ? 'page' : 'false');
      });
    }
  };

  pageRoot.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', () => {
      const href = link.getAttribute('href') || '';
      if (href.length > 1) {
        setActiveNavHref(href);
        suppressNavScrollSync = true;
        clearTimeout(navScrollLockTimer);
        navScrollLockTimer = setTimeout(() => { suppressNavScrollSync = false; }, 700);
      }
      if (mobileDrawer && !mobileDrawer.hidden && mobileToggle) {
        mobileDrawer.hidden = true;
        mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
  });

  if (mobileDrawer) {
    mobileDrawer.addEventListener('click', (e) => {
      const target = e.target.closest('[data-modal-open]');
      if (!target) return;
      mobileDrawer.hidden = true;
      if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
    });
  }

  if ('IntersectionObserver' in window) {
    const navSections = ['beranda', 'katalog-kamar', 'keunggulan', 'simulasi-sewa', 'faq']
      .map(id => document.getElementById(id))
      .filter(Boolean);
    if (navSections.length) {
      const observer = new IntersectionObserver((entries) => {
        if (suppressNavScrollSync) return;
        const visible = entries
          .filter(entry => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target?.id) {
          setActiveNavHref(`#${visible[0].target.id}`);
        }
      }, {
        rootMargin: '-18% 0px -65% 0px',
        threshold: 0
      });
      navSections.forEach(sec => observer.observe(sec));
    }
  }

  // 2. Hero Search + Catalog Filtering + Pagination (CMP-17 + CMP-24 + CMP-12 + CMP-16)
  const searchInput = document.getElementById('landing-search-input');
  const clearBtn = pageRoot.querySelector('[data-search-clear="landing-search-input"]');
  const branchSelectWrap = document.getElementById('landing-branch-select');
  const branchValueInput = branchSelectWrap ? branchSelectWrap.querySelector('.select-value') : null;
  const typeValueInput = pageRoot.querySelector('#landing-type-select .select-value');
  const searchSubmitBtn = document.getElementById('landing-search-submit');
  const branchBtns = Array.from(pageRoot.querySelectorAll('[data-landing-branch]'));
  const branchJumpCards = Array.from(pageRoot.querySelectorAll('[data-landing-branch-jump]'));
  const availableOnlyCheck = document.getElementById('landing-available-only');
  const catalogGrid = pageRoot.querySelector('[data-landing-catalog]');
  const roomCards = catalogGrid ? Array.from(catalogGrid.querySelectorAll('.property-card[data-room-id]')) : [];
  const countEl = pageRoot.querySelector('[data-landing-catalog-count]');
  const emptyBox = pageRoot.querySelector('[data-landing-empty]');
  const resetFilterBtn = document.getElementById('landing-reset-filters');
  const catalogFooter = pageRoot.querySelector('[data-landing-catalog-footer]');
  const pageSummaryEl = pageRoot.querySelector('[data-landing-page-summary]');
  const pagePrevBtn = pageRoot.querySelector('[data-landing-page-prev]');
  const pageNextBtn = pageRoot.querySelector('[data-landing-page-next]');
  const pageNumbersEl = pageRoot.querySelector('[data-landing-page-numbers]');
  const jumpForm = pageRoot.querySelector('[data-landing-jump-form]');
  const jumpInput = pageRoot.querySelector('[data-landing-jump-input]');
  const jumpSubmitBtn = jumpForm ? jumpForm.querySelector('button[type="submit"]') : null;
  const heroBranchesBadge = pageRoot.querySelector('[data-landing-hero-branches-badge]');
  const socialProofEl = pageRoot.querySelector('[data-landing-social-proof]');
  const catalogBadgeEl = pageRoot.querySelector('[data-landing-catalog-badge]');

  const ROOMS_PER_PAGE = 6;
  let activeBranch = 'all';
  let currentPage = 1;
  let totalFilteredPages = 1;

  const syncLandingSummaryMetrics = () => {
    const branchCount = publicBranches.length;
    const totalUnits = roomCards.length;
    const readyUnits = roomCards.filter(card => card.getAttribute('data-status') === 'available').length;
    const totalTenants = publicBranches.reduce((sum, b) => sum + (Number(b.activeTenants) || 0), 0);
    const tenantDisplay = totalTenants >= 10 ? `${Math.floor(totalTenants / 10) * 10}+` : String(totalTenants);
    const names = publicBranches.map(b => b.shortName).filter(Boolean);
    const branchListText = names.length > 1
      ? `${names.slice(0, -1).join(', ')} & ${names[names.length - 1]}`
      : (names[0] || 'Jakarta');

    if (heroBranchesBadge) {
      heroBranchesBadge.textContent = '';
      const dot = document.createElement('span');
      dot.className = 'badge-dot';
      heroBranchesBadge.appendChild(dot);
      heroBranchesBadge.appendChild(document.createTextNode(`${branchCount} Lokasi Strategis Jakarta`));
    }
    if (socialProofEl) {
      socialProofEl.textContent = '';
      socialProofEl.appendChild(document.createTextNode('Dipercaya '));
      const strong = document.createElement('strong');
      strong.textContent = `${tenantDisplay} penghuni aktif`;
      socialProofEl.appendChild(strong);
      socialProofEl.appendChild(document.createTextNode(` di ${branchListText}`));
    }
    if (catalogBadgeEl) {
      catalogBadgeEl.textContent = `Katalog Lengkap ${branchCount} Cabang • ${totalUnits} Unit (${readyUnits} Siap Huni)`;
    }
  };
  syncLandingSummaryMetrics();

  const syncBranchSelectUi = (branchVal) => {
    if (!branchSelectWrap || !branchValueInput) return;
    branchValueInput.value = branchVal;
    const lbl = branchSelectWrap.querySelector('.select-label-text');
    branchSelectWrap.querySelectorAll('.select-option').forEach(opt => {
      const match = opt.getAttribute('data-value') === branchVal;
      opt.classList.toggle('is-selected', match);
      opt.setAttribute('aria-selected', String(match));
      if (match && lbl) lbl.textContent = opt.querySelector('.option-title')?.textContent.trim() || lbl.textContent;
    });
  };

  const getPaginationTokens = (page, total) => {
    if (total <= 7) {
      return Array.from({ length: total }, (_, idx) => idx + 1);
    }
    const tokens = [1];
    const winStart = Math.max(2, page - 1);
    const winEnd = Math.min(total - 1, page + 1);
    if (winStart > 2) tokens.push('ellipsis');
    for (let p = winStart; p <= winEnd; p += 1) tokens.push(p);
    if (winEnd < total - 1) tokens.push('ellipsis');
    tokens.push(total);
    return tokens;
  };

  const clearJumpError = () => {
    if (!jumpInput) return;
    jumpInput.classList.remove('has-error');
    jumpInput.removeAttribute('aria-invalid');
  };

  const renderPagination = (totalMatched, startIdx, endIdx) => {
    if (catalogFooter) {
      catalogFooter.hidden = totalMatched === 0;
    }
    if (totalMatched === 0) return;

    if (pageSummaryEl) {
      pageSummaryEl.textContent = `Menampilkan ${startIdx + 1}–${endIdx} dari ${totalMatched} kamar • Halaman ${currentPage} dari ${totalFilteredPages}`;
    }
    if (pagePrevBtn) {
      pagePrevBtn.disabled = currentPage <= 1;
    }
    if (pageNextBtn) {
      pageNextBtn.disabled = currentPage >= totalFilteredPages;
    }
    if (jumpInput) {
      jumpInput.placeholder = String(currentPage);
      jumpInput.disabled = totalFilteredPages <= 1;
      jumpInput.setAttribute('aria-label', `Lompat ke halaman (1 sampai ${totalFilteredPages})`);
      clearJumpError();
    }
    if (jumpSubmitBtn) {
      jumpSubmitBtn.disabled = totalFilteredPages <= 1;
    }
    if (pageNumbersEl) {
      pageNumbersEl.textContent = '';
      getPaginationTokens(currentPage, totalFilteredPages).forEach(token => {
        if (token === 'ellipsis') {
          const dots = document.createElement('span');
          dots.className = 'page-ellipsis';
          dots.setAttribute('aria-hidden', 'true');
          dots.textContent = '...';
          pageNumbersEl.appendChild(dots);
          return;
        }
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = token === currentPage ? 'page-btn is-active tabular' : 'page-btn tabular';
        btn.setAttribute('data-landing-page', String(token));
        btn.setAttribute('aria-label', `Halaman ${token}`);
        if (token === currentPage) btn.setAttribute('aria-current', 'page');
        btn.textContent = String(token);
        pageNumbersEl.appendChild(btn);
      });
    }
  };

  const applyCatalogFilters = () => {
    const rawQuery = searchInput ? searchInput.value.trim().toLowerCase() : '';
    const activeType = typeValueInput ? (typeValueInput.value || 'all') : 'all';
    const onlyAvail = Boolean(availableOnlyCheck && availableOnlyCheck.checked);

    const matchedCards = roomCards.filter(card => {
      const cardBranch = card.getAttribute('data-branch') || '';
      const cardType = card.getAttribute('data-type') || '';
      const cardStatus = card.getAttribute('data-status') || '';
      const searchText = (card.getAttribute('data-search-text') || '').toLowerCase();

      const matchBranch = activeBranch === 'all' || cardBranch === activeBranch;
      const matchType = activeType === 'all' || cardType === activeType;
      const matchAvail = !onlyAvail || cardStatus === 'available';
      const matchQuery = !rawQuery || searchText.includes(rawQuery);
      return matchBranch && matchType && matchAvail && matchQuery;
    });

    const totalMatched = matchedCards.length;
    totalFilteredPages = Math.max(1, Math.ceil(totalMatched / ROOMS_PER_PAGE));
    if (currentPage > totalFilteredPages) currentPage = totalFilteredPages;
    if (currentPage < 1) currentPage = 1;

    const startIdx = totalMatched === 0 ? 0 : (currentPage - 1) * ROOMS_PER_PAGE;
    const endIdx = Math.min(startIdx + ROOMS_PER_PAGE, totalMatched);
    const visibleSet = new Set(matchedCards.slice(startIdx, endIdx));

    roomCards.forEach(card => {
      card.hidden = !visibleSet.has(card);
    });

    if (clearBtn && searchInput) {
      clearBtn.hidden = searchInput.value.length === 0;
    }
    if (countEl) {
      countEl.textContent = totalMatched === 0
        ? `Menampilkan 0 dari ${roomCards.length} kamar`
        : `Menampilkan ${startIdx + 1}–${endIdx} dari ${totalMatched} kamar (Halaman ${currentPage} dari ${totalFilteredPages})`;
    }
    if (emptyBox) {
      emptyBox.hidden = totalMatched > 0;
    }

    renderPagination(totalMatched, startIdx, endIdx);

    branchBtns.forEach(btn => {
      const match = btn.getAttribute('data-landing-branch') === activeBranch;
      btn.classList.toggle('active', match);
      btn.setAttribute('aria-pressed', String(match));
    });
    branchJumpCards.forEach(card => {
      const match = card.getAttribute('data-landing-branch-jump') === activeBranch;
      card.classList.toggle('is-selected', match);
      card.setAttribute('aria-pressed', String(match));
    });
    syncBranchSelectUi(activeBranch);
  };

  const resetPageAndApply = () => {
    currentPage = 1;
    applyCatalogFilters();
  };

  const goToCatalogPage = (targetPage) => {
    if (Number.isNaN(targetPage)) return;
    currentPage = Math.max(1, Math.min(targetPage, totalFilteredPages));
    applyCatalogFilters();
    document.getElementById('katalog-kamar')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (pagePrevBtn) {
    pagePrevBtn.addEventListener('click', () => {
      if (currentPage > 1) goToCatalogPage(currentPage - 1);
    });
  }
  if (pageNextBtn) {
    pageNextBtn.addEventListener('click', () => {
      if (currentPage < totalFilteredPages) goToCatalogPage(currentPage + 1);
    });
  }
  if (pageNumbersEl) {
    pageNumbersEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-landing-page]');
      if (!btn) return;
      goToCatalogPage(Number(btn.getAttribute('data-landing-page')));
    });
  }
  if (jumpInput) {
    jumpInput.addEventListener('input', () => {
      const cleaned = jumpInput.value.replace(/[^0-9]/g, '');
      if (jumpInput.value !== cleaned) jumpInput.value = cleaned;
      clearJumpError();
    });
  }
  if (jumpForm && jumpInput) {
    jumpForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (totalFilteredPages <= 1) return;
      const raw = jumpInput.value.trim();
      const target = raw ? parseInt(raw, 10) : NaN;
      if (!raw || Number.isNaN(target) || target < 1 || target > totalFilteredPages) {
        jumpInput.classList.add('has-error');
        jumpInput.setAttribute('aria-invalid', 'true');
        jumpInput.focus();
        if (window.showToast) {
          window.showToast(`Masukkan nomor halaman antara 1 sampai ${totalFilteredPages}.`, 'error', false);
        }
        return;
      }
      clearJumpError();
      jumpInput.value = '';
      goToCatalogPage(target);
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', resetPageAndApply);
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && searchInput.value.length > 0) {
        e.preventDefault();
        searchInput.value = '';
        resetPageAndApply();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        resetPageAndApply();
        document.getElementById('katalog-kamar')?.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }
  if (clearBtn && searchInput) {
    clearBtn.addEventListener('click', () => {
      searchInput.value = '';
      resetPageAndApply();
      searchInput.focus();
    });
  }
  if (branchValueInput) {
    branchValueInput.addEventListener('change', () => {
      activeBranch = branchValueInput.value || 'all';
      resetPageAndApply();
    });
  }
  if (typeValueInput) {
    typeValueInput.addEventListener('change', resetPageAndApply);
  }
  if (availableOnlyCheck) {
    availableOnlyCheck.addEventListener('change', resetPageAndApply);
  }
  branchBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      activeBranch = btn.getAttribute('data-landing-branch') || 'all';
      resetPageAndApply();
    });
  });

  pageRoot.querySelectorAll('[data-landing-branch-jump]').forEach(btn => {
    btn.addEventListener('click', () => {
      activeBranch = btn.getAttribute('data-landing-branch-jump') || 'all';
      resetPageAndApply();
      document.getElementById('katalog-kamar')?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  if (searchSubmitBtn) {
    searchSubmitBtn.addEventListener('click', () => {
      resetPageAndApply();
      document.getElementById('katalog-kamar')?.scrollIntoView({ behavior: 'smooth' });
    });
  }

  if (resetFilterBtn) {
    resetFilterBtn.addEventListener('click', () => {
      activeBranch = 'all';
      if (searchInput) searchInput.value = '';
      if (availableOnlyCheck) availableOnlyCheck.checked = false;
      const typeWrap = document.getElementById('landing-type-select');
      if (typeWrap && typeValueInput) {
        typeValueInput.value = 'all';
        const lbl = typeWrap.querySelector('.select-label-text');
        if (lbl) lbl.textContent = 'Semua Tipe';
        typeWrap.querySelectorAll('.select-option').forEach(opt => {
          const isAll = opt.getAttribute('data-value') === 'all';
          opt.classList.toggle('is-selected', isAll);
          opt.setAttribute('aria-selected', String(isAll));
        });
      }
      resetPageAndApply();
    });
  }

  applyCatalogFilters();

  // 3. Room Preview Modal -> Chain to Survey Booking Modal
  const previewModal = document.getElementById('modal-room-preview');
  const previewCover = document.getElementById('landing-preview-cover');
  const previewBadge = document.getElementById('landing-preview-badge');
  const previewTitle = document.getElementById('landing-preview-title');
  const previewBranch = document.getElementById('landing-preview-branch');
  const previewPrice = document.getElementById('landing-preview-price');
  const previewDeposit = document.getElementById('landing-preview-deposit');
  const previewUtility = document.getElementById('landing-preview-utility');
  const previewSpecs = document.getElementById('landing-preview-specs');
  const previewSchemes = document.getElementById('landing-preview-schemes');
  const previewSurveyBtn = document.getElementById('landing-preview-survey-btn');
  let selectedSurveyRoomVal = '';

  const preselectSurveyRoom = (val) => {
    const selectWrap = document.getElementById('survey-room-select');
    if (!selectWrap || !val) return;
    const hiddenInput = selectWrap.querySelector('.select-value');
    const displayInput = selectWrap.querySelector('.select-display');
    const trigger = selectWrap.querySelector('.select-trigger');
    const wrapper = selectWrap.closest('.input-wrapper');
    const options = Array.from(selectWrap.querySelectorAll('.select-option'));
    const targetOpt = options.find(opt => opt.getAttribute('data-value') === val);
    if (!targetOpt) return;

    const titleText = targetOpt.querySelector('.option-title')?.textContent.trim() || targetOpt.textContent.trim();
    if (hiddenInput) hiddenInput.value = val;
    if (displayInput) displayInput.value = titleText;
    selectWrap.classList.add('has-value');
    if (trigger) trigger.classList.add('has-value');
    options.forEach(opt => {
      const isMatch = opt === targetOpt;
      opt.classList.toggle('is-selected', isMatch);
      opt.setAttribute('aria-selected', String(isMatch));
    });
    if (wrapper) clearFieldError(wrapper, trigger);
  };

  roomCards.forEach(card => {
    card.addEventListener('click', () => {
      const roomId = card.getAttribute('data-room-id');
      const data = LANDING_ROOMS[roomId];
      if (!data || !previewModal) return;

      selectedSurveyRoomVal = data.selectVal;
      if (previewCover) {
        previewCover.textContent = '';
        if (data.imgSrc) {
          const img = document.createElement('img');
          img.src = data.imgSrc;
          img.alt = data.imgAlt;
          img.width = 640;
          img.height = 400;
          previewCover.appendChild(img);
        } else {
          const fallback = document.createElement('div');
          fallback.className = 'property-media-fallback';
          const iconBox = document.createElement('div');
          iconBox.className = 'icon-box icon-box-md icon-box-brand';
          iconBox.innerHTML = '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><path d="M2 4v16M2 8h18a2 2 0 0 1 2 2v10M2 17h20M6 8v9"/></svg>';
          fallback.appendChild(iconBox);
          previewCover.appendChild(fallback);
        }
      }
      if (previewBadge) {
        previewBadge.className = `badge ${data.statusClass} badge-sm`;
        previewBadge.textContent = data.statusText;
      }
      if (previewTitle) previewTitle.textContent = data.title;
      if (previewBranch) previewBranch.textContent = data.branch;
      if (previewPrice) previewPrice.textContent = data.price;
      if (previewDeposit) previewDeposit.textContent = data.deposit;
      if (previewUtility) previewUtility.textContent = data.utility;
      if (previewSpecs) previewSpecs.textContent = data.specs;
      if (previewSchemes) previewSchemes.textContent = data.schemes;
      if (previewSurveyBtn) previewSurveyBtn.textContent = data.ctaText;

      if (typeof window.openModalById === 'function') {
        window.openModalById('modal-room-preview', card);
      }
    });
  });

  if (previewSurveyBtn) {
    previewSurveyBtn.addEventListener('click', () => {
      if (previewModal && typeof window.closeActiveModal === 'function') {
        window.closeActiveModal(previewModal);
      }
      if (typeof window.openModalById === 'function') {
        const safeOpener = document.querySelector('[data-modal-open="modal-survey-booking"]') || previewSurveyBtn;
        window.openModalById('modal-survey-booking', safeOpener);
        setTimeout(() => preselectSurveyRoom(selectedSurveyRoomVal), 20);
      }
    });
  }

  // 4. Accessible FAQ Accordion
  pageRoot.querySelectorAll('[data-faq-trigger]').forEach(btn => {
    btn.addEventListener('click', () => {
      const panelId = btn.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      if (panel) panel.hidden = expanded;
    });
  });

  // 5. Pro-Rata Check-In Cost Calculator
  const calcWrap = pageRoot.querySelector('[data-landing-calc]');
  if (calcWrap) {
    const calcInput = calcWrap.querySelector('[data-currency-input]');
    const presetBtns = Array.from(calcWrap.querySelectorAll('[data-calc-preset]'));
    const prorataRadios = Array.from(calcWrap.querySelectorAll('input[name="calc_prorata"]'));
    const rentOut = calcWrap.querySelector('[data-calc-out-rent]');
    const depOut = calcWrap.querySelector('[data-calc-out-deposit]');
    const totalOut = calcWrap.querySelector('[data-calc-out-total]');
    const rentLabelOut = calcWrap.querySelector('[data-calc-rent-label]');
    const errEl = calcWrap.querySelector('[data-currency-error]');
    const errText = calcWrap.querySelector('[data-currency-error-text]');
    const wrapper = calcInput?.closest('.input-wrapper');
    const pillBox = calcInput?.closest('.pill-input-box');
    const maxDigits = parseInt(calcInput?.getAttribute('data-max-digits') || '13', 10);
    const minNominal = parseInt(calcInput?.getAttribute('data-min-nominal') || '500000', 10);

    const fmtRp = (val) => `Rp ${formatCurrencyDigits(String(Math.round(Math.max(0, val))), maxDigits) || '0'}`;

    const syncLandingCalc = (overrideMsg) => {
      if (!calcInput) return;
      const rawDigits = calcInput.value.replace(/[^0-9]/g, '');
      const baseMonthly = rawDigits ? Number(rawDigits) : 0;
      const checkedRadio = prorataRadios.find(r => r.checked);
      const ratio = checkedRadio ? Number(checkedRadio.value || 1) : 1;
      const firstRent = Math.round(baseMonthly * ratio);
      const deposit = baseMonthly;
      const totalInitial = firstRent + deposit;

      if (rentLabelOut) {
        rentLabelOut.textContent = ratio < 1 ? 'Sewa Pro-Rata Tgl 15 (50%)' : 'Sewa Bulan Pertama (Penuh)';
      }
      if (rentOut) rentOut.textContent = fmtRp(firstRent);
      if (depOut) depOut.textContent = fmtRp(deposit);
      if (totalOut) totalOut.textContent = fmtRp(totalInitial);

      presetBtns.forEach(btn => {
        const match = btn.getAttribute('data-calc-preset') === rawDigits;
        btn.classList.toggle('active', match);
        btn.setAttribute('aria-pressed', String(match));
      });

      if (overrideMsg) {
        if (wrapper) wrapper.classList.add('has-error');
        if (pillBox) pillBox.classList.add('has-error');
        calcInput.setAttribute('aria-invalid', 'true');
        if (errEl && errText) {
          errText.textContent = overrideMsg;
          errEl.style.display = 'flex';
        }
        return;
      }

      if (!rawDigits || baseMonthly < minNominal) {
        if (wrapper) wrapper.classList.add('has-error');
        if (pillBox) pillBox.classList.add('has-error');
        calcInput.setAttribute('aria-invalid', 'true');
        if (errEl && errText) {
          errText.textContent = `Tarif bulanan minimal ${fmtRp(minNominal)}.`;
          errEl.style.display = 'flex';
        }
      } else {
        if (wrapper) wrapper.classList.remove('has-error');
        if (pillBox) pillBox.classList.remove('has-error');
        calcInput.removeAttribute('aria-invalid');
        if (errEl) errEl.style.display = 'none';
      }
    };

    if (calcInput) {
      calcInput.addEventListener('input', () => syncLandingCalc());
      calcInput.addEventListener('currency:rejected', (e) => syncLandingCalc(e.detail?.message || 'Nominal tidak valid.'));
    }
    presetBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const val = btn.getAttribute('data-calc-preset') || '';
        if (calcInput) {
          calcInput.value = formatCurrencyDigits(val, maxDigits);
          calcInput.setAttribute('data-raw-value', calcInput.value.replace(/[^0-9]/g, ''));
          syncLandingCalc();
        }
      });
    });
    prorataRadios.forEach(r => r.addEventListener('change', () => syncLandingCalc()));
    syncLandingCalc();
  }

  // 6. Public Hero Branch Image & Property Carousel (3 Distinct Buildings)
  const heroCard = pageRoot.querySelector('[data-landing-hero-carousel]');
  if (heroCard) {
    const dots = Array.from(heroCard.querySelectorAll('[data-hero-slide]'));
    const prevBtn = heroCard.querySelector('[data-hero-prev]');
    const nextBtn = heroCard.querySelector('[data-hero-next]');
    const heroImg = heroCard.querySelector('[data-hero-img]');
    const ctaBtn = heroCard.querySelector('[data-landing-hero-cta]');
    let activeSlideIdx = 0;
    let switchTimer = null;

    const setHeroField = (field, value) => {
      const el = heroCard.querySelector(`[data-hero-field="${field}"]`);
      if (el) el.textContent = value;
    };

    const activateHeroSlide = (index, moveFocus = false) => {
      const safeIndex = ((index % publicBranches.length) + publicBranches.length) % publicBranches.length;
      const changed = safeIndex !== activeSlideIdx;
      activeSlideIdx = safeIndex;
      const item = publicBranches[safeIndex];
      if (!item) return;

      if (heroImg && changed) {
        clearTimeout(switchTimer);
        heroImg.classList.add('is-switching');
        switchTimer = setTimeout(() => {
          heroImg.src = item.imgSrc;
          heroImg.alt = item.imgAlt;
          heroImg.classList.remove('is-switching');
        }, 120);
      } else if (heroImg) {
        heroImg.src = item.imgSrc;
        heroImg.alt = item.imgAlt;
      }

      setHeroField('location', item.location);
      setHeroField('titleLine1', item.titleLine1);
      setHeroField('titleLine2', item.titleLine2);
      setHeroField('occupiedStrong', item.occupiedStrong);
      setHeroField('revenueVal', item.revenueVal);

      dots.forEach((dot, idx) => {
        const isActive = idx === safeIndex;
        dot.classList.toggle('active', isActive);
        dot.classList.toggle('is-active', isActive);
        dot.setAttribute('aria-selected', String(isActive));
        dot.setAttribute('tabindex', isActive ? '0' : '-1');
        if (isActive && moveFocus) dot.focus();
      });
    };

    if (prevBtn) {
      prevBtn.addEventListener('click', () => activateHeroSlide(activeSlideIdx - 1, false));
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => activateHeroSlide(activeSlideIdx + 1, false));
    }

    dots.forEach(dot => {
      dot.addEventListener('click', () => {
        const idx = Number(dot.getAttribute('data-hero-slide'));
        if (!Number.isNaN(idx)) activateHeroSlide(idx, false);
      });
      dot.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          activateHeroSlide(activeSlideIdx + 1, true);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          activateHeroSlide(activeSlideIdx - 1, true);
        } else if (e.key === 'Home') {
          e.preventDefault();
          activateHeroSlide(0, true);
        } else if (e.key === 'End') {
          e.preventDefault();
          activateHeroSlide(publicBranches.length - 1, true);
        }
      });
    });

    if (ctaBtn) {
      ctaBtn.addEventListener('click', () => {
        const current = publicBranches[activeSlideIdx];
        if (current) {
          activeBranch = current.key;
          resetPageAndApply();
          document.getElementById('katalog-kamar')?.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }

    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let carouselPaused = false;
    heroCard.addEventListener('mouseenter', () => { carouselPaused = true; });
    heroCard.addEventListener('mouseleave', () => { carouselPaused = false; });
    heroCard.addEventListener('focusin', () => { carouselPaused = true; });
    heroCard.addEventListener('focusout', () => { carouselPaused = false; });
    if (!reducedMotion) {
      setInterval(() => {
        if (!carouselPaused && document.visibilityState === 'visible') {
          activateHeroSlide(activeSlideIdx + 1, false);
        }
      }, 6000);
    }
  }

  applyCatalogFilters();
}

/* ==========================================================================
   SCR-002..005: Minimal Multi-Role Auth Portal Engine
   ========================================================================== */
function initAuthPortalPage() {
  const authRoot = document.querySelector('[data-auth-portal]');
  if (!authRoot) return;

  const showcaseCarousel = authRoot.querySelector('[data-auth-carousel]');
  if (showcaseCarousel) {
    const authSlides = [
      {
        key: 'cilandak',
        badge: 'Cilandak Executive • Jaksel',
        title: 'Masuk Lebih Aman, Kelola Lebih Jelas.',
        desc: 'Gerbang terverifikasi untuk cek meteran listrik, kwitansi resmi penghuni, hingga kendali keuangan cabang.',
        imgSrc: '../../../assets/images/hero-kost-building.png',
        imgWidth: 578,
        imgHeight: 432
      },
      {
        key: 'kemang',
        badge: 'Kemang Residence • Jaksel',
        title: 'Akses Terpisah Per Cabang & Peran.',
        desc: 'Penghuni, penjaga kos, manajer, hingga keuangan hanya melihat data kamar dan transaksi wewenangnya.',
        imgSrc: '../../../assets/images/hero-kemang-building.png',
        imgWidth: 720,
        imgHeight: 510
      },
      {
        key: 'menteng',
        badge: 'Menteng Pavilion • Jakpus',
        title: 'Rekening Resmi & Bukti Foto Terjaga.',
        desc: 'Nomor transfer cabang terkunci pemilik disertai foto meteran kWh dan kwitansi resmi digital.',
        imgSrc: '../../../assets/images/hero-menteng-building.png',
        imgWidth: 720,
        imgHeight: 490
      }
    ];

    const copyWrap = showcaseCarousel.querySelector('.auth-showcase-copy');
    const slideImg = showcaseCarousel.querySelector('[data-auth-slide-img]');
    const dots = Array.from(showcaseCarousel.querySelectorAll('[data-auth-slide]'));
    const prevBtn = showcaseCarousel.querySelector('[data-auth-carousel-prev]');
    const nextBtn = showcaseCarousel.querySelector('[data-auth-carousel-next]');
    const reducedMotionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
    let slideIdx = 0;
    let switchTimer = null;
    let autoPlayTimer = null;
    let hoverPaused = false;
    let focusPaused = false;

    const preloadDesktopSlides = () => {
      if (window.innerWidth <= 920) return;
      authSlides.slice(1).forEach(item => {
        const preload = new Image();
        preload.src = item.imgSrc;
      });
    };
    preloadDesktopSlides();

    const setSlideField = (name, value) => {
      const el = showcaseCarousel.querySelector(`[data-auth-slide-field="${name}"]`);
      if (el) el.textContent = value;
    };

    const applySlideContent = (item) => {
      if (slideImg) {
        slideImg.src = item.imgSrc;
        slideImg.width = item.imgWidth;
        slideImg.height = item.imgHeight;
        slideImg.dataset.authSlideKey = item.key;
      }
      setSlideField('badge', item.badge);
      setSlideField('title', item.title);
      setSlideField('desc', item.desc);
    };

    const activateAuthSlide = (index, moveFocus = false) => {
      const safeIndex = ((index % authSlides.length) + authSlides.length) % authSlides.length;
      const changed = safeIndex !== slideIdx;
      const reduceMotion = Boolean(reducedMotionQuery && reducedMotionQuery.matches);
      slideIdx = safeIndex;
      const item = authSlides[safeIndex];
      if (!item) return;

      clearTimeout(switchTimer);
      if (slideImg && changed && !reduceMotion) {
        slideImg.classList.add('is-switching');
        if (copyWrap) copyWrap.classList.add('is-switching');
        switchTimer = setTimeout(() => {
          applySlideContent(item);
          slideImg.classList.remove('is-switching');
          if (copyWrap) copyWrap.classList.remove('is-switching');
        }, 120);
      } else {
        applySlideContent(item);
        if (slideImg) slideImg.classList.remove('is-switching');
        if (copyWrap) copyWrap.classList.remove('is-switching');
      }

      dots.forEach((dot, idx) => {
        const isActive = idx === safeIndex;
        dot.classList.toggle('is-active', isActive);
        dot.setAttribute('aria-selected', String(isActive));
        dot.setAttribute('tabindex', isActive ? '0' : '-1');
        if (isActive && moveFocus) dot.focus();
      });
    };

    const resetAutoPlay = () => {
      clearInterval(autoPlayTimer);
      if (reducedMotionQuery && reducedMotionQuery.matches) return;
      autoPlayTimer = setInterval(() => {
        const isVisible = showcaseCarousel.offsetParent !== null;
        if (isVisible && !hoverPaused && !focusPaused && document.visibilityState === 'visible') {
          activateAuthSlide(slideIdx + 1, false);
        }
      }, 5500);
    };

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        activateAuthSlide(slideIdx - 1, false);
        resetAutoPlay();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        activateAuthSlide(slideIdx + 1, false);
        resetAutoPlay();
      });
    }

    dots.forEach(dot => {
      dot.addEventListener('click', () => {
        const idx = Number(dot.getAttribute('data-auth-slide'));
        if (!Number.isNaN(idx)) {
          activateAuthSlide(idx, false);
          resetAutoPlay();
        }
      });
      dot.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          activateAuthSlide(slideIdx + 1, true);
          resetAutoPlay();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          activateAuthSlide(slideIdx - 1, true);
          resetAutoPlay();
        } else if (e.key === 'Home') {
          e.preventDefault();
          activateAuthSlide(0, true);
          resetAutoPlay();
        } else if (e.key === 'End') {
          e.preventDefault();
          activateAuthSlide(authSlides.length - 1, true);
          resetAutoPlay();
        }
      });
    });

    showcaseCarousel.addEventListener('mouseenter', () => { hoverPaused = true; });
    showcaseCarousel.addEventListener('mouseleave', () => { hoverPaused = false; });
    showcaseCarousel.addEventListener('focusin', () => { focusPaused = true; });
    showcaseCarousel.addEventListener('focusout', (e) => {
      if (!e.relatedTarget || !showcaseCarousel.contains(e.relatedTarget)) {
        focusPaused = false;
      }
    });
    if (reducedMotionQuery && typeof reducedMotionQuery.addEventListener === 'function') {
      reducedMotionQuery.addEventListener('change', resetAutoPlay);
    }
    resetAutoPlay();
  }

  const roleCatalog = {
    tenant: {
      label: 'Penghuni Kos',
      name: 'Rina Novita',
      initials: 'RN',
      identifier: 'rina.novita@rumakost.id',
      defaultBranch: 'cilandak',
      destTitle: 'Dashboard Penghuni',
      destDesc: 'Lihat kontrak sewa aktif, foto angka meteran listrik, rekening resmi cabang, dan status tiket perbaikan.'
    },
    caretaker: {
      label: 'Penjaga Kos',
      name: 'Joko Prasetyo',
      initials: 'JP',
      identifier: 'joko.penjaga@rumakost.id',
      defaultBranch: 'cilandak',
      destTitle: 'Dashboard Operasional Cabang',
      destDesc: 'Catat angka meteran berfoto, daftar tamu menginap, checklist kebersihan, dan tindak lanjut tiket cabang.'
    },
    manager: {
      label: 'Manajer Cabang',
      name: 'Budi Santoso',
      initials: 'BS',
      identifier: 'budi.manajer@rumakost.id',
      defaultBranch: 'cilandak',
      destTitle: 'Dashboard Operasional Cabang',
      destDesc: 'Kelola inventaris kamar, verifikasi persetujuan survei & onboarding penghuni, serta kendali kontrak cabang.'
    },
    finance: {
      label: 'Keuangan Cabang',
      name: 'Nadia Kusuma',
      initials: 'NK',
      identifier: 'nadia.keuangan@rumakost.id',
      defaultBranch: 'cilandak',
      destTitle: 'Dashboard Keuangan Cabang',
      destDesc: 'Verifikasi bukti transfer penghuni, pantau tagihan jatuh tempo, buku kas cabang, dan terbitkan kwitansi QR.'
    },
    owner: {
      label: 'Pemilik Properti',
      name: 'Hendra Wijaya',
      initials: 'HW',
      identifier: 'hendra.pemilik@rumakost.id',
      defaultBranch: 'auto',
      destTitle: 'Dashboard Portofolio Eksekutif',
      destDesc: 'Pantau okupansi dan laporan laba rugi lintas seluruh cabang, otorisasi transaksi khusus, dan rekening resmi.'
    },
    admin: {
      label: 'Admin Platform',
      name: 'Tim Kepatuhan RumaKost',
      initials: 'TK',
      identifier: 'admin.platform@rumakost.id',
      defaultBranch: 'auto',
      destTitle: 'Dashboard Administrator Platform',
      destDesc: 'Kelola organisasi pemilik terdaftar, konfigurasi pengiriman notifikasi global, dan log audit kepatuhan.'
    }
  };

  const branchNames = {
    auto: 'Seluruh Cabang (Otomatis)',
    cilandak: 'Cilandak Executive',
    kemang: 'Kemang Residence',
    menteng: 'Menteng Pavilion'
  };

  const pageTitles = {
    login: 'Masuk Portal — RumaKost',
    forgot: 'Pulihkan Akses Akun — RumaKost',
    reset: 'Tetapkan Kata Sandi Baru — RumaKost',
    activate: 'Aktivasi Akun Undangan — RumaKost',
    'session-ready': 'Sesi Aktif — RumaKost'
  };

  const views = Array.from(authRoot.querySelectorAll('[data-auth-view]'));
  const loginAlert = document.getElementById('auth-login-alert');
  const loginAlertTitle = loginAlert?.querySelector('[data-auth-alert-title]');
  const loginAlertMsg = loginAlert?.querySelector('[data-auth-alert-msg]');
  const identifierInput = document.getElementById('auth-identifier');
  const passwordInput = document.getElementById('auth-password');
  const branchSelect = document.getElementById('auth-branch-select');
  const branchValueInput = document.getElementById('auth-branch-value');
  const capslockNote = document.getElementById('auth-capslock-note');
  const roleTrayToggle = document.getElementById('auth-role-preview-toggle');
  const roleTray = document.getElementById('auth-role-preview-tray');
  const roleChips = Array.from(authRoot.querySelectorAll('.auth-role-chip[data-auth-preset]'));
  const revokeTrigger = document.getElementById('auth-trigger-revoked');
  const demoRevokeBtn = document.getElementById('auth-demo-revoke');

  let activePresetRole = '';

  const setCustomSelectValue = (wrapper, nextVal) => {
    if (!wrapper) return;
    const options = Array.from(wrapper.querySelectorAll('.select-option'));
    const targetOpt = options.find(opt => (opt.getAttribute('data-value') || '') === nextVal) || options[0];
    if (!targetOpt) return;
    const val = targetOpt.getAttribute('data-value') || '';
    const titleSpan = targetOpt.querySelector('.option-title');
    const text = titleSpan ? titleSpan.textContent.trim() : targetOpt.textContent.trim();
    const hiddenInput = wrapper.querySelector('.select-value');
    const displayInput = wrapper.querySelector('.select-display');
    const trigger = wrapper.querySelector('.select-trigger');
    if (hiddenInput) hiddenInput.value = val;
    if (displayInput) displayInput.value = text;
    if (trigger) trigger.classList.toggle('has-value', Boolean(val));
    wrapper.classList.toggle('has-value', Boolean(val));
    options.forEach(opt => {
      const isMatch = opt === targetOpt;
      opt.classList.toggle('is-selected', isMatch);
      opt.setAttribute('aria-selected', String(isMatch));
    });
  };

  const resetPasswordVisibilities = (scopeEl) => {
    if (!scopeEl) return;
    scopeEl.querySelectorAll('[data-password-toggle]').forEach(btn => {
      const target = document.getElementById(btn.getAttribute('data-password-toggle') || '');
      if (target && target.type === 'text') btn.click();
    });
  };

  const bindFieldLiveBlur = (field, validateFn) => {
    if (!field) return;
    field.addEventListener('input', () => {
      field.dataset.ffTouched = 'true';
      const w = field.closest('.input-wrapper');
      if (w && w.classList.contains('has-error')) {
        const msg = validateFn(field.value);
        if (!msg) clearFieldError(w, field);
        else renderFieldError(w, field, msg);
      }
    });
    field.addEventListener('blur', () => {
      const val = field.value.trim();
      const msg = validateFn(field.value);
      const w = field.closest('.input-wrapper');
      if ((val && msg) || (field.dataset.ffTouched === 'true' && msg)) {
        renderFieldError(w, field, msg);
      }
    });
  };

  const showLoginAlert = (title, message) => {
    if (!loginAlert) return;
    if (loginAlertTitle) loginAlertTitle.textContent = title;
    if (loginAlertMsg) loginAlertMsg.textContent = message;
    loginAlert.hidden = false;
  };

  const hideLoginAlert = () => {
    if (loginAlert) loginAlert.hidden = true;
  };

  const isPhoneValid = (val) => {
    const clean = val.trim().replace(/[\s()-]/g, '');
    return /^(?:\+62|62|0)8[1-9][0-9]{7,11}$/.test(clean);
  };

  const validateIdentifier = (val) => {
    const trimmed = val.trim();
    if (!trimmed) return 'Email atau nomor WhatsApp wajib diisi.';
    if (trimmed.includes('@')) {
      return isEmailValid(trimmed) ? '' : "Format email tidak valid; wajib memuat '@' dan domain aktif.";
    }
    if (/^[+0-9\s()-]+$/.test(trimmed)) {
      return isPhoneValid(trimmed) ? '' : 'Nomor WhatsApp tidak valid; awali dengan 08 atau +62 (10–14 digit).';
    }
    return 'Masukkan alamat email aktif atau nomor WhatsApp terdaftar.';
  };

  const evaluatePasswordRules = (val) => ({
    len: val.length >= 8,
    mix: /[A-Za-z]/.test(val) && /[0-9]/.test(val),
    nospace: val.length > 0 && !/\s/.test(val)
  });

  const resolveRoleFromInput = (identifier) => {
    if (activePresetRole && roleCatalog[activePresetRole] && roleCatalog[activePresetRole].identifier === identifier.trim()) {
      return activePresetRole;
    }
    const lower = identifier.toLowerCase();
    if (lower.includes('penjaga') || lower.includes('caretaker')) return 'caretaker';
    if (lower.includes('manajer') || lower.includes('manager')) return 'manager';
    if (lower.includes('keuangan') || lower.includes('finance')) return 'finance';
    if (lower.includes('pemilik') || lower.includes('owner')) return 'owner';
    if (lower.includes('admin')) return 'admin';
    return 'tenant';
  };

  const populateSessionView = (roleKey, identifier) => {
    const profile = roleCatalog[roleKey] || roleCatalog.tenant;
    const avatarEl = document.getElementById('auth-session-avatar');
    const nameEl = document.getElementById('auth-session-name');
    const idEl = document.getElementById('auth-session-identifier');
    const roleEl = document.getElementById('auth-session-role');
    const branchEl = document.getElementById('auth-session-branch');
    const destTitleEl = document.getElementById('auth-session-dest-title');
    const destDescEl = document.getElementById('auth-session-dest-desc');
    const previewNoteEl = document.getElementById('auth-session-preview-note');
    const continueBtn = document.getElementById('auth-session-continue');

    const chosenBranch = branchValueInput?.value || 'auto';
    const effectiveBranchKey = chosenBranch !== 'auto' ? chosenBranch : profile.defaultBranch;

    if (avatarEl) avatarEl.textContent = profile.initials;
    if (nameEl) nameEl.textContent = profile.name;
    if (idEl) idEl.textContent = identifier || profile.identifier;
    if (roleEl) roleEl.textContent = profile.label;
    if (branchEl) branchEl.textContent = branchNames[effectiveBranchKey] || branchNames.auto;
    if (destTitleEl) destTitleEl.textContent = profile.destTitle;
    if (destDescEl) destDescEl.textContent = profile.destDesc;
    if (previewNoteEl) previewNoteEl.hidden = roleKey === 'tenant';
    if (continueBtn) {
      if (roleKey === 'tenant') {
        continueBtn.href = '03-tenant-portal.html';
        continueBtn.textContent = 'Lanjut ke Portal Penghuni';
      } else {
        continueBtn.href = '01-public-landing.html';
        continueBtn.textContent = 'Lanjut ke Beranda RumaKost';
      }
    }
  };

  const switchAuthView = (viewName, moveFocus = true) => {
    if (roleTray && roleTrayToggle) {
      roleTray.hidden = true;
      roleTrayToggle.setAttribute('aria-expanded', 'false');
    }
    resetPasswordVisibilities(authRoot);
    const exists = views.some(v => v.getAttribute('data-auth-view') === viewName);
    const targetName = exists ? viewName : 'login';
    views.forEach(panel => {
      const isMatch = panel.getAttribute('data-auth-view') === targetName;
      panel.hidden = !isMatch;
      if (isMatch && moveFocus) {
        const heading = panel.querySelector('.card-auth-title');
        if (heading) heading.focus({ preventScroll: false });
      }
    });
    document.title = pageTitles[targetName] || pageTitles.login;
    authRoot.querySelectorAll('.input-wrapper').forEach(w => {
      const ctrl = w.querySelector('input:not([type="hidden"]), .select-trigger');
      clearFieldError(w, ctrl);
      if (ctrl) delete ctrl.dataset.ffTouched;
    });
  };

  authRoot.querySelectorAll('[data-auth-switch]').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetView = btn.getAttribute('data-auth-switch');
      if (!targetView) return;
      if (targetView === 'forgot' && forgotSentBox) {
        forgotSentBox.hidden = true;
      }
      if (targetView === 'reset' && btn.closest('#auth-forgot-sent')) {
        setResetTokenExpired(false);
      }
      if (targetView === 'activate') {
        setActivateTokenExpired(false);
      }
      if (targetView === 'login') {
        hideLoginAlert();
      }
      switchAuthView(targetView, true);
    });
  });

  // CapsLock hint on password input
  if (passwordInput && capslockNote) {
    const syncCaps = (e) => {
      if (typeof e.getModifierState === 'function') {
        capslockNote.hidden = !e.getModifierState('CapsLock');
      }
    };
    passwordInput.addEventListener('keydown', syncCaps);
    passwordInput.addEventListener('keyup', syncCaps);
    passwordInput.addEventListener('blur', () => {
      capslockNote.hidden = true;
    });
  }

  // Optional 6-Role Quick Preview Floating Popover
  const roleAnchor = authRoot.querySelector('.auth-role-anchor');
  const roleTrayCloseBtn = document.getElementById('auth-role-tray-close');
  const setRoleTrayOpen = (isOpen) => {
    if (!roleTray || !roleTrayToggle) return;
    roleTray.hidden = !isOpen;
    roleTrayToggle.setAttribute('aria-expanded', String(isOpen));
  };

  if (roleTrayToggle && roleTray) {
    roleTrayToggle.addEventListener('click', () => {
      setRoleTrayOpen(roleTray.hidden);
    });

    if (roleTrayCloseBtn) {
      roleTrayCloseBtn.addEventListener('click', () => {
        setRoleTrayOpen(false);
        roleTrayToggle.focus();
      });
    }

    document.addEventListener('click', (e) => {
      if (!roleTray.hidden && roleAnchor && e.target instanceof Node && !roleAnchor.contains(e.target)) {
        setRoleTrayOpen(false);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !roleTray.hidden) {
        setRoleTrayOpen(false);
        roleTrayToggle.focus();
      }
    });
  }

  roleChips.forEach(chip => {
    chip.addEventListener('click', () => {
      const key = chip.getAttribute('data-auth-preset') || 'tenant';
      const role = roleCatalog[key];
      if (!role || !identifierInput) return;
      activePresetRole = key;
      roleChips.forEach(c => c.classList.toggle('is-active', c === chip));
      identifierInput.value = role.identifier;
      clearFieldError(identifierInput.closest('.input-wrapper'), identifierInput);
      setCustomSelectValue(branchSelect, role.defaultBranch);
      hideLoginAlert();
      setRoleTrayOpen(false);
      if (passwordInput) passwordInput.focus();
    });
  });

  const triggerRevokedState = () => {
    setRoleTrayOpen(false);
    switchAuthView('login', true);
    showLoginAlert(
      'Sesi Akses Diakhiri',
      'Sesi perangkat Anda telah dicabut pengelola cabang. Silakan masuk kembali untuk melanjutkan.'
    );
    if (window.showToast) {
      window.showToast('Sesi diakhiri karena pencabutan akses oleh pengelola.', 'error', true);
    }
  };

  if (revokeTrigger) revokeTrigger.addEventListener('click', triggerRevokedState);
  if (demoRevokeBtn) demoRevokeBtn.addEventListener('click', triggerRevokedState);

  // Login Form Submission
  const loginForm = document.getElementById('auth-login-form');
  const loginSubmitBtn = document.getElementById('auth-login-submit');
  const validateLoginPassword = (val) => {
    if (!val.trim()) return 'Kata sandi wajib diisi.';
    if (val.length < 6) return 'Kata sandi minimal 6 karakter.';
    return '';
  };

  if (loginForm) {
    if (identifierInput) {
      identifierInput.addEventListener('input', () => {
        hideLoginAlert();
        if (activePresetRole && roleCatalog[activePresetRole]?.identifier !== identifierInput.value.trim()) {
          activePresetRole = '';
          roleChips.forEach(c => c.classList.remove('is-active'));
        }
      });
      bindFieldLiveBlur(identifierInput, validateIdentifier);
    }
    if (passwordInput) {
      passwordInput.addEventListener('input', hideLoginAlert);
      bindFieldLiveBlur(passwordInput, validateLoginPassword);
    }

    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (loginSubmitBtn && loginSubmitBtn.classList.contains('is-loading')) return;
      hideLoginAlert();

      let firstInvalid = null;
      const idMsg = identifierInput ? validateIdentifier(identifierInput.value) : '';
      if (identifierInput) {
        const w = identifierInput.closest('.input-wrapper');
        if (idMsg) {
          renderFieldError(w, identifierInput, idMsg);
          firstInvalid = identifierInput;
        } else {
          clearFieldError(w, identifierInput);
        }
      }

      const pwVal = passwordInput ? passwordInput.value : '';
      const pwMsg = validateLoginPassword(pwVal);
      if (passwordInput) {
        const w = passwordInput.closest('.input-wrapper');
        if (pwMsg) {
          renderFieldError(w, passwordInput, pwMsg);
          if (!firstInvalid) firstInvalid = passwordInput;
        } else {
          clearFieldError(w, passwordInput);
        }
      }

      if (firstInvalid) {
        firstInvalid.focus();
        if (window.showToast) {
          window.showToast('Periksa kolom akun atau kata sandi Anda.', 'error', true);
        }
        return;
      }

      if (pwVal.trim().toLowerCase() === 'salah123') {
        showLoginAlert('Kredensial Tidak Cocok', 'Kombinasi akun dan kata sandi tidak ditemukan. Periksa kembali atau gunakan Lupa sandi.');
        if (passwordInput) passwordInput.focus();
        return;
      }

      const origNodes = loginSubmitBtn ? Array.from(loginSubmitBtn.childNodes).map(n => n.cloneNode(true)) : [];
      if (loginSubmitBtn) {
        loginSubmitBtn.classList.add('is-loading');
        loginSubmitBtn.setAttribute('aria-busy', 'true');
        setButtonLoadingContent(loginSubmitBtn, 'spinner-white', loginSubmitBtn.getAttribute('data-loading-text') || 'Memverifikasi...');
      }

      setTimeout(() => {
        if (loginSubmitBtn) {
          loginSubmitBtn.classList.remove('is-loading');
          loginSubmitBtn.removeAttribute('aria-busy');
          loginSubmitBtn.replaceChildren(...origNodes);
        }
        const idText = identifierInput ? identifierInput.value.trim() : '';
        const roleKey = resolveRoleFromInput(idText);
        populateSessionView(roleKey, idText);
        switchAuthView('session-ready', true);
        if (window.showToast) {
          const roleName = (roleCatalog[roleKey] || roleCatalog.tenant).label;
          window.showToast(`Masuk berhasil sebagai ${roleName}.`, 'brand', false);
        }
      }, 900);
    });
  }

  // Forgot Password Form (SCR-003)
  const forgotForm = document.getElementById('auth-forgot-form');
  const forgotInput = document.getElementById('auth-forgot-identifier');
  const forgotLabelText = document.querySelector('#lbl-forgot-identifier [data-forgot-label-text]');
  const forgotHint = document.getElementById('hint-forgot-identifier');
  const forgotSentBox = document.getElementById('auth-forgot-sent');
  const forgotSentDesc = document.getElementById('auth-forgot-sent-desc');
  const forgotSubmitBtn = document.getElementById('auth-forgot-submit');
  const forgotRadios = Array.from(authRoot.querySelectorAll('input[name="forgot_channel"]'));

  const validateForgotIdentifier = (val) => {
    const channel = forgotRadios.find(r => r.checked)?.value || 'email';
    const trimmed = val.trim();
    if (!trimmed) {
      return channel === 'whatsapp' ? 'Nomor WhatsApp wajib diisi.' : 'Alamat email akun wajib diisi.';
    }
    if (channel === 'whatsapp' && !isPhoneValid(trimmed)) {
      return 'Nomor WhatsApp tidak valid; awali 08 atau +62 (10–14 digit).';
    }
    if (channel === 'email' && !isEmailValid(trimmed)) {
      return "Format email tidak valid; wajib memuat '@' dan nama domain.";
    }
    return '';
  };

  const syncForgotChannel = () => {
    const channel = forgotRadios.find(r => r.checked)?.value || 'email';
    if (!forgotInput || !forgotHint) return;
    clearFieldError(forgotInput.closest('.input-wrapper'), forgotInput);
    delete forgotInput.dataset.ffTouched;
    if (forgotSentBox) forgotSentBox.hidden = true;
    if (channel === 'whatsapp') {
      if (forgotLabelText) forgotLabelText.textContent = 'Nomor WhatsApp Akun';
      forgotInput.type = 'tel';
      forgotInput.inputMode = 'tel';
      forgotInput.autocomplete = 'tel';
      forgotInput.placeholder = 'Contoh: 0812-8890-1120';
      forgotHint.textContent = 'Tautan satu kali pakai dikirim ke WhatsApp terdaftar Anda.';
    } else {
      if (forgotLabelText) forgotLabelText.textContent = 'Alamat Email Akun';
      forgotInput.type = 'email';
      forgotInput.inputMode = 'email';
      forgotInput.autocomplete = 'email';
      forgotInput.placeholder = 'nama@rumakost.id';
      forgotHint.textContent = 'Tautan satu kali pakai dikirim ke email terdaftar Anda.';
    }
  };

  forgotRadios.forEach(r => r.addEventListener('change', syncForgotChannel));
  if (forgotForm && forgotInput) {
    bindFieldLiveBlur(forgotInput, validateForgotIdentifier);

    forgotForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (forgotSubmitBtn && forgotSubmitBtn.classList.contains('is-loading')) return;
      const channel = forgotRadios.find(r => r.checked)?.value || 'email';
      const val = forgotInput.value.trim();
      const w = forgotInput.closest('.input-wrapper');
      const errMsg = validateForgotIdentifier(val);

      if (errMsg) {
        renderFieldError(w, forgotInput, errMsg);
        forgotInput.focus();
        if (window.showToast) window.showToast(errMsg, 'error', true);
        return;
      }
      clearFieldError(w, forgotInput);

      const origNodes = forgotSubmitBtn ? Array.from(forgotSubmitBtn.childNodes).map(n => n.cloneNode(true)) : [];
      if (forgotSubmitBtn) {
        forgotSubmitBtn.classList.add('is-loading');
        forgotSubmitBtn.setAttribute('aria-busy', 'true');
        setButtonLoadingContent(forgotSubmitBtn, 'spinner-white', forgotSubmitBtn.getAttribute('data-loading-text') || 'Mengirim...');
      }

      setTimeout(() => {
        if (forgotSubmitBtn) {
          forgotSubmitBtn.classList.remove('is-loading');
          forgotSubmitBtn.removeAttribute('aria-busy');
          forgotSubmitBtn.replaceChildren(...origNodes);
        }
        if (forgotSentDesc) {
          const via = channel === 'whatsapp' ? 'WhatsApp' : 'email';
          forgotSentDesc.textContent = `Tautan pemulihan (berlaku 48 jam) telah dikirim ke ${via} ${val}.`;
        }
        if (forgotSentBox) forgotSentBox.hidden = false;
        if (window.showToast) {
          window.showToast('Tautan pemulihan kata sandi berhasil dikirim.', 'brand', false);
        }
      }, 850);
    });
  }

  // Reset Password Form (SCR-004)
  const resetForm = document.getElementById('auth-reset-form');
  const resetPass = document.getElementById('auth-reset-pass');
  const resetConfirm = document.getElementById('auth-reset-confirm');
  const resetSubmitBtn = document.getElementById('auth-reset-submit');
  const resetExpiredBox = document.getElementById('auth-reset-expired-box');
  const resetTokenBadge = document.getElementById('auth-reset-token-badge');
  const resetTokenBadgeText = resetTokenBadge?.querySelector('[data-badge-text]');
  const resetExpiredToggle = document.getElementById('auth-toggle-expired-token');
  const pwRuleItems = Array.from(authRoot.querySelectorAll('[data-pw-rule]'));

  const syncPasswordChecklist = (val) => {
    const state = evaluatePasswordRules(val);
    pwRuleItems.forEach(item => {
      const ruleKey = item.getAttribute('data-pw-rule');
      item.classList.toggle('is-met', Boolean(ruleKey && state[ruleKey]));
    });
    return state.len && state.mix && state.nospace;
  };

  let tokenExpiredDemo = false;
  const setResetTokenExpired = (expired) => {
    tokenExpiredDemo = expired;
    if (resetExpiredBox) resetExpiredBox.hidden = !expired;
    if (resetForm) resetForm.hidden = expired;
    if (resetTokenBadge) {
      resetTokenBadge.className = expired ? 'badge badge-error badge-sm' : 'badge badge-brand badge-sm';
    }
    if (resetTokenBadgeText) {
      resetTokenBadgeText.textContent = expired ? 'Tautan Kedaluwarsa' : 'Tautan Verifikasi Aktif (48 Jam)';
    }
    if (resetExpiredToggle) {
      resetExpiredToggle.textContent = expired ? 'Pulihkan Simulasi Tautan Aktif' : 'Simulasi Tautan Kedaluwarsa';
    }
  };

  if (resetExpiredToggle) {
    resetExpiredToggle.addEventListener('click', () => setResetTokenExpired(!tokenExpiredDemo));
  }

  const validateStrongPassword = (val) => {
    const rules = evaluatePasswordRules(val);
    if (!val) return 'Kata sandi wajib diisi.';
    if (!rules.len || !rules.mix || !rules.nospace) {
      return 'Kata sandi harus min. 8 karakter kombinasi huruf dan angka tanpa spasi.';
    }
    return '';
  };

  if (resetPass) {
    resetPass.addEventListener('input', () => syncPasswordChecklist(resetPass.value));
    bindFieldLiveBlur(resetPass, validateStrongPassword);
  }

  if (resetForm && resetPass && resetConfirm) {
    bindFieldLiveBlur(resetConfirm, (val) => {
      if (!val || val !== resetPass.value) {
        return 'Konfirmasi kata sandi tidak sama dengan kata sandi baru.';
      }
      return '';
    });

    resetForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (resetSubmitBtn && resetSubmitBtn.classList.contains('is-loading')) return;
      let firstInvalid = null;

      const passValid = syncPasswordChecklist(resetPass.value);
      const passWrap = resetPass.closest('.input-wrapper');
      if (!passValid) {
        renderFieldError(passWrap, resetPass, 'Kata sandi harus min. 8 karakter dengan huruf & angka tanpa spasi.');
        firstInvalid = resetPass;
      } else {
        clearFieldError(passWrap, resetPass);
      }

      const confirmWrap = resetConfirm.closest('.input-wrapper');
      if (!resetConfirm.value || resetConfirm.value !== resetPass.value) {
        renderFieldError(confirmWrap, resetConfirm, 'Konfirmasi kata sandi tidak sama dengan kata sandi baru.');
        if (!firstInvalid) firstInvalid = resetConfirm;
      } else {
        clearFieldError(confirmWrap, resetConfirm);
      }

      if (firstInvalid) {
        firstInvalid.focus();
        if (window.showToast) window.showToast('Periksa syarat kata sandi baru Anda.', 'error', true);
        return;
      }

      const origNodes = resetSubmitBtn ? Array.from(resetSubmitBtn.childNodes).map(n => n.cloneNode(true)) : [];
      if (resetSubmitBtn) {
        resetSubmitBtn.classList.add('is-loading');
        resetSubmitBtn.setAttribute('aria-busy', 'true');
        setButtonLoadingContent(resetSubmitBtn, 'spinner-white', resetSubmitBtn.getAttribute('data-loading-text') || 'Menyimpan...');
      }

      setTimeout(() => {
        if (resetSubmitBtn) {
          resetSubmitBtn.classList.remove('is-loading');
          resetSubmitBtn.removeAttribute('aria-busy');
          resetSubmitBtn.replaceChildren(...origNodes);
        }
        resetForm.reset();
        resetPasswordVisibilities(resetForm);
        syncPasswordChecklist('');
        switchAuthView('login', true);
        if (window.showToast) {
          window.showToast('Kata sandi baru tersimpan. Silakan masuk dengan kata sandi baru Anda.', 'brand', false);
        }
      }, 900);
    });
  }

  // Account Activation Form (SCR-005)
  const activateForm = document.getElementById('auth-activate-form');
  const inviteInput = document.getElementById('auth-invite-code');
  const activateIdentifier = document.getElementById('auth-activate-identifier');
  const activatePass = document.getElementById('auth-activate-pass');
  const activateTerms = document.getElementById('auth-activate-terms');
  const activateSubmitBtn = document.getElementById('auth-activate-submit');
  const activateExpiredBox = document.getElementById('auth-activate-expired-box');
  const activateTokenBadge = document.getElementById('auth-activate-token-badge');
  const activateTokenBadgeText = activateTokenBadge?.querySelector('[data-badge-text]');
  const activateExpiredToggle = document.getElementById('auth-toggle-activate-expired');

  let activateExpiredDemo = false;
  const setActivateTokenExpired = (expired) => {
    activateExpiredDemo = expired;
    if (activateExpiredBox) activateExpiredBox.hidden = !expired;
    if (activateForm) activateForm.hidden = expired;
    if (activateTokenBadge) {
      activateTokenBadge.className = expired ? 'badge badge-error badge-sm' : 'badge badge-brand badge-sm';
    }
    if (activateTokenBadgeText) {
      activateTokenBadgeText.textContent = expired ? 'Undangan Kedaluwarsa' : 'Undangan Aktif (48 Jam)';
    }
    if (activateExpiredToggle) {
      activateExpiredToggle.textContent = expired ? 'Pulihkan Simulasi Undangan Aktif' : 'Simulasi Undangan Kedaluwarsa';
    }
  };

  if (activateExpiredToggle) {
    activateExpiredToggle.addEventListener('click', () => setActivateTokenExpired(!activateExpiredDemo));
  }

  const validateInviteCode = (val) => {
    const code = val.trim().toUpperCase();
    if (!code) return 'Kode undangan cabang wajib diisi.';
    if (code.length < 6) return 'Masukkan kode undangan cabang yang valid (minimal 6 karakter).';
    return '';
  };

  if (inviteInput) {
    inviteInput.addEventListener('blur', () => {
      inviteInput.value = inviteInput.value.trim().toUpperCase();
    });
    bindFieldLiveBlur(inviteInput, validateInviteCode);
  }

  if (activateForm) {
    bindFieldLiveBlur(activateIdentifier, validateIdentifier);
    bindFieldLiveBlur(activatePass, validateStrongPassword);
    if (activateTerms) {
      activateTerms.addEventListener('change', () => {
        const w = activateTerms.closest('.input-wrapper');
        if (w && w.classList.contains('has-error') && activateTerms.checked) {
          clearFieldError(w, activateTerms);
        }
      });
    }

    activateForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (activateSubmitBtn && activateSubmitBtn.classList.contains('is-loading')) return;
      let firstInvalid = null;

      if (inviteInput) {
        const code = inviteInput.value.trim().toUpperCase();
        inviteInput.value = code;
        const codeMsg = validateInviteCode(code);
        const w = inviteInput.closest('.input-wrapper');
        if (codeMsg) {
          renderFieldError(w, inviteInput, codeMsg);
          firstInvalid = inviteInput;
        } else {
          clearFieldError(w, inviteInput);
        }
      }

      if (activateIdentifier) {
        const msg = validateIdentifier(activateIdentifier.value);
        const w = activateIdentifier.closest('.input-wrapper');
        if (msg) {
          renderFieldError(w, activateIdentifier, msg);
          if (!firstInvalid) firstInvalid = activateIdentifier;
        } else {
          clearFieldError(w, activateIdentifier);
        }
      }

      if (activatePass) {
        const passMsg = validateStrongPassword(activatePass.value);
        const w = activatePass.closest('.input-wrapper');
        if (passMsg) {
          renderFieldError(w, activatePass, passMsg);
          if (!firstInvalid) firstInvalid = activatePass;
        } else {
          clearFieldError(w, activatePass);
        }
      }

      if (activateTerms) {
        const w = activateTerms.closest('.input-wrapper');
        if (!activateTerms.checked) {
          renderFieldError(w, activateTerms, activateTerms.getAttribute('data-error-msg') || 'Setujui ketentuan akun.');
          if (!firstInvalid) firstInvalid = activateTerms;
        } else {
          clearFieldError(w, activateTerms);
        }
      }

      if (firstInvalid) {
        firstInvalid.focus();
        if (window.showToast) window.showToast('Lengkapi seluruh kolom aktivasi akun yang ditandai merah.', 'error', true);
        return;
      }

      const origNodes = activateSubmitBtn ? Array.from(activateSubmitBtn.childNodes).map(n => n.cloneNode(true)) : [];
      if (activateSubmitBtn) {
        activateSubmitBtn.classList.add('is-loading');
        activateSubmitBtn.setAttribute('aria-busy', 'true');
        setButtonLoadingContent(activateSubmitBtn, 'spinner-white', activateSubmitBtn.getAttribute('data-loading-text') || 'Mengaktifkan...');
      }

      setTimeout(() => {
        if (activateSubmitBtn) {
          activateSubmitBtn.classList.remove('is-loading');
          activateSubmitBtn.removeAttribute('aria-busy');
          activateSubmitBtn.replaceChildren(...origNodes);
        }
        const idText = activateIdentifier ? activateIdentifier.value.trim() : '';
        const roleKey = resolveRoleFromInput(idText);
        if (branchSelect) setCustomSelectValue(branchSelect, roleCatalog[roleKey]?.defaultBranch || 'auto');
        populateSessionView(roleKey, idText);
        activateForm.reset();
        resetPasswordVisibilities(activateForm);
        switchAuthView('session-ready', true);
        if (window.showToast) {
          window.showToast('Akun berhasil diaktifkan dan siap digunakan.', 'brand', false);
        }
      }, 950);
    });
  }

  // Deep-link support (?reason=revoked, ?token=expired, #forgot, #reset, #activate)
  const params = new URLSearchParams(window.location.search);
  const hashView = window.location.hash.replace(/^#/, '');
  if (hashView && ['forgot', 'reset', 'activate'].includes(hashView)) {
    switchAuthView(hashView, false);
    if (hashView === 'reset' && params.get('token') === 'expired') {
      setResetTokenExpired(true);
    }
    if (hashView === 'activate' && params.get('token') === 'expired') {
      setActivateTokenExpired(true);
    }
  } else {
    switchAuthView('login', false);
    if (params.get('reason') === 'revoked') {
      showLoginAlert(
        'Sesi Akses Diakhiri',
        'Sesi Anda telah diakhiri oleh pemilik atau pengelola cabang. Silakan masuk kembali untuk melanjutkan.'
      );
    }
  }
}

/* ==========================================================================
   Editorial Legal Pages: Interactive TOC Highlight & Hash Sync
   ========================================================================== */
function initLegalPage() {
  const legalRoot = document.querySelector('[data-legal-page]');
  if (!legalRoot) return;

  const tocLinks = Array.from(legalRoot.querySelectorAll('[data-legal-toc] .legal-toc-link'));
  const clauses = Array.from(legalRoot.querySelectorAll('.legal-clause[id]'));
  if (!tocLinks.length || !clauses.length) return;

  const setActiveToc = (id) => {
    tocLinks.forEach(link => {
      const match = link.getAttribute('href') === `#${id}`;
      link.classList.toggle('is-active', match);
    });
  };

  tocLinks.forEach(link => {
    link.addEventListener('click', () => {
      const id = (link.getAttribute('href') || '').replace(/^#/, '');
      if (id) setActiveToc(id);
    });
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter(e => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible[0]?.target?.id) {
        setActiveToc(visible[0].target.id);
      }
    }, {
      rootMargin: '-18% 0px -68% 0px',
      threshold: 0
    });
    clauses.forEach(sec => observer.observe(sec));
  }
}


const CONTRACT_SCAN_STORAGE_KEY = 'rumakost_contract_scan_c102';

const DEFAULT_CONTRACT_SCAN_RECORD = {
  status: 'uploaded',
  contractCode: '#KTR-CIL-2026-102',
  verifyCode: 'RK-KTR-20260201-102C',
  fileName: 'Kontrak-KTR-CIL-2026-102-Rina-Novita-Signed.pdf',
  fileSize: '428 KB',
  uploadedBy: 'Budi Santoso (Manajer Cabang)',
  uploadedAt: '01 Feb 2026, 10:30 WIB',
  notes: 'Dokumen fisik rangkap dua ditandatangani basah & bermeterai Rp 10.000.',
  pdfDataUrl: null
};

function getContractScanRecord() {
  try {
    const raw = window.localStorage.getItem(CONTRACT_SCAN_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_CONTRACT_SCAN_RECORD };
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return { ...DEFAULT_CONTRACT_SCAN_RECORD };
    return { ...DEFAULT_CONTRACT_SCAN_RECORD, ...parsed };
  } catch {
    return { ...DEFAULT_CONTRACT_SCAN_RECORD };
  }
}

function saveContractScanRecord(record) {
  try {
    window.localStorage.setItem(CONTRACT_SCAN_STORAGE_KEY, JSON.stringify(record));
    return true;
  } catch {
    return false;
  }
}

function buildContractArchivePdfBlob(record) {
  if (record && typeof record.pdfDataUrl === 'string' && record.pdfDataUrl.startsWith('data:')) {
    const commaIdx = record.pdfDataUrl.indexOf(',');
    if (commaIdx !== -1) {
      const b64 = record.pdfDataUrl.slice(commaIdx + 1);
      const bin = window.atob(b64);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i += 1) {
        bytes[i] = bin.charCodeAt(i);
      }
      return new Blob([bytes], { type: 'application/pdf' });
    }
  }

  const lines = [
    'SURAT PERJANJIAN SEWA KAMAR KOST - ARSIP SCAN RESMI RUMAKOST',
    `Nomor: 001/SP-SK/CIL/II/2026 | Ref: ${record?.contractCode || '#KTR-CIL-2026-102'}`,
    'Cabang: RumaKost Cilandak Executive | Salinan Sah Bermeterai Rp 10.000',
    '------------------------------------------------------------------------',
    'Pihak Pertama: Hendra Wijaya (Pemilik RumaKost Cilandak Executive)',
    'Pihak Kedua  : Rina Novita (Kamar 102, NIK 3273 **** **** 0004)',
    'Periode Sewa : 01 Feb 2026 - 31 Jan 2027 (12 Bulan)',
    'Sewa Pokok   : Rp 1.850.000 / bulan | Deposit: Rp 1.850.000 (Tersimpan)',
    'Pasal Inti   : Pasal 1-8 berlaku mengikat sesuai dokumen fisik bertanda',
    '               tangan basah & bermeterai Rp 10.000 (UU No. 10/2020).',
    '------------------------------------------------------------------------',
    `File Arsip   : ${record?.fileName || DEFAULT_CONTRACT_SCAN_RECORD.fileName}`,
    `Diunggah Oleh: ${record?.uploadedBy || DEFAULT_CONTRACT_SCAN_RECORD.uploadedBy}`,
    `Waktu Arsip  : ${record?.uploadedAt || DEFAULT_CONTRACT_SCAN_RECORD.uploadedAt}`,
    `Catatan      : ${record?.notes || DEFAULT_CONTRACT_SCAN_RECORD.notes}`,
    `Kode Validasi: ${record?.verifyCode || DEFAULT_CONTRACT_SCAN_RECORD.verifyCode}`
  ];

  const escapePdfText = (txt) => String(txt)
    .replace(/[^\x20-\x7E]/g, ' ')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');

  let stream = 'BT\n/F1 10 Tf\n50 780 Td\n15 TL\n';
  lines.forEach((line, idx) => {
    stream += idx === 0 ? `(${escapePdfText(line)}) Tj\n` : `T* (${escapePdfText(line)}) Tj\n`;
  });
  stream += 'ET';

  const objects = [
    '1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj',
    '2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj',
    '3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >> endobj',
    '4 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj',
    `5 0 obj << /Length ${stream.length} >> stream\n${stream}\nendstream endobj`
  ];

  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  objects.forEach((obj) => {
    offsets.push(pdf.length);
    pdf += `${obj}\n`;
  });
  const xrefPos = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i < offsets.length; i += 1) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`;
  return new Blob([pdf], { type: 'application/pdf' });
}

/* ==========================================================================
   SCR-006..013: Interactive Tenant Portal Engine
   ========================================================================== */
function initTenantPortalPage() {
  const root = document.querySelector('[data-tenant-portal]');
  if (!root) return;

  let activeInvoiceId = 'INV-2026-1201';
  let activeTicketId = 'TK-204';
  let isLeaseTerminated = false;
  let meterMode = 'postpaid';
  let guestFreeRemaining = 1;
  let guestUsedNights = 1;
  let availableCreditBalance = 150000;
  let activePayChannelTab = 'transfer';
  const usedProofSignatures = new Set();
  const rejectedProofSignatures = new Set();

  const VIEW_META = {
    dashboard: {
      title: 'Beranda Penghuni — RumaKost',
      heading: 'Beranda Penghuni',
      navKey: 'dashboard'
    },
    invoices: {
      title: 'Riwayat Tagihan Saya — RumaKost',
      heading: 'Riwayat Tagihan Saya',
      navKey: 'invoices'
    },
    'invoice-detail': {
      title: 'Detail Tagihan & Bayar — RumaKost',
      heading: 'Detail Tagihan & Pembayaran',
      navKey: 'invoices'
    },
    contract: {
      title: 'Kontrak Sewa Digital — RumaKost',
      heading: 'Kontrak Sewa & Serah Terima',
      navKey: 'contract'
    },
    tickets: {
      title: 'Tiket Perbaikan Kamar — RumaKost',
      heading: 'Tiket Perbaikan & Caretaker',
      navKey: 'tickets'
    },
    guests: {
      title: 'Pendaftaran Tamu Menginap — RumaKost',
      heading: 'Pendaftaran Tamu Menginap',
      navKey: 'guests'
    },
    profile: {
      title: 'Profil & Kontak Darurat — RumaKost',
      heading: 'Profil, Kendaraan & Keamanan',
      navKey: ''
    }
  };

  const INVOICES = {
    'INV-2026-1201': {
      id: 'INV-2026-1201',
      period: 'Desember 2026',
      dueLabel: 'Tempo 05 Des • H-5',
      heroLabel: 'Total Tagihan • Terbit 28 Nov 2026',
      policyNote: 'Masa tenggang 3 hari s/d 08 Des 2026 • Denda keterlambatan Rp 25.000/hari setelahnya.',
      amount: 2255000,
      paidAmount: 0,
      status: 'pending',
      statusText: 'Menunggu Bayar',
      statusClass: 'badge-brand',
      meterRecorder: 'Dicatat oleh Pak Joko (Penjaga Kos) • 25 Nov 2026',
      meterTag: '01250.4 kWh • Kamar 102',
      meterDelta: '1.100 → 1.250 kWh (+150 kWh)',
      meterCost: 'Rp 255.000',
      meterPrev: '1.100 kWh',
      meterCurrent: '1.250 kWh',
      meterDiff: '150 kWh',
      meterZoomBadge: 'Dicatat Pak Joko • 25 Nov 2026',
      paidInfo: '',
      receiptRef: '#KWT-2026-1201',
      verifyCode: 'RK-VRF-20261201-552B',
      items: [
        { label: 'Sewa Kamar 102 • Standard Single', val: 'Rp 1.850.000' },
        { label: 'Sub-Meter Listrik • 150 kWh × Rp 1.700', val: 'Rp 255.000' },
        { label: 'Parkir Motor • Slot M-04', val: 'Rp 50.000' },
        { label: 'Paket Laundry Reguler', val: 'Rp 100.000' }
      ]
    },
    'INV-2026-1202': {
      id: 'INV-2026-1202',
      period: 'Desember 2026 (Tambahan)',
      dueLabel: 'Sisa Rp 200.000',
      heroLabel: 'Tagihan Tambahan • Terbit 30 Nov 2026',
      policyNote: 'Cicilan Rp 250.000 sudah diverifikasi Finance • Sisa Rp 200.000 jatuh tempo 10 Des 2026.',
      amount: 450000,
      paidAmount: 250000,
      creditApplied: 0,
      installmentCount: 1,
      status: 'partial',
      statusText: 'Cicilan Sebagian',
      statusClass: 'badge-neutral',
      payMethodCode: 'qris',
      payMethodLabel: 'QRIS Statis Cabang (E-Wallet / M-Banking)',
      transferRef: 'QRS-2026-1202-618K',
      meterRecorder: 'Dicatat oleh Pak Joko (Penjaga Kos) • 25 Nov 2026',
      meterTag: '01250.4 kWh • Kamar 102',
      meterDelta: '1.100 → 1.250 kWh (+150 kWh)',
      meterCost: 'Rp 255.000 (ditagih di #INV-2026-1201)',
      meterPrev: '1.100 kWh',
      meterCurrent: '1.250 kWh',
      meterDiff: '150 kWh',
      meterZoomBadge: 'Dicatat Pak Joko • 25 Nov 2026',
      paidInfo: '01 Des 2026 • Nadia Kusuma (Keuangan)',
      receiptRef: '#KWT-2026-1202-C1',
      verifyCode: 'RK-VRF-20261202-618K',
      items: [
        { label: 'Add-On Cleaning Mingguan • 2× Kunjungan', val: 'Rp 150.000' },
        { label: 'Tamu Menginap Ekstra • 3 Malam × Rp 50.000', val: 'Rp 150.000' },
        { label: 'Sewa Dispenser & Galon Bulanan', val: 'Rp 150.000' }
      ]
    },
    'INV-2026-1101': {
      id: 'INV-2026-1101',
      period: 'November 2026',
      dueLabel: 'Lunas 03 Nov',
      heroLabel: 'Total Tagihan • Terbit 28 Okt 2026',
      amount: 2134600,
      paidAmount: 2134600,
      overpayAmount: 150000,
      overpayAction: 'credit',
      status: 'paid',
      statusText: 'Lunas',
      statusClass: 'badge-brand',
      payMethodCode: 'bca',
      payMethodLabel: 'Transfer Bank BCA (Sesama Rekening)',
      transferRef: 'TRF-2026-1101-884A',
      meterRecorder: 'Dicatat oleh Pak Joko (Penjaga Kos) • 25 Okt 2026',
      meterTag: '01100.0 kWh • Kamar 102',
      meterDelta: '962 → 1.100 kWh (+138 kWh)',
      meterCost: 'Rp 234.600',
      meterPrev: '962 kWh',
      meterCurrent: '1.100 kWh',
      meterDiff: '138 kWh',
      meterZoomBadge: 'Dicatat Pak Joko • 25 Okt 2026',
      paidInfo: '03 Nov 2026 • Nadia Kusuma (Keuangan)',
      receiptRef: '#KWT-2026-1101',
      verifyCode: 'RK-VRF-20261101-884A',
      items: [
        { label: 'Sewa Kamar 102 • Standard Single', val: 'Rp 1.850.000' },
        { label: 'Sub-Meter Listrik • 138 kWh × Rp 1.700', val: 'Rp 234.600' },
        { label: 'Parkir Motor • Slot M-04', val: 'Rp 50.000' }
      ]
    },
    'INV-2026-1001': {
      id: 'INV-2026-1001',
      period: 'Oktober 2026',
      dueLabel: 'Lunas 04 Okt',
      heroLabel: 'Total Tagihan • Terbit 28 Sep 2026',
      amount: 2191400,
      paidAmount: 2191400,
      overpayAmount: 100000,
      overpayAction: 'refund',
      overpayRefundDest: 'BCA 5420118933 (a.n. Rina Novita)',
      status: 'paid',
      statusText: 'Lunas',
      statusClass: 'badge-brand',
      payMethodCode: 'bca',
      payMethodLabel: 'Transfer Bank BCA (Sesama Rekening)',
      transferRef: 'TRF-2026-1001-419C',
      meterRecorder: 'Dicatat oleh Pak Joko (Penjaga Kos) • 25 Sep 2026',
      meterTag: '00962.0 kWh • Kamar 102',
      meterDelta: '820 → 962 kWh (+142 kWh)',
      meterCost: 'Rp 241.400',
      meterPrev: '820 kWh',
      meterCurrent: '962 kWh',
      meterDiff: '142 kWh',
      meterZoomBadge: 'Dicatat Pak Joko • 25 Sep 2026',
      paidInfo: '04 Okt 2026 • Nadia Kusuma (Keuangan)',
      receiptRef: '#KWT-2026-1001',
      verifyCode: 'RK-VRF-20261001-419C',
      items: [
        { label: 'Sewa Kamar 102 • Standard Single', val: 'Rp 1.850.000' },
        { label: 'Sub-Meter Listrik • 142 kWh × Rp 1.700', val: 'Rp 241.400' },
        { label: 'Parkir Motor • Slot M-04', val: 'Rp 50.000' },
        { label: 'Tamu Menginap Ekstra • 1 Malam', val: 'Rp 50.000' }
      ]
    },
    'INV-2026-0901': {
      id: 'INV-2026-0901',
      period: 'September 2026',
      dueLabel: 'Lunas 04 Sep',
      heroLabel: 'Total Tagihan • Terbit 28 Agu 2026',
      amount: 2100600,
      paidAmount: 2100600,
      status: 'paid',
      statusText: 'Lunas',
      statusClass: 'badge-brand',
      meterRecorder: 'Dicatat oleh Pak Joko (Penjaga Kos) • 25 Agu 2026',
      meterTag: '00820.0 kWh • Kamar 102',
      meterDelta: '702 → 820 kWh (+118 kWh)',
      meterCost: 'Rp 200.600',
      meterPrev: '702 kWh',
      meterCurrent: '820 kWh',
      meterDiff: '118 kWh',
      meterZoomBadge: 'Dicatat Pak Joko • 25 Agu 2026',
      paidInfo: '04 Sep 2026 • Nadia Kusuma (Keuangan)',
      receiptRef: '#KWT-2026-0901',
      verifyCode: 'RK-VRF-20260901-102D',
      items: [
        { label: 'Sewa Kamar 102 • Standard Single', val: 'Rp 1.850.000' },
        { label: 'Sub-Meter Listrik • 118 kWh × Rp 1.700', val: 'Rp 200.600' },
        { label: 'Parkir Motor • Slot M-04', val: 'Rp 50.000' }
      ]
    },
    'INV-2026-0801': {
      id: 'INV-2026-0801',
      period: 'Agustus 2026',
      dueLabel: 'Lunas 03 Agu',
      heroLabel: 'Total Tagihan • Terbit 28 Jul 2026',
      amount: 2110800,
      paidAmount: 2110800,
      status: 'paid',
      statusText: 'Lunas',
      statusClass: 'badge-brand',
      meterRecorder: 'Dicatat oleh Pak Joko (Penjaga Kos) • 25 Jul 2026',
      meterTag: '00702.0 kWh • Kamar 102',
      meterDelta: '578 → 702 kWh (+124 kWh)',
      meterCost: 'Rp 210.800',
      meterPrev: '578 kWh',
      meterCurrent: '702 kWh',
      meterDiff: '124 kWh',
      meterZoomBadge: 'Dicatat Pak Joko • 25 Jul 2026',
      paidInfo: '03 Agu 2026 • Nadia Kusuma (Keuangan)',
      receiptRef: '#KWT-2026-0801',
      verifyCode: 'RK-VRF-20260801-331E',
      items: [
        { label: 'Sewa Kamar 102 • Standard Single', val: 'Rp 1.850.000' },
        { label: 'Sub-Meter Listrik • 124 kWh × Rp 1.700', val: 'Rp 210.800' },
        { label: 'Parkir Motor • Slot M-04', val: 'Rp 50.000' }
      ]
    },
    'INV-2026-0701': {
      id: 'INV-2026-0701',
      period: 'Juli 2026',
      dueLabel: 'Lunas 04 Jul',
      heroLabel: 'Total Tagihan • Terbit 28 Jun 2026',
      amount: 2121000,
      paidAmount: 2121000,
      status: 'paid',
      statusText: 'Lunas',
      statusClass: 'badge-brand',
      meterRecorder: 'Dicatat oleh Pak Joko (Penjaga Kos) • 25 Jun 2026',
      meterTag: '00578.0 kWh • Kamar 102',
      meterDelta: '448 → 578 kWh (+130 kWh)',
      meterCost: 'Rp 221.000',
      meterPrev: '448 kWh',
      meterCurrent: '578 kWh',
      meterDiff: '130 kWh',
      meterZoomBadge: 'Dicatat Pak Joko • 25 Jun 2026',
      paidInfo: '04 Jul 2026 • Nadia Kusuma (Keuangan)',
      receiptRef: '#KWT-2026-0701',
      verifyCode: 'RK-VRF-20260701-907F',
      items: [
        { label: 'Sewa Kamar 102 • Standard Single', val: 'Rp 1.850.000' },
        { label: 'Sub-Meter Listrik • 130 kWh × Rp 1.700', val: 'Rp 221.000' },
        { label: 'Parkir Motor • Slot M-04', val: 'Rp 50.000' }
      ]
    },
    'INV-2026-0601': {
      id: 'INV-2026-0601',
      period: 'Juni 2026',
      dueLabel: 'Lunas 04 Jun',
      heroLabel: 'Total Tagihan • Terbit 28 Mei 2026',
      amount: 2104000,
      paidAmount: 2104000,
      status: 'paid',
      statusText: 'Lunas',
      statusClass: 'badge-brand',
      payMethodCode: 'cash',
      payMethodLabel: 'Tunai di Loket Keuangan Cabang',
      transferRef: 'CSH-2026-0601-214G',
      meterRecorder: 'Dicatat oleh Pak Joko (Penjaga Kos) • 25 Mei 2026',
      meterTag: '00448.0 kWh • Kamar 102',
      meterDelta: '328 → 448 kWh (+120 kWh)',
      meterCost: 'Rp 204.000',
      meterPrev: '328 kWh',
      meterCurrent: '448 kWh',
      meterDiff: '120 kWh',
      meterZoomBadge: 'Dicatat Pak Joko • 25 Mei 2026',
      paidInfo: '04 Jun 2026 • Nadia Kusuma (Keuangan)',
      receiptRef: '#KWT-2026-0601',
      verifyCode: 'RK-VRF-20260601-214G',
      items: [
        { label: 'Sewa Kamar 102 • Standard Single', val: 'Rp 1.850.000' },
        { label: 'Sub-Meter Listrik • 120 kWh × Rp 1.700', val: 'Rp 204.000' },
        { label: 'Parkir Motor • Slot M-04', val: 'Rp 50.000' }
      ]
    },
    'INV-2026-0501': {
      id: 'INV-2026-0501',
      period: 'Mei 2026',
      dueLabel: 'Lunas 03 Mei',
      heroLabel: 'Total Tagihan • Terbit 28 Apr 2026',
      amount: 2097200,
      paidAmount: 2097200,
      status: 'paid',
      statusText: 'Lunas',
      statusClass: 'badge-brand',
      meterRecorder: 'Dicatat oleh Pak Joko (Penjaga Kos) • 25 Apr 2026',
      meterTag: '00328.0 kWh • Kamar 102',
      meterDelta: '212 → 328 kWh (+116 kWh)',
      meterCost: 'Rp 197.200',
      meterPrev: '212 kWh',
      meterCurrent: '328 kWh',
      meterDiff: '116 kWh',
      meterZoomBadge: 'Dicatat Pak Joko • 25 Apr 2026',
      paidInfo: '03 Mei 2026 • Nadia Kusuma (Keuangan)',
      receiptRef: '#KWT-2026-0501',
      verifyCode: 'RK-VRF-20260501-740H',
      items: [
        { label: 'Sewa Kamar 102 • Standard Single', val: 'Rp 1.850.000' },
        { label: 'Sub-Meter Listrik • 116 kWh × Rp 1.700', val: 'Rp 197.200' },
        { label: 'Parkir Motor • Slot M-04', val: 'Rp 50.000' }
      ]
    },
    'INV-2026-0401': {
      id: 'INV-2026-0401',
      period: 'April 2026',
      dueLabel: 'Lunas 04 Apr',
      heroLabel: 'Total Tagihan • Terbit 28 Mar 2026',
      amount: 2104000,
      paidAmount: 2104000,
      status: 'paid',
      statusText: 'Lunas',
      statusClass: 'badge-brand',
      meterRecorder: 'Dicatat oleh Pak Joko (Penjaga Kos) • 25 Mar 2026',
      meterTag: '00212.0 kWh • Kamar 102',
      meterDelta: '92 → 212 kWh (+120 kWh)',
      meterCost: 'Rp 204.000',
      meterPrev: '92 kWh',
      meterCurrent: '212 kWh',
      meterDiff: '120 kWh',
      meterZoomBadge: 'Dicatat Pak Joko • 25 Mar 2026',
      paidInfo: '04 Apr 2026 • Nadia Kusuma (Keuangan)',
      receiptRef: '#KWT-2026-0401',
      verifyCode: 'RK-VRF-20260401-618J',
      items: [
        { label: 'Sewa Kamar 102 • Standard Single', val: 'Rp 1.850.000' },
        { label: 'Sub-Meter Listrik • 120 kWh × Rp 1.700', val: 'Rp 204.000' },
        { label: 'Parkir Motor • Slot M-04', val: 'Rp 50.000' }
      ]
    },
    'INV-2026-0301': {
      id: 'INV-2026-0301',
      period: 'Maret 2026',
      dueLabel: 'Lunas 04 Mar',
      heroLabel: 'Total Tagihan • Terbit 28 Feb 2026',
      amount: 2056400,
      paidAmount: 2056400,
      status: 'paid',
      statusText: 'Lunas',
      statusClass: 'badge-brand',
      meterRecorder: 'Dicatat oleh Pak Joko (Penjaga Kos) • 25 Feb 2026',
      meterTag: '00092.0 kWh • Kamar 102',
      meterDelta: '0 → 92 kWh (+92 kWh)',
      meterCost: 'Rp 156.400',
      meterPrev: '0 kWh',
      meterCurrent: '92 kWh',
      meterDiff: '92 kWh',
      meterZoomBadge: 'Dicatat Pak Joko • 25 Feb 2026',
      paidInfo: '04 Mar 2026 • Nadia Kusuma (Keuangan)',
      receiptRef: '#KWT-2026-0301',
      verifyCode: 'RK-VRF-20260301-109K',
      items: [
        { label: 'Sewa Kamar 102 • Standard Single', val: 'Rp 1.850.000' },
        { label: 'Sub-Meter Listrik • 92 kWh × Rp 1.700', val: 'Rp 156.400' },
        { label: 'Parkir Motor • Slot M-04', val: 'Rp 50.000' }
      ]
    }
  };

  const TICKETS = {
    'TK-204': {
      id: 'TK-204',
      title: '#TK-204 • AC Kamar Kurang Dingin',
      meta: 'Ditangani Pak Joko (Penjaga Kos) • Target SLA 2j 15m',
      category: 'AC',
      iconType: 'ac',
      priority: 'urgent',
      priorityLabel: 'Urgent',
      priorityClass: 'badge-error',
      dashTask: 'Ditangani Pak Joko • Teknisi terjadwal 14:00 WIB',
      slaLabel: 'SLA 2j 15m',
      waPhone: '6281234567890',
      waAssignee: 'Pak Joko',
      status: 'progress',
      badgeText: 'Dalam Proses',
      badgeClass: 'badge-brand',
      costNote: 'Ditanggung cabang (perawatan rutin AC)',
      beforePhoto: {
        src: '../../../assets/images/ticket-ac-before.jpg',
        badge: 'Sebelum • Hari ini 09:45 WIB',
        caption: 'Unit AC split Kamar 102 kurang dingin karena tumpukan debu tebal pada kedua filter indoor, aliran udara terhambat di sisi evaporator atas, dan kisi-kisi perlu pencucian menyeluruh serta pengecekan tekanan freon.'
      },
      afterPhoto: null,
      afterPendingText: 'Foto hasil pengerjaan diunggah teknisi setelah servis pukul 14:00 WIB.',
      steps: [
        { state: 'done', title: 'Laporan Diterima', time: 'Hari ini, 09:45 WIB', desc: 'Rina Novita melaporkan hembusan AC Kamar 102 kurang dingin.' },
        { state: 'done', title: 'Caretaker Ditugaskan', time: 'Hari ini, 10:02 WIB', desc: 'Pak Joko memeriksa unit dan memanggil teknisi cuci AC resmi cabang.' },
        { state: 'active', title: 'Pengerjaan Teknisi Terjadwal', time: 'Pukul 14:00 WIB', desc: 'Cuci evaporator, pengecekan tekanan freon, dan foto sebelum/sesudah.' },
        { state: 'pending', title: 'Konfirmasi Selesai', time: 'Menunggu konfirmasi', desc: 'Klik "Konfirmasi Selesai" di bawah setelah AC kembali sejuk.' }
      ],
      messages: [
        { dir: 'outgoing', sender: 'Rina Novita (Anda)', time: '09:45 WIB', text: 'Pagi Pak Joko, AC di Kamar 102 sejak semalam anginnya terasa kurang dingin meskipun suhu sudah disetel 18°C.' },
        { dir: 'incoming', sender: 'Pak Joko (Penjaga Kos)', time: '10:02 WIB', text: 'Baik Mbak Rina, sudah saya cek bagian dalam cover depan dan filternya memang agak tebal berdebu.' },
        { dir: 'incoming', sender: 'Pak Joko (Penjaga Kos)', time: '10:04 WIB', text: 'Saya sudah hubungi teknisi AC resmi cabang, terjadwal masuk pukul 14:00 WIB hari ini ya.' },
        { dir: 'outgoing', sender: 'Rina Novita (Anda)', time: '10:08 WIB', text: 'Siap Pak Joko, pukul 14:00 WIB saya kebetulan ada di kamar. Apakah perlu saya siapkan akses atau pindahkan meja kerja di bawah AC?' },
        { dir: 'incoming', sender: 'Pak Joko (Penjaga Kos)', time: '10:12 WIB', text: 'Tidak perlu repot Mbak, nanti saya bawa terpal pelindung khusus supaya air cucian tidak menetes ke meja maupun kasur.' },
        { dir: 'outgoing', sender: 'Rina Novita (Anda)', time: '10:15 WIB', text: 'Oke terima kasih banyak Pak. Sekalian tolong dicek tekanan freonnya ya takutnya ada kebocoran halus.' },
        { dir: 'incoming', sender: 'Pak Joko (Penjaga Kos)', time: '10:18 WIB', text: 'Siap Mbak Rina, sudah saya catatkan ke teknisi untuk cek tekanan freon sekaligus foto sebelum dan sesudah pembersihan.' }
      ]
    },
    'TK-198': {
      id: 'TK-198',
      title: '#TK-198 • Keran Wastafel Rembes',
      meta: 'Diselesaikan Pak Joko • Selesai dalam 3j 10m',
      category: 'Air',
      iconType: 'water',
      priority: 'normal',
      priorityLabel: 'Normal',
      priorityClass: 'badge-neutral',
      dashTask: 'Diselesaikan Pak Joko • 18 Nov 2026',
      slaLabel: 'Selesai',
      waPhone: '6281234567890',
      waAssignee: 'Pak Joko',
      status: 'done',
      badgeText: 'Selesai',
      badgeClass: 'badge-neutral',
      costNote: 'Material Rp 18.000 ditanggung cabang',
      closedTitle: 'Tiket selesai pada 18 Nov 2026 • 11:40 WIB',
      closedDesc: 'Perbaikan selesai dalam 3j 10m dengan bukti foto sebelum/sesudah dan struk material cabang.',
      beforePhoto: {
        src: '../../../assets/images/ticket-faucet-before.jpg',
        badge: 'Sebelum • 18 Nov 08:30 WIB',
        caption: 'Rembesan halus pada sambungan selang fleksibel bawah wastafel Kamar 102.'
      },
      afterPhoto: {
        src: '../../../assets/images/ticket-faucet-after.jpg',
        badge: 'Sesudah • 18 Nov 11:35 WIB',
        caption: 'Seal karet diganti baru, sambungan kering dan diuji aliran penuh bebas bocor.'
      },
      steps: [
        { state: 'done', title: 'Laporan Diterima', time: '18 Nov, 08:30 WIB', desc: 'Rembesan halus pada sambungan selang fleksibel wastafel.' },
        { state: 'done', title: 'Caretaker Ditugaskan', time: '18 Nov, 08:45 WIB', desc: 'Pak Joko menyiapkan seal karet baru dan kunci pipa.' },
        { state: 'done', title: 'Perbaikan & Lampiran Struk', time: '18 Nov, 11:20 WIB', desc: 'Penggantian seal karet (Struk material Rp 18.000 ditanggung cabang).' },
        { state: 'done', title: 'Selesai & Dikonfirmasi', time: '18 Nov, 11:40 WIB', desc: 'Aliran wastafel normal dan bebas bocor.' }
      ],
      messages: [
        { dir: 'outgoing', sender: 'Rina Novita (Anda)', time: '18 Nov, 08:30 WIB', text: 'Pak Joko, bagian bawah wastafel agak menetes air ketika keran dibuka.' },
        { dir: 'incoming', sender: 'Pak Joko (Penjaga Kos)', time: '18 Nov, 11:35 WIB', text: 'Sudah selesai saya ganti karet seal-nya ya Mbak Rina, silakan dicek kembali.' }
      ]
    },
    'TK-175': {
      id: 'TK-175',
      title: '#TK-175 • Sinyal Wi-Fi Lantai 1',
      meta: 'Diselesaikan Budi Santoso (Manajer Cabang) • 04 Nov 2026',
      category: 'WiFi',
      iconType: 'wifi',
      priority: 'normal',
      priorityLabel: 'Normal',
      priorityClass: 'badge-neutral',
      dashTask: 'Diselesaikan Budi Santoso • 04 Nov 2026',
      slaLabel: 'Selesai',
      waPhone: '6281122334455',
      waAssignee: 'Budi Santoso',
      status: 'done',
      badgeText: 'Selesai',
      badgeClass: 'badge-neutral',
      costNote: 'Optimasi internal cabang (Rp 0)',
      closedTitle: 'Tiket selesai pada 04 Nov 2026 • 20:15 WIB',
      closedDesc: 'Uji kecepatan Wi-Fi Lantai 1 stabil 45 Mbps setelah penyesuaian kanal repeater koridor.',
      beforePhoto: null,
      beforeEmptyText: 'Keluhan jaringan Wi-Fi tanpa lampiran foto fisik.',
      afterPhoto: null,
      afterEmptyText: 'Verifikasi kecepatan 45 Mbps tercatat oleh Manajer Cabang.',
      steps: [
        { state: 'done', title: 'Laporan Diterima', time: '04 Nov, 19:10 WIB', desc: 'Koneksi Wi-Fi di sudut Kamar 102 sempat melambat malam hari.' },
        { state: 'done', title: 'Pemeriksaan Jaringan', time: '04 Nov, 19:40 WIB', desc: 'Pengaturan ulang saluran kanal router Lantai 1 dan repeater koridor.' },
        { state: 'done', title: 'Uji Kecepatan Stabil', time: '04 Nov, 20:05 WIB', desc: 'Kecepatan stabil 45 Mbps di seluruh kamar Lantai 1.' },
        { state: 'done', title: 'Tiket Ditutup', time: '04 Nov, 20:15 WIB', desc: 'Ditandai selesai.' }
      ],
      messages: [
        { dir: 'outgoing', sender: 'Rina Novita (Anda)', time: '04 Nov, 19:10 WIB', text: 'Sore Pak, Wi-Fi lantai 1 agak putus-nyambung untuk panggilan video kerja.' },
        { dir: 'incoming', sender: 'Budi Santoso (Manajer Cabang)', time: '04 Nov, 20:10 WIB', text: 'Repeater koridor Lantai 1 sudah kami optimalkan ulang. Silakan dicoba kembali ya Mbak Rina.' }
      ]
    },
    'TK-162': {
      id: 'TK-162',
      title: '#TK-162 • Lampu Kamar Mandi Redup',
      meta: 'Diselesaikan Pak Joko • 29 Okt 2026',
      category: 'Listrik',
      iconType: 'electric',
      priority: 'normal',
      priorityLabel: 'Normal',
      priorityClass: 'badge-neutral',
      dashTask: 'Diselesaikan Pak Joko • 29 Okt 2026',
      slaLabel: 'Selesai',
      waPhone: '6281234567890',
      waAssignee: 'Pak Joko',
      status: 'done',
      badgeText: 'Selesai',
      badgeClass: 'badge-neutral',
      costNote: 'Bohlam LED 12W Rp 28.000 ditanggung cabang',
      closedTitle: 'Tiket selesai pada 29 Okt 2026 • 16:20 WIB',
      closedDesc: 'Penggantian bohlam LED 12W putih terang selesai dalam 1j 40m.',
      beforePhoto: null,
      beforeEmptyText: 'Laporan lampu berkedip cepat ditangani langsung pada hari yang sama.',
      afterPhoto: null,
      afterEmptyText: 'Pencahayaan kamar mandi normal kembali dengan bohlam LED 12W baru.',
      steps: [
        { state: 'done', title: 'Laporan Diterima', time: '29 Okt, 14:40 WIB', desc: 'Lampu plafon kamar mandi mulai redup dan berkedip saat dinyalakan.' },
        { state: 'done', title: 'Caretaker Ditugaskan', time: '29 Okt, 15:00 WIB', desc: 'Pak Joko membawa stok bohlam LED 12W cadangan cabang.' },
        { state: 'done', title: 'Penggantian Bohlam', time: '29 Okt, 16:05 WIB', desc: 'Bohlam lama diganti LED 12W baru dan fitting dibersihkan.' },
        { state: 'done', title: 'Selesai & Dikonfirmasi', time: '29 Okt, 16:20 WIB', desc: 'Lampu menyala terang stabil tanpa kedipan.' }
      ],
      messages: [
        { dir: 'outgoing', sender: 'Rina Novita (Anda)', time: '29 Okt, 14:40 WIB', text: 'Pak Joko, lampu kamar mandi Kamar 102 mulai redup dan berkedip sejak pagi.' },
        { dir: 'incoming', sender: 'Pak Joko (Penjaga Kos)', time: '29 Okt, 16:10 WIB', text: 'Sudah saya ganti bohlam LED 12W baru ya Mbak Rina, sekarang sudah terang kembali.' }
      ]
    },
    'TK-149': {
      id: 'TK-149',
      title: '#TK-149 • Kunci Pintu Kamar Seret',
      meta: 'Diselesaikan Pak Joko • 14 Okt 2026',
      category: 'Umum',
      iconType: 'wrench',
      priority: 'normal',
      priorityLabel: 'Normal',
      priorityClass: 'badge-neutral',
      dashTask: 'Diselesaikan Pak Joko • 14 Okt 2026',
      slaLabel: 'Selesai',
      waPhone: '6281234567890',
      waAssignee: 'Pak Joko',
      status: 'done',
      badgeText: 'Selesai',
      badgeClass: 'badge-neutral',
      costNote: 'Perawatan kunci internal cabang (Rp 0)',
      closedTitle: 'Tiket selesai pada 14 Okt 2026 • 13:15 WIB',
      closedDesc: 'Silinder kunci #K-102A dilumasi dan plat kait pintu disetel ulang.',
      beforePhoto: null,
      beforeEmptyText: 'Keluhan mekanik kunci pintu kamar tanpa lampiran foto.',
      afterPhoto: null,
      afterEmptyText: 'Uji buka-tutup kunci #K-102A dan smartcard RFID berjalan mulus.',
      steps: [
        { state: 'done', title: 'Laporan Diterima', time: '14 Okt, 11:00 WIB', desc: 'Anak kunci #K-102A terasa agak seret saat diputar dari luar.' },
        { state: 'done', title: 'Caretaker Ditugaskan', time: '14 Okt, 11:30 WIB', desc: 'Pak Joko memeriksa keselarasan plat kait kusen pintu.' },
        { state: 'done', title: 'Penyetelan & Pelumasan', time: '14 Okt, 13:00 WIB', desc: 'Silinder dilumasi pelumas kering dan sekrup plat kait dirapatkan.' },
        { state: 'done', title: 'Selesai & Dikonfirmasi', time: '14 Okt, 13:15 WIB', desc: 'Putaran kunci kembali ringan dan pintu mengunci rapat.' }
      ],
      messages: [
        { dir: 'outgoing', sender: 'Rina Novita (Anda)', time: '14 Okt, 11:00 WIB', text: 'Pak Joko, kunci pintu Kamar 102 agak seret waktu diputar dari luar.' },
        { dir: 'incoming', sender: 'Pak Joko (Penjaga Kos)', time: '14 Okt, 13:10 WIB', text: 'Sudah saya setel ulang plat kait dan lumasi silinder kuncinya ya Mbak Rina, sekarang sudah lancar.' }
      ]
    }
  };

  const PARKING_SLOTS = [
    { slot: 'M-04', type: 'Motor', model: 'Honda Vario 125', plate: 'B 4821 SYZ', fee: 50000 }
  ];
  const ACTIVE_ADDONS = [
    { name: 'Paket Laundry Reguler', shortLabel: 'Laundry', shortVal: 'Reguler', fee: 100000 }
  ];
  const DECLARED_APPLIANCES = [
    { name: 'Dispenser Mini', fee: 0, note: 'Termasuk Kamar' }
  ];
  const BASE_ROOM_RENT = 1850000;
  const SUBMETER_DEC_FEE = 255000;

  const formatCompactIdr = (num) => {
    const val = Number(num || 0);
    if (val >= 1000000) {
      return `Rp ${(val / 1000000).toLocaleString('id-ID', { maximumFractionDigits: 2 })} Jt`;
    }
    if (val >= 1000) {
      return `Rp ${(val / 1000).toLocaleString('id-ID', { maximumFractionDigits: 1 })} Rb`;
    }
    return `Rp ${val.toLocaleString('id-ID')}`;
  };

  const getAddonsSummary = (addons = ACTIVE_ADDONS, appliances = DECLARED_APPLIANCES) => {
    const addonList = Array.isArray(addons) ? addons : [];
    const applianceList = Array.isArray(appliances) ? appliances : [];
    const paidItems = [
      ...addonList,
      ...applianceList.filter(a => Number(a.fee || 0) > 0)
    ];
    const totalFee = paidItems.reduce((sum, item) => sum + Number(item.fee || 0), 0);
    const shortTitle = paidItems.length === 0
      ? 'Tanpa Add-On'
      : paidItems.map(item => item.shortLabel || item.name).join(' + ');
    const invoiceItems = paidItems.map(item => ({
      label: item.name,
      val: `Rp ${Number(item.fee || 0).toLocaleString('id-ID')}`
    }));
    const searchKeywords = paidItems
      .map(item => String(item.shortLabel || item.name).toLowerCase())
      .join(' ');
    return { addonList, applianceList, paidItems, totalFee, shortTitle, invoiceItems, searchKeywords };
  };

  const getParkingSummary = (slots = PARKING_SLOTS) => {
    const list = Array.isArray(slots) ? slots : [];
    const addonSummary = getAddonsSummary();
    const totalFee = list.reduce((sum, s) => sum + Number(s.fee || 0), 0);
    const addonTotal = totalFee + addonSummary.totalFee;
    const count = list.length;
    const slotCodes = list.map(s => s.slot).join(', ');
    const shortSlotLabel = count === 0
      ? 'Tanpa Parkir'
      : (count === 1 ? `Parkir ${list[0].type} ${list[0].slot}` : `Parkir ${slotCodes}`);
    const clauseText = count === 0
      ? 'tanpa alokasi slot parkir'
      : (count === 1
        ? `parkir ${list[0].type} ${list[0].slot} (${list[0].plate})`
        : `${count} slot parkir (${list.map(s => `${s.type} ${s.slot} • ${s.plate}`).join(', ')})`);
    const invoiceItems = list.map(s => ({
      label: `Parkir ${s.type} • Slot ${s.slot}`,
      val: `Rp ${Number(s.fee || 0).toLocaleString('id-ID')}`
    }));
    const stickerCodes = list.map(s => `#${s.slot}`).join(', ');
    const returnItemsText = count === 0
      ? 'kunci #K-102A serta RFID #884120'
      : `kunci #K-102A, RFID #884120, serta stiker parkir ${stickerCodes}`;
    return { list, count, totalFee, addonTotal, addonSummary, slotCodes, stickerCodes, shortSlotLabel, clauseText, returnItemsText, invoiceItems };
  };

  const syncHandoverAccessCode = (isPrepaid = false, slots = PARKING_SLOTS) => {
    const el = document.getElementById('contract-handover-access-code');
    const accessDescEl = document.getElementById('handover-asset-access-desc');
    const { count, stickerCodes } = getParkingSummary(slots);
    if (el) {
      const stickerPart = count > 0 ? ` • Stiker ${stickerCodes}` : '';
      const meterPart = isPrepaid ? 'Token #4412-0988-12 (50,0 kWh)' : 'Meter Awal 120 kWh';
      el.textContent = `Kunci #K-102A • RFID #884120${stickerPart} • ${meterPart}`;
    }
    if (accessDescEl) {
      accessDescEl.textContent = count > 0
        ? `Lengkap • Stiker ${stickerCodes} aktif`
        : 'Lengkap • Kunci & RFID aktif';
    }
  };

  const renderKvLines = (el, lines, emptyText) => {
    if (!el) return;
    el.textContent = '';
    if (!lines.length) {
      el.textContent = emptyText;
      return;
    }
    if (lines.length === 1) {
      el.textContent = lines[0];
      return;
    }
    const stack = document.createElement('span');
    stack.className = 'kv-stack-val';
    lines.forEach(line => {
      const row = document.createElement('span');
      row.textContent = line;
      stack.appendChild(row);
    });
    el.appendChild(stack);
  };

  const renderKvRowList = (container, rows) => {
    if (!container) return;
    container.textContent = '';
    rows.forEach(item => {
      const row = document.createElement('div');
      row.className = 'card-kv-row';
      const lbl = document.createElement('span');
      lbl.className = 'card-kv-label';
      lbl.textContent = item.label;
      const val = document.createElement('span');
      val.className = 'card-kv-val tabular';
      val.textContent = item.val;
      row.append(lbl, val);
      container.appendChild(row);
    });
  };

  function setBadge(el, text, cls) {
    if (!el) return;
    el.className = `badge ${cls} badge-sm`;
    el.textContent = '';
    const dot = document.createElement('span');
    dot.className = 'badge-dot';
    el.appendChild(dot);
    el.appendChild(document.createTextNode(text));
  }

  const syncDashboardParking = (slots = PARKING_SLOTS, terminated = false) => {
    const summary = getParkingSummary(slots);
    const { list, count, totalFee, addonTotal, addonSummary, slotCodes, shortSlotLabel, clauseText } = summary;
    const labelEl = document.getElementById('dash-bento-park-label');
    const valEl = document.getElementById('dash-bento-park-val');
    const subEl = document.getElementById('dash-bento-park-sub');
    const dashAddonLabel = document.getElementById('dash-bento-addon-label');
    const dashAddonVal = document.getElementById('dash-bento-addon-val');
    const profSlotsEl = document.getElementById('prof-park-slots');
    const profFeeEl = document.getElementById('prof-park-fee');
    const profAddonsEl = document.getElementById('prof-addons-list');
    const profAppliancesEl = document.getElementById('prof-appliances-list');
    const contractBentoVal = document.getElementById('contract-bento-addon-val');
    const contractBentoSub = document.getElementById('contract-bento-addon-sub');
    const contractParkVal = document.getElementById('contract-park-slots-val');
    const contractAddonsVal = document.getElementById('contract-addons-val');
    const renewalAddonsLabel = document.getElementById('renewal-addons-label');

    if (count === 0) {
      if (labelEl) labelEl.textContent = 'Parkir';
      if (valEl) valEl.textContent = 'Tidak Ada';
      if (subEl) subEl.textContent = 'Tanpa slot';
    } else if (count === 1) {
      const item = list[0];
      if (labelEl) labelEl.textContent = 'Parkir';
      if (valEl) valEl.textContent = `Slot ${item.slot}`;
      if (subEl) subEl.textContent = terminated ? 'Nonaktif • Berakhir' : `${item.type} • ${item.plate}`;
    } else {
      if (labelEl) labelEl.textContent = `Parkir (${count})`;
      if (valEl) valEl.textContent = `${count} Slot Aktif`;
      if (subEl) subEl.textContent = terminated ? 'Nonaktif • Berakhir' : slotCodes;
    }

    if (dashAddonLabel) {
      dashAddonLabel.textContent = addonSummary.paidItems.length === 1
        ? (addonSummary.paidItems[0].shortLabel || 'Add-On')
        : (addonSummary.paidItems.length === 0 ? 'Add-On' : `Add-On (${addonSummary.paidItems.length})`);
    }
    if (dashAddonVal) {
      dashAddonVal.textContent = addonSummary.paidItems.length === 0
        ? 'Tidak Ada'
        : (addonSummary.paidItems.length === 1
          ? (addonSummary.paidItems[0].shortVal || formatCompactIdr(addonSummary.totalFee))
          : formatCompactIdr(addonSummary.totalFee));
    }

    renderKvLines(
      profSlotsEl,
      list.map(s => `${s.model || s.type} (${s.plate}) • Slot ${s.slot}`),
      'Tidak ada slot parkir terdaftar'
    );
    if (profFeeEl) {
      profFeeEl.textContent = `Rp ${totalFee.toLocaleString('id-ID')} / bulan`;
    }
    renderKvLines(
      profAddonsEl,
      addonSummary.addonList.map(a => `${a.name} (Rp ${Number(a.fee || 0).toLocaleString('id-ID')} / bulan)`),
      'Tidak ada layanan add-on aktif'
    );
    renderKvLines(
      profAppliancesEl,
      addonSummary.applianceList.map(a => `${a.name} (Rp ${Number(a.fee || 0).toLocaleString('id-ID')}${a.note ? ` — ${a.note}` : ' / bulan'})`),
      'Tidak ada deklarasi alat elektronik tambahan'
    );

    const hasPaidAddons = addonSummary.paidItems.length > 0;
    const contractAddonSummarySub = count === 0
      ? (hasPaidAddons ? addonSummary.shortTitle : 'Tanpa Layanan')
      : (hasPaidAddons
        ? `${count === 1 ? 'Parkir' : `Parkir (${count})`} + ${addonSummary.shortTitle}`
        : (count === 1 ? 'Parkir Aktif' : `Parkir (${count} Slot)`));

    if (contractBentoVal) contractBentoVal.textContent = formatCompactIdr(addonTotal);
    if (contractBentoSub) contractBentoSub.textContent = contractAddonSummarySub;

    const profServicesBadge = document.getElementById('prof-services-total-badge');
    if (profServicesBadge) {
      if (terminated) {
        setBadge(profServicesBadge, 'Nonaktif', 'badge-error');
      } else {
        setBadge(
          profServicesBadge,
          addonTotal > 0 ? `${formatCompactIdr(addonTotal)}/bln` : 'Rp 0/bln',
          'badge-neutral'
        );
      }
      profServicesBadge.classList.add('tabular');
    }

    renderKvLines(
      contractParkVal,
      list.map(s => `${s.type} • ${s.model || s.type} (${s.plate}) • Slot ${s.slot} (Rp ${Number(s.fee || 0).toLocaleString('id-ID')}/bln)`),
      'Tidak ada slot parkir (Rp 0/bln)'
    );
    renderKvLines(
      contractAddonsVal,
      addonSummary.paidItems.map(a => `${a.name} (Rp ${Number(a.fee || 0).toLocaleString('id-ID')}/bln)`),
      'Tidak ada add-on berbayar (Rp 0/bln)'
    );
    const appTitleEl = document.getElementById('handover-asset-appliance-title');
    const appDescEl = document.getElementById('handover-asset-appliance-desc');
    if (appTitleEl) {
      appTitleEl.textContent = addonSummary.applianceList.length === 0
        ? 'Elektronik Tambahan'
        : (addonSummary.applianceList.length === 1
          ? `${addonSummary.applianceList[0].name} (Kamar)`
          : `${addonSummary.applianceList.length} Alat Elektronik`);
    }
    if (appDescEl) {
      appDescEl.textContent = addonSummary.applianceList.length === 0
        ? 'Tidak ada deklarasi tambahan'
        : 'Baik • Sesuai deklarasi awal';
    }
    syncHandoverAccessCode(typeof meterMode !== 'undefined' && meterMode === 'prepaid', list);

    const addonTitleDetail = count === 0
      ? (hasPaidAddons ? addonSummary.shortTitle : 'Tanpa Add-On')
      : (hasPaidAddons ? `${shortSlotLabel} & ${addonSummary.shortTitle}` : shortSlotLabel);
    if (renewalAddonsLabel) {
      renewalAddonsLabel.textContent = addonTotal === 0
        ? 'Tidak ada layanan rutin tambahan aktif (+Rp 0/bln)'
        : `Lanjutkan layanan rutin aktif (${addonTitleDetail} • +Rp ${addonTotal.toLocaleString('id-ID')}/bln)`;
    }
  };

  const syncDashboardNotices = () => {
    const stack = document.getElementById('dash-notice-stack');
    const badge = document.getElementById('dash-notice-count-badge');
    if (!stack || !badge) return;
    const count = stack.querySelectorAll('.notice-card').length;
    badge.textContent = `Cilandak • ${count} Info`;
  };

  syncDashboardParking();
  syncDashboardNotices();

  const svgNs = 'http://www.w3.org/2000/svg';
  const views = Array.from(root.querySelectorAll('[data-tenant-view]'));
  const navTriggers = Array.from(root.querySelectorAll('[data-tenant-nav]'));
  const desktopNavPills = Array.from(root.querySelectorAll('.nav-pill-group .nav-pill'));
  const drawerItems = Array.from(root.querySelectorAll('.nav-mobile-drawer-item'));
  const mobileDrawer = document.getElementById('tenant-mobile-drawer');
  const mobileToggle = root.querySelector('[data-nav-mobile-toggle]');
  const headingEl = document.getElementById('tenant-page-heading');
  const headerBarEl = document.getElementById('tenant-header-bar');
  const leaseModeBtns = Array.from(root.querySelectorAll('[data-tenant-lease-mode]'));
  const meterModeBtns = Array.from(root.querySelectorAll('[data-tenant-meter-mode]'));
  const terminatedBanner = document.getElementById('tenant-terminated-banner');
  const contractStatusBadge = document.getElementById('tenant-contract-status-badge');
  const simContractBadge = document.getElementById('tenant-sim-contract-badge');
  const dashWifiBadge = document.getElementById('dash-wifi-badge');
  const contractStatusPill = document.getElementById('contract-status-pill');

  const formatIdr = (num) => `Rp ${Number(num || 0).toLocaleString('id-ID')}`;

  const toIndonesianWords = (amount) => {
    const n = Math.floor(Math.abs(Number(amount) || 0));
    if (n === 0) return 'Nol rupiah';
    const units = ['', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'delapan', 'sembilan', 'sepuluh', 'sebelas'];
    const convert = (val) => {
      if (val < 12) return units[val];
      if (val < 20) return `${units[val - 10]} belas`;
      if (val < 100) return `${units[Math.floor(val / 10)]} puluh${val % 10 ? ` ${convert(val % 10)}` : ''}`;
      if (val < 200) return `seratus${val % 100 ? ` ${convert(val % 100)}` : ''}`;
      if (val < 1000) return `${units[Math.floor(val / 100)]} ratus${val % 100 ? ` ${convert(val % 100)}` : ''}`;
      if (val < 2000) return `seribu${val % 1000 ? ` ${convert(val % 1000)}` : ''}`;
      if (val < 1000000) return `${convert(Math.floor(val / 1000))} ribu${val % 1000 ? ` ${convert(val % 1000)}` : ''}`;
      if (val < 1000000000) return `${convert(Math.floor(val / 1000000))} juta${val % 1000000 ? ` ${convert(val % 1000000)}` : ''}`;
      return `${convert(Math.floor(val / 1000000000))} miliar${val % 1000000000 ? ` ${convert(val % 1000000000)}` : ''}`;
    };
    const words = convert(n).replace(/\s+/g, ' ').trim();
    return `${words.charAt(0).toUpperCase()}${words.slice(1)} rupiah`;
  };

  const getPeriodRangeLabel = (periodStr) => {
    const monthMap = {
      januari: { idx: 0, abbr: 'Jan' },
      februari: { idx: 1, abbr: 'Feb' },
      maret: { idx: 2, abbr: 'Mar' },
      april: { idx: 3, abbr: 'Apr' },
      mei: { idx: 4, abbr: 'Mei' },
      juni: { idx: 5, abbr: 'Jun' },
      juli: { idx: 6, abbr: 'Jul' },
      agustus: { idx: 7, abbr: 'Agu' },
      september: { idx: 8, abbr: 'Sep' },
      oktober: { idx: 9, abbr: 'Okt' },
      november: { idx: 10, abbr: 'Nov' },
      desember: { idx: 11, abbr: 'Des' }
    };
    const parts = String(periodStr || '').trim().split(/\s+/);
    const info = monthMap[(parts[0] || '').toLowerCase()];
    const yr = Number(parts[1]);
    if (!info || !Number.isFinite(yr)) return periodStr;
    const lastDay = new Date(yr, info.idx + 1, 0).getDate();
    const suffix = parts.slice(2).join(' ');
    return `01–${String(lastDay).padStart(2, '0')} ${info.abbr} ${yr}${suffix ? ` ${suffix}` : ''}`;
  };

  const renderReceiptQrPattern = (svgEl, seedStr) => {
    if (!svgEl) return;
    const ns = 'http://www.w3.org/2000/svg';
    svgEl.textContent = '';

    const bg = document.createElementNS(ns, 'rect');
    bg.setAttribute('width', '21');
    bg.setAttribute('height', '21');
    bg.setAttribute('fill', '#FFFFFF');

    const finder = document.createElementNS(ns, 'path');
    finder.setAttribute('fill', '#0F172A');
    finder.setAttribute('d', 'M0 0h7v7H0V0zm1 1v5h5V1H1zm1 1h3v3H2V2zM14 0h7v7h-7V0zm1 1v5h5V1h-5zm1 1h3v3h-3V2zM0 14h7v7H0v-7zm1 1v5h5v-5H1zm1 1h3v3H2v-3z');

    let hash = 2166136261;
    const seed = String(seedStr || 'RK-VRF');
    for (let i = 0; i < seed.length; i++) {
      hash ^= seed.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }

    let pathD = '';
    for (let y = 0; y < 21; y++) {
      for (let x = 0; x < 21; x++) {
        const inTopLeft = x < 8 && y < 8;
        const inTopRight = x >= 13 && y < 8;
        const inBottomLeft = x < 8 && y >= 13;
        const inCenter = x >= 8 && x <= 12 && y >= 8 && y <= 12;
        if (inTopLeft || inTopRight || inBottomLeft || inCenter) continue;

        hash ^= (x * 31 + y * 17);
        hash = Math.imul(hash, 16777619);
        if ((hash >>> 0) % 11 < 5) {
          pathD += `M${x} ${y}h1v1h-1z`;
        }
      }
    }

    const modules = document.createElementNS(ns, 'path');
    modules.setAttribute('fill', '#0F172A');
    modules.setAttribute('d', pathD);

    const centerBg = document.createElementNS(ns, 'rect');
    centerBg.setAttribute('x', '8');
    centerBg.setAttribute('y', '8');
    centerBg.setAttribute('width', '5');
    centerBg.setAttribute('height', '5');
    centerBg.setAttribute('rx', '1');
    centerBg.setAttribute('fill', '#FFFFFF');

    const centerDot = document.createElementNS(ns, 'rect');
    centerDot.setAttribute('x', '9');
    centerDot.setAttribute('y', '9');
    centerDot.setAttribute('width', '3');
    centerDot.setAttribute('height', '3');
    centerDot.setAttribute('rx', '0.6');
    centerDot.setAttribute('fill', '#EA580C');

    svgEl.append(bg, finder, modules, centerBg, centerDot);
  };

  const closeOverlaysForNav = () => {
    if (mobileDrawer && !mobileDrawer.hidden) {
      mobileDrawer.hidden = true;
      if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
    }
    root.querySelectorAll('.popover-menu-wrapper.is-open').forEach(openMenu => {
      if (typeof openMenu._closeMenu === 'function') {
        openMenu._closeMenu(false);
      } else {
        openMenu.classList.remove('is-open');
        const trig = openMenu.querySelector('[data-popover-menu-trigger]');
        if (trig) trig.setAttribute('aria-expanded', 'false');
      }
    });
    root.querySelectorAll('.notif-popover-wrap.is-open').forEach(openNotif => {
      if (typeof openNotif._closeNotif === 'function') {
        openNotif._closeNotif(false);
      } else {
        openNotif.classList.remove('is-open', 'is-flip-left');
        const trig = openNotif.querySelector('[data-notif-popover-trigger]');
        const pop = openNotif.querySelector('.notif-popover');
        if (trig) trig.setAttribute('aria-expanded', 'false');
        if (pop) pop.hidden = true;
      }
    });
  };

  const switchTenantView = (viewName, focusHeading = true) => {
    const meta = VIEW_META[viewName] || VIEW_META.dashboard;
    views.forEach(sec => {
      sec.hidden = sec.getAttribute('data-tenant-view') !== viewName;
    });

    desktopNavPills.forEach(pill => {
      const match = Boolean(meta.navKey && pill.getAttribute('data-tenant-nav') === meta.navKey);
      pill.classList.toggle('active', match);
      pill.setAttribute('aria-current', match ? 'page' : 'false');
      pill.setAttribute('tabindex', match ? '0' : (!meta.navKey && pill.getAttribute('data-tenant-nav') === 'dashboard' ? '0' : '-1'));
    });

    drawerItems.forEach(item => {
      const targetKey = item.getAttribute('data-tenant-nav');
      const match = targetKey === viewName || (meta.navKey && targetKey === meta.navKey);
      item.classList.toggle('active', Boolean(match));
      item.setAttribute('aria-current', match ? 'page' : 'false');
    });

    const isCleanView = Boolean(meta);
    document.title = meta.title;
    if (headerBarEl) headerBarEl.classList.toggle('is-dashboard-clean', isCleanView);
    if (headingEl) headingEl.textContent = meta.heading;
    closeOverlaysForNav();

    if (focusHeading && headingEl && !isCleanView) {
      headingEl.focus({ preventScroll: true });
    }
    if (viewName === 'tickets') {
      setTimeout(syncTicketStripLayout, 0);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  navTriggers.forEach(el => {
    el.addEventListener('click', (e) => {
      if (el.tagName === 'A') e.preventDefault();
      const targetView = el.getAttribute('data-tenant-nav');
      if (targetView && VIEW_META[targetView]) {
        switchTenantView(targetView, true);
      }
    });
  });

  // 1. Active vs Terminated Lease Access Guard (F-17)
  const syncLeaseState = () => {
    if (terminatedBanner) terminatedBanner.hidden = !isLeaseTerminated;
    setBadge(
      contractStatusBadge,
      isLeaseTerminated ? 'Kontrak Berakhir' : 'Kontrak Aktif',
      isLeaseTerminated ? 'badge-error' : 'badge-brand'
    );
    setBadge(
      simContractBadge,
      isLeaseTerminated ? 'Kontrak Berakhir' : 'Kontrak Aktif',
      isLeaseTerminated ? 'badge-error' : 'badge-brand'
    );
    setBadge(
      contractStatusPill,
      isLeaseTerminated ? 'Berakhir' : 'Aktif',
      isLeaseTerminated ? 'badge-error' : 'badge-brand'
    );
    setBadge(
      dashWifiBadge,
      isLeaseTerminated ? 'Nonaktif' : 'Aktif',
      isLeaseTerminated ? 'badge-error' : 'badge-brand'
    );
    const modalContractStatusBadge = document.getElementById('modal-contract-status-badge');
    if (modalContractStatusBadge) {
      const scanRec = getContractScanRecord();
      modalContractStatusBadge.textContent = isLeaseTerminated
        ? 'BERAKHIR'
        : (scanRec.status === 'uploaded' ? 'SCAN SAH' : 'MENUNGGU SCAN');
      modalContractStatusBadge.className = `badge ${isLeaseTerminated ? 'badge-error' : (scanRec.status === 'uploaded' ? 'badge-brand' : 'badge-neutral')} badge-sm`;
    }

    const kpiContractSub = document.getElementById('kpi-contract-sub');
    const kpiContractVal = document.getElementById('kpi-contract-val');
    const kpiContractBadge = document.getElementById('kpi-contract-badge');
    const kpiContractBars = document.getElementById('kpi-contract-bars');
    if (kpiContractSub) kpiContractSub.textContent = isLeaseTerminated ? 'Masa sewa telah berakhir' : 'Selesai 31 Jan 2027';
    if (kpiContractVal) kpiContractVal.textContent = isLeaseTerminated ? '12' : '10';
    if (kpiContractBadge) {
      setBadge(kpiContractBadge, isLeaseTerminated ? 'Berakhir' : 'Sisa 2 Bln', isLeaseTerminated ? 'badge-error' : 'badge-neutral');
      kpiContractBadge.classList.add('tabular');
    }
    if (kpiContractBars) {
      const activeMonths = isLeaseTerminated ? 12 : 10;
      kpiContractBars.setAttribute('aria-label', `Masa kontrak berjalan ${activeMonths} dari 12 bulan`);
      kpiContractBars.querySelectorAll('.kpi-seg-pill').forEach((pill, idx) => {
        const filled = idx < activeMonths;
        pill.classList.toggle('is-filled', filled);
        pill.classList.toggle('is-dark', filled);
      });
    }

    const contractBentoVal = document.getElementById('contract-bento-progress-val');
    const contractBentoSub = document.getElementById('contract-bento-progress-sub');
    const contractTimelineBadge = document.getElementById('contract-timeline-badge');
    const contractProgressBars = document.getElementById('contract-progress-bars');
    if (contractBentoVal) contractBentoVal.textContent = isLeaseTerminated ? '12 / 12 Bln' : '10 / 12 Bln';
    if (contractBentoSub) contractBentoSub.textContent = isLeaseTerminated ? 'Kontrak selesai' : 'Sisa 2 bulan';
    if (contractTimelineBadge) {
      setBadge(
        contractTimelineBadge,
        isLeaseTerminated ? 'Selesai • 12/12 Bulan' : '10 Bulan Terjalan • Sisa 2 Bln',
        isLeaseTerminated ? 'badge-error' : 'badge-neutral'
      );
      contractTimelineBadge.classList.add('tabular');
    }
    const contractCompareEl = document.getElementById('contract-checkout-compare-status');
    if (contractCompareEl) {
      contractCompareEl.textContent = isLeaseTerminated
        ? 'Check-Out Selesai • 0 Kerusakan (Deposit Rp 1.850.000 Utuh)'
        : 'Menunggu Jadwal Check-Out • 6 Foto Awal Siap';
    }
    if (contractProgressBars) {
      const activeMonths = isLeaseTerminated ? 12 : 10;
      contractProgressBars.setAttribute('aria-label', `Masa kontrak berjalan ${activeMonths} dari 12 bulan`);
      contractProgressBars.querySelectorAll('.kpi-seg-pill').forEach((pill, idx) => {
        const filled = idx < activeMonths;
        pill.classList.toggle('is-filled', filled);
        pill.classList.toggle('is-dark', filled);
      });
    }

    const addonPill = document.getElementById('dash-bento-addon-pill');
    const addonSub = document.getElementById('dash-bento-addon-sub');
    const hasPaidAddons = getAddonsSummary().paidItems.length > 0;
    if (addonPill) {
      if (!hasPaidAddons) {
        addonPill.textContent = 'Kosong';
        addonPill.className = 'badge badge-neutral badge-sm';
      } else {
        addonPill.textContent = isLeaseTerminated ? 'Nonaktif' : 'Aktif';
        addonPill.className = `badge ${isLeaseTerminated ? 'badge-error' : 'badge-white'} badge-sm`;
      }
    }
    if (addonSub) {
      addonSub.textContent = !hasPaidAddons
        ? 'Belum ada'
        : (isLeaseTerminated ? 'Dihentikan' : 'Bulanan');
    }
    syncDashboardParking(PARKING_SLOTS, isLeaseTerminated);

    root.querySelectorAll('[data-lease-active-only]').forEach(el => {
      el.hidden = isLeaseTerminated;
    });
    root.querySelectorAll('[data-lease-locked-only]').forEach(el => {
      el.hidden = !isLeaseTerminated;
    });
    root.querySelectorAll('[data-lease-requires-active]').forEach(btn => {
      btn.disabled = isLeaseTerminated;
      btn.setAttribute('aria-disabled', String(isLeaseTerminated));
    });

    const ticketInput = root.querySelector('[data-tenant-ticket-input]');
    const ticketSendBtn = document.getElementById('tenant-ticket-send-btn');
    if (ticketInput) {
      ticketInput.disabled = isLeaseTerminated;
    }
    if (ticketSendBtn) ticketSendBtn.disabled = isLeaseTerminated;
    syncTicketLeaseUi();

    leaseModeBtns.forEach(btn => {
      const match = btn.getAttribute('data-tenant-lease-mode') === (isLeaseTerminated ? 'terminated' : 'active');
      btn.classList.toggle('active', match);
      btn.setAttribute('aria-pressed', String(match));
    });
  };

  leaseModeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      isLeaseTerminated = btn.getAttribute('data-tenant-lease-mode') === 'terminated';
      syncLeaseState();
      if (isLeaseTerminated && window.scrollY > 120) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      if (window.showToast) {
        window.showToast(
          isLeaseTerminated
            ? 'Mode simulasi Kontrak Berakhir aktif: Wi-Fi & komplain baru dikunci, arsip kwitansi tetap terbuka.'
            : 'Mode Kontrak Aktif dipulihkan: seluruh layanan penghuni tersedia penuh.',
          isLeaseTerminated ? 'neutral' : 'brand',
          false
        );
      }
    });
  });

  let refreshInvoiceTable = () => {};
  let syncTicketLeaseUi = () => {};
  let syncTicketStripLayout = () => {};
  let activeHandoverIndex = 0;
  let renderHandoverGalleryPhoto = () => {};

  const syncMeterMode = () => {
    const isPrepaid = meterMode === 'prepaid';
    const parkSummary = getParkingSummary();
    const decTotal = BASE_ROOM_RENT + (isPrepaid ? 0 : SUBMETER_DEC_FEE) + parkSummary.addonTotal;
    const decTotalStr = formatIdr(decTotal);
    const elecTitle = document.getElementById('kpi-elec-title');
    const elecArrow = document.getElementById('kpi-elec-arrow-btn');
    const elecSub = document.getElementById('kpi-elec-sub');
    const elecVal = document.getElementById('kpi-elec-val');
    const elecUnit = document.getElementById('kpi-elec-unit');
    const elecBadge = document.getElementById('kpi-elec-badge');
    const elecFoot = document.getElementById('kpi-elec-foot');
    const elecCopy = document.getElementById('kpi-elec-copy-btn');
    const dashInvItems = document.getElementById('dash-inv-items');
    const dashInvTotal = document.getElementById('dash-inv-total-val');

    if (elecTitle) elecTitle.textContent = isPrepaid ? 'Listrik Mandiri (Token)' : 'Pemakaian Listrik Des';
    if (elecSub) elecSub.textContent = isPrepaid ? 'Saldo check-in: 50 kWh • Beli mandiri' : '1.100 → 1.250 kWh (Rp 255 Rb)';
    if (elecVal) elecVal.textContent = isPrepaid ? 'Prabayar' : '150';
    if (elecUnit) elecUnit.textContent = isPrepaid ? 'PLN' : 'kWh';
    if (elecBadge) {
      setBadge(elecBadge, isPrepaid ? 'Isi Mandiri' : '+12 kWh vs Nov', 'badge-neutral');
      elecBadge.classList.add('tabular');
    }
    if (elecFoot) elecFoot.textContent = isPrepaid ? 'ID Meter: 4412-0988-12' : 'Dicatat Pak Joko • 25 Nov 2026';
    if (elecCopy) elecCopy.hidden = !isPrepaid;
    if (elecArrow) {
      if (isPrepaid) {
        elecArrow.removeAttribute('data-tenant-open-invoice');
        elecArrow.setAttribute('aria-label', 'Buka info serah terima token PLN di halaman Kontrak');
      } else {
        elecArrow.setAttribute('data-tenant-open-invoice', 'INV-2026-1201');
        elecArrow.setAttribute('aria-label', 'Buka rincian foto meteran listrik pada tagihan Desember 2026');
      }
    }

    if (dashInvItems) {
      const dashRows = [
        { label: 'Sewa Kamar 102 • Standard Single', val: formatIdr(BASE_ROOM_RENT) },
        ...(isPrepaid ? [] : [{ label: 'Sub-Meter Listrik (1.100 → 1.250 kWh)', val: formatIdr(SUBMETER_DEC_FEE), id: 'dash-inv-elec-row' }]),
        ...parkSummary.invoiceItems,
        ...parkSummary.addonSummary.invoiceItems
      ];
      dashInvItems.textContent = '';
      dashRows.forEach(item => {
        const row = document.createElement('div');
        row.className = 'card-kv-row';
        if (item.id) row.id = item.id;
        const lbl = document.createElement('span');
        lbl.className = 'card-kv-label';
        lbl.textContent = item.label;
        const val = document.createElement('span');
        val.className = 'card-kv-val tabular';
        val.textContent = item.val;
        row.append(lbl, val);
        dashInvItems.appendChild(row);
      });
    }
    if (dashInvTotal) dashInvTotal.textContent = decTotalStr;
    const dashInvPayBtn = document.getElementById('dash-inv-pay-btn');
    if (dashInvPayBtn) {
      dashInvPayBtn.textContent = isPrepaid ? 'Upload Bukti Bayar' : 'Foto Meteran & Upload Bayar';
    }

    const hasPark = parkSummary.count > 0;
    const hasAddons = parkSummary.addonSummary.paidItems.length > 0;
    const parkItemLabel = hasPark ? ' + Parkir' : '';
    const addonItemLabel = hasAddons ? ` + ${parkSummary.addonSummary.shortTitle}` : '';
    const parkSearchKw = hasPark ? ' parkir' : '';
    const addonSearchKw = parkSummary.addonSummary.searchKeywords ? ` ${parkSummary.addonSummary.searchKeywords}` : '';
    const row1201 = root.querySelector('tr[data-inv-id="INV-2026-1201"]');
    if (row1201) {
      row1201.setAttribute('data-amount', String(decTotal));
      row1201.setAttribute(
        'data-search',
        isPrepaid
          ? `inv-2026-1201 desember 2026 sewa token pln mandiri${parkSearchKw}${addonSearchKw} menunggu`
          : `inv-2026-1201 desember 2026 sewa listrik sub-meter${parkSearchKw}${addonSearchKw} menunggu`
      );
      const row1201Items = document.getElementById('inv-row-1201-items');
      const row1201Sub = document.getElementById('inv-row-1201-sub');
      const row1201Total = document.getElementById('inv-row-1201-total');
      if (row1201Items) {
        row1201Items.textContent = isPrepaid
          ? `Sewa Kamar${parkItemLabel}${addonItemLabel}`
          : `Sewa + Sub-Meter 150 kWh${parkItemLabel}${addonItemLabel}`;
      }
      if (row1201Sub) row1201Sub.textContent = isPrepaid ? 'Listrik Token PLN mandiri (tanpa tagihan kWh)' : 'Foto angka meteran 1.250 kWh dilampirkan';
      if (row1201Total) row1201Total.textContent = decTotalStr;
    }
    refreshInvoiceTable();

    const decInv = INVOICES['INV-2026-1201'];
    const invKpiActiveVal = document.getElementById('inv-kpi-active-val');
    const invKpiActiveFoot = document.getElementById('inv-kpi-active-foot');
    const invKpiAvgVal = document.getElementById('inv-kpi-avg-val');
    const invKpiTrendBadge = document.getElementById('inv-kpi-trend-badge');
    const invKpiDesBar = document.getElementById('inv-kpi-des-bar');
    if (invKpiActiveVal) invKpiActiveVal.textContent = decTotalStr;
    if (invKpiActiveFoot && (!decInv || decInv.status === 'pending')) {
      invKpiActiveFoot.textContent = isPrepaid
        ? '#INV-2026-1201 • Tanpa tagihan listrik'
        : '#INV-2026-1201 • Sub-Meter 150 kWh';
    }
    const sepAmt = 2100600;
    const avg4M = Math.round((sepAmt + 2191400 + 2134600 + decTotal) / 4);
    const pctVsSep = ((decTotal - sepAmt) / sepAmt) * 100;
    const pctStr = `${pctVsSep >= 0 ? '+' : ''}${pctVsSep.toFixed(1).replace('.', ',')}% vs Sep`;
    if (invKpiAvgVal) invKpiAvgVal.textContent = formatIdr(avg4M);
    if (invKpiTrendBadge) invKpiTrendBadge.textContent = pctStr;
    if (invKpiDesBar) invKpiDesBar.classList.toggle('is-prepaid', isPrepaid);

    if (decInv) {
      decInv.amount = decTotal;
      decInv.items = [
        { label: 'Sewa Kamar 102 • Standard Single', val: formatIdr(BASE_ROOM_RENT) },
        isPrepaid
          ? { label: 'Listrik Kamar • Token PLN Mandiri', val: 'Isi Mandiri (Rp 0)' }
          : { label: 'Sub-Meter Listrik • 150 kWh × Rp 1.700', val: formatIdr(SUBMETER_DEC_FEE) },
        ...parkSummary.invoiceItems,
        ...parkSummary.addonSummary.invoiceItems
      ];
      if (activeInvoiceId === 'INV-2026-1201') {
        renderInvoiceDetail('INV-2026-1201');
      }
    }

    const contractMeterScheme = document.getElementById('contract-meter-scheme');
    const contractPhotoMeterBadge = document.getElementById('contract-photo-meter-badge');
    const handoverThumbMeterLabel = document.getElementById('handover-thumb-meter-label');
    const modalContractElecClause = document.getElementById('modal-contract-elec-clause');
    const modalContractElecSummary = document.getElementById('modal-contract-elec-summary');
    if (contractMeterScheme) {
      contractMeterScheme.textContent = isPrepaid
        ? 'Token PLN Prabayar (ID #4412-0988-12)'
        : 'Sub-Meter Pascabayar (Rp 1.700 / kWh)';
    }
    if (modalContractElecSummary) {
      modalContractElecSummary.textContent = isPrepaid
        ? 'Token PLN Prabayar (ID #4412-0988-12)'
        : 'Sub-Meter Pascabayar (Rp 1.700 / kWh)';
    }
    syncHandoverAccessCode(isPrepaid);
    if (contractPhotoMeterBadge) {
      contractPhotoMeterBadge.textContent = isPrepaid ? 'Saldo Awal 50,0 kWh' : 'Meter Awal 120 kWh';
    }
    if (handoverThumbMeterLabel) {
      handoverThumbMeterLabel.textContent = isPrepaid ? 'Token kWh' : 'Meter kWh';
    }
    if (modalContractElecClause) {
      modalContractElecClause.textContent = isPrepaid
        ? 'Listrik mandiri Token PLN Prabayar (ID #4412-0988-12, saldo awal 50,0 kWh)'
        : 'Sub-meter pascabayar berfoto Rp 1.700/kWh';
    }
    if (typeof renderHandoverGalleryPhoto === 'function') {
      renderHandoverGalleryPhoto(activeHandoverIndex);
    }

    meterModeBtns.forEach(btn => {
      const match = btn.getAttribute('data-tenant-meter-mode') === meterMode;
      btn.classList.toggle('active', match);
      btn.setAttribute('aria-pressed', String(match));
    });
  };

  const elecArrowBtn = document.getElementById('kpi-elec-arrow-btn');
  if (elecArrowBtn) {
    elecArrowBtn.addEventListener('click', () => {
      if (meterMode === 'prepaid') switchTenantView('contract', true);
    });
  }

  meterModeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      meterMode = btn.getAttribute('data-tenant-meter-mode') === 'prepaid' ? 'prepaid' : 'postpaid';
      syncMeterMode();
      if (window.showToast) {
        window.showToast(
          meterMode === 'prepaid'
            ? 'Skema Token PLN Prabayar aktif: penghuni membeli token dengan ID Meter #4412-0988-12 tanpa tagihan kWh.'
            : 'Skema Sub-Meter Pascabayar aktif: pemakaian 150 kWh masuk rincian tagihan Desember.',
          'neutral',
          false
        );
      }
    });
  });

  // 2. Invoices Filter, Search & Pagination (SCR-007)
  const invTableWrap = root.querySelector('[data-tenant-invoices-table]');
  if (invTableWrap) {
    const invSearch = invTableWrap.querySelector('[data-tenant-inv-search]');
    const invFilterBtns = Array.from(invTableWrap.querySelectorAll('[data-tenant-inv-filter]'));
    const invRows = Array.from(invTableWrap.querySelectorAll('tbody tr[data-inv-id]'));
    const invEmpty = invTableWrap.querySelector('[data-tenant-inv-empty]');
    const invResetBtn = invTableWrap.querySelector('[data-tenant-inv-reset]');
    const invCountEl = document.getElementById('tenant-inv-count');
    const invSumEl = document.getElementById('tenant-inv-sum');
    const invPageCountEl = document.getElementById('tenant-inv-page-count');
    const invPrevBtn = document.getElementById('tenant-inv-prev');
    const invNextBtn = document.getElementById('tenant-inv-next');
    const invPageNumsEl = document.getElementById('tenant-inv-page-nums');
    const invJumpForm = document.getElementById('tenant-inv-jump-form');
    const invJumpInput = document.getElementById('tenant-inv-jump-input');
    const invJumpBtn = document.getElementById('tenant-inv-jump-btn');
    const pageSize = 4;
    let invFilter = 'all';
    let invPage = 1;
    let invTotalPages = 1;

    const clearInvJumpError = () => {
      if (!invJumpInput) return;
      invJumpInput.classList.remove('has-error');
      invJumpInput.removeAttribute('aria-invalid');
    };

    const applyInvoiceFilters = () => {
      const q = (invSearch ? invSearch.value : '').trim().toLowerCase();
      const matchedRows = [];
      let totalSum = 0;

      invRows.forEach(row => {
        const status = row.getAttribute('data-status') || '';
        const text = (row.getAttribute('data-search') || row.textContent || '').toLowerCase();
        const match = (invFilter === 'all' || status === invFilter) && (!q || text.includes(q));
        if (match) {
          matchedRows.push(row);
          totalSum += Number(row.getAttribute('data-amount') || 0);
        }
      });

      const totalPages = Math.max(1, Math.ceil(matchedRows.length / pageSize));
      invTotalPages = totalPages;
      invPage = Math.max(1, Math.min(totalPages, invPage));
      const startIdx = (invPage - 1) * pageSize;
      const endIdx = startIdx + pageSize;
      const visibleSet = new Set(matchedRows.slice(startIdx, endIdx));

      invRows.forEach(row => {
        row.hidden = !visibleSet.has(row);
      });

      if (invEmpty) invEmpty.hidden = matchedRows.length > 0;
      if (invCountEl) invCountEl.textContent = `${matchedRows.length} tagihan`;
      if (invSumEl) invSumEl.textContent = formatIdr(totalSum);
      if (invPageCountEl) {
        if (matchedRows.length === 0) {
          invPageCountEl.textContent = `0 dari ${invRows.length} tagihan`;
        } else {
          const from = startIdx + 1;
          const to = Math.min(endIdx, matchedRows.length);
          invPageCountEl.textContent = `Menampilkan ${from}–${to} dari ${matchedRows.length} tagihan`;
        }
      }

      if (invPrevBtn) invPrevBtn.disabled = invPage <= 1 || matchedRows.length === 0;
      if (invNextBtn) invNextBtn.disabled = invPage >= totalPages || matchedRows.length === 0;
      if (invJumpInput) {
        invJumpInput.disabled = totalPages <= 1 || matchedRows.length === 0;
        invJumpInput.placeholder = String(invPage);
        clearInvJumpError();
      }
      if (invJumpBtn) {
        invJumpBtn.disabled = totalPages <= 1 || matchedRows.length === 0;
      }

      if (invPageNumsEl) {
        invPageNumsEl.replaceChildren();
        for (let p = 1; p <= totalPages; p += 1) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = p === invPage ? 'page-btn is-active tabular' : 'page-btn tabular';
          btn.textContent = String(p);
          btn.setAttribute('aria-label', `Halaman ${p}`);
          btn.setAttribute('aria-current', p === invPage ? 'page' : 'false');
          btn.addEventListener('click', () => {
            invPage = p;
            applyInvoiceFilters();
          });
          invPageNumsEl.appendChild(btn);
        }
      }
    };
    refreshInvoiceTable = applyInvoiceFilters;

    if (invPrevBtn) {
      invPrevBtn.addEventListener('click', () => {
        if (invPage > 1) {
          invPage -= 1;
          applyInvoiceFilters();
        }
      });
    }
    if (invNextBtn) {
      invNextBtn.addEventListener('click', () => {
        invPage += 1;
        applyInvoiceFilters();
      });
    }
    if (invJumpInput) {
      invJumpInput.addEventListener('input', () => {
        const cleaned = invJumpInput.value.replace(/[^0-9]/g, '');
        if (invJumpInput.value !== cleaned) invJumpInput.value = cleaned;
        clearInvJumpError();
      });
    }
    if (invJumpForm && invJumpInput) {
      invJumpForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (invTotalPages <= 1) return;
        const raw = invJumpInput.value.trim();
        const target = raw ? parseInt(raw, 10) : NaN;
        if (!raw || Number.isNaN(target) || target < 1 || target > invTotalPages) {
          invJumpInput.classList.add('has-error');
          invJumpInput.setAttribute('aria-invalid', 'true');
          invJumpInput.focus();
          if (window.showToast) {
            window.showToast(`Masukkan nomor halaman antara 1 sampai ${invTotalPages}.`, 'error', false);
          }
          return;
        }
        clearInvJumpError();
        invJumpInput.value = '';
        invPage = target;
        applyInvoiceFilters();
      });
    }

    invFilterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        invFilter = btn.getAttribute('data-tenant-inv-filter') || 'all';
        invPage = 1;
        invFilterBtns.forEach(b => {
          const isMatch = b === btn;
          b.classList.toggle('active', isMatch);
          b.setAttribute('aria-selected', String(isMatch));
        });
        applyInvoiceFilters();
      });
    });

    if (invSearch) {
      invSearch.addEventListener('input', () => {
        invPage = 1;
        applyInvoiceFilters();
      });
    }
    if (invResetBtn) {
      invResetBtn.addEventListener('click', () => {
        if (invSearch) invSearch.value = '';
        invFilter = 'all';
        invPage = 1;
        invFilterBtns.forEach(b => {
          const isAll = b.getAttribute('data-tenant-inv-filter') === 'all';
          b.classList.toggle('active', isAll);
          b.setAttribute('aria-selected', String(isAll));
        });
        applyInvoiceFilters();
      });
    }

    applyInvoiceFilters();
  }

  ['tenant-pay-amount', 'guest-nik-input', 'prof-pass-new', 'prof-pass-confirm'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.dataset.customValidate = 'true';
  });

  root.querySelectorAll('form[data-tenant-validate]').forEach(form => {
    bindLiveFieldValidation(form);
  });

  // 3. Invoice Detail, Official Payment Channels & Upload Proof (SCR-008)
  const payChannelTabBtns = Array.from(root.querySelectorAll('[data-pay-channel-tab]'));
  const payChannelPanels = Array.from(root.querySelectorAll('[data-pay-channel-panel]'));
  const useCreditCheckbox = document.getElementById('tenant-use-credit-checkbox');
  const creditBoxEl = document.getElementById('tenant-credit-box');
  const creditAvailSubEl = document.getElementById('tenant-credit-avail-sub');
  const creditBadgeEl = document.getElementById('tenant-credit-badge');
  const payMethodWrap = document.getElementById('tenant-pay-method-wrap');
  const payMethodHidden = document.getElementById('tenant-pay-method-value');

  const payAlertBox = document.getElementById('tenant-pay-alert-box');
  const payAlertTitle = document.getElementById('tenant-pay-alert-title');
  const payAlertDesc = document.getElementById('tenant-pay-alert-desc');
  const payPartialReceiptBtn = document.getElementById('tenant-pay-partial-receipt-btn');
  const overpayChoiceBox = document.getElementById('tenant-overpay-choice-box');
  const overpayNoteEl = document.getElementById('tenant-pay-overpay-note');
  const overpayCreditDesc = document.getElementById('tenant-overpay-credit-desc');
  const overpayActionInput = document.getElementById('tenant-overpay-action-value');
  const overpayActionBtns = Array.from(root.querySelectorAll('[data-overpay-action]'));
  const overpayRefundPanel = document.getElementById('tenant-overpay-refund-panel');
  const overpayRefundMethodInput = document.getElementById('tenant-overpay-refund-method-value');
  const overpayRefundMethodBtns = Array.from(root.querySelectorAll('[data-overpay-refund-method]'));
  const overpayRefundPanels = Array.from(root.querySelectorAll('[data-overpay-refund-panel]'));
  const simVerifyBar = document.getElementById('tenant-sim-verify-bar');
  const simApproveBtn = document.getElementById('tenant-sim-approve-btn');
  const simRejectBtn = document.getElementById('tenant-sim-reject-btn');

  const isPayableStatus = (status) => status === 'pending' || status === 'partial';

  const getApprovedPrincipal = (inv) => {
    if (!inv) return 0;
    return Math.min(inv.amount || 0, (inv.paidAmount || 0) + (inv.creditApplied || 0));
  };

  const getRemainingPrincipal = (inv) => {
    if (!inv) return 0;
    return Math.max(0, (inv.amount || 0) - getApprovedPrincipal(inv));
  };

  const getActiveCreditApplied = (inv) => {
    if (!inv) return 0;
    if (!isPayableStatus(inv.status)) {
      return (inv.creditApplied || 0) + (inv.pendingSubmission?.creditApplied || 0);
    }
    if (!useCreditCheckbox || !useCreditCheckbox.checked || availableCreditBalance <= 0) return 0;
    return Math.min(availableCreditBalance, getRemainingPrincipal(inv));
  };

  const getChannelPrefix = (methodCode, cashPaid, creditApplied) => {
    if (cashPaid === 0 && creditApplied > 0) return 'CRD';
    if (methodCode === 'qris') return 'QRS';
    if (methodCode === 'cash') return 'CSH';
    return 'TRF';
  };

  const getOverpayRefundDestination = () => {
    const method = overpayRefundMethodInput?.value || 'bank';
    if (method === 'cash') return 'Tunai di Loket Keuangan Cabang';
    if (method === 'ewallet') {
      const provider = document.getElementById('tenant-overpay-refund-ewallet')?.value?.trim() || 'E-Wallet';
      const phone = document.getElementById('tenant-overpay-refund-phone')?.value?.trim() || '';
      const holder = document.getElementById('tenant-overpay-refund-ewallet-holder')?.value?.trim() || 'Rina Novita';
      return `${provider} ${phone} (a.n. ${holder})`.trim();
    }
    const bank = document.getElementById('tenant-overpay-refund-bank')?.value?.trim() || 'Bank';
    const acct = document.getElementById('tenant-overpay-refund-account')?.value?.trim() || '';
    const holder = document.getElementById('tenant-overpay-refund-holder')?.value?.trim() || 'Rina Novita';
    return `${bank} ${acct} (a.n. ${holder})`.trim();
  };

  const syncOverpayRefundMethodUI = () => {
    const method = overpayRefundMethodInput?.value || 'bank';
    const refundActive = Boolean(
      overpayChoiceBox && !overpayChoiceBox.hidden && overpayActionInput?.value === 'refund'
    );
    overpayRefundMethodBtns.forEach(btn => {
      const match = btn.getAttribute('data-overpay-refund-method') === method;
      btn.classList.toggle('active', match);
      btn.setAttribute('aria-selected', String(match));
    });
    overpayRefundPanels.forEach(panel => {
      const show = panel.getAttribute('data-overpay-refund-panel') === method;
      panel.hidden = !show;
      panel.querySelectorAll('input:not(.select-display)').forEach(inp => {
        inp.disabled = !(refundActive && show);
        if (!(refundActive && show)) {
          const wrap = inp.closest('.input-wrapper');
          const target = getFormFieldTarget(inp);
          if (wrap) clearFieldError(wrap, target);
        }
      });
    });
  };

  const renderInvoiceLedgerCard = (inv) => {
    const ledgerSubEl = document.getElementById('inv-ledger-subtitle');
    const ledgerBadgeEl = document.getElementById('inv-ledger-credit-badge');
    const ledgerCreditValEl = document.getElementById('inv-ledger-credit-val');
    const ledgerCreditOriginEl = document.getElementById('inv-ledger-credit-origin');
    const ledgerRowsEl = document.getElementById('inv-ledger-rows');
    if (!inv || !ledgerRowsEl) return;

    if (ledgerSubEl) ledgerSubEl.textContent = `Riwayat transaksi #${inv.id}`;
    if (ledgerBadgeEl) ledgerBadgeEl.textContent = `Credit: ${formatIdr(availableCreditBalance)}`;
    if (ledgerCreditValEl) ledgerCreditValEl.textContent = formatIdr(availableCreditBalance);
    if (ledgerCreditOriginEl) {
      ledgerCreditOriginEl.textContent = availableCreditBalance > 0
        ? 'Dapat dipakai untuk memotong tagihan aktif atau dicatat dari kelebihan bayar'
        : 'Saldo habis terpakai pada tagihan; kelebihan bayar baru dapat masuk ke saldo ini';
    }

    ledgerRowsEl.textContent = '';
    const appendLedgerRow = (label, val, rowClass = '') => {
      const row = document.createElement('div');
      row.className = rowClass ? `card-kv-row ${rowClass}` : 'card-kv-row';
      const lbl = document.createElement('span');
      lbl.className = 'card-kv-label';
      lbl.textContent = label;
      const valSpan = document.createElement('span');
      valSpan.className = 'card-kv-val tabular';
      valSpan.textContent = val;
      row.append(lbl, valSpan);
      ledgerRowsEl.appendChild(row);
    };

    const approvedCash = inv.paidAmount || 0;
    const approvedCredit = inv.creditApplied || 0;
    const pendingSub = inv.status === 'verifying' ? inv.pendingSubmission : null;

    if (approvedCash > 0) {
      appendLedgerRow(
        inv.status === 'partial'
          ? `Cicilan Terverifikasi (${inv.payMethodLabel || 'Transfer'})`
          : `Pembayaran Terverifikasi (${inv.payMethodLabel || 'Transfer'})`,
        formatIdr(approvedCash),
        'is-partial'
      );
    }
    if (approvedCredit > 0) {
      appendLedgerRow('Potongan Credit Balance Terverifikasi', `-${formatIdr(approvedCredit)}`, 'is-credit');
    }
    if (pendingSub) {
      appendLedgerRow(
        `Menunggu Verifikasi (${pendingSub.methodLabel})`,
        formatIdr(pendingSub.cashAmount + pendingSub.creditApplied)
      );
      if (pendingSub.overpayAmount > 0) {
        appendLedgerRow(
          pendingSub.overpayAction === 'refund'
            ? `Kelebihan → Refund (${pendingSub.overpayRefundDest})`
            : 'Kelebihan → Credit Balance (Menunggu Verifikasi)',
          `+${formatIdr(pendingSub.overpayAmount)}`,
          'is-credit'
        );
      }
    }
    if (inv.overpayAmount > 0 && inv.status === 'paid') {
      appendLedgerRow(
        inv.overpayAction === 'refund'
          ? `Refund Kelebihan (${inv.overpayRefundDest || 'Rekening'})`
          : 'Kelebihan Masuk Credit Balance',
        inv.overpayAction === 'refund' ? `${formatIdr(inv.overpayAmount)} (Proses H+3)` : `+${formatIdr(inv.overpayAmount)}`,
        'is-credit'
      );
    }
    if (approvedCash === 0 && approvedCredit === 0 && !pendingSub) {
      appendLedgerRow('Riwayat Pembayaran Tagihan Ini', 'Belum ada pembayaran masuk');
    }

    const remainingPrincipal = getRemainingPrincipal(inv);
    appendLedgerRow(
      remainingPrincipal > 0 ? 'Sisa Tagihan Belum Terbayar' : 'Status Saldo Tagihan',
      remainingPrincipal > 0 ? formatIdr(remainingPrincipal) : 'Rp 0 (Lunas)',
      'is-total'
    );
  };

  const syncOverpayUI = () => {
    const currentInv = INVOICES[activeInvoiceId];
    const payAmtInput = document.getElementById('tenant-pay-amount');
    if (!currentInv || !isPayableStatus(currentInv.status) || !overpayChoiceBox) {
      if (overpayChoiceBox) overpayChoiceBox.hidden = true;
      if (overpayRefundPanel) overpayRefundPanel.hidden = true;
      syncOverpayRefundMethodUI();
      return { overpayAmt: 0, remainingDue: 0 };
    }
    const creditApplied = getActiveCreditApplied(currentInv);
    const remainingDue = Math.max(0, getRemainingPrincipal(currentInv) - creditApplied);
    const amtDigits = Number((payAmtInput?.value || '').replace(/\D/g, ''));
    const overpayAmt = Math.max(0, amtDigits - remainingDue);

    const hasOverpay = overpayAmt > 0;
    overpayChoiceBox.hidden = !hasOverpay;
    if (hasOverpay && overpayNoteEl) {
      overpayNoteEl.textContent = `+${formatIdr(overpayAmt)}`;
    }
    const action = overpayActionInput?.value === 'refund' ? 'refund' : 'credit';
    overpayActionBtns.forEach(btn => {
      const active = btn.getAttribute('data-overpay-action') === action;
      btn.classList.toggle('is-selected', active);
      btn.setAttribute('aria-checked', String(active));
    });
    if (overpayCreditDesc) {
      overpayCreditDesc.hidden = !(hasOverpay && action === 'credit');
    }
    if (overpayRefundPanel) {
      overpayRefundPanel.hidden = !(hasOverpay && action === 'refund');
    }
    syncOverpayRefundMethodUI();
    return { overpayAmt, remainingDue };
  };

  const syncZeroCashCreditUI = (inv, remainingDue, creditApplied) => {
    const proofWrap = document.getElementById('tenant-pay-proof-wrapper');
    const submitBtn = document.getElementById('tenant-pay-submit');
    const payAmtInput = document.getElementById('tenant-pay-amount');
    const amtDigits = Number((payAmtInput?.value || '').replace(/\D/g, ''));
    const isFullCredit = Boolean(inv && isPayableStatus(inv.status) && remainingDue === 0 && creditApplied > 0 && amtDigits === 0);
    if (proofWrap) {
      proofWrap.hidden = isFullCredit;
      if (isFullCredit) {
        const proofZone = proofWrap.querySelector('[data-dropzone="tenant-pay-proof-input"]');
        if (proofZone) clearFieldError(proofWrap, proofZone);
      }
    }
    if (submitBtn && !submitBtn.classList.contains('is-loading')) {
      submitBtn.textContent = isFullCredit
        ? 'Lunasi dengan Credit Balance'
        : (inv?.status === 'partial' ? 'Kirim Bukti Cicilan / Pelunasan' : 'Kirim Bukti Pembayaran');
    }
  };

  overpayActionBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const nextAction = btn.getAttribute('data-overpay-action') === 'refund' ? 'refund' : 'credit';
      if (overpayActionInput) overpayActionInput.value = nextAction;
      syncOverpayUI();
    });
  });

  overpayRefundMethodBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const nextMethod = btn.getAttribute('data-overpay-refund-method') || 'bank';
      if (overpayRefundMethodInput) overpayRefundMethodInput.value = nextMethod;
      syncOverpayRefundMethodUI();
    });
  });

  const syncPayMethodHints = (methodVal) => {
    const proofInput = document.getElementById('tenant-pay-proof-input');
    const proofZone = document.querySelector('[data-dropzone="tenant-pay-proof-input"]');
    const dropStatus = proofZone?.querySelector('[data-dropzone-status]');
    const isQris = methodVal === 'qris';
    if (dropStatus && (!proofInput || !proofInput.files || proofInput.files.length === 0)) {
      dropStatus.textContent = isQris
        ? 'Format JPG / PNG maks. 5 MB (resi QRIS dari e-wallet / m-banking)'
        : 'Format JPG / PNG maks. 5 MB (dicek sidik berkas anti duplikat)';
    }
  };

  const setPayMethodOption = (val) => {
    if (!payMethodWrap) return;
    const targetOpt = payMethodWrap.querySelector(`.select-option[data-value="${val}"]`) ||
      payMethodWrap.querySelector('.select-option[data-value="bca"]');
    if (!targetOpt) return;
    const resolvedVal = targetOpt.getAttribute('data-value') || 'bca';
    const titleText = targetOpt.querySelector('.option-title')?.textContent?.trim() || '';
    const methodDisplay = document.getElementById('tenant-pay-method-display');
    const methodTrigger = document.getElementById('tenant-pay-method-trigger');
    if (payMethodHidden) payMethodHidden.value = resolvedVal;
    if (methodDisplay && titleText) methodDisplay.value = titleText;
    payMethodWrap.classList.add('has-value');
    if (methodTrigger) methodTrigger.classList.add('has-value');
    payMethodWrap.querySelectorAll('.select-option').forEach(opt => {
      const isMatch = opt === targetOpt;
      opt.classList.toggle('is-selected', isMatch);
      opt.setAttribute('aria-selected', String(isMatch));
    });
    syncPayMethodHints(resolvedVal);
  };

  const switchPayChannelTab = (channel, syncSelect = false) => {
    activePayChannelTab = channel;
    payChannelTabBtns.forEach(btn => {
      const isMatch = btn.getAttribute('data-pay-channel-tab') === channel;
      btn.classList.toggle('active', isMatch);
      btn.setAttribute('aria-selected', String(isMatch));
    });
    payChannelPanels.forEach(panel => {
      panel.hidden = panel.getAttribute('data-pay-channel-panel') !== channel;
    });
    if (syncSelect && payMethodHidden) {
      if (channel === 'qris' && payMethodHidden.value !== 'qris') {
        setPayMethodOption('qris');
      } else if (channel === 'transfer' && payMethodHidden.value === 'qris') {
        setPayMethodOption('bca');
      }
    }
  };

  payChannelTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.getAttribute('data-pay-channel-tab') || 'transfer';
      switchPayChannelTab(tab, true);
    });
  });

  if (payMethodHidden) {
    payMethodHidden.addEventListener('change', () => {
      const val = payMethodHidden.value;
      syncPayMethodHints(val);
      if (val === 'qris') {
        switchPayChannelTab('qris', false);
      } else if (val === 'bca' || val === 'bi-fast' || val === 'atm-setor') {
        switchPayChannelTab('transfer', false);
      }
    });
  }

  const renderInvoiceItems = (inv, creditApplied) => {
    const itemsWrap = document.getElementById('inv-detail-items');
    if (!itemsWrap || !inv) return;
    itemsWrap.textContent = '';
    inv.items.forEach(item => {
      const row = document.createElement('div');
      row.className = 'card-kv-row';
      const lbl = document.createElement('span');
      lbl.className = 'card-kv-label';
      lbl.textContent = item.label;
      const val = document.createElement('span');
      val.className = 'card-kv-val tabular';
      val.textContent = item.val;
      row.append(lbl, val);
      itemsWrap.appendChild(row);
    });

    const pendingSub = inv.status === 'verifying' ? inv.pendingSubmission : null;
    const approvedCash = inv.paidAmount || 0;
    const displayCredit = isPayableStatus(inv.status)
      ? (inv.creditApplied || 0) + creditApplied
      : creditApplied;

    if (displayCredit > 0) {
      const creditRow = document.createElement('div');
      creditRow.className = 'card-kv-row is-credit';
      const cLbl = document.createElement('span');
      cLbl.className = 'card-kv-label';
      cLbl.textContent = isPayableStatus(inv.status)
        ? 'Potongan Credit Balance (Dipakai)'
        : 'Potongan Credit Balance';
      const cVal = document.createElement('span');
      cVal.className = 'card-kv-val tabular';
      cVal.textContent = `-${formatIdr(displayCredit)}`;
      creditRow.append(cLbl, cVal);
      itemsWrap.appendChild(creditRow);
    }

    if (inv.status !== 'paid' && approvedCash > 0) {
      const approvedRow = document.createElement('div');
      approvedRow.className = 'card-kv-row is-partial';
      const aLbl = document.createElement('span');
      aLbl.className = 'card-kv-label';
      aLbl.textContent = 'Cicilan Terverifikasi Finance';
      const aVal = document.createElement('span');
      aVal.className = 'card-kv-val tabular';
      aVal.textContent = `-${formatIdr(approvedCash)}`;
      approvedRow.append(aLbl, aVal);
      itemsWrap.appendChild(approvedRow);
    }

    if (pendingSub && pendingSub.appliedToInvoice > 0) {
      const partialRow = document.createElement('div');
      partialRow.className = 'card-kv-row is-partial';
      const pLbl = document.createElement('span');
      pLbl.className = 'card-kv-label';
      pLbl.textContent = pendingSub.appliedToInvoice < getRemainingPrincipal(inv)
        ? 'Cicilan Diajukan (Menunggu Verifikasi)'
        : 'Pembayaran Diajukan (Menunggu Verifikasi)';
      const pVal = document.createElement('span');
      pVal.className = 'card-kv-val tabular';
      pVal.textContent = `-${formatIdr(pendingSub.appliedToInvoice)}`;
      partialRow.append(pLbl, pVal);
      itemsWrap.appendChild(partialRow);
    }

    const totalRow = document.createElement('div');
    totalRow.className = 'card-kv-row is-total';
    const tLbl = document.createElement('span');
    tLbl.className = 'card-kv-label';
    const pendingPrincipal = pendingSub ? (pendingSub.appliedToInvoice + pendingSub.creditApplied) : 0;
    const remainingVal = isPayableStatus(inv.status)
      ? Math.max(0, getRemainingPrincipal(inv) - creditApplied)
      : (inv.status === 'verifying'
        ? Math.max(0, getRemainingPrincipal(inv) - pendingPrincipal)
        : inv.amount);

    if (inv.status === 'partial') {
      tLbl.textContent = 'Sisa Tagihan Saat Ini';
    } else if (inv.status === 'verifying') {
      tLbl.textContent = remainingVal > 0 ? 'Sisa Tagihan Setelah Verifikasi' : 'Sisa Tagihan (Menunggu Verifikasi)';
    } else if (isPayableStatus(inv.status) && creditApplied > 0) {
      tLbl.textContent = 'Sisa yang Harus Dibayar';
    } else if (inv.status === 'paid') {
      tLbl.textContent = 'Total Tagihan (Lunas)';
    } else {
      tLbl.textContent = 'Total yang Harus Dibayar';
    }
    const tVal = document.createElement('span');
    tVal.className = 'card-kv-val tabular';
    tVal.textContent = formatIdr(remainingVal);
    totalRow.append(tLbl, tVal);
    itemsWrap.appendChild(totalRow);
  };

  const syncInvoiceSummaryTargets = (inv) => {
    if (!inv) return;
    const approvedTotal = getApprovedPrincipal(inv);
    const remaining = Math.max(0, inv.amount - approvedTotal);
    const tableRow = root.querySelector(`tr[data-inv-id="${inv.id}"]`);
    if (tableRow) {
      tableRow.setAttribute('data-status', inv.status);
      const rowBadge = tableRow.querySelector('[data-inv-row-badge]');
      if (inv.status === 'paid') {
        setBadge(rowBadge, 'Lunas', 'badge-brand');
      } else if (inv.status === 'partial') {
        setBadge(rowBadge, 'Cicilan Sebagian', 'badge-neutral');
      } else if (inv.status === 'verifying') {
        setBadge(rowBadge, 'Menunggu Verifikasi', 'badge-dark');
      } else {
        setBadge(rowBadge, 'Menunggu Bayar', 'badge-neutral');
      }

      const subEl = tableRow.querySelector('td[data-label="Rincian Item"] .table-sub-cell');
      if (subEl && (inv.id === 'INV-2026-1201' || inv.id === 'INV-2026-1202')) {
        if (inv.status === 'paid') {
          subEl.textContent = inv.overpayAmount > 0
            ? `Lunas • Kelebihan ${formatIdr(inv.overpayAmount)} (${inv.overpayAction === 'refund' ? 'Refund H+3' : 'Credit Balance'})`
            : `Terverifikasi ${inv.payMethodLabel || 'Cabang'} • 02 Des 2026`;
        } else if (inv.status === 'partial') {
          subEl.textContent = `Cicilan ${formatIdr(approvedTotal)} terverifikasi • Sisa ${formatIdr(remaining)}`;
        } else if (inv.status === 'verifying') {
          subEl.textContent = 'Bukti pembayaran sedang diverifikasi Keuangan Cabang';
        } else {
          subEl.textContent = inv.lastRejectionReason
            ? 'Bukti ditolak Finance • Perlu unggah ulang'
            : 'Foto angka meteran 1.250 kWh dilampirkan';
        }
      }

      const actionCell = tableRow.querySelector('td[data-label="Aksi"]');
      if (actionCell) {
        actionCell.textContent = '';
        if (inv.status === 'paid' || inv.status === 'partial') {
          const wrap = document.createElement('div');
          wrap.className = 'flex justify-end items-center gap-2 flex-wrap';
          const openBtn = document.createElement('button');
          openBtn.type = 'button';
          openBtn.className = inv.status === 'partial' ? 'btn btn-primary btn-sm' : 'btn btn-ghost btn-sm';
          openBtn.setAttribute('data-tenant-open-invoice', inv.id);
          openBtn.textContent = inv.status === 'partial' ? 'Bayar Sisa' : 'Rincian';
          const receiptBtn = document.createElement('button');
          receiptBtn.type = 'button';
          receiptBtn.className = 'btn btn-secondary btn-sm';
          receiptBtn.setAttribute('data-tenant-open-receipt', inv.id);
          receiptBtn.textContent = inv.status === 'partial' ? 'Kwitansi Cicilan' : 'Kwitansi PDF';
          wrap.append(openBtn, receiptBtn);
          actionCell.appendChild(wrap);
        } else {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = inv.status === 'verifying' ? 'btn btn-ghost btn-sm' : 'btn btn-primary btn-sm';
          btn.setAttribute('data-tenant-open-invoice', inv.id);
          btn.textContent = inv.status === 'verifying' ? 'Rincian' : 'Detail & Bayar';
          actionCell.appendChild(btn);
        }
      }
    }

    if (inv.id === 'INV-2026-1201') {
      const dashStatusBadge = document.getElementById('dash-inv-status-badge');
      const dashHeroPanel = document.getElementById('dash-inv-hero-panel');
      const dashHeroBadge = document.getElementById('dash-inv-hero-badge');
      const dashPayBtn = document.getElementById('dash-inv-pay-btn');
      const invKpiBadge = document.getElementById('inv-kpi-active-badge');
      const invKpiFoot = document.getElementById('inv-kpi-active-foot');
      const invKpiPayBtn = document.getElementById('inv-kpi-pay-shortcut');

      if (inv.status === 'paid') {
        setBadge(dashStatusBadge, 'Lunas', 'badge-brand');
        if (dashHeroPanel) dashHeroPanel.classList.remove('is-verifying');
        setBadge(dashHeroBadge, 'Lunas Terverifikasi', 'badge-brand');
        if (dashPayBtn) dashPayBtn.textContent = 'Lihat Rincian & Kwitansi';
        setBadge(invKpiBadge, 'Lunas', 'badge-brand');
        if (invKpiFoot) invKpiFoot.textContent = `#INV-2026-1201 • Kwitansi ${inv.receiptRef}`;
        if (invKpiPayBtn) invKpiPayBtn.textContent = 'Kwitansi';
      } else if (inv.status === 'verifying') {
        setBadge(dashStatusBadge, 'Verifikasi', 'badge-dark');
        if (dashHeroPanel) dashHeroPanel.classList.add('is-verifying');
        setBadge(dashHeroBadge, 'Sedang Diverifikasi', 'badge-neutral');
        if (dashPayBtn) dashPayBtn.textContent = 'Pantau Verifikasi';
        setBadge(invKpiBadge, 'Verifikasi', 'badge-dark');
        if (invKpiFoot) invKpiFoot.textContent = '#INV-2026-1201 • Bukti sedang dicek';
        if (invKpiPayBtn) invKpiPayBtn.textContent = 'Rincian';
      } else if (inv.status === 'partial') {
        setBadge(dashStatusBadge, 'Cicilan', 'badge-neutral');
        if (dashHeroPanel) dashHeroPanel.classList.remove('is-verifying');
        setBadge(dashHeroBadge, `Sisa ${formatIdr(remaining)}`, 'badge-dark');
        if (dashPayBtn) dashPayBtn.textContent = 'Bayar Sisa Tagihan';
        setBadge(invKpiBadge, 'Cicilan', 'badge-neutral');
        if (invKpiFoot) invKpiFoot.textContent = `#INV-2026-1201 • Sisa ${formatIdr(remaining)}`;
        if (invKpiPayBtn) invKpiPayBtn.textContent = 'Bayar Sisa';
      } else {
        setBadge(dashStatusBadge, inv.lastRejectionReason ? 'Perlu Upload Ulang' : 'Menunggu Bayar', inv.lastRejectionReason ? 'badge-error' : 'badge-brand');
        if (dashHeroPanel) dashHeroPanel.classList.remove('is-verifying');
        setBadge(dashHeroBadge, inv.dueLabel || 'Tempo 05 Des • H-5', 'badge-dark');
        if (dashPayBtn) dashPayBtn.textContent = 'Foto Meteran & Upload Bayar';
        setBadge(invKpiBadge, inv.lastRejectionReason ? 'Ditolak' : 'H-5 Tempo', inv.lastRejectionReason ? 'badge-error' : 'badge-brand');
        if (invKpiFoot) {
          invKpiFoot.textContent = inv.lastRejectionReason
            ? '#INV-2026-1201 • Upload ulang bukti'
            : (meterMode === 'prepaid' ? '#INV-2026-1201 • Tanpa tagihan listrik' : '#INV-2026-1201 • Sub-Meter 150 kWh');
        }
        if (invKpiPayBtn) invKpiPayBtn.textContent = 'Bayar';
      }
      if (dashHeroBadge) dashHeroBadge.classList.add('tabular');
      if (invKpiBadge) invKpiBadge.classList.add('tabular');
    }

    if (typeof refreshInvoiceTable === 'function') refreshInvoiceTable();
  };

  const renderInvoiceDetail = (invId) => {
    const inv = INVOICES[invId] || INVOICES['INV-2026-1201'];
    const isSameInvoice = activeInvoiceId === inv.id;
    activeInvoiceId = inv.id;

    const codeEl = document.getElementById('inv-detail-code');
    const periodEl = document.getElementById('inv-detail-period');
    const badgeEl = document.getElementById('inv-detail-badge');
    const heroLabelEl = document.getElementById('inv-detail-hero-label');
    const amountEl = document.getElementById('inv-detail-amount');
    const dueChipEl = document.getElementById('inv-detail-due-chip');
    const meterCardTitleEl = document.getElementById('inv-meter-card-title');
    const meterModeBadgeEl = document.getElementById('inv-meter-mode-badge');
    const meterPostpaidBody = document.getElementById('inv-meter-postpaid-body');
    const meterPrepaidBody = document.getElementById('inv-meter-prepaid-body');
    const recorderEl = document.getElementById('inv-meter-recorder');
    const tagEl = document.getElementById('inv-meter-photo-tag');
    const deltaEl = document.getElementById('inv-meter-delta');
    const costEl = document.getElementById('inv-meter-cost');
    const zoomTitleEl = document.getElementById('modal-meter-zoom-title');
    const zoomBadgeEl = document.getElementById('modal-meter-zoom-badge');
    const zoomSummaryEl = document.getElementById('modal-meter-zoom-summary');
    const zoomImgEl = document.getElementById('modal-meter-zoom-img');
    const payForm = document.getElementById('tenant-payment-form');
    const paidBox = document.getElementById('tenant-pay-paid-state');
    const payCardTitle = document.getElementById('tenant-pay-card-title');
    const payCardSubtitle = document.getElementById('tenant-pay-form-subtitle');
    const payCardIcon = document.getElementById('tenant-pay-card-icon');
    const modePill = document.getElementById('tenant-pay-mode-pill');
    const paidLabel = document.getElementById('tenant-paid-label');
    const paidVal = document.getElementById('tenant-paid-val');
    const paidBadge = document.getElementById('tenant-paid-badge');
    const paidSub = document.getElementById('tenant-paid-sub');
    const paidReceiptNo = document.getElementById('tenant-paid-receipt-no');
    const paidMethodEl = document.getElementById('tenant-paid-method');
    const paidVerifierEl = document.getElementById('tenant-paid-verifier');
    const paidVerifyCodeEl = document.getElementById('tenant-paid-verify-code');
    const paidOverpayRow = document.getElementById('tenant-paid-overpay-row');
    const paidOverpayLabel = document.getElementById('tenant-paid-overpay-label');
    const paidOverpayVal = document.getElementById('tenant-paid-overpay-val');
    const paidNoteEl = document.getElementById('tenant-paid-note');
    const paidReceiptBtn = document.getElementById('tenant-paid-receipt-btn');
    const payAmtInput = document.getElementById('tenant-pay-amount');
    const qrisAmountEl = document.getElementById('inv-qris-amount');

    const isPrepaidInvoice = inv.id === 'INV-2026-1201' && meterMode === 'prepaid';
    const meterCard = document.getElementById('inv-detail-meter-card');
    if (meterCard) {
      meterCard.hidden = false;
      meterCard.classList.toggle('is-prepaid', isPrepaidInvoice);
    }
    if (meterPostpaidBody) meterPostpaidBody.hidden = isPrepaidInvoice;
    if (meterPrepaidBody) meterPrepaidBody.hidden = !isPrepaidInvoice;
    if (meterCardTitleEl) {
      meterCardTitleEl.textContent = isPrepaidInvoice
        ? 'Listrik Kamar • Token PLN Prabayar'
        : 'Bukti Foto Angka Meteran Listrik';
    }
    if (meterModeBadgeEl) {
      meterModeBadgeEl.textContent = isPrepaidInvoice ? 'Token PLN' : 'Sub-Meter';
      meterModeBadgeEl.className = `badge ${isPrepaidInvoice ? 'badge-neutral' : 'badge-brand'} badge-sm`;
    }

    const heroPanelEl = document.getElementById('inv-detail-hero-panel');
    if (heroPanelEl) {
      heroPanelEl.classList.toggle('is-verifying', inv.status === 'verifying');
    }

    if (payForm) {
      const amtWrap = payAmtInput?.closest('.input-wrapper');
      const amtTarget = payAmtInput?.closest('.pill-input-box') || payAmtInput;
      if (amtWrap && amtTarget) clearFieldError(amtWrap, amtTarget);
      if (payAmtInput) delete payAmtInput.dataset.payTouched;

      if (!isSameInvoice) {
        setPayMethodOption('bca');
        switchPayChannelTab('transfer', false);
        const proofInput = document.getElementById('tenant-pay-proof-input');
        const proofZone = payForm.querySelector('[data-dropzone="tenant-pay-proof-input"]');
        const proofWrap = proofZone?.closest('.input-wrapper');
        if (proofWrap && proofZone) clearFieldError(proofWrap, proofZone);
        if (proofInput) proofInput.value = '';
        syncPayMethodHints('bca');
      }
    }

    const canPay = isPayableStatus(inv.status);
    const remainingPrincipal = getRemainingPrincipal(inv);
    if (creditBoxEl) {
      creditBoxEl.hidden = !canPay || availableCreditBalance <= 0;
      if (!canPay && useCreditCheckbox) useCreditCheckbox.checked = false;
      const applicableCredit = Math.min(availableCreditBalance, remainingPrincipal);
      if (creditAvailSubEl) {
        creditAvailSubEl.textContent = `Credit Balance tersedia: ${formatIdr(availableCreditBalance)}`;
      }
      if (creditBadgeEl) {
        creditBadgeEl.textContent = `-${formatIdr(applicableCredit)}`;
      }
      creditBoxEl.classList.toggle('is-applied', Boolean(useCreditCheckbox?.checked && canPay));
    }

    const creditApplied = getActiveCreditApplied(inv);
    const remainingDue = canPay ? Math.max(0, remainingPrincipal - creditApplied) : inv.amount;

    const policyNoteEl = document.getElementById('inv-detail-policy-note');
    const transferMemoEl = document.getElementById('inv-transfer-memo');

    if (codeEl) codeEl.textContent = `Rincian #${inv.id}`;
    if (periodEl) periodEl.textContent = `Periode ${inv.period} • Kamar 102 (Standard Single)`;
    setBadge(badgeEl, inv.statusText, inv.statusClass);
    if (heroLabelEl) heroLabelEl.textContent = inv.heroLabel;
    if (amountEl) amountEl.textContent = formatIdr(inv.amount);
    if (qrisAmountEl) qrisAmountEl.textContent = formatIdr(remainingDue);
    if (transferMemoEl) transferMemoEl.textContent = `Kamar 102 • #${inv.id}`;
    if (dueChipEl) {
      dueChipEl.textContent = inv.dueLabel;
      dueChipEl.className = `badge ${inv.status === 'paid' ? 'badge-brand' : 'badge-dark'} badge-sm tabular`;
    }
    if (policyNoteEl) {
      if (inv.status === 'paid') {
        policyNoteEl.textContent = `Terverifikasi lunas pada ${inv.paidInfo} • Kwitansi ${inv.receiptRef}.`;
      } else if (inv.status === 'verifying') {
        policyNoteEl.textContent = 'Bukti pembayaran sedang diverifikasi Keuangan Cabang; hitungan denda dijeda sejak pengiriman.';
      } else if (inv.status === 'partial') {
        policyNoteEl.textContent = `Cicilan ${formatIdr(getApprovedPrincipal(inv))} terverifikasi Finance • Sisa tagihan ${formatIdr(remainingPrincipal)}.`;
      } else {
        policyNoteEl.textContent = inv.policyNote || 'Masa tenggang 3 hari setelah jatuh tempo • Denda keterlambatan Rp 25.000/hari setelahnya.';
      }
    }
    if (recorderEl) {
      recorderEl.textContent = isPrepaidInvoice
        ? 'ID Meter PLN Kamar 102 • Pembelian token mandiri'
        : inv.meterRecorder;
    }
    if (tagEl) tagEl.textContent = inv.meterTag;
    if (deltaEl) deltaEl.textContent = inv.meterDelta;
    if (costEl) costEl.textContent = inv.meterCost;

    if (zoomTitleEl) zoomTitleEl.textContent = `Pembacaan Meteran Kamar 102 (${inv.meterCurrent})`;
    if (zoomBadgeEl) zoomBadgeEl.textContent = inv.meterZoomBadge || inv.meterRecorder;
    if (zoomImgEl) zoomImgEl.alt = `Pratinjau diperbesar foto angka sub-meter listrik Kamar 102 (${inv.period}: ${inv.meterCurrent})`;
    if (zoomSummaryEl) {
      zoomSummaryEl.textContent = '';
      const sPrev = document.createElement('strong');
      sPrev.textContent = inv.meterPrev;
      const sCurr = document.createElement('strong');
      sCurr.textContent = inv.meterCurrent;
      const sDiff = document.createElement('strong');
      sDiff.textContent = inv.meterDiff;
      const sCost = document.createElement('strong');
      sCost.textContent = inv.meterCost;
      zoomSummaryEl.append(
        document.createTextNode('Angka periode sebelumnya '),
        sPrev,
        document.createTextNode(' → pembacaan saat ini '),
        sCurr,
        document.createTextNode(' (selisih '),
        sDiff,
        document.createTextNode(' × Rp 1.700 = '),
        sCost,
        document.createTextNode(').')
      );
    }

    renderInvoiceItems(inv, creditApplied);

    if (payAlertBox) {
      const hasRejection = canPay && Boolean(inv.lastRejectionReason);
      const hasApprovedPartial = inv.status === 'partial' && getApprovedPrincipal(inv) > 0;
      payAlertBox.hidden = !(hasRejection || hasApprovedPartial);
      payAlertBox.classList.toggle('is-rejected', hasRejection);
      if (payPartialReceiptBtn) {
        payPartialReceiptBtn.hidden = !hasApprovedPartial;
        payPartialReceiptBtn.setAttribute('data-tenant-open-receipt', inv.id);
      }
      if (hasRejection) {
        if (payAlertTitle) payAlertTitle.textContent = 'Bukti Pembayaran Ditolak Finance';
        if (payAlertDesc) {
          payAlertDesc.textContent = hasApprovedPartial
            ? `${inv.lastRejectionReason} Cicilan sebelumnya (${formatIdr(getApprovedPrincipal(inv))}) tetap tercatat; silakan unggah ulang bukti untuk sisa ${formatIdr(remainingPrincipal)}.`
            : `${inv.lastRejectionReason} Silakan unggah ulang foto bukti transaksi yang jelas dan sesuai nominal.`;
        }
      } else if (hasApprovedPartial) {
        if (payAlertTitle) payAlertTitle.textContent = `Cicilan Terverifikasi (${formatIdr(getApprovedPrincipal(inv))})`;
        if (payAlertDesc) {
          payAlertDesc.textContent = `Kwitansi cicilan sudah tersedia. Sisa tagihan saat ini ${formatIdr(remainingPrincipal)} — silakan kirim pelunasan atau cicilan berikutnya.`;
        }
      }
    }

    if (payForm && paidBox) {
      payForm.hidden = !canPay;
      paidBox.hidden = canPay;
      if (payCardTitle) {
        payCardTitle.textContent = canPay
          ? (inv.status === 'partial' ? 'Unggah Cicilan / Pelunasan Sisa' : 'Unggah Bukti Pembayaran')
          : (inv.status === 'verifying' ? 'Status Verifikasi Pembayaran' : 'Status Pelunasan & Kwitansi');
      }
      if (payCardSubtitle) {
        payCardSubtitle.textContent = canPay
          ? 'Kirim struk transfer atau resi QRIS ke Keuangan Cabang'
          : (inv.status === 'verifying'
            ? 'Bukti bayar sedang dicek oleh Keuangan Cabang'
            : 'Pembayaran telah diverifikasi Keuangan Cabang');
      }
      if (payCardIcon) {
        payCardIcon.className = `icon-box icon-box-sm ${inv.status === 'verifying' ? 'icon-box-neutral' : 'icon-box-brand'} is-circle`;
        const iconSvg = document.createElementNS(svgNs, 'svg');
        iconSvg.setAttribute('aria-hidden', 'true');
        iconSvg.setAttribute('width', '16');
        iconSvg.setAttribute('height', '16');
        iconSvg.setAttribute('viewBox', '0 0 24 24');
        iconSvg.setAttribute('fill', 'none');
        iconSvg.setAttribute('stroke', 'currentColor');
        iconSvg.setAttribute('stroke-width', '2');
        if (canPay) {
          const p = document.createElementNS(svgNs, 'path');
          p.setAttribute('d', 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4');
          const poly = document.createElementNS(svgNs, 'polyline');
          poly.setAttribute('points', '17 8 12 3 7 8');
          const line = document.createElementNS(svgNs, 'line');
          line.setAttribute('x1', '12');
          line.setAttribute('y1', '3');
          line.setAttribute('x2', '12');
          line.setAttribute('y2', '15');
          iconSvg.append(p, poly, line);
        } else if (inv.status === 'verifying') {
          const c = document.createElementNS(svgNs, 'circle');
          c.setAttribute('cx', '12');
          c.setAttribute('cy', '12');
          c.setAttribute('r', '10');
          const poly = document.createElementNS(svgNs, 'polyline');
          poly.setAttribute('points', '12 6 12 12 16 14');
          iconSvg.append(c, poly);
        } else {
          const p = document.createElementNS(svgNs, 'path');
          p.setAttribute('d', 'M22 11.08V12a10 10 0 1 1-5.93-9.14');
          const poly = document.createElementNS(svgNs, 'polyline');
          poly.setAttribute('points', '22 4 12 14.01 9 11.01');
          iconSvg.append(p, poly);
        }
        payCardIcon.replaceChildren(iconSvg);
      }
      if (modePill) {
        modePill.textContent = inv.status === 'pending'
          ? 'Manual / Cicilan'
          : (inv.status === 'partial' ? 'Cicilan Sebagian' : inv.statusText);
        modePill.className = `badge ${inv.statusClass} badge-sm`;
      }

      if (!canPay) {
        const pendingSub = inv.status === 'verifying' ? inv.pendingSubmission : null;
        const cashVal = pendingSub ? pendingSub.cashAmount : (inv.paidAmount || 0);
        const credVal = pendingSub ? pendingSub.creditApplied : (inv.creditApplied || 0);
        const overpayVal = pendingSub ? (pendingSub.overpayAmount || 0) : (inv.overpayAmount || 0);
        const overpayAction = pendingSub ? pendingSub.overpayAction : inv.overpayAction;
        const overpayDest = pendingSub ? pendingSub.overpayRefundDest : inv.overpayRefundDest;
        const settledAmt = pendingSub
          ? (cashVal + credVal)
          : ((inv.paidAmount || 0) + (inv.creditApplied || 0) + overpayVal || inv.amount);
        const isPartial = inv.status === 'verifying' && ((getApprovedPrincipal(inv) + (pendingSub ? pendingSub.appliedToInvoice + pendingSub.creditApplied : 0)) < inv.amount);
        const methodText = pendingSub
          ? (cashVal === 0 && credVal > 0 ? 'Credit Balance (Saldo Kelebihan Bayar)' : pendingSub.methodLabel)
          : (inv.payMethodLabel || 'Transfer Bank BCA (Sesama Rekening)');
        const creditNote = (credVal > 0 && cashVal > 0) ? ` + Credit Balance ${formatIdr(credVal)}` : '';

        if (paidLabel) {
          paidLabel.textContent = inv.status === 'verifying'
            ? (isPartial ? 'Cicilan Menunggu Verifikasi Cabang' : 'Menunggu Verifikasi Keuangan Cabang')
            : 'Pembayaran Lunas Terverifikasi';
        }
        if (paidVal) paidVal.textContent = formatIdr(settledAmt);
        if (paidBadge) {
          paidBadge.textContent = inv.status === 'verifying' ? 'Dalam Antrean Verifikasi' : 'Terverifikasi Finance';
          paidBadge.className = `badge ${inv.status === 'verifying' ? 'badge-dark' : 'badge-brand'} badge-sm`;
        }
        if (paidSub) {
          const projectedRemaining = Math.max(0, getRemainingPrincipal(inv) - (pendingSub ? pendingSub.appliedToInvoice + pendingSub.creditApplied : 0));
          paidSub.textContent = inv.status === 'verifying'
            ? (isPartial
              ? `Sisa tagihan ${formatIdr(projectedRemaining)} dari ${formatIdr(inv.amount)}`
              : (overpayVal > 0 ? `Termasuk kelebihan bayar +${formatIdr(overpayVal)}` : 'Sedang ditinjau staf Keuangan Cabang'))
            : (inv.paidInfo || 'Kwitansi resmi siap diunduh');
        }
        if (paidReceiptNo) {
          paidReceiptNo.textContent = inv.status === 'verifying' ? 'Menunggu terbit pasca verifikasi' : (inv.receiptRef || '-');
        }
        if (paidMethodEl) {
          paidMethodEl.textContent = `${methodText}${creditNote}`;
        }
        if (paidVerifierEl) {
          paidVerifierEl.textContent = inv.status === 'verifying'
            ? 'Antrean Keuangan Cabang'
            : (inv.paidInfo || 'Nadia Kusuma (Keuangan)');
        }
        if (paidVerifyCodeEl) {
          paidVerifyCodeEl.textContent = inv.status === 'verifying' ? 'Menunggu validasi' : (inv.verifyCode || '-');
        }
        if (paidOverpayRow) {
          paidOverpayRow.hidden = overpayVal <= 0;
          if (overpayVal > 0) {
            if (paidOverpayLabel) {
              paidOverpayLabel.textContent = overpayAction === 'refund'
                ? 'Permintaan Refund Kelebihan'
                : 'Kelebihan ke Credit Balance';
            }
            if (paidOverpayVal) {
              paidOverpayVal.textContent = overpayAction === 'refund'
                ? `${formatIdr(overpayVal)} → ${overpayDest || 'Rekening Penghuni'} (${inv.status === 'paid' ? 'Proses H+3' : 'Menunggu Verifikasi'})`
                : `+${formatIdr(overpayVal)} (${inv.status === 'paid' ? 'Aktif di Saldo' : 'Masuk Pasca Verifikasi'})`;
            }
          }
        }
        if (paidNoteEl) {
          paidNoteEl.textContent = inv.status === 'verifying'
            ? 'Sidik berkas bukti pembayaran sudah tercatat. Hitungan denda keterlambatan otomatis dijeda selama proses verifikasi.'
            : 'Bukti pembayaran tervalidasi anti-duplikat, tercatat pada buku kas cabang, dan kwitansi resmi sah sebagai bukti pelunasan.';
        }

        const step1Desc = document.getElementById('tenant-paid-step-1-desc');
        const step2El = document.getElementById('tenant-paid-step-2');
        const step2Desc = document.getElementById('tenant-paid-step-2-desc');
        const step3El = document.getElementById('tenant-paid-step-3');
        const step3Desc = document.getElementById('tenant-paid-step-3-desc');
        const paidAuditCard = document.getElementById('tenant-paid-audit-card');
        const paidQrSvg = document.getElementById('tenant-paid-qr-svg');
        const paidAuditSub = document.getElementById('tenant-paid-audit-sub');
        const paidCopyBtn = document.getElementById('tenant-paid-copy-code-btn');
        const paidBentoLedger = document.getElementById('tenant-paid-bento-ledger');
        const paidBentoLedgerSub = document.getElementById('tenant-paid-bento-ledger-sub');
        const paidBentoPenalty = document.getElementById('tenant-paid-bento-penalty');
        const paidBentoPenaltySub = document.getElementById('tenant-paid-bento-penalty-sub');

        if (paidBentoLedger) {
          paidBentoLedger.textContent = inv.status === 'verifying' ? 'Menunggu' : 'Tercatat';
        }
        if (paidBentoLedgerSub) {
          paidBentoLedgerSub.textContent = inv.status === 'verifying' ? 'Antrean verifikasi kas' : 'Jurnal Cabang Cilandak';
        }
        if (paidBentoPenalty) {
          paidBentoPenalty.textContent = inv.status === 'verifying' ? 'Dijeda' : 'Rp 0';
        }
        if (paidBentoPenaltySub) {
          paidBentoPenaltySub.textContent = inv.status === 'verifying' ? 'Aman selama proses cek' : 'Lunas Tepat Waktu';
        }

        const activeRefPrefix = getChannelPrefix(
          pendingSub ? pendingSub.methodCode : (inv.payMethodCode || 'bca'),
          cashVal,
          credVal
        );
        const refLabel = inv.transferRef || `${activeRefPrefix}-${String(inv.id || '').replace('INV-', '')}-${String(inv.verifyCode || '').slice(-4)}`;

        if (step1Desc) {
          step1Desc.textContent = (cashVal === 0 && credVal > 0)
            ? `Pelunasan otomatis saldo Credit Balance • Ref. ${refLabel}`
            : (inv.payMethodCode === 'cash'
              ? `Pembayaran tunai diterima di Loket Cabang • Ref. ${refLabel}`
              : `Sidik berkas tervalidasi unik • Ref. ${refLabel}`);
        }
        if (step2El) {
          step2El.className = `billing-paid-step ${inv.status === 'verifying' ? 'is-active' : 'is-done'}`;
        }
        if (step2Desc) {
          step2Desc.textContent = inv.status === 'verifying'
            ? 'Sedang ditinjau oleh Nadia Kusuma (Keuangan Cabang)'
            : `Disetujui ${inv.paidInfo || 'Nadia Kusuma (Keuangan)'}`;
        }
        if (step3El) {
          step3El.className = `billing-paid-step ${inv.status === 'paid' ? 'is-done' : ''}`;
        }
        if (step3Desc) {
          step3Desc.textContent = inv.status === 'verifying'
            ? 'Kwitansi resmi dan entri Buku Kas terbit setelah disetujui Finance'
            : `${inv.receiptRef || '#KWT'} tercatat pada Buku Kas Cabang Cilandak`;
        }
        if (paidAuditCard) {
          paidAuditCard.hidden = inv.status !== 'paid';
          if (inv.status === 'paid') {
            if (paidQrSvg) renderReceiptQrPattern(paidQrSvg, inv.verifyCode);
            if (paidAuditSub) paidAuditSub.textContent = `rumakost.id/verify/${inv.verifyCode}`;
            if (paidCopyBtn) {
              paidCopyBtn.setAttribute('data-copy-text', inv.verifyCode);
              paidCopyBtn.setAttribute('data-copy-toast', `Kode validasi ${inv.verifyCode} berhasil disalin.`);
            }
          }
        }
        if (simVerifyBar) {
          simVerifyBar.hidden = inv.status !== 'verifying';
        }
        if (paidReceiptBtn) {
          paidReceiptBtn.hidden = inv.status !== 'paid';
          paidReceiptBtn.setAttribute('data-tenant-open-receipt', inv.id);
        }
      } else {
        if (simVerifyBar) simVerifyBar.hidden = true;
        if (payAmtInput) {
          payAmtInput.value = Number(remainingDue).toLocaleString('id-ID');
        }
      }
    }

    syncOverpayUI();
    syncZeroCashCreditUI(inv, remainingDue, creditApplied);
    renderInvoiceLedgerCard(inv);

    const activeBentoMonth = inv.id === 'INV-2026-1001'
      ? 'okt'
      : (inv.id === 'INV-2026-1101' ? 'nov' : 'des');
    root.querySelectorAll('[data-meter-bento-month]').forEach(tile => {
      tile.classList.toggle('is-active', tile.getAttribute('data-meter-bento-month') === activeBentoMonth);
    });

    const periodSelectWrap = document.getElementById('inv-period-select-wrap');
    const periodSelectLabel = document.getElementById('inv-period-select-label');
    const periodSelectHidden = document.getElementById('inv-period-select-value');
    const periodPrevBtn = document.getElementById('inv-period-prev');
    const periodNextBtn = document.getElementById('inv-period-next');
    const orderedIds = Object.keys(INVOICES);
    const currentIdx = orderedIds.indexOf(inv.id);

    if (periodSelectWrap) {
      if (periodSelectLabel) periodSelectLabel.textContent = inv.period;
      if (periodSelectHidden) periodSelectHidden.value = inv.id;
      periodSelectWrap.querySelectorAll('.select-option').forEach(opt => {
        const isMatch = opt.getAttribute('data-value') === inv.id;
        opt.classList.toggle('is-selected', isMatch);
        opt.setAttribute('aria-selected', String(isMatch));
      });
      const statusMeta = periodSelectWrap.querySelector(`[data-period-status="${inv.id}"]`);
      if (statusMeta) {
        statusMeta.textContent = `#${inv.id} • ${inv.statusText}`;
        statusMeta.classList.toggle('is-pending', isPayableStatus(inv.status));
      }
    }

    if (periodPrevBtn) {
      const olderId = currentIdx >= 0 && currentIdx < orderedIds.length - 1 ? orderedIds[currentIdx + 1] : null;
      periodPrevBtn.disabled = !olderId;
      periodPrevBtn.title = olderId ? `Bulan sebelumnya (${INVOICES[olderId].period})` : 'Sudah di periode paling awal';
    }
    if (periodNextBtn) {
      const newerId = currentIdx > 0 ? orderedIds[currentIdx - 1] : null;
      periodNextBtn.disabled = !newerId;
      periodNextBtn.title = newerId ? `Bulan berikutnya (${INVOICES[newerId].period})` : 'Sudah di periode terbaru';
    }
  };

  const periodSelectHidden = document.getElementById('inv-period-select-value');
  const periodPrevBtn = document.getElementById('inv-period-prev');
  const periodNextBtn = document.getElementById('inv-period-next');
  if (periodSelectHidden) {
    periodSelectHidden.addEventListener('change', () => {
      const nextId = periodSelectHidden.value;
      if (nextId && INVOICES[nextId] && nextId !== activeInvoiceId) {
        renderInvoiceDetail(nextId);
      }
    });
  }
  if (periodPrevBtn) {
    periodPrevBtn.addEventListener('click', () => {
      const orderedIds = Object.keys(INVOICES);
      const idx = orderedIds.indexOf(activeInvoiceId);
      if (idx >= 0 && idx < orderedIds.length - 1) {
        renderInvoiceDetail(orderedIds[idx + 1]);
      }
    });
  }
  if (periodNextBtn) {
    periodNextBtn.addEventListener('click', () => {
      const orderedIds = Object.keys(INVOICES);
      const idx = orderedIds.indexOf(activeInvoiceId);
      if (idx > 0) {
        renderInvoiceDetail(orderedIds[idx - 1]);
      }
    });
  }

  if (useCreditCheckbox) {
    useCreditCheckbox.addEventListener('change', () => {
      const currentInv = INVOICES[activeInvoiceId];
      if (!currentInv || !isPayableStatus(currentInv.status)) return;
      const creditApplied = getActiveCreditApplied(currentInv);
      const remainingDue = Math.max(0, getRemainingPrincipal(currentInv) - creditApplied);
      if (creditBoxEl) creditBoxEl.classList.toggle('is-applied', useCreditCheckbox.checked);
      renderInvoiceItems(currentInv, creditApplied);
      const qrisAmountEl = document.getElementById('inv-qris-amount');
      if (qrisAmountEl) qrisAmountEl.textContent = formatIdr(remainingDue);
      const payAmtInput = document.getElementById('tenant-pay-amount');
      if (payAmtInput) {
        payAmtInput.value = Number(remainingDue).toLocaleString('id-ID');
        delete payAmtInput.dataset.payTouched;
        const amtWrap = payAmtInput.closest('.input-wrapper');
        const amtTarget = payAmtInput.closest('.pill-input-box') || payAmtInput;
        if (amtWrap && amtTarget) clearFieldError(amtWrap, amtTarget);
      }
      syncOverpayUI();
      syncZeroCashCreditUI(currentInv, remainingDue, creditApplied);
      if (window.showToast) {
        window.showToast(
          useCreditCheckbox.checked
            ? `Potongan Credit Balance ${formatIdr(creditApplied)} diterapkan pada tagihan ini.`
            : 'Potongan Credit Balance dibatalkan.',
          useCreditCheckbox.checked ? 'brand' : 'neutral',
          false
        );
      }
    });
  }

  const qrisDownloadBtn = document.getElementById('tenant-qris-download-btn');
  if (qrisDownloadBtn) {
    qrisDownloadBtn.addEventListener('click', () => {
      const svgEl = document.getElementById('tenant-qris-svg');
      if (!svgEl) return;
      const svgText = new XMLSerializer().serializeToString(svgEl);
      const svgBlob = new Blob([svgText], { type: 'image/svg+xml;charset=utf-8' });
      const blobUrl = URL.createObjectURL(svgBlob);
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = 360;
        canvas.height = 420;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.fillStyle = '#0F172A';
          ctx.font = '700 18px Poppins, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('QRIS RUMAKOST CILANDAK EXEC', canvas.width / 2, 36);
          ctx.fillStyle = '#475569';
          ctx.font = '500 13px Poppins, sans-serif';
          ctx.fillText('NMID: ID1020048829104 • a.n. Hendra Wijaya', canvas.width / 2, 58);
          ctx.drawImage(img, 40, 80, 280, 280);
          ctx.fillStyle = '#EA580C';
          ctx.font = '600 12px Poppins, sans-serif';
          ctx.fillText('Pastikan nama merchant sesuai sebelum bayar', canvas.width / 2, 392);
          const link = document.createElement('a');
          link.download = 'QRIS-Rumakost-Cilandak.png';
          link.href = canvas.toDataURL('image/png');
          link.click();
        }
        URL.revokeObjectURL(blobUrl);
        if (window.showToast) {
          window.showToast('Kode QRIS resmi Cabang Cilandak berhasil diunduh.', 'brand', false);
        }
      };
      img.onerror = () => {
        URL.revokeObjectURL(blobUrl);
        if (window.showToast) {
          window.showToast('Gagal menyiapkan gambar QRIS untuk diunduh.', 'error', true);
        }
      };
      img.src = blobUrl;
    });
  }

  root.addEventListener('click', (e) => {
    const openInvBtn = e.target.closest('[data-tenant-open-invoice]');
    if (openInvBtn) {
      const invId = openInvBtn.getAttribute('data-tenant-open-invoice');
      const shouldFocusChannel = openInvBtn.hasAttribute('data-tenant-focus-channel');
      if (invId && INVOICES[invId]) {
        renderInvoiceDetail(invId);
        switchTenantView('invoice-detail', !shouldFocusChannel);
        if (shouldFocusChannel) {
          const channelCard = document.getElementById('tenant-official-channel-card');
          const transferTab = document.getElementById('tab-pay-transfer');
          requestAnimationFrame(() => {
            if (channelCard) {
              channelCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
              channelCard.classList.remove('is-channel-focused');
              void channelCard.offsetWidth;
              channelCard.classList.add('is-channel-focused');
              setTimeout(() => channelCard.classList.remove('is-channel-focused'), 1800);
            }
            if (transferTab) transferTab.focus({ preventScroll: true });
          });
        }
      }
      return;
    }

    const openReceiptBtn = e.target.closest('[data-tenant-open-receipt]');
    if (openReceiptBtn) {
      const invId = openReceiptBtn.getAttribute('data-tenant-open-receipt');
      const inv = INVOICES[invId] || INVOICES['INV-2026-1101'];
      const paidInfoParts = String(inv.paidInfo || 'Terverifikasi Cabang • Nadia Kusuma (Keuangan)').split('•').map(s => s.trim());
      const paidDateText = paidInfoParts[0] || 'Terverifikasi Cabang';
      const verifierText = paidInfoParts[1] || 'Nadia Kusuma (Keuangan Cabang)';
      const cashPaid = Number(inv.paidAmount || 0);
      const creditUsed = Number(inv.creditApplied || 0);
      const overpayVal = Number(inv.overpayAmount || 0);
      const principalPaid = Math.min(Number(inv.amount || 0), cashPaid + creditUsed);
      const paidTotal = (cashPaid + creditUsed + overpayVal) || Number(inv.amount || 0);
      const remaining = Math.max(0, Number(inv.amount || 0) - principalPaid);
      const isPartial = inv.status === 'partial' || remaining > 0;

      const rTitle = document.getElementById('modal-receipt-title');
      const rDocNo = document.getElementById('receipt-doc-no');
      const rStatusBadge = document.getElementById('receipt-status-badge');
      const rTenantName = document.getElementById('receipt-tenant-name');
      const rTenantRoom = document.getElementById('receipt-tenant-room');
      const rContractRef = document.getElementById('receipt-contract-ref');
      const rRef = document.getElementById('receipt-inv-ref');
      const rPeriod = document.getElementById('receipt-period');
      const rPaidDate = document.getElementById('receipt-paid-date');
      const rChannel = document.getElementById('receipt-channel');
      const rTransferRef = document.getElementById('receipt-transfer-ref');
      const rItemsWrap = document.getElementById('receipt-line-items');
      const rInvoiceTotal = document.getElementById('receipt-invoice-total');
      const rCreditRow = document.getElementById('receipt-credit-row');
      const rCreditVal = document.getElementById('receipt-credit-val');
      const rCashRow = document.getElementById('receipt-cash-row');
      const rCashLabel = document.getElementById('receipt-cash-label');
      const rCashVal = document.getElementById('receipt-cash-val');
      const rAmountLabel = document.getElementById('receipt-amount-label');
      const rAmount = document.getElementById('receipt-amount');
      const rRemaining = document.getElementById('receipt-remaining');
      const rOverpayRow = document.getElementById('receipt-overpay-row');
      const rOverpayLabel = document.getElementById('receipt-overpay-label');
      const rOverpayVal = document.getElementById('receipt-overpay');
      const rTerbilang = document.getElementById('receipt-terbilang');
      const rStampNote = document.getElementById('receipt-stamp-note');
      const rIssuedPlace = document.getElementById('receipt-issued-place');
      const rVerifier = document.getElementById('receipt-verifier');
      const rCode = document.getElementById('receipt-verify-code');
      const rVerifyUrl = document.getElementById('receipt-verify-url');
      const rCopyBtn = document.getElementById('tenant-receipt-copy-btn');
      const rQrSvg = document.getElementById('receipt-qr-svg');

      const methodCode = inv.payMethodCode || (inv.payMethodLabel?.toLowerCase().includes('qris') ? 'qris' : (inv.payMethodLabel?.toLowerCase().includes('tunai') ? 'cash' : 'bca'));
      const refPrefix = getChannelPrefix(methodCode, cashPaid, creditUsed);
      const transferRef = inv.transferRef || `${refPrefix}-${String(inv.id || '').replace('INV-', '')}-${String(inv.verifyCode || '').slice(-4)}`;
      const baseMethodLabel = inv.payMethodLabel || 'Transfer Bank BCA (Sesama Rekening)';
      const channelText = (cashPaid === 0 && creditUsed > 0)
        ? 'Credit Balance (Saldo Kelebihan Bayar)'
        : (creditUsed > 0 ? `${baseMethodLabel} + Credit Balance` : baseMethodLabel);
      const cashReceived = cashPaid + overpayVal;
      const needsStampDuty = paidTotal > 5000000;

      if (rTitle) rTitle.textContent = `Kwitansi ${inv.receiptRef}`;
      if (rDocNo) rDocNo.textContent = inv.receiptRef;
      if (rStatusBadge) {
        rStatusBadge.textContent = isPartial ? 'CICILAN' : 'LUNAS';
        rStatusBadge.className = `badge ${isPartial ? 'badge-neutral' : 'badge-brand'} badge-sm`;
      }
      if (rTenantName) rTenantName.textContent = inv.tenantName || 'Rina Novita';
      if (rTenantRoom) rTenantRoom.textContent = inv.roomLabel || 'Kamar 102 • Standard Single';
      if (rContractRef) rContractRef.textContent = inv.contractRef || 'Kontrak #KTR-CIL-2026-102';
      if (rRef) rRef.textContent = `#${inv.id}`;
      if (rPeriod) rPeriod.textContent = getPeriodRangeLabel(inv.period);
      if (rPaidDate) rPaidDate.textContent = paidDateText;
      if (rChannel) rChannel.textContent = channelText;
      if (rTransferRef) rTransferRef.textContent = transferRef;

      if (rItemsWrap) {
        rItemsWrap.textContent = '';
        (inv.items || []).forEach(item => {
          const row = document.createElement('div');
          row.className = 'card-kv-row';
          const lbl = document.createElement('span');
          lbl.className = 'card-kv-label';
          let itemLabel = item.label;
          if (itemLabel.startsWith('Sub-Meter Listrik') && inv.meterPrev && inv.meterCurrent) {
            const prevNum = String(inv.meterPrev).replace(/\s*kWh$/i, '');
            const rateDetail = itemLabel.split('•')[1]?.trim();
            itemLabel = rateDetail
              ? `Sub-Meter Listrik (${prevNum} → ${inv.meterCurrent} • ${rateDetail})`
              : `Sub-Meter Listrik (${prevNum} → ${inv.meterCurrent})`;
          }
          lbl.textContent = itemLabel;
          const val = document.createElement('span');
          val.className = 'card-kv-val tabular';
          val.textContent = item.val;
          row.append(lbl, val);
          rItemsWrap.appendChild(row);
        });
      }

      if (rInvoiceTotal) rInvoiceTotal.textContent = formatIdr(inv.amount);
      if (rCreditRow) {
        rCreditRow.hidden = creditUsed <= 0;
        if (rCreditVal && creditUsed > 0) {
          rCreditVal.textContent = `-${formatIdr(creditUsed)}`;
        }
      }
      if (rCashRow) {
        rCashRow.hidden = creditUsed <= 0;
        if (creditUsed > 0) {
          if (rCashLabel) {
            rCashLabel.textContent = cashReceived > 0 ? 'Nominal Diterima via Kanal' : 'Nominal Dibayar via Transfer/Tunai';
          }
          if (rCashVal) {
            rCashVal.textContent = cashReceived > 0 ? formatIdr(cashReceived) : 'Rp 0 (Penuh dari Credit Balance)';
          }
        }
      }
      if (rAmountLabel) {
        rAmountLabel.textContent = creditUsed > 0
          ? (isPartial ? 'Total Terbayar (Cicilan)' : 'Total Pelunasan (Lunas)')
          : (isPartial ? 'Jumlah Dibayarkan (Cicilan)' : 'Jumlah Dibayarkan (Lunas)');
      }
      if (rAmount) rAmount.textContent = formatIdr(paidTotal);
      if (rRemaining) rRemaining.textContent = isPartial ? formatIdr(remaining) : 'Rp 0 (Lunas)';
      if (rOverpayRow) {
        rOverpayRow.hidden = overpayVal <= 0;
        if (overpayVal > 0) {
          if (rOverpayLabel) {
            rOverpayLabel.textContent = inv.overpayAction === 'refund'
              ? `Kelebihan Diajukan Refund (${inv.overpayRefundDest || 'Rekening Penghuni'})`
              : 'Kelebihan Masuk Credit Balance';
          }
          if (rOverpayVal) {
            rOverpayVal.textContent = inv.overpayAction === 'refund'
              ? `${formatIdr(overpayVal)} (Proses H+3)`
              : `+${formatIdr(overpayVal)}`;
          }
        }
      }
      if (rTerbilang) {
        if (creditUsed > 0 && cashReceived === 0) {
          rTerbilang.textContent = `${toIndonesianWords(paidTotal)} (dipotong penuh dari saldo Credit Balance)`;
        } else if (creditUsed > 0) {
          rTerbilang.textContent = `${toIndonesianWords(paidTotal)} (pembayaran ${formatIdr(cashReceived)} + Credit Balance ${formatIdr(creditUsed)})`;
        } else {
          rTerbilang.textContent = toIndonesianWords(paidTotal);
        }
      }
      if (rStampNote) {
        rStampNote.classList.toggle('is-required', needsStampDuty);
        rStampNote.textContent = needsStampDuty
          ? 'Objek Bea Meterai Rp 10.000 (nominal > Rp 5.000.000 sesuai UU No. 10/2020).'
          : 'Bebas Bea Meterai (nominal ≤ Rp 5.000.000 sesuai UU No. 10/2020).';
      }
      if (rIssuedPlace) rIssuedPlace.textContent = `Diterbitkan di Jakarta • ${paidDateText}`;
      if (rVerifier) rVerifier.textContent = `Diverifikasi oleh ${verifierText}`;
      if (rCode) rCode.textContent = `Kode Validasi: ${inv.verifyCode}`;
      if (rVerifyUrl) rVerifyUrl.textContent = `Verifikasi: rumakost.id/verify/${inv.verifyCode}`;
      if (rCopyBtn) {
        rCopyBtn.setAttribute('data-copy-text', inv.verifyCode);
        rCopyBtn.setAttribute('data-copy-toast', `Kode validasi ${inv.verifyCode} berhasil disalin.`);
      }
      renderReceiptQrPattern(rQrSvg, inv.verifyCode);

      if (typeof window.openModalById === 'function') {
        window.openModalById('modal-tenant-receipt', openReceiptBtn);
      }
    }
  });

  const payForm = document.getElementById('tenant-payment-form');
  if (payForm) {
    const payAmtInput = document.getElementById('tenant-pay-amount');
    const proofInputEl = document.getElementById('tenant-pay-proof-input');
    const getProofSig = (file) => (file ? `${file.name}::${file.size}::${file.lastModified || 0}` : '');

    if (proofInputEl) {
      proofInputEl.addEventListener('dropzone:selected', (ev) => {
        const file = ev.detail?.file;
        const zone = ev.detail?.zone;
        const statusEl = ev.detail?.statusEl;
        const wrapper = ev.detail?.wrapper;
        if (!file) return;
        const sig = getProofSig(file);
        if (usedProofSignatures.has(sig)) {
          proofInputEl.value = '';
          if (zone) zone.classList.add('has-error');
          if (statusEl) statusEl.textContent = 'Terdeteksi berkas duplikat — pilih foto bukti baru.';
          if (wrapper && zone) {
            renderFieldError(wrapper, zone, 'DUPLICATE_PROOF_WARNING: Berkas bukti ini sudah pernah dikirim sebelumnya. Unggah foto bukti transaksi baru.');
          }
          if (window.showToast) {
            window.showToast('Berkas bukti bayar terdeteksi duplikat dengan kiriman sebelumnya.', 'error', true);
          }
          return;
        }
        if (rejectedProofSignatures.has(sig)) {
          proofInputEl.value = '';
          if (zone) zone.classList.add('has-error');
          if (statusEl) statusEl.textContent = 'Berkas ini sama dengan bukti yang ditolak — pilih foto lebih jelas.';
          if (wrapper && zone) {
            renderFieldError(wrapper, zone, 'Berkas ini sama dengan bukti yang baru ditolak Finance. Unggah foto baru yang lebih jelas.');
          }
          if (window.showToast) {
            window.showToast('Pilih foto bukti bayar baru yang lebih jelas.', 'error', true);
          }
        }
      });
    }

    const validatePayAmount = () => {
      const currentInv = INVOICES[activeInvoiceId];
      const creditApplied = getActiveCreditApplied(currentInv);
      const remainingDue = currentInv ? Math.max(0, getRemainingPrincipal(currentInv) - creditApplied) : 0;
      const amtDigits = Number((payAmtInput?.value || '').replace(/\D/g, ''));
      const amtWrap = payAmtInput?.closest('.input-wrapper');
      const amtTarget = payAmtInput?.closest('.pill-input-box') || payAmtInput;
      if (remainingDue > 0 && (!amtDigits || amtDigits < 10000)) {
        if (amtWrap && amtTarget) renderFieldError(amtWrap, amtTarget, 'Nominal pembayaran minimal Rp 10.000.');
        return { valid: false, amtDigits, remainingDue, overpayAmt: 0 };
      }
      if (amtWrap && amtTarget) clearFieldError(amtWrap, amtTarget);
      const overpayAmt = Math.max(0, amtDigits - remainingDue);
      return { valid: true, amtDigits, remainingDue, overpayAmt };
    };

    const validateOverpayRefundFields = () => {
      if (!overpayChoiceBox || overpayChoiceBox.hidden || overpayActionInput?.value !== 'refund') return true;
      const method = overpayRefundMethodInput?.value || 'bank';
      if (method === 'cash') return true;
      const activePanel = overpayRefundPanel?.querySelector(`[data-overpay-refund-panel="${method}"]`);
      if (!activePanel) return true;
      let firstBad = null;
      activePanel.querySelectorAll('input:not(:disabled):not(.select-display)').forEach(inp => {
        const wrap = inp.closest('.input-wrapper');
        const target = getFormFieldTarget(inp);
        if (!inp.value.trim()) {
          if (wrap) renderFieldError(wrap, target, inp.getAttribute('data-error-msg') || 'Wajib diisi.');
          if (!firstBad) firstBad = target;
        } else if (wrap) {
          clearFieldError(wrap, target);
        }
      });
      if (firstBad) {
        firstBad.focus();
        return false;
      }
      return true;
    };

    if (payAmtInput) {
      payAmtInput.addEventListener('input', () => {
        payAmtInput.dataset.payTouched = 'true';
        const currentInv = INVOICES[activeInvoiceId];
        const creditApplied = getActiveCreditApplied(currentInv);
        const { remainingDue } = syncOverpayUI();
        syncZeroCashCreditUI(currentInv, remainingDue, creditApplied);
        if (payAmtInput.closest('.input-wrapper')?.classList.contains('has-error')) {
          validatePayAmount();
        }
      });
      payAmtInput.addEventListener('blur', () => {
        if (payAmtInput.dataset.payTouched === 'true' || payAmtInput.value.trim()) {
          validatePayAmount();
        }
      });
    }

    payForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = document.getElementById('tenant-pay-submit');
      if (submitBtn && submitBtn.classList.contains('is-loading')) return;

      const amtCheck = validatePayAmount();
      if (!amtCheck.valid) {
        if (payAmtInput) payAmtInput.focus();
        if (window.showToast) window.showToast('Periksa nominal pembayaran sebelum mengirim bukti.', 'error', true);
        return;
      }

      if (amtCheck.overpayAmt > 0 && !validateOverpayRefundFields()) {
        if (window.showToast) window.showToast('Lengkapi tujuan pengembalian kelebihan pembayaran.', 'error', true);
        return;
      }

      const proofInput = document.getElementById('tenant-pay-proof-input');
      const proofZone = payForm.querySelector('[data-dropzone="tenant-pay-proof-input"]');
      const proofWrap = proofZone?.closest('.input-wrapper');
      const isQrisMethod = payMethodHidden?.value === 'qris';
      if (amtCheck.amtDigits > 0 && proofInput && (!proofInput.files || proofInput.files.length === 0)) {
        if (proofWrap && proofZone) {
          renderFieldError(proofWrap, proofZone, isQrisMethod
            ? 'Unggah tangkapan layar resi QRIS terlebih dahulu.'
            : 'Unggah foto bukti pembayaran terlebih dahulu.');
          proofZone.focus();
        }
        if (window.showToast) {
          window.showToast(isQrisMethod
            ? 'Pilih tangkapan layar resi transaksi QRIS.'
            : 'Pilih foto atau tangkapan layar bukti pembayaran.', 'error', true);
        }
        return;
      }
      if (proofWrap && proofZone) clearFieldError(proofWrap, proofZone);

      const selectedFile = proofInput?.files?.[0] || null;
      const proofSig = getProofSig(selectedFile);
      const methodCode = payMethodHidden?.value || 'bca';
      const methodDisplay = document.getElementById('tenant-pay-method-display');
      const selectedMethod = amtCheck.amtDigits === 0
        ? 'Credit Balance (Saldo Kelebihan Bayar)'
        : (methodDisplay?.value?.trim() || 'Transfer Bank BCA');
      const overpayAction = amtCheck.overpayAmt > 0 ? (overpayActionInput?.value === 'refund' ? 'refund' : 'credit') : null;
      const overpayRefundDest = overpayAction === 'refund' ? getOverpayRefundDestination() : '';

      const origNodes = submitBtn ? Array.from(submitBtn.childNodes).map(n => n.cloneNode(true)) : [];
      if (submitBtn) {
        submitBtn.classList.add('is-loading');
        submitBtn.setAttribute('aria-busy', 'true');
        setButtonLoadingContent(submitBtn, 'spinner-white', submitBtn.getAttribute('data-loading-text') || 'Mengirim...');
      }

      setTimeout(() => {
        if (submitBtn) {
          submitBtn.classList.remove('is-loading');
          submitBtn.removeAttribute('aria-busy');
          submitBtn.replaceChildren(...origNodes);
        }
        const currentInv = INVOICES[activeInvoiceId];
        if (currentInv) {
          const appliedCredit = getActiveCreditApplied(currentInv);
          if (appliedCredit > 0) {
            availableCreditBalance = Math.max(0, availableCreditBalance - appliedCredit);
          }
          if (proofSig) usedProofSignatures.add(proofSig);

          const appliedToInvoice = Math.min(amtCheck.amtDigits, Math.max(0, getRemainingPrincipal(currentInv) - appliedCredit));
          currentInv.lastRejectionReason = '';
          currentInv.pendingSubmission = {
            cashAmount: amtCheck.amtDigits,
            appliedToInvoice,
            overpayAmount: amtCheck.overpayAmt,
            overpayAction,
            overpayRefundDest,
            creditApplied: appliedCredit,
            methodCode: amtCheck.amtDigits === 0 ? 'credit' : methodCode,
            methodLabel: selectedMethod,
            proofSig
          };
          currentInv.status = 'verifying';
          currentInv.statusText = 'Verifikasi';
          currentInv.statusClass = 'badge-dark';

          renderInvoiceDetail(currentInv.id);
          syncInvoiceSummaryTargets(currentInv);
        }
        if (proofInput) proofInput.value = '';
        syncPayMethodHints('bca');
        if (window.showToast) {
          window.showToast(
            amtCheck.overpayAmt > 0
              ? `Bukti & kelebihan ${formatIdr(amtCheck.overpayAmt)} (${overpayAction === 'refund' ? 'Minta Refund' : 'Credit Balance'}) dikirim ke antrean Finance.`
              : 'Bukti pembayaran diterima & dikirim ke antrean verifikasi Keuangan Cabang.',
            'brand',
            false
          );
        }
      }, 750);
    });
  }

  if (simApproveBtn) {
    simApproveBtn.addEventListener('click', () => {
      const inv = INVOICES[activeInvoiceId];
      if (!inv || inv.status !== 'verifying' || !inv.pendingSubmission) return;
      const sub = inv.pendingSubmission;
      inv.paidAmount = (inv.paidAmount || 0) + sub.appliedToInvoice;
      inv.creditApplied = (inv.creditApplied || 0) + sub.creditApplied;
      inv.payMethodCode = sub.methodCode;
      inv.payMethodLabel = sub.methodLabel;
      const refPrefix = getChannelPrefix(sub.methodCode, inv.paidAmount, inv.creditApplied);
      inv.transferRef = `${refPrefix}-${String(inv.id || '').replace('INV-', '')}-${String(inv.verifyCode || '').slice(-4)}`;
      inv.paidInfo = '02 Des 2026 • Nadia Kusuma (Keuangan)';
      inv.lastRejectionReason = '';
      inv.pendingSubmission = null;

      const totalPrincipal = getApprovedPrincipal(inv);
      const isFullyPaid = totalPrincipal >= inv.amount;
      if (isFullyPaid) {
        inv.status = 'paid';
        inv.statusText = 'Lunas';
        inv.statusClass = 'badge-brand';
        inv.dueLabel = 'Lunas 02 Des';
        inv.receiptRef = `#KWT-${String(inv.id || '').replace('INV-', '')}`;
        if (sub.overpayAmount > 0) {
          inv.overpayAmount = (inv.overpayAmount || 0) + sub.overpayAmount;
          inv.overpayAction = sub.overpayAction;
          inv.overpayRefundDest = sub.overpayRefundDest;
          if (sub.overpayAction === 'credit') {
            availableCreditBalance += sub.overpayAmount;
          }
        }
      } else {
        inv.installmentCount = (inv.installmentCount || 0) + 1;
        inv.status = 'partial';
        inv.statusText = 'Cicilan Sebagian';
        inv.statusClass = 'badge-neutral';
        inv.dueLabel = `Sisa ${formatIdr(inv.amount - totalPrincipal)}`;
        inv.receiptRef = `#KWT-${String(inv.id || '').replace('INV-', '')}-C${inv.installmentCount}`;
      }

      renderInvoiceDetail(inv.id);
      syncInvoiceSummaryTargets(inv);

      if (window.showToast) {
        if (isFullyPaid && sub.overpayAmount > 0) {
          window.showToast(
            sub.overpayAction === 'refund'
              ? `Tagihan Lunas! Pengajuan refund kelebihan ${formatIdr(sub.overpayAmount)} ke ${sub.overpayRefundDest} sedang diproses.`
              : `Tagihan Lunas! Kelebihan ${formatIdr(sub.overpayAmount)} ditambahkan ke Credit Balance (Total: ${formatIdr(availableCreditBalance)}).`,
            'success',
            false
          );
        } else if (isFullyPaid) {
          window.showToast(`Pembayaran #${inv.id} disetujui Finance. Kwitansi resmi siap diunduh.`, 'success', false);
        } else {
          window.showToast(`Cicilan ${formatIdr(totalPrincipal)} disetujui Finance. Sisa tagihan ${formatIdr(inv.amount - totalPrincipal)} siap dibayar.`, 'brand', false);
        }
      }
    });
  }

  if (simRejectBtn) {
    simRejectBtn.addEventListener('click', () => {
      const inv = INVOICES[activeInvoiceId];
      if (!inv || inv.status !== 'verifying' || !inv.pendingSubmission) return;
      const sub = inv.pendingSubmission;
      if (sub.creditApplied > 0) {
        availableCreditBalance += sub.creditApplied;
      }
      if (sub.proofSig) {
        usedProofSignatures.delete(sub.proofSig);
        rejectedProofSignatures.add(sub.proofSig);
      }
      inv.pendingSubmission = null;
      inv.lastRejectionReason = 'Nominal atau foto struk bukti transfer buram / tidak sesuai.';
      const hasApprovedPartial = getApprovedPrincipal(inv) > 0;
      inv.status = hasApprovedPartial ? 'partial' : 'pending';
      inv.statusText = hasApprovedPartial ? 'Cicilan Sebagian' : 'Menunggu Bayar';
      inv.statusClass = hasApprovedPartial ? 'badge-neutral' : 'badge-brand';

      renderInvoiceDetail(inv.id);
      syncInvoiceSummaryTargets(inv);

      if (window.showToast) {
        window.showToast('Simulasi Finance: bukti ditolak. Penghuni dapat mengunggah ulang bukti baru.', 'error', true);
      }
    });
  }

  const receiptPrintBtn = document.getElementById('tenant-receipt-print-btn');
  if (receiptPrintBtn) receiptPrintBtn.addEventListener('click', () => window.print());

  const contractLegalNoteTitle = document.getElementById('contract-legal-note-title');
  const contractLegalNoteDesc = document.getElementById('contract-legal-note-desc');
  const modalContractSubtitle = document.getElementById('modal-contract-doc-subtitle');
  const modalContractBadge = document.getElementById('modal-contract-status-badge');
  const scanFileEl = document.getElementById('tenant-contract-scan-filename');
  const scanMetaEl = document.getElementById('tenant-contract-scan-meta');
  const scanNotesEl = document.getElementById('tenant-contract-scan-notes');
  const scanBadgeEl = document.getElementById('tenant-contract-scan-badge');
  const scanCopyLabelEl = document.getElementById('modal-contract-doc-copy-label');
  const scanPdfFrameEl = document.getElementById('tenant-contract-pdf-frame');
  const scanPreviewSheetEl = document.getElementById('tenant-contract-preview-sheet');
  const contractDownloadBtn = document.getElementById('tenant-contract-download-btn');

  function syncContractScanView() {
    const rec = getContractScanRecord();
    const isUploaded = rec.status === 'uploaded';
    const isTerminated = Boolean(isLeaseTerminated);

    if (contractLegalNoteTitle) {
      contractLegalNoteTitle.textContent = isUploaded
        ? 'Scan Kontrak Bermeterai Tersimpan'
        : 'Menunggu Unggahan Scan Kontrak';
    }
    if (contractLegalNoteDesc) {
      contractLegalNoteDesc.textContent = isUploaded
        ? `Diunggah oleh ${rec.uploadedBy} pada ${rec.uploadedAt} • ${rec.fileName} (${rec.fileSize}). Tarif sewa pokok & deposit terkunci; perubahan parkir atau layanan add-on diproses melalui pengelola cabang.`
        : 'Dokumen fisik sedang diproses tanda tangan basah bermeterai Rp 10.000. Anda dapat mengunduh PDF setelah Manajer Cabang mengunggah hasil scan.';
    }
    if (modalContractSubtitle) {
      modalContractSubtitle.textContent = isUploaded
        ? `Diunggah oleh ${rec.uploadedBy} • ${rec.contractCode}`
        : `Draf kontrak menunggu unggahan scan Manajer Cabang • ${rec.contractCode}`;
    }
    if (modalContractBadge) {
      modalContractBadge.textContent = isTerminated ? 'BERAKHIR' : (isUploaded ? 'SCAN SAH' : 'MENUNGGU SCAN');
      modalContractBadge.className = `badge ${isTerminated ? 'badge-error' : (isUploaded ? 'badge-brand' : 'badge-neutral')} badge-sm`;
    }
    if (scanFileEl) {
      scanFileEl.textContent = isUploaded
        ? `${rec.fileName} (${rec.fileSize})`
        : 'Belum ada file scan PDF diunggah oleh Manajer Cabang';
    }
    if (scanMetaEl) {
      scanMetaEl.textContent = isUploaded
        ? `Diunggah oleh ${rec.uploadedBy} • ${rec.uploadedAt}`
        : 'Menunggu penandatanganan basah bermeterai Rp 10.000 dan unggahan PDF cabang';
    }
    if (scanNotesEl) {
      scanNotesEl.textContent = rec.notes || 'Dokumen fisik rangkap dua ditandatangani basah & bermeterai Rp 10.000.';
    }
    if (scanBadgeEl) {
      setBadge(scanBadgeEl, isUploaded ? 'Tersimpan' : 'Menunggu Scan', isUploaded ? 'badge-dark' : 'badge-neutral');
    }
    if (scanCopyLabelEl) {
      scanCopyLabelEl.textContent = isUploaded ? 'Arsip Scan Sah • Meterai Rp 10.000' : 'Draf • Menunggu Scan Bermeterai';
    }
    if (scanPdfFrameEl && scanPreviewSheetEl) {
      if (isUploaded && rec.pdfDataUrl) {
        scanPdfFrameEl.src = rec.pdfDataUrl;
        scanPdfFrameEl.hidden = false;
        scanPreviewSheetEl.hidden = true;
      } else {
        scanPdfFrameEl.removeAttribute('src');
        scanPdfFrameEl.hidden = true;
        scanPreviewSheetEl.hidden = false;
      }
    }
    if (contractDownloadBtn) {
      contractDownloadBtn.disabled = !isUploaded;
      contractDownloadBtn.textContent = isUploaded ? 'Unduh Scan Kontrak (PDF)' : 'Menunggu Scan Manajer';
    }
  }

  if (contractDownloadBtn) {
    contractDownloadBtn.addEventListener('click', () => {
      const rec = getContractScanRecord();
      if (rec.status !== 'uploaded') return;
      const pdfBlob = buildContractArchivePdfBlob(rec);
      const url = URL.createObjectURL(pdfBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = rec.fileName || 'Kontrak-KTR-CIL-2026-102-Signed.pdf';
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      if (window.showToast) {
        window.showToast(`Mengunduh arsip scan "${link.download}" dari Manajer Cabang.`, 'success');
      }
    });
  }

  const contractModalEl = document.getElementById('modal-tenant-contract-doc');
  if (contractModalEl) {
    contractModalEl.addEventListener('modal:opening', syncContractScanView);
  }
  window.addEventListener('storage', (ev) => {
    if (ev.key === CONTRACT_SCAN_STORAGE_KEY) syncContractScanView();
  });
  syncContractScanView();

  // Renewal / Room Transfer / Check-Out Conditional Flow (SCR-009 Modal 4)
  const renewalForm = document.getElementById('tenant-renewal-form');
  const renewalActionInput = document.getElementById('renewal-action-value');
  if (renewalForm && renewalActionInput) {
    const renewalPanels = Array.from(renewalForm.querySelectorAll('[data-renewal-panel]'));
    const modeButtons = Array.from(renewalForm.querySelectorAll('[data-renewal-mode]'));
    const extendTermCards = Array.from(renewalForm.querySelectorAll('[data-extend-term]'));
    const transferRoomCards = Array.from(renewalForm.querySelectorAll('[data-transfer-room]'));
    const keepAddonsCheck = document.getElementById('renewal-keep-addons');
    const extendAgreeCheck = document.getElementById('renewal-extend-agree');
    const checkoutAgreeCheck = document.getElementById('renewal-checkout-agree');
    const extendTitleEl = document.getElementById('renewal-extend-title');
    const extendDescEl = document.getElementById('renewal-extend-desc');
    const extendBadgeEl = document.getElementById('renewal-extend-badge');
    const transferTitleEl = document.getElementById('renewal-transfer-title');
    const transferDescEl = document.getElementById('renewal-transfer-desc');
    const transferBadgeEl = document.getElementById('renewal-transfer-badge');
    const transferRoomInput = document.getElementById('renewal-target-room-value');
    const checkoutDateInput = document.getElementById('renewal-checkout-date-value');
    const checkoutWarningEl = document.getElementById('renewal-checkout-notice-warning');
    const checkoutWarningTitleEl = document.getElementById('renewal-checkout-warning-title');
    const checkoutWarningDescEl = document.getElementById('renewal-checkout-warning-desc');
    const submitBtnEl = document.getElementById('tenant-renewal-submit');

    const transferRoomGrid = document.getElementById('renewal-room-grid');
    const transferRoomItems = transferRoomGrid
      ? Array.from(transferRoomGrid.querySelectorAll('[data-transfer-room]'))
      : [];
    const transferRoomCountEl = document.getElementById('renewal-room-count');
    const transferRoomEmptyEl = document.getElementById('renewal-room-empty');
    const roomSearchInput = document.getElementById('renewal-room-search');
    const floorFilterBtns = Array.from(renewalForm.querySelectorAll('[data-renewal-floor]'));
    const refundMethodInput = document.getElementById('renewal-refund-method-value');
    const refundMethodBtns = Array.from(renewalForm.querySelectorAll('[data-refund-method]'));
    const refundSubpanels = Array.from(renewalForm.querySelectorAll('[data-refund-panel]'));
    const checkoutRefundDescEl = document.getElementById('renewal-checkout-refund-desc');
    const checkoutRefundBadgeEl = document.getElementById('renewal-checkout-refund-badge');

    let activeExtendTerm = 'extend-12';
    let activeTransferFloor = 'all';

    const TRANSFER_UNIT_META = {
      '105': {
        label: 'Kamar 105 (Lt. 1 • Standard AC)',
        delta: 'Tarif Sama (Rp 0/bln)',
        targetRate: 'Rp 1.850.000/bln',
        badge: 'Tarif Sama'
      },
      '109': {
        label: 'Kamar 109 (Lt. 1 • Standard AC Taman)',
        delta: '+Rp 100.000/bln',
        targetRate: 'Rp 1.950.000/bln',
        badge: 'Pro-Rata'
      },
      '204': {
        label: 'Kamar 204 (Lt. 2 • Deluxe Balkon)',
        delta: '+Rp 500.000/bln',
        targetRate: 'Rp 2.350.000/bln',
        badge: 'Pro-Rata'
      },
      '206': {
        label: 'Kamar 206 (Lt. 2 • Deluxe Balkon)',
        delta: '+Rp 500.000/bln',
        targetRate: 'Rp 2.350.000/bln',
        badge: 'Pro-Rata'
      },
      '208': {
        label: 'Kamar 208 (Lt. 2 • Deluxe Corner)',
        delta: '+Rp 650.000/bln',
        targetRate: 'Rp 2.500.000/bln',
        badge: 'Pro-Rata'
      },
      '212': {
        label: 'Kamar 212 (Lt. 2 • Standard AC)',
        delta: '+Rp 50.000/bln',
        targetRate: 'Rp 1.900.000/bln',
        badge: 'Pro-Rata'
      },
      '301': {
        label: 'Kamar 301 (Lt. 3 • Suite Co-Tenant)',
        delta: '+Rp 1.050.000/bln',
        targetRate: 'Rp 2.900.000/bln',
        badge: 'Pro-Rata'
      },
      '304': {
        label: 'Kamar 304 (Lt. 3 • Deluxe Corner)',
        delta: '+Rp 700.000/bln',
        targetRate: 'Rp 2.550.000/bln',
        badge: 'Pro-Rata'
      },
      'auto': {
        label: 'Unit Rekomendasi Pengelola',
        delta: 'Menyesuaikan unit tersedia',
        targetRate: 'Konfirmasi via cabang',
        badge: 'Fleksibel'
      }
    };

    const filterTransferRooms = () => {
      if (!transferRoomItems.length) return;
      const query = (roomSearchInput ? roomSearchInput.value : '').trim().toLowerCase();
      let visibleCount = 0;

      transferRoomItems.forEach(item => {
        const floor = item.getAttribute('data-floor') || '';
        const haystack = (item.getAttribute('data-search') || item.textContent || '').toLowerCase();
        const matchesFloor = activeTransferFloor === 'all' || floor === activeTransferFloor;
        const matchesQuery = !query || haystack.includes(query);
        const visible = matchesFloor && matchesQuery;
        item.hidden = !visible;
        if (visible) visibleCount += 1;
      });

      if (transferRoomGrid) {
        transferRoomGrid.hidden = visibleCount === 0;
      }
      if (transferRoomEmptyEl) {
        transferRoomEmptyEl.hidden = visibleCount > 0;
      }
      if (transferRoomCountEl) {
        transferRoomCountEl.textContent = `${visibleCount} unit tersedia`;
      }
    };

    const syncExtendPreview = () => {
      const term = activeExtendTerm === 'extend-6' ? 'extend-6' : 'extend-12';
      const keepAddons = Boolean(keepAddonsCheck && keepAddonsCheck.checked);
      const { addonTotal } = getParkingSummary();
      const totalLabel = formatIdr(BASE_ROOM_RENT + (keepAddons ? addonTotal : 0));
      const termLabel = term === 'extend-6' ? '6 Bulan' : '12 Bulan';
      const breakdown = keepAddons
        ? `Sewa pokok ${formatIdr(BASE_ROOM_RENT)} + layanan rutin ${formatIdr(addonTotal)} • Deposit ${formatIdr(BASE_ROOM_RENT)} tetap tersimpan.`
        : `Sewa pokok tanpa layanan rutin tambahan • Deposit ${formatIdr(BASE_ROOM_RENT)} tetap tersimpan.`;

      if (extendTitleEl) {
        extendTitleEl.textContent = `Estimasi Tagihan/Bln: ${totalLabel} • ${termLabel}`;
      }
      if (extendDescEl) {
        extendDescEl.textContent = breakdown;
      }
      if (extendBadgeEl) {
        extendBadgeEl.textContent = term === 'extend-6' ? '6 Bulan' : 'Tarif Tetap';
      }

      extendTermCards.forEach(card => {
        const selected = card.getAttribute('data-extend-term') === term;
        card.classList.toggle('is-selected', selected);
        card.setAttribute('aria-checked', String(selected));
      });
    };

    const syncTransferRatePreview = () => {
      const roomKey = (transferRoomInput && transferRoomInput.value) || '204';
      const meta = TRANSFER_UNIT_META[roomKey] || TRANSFER_UNIT_META['204'];

      transferRoomCards.forEach(card => {
        const selected = card.getAttribute('data-transfer-room') === roomKey;
        card.classList.toggle('is-selected', selected);
        card.setAttribute('aria-checked', String(selected));
        const cardBadge = card.querySelector('.badge');
        if (cardBadge) {
          cardBadge.classList.toggle('badge-brand', selected);
          cardBadge.classList.toggle('badge-neutral', !selected);
        }
      });

      if (transferTitleEl) {
        transferTitleEl.textContent = (roomKey === 'auto' || roomKey === '105')
          ? `${meta.label} • ${meta.delta}`
          : `${meta.label} • Selisih ${meta.delta}`;
      }
      if (transferDescEl) {
        const { count, shortSlotLabel, addonTotal, addonSummary } = getParkingSummary();
        const hasAddons = addonSummary.paidItems.length > 0;
        const addonCarryParts = [];
        if (count > 0) addonCarryParts.push(shortSlotLabel);
        if (hasAddons) addonCarryParts.push(addonSummary.shortTitle);
        const addonCarryNote = addonTotal > 0
          ? ` & layanan rutin ${addonCarryParts.join(' + ')} (${formatIdr(addonTotal)}/bln) otomatis dialihkan`
          : ' otomatis dialihkan';
        transferDescEl.textContent = roomKey === 'auto'
          ? `Manajer Cabang mencarikan unit kosong terdekat • Deposit ${formatIdr(BASE_ROOM_RENT)}${addonCarryNote}.`
          : `Sewa dari ${formatIdr(BASE_ROOM_RENT)} menjadi ${meta.targetRate} • Deposit ${formatIdr(BASE_ROOM_RENT)}${addonCarryNote} ke unit baru.`;
      }
      if (transferBadgeEl) {
        transferBadgeEl.textContent = meta.badge;
      }
      if (renewalActionInput.value === 'transfer-room') {
        renewalForm.setAttribute(
          'data-success-toast',
          `Permintaan pindah ke ${meta.label} dikirim ke Manajer Cabang untuk konfirmasi jadwal & pro-rata.`
        );
      }
    };

    const syncCheckoutNoticeWarning = () => {
      if (!checkoutWarningEl || !checkoutDateInput) return;
      const iso = checkoutDateInput.value;
      if (!iso) {
        checkoutWarningEl.hidden = true;
        return;
      }
      const selected = new Date(`${iso}T00:00:00`);
      const now = new Date();
      const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const diffDays = Math.round((selected.getTime() - todayMidnight.getTime()) / 86400000);

      if (Number.isNaN(diffDays) || diffDays >= 14) {
        checkoutWarningEl.hidden = true;
        return;
      }

      checkoutWarningEl.hidden = false;
      if (diffDays < 0) {
        if (checkoutWarningTitleEl) checkoutWarningTitleEl.textContent = 'Tanggal Check-Out Sudah Lewat';
        if (checkoutWarningDescEl) checkoutWarningDescEl.textContent = 'Pilih tanggal check-out minimal hari ini atau sesuai ketentuan pemberitahuan H-14.';
      } else {
        if (checkoutWarningTitleEl) checkoutWarningTitleEl.textContent = `Pemberitahuan H-${diffDays} (Di Bawah Batas H-14)`;
        if (checkoutWarningDescEl) checkoutWarningDescEl.textContent = 'Pengajuan kurang dari 14 hari sebelum tanggal keluar berpotensi dikenakan penyesuaian deposit sesuai kontrak.';
      }
    };

    const clearPanelErrors = (container) => {
      container.querySelectorAll('.input-wrapper').forEach(w => {
        const ctrl = w.querySelector('input:not([type="hidden"]), textarea, .select-trigger, .datepicker-trigger');
        clearFieldError(w, ctrl);
      });
      container.querySelectorAll('[data-ff-touched]').forEach(el => delete el.dataset.ffTouched);
    };

    const syncCheckoutRefundMethod = () => {
      const method = (refundMethodInput && refundMethodInput.value) || 'bank';
      const checkoutVisible = renewalActionInput.value === 'checkout';

      refundMethodBtns.forEach(btn => {
        const active = btn.getAttribute('data-refund-method') === method;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-checked', String(active));
      });

      refundSubpanels.forEach(sub => {
        const show = sub.getAttribute('data-refund-panel') === method;
        sub.hidden = !show;
        sub.querySelectorAll('input, textarea, select').forEach(ctrl => {
          ctrl.disabled = !(checkoutVisible && show);
        });
        if (!show) clearPanelErrors(sub);
      });

      const { returnItemsText } = getParkingSummary();
      if (method === 'cash') {
        if (checkoutRefundDescEl) {
          checkoutRefundDescEl.textContent = `Diserahkan tunai dengan kuitansi resmi oleh Manajer Cabang saat inspeksi & serah terima ${returnItemsText}.`;
        }
        if (checkoutRefundBadgeEl) {
          checkoutRefundBadgeEl.textContent = 'Tunai di Cabang';
        }
        if (checkoutVisible) {
          renewalForm.setAttribute('data-success-toast', 'Jadwal check-out dan permintaan refund tunai di cabang dikirim ke Manajer Cabang.');
        }
      } else if (method === 'ewallet') {
        if (checkoutRefundDescEl) {
          checkoutRefundDescEl.textContent = `Dikirim ke akun e-wallet terdaftar maks. H+3 hari kerja pasca inspeksi kondisi kamar & serah terima ${returnItemsText}.`;
        }
        if (checkoutRefundBadgeEl) {
          checkoutRefundBadgeEl.textContent = 'Maks. H+3';
        }
        if (checkoutVisible) {
          renewalForm.setAttribute('data-success-toast', 'Jadwal check-out, metode inspeksi, dan akun e-wallet refund dikirim ke Manajer Cabang.');
        }
      } else {
        if (checkoutRefundDescEl) {
          checkoutRefundDescEl.textContent = `Ditransfer ke rekening bank maks. H+7 hari kerja pasca inspeksi kondisi kamar & serah terima ${returnItemsText}.`;
        }
        if (checkoutRefundBadgeEl) {
          checkoutRefundBadgeEl.textContent = 'Maks. H+7';
        }
        if (checkoutVisible) {
          renewalForm.setAttribute('data-success-toast', 'Jadwal check-out, metode inspeksi, dan rekening refund deposit dikirim ke Manajer Cabang.');
        }
      }
    };

    const syncRenewalPanels = () => {
      const action = renewalActionInput.value || 'extend-12';
      const activeGroup = action === 'transfer-room' ? 'transfer' : (action === 'checkout' ? 'checkout' : 'extend');

      modeButtons.forEach(btn => {
        const isActive = btn.getAttribute('data-renewal-mode') === activeGroup;
        btn.classList.toggle('is-active', isActive);
        btn.setAttribute('aria-checked', String(isActive));
      });

      renewalPanels.forEach(panel => {
        const show = panel.getAttribute('data-renewal-panel') === activeGroup;
        panel.hidden = !show;
        panel.querySelectorAll('input, textarea, select').forEach(ctrl => {
          ctrl.disabled = !show;
        });
        if (!show) clearPanelErrors(panel);
      });
      clearPanelErrors(renewalForm);

      if (activeGroup === 'transfer') {
        syncTransferRatePreview();
        if (submitBtnEl) submitBtnEl.textContent = 'Ajukan Pindah Kamar';
      } else if (activeGroup === 'checkout') {
        syncCheckoutNoticeWarning();
        syncCheckoutRefundMethod();
        if (submitBtnEl) submitBtnEl.textContent = 'Jadwalkan Check-Out';
      } else {
        activeExtendTerm = action === 'extend-6' ? 'extend-6' : 'extend-12';
        syncExtendPreview();
        if (submitBtnEl) {
          submitBtnEl.textContent = activeExtendTerm === 'extend-6' ? 'Ajukan Perpanjangan 6 Bln' : 'Ajukan Perpanjangan 12 Bln';
        }
        renewalForm.setAttribute(
          'data-success-toast',
          activeExtendTerm === 'extend-6'
            ? 'Pengajuan perpanjangan 6 bulan dikirim ke Manajer Cabang Cilandak.'
            : 'Pengajuan perpanjangan 12 bulan dikirim ke Manajer Cabang Cilandak.'
        );
      }
    };

    const restoreRenewalDefaults = () => {
      activeExtendTerm = 'extend-12';
      activeTransferFloor = 'all';
      renewalActionInput.value = 'extend-12';
      if (transferRoomInput) transferRoomInput.value = '204';
      if (refundMethodInput) refundMethodInput.value = 'bank';
      if (keepAddonsCheck) keepAddonsCheck.checked = true;
      if (extendAgreeCheck) extendAgreeCheck.checked = false;
      if (checkoutAgreeCheck) checkoutAgreeCheck.checked = false;

      if (roomSearchInput) {
        roomSearchInput.value = '';
        roomSearchInput.dispatchEvent(new Event('input', { bubbles: true }));
      }
      floorFilterBtns.forEach(btn => {
        const isAll = btn.getAttribute('data-renewal-floor') === 'all';
        btn.classList.toggle('active', isAll);
        btn.setAttribute('aria-selected', String(isAll));
      });
      filterTransferRooms();

      const defaults = [
        ['renewal-transfer-reason-wrap', 'upgrade', 'Upgrade Fasilitas / Ukuran'],
        ['renewal-inspect-slot-wrap', 'hadir-pagi', 'Hadir Bersama • Pagi (09.00–11.00)'],
        ['renewal-refund-bank-wrap', 'BCA', 'BCA'],
        ['renewal-refund-ewallet-wrap', 'GoPay', 'GoPay'],
        ['renewal-reason-wrap', 'work-relocation', 'Pindah Kerja / Lokasi']
      ];
      defaults.forEach(([wrapId, val, label]) => {
        const wrap = document.getElementById(wrapId);
        if (!wrap) return;
        const hidden = wrap.querySelector('.select-value');
        const display = wrap.querySelector('.select-display');
        const trigger = wrap.querySelector('.select-trigger');
        if (hidden) hidden.value = val;
        if (display) display.value = label;
        wrap.classList.add('has-value');
        if (trigger) trigger.classList.add('has-value');
        wrap.querySelectorAll('.select-option').forEach(opt => {
          const sel = opt.getAttribute('data-value') === val;
          opt.classList.toggle('is-selected', sel);
          opt.setAttribute('aria-selected', String(sel));
        });
      });

      const dateDefaults = [
        ['renewal-transfer-date-value', '2027-01-01', 'renewal-transfer-date-display', 'Jumat, 1 Jan 2027'],
        ['renewal-checkout-date-value', '2027-01-31', 'renewal-checkout-date-display', 'Minggu, 31 Jan 2027']
      ];
      dateDefaults.forEach(([valId, val, dispId, disp]) => {
        const valEl = document.getElementById(valId);
        const dispEl = document.getElementById(dispId);
        if (valEl && !valEl.value) valEl.value = val;
        if (dispEl && !dispEl.value) dispEl.value = disp;
      });
      syncTransferRatePreview();
      syncExtendPreview();
      syncCheckoutNoticeWarning();
      syncRenewalPanels();
    };

    modeButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const targetMode = btn.getAttribute('data-renewal-mode');
        closeOtherFloatingMenus(null);
        renewalActionInput.value = targetMode === 'transfer'
          ? 'transfer-room'
          : (targetMode === 'checkout' ? 'checkout' : activeExtendTerm);
        syncRenewalPanels();
      });
    });

    extendTermCards.forEach(card => {
      card.addEventListener('click', () => {
        const term = card.getAttribute('data-extend-term') || 'extend-12';
        activeExtendTerm = term;
        renewalActionInput.value = term;
        syncRenewalPanels();
      });
    });

    transferRoomCards.forEach(card => {
      card.addEventListener('click', () => {
        const unit = card.getAttribute('data-transfer-room') || '204';
        if (transferRoomInput) transferRoomInput.value = unit;
        syncTransferRatePreview();
      });
    });

    if (roomSearchInput) {
      roomSearchInput.addEventListener('input', filterTransferRooms);
    }
    floorFilterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        activeTransferFloor = btn.getAttribute('data-renewal-floor') || 'all';
        floorFilterBtns.forEach(b => {
          const active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', String(active));
        });
        filterTransferRooms();
      });
    });

    refundMethodBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const method = btn.getAttribute('data-refund-method') || 'bank';
        if (refundMethodInput) refundMethodInput.value = method;
        closeOtherFloatingMenus(null);
        syncCheckoutRefundMethod();
      });
    });

    if (keepAddonsCheck) {
      keepAddonsCheck.addEventListener('change', syncExtendPreview);
    }
    if (checkoutDateInput) {
      checkoutDateInput.addEventListener('change', syncCheckoutNoticeWarning);
      checkoutDateInput.addEventListener('input', syncCheckoutNoticeWarning);
    }
    const renewalModalEl = document.getElementById('modal-tenant-renewal');
    if (renewalModalEl) {
      renewalModalEl.addEventListener('modal:opening', restoreRenewalDefaults);
    }
    renewalForm.addEventListener('reset', () => {
      setTimeout(restoreRenewalDefaults, 10);
    });
    filterTransferRooms();
    syncTransferRatePreview();
    syncExtendPreview();
    syncCheckoutNoticeWarning();
    syncRenewalPanels();
  }

  // Handover Photo Gallery (SCR-009 Modal — Supports 6+ Before Photos & Category Filtering)
  const HANDOVER_PHOTOS = [
    {
      src: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=500&fit=crop',
      alt: 'Foto kondisi awal interior dan kasur Kamar 102 saat check-in 01 Feb 2026',
      badge: 'Interior & Kasur • 01 Feb 2026',
      caption: 'Area kamar utama, meja kerja, kursi, dan lantai keramik dalam kondisi bersih tanpa noda maupun retak saat serah terima awal. Dinding cat putih mulus tanpa bekas paku serta instalasi lampu utama dan sakelar berfungsi normal. Dokumentasi ini diambil bersama oleh Pak Joko dan Rina Novita pada 01 Feb 2026 pukul 10:14 WIB sebagai acuan resmi pembanding kondisi check-out dan perlindungan deposit garansi 100% transparan.'
    },
    {
      src: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&h=500&fit=crop',
      alt: 'Foto kondisi awal area tidur dan AC Daikin Kamar 102 saat check-in 01 Feb 2026',
      badge: 'Area Tidur & AC • 01 Feb 2026',
      caption: 'Unit AC Daikin Split 1 PK berembus dingin normal setelah diuji 15 menit, filter sudah dibersihkan, dan remot asli berfungsi lengkap. Dipan kayu solid kokoh tanpa bunyi berdecit serta meja kerja bebas goresan. Seluruh kondisi fasilitas kamar didokumentasikan bersama saat check-in dan dikunci permanen sebagai acuan resmi.'
    },
    {
      src: '../../../assets/images/proof-kwh-meter.jpg',
      alt: 'Foto angka awal meteran listrik Kamar 102 saat check-in 01 Feb 2026',
      badge: 'Meter Awal 120 kWh • 01 Feb 2026',
      caption: 'Pembacaan awal sub-meter listrik digital tercatat pada angka 120 kWh di panel lorong Kamar 102 sebelum pemakaian dimulai. Kunci fisik #K-102A (2 set) serta kartu akses RFID #884120 telah diuji langsung dan diserahterimakan lengkap bersama penghuni.'
    },
    {
      src: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=500&fit=crop',
      alt: 'Foto kondisi awal jendela, pencahayaan, dan ruang santai saat check-in 01 Feb 2026',
      badge: 'Jendela & Ruang • 01 Feb 2026',
      caption: 'Kaca jendela utuh tanpa retak rambut, grendel pengaman mengunci rapat, serta tirai blackout lengkap. Seluruh stopkontak dinding teruji menyala normal saat check-in.'
    },
    {
      src: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&h=500&fit=crop',
      alt: 'Foto kondisi awal kasur Queen, pelindung kasur, dan lampu tidur Kamar 102 saat check-in 01 Feb 2026',
      badge: 'Kasur & Lampu • 01 Feb 2026',
      caption: 'Kasur Queen, dipan, dan bantal dalam kondisi bersih tanpa noda atau robekan.'
    },
    {
      src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=500&fit=crop',
      alt: 'Foto kondisi awal fasad bangunan dan akses masuk Cabang Cilandak saat check-in 01 Feb 2026',
      badge: 'Fasad & Akses • 01 Feb 2026',
      caption: 'Akses pintu utama gedung menggunakan kartu RFID #884120 aktif 24 jam, kamera CCTV area parkir menyala, dan slot parkir motor M-04 untuk Honda Vario 125 (B 4821 SYZ) siap digunakan. Penghuni telah menerima panduan jam tenang cabang.'
    }
  ];

  renderHandoverGalleryPhoto = (idx) => {
    const safeIdx = Math.max(0, Math.min(idx, HANDOVER_PHOTOS.length - 1));
    activeHandoverIndex = safeIdx;
    const item = HANDOVER_PHOTOS[safeIdx];
    const stageImg = document.getElementById('handover-stage-img');
    const stageBadge = document.getElementById('handover-stage-badge');
    const stageCaption = document.getElementById('handover-stage-caption');
    const galleryCounter = document.getElementById('handover-gallery-counter');
    if (stageImg) {
      stageImg.src = item.src;
      stageImg.alt = item.alt;
    }
    if (stageBadge) {
      stageBadge.textContent = (safeIdx === 2 && meterMode === 'prepaid')
        ? 'Saldo Awal 50,0 kWh • 01 Feb 2026'
        : item.badge;
    }
    if (stageCaption) {
      if (safeIdx === 2 && meterMode === 'prepaid') {
        stageCaption.textContent = 'Pencatatan saldo awal Token PLN prabayar (ID Meter #4412-0988-12) sebesar 50,0 kWh sebelum pemakaian penghuni dimulai. Kunci fisik #K-102A (2 set) serta kartu akses RFID #884120 telah diuji langsung di pintu kamar dan diserahterimakan lengkap. Saat check-out, saldo kWh wajib dikembalikan minimal sama dengan saldo awal serah terima.';
      } else if (safeIdx === 5) {
        const { list, count } = getParkingSummary();
        const parkHandoverText = count === 0
          ? 'serta area parkir penghuni dipantau CCTV 24 jam (penghuni saat ini tanpa alokasi slot parkir)'
          : (count === 1
            ? `dan slot parkir ${list[0].type.toLowerCase()} ${list[0].slot} untuk ${list[0].model || list[0].type} (${list[0].plate}) siap digunakan`
            : `dan ${count} slot parkir (${list.map(s => `${s.type} ${s.slot} • ${s.plate}`).join(', ')}) siap digunakan`);
        stageCaption.textContent = `Akses pintu utama gedung menggunakan kartu RFID #884120 aktif 24 jam, kamera CCTV area parkir menyala, ${parkHandoverText}. Penghuni telah menerima panduan jam tenang cabang.`;
      } else {
        stageCaption.textContent = item.caption;
      }
    }
    if (galleryCounter) {
      galleryCounter.textContent = `Foto ${safeIdx + 1} / ${HANDOVER_PHOTOS.length}`;
    }
    root.querySelectorAll('[data-handover-thumb]').forEach(btn => {
      const match = Number(btn.getAttribute('data-handover-thumb')) === safeIdx;
      btn.classList.toggle('is-active', match);
      btn.setAttribute('aria-pressed', String(match));
    });
  };

  const handoverModalEl = document.getElementById('modal-tenant-handover-photos');
  if (handoverModalEl) {
    document.querySelectorAll('[data-handover-open-index]').forEach(btn => {
      btn.addEventListener('click', () => {
        const targetIdx = Number(btn.getAttribute('data-handover-open-index')) || 0;
        handoverModalEl.querySelectorAll('[data-handover-cat]').forEach(catBtn => {
          const isAll = catBtn.getAttribute('data-handover-cat') === 'all';
          catBtn.classList.toggle('active', isAll);
          catBtn.setAttribute('aria-pressed', String(isAll));
        });
        handoverModalEl.querySelectorAll('[data-handover-thumb]').forEach(t => {
          t.hidden = false;
        });
        renderHandoverGalleryPhoto(targetIdx);
      });
    });

    handoverModalEl.querySelectorAll('[data-handover-thumb]').forEach(btn => {
      btn.addEventListener('click', () => {
        renderHandoverGalleryPhoto(Number(btn.getAttribute('data-handover-thumb')) || 0);
      });
    });

    handoverModalEl.querySelectorAll('[data-handover-cat]').forEach(catBtn => {
      catBtn.addEventListener('click', () => {
        const cat = catBtn.getAttribute('data-handover-cat') || 'all';
        handoverModalEl.querySelectorAll('[data-handover-cat]').forEach(b => {
          const active = b === catBtn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        let firstVisible = null;
        handoverModalEl.querySelectorAll('[data-handover-thumb]').forEach(t => {
          const show = cat === 'all' || t.getAttribute('data-cat') === cat;
          t.hidden = !show;
          if (show && firstVisible === null) {
            firstVisible = Number(t.getAttribute('data-handover-thumb'));
          }
        });
        const currentThumb = handoverModalEl.querySelector(`[data-handover-thumb="${activeHandoverIndex}"]`);
        if (currentThumb && currentThumb.hidden && firstVisible !== null) {
          renderHandoverGalleryPhoto(firstVisible);
        }
      });
    });
  }

  // 4. Maintenance Tickets, SLA Timeline & Real-Time Chat (SCR-010 & SCR-011)
  const ticketsWidget = root.querySelector('[data-tenant-tickets-widget]');
  if (ticketsWidget) {
    const stripNavEl = ticketsWidget.querySelector('[data-tenant-ticket-strip-nav]');
    const stripPrevBtn = ticketsWidget.querySelector('[data-tenant-ticket-strip-prev]');
    const stripNextBtn = ticketsWidget.querySelector('[data-tenant-ticket-strip-next]');
    const filterWrap = document.getElementById('tenant-ticket-filter-wrap');
    const filterHidden = ticketsWidget.querySelector('[data-tenant-ticket-filter-input]');
    const listWrap = ticketsWidget.querySelector('[data-tenant-ticket-list]');
    const listSubEl = ticketsWidget.querySelector('[data-tenant-ticket-list-sub]');
    const emptyEl = ticketsWidget.querySelector('[data-tenant-ticket-empty]');
    const resetFilterBtn = ticketsWidget.querySelector('[data-tenant-ticket-reset-filter]');
    const threadIconEl = ticketsWidget.querySelector('[data-tenant-ticket-icon]');
    const titleEl = ticketsWidget.querySelector('[data-tenant-ticket-title]');
    const metaEl = ticketsWidget.querySelector('[data-tenant-ticket-meta]');
    const prioEl = ticketsWidget.querySelector('[data-tenant-ticket-priority]');
    const badgeEl = ticketsWidget.querySelector('[data-tenant-ticket-badge]');
    const timelineEl = ticketsWidget.querySelector('[data-tenant-ticket-timeline]');
    const photosEl = ticketsWidget.querySelector('[data-tenant-ticket-photos]');
    const costNoteEl = ticketsWidget.querySelector('[data-tenant-ticket-cost-note]');
    const confirmBarEl = ticketsWidget.querySelector('[data-tenant-ticket-confirm-bar]');
    const confirmBtnEl = ticketsWidget.querySelector('[data-tenant-ticket-confirm-btn]');
    const archiveNoteEl = ticketsWidget.querySelector('[data-tenant-ticket-archive-note]');
    const archiveTextEl = ticketsWidget.querySelector('[data-tenant-ticket-archive-text]');
    const chatSubEl = ticketsWidget.querySelector('[data-tenant-ticket-chat-sub]');
    const stepDetailEl = ticketsWidget.querySelector('[data-tenant-ticket-step-detail]');
    const logEl = ticketsWidget.querySelector('[data-tenant-ticket-log]');
    const composerForm = ticketsWidget.querySelector('[data-tenant-ticket-composer]');
    const composerInput = ticketsWidget.querySelector('[data-tenant-ticket-input]');
    const closedBarEl = ticketsWidget.querySelector('[data-tenant-ticket-closed-bar]');
    const closedTitleEl = ticketsWidget.querySelector('[data-tenant-ticket-closed-title]');
    const closedDescEl = ticketsWidget.querySelector('[data-tenant-ticket-closed-desc]');
    const reopenBtnEl = ticketsWidget.querySelector('[data-tenant-ticket-reopen-btn]');
    const waLinkEl = ticketsWidget.querySelector('[data-tenant-ticket-wa]');

    const createSvgEl = (tag, attrs) => {
      const el = document.createElementNS(svgNs, tag);
      Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
      return el;
    };

    const createCheckSvg = () => {
      const svg = createSvgEl('svg', {
        'aria-hidden': 'true',
        width: '12',
        height: '12',
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        'stroke-width': '2'
      });
      svg.appendChild(createSvgEl('polyline', { points: '20 6 9 17 4 12' }));
      return svg;
    };

    const createCategorySvg = (iconType, size = 18) => {
      const svg = createSvgEl('svg', {
        'aria-hidden': 'true',
        width: String(size),
        height: String(size),
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        'stroke-width': '2'
      });
      if (iconType === 'ac') {
        svg.appendChild(createSvgEl('path', { d: 'M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83' }));
      } else if (iconType === 'water') {
        svg.appendChild(createSvgEl('path', { d: 'M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z' }));
      } else if (iconType === 'wifi') {
        svg.appendChild(createSvgEl('path', { d: 'M5 12.55a11 11 0 0 1 14.08 0' }));
        svg.appendChild(createSvgEl('path', { d: 'M1.42 9a16 16 0 0 1 21.16 0' }));
        svg.appendChild(createSvgEl('path', { d: 'M8.53 16.11a6 6 0 0 1 6.95 0' }));
        svg.appendChild(createSvgEl('line', { x1: '12', y1: '20', x2: '12.01', y2: '20' }));
      } else if (iconType === 'electric') {
        svg.appendChild(createSvgEl('polygon', { points: '13 2 3 14 12 14 11 22 21 10 12 10 13 2' }));
      } else if (iconType === 'key') {
        svg.appendChild(createSvgEl('circle', { cx: '7.5', cy: '15.5', r: '5.5' }));
        svg.appendChild(createSvgEl('path', { d: 'm21 2-9.6 9.6' }));
        svg.appendChild(createSvgEl('path', { d: 'm15.5 7.5 3 3L22 7l-3-3' }));
      } else if (iconType === 'check') {
        svg.appendChild(createSvgEl('polyline', { points: '20 6 9 17 4 12' }));
      } else {
        svg.appendChild(createSvgEl('path', { d: 'M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z' }));
      }
      return svg;
    };

    const openTicketPhotoModal = (stageTitle, ticketTitle, photo, opener) => {
      const mImg = document.getElementById('modal-ticket-photo-img');
      const mStage = document.getElementById('modal-ticket-photo-stage');
      const mTitle = document.getElementById('modal-ticket-photo-title');
      const mBadge = document.getElementById('modal-ticket-photo-badge');
      const mCaption = document.getElementById('modal-ticket-photo-caption');
      if (mImg) {
        mImg.src = photo.src;
        mImg.alt = `${stageTitle} — ${ticketTitle}`;
      }
      if (mStage) mStage.textContent = stageTitle;
      if (mTitle) mTitle.textContent = ticketTitle;
      if (mBadge) mBadge.textContent = photo.badge || stageTitle;
      if (mCaption) mCaption.textContent = photo.caption || '';
      if (typeof window.openModalById === 'function') {
        window.openModalById('modal-tenant-ticket-photo', opener);
      }
    };

    const buildPhotoSlot = (stageLabel, ticketTitle, photo, emptyText) => {
      if (photo && photo.src) {
        const cardBtn = document.createElement('button');
        cardBtn.type = 'button';
        cardBtn.className = 'portal-ticket-photo-card';
        cardBtn.setAttribute('aria-label', `Perbesar ${stageLabel} untuk ${ticketTitle}`);

        const box = document.createElement('span');
        box.className = 'proof-media-box';
        const img = document.createElement('img');
        img.src = photo.src;
        img.alt = `${stageLabel} — ${ticketTitle}`;
        img.width = 640;
        img.height = 400;
        img.loading = 'lazy';

        const badge = document.createElement('span');
        badge.className = 'badge badge-overlay badge-sm tabular';
        badge.textContent = photo.badge || stageLabel;

        const zoomIcon = document.createElement('span');
        zoomIcon.className = 'circle-arrow-btn on-photo';
        zoomIcon.setAttribute('aria-hidden', 'true');
        const arrowSvg = createSvgEl('svg', {
          'aria-hidden': 'true',
          width: '14',
          height: '14',
          viewBox: '0 0 24 24',
          fill: 'none',
          stroke: 'currentColor',
          'stroke-width': '2'
        });
        arrowSvg.appendChild(createSvgEl('line', { x1: '7', y1: '17', x2: '17', y2: '7' }));
        arrowSvg.appendChild(createSvgEl('polyline', { points: '7 7 17 7 17 17' }));
        zoomIcon.appendChild(arrowSvg);

        box.append(img, badge, zoomIcon);

        const cap = document.createElement('span');
        cap.className = 'portal-ticket-photo-caption';
        cap.textContent = photo.caption || stageLabel;

        cardBtn.append(box, cap);
        cardBtn.addEventListener('click', () => openTicketPhotoModal(stageLabel, ticketTitle, photo, cardBtn));
        return cardBtn;
      }

      const emptyCard = document.createElement('div');
      emptyCard.className = 'portal-ticket-photo-placeholder';

      const emptyBox = document.createElement('div');
      emptyBox.className = 'portal-ticket-photo-empty-box';
      const iconBox = document.createElement('div');
      iconBox.className = 'icon-box icon-box-sm icon-box-neutral is-circle';
      iconBox.setAttribute('aria-hidden', 'true');
      const camSvg = createSvgEl('svg', {
        'aria-hidden': 'true',
        width: '16',
        height: '16',
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        'stroke-width': '2'
      });
      camSvg.appendChild(createSvgEl('path', { d: 'M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z' }));
      camSvg.appendChild(createSvgEl('circle', { cx: '12', cy: '13', r: '4' }));
      iconBox.appendChild(camSvg);

      const head = document.createElement('span');
      head.className = 'portal-ticket-photo-placeholder-title';
      head.textContent = stageLabel;
      emptyBox.append(iconBox, head);

      const desc = document.createElement('span');
      desc.className = 'portal-ticket-photo-caption';
      desc.textContent = emptyText;

      emptyCard.append(emptyBox, desc);
      return emptyCard;
    };

    const syncUnreadCounter = () => {
      const allTickets = Object.values(TICKETS);
      const progressCount = allTickets.filter(t => t.status === 'progress').length;
      root.querySelectorAll('[data-tenant-ticket-count]').forEach(el => {
        el.textContent = String(progressCount);
        el.hidden = progressCount <= 0;
        el.setAttribute('aria-label', `${progressCount} tiket dalam proses`);
      });
      root.querySelectorAll('[data-tenant-ticket-active-badge]').forEach(el => {
        el.textContent = `${progressCount} Aktif`;
      });
      if (listSubEl) {
        listSubEl.textContent = `${allTickets.length} tiket tercatat • ${progressCount} dalam proses • SLA Urgent ≤ 4j, Normal ≤ 24j`;
      }
    };

    const syncDashboardTicketSummary = () => {
      const activeList = Object.values(TICKETS).filter(t => t.status === 'progress');
      activeList.sort((a, b) => (a.priority === 'urgent' ? 0 : 1) - (b.priority === 'urgent' ? 0 : 1));
      const topTicket = activeList[0] || null;
      const dBand = document.getElementById('dash-ticket-band');
      const dAvatar = document.getElementById('dash-ticket-avatar');
      const dName = document.getElementById('dash-ticket-name');
      const dTask = document.getElementById('dash-ticket-task');
      const dSla = document.getElementById('dash-ticket-sla');

      if (!topTicket) {
        if (dBand) dBand.setAttribute('data-tenant-open-active-ticket', '');
        if (dAvatar) {
          dAvatar.textContent = '';
          dAvatar.className = 'icon-box icon-box-sm icon-box-neutral is-circle';
          dAvatar.appendChild(createCategorySvg('check', 16));
        }
        if (dName) dName.textContent = 'Tidak ada tiket perbaikan aktif';
        if (dTask) dTask.textContent = 'Semua fasilitas kamar normal • Lihat riwayat di Chat Tiket';
        if (dSla) dSla.textContent = 'Aman';
        return;
      }

      if (dBand) dBand.setAttribute('data-tenant-open-active-ticket', topTicket.id);
      if (dAvatar) {
        dAvatar.textContent = '';
        dAvatar.className = 'icon-box icon-box-sm icon-box-brand is-circle';
        dAvatar.appendChild(createCategorySvg(topTicket.iconType || 'wrench', 16));
      }
      if (dName) dName.textContent = topTicket.title;
      if (dTask) {
        const baseTask = topTicket.dashTask || topTicket.meta;
        dTask.textContent = activeList.length > 1
          ? `${baseTask} • +${activeList.length - 1} tiket aktif lain`
          : baseTask;
      }
      if (dSla) dSla.textContent = topTicket.slaLabel || 'Aktif';
    };

    const dashTicketBand = document.getElementById('dash-ticket-band');
    if (dashTicketBand) {
      dashTicketBand.addEventListener('click', () => {
        const tid = dashTicketBand.getAttribute('data-tenant-open-active-ticket');
        if (tid && TICKETS[tid]) {
          activeTicketId = tid;
          renderActiveTicket(true);
        }
        switchTenantView('tickets', true);
      });
    }

    const renderActiveTicket = (markAsRead = true) => {
      const data = TICKETS[activeTicketId];
      if (!data) return;

      if (threadIconEl) {
        threadIconEl.textContent = '';
        threadIconEl.className = `icon-box icon-box-sm ${data.status === 'done' ? 'icon-box-neutral' : 'icon-box-brand'} is-circle`;
        threadIconEl.appendChild(createCategorySvg(data.iconType || 'wrench', 16));
      }
      if (titleEl) titleEl.textContent = data.title;
      if (metaEl) metaEl.textContent = data.meta;
      if (prioEl) {
        prioEl.className = `badge ${data.priorityClass || 'badge-neutral'} badge-sm`;
        prioEl.textContent = `${data.category || 'Umum'} • ${data.priorityLabel || 'Normal'}`;
      }
      if (badgeEl) {
        setBadge(badgeEl, data.badgeText, data.badgeClass);
      }
      if (costNoteEl) {
        costNoteEl.textContent = data.costNote || '';
      }
      if (chatSubEl) {
        const assignee = data.waAssignee || 'Pak Joko';
        const roleLabel = assignee === 'Budi Santoso' ? 'Manajer Cabang' : 'Penjaga Kos';
        chatSubEl.textContent = `Koordinasi dengan ${assignee} (${roleLabel}) • Siaga 24 Jam`;
      }
      if (waLinkEl) {
        const phone = data.waPhone || '6281234567890';
        const assignee = data.waAssignee || 'Caretaker';
        const msg = `Halo ${assignee}, tindak lanjut tiket ${data.id} Kamar 102`;
        waLinkEl.href = `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
        waLinkEl.setAttribute('aria-label', `Hubungi ${assignee} via WhatsApp`);
        waLinkEl.hidden = isLeaseTerminated;
      }

      if (timelineEl) {
        timelineEl.textContent = '';
        data.steps.forEach((step, idx) => {
          const li = document.createElement('li');
          li.className = `ticket-step is-${step.state}`;

          const track = document.createElement('div');
          track.className = 'ticket-step-track';
          const node = document.createElement('span');
          node.className = 'ticket-step-node tabular';
          node.setAttribute('aria-hidden', 'true');
          if (step.state === 'done') {
            node.appendChild(createCheckSvg());
          } else {
            node.textContent = String(idx + 1);
          }
          track.appendChild(node);

          const tTitle = document.createElement('span');
          tTitle.className = 'ticket-step-label';
          tTitle.textContent = step.title;

          const tTime = document.createElement('span');
          tTime.className = 'ticket-step-time tabular';
          tTime.textContent = step.time;

          li.append(track, tTitle, tTime);
          timelineEl.appendChild(li);
        });
      }

      if (stepDetailEl) {
        const currentStep = data.steps.find(s => s.state === 'active') || data.steps[data.steps.length - 1];
        stepDetailEl.textContent = '';
        stepDetailEl.className = `ticket-stepper-detail${data.status === 'done' ? ' is-done' : ''}`;
        if (currentStep) {
          const labelStrong = document.createElement('strong');
          labelStrong.textContent = `${currentStep.title}: `;
          stepDetailEl.append(labelStrong, document.createTextNode(currentStep.desc));
        }
      }

      if (photosEl) {
        photosEl.textContent = '';
        const beforeSlot = buildPhotoSlot(
          'Foto Kondisi Awal (Sebelum)',
          data.title,
          data.beforePhoto,
          data.beforeEmptyText || 'Penghuni tidak melampirkan foto kondisi awal saat pengajuan.'
        );
        const afterSlot = buildPhotoSlot(
          'Foto Hasil Perbaikan (Sesudah)',
          data.title,
          data.afterPhoto,
          data.afterPendingText || data.afterEmptyText || 'Belum ada foto hasil perbaikan.'
        );
        photosEl.append(beforeSlot, afterSlot);
      }

      if (logEl) {
        logEl.textContent = '';
        data.messages.forEach(msg => {
          const wrap = document.createElement('div');
          wrap.className = `msg-bubble-wrap ${msg.dir === 'outgoing' ? 'is-outgoing' : 'is-incoming'}`;
          const bubble = document.createElement('div');
          bubble.className = 'msg-bubble';
          bubble.textContent = msg.text;
          const meta = document.createElement('span');
          meta.className = 'msg-bubble-meta tabular';
          meta.textContent = `${msg.sender} • ${msg.time}`;
          wrap.append(bubble, meta);
          logEl.appendChild(wrap);
        });
        logEl.scrollTop = logEl.scrollHeight;
      }

      const isDone = data.status === 'done';
      if (confirmBarEl) {
        confirmBarEl.hidden = isDone || isLeaseTerminated;
      }
      if (archiveNoteEl) {
        archiveNoteEl.hidden = !(isDone || isLeaseTerminated);
      }
      if (archiveTextEl && (isDone || isLeaseTerminated)) {
        archiveTextEl.textContent = isLeaseTerminated
          ? 'Masa sewa berakhir • Arsip tiket tetap tersedia untuk ditinjau.'
          : (data.closedTitle || 'Tiket selesai • Dokumentasi & SLA tersimpan permanen.');
      }
      if (composerForm) {
        composerForm.hidden = isDone;
      }
      if (closedBarEl) {
        closedBarEl.hidden = !isDone;
      }
      if (isDone) {
        if (closedTitleEl) closedTitleEl.textContent = data.closedTitle || 'Tiket telah selesai & ditutup';
        if (closedDescEl) {
          closedDescEl.textContent = isLeaseTerminated
            ? 'Masa sewa berakhir; arsip tiket tetap dapat dibaca tanpa membuka ulang komplain.'
            : (data.closedDesc || 'Riwayat percakapan dan dokumentasi perbaikan tersimpan sebagai arsip.');
        }
        if (reopenBtnEl) {
          reopenBtnEl.disabled = isLeaseTerminated;
          reopenBtnEl.setAttribute('aria-disabled', String(isLeaseTerminated));
        }
      } else if (composerInput) {
        composerInput.disabled = isLeaseTerminated;
        composerInput.placeholder = isLeaseTerminated
          ? 'Pengajuan pesan tiket dinonaktifkan karena masa sewa berakhir.'
          : `Tulis pesan atau jadwal teknisi ke ${data.waAssignee || 'Caretaker'}...`;
      }

      Array.from(listWrap.querySelectorAll('[data-tenant-ticket-id]')).forEach(row => {
        const isCurrent = row.getAttribute('data-tenant-ticket-id') === activeTicketId;
        row.classList.toggle('is-active', isCurrent);
        row.setAttribute('aria-current', String(isCurrent));
        if (isCurrent && markAsRead) {
          row.classList.remove('is-unread');
          row.setAttribute('data-unread', '0');
          const b = row.querySelector('[data-ticket-row-unread]');
          if (b) b.remove();
        }
      });
    };

    syncTicketLeaseUi = () => renderActiveTicket(false);

    const updateStripNavButtons = () => {
      if (!listWrap || !stripNavEl) return;
      const canScroll = listWrap.scrollWidth > listWrap.clientWidth + 4;
      stripNavEl.hidden = !canScroll;
      if (canScroll) {
        if (stripPrevBtn) stripPrevBtn.disabled = listWrap.scrollLeft <= 2;
        if (stripNextBtn) stripNextBtn.disabled = listWrap.scrollLeft + listWrap.clientWidth >= listWrap.scrollWidth - 2;
      }
    };

    syncTicketStripLayout = () => {
      updateStripNavButtons();
      if (logEl) logEl.scrollTop = logEl.scrollHeight;
    };

    if (stripPrevBtn && stripNextBtn && listWrap) {
      const stepScroll = (dir) => {
        const delta = Math.max(260, Math.round(listWrap.clientWidth * 0.72));
        listWrap.scrollBy({ left: dir * delta, behavior: 'smooth' });
      };
      stripPrevBtn.addEventListener('click', () => stepScroll(-1));
      stripNextBtn.addEventListener('click', () => stepScroll(1));
      listWrap.addEventListener('scroll', updateStripNavButtons, { passive: true });
      window.addEventListener('resize', updateStripNavButtons);
    }

    const filterTicketsList = () => {
      const f = filterHidden ? filterHidden.value : 'all';
      let visibleCount = 0;
      Array.from(listWrap.querySelectorAll('[data-tenant-ticket-id]')).forEach(row => {
        const st = row.getAttribute('data-status') || '';
        const show = f === 'all' || st === f;
        row.hidden = !show;
        if (show) visibleCount++;
      });
      if (emptyEl) {
        emptyEl.hidden = visibleCount > 0;
      }
      setTimeout(updateStripNavButtons, 0);
    };

    if (resetFilterBtn && filterWrap) {
      resetFilterBtn.addEventListener('click', () => {
        const trigger = filterWrap.querySelector('.select-trigger');
        const labelSpan = filterWrap.querySelector('.select-label-text');
        if (filterHidden) filterHidden.value = 'all';
        if (labelSpan) labelSpan.textContent = 'Semua Tiket';
        if (trigger) trigger.classList.add('has-value');
        filterWrap.querySelectorAll('.select-option').forEach(opt => {
          const match = opt.getAttribute('data-value') === 'all';
          opt.classList.toggle('is-selected', match);
          opt.setAttribute('aria-selected', String(match));
        });
        filterTicketsList();
      });
    }

    listWrap.addEventListener('click', (e) => {
      const row = e.target.closest('[data-tenant-ticket-id]');
      if (!row) return;
      const tid = row.getAttribute('data-tenant-ticket-id');
      if (tid && TICKETS[tid]) {
        activeTicketId = tid;
        renderActiveTicket(true);
      }
    });

    if (filterHidden) {
      filterHidden.addEventListener('change', filterTicketsList);
    }

    if (composerForm) {
      composerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (isLeaseTerminated) return;
        const ticket = TICKETS[activeTicketId];
        if (!ticket || ticket.status === 'done') return;
        const text = (composerInput?.value || '').trim();
        if (!text) {
          if (composerInput) composerInput.focus();
          return;
        }

        const now = new Date();
        const hh = String(now.getHours()).padStart(2, '0');
        const mm = String(now.getMinutes()).padStart(2, '0');
        ticket.messages.push({
          dir: 'outgoing',
          sender: 'Rina Novita (Anda)',
          time: `${hh}:${mm} WIB`,
          text
        });
        const activeRow = listWrap.querySelector(`[data-tenant-ticket-id="${activeTicketId}"]`);
        if (activeRow) {
          const snip = activeRow.querySelector('.msg-contact-snippet');
          const tm = activeRow.querySelector('.msg-contact-time');
          if (snip) snip.textContent = `Anda: ${text}`;
          if (tm) tm.textContent = 'Baru saja';
        }
        composerInput.value = '';
        renderActiveTicket(true);
        if (window.showToast) window.showToast(`Pesan tiket terkirim ke ${ticket.waAssignee || 'Caretaker'}.`, 'brand', false);
      });
    }

    if (confirmBtnEl) {
      confirmBtnEl.addEventListener('click', () => {
        if (isLeaseTerminated) return;
        const ticket = TICKETS[activeTicketId];
        if (!ticket || ticket.status === 'done') return;

        const now = new Date();
        const hh = String(now.getHours()).padStart(2, '0');
        const mm = String(now.getMinutes()).padStart(2, '0');
        const timeStr = `Hari ini, ${hh}:${mm} WIB`;

        ticket.status = 'done';
        ticket.badgeText = 'Selesai';
        ticket.badgeClass = 'badge-neutral';
        ticket.slaLabel = 'Selesai';
        ticket.dashTask = `Dikonfirmasi selesai • ${timeStr}`;
        ticket.closedTitle = `Dikonfirmasi selesai pada ${timeStr}`;
        ticket.closedDesc = 'Anda mengonfirmasi fasilitas kembali normal dan timer SLA ditutup.';
        ticket.steps = ticket.steps.map((st, idx, arr) => {
          if (idx === arr.length - 1) {
            return { state: 'done', title: 'Selesai & Dikonfirmasi', time: timeStr, desc: 'Penghuni mengonfirmasi kendala telah teratasi dengan baik.' };
          }
          return { ...st, state: 'done', time: st.state === 'active' ? timeStr : st.time };
        });

        const row = listWrap.querySelector(`[data-tenant-ticket-id="${activeTicketId}"]`);
        if (row) {
          row.setAttribute('data-status', 'done');
          const iconBox = row.querySelector('.icon-box');
          if (iconBox) {
            iconBox.classList.remove('icon-box-brand');
            iconBox.classList.add('icon-box-neutral');
          }
          const snip = row.querySelector('.msg-contact-snippet');
          const tm = row.querySelector('.msg-contact-time');
          if (snip) snip.textContent = 'Selesai • Dikonfirmasi penghuni';
          if (tm) tm.textContent = 'Baru saja';
        }

        renderActiveTicket(true);
        filterTicketsList();
        syncUnreadCounter();
        syncDashboardTicketSummary();
        if (window.showToast) window.showToast(`Tiket #${ticket.id} dikonfirmasi selesai & timer SLA ditutup.`, 'brand', false);
      });
    }

    if (reopenBtnEl) {
      reopenBtnEl.addEventListener('click', () => {
        if (isLeaseTerminated) return;
        const ticket = TICKETS[activeTicketId];
        if (!ticket || ticket.status !== 'done') return;

        ticket.status = 'progress';
        ticket.badgeText = 'Dalam Proses';
        ticket.badgeClass = 'badge-brand';
        ticket.slaLabel = ticket.priority === 'urgent' ? 'SLA 4 Jam' : 'SLA 24 Jam';
        ticket.meta = `Ditangani ${ticket.waAssignee || 'Pak Joko'} • Dibuka ulang (${ticket.slaLabel})`;
        ticket.costNote = 'Menunggu pengecekan ulang petugas cabang';
        ticket.dashTask = `Dibuka ulang • Menunggu pengecekan ${ticket.waAssignee || 'Caretaker'}`;
        if (ticket.steps.length) {
          ticket.steps[ticket.steps.length - 1] = {
            state: 'active',
            title: 'Tindak Lanjut Dibuka Ulang',
            time: 'Baru saja',
            desc: 'Penghuni membuka ulang tiket untuk pengecekan tambahan.'
          };
        }

        const row = listWrap.querySelector(`[data-tenant-ticket-id="${activeTicketId}"]`);
        if (row) {
          row.setAttribute('data-status', 'progress');
          const iconBox = row.querySelector('.icon-box');
          if (iconBox) {
            iconBox.classList.remove('icon-box-neutral');
            iconBox.classList.add('icon-box-brand');
          }
          const snip = row.querySelector('.msg-contact-snippet');
          const tm = row.querySelector('.msg-contact-time');
          if (snip) snip.textContent = `${ticket.priorityLabel} • Dibuka ulang penghuni`;
          if (tm) tm.textContent = 'Baru saja';
        }

        renderActiveTicket(true);
        filterTicketsList();
        syncUnreadCounter();
        syncDashboardTicketSummary();
        if (composerInput) composerInput.focus();
        if (window.showToast) window.showToast(`Tiket #${ticket.id} dibuka ulang. Silakan jelaskan kendala lanjutan di chat.`, 'brand', false);
      });
    }

    const newTicketForm = document.getElementById('tenant-new-ticket-form');
    if (newTicketForm) {
      const ticketModal = newTicketForm.closest('.modal-backdrop');
      const photoInput = document.getElementById('ticket-photo-input');
      const photoClearBtn = document.getElementById('ticket-photo-clear');
      const photoPreviewWrap = document.getElementById('ticket-photo-preview-wrap');
      const photoPreviewImg = document.getElementById('ticket-photo-preview-img');
      const photoPreviewMeta = document.getElementById('ticket-photo-preview-meta');
      const prioHiddenInput = newTicketForm.querySelector('input[name="ticket_prio"]');
      const slaNoticeEl = document.getElementById('ticket-sla-notice');
      const slaNoticeBadge = document.getElementById('ticket-sla-notice-badge');
      const slaNoticeText = document.getElementById('ticket-sla-notice-text');
      const submitBtn = document.getElementById('ticket-submit-btn');
      let draftPhotoUrl = '';

      const syncTicketPriorityNotice = () => {
        const isUrgent = prioHiddenInput?.value === 'urgent';
        if (slaNoticeEl) slaNoticeEl.classList.toggle('is-urgent', isUrgent);
        if (slaNoticeBadge) {
          slaNoticeBadge.className = `badge ${isUrgent ? 'badge-error' : 'badge-neutral'} badge-sm shrink-0`;
          slaNoticeBadge.textContent = isUrgent ? 'SLA ≤ 4 Jam' : 'SLA ≤ 24 Jam';
        }
        if (slaNoticeText) {
          slaNoticeText.textContent = isUrgent
            ? 'Khusus darurat: air mati, listrik padam, AC mati, atau terkunci.'
            : 'Untuk lampu redup, perabot, kunci seret, atau optimasi Wi-Fi.';
        }
      };

      const clearTicketPhotoPreview = (revokeUrl = true, preserveError = false) => {
        if (revokeUrl && draftPhotoUrl) {
          URL.revokeObjectURL(draftPhotoUrl);
        }
        draftPhotoUrl = '';
        if (photoInput) photoInput.value = '';
        const photoName = newTicketForm.querySelector('[data-upload-filename]');
        const photoBox = newTicketForm.querySelector('[data-compact-upload]');
        if (!preserveError) {
          if (photoName) photoName.textContent = 'Belum ada foto dipilih';
          if (photoBox) photoBox.classList.remove('has-error');
        }
        if (photoClearBtn) photoClearBtn.hidden = true;
        if (photoPreviewWrap) photoPreviewWrap.hidden = true;
        if (photoPreviewImg) photoPreviewImg.removeAttribute('src');
        if (photoPreviewMeta) photoPreviewMeta.textContent = '';
      };

      if (photoInput) {
        photoInput.addEventListener('change', () => {
          const file = photoInput.files && photoInput.files[0];
          const photoBox = newTicketForm.querySelector('[data-compact-upload]');
          if (!file) {
            clearTicketPhotoPreview(true, Boolean(photoBox && photoBox.classList.contains('has-error')));
            return;
          }
          if (draftPhotoUrl) URL.revokeObjectURL(draftPhotoUrl);
          draftPhotoUrl = URL.createObjectURL(file);
          if (photoClearBtn) photoClearBtn.hidden = false;
          if (photoPreviewImg) photoPreviewImg.src = draftPhotoUrl;
          if (photoPreviewMeta) photoPreviewMeta.textContent = `${file.name} • ${formatUploadSize(file.size)}`;
          if (photoPreviewWrap) photoPreviewWrap.hidden = false;
        });
      }

      if (photoClearBtn) {
        photoClearBtn.addEventListener('click', () => {
          clearTicketPhotoPreview(true);
          if (photoInput) photoInput.focus();
        });
      }

      if (prioHiddenInput) {
        prioHiddenInput.addEventListener('change', syncTicketPriorityNotice);
      }

      const setTicketSelectOption = (wrapId, val, text) => {
        const wrap = document.getElementById(wrapId);
        if (!wrap) return;
        const hiddenInp = wrap.querySelector('.select-value');
        const dispInp = wrap.querySelector('.select-display');
        const trigger = wrap.querySelector('.select-trigger');
        if (hiddenInp) hiddenInp.value = val;
        if (dispInp) dispInp.value = text;
        wrap.classList.add('has-value');
        if (trigger) trigger.classList.add('has-value');
        wrap.querySelectorAll('.select-option').forEach(opt => {
          const match = opt.getAttribute('data-value') === val;
          opt.classList.toggle('is-selected', match);
          opt.setAttribute('aria-selected', String(match));
        });
      };

      const resetTicketSelectDefaults = () => {
        [
          { wrapId: 'ticket-cat-wrap', val: 'Listrik', text: 'Listrik & Lampu' },
          { wrapId: 'ticket-loc-wrap', val: 'Dalam Kamar 102', text: 'Dalam Kamar 102' },
          { wrapId: 'ticket-prio-wrap', val: 'normal', text: 'Normal (Target 24 Jam)' },
          { wrapId: 'ticket-visit-wrap', val: 'Fleksibel (08.00–20.00 WIB)', text: 'Fleksibel (08.00–20.00 WIB)' }
        ].forEach(cfg => setTicketSelectOption(cfg.wrapId, cfg.val, cfg.text));
      };

      const resetNewTicketModalState = () => {
        const tTitle = document.getElementById('ticket-title-input');
        const tDesc = document.getElementById('ticket-desc-input');
        if (tTitle) tTitle.value = '';
        if (tDesc) {
          tDesc.value = '';
          tDesc.placeholder = 'Jelaskan lokasi titik rusak atau gejala agar teknisi siap membawa perlengkapan...';
        }
        newTicketForm.querySelectorAll('.input-wrapper').forEach(w => {
          clearFieldError(w, w.querySelector('input:not([type="hidden"]), textarea'));
        });
        newTicketForm.querySelectorAll('[data-char-counter]').forEach(field => {
          const counter = document.getElementById(field.getAttribute('data-char-counter'));
          if (counter) {
            const maxLen = field.getAttribute('maxlength') || '250';
            counter.textContent = `${field.value.length} / ${maxLen} karakter`;
            counter.classList.remove('input-counter-warning');
          }
        });
        clearTicketPhotoPreview(true);
        const defaultAccess = newTicketForm.querySelector('input[name="ticket_access"][value="konfirmasi"]');
        if (defaultAccess) defaultAccess.checked = true;
        resetTicketSelectDefaults();
        syncTicketPriorityNotice();
      };

      const profRequestAddonBtn = document.getElementById('prof-request-addon-btn');
      if (profRequestAddonBtn) {
        profRequestAddonBtn.addEventListener('click', () => {
          if (isLeaseTerminated) return;
          resetNewTicketModalState();
          setTicketSelectOption('ticket-cat-wrap', 'Umum', 'Perabot & Umum');
          const tTitle = document.getElementById('ticket-title-input');
          const tDesc = document.getElementById('ticket-desc-input');
          if (tTitle) {
            tTitle.value = 'Pengajuan Tambah / Ubah Layanan Kamar';
            tTitle.dispatchEvent(new Event('input', { bubbles: true }));
          }
          if (tDesc) {
            tDesc.value = '';
            tDesc.placeholder = 'Tuliskan layanan yang ingin ditambah/dihentikan (Laundry, Parkir, atau Elektronik) beserta tanggal mulai yang diinginkan...';
            tDesc.dispatchEvent(new Event('input', { bubbles: true }));
          }
          if (typeof window.openModalById === 'function') {
            window.openModalById('modal-tenant-new-ticket', profRequestAddonBtn);
          }
        });
      }

      if (ticketModal) {
        ticketModal.addEventListener('modal:closed', () => {
          setTimeout(resetNewTicketModalState, 0);
        });
      }

      const catIconMap = {
        Listrik: 'electric',
        Air: 'water',
        AC: 'ac',
        WiFi: 'wifi',
        Akses: 'key',
        Umum: 'wrench'
      };

      let nextTicketNum = 210;
      newTicketForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (isLeaseTerminated) return;
        if (submitBtn && submitBtn.classList.contains('is-loading')) return;

        const tTitle = document.getElementById('ticket-title-input');
        const tDesc = document.getElementById('ticket-desc-input');
        const tCatVal = newTicketForm.querySelector('input[name="ticket_cat"]');
        const tCatDisp = document.getElementById('ticket-cat-display');
        const tLocVal = newTicketForm.querySelector('input[name="ticket_loc"]');
        const tVisitVal = newTicketForm.querySelector('input[name="ticket_visit"]');
        const tAccessVal = newTicketForm.querySelector('input[name="ticket_access"]:checked');
        const reqFields = [tTitle, tDesc, tCatVal, tLocVal, prioHiddenInput];
        let firstInvalid = null;
        reqFields.forEach(el => {
          if (el) {
            const invalid = validateRequiredField(el);
            if (invalid && !firstInvalid) firstInvalid = invalid;
          }
        });
        if (firstInvalid) {
          firstInvalid.focus();
          if (window.showToast) window.showToast('Harap lengkapi judul dan detail keluhan perbaikan.', 'error', true);
          return;
        }

        const titleVal = tTitle.value.trim();
        const descVal = tDesc.value.trim();
        const catKey = tCatVal?.value || 'Listrik';
        const catText = tCatDisp?.value?.trim() || catKey;
        const locText = tLocVal?.value || 'Dalam Kamar 102';
        const visitText = tVisitVal?.value || 'Fleksibel (08.00–20.00 WIB)';
        const accessLabel = tAccessVal?.value === 'kunci-cadangan'
          ? 'Boleh masuk pakai kunci cadangan'
          : 'Konfirmasi saat di kamar';
        const iconType = catIconMap[catKey] || 'wrench';
        const isUrgent = prioHiddenInput?.value === 'urgent';
        const prioLabel = isUrgent ? 'Urgent' : 'Normal';
        const slaLabel = isUrgent ? 'SLA 4 Jam' : 'SLA 24 Jam';
        const uploadedFile = photoInput?.files && photoInput.files[0];
        const previewSrc = uploadedFile ? (draftPhotoUrl || URL.createObjectURL(uploadedFile)) : '';
        draftPhotoUrl = '';

        const origNodes = submitBtn ? Array.from(submitBtn.childNodes).map(n => n.cloneNode(true)) : [];
        if (submitBtn) {
          submitBtn.classList.add('is-loading');
          submitBtn.setAttribute('aria-busy', 'true');
          setButtonLoadingContent(submitBtn, 'spinner-white', submitBtn.getAttribute('data-loading-text') || 'Mengirim tiket...');
        }

        setTimeout(() => {
          if (submitBtn) {
            submitBtn.classList.remove('is-loading');
            submitBtn.removeAttribute('aria-busy');
            submitBtn.replaceChildren(...origNodes);
          }

          const tid = `TK-${nextTicketNum++}`;
          TICKETS[tid] = {
            id: tid,
            title: `#${tid} • ${titleVal}`,
            meta: `Ditangani Pak Joko (Penjaga Kos) • ${locText} • Target ${slaLabel}`,
            category: catKey,
            iconType,
            priority: isUrgent ? 'urgent' : 'normal',
            priorityLabel: prioLabel,
            priorityClass: isUrgent ? 'badge-error' : 'badge-neutral',
            dashTask: `${catText} • ${locText} • Menunggu Pak Joko`,
            slaLabel,
            waPhone: '6281234567890',
            waAssignee: 'Pak Joko',
            status: 'progress',
            badgeText: 'Dalam Proses',
            badgeClass: 'badge-brand',
            costNote: 'Menunggu inspeksi petugas cabang',
            beforePhoto: previewSrc ? {
              src: previewSrc,
              badge: 'Sebelum • Baru saja',
              caption: `Lampiran penghuni (${locText}): ${uploadedFile.name}`
            } : null,
            afterPhoto: null,
            afterPendingText: 'Foto hasil perbaikan akan diunggah setelah pengerjaan selesai.',
            steps: [
              { state: 'active', title: 'Tiket Baru Diterima', time: 'Baru saja', desc: `${descVal} (${locText} • ${accessLabel} • Kunjungan: ${visitText})` },
              { state: 'pending', title: 'Penugasan Caretaker', time: 'Menunggu respons', desc: 'Notifikasi WhatsApp dikirim otomatis ke Pak Joko.' },
              { state: 'pending', title: 'Pengerjaan Perbaikan', time: 'Menunggu jadwal', desc: 'Foto kondisi dan biaya material dilampirkan setelah selesai.' },
              { state: 'pending', title: 'Konfirmasi Selesai', time: 'Menunggu selesai', desc: 'Konfirmasi penutupan oleh penghuni.' }
            ],
            messages: [
              {
                dir: 'outgoing',
                sender: 'Rina Novita (Anda)',
                time: 'Baru saja',
                text: `${descVal} (${locText} • Akses: ${accessLabel} • Jadwal: ${visitText})`
              }
            ]
          };

          const rowBtn = document.createElement('button');
          rowBtn.type = 'button';
          rowBtn.className = 'msg-contact-row';
          rowBtn.setAttribute('data-tenant-ticket-id', tid);
          rowBtn.setAttribute('data-status', 'progress');
          rowBtn.setAttribute('data-unread', '0');

          const avWrap = document.createElement('span');
          avWrap.className = 'msg-contact-avatar';
          const av = document.createElement('span');
          av.className = 'icon-box icon-box-md icon-box-brand is-circle';
          av.setAttribute('aria-hidden', 'true');
          av.appendChild(createCategorySvg(iconType, 18));
          avWrap.appendChild(av);

          const mainWrap = document.createElement('span');
          mainWrap.className = 'msg-contact-main';
          const nm = document.createElement('span');
          nm.className = 'msg-contact-name';
          nm.textContent = `#${tid} • ${titleVal}`;
          const sn = document.createElement('span');
          sn.className = 'msg-contact-snippet tabular';
          sn.textContent = `${prioLabel} • ${locText} • ${descVal}`;
          mainWrap.append(nm, sn);

          const metaWrap = document.createElement('span');
          metaWrap.className = 'msg-contact-meta';
          const tm = document.createElement('span');
          tm.className = 'msg-contact-time tabular';
          tm.textContent = 'Baru saja';
          metaWrap.appendChild(tm);

          rowBtn.append(avWrap, mainWrap, metaWrap);
          listWrap.prepend(rowBtn);

          activeTicketId = tid;
          renderActiveTicket(true);
          filterTicketsList();
          syncUnreadCounter();
          syncDashboardTicketSummary();

          tTitle.value = '';
          tDesc.value = '';
          if (ticketModal && typeof window.closeActiveModal === 'function') window.closeActiveModal(ticketModal);
          switchTenantView('tickets', true);
          rowBtn.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' });
          if (window.showToast) window.showToast(`Tiket #${tid} dikirim dengan pemantauan ${slaLabel}.`, 'brand', false);
        }, 450);
      });
    }

    renderActiveTicket(false);
    filterTicketsList();
    syncDashboardTicketSummary();
    syncUnreadCounter();
  }

  // 5. Overnight Guest Registration & Quota / Surcharge Live Preview (SCR-012)
  const guestForm = document.getElementById('tenant-guest-form');
  if (guestForm) {
    const nightsStepper = document.getElementById('guest-nights-stepper');
    const nightsInput = document.getElementById('guest-nights-value');
    const previewBox = document.getElementById('guest-surcharge-preview');
    const previewTitle = document.getElementById('guest-preview-title');
    const previewDesc = document.getElementById('guest-preview-desc');
    const previewBadge = document.getElementById('guest-preview-badge');
    const guestTbody = document.getElementById('tenant-guest-tbody');
    const guestCountBadge = document.getElementById('guest-history-count');
    const quotaBadge = document.getElementById('guest-quota-badge');
    const quotaUsedVal = document.getElementById('guest-used-val');
    const quotaSlots = document.getElementById('guest-quota-slots');
    const kpiGuestUsed = document.getElementById('kpi-guest-used');
    const dashQuotaBadge = document.getElementById('dash-guest-quota-badge');
    const dashQuotaSlots = document.getElementById('dash-guest-quota-slots');
    const gNikInput = document.getElementById('guest-nik-input');

    const validateGuestNik = () => {
      if (!gNikInput) return true;
      const digits = gNikInput.value.replace(/\D/g, '');
      const wrap = gNikInput.closest('.input-wrapper');
      if (!gNikInput.value.trim()) {
        renderFieldError(wrap, gNikInput, gNikInput.getAttribute('data-error-msg') || 'Masukkan 16 digit NIK tamu sesuai identitas resmi.');
        return false;
      }
      if (digits.length < 16) {
        renderFieldError(wrap, gNikInput, 'NIK wajib 16 digit angka.');
        return false;
      }
      clearFieldError(wrap, gNikInput);
      return true;
    };

    if (gNikInput) {
      gNikInput.addEventListener('input', () => {
        if (gNikInput.closest('.input-wrapper')?.classList.contains('has-error')) {
          validateGuestNik();
        }
      });
      gNikInput.addEventListener('blur', () => {
        if (gNikInput.value.trim()) validateGuestNik();
      });
    }

    const computeGuestPricing = (nights) => {
      const freeUsedNow = Math.min(guestFreeRemaining, nights);
      const extraNights = Math.max(0, nights - guestFreeRemaining);
      const surcharge = extraNights * 50000;
      const needsApproval = nights > 3;
      return { freeUsedNow, extraNights, surcharge, needsApproval };
    };

    const syncGuestPreview = () => {
      const nights = Math.max(1, Number(nightsInput?.value || 1));
      const { freeUsedNow, extraNights, surcharge, needsApproval } = computeGuestPricing(nights);

      if (previewBox) {
        previewBox.classList.toggle('is-escalated', needsApproval);
        previewBox.classList.toggle('is-neutral', !needsApproval && surcharge === 0);
      }
      if (previewTitle) {
        previewTitle.textContent = needsApproval
          ? 'Perlu Persetujuan Manajer Cabang (> 3 Malam)'
          : surcharge > 0
            ? 'Surcharge Otomatis ke Tagihan Berikutnya'
            : 'Memakai Sisa Kuota Gratis Bulan Ini';
      }
      if (previewDesc) {
        previewDesc.textContent = `${freeUsedNow} malam gratis • ${extraNights} malam berbayar × Rp 50.000`;
      }
      if (previewBadge) {
        previewBadge.textContent = formatIdr(surcharge);
        previewBadge.className = `badge ${needsApproval ? 'badge-error' : 'badge-brand'} badge-sm tabular`;
      }
    };

    if (nightsStepper) {
      nightsStepper.addEventListener('click', () => setTimeout(syncGuestPreview, 0));
    }
    if (nightsInput) {
      nightsInput.addEventListener('change', syncGuestPreview);
    }

    guestForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (isLeaseTerminated) return;

      const gName = document.getElementById('guest-name-input');
      const gNik = document.getElementById('guest-nik-input');
      const gRelationWrap = document.getElementById('guest-relation-wrap');
      const gRelationVal = document.getElementById('guest-relation-value');
      const gDateVal = document.getElementById('guest-date-value');
      const gDateTrigger = document.getElementById('guest-date-trigger');
      let firstInvalid = null;

      [gName, gNik, gRelationVal, gDateVal].forEach(inp => {
        if (!inp) return;
        const bad = validateRequiredField(inp);
        if (bad && !firstInvalid) firstInvalid = bad;
      });
      if (!firstInvalid && gNik && gNik.value.replace(/\D/g, '').length < 16) {
        renderFieldError(gNik.closest('.input-wrapper'), gNik, 'NIK wajib 16 digit angka.');
        firstInvalid = gNik;
      }

      if (firstInvalid) {
        (firstInvalid === gDateVal && gDateTrigger ? gDateTrigger : firstInvalid).focus();
        if (window.showToast) window.showToast('Harap lengkapi identitas tamu, hubungan, dan tanggal check-in.', 'error', true);
        return;
      }

      const rawNik = gNik.value.replace(/\D/g, '');
      const maskedNik = `${rawNik.slice(0, 4)}********${rawNik.slice(-4)}`;
      const relationText = gRelationVal?.value?.trim() || '';
      const nights = Math.max(1, Number(nightsInput?.value || 1));
      const { freeUsedNow, surcharge, needsApproval } = computeGuestPricing(nights);
      const dateDisp = document.getElementById('guest-date-display')?.value || gDateVal.value;

      if (guestTbody) {
        const tr = document.createElement('tr');

        const tdName = document.createElement('td');
        tdName.setAttribute('data-label', 'Nama Tamu');
        const pName = document.createElement('div');
        pName.className = 'table-primary-cell';
        pName.textContent = gName.value.trim();
        const sNik = document.createElement('div');
        sNik.className = 'table-sub-cell tabular';
        sNik.textContent = `NIK: ${maskedNik}`;
        tdName.append(pName, sNik);

        const tdDate = document.createElement('td');
        tdDate.setAttribute('data-label', 'Check-In & Durasi');
        tdDate.className = 'tabular';
        tdDate.textContent = `${dateDisp} • ${nights} malam`;

        const tdFee = document.createElement('td');
        tdFee.setAttribute('data-label', 'Biaya Tambahan');
        tdFee.className = 'align-right tabular table-amount-cell';
        tdFee.textContent = surcharge > 0 ? formatIdr(surcharge) : 'Rp 0 (Gratis)';

        const tdStatus = document.createElement('td');
        tdStatus.setAttribute('data-label', 'Status');
        tdStatus.className = 'align-right';
        const stBadge = document.createElement('span');
        stBadge.className = `badge ${needsApproval ? 'badge-error' : 'badge-brand'} badge-sm`;
        const dot = document.createElement('span');
        dot.className = 'badge-dot';
        stBadge.appendChild(dot);
        stBadge.appendChild(document.createTextNode(needsApproval ? 'Menunggu Manajer' : 'Disetujui'));
        tdStatus.appendChild(stBadge);

        tr.append(tdName, tdDate, tdFee, tdStatus);
        guestTbody.prepend(tr);
        if (guestCountBadge) guestCountBadge.textContent = `${guestTbody.querySelectorAll('tr').length} Catatan`;
      }

      guestFreeRemaining = Math.max(0, guestFreeRemaining - freeUsedNow);
      guestUsedNights = Math.min(2, guestUsedNights + freeUsedNow);
      if (quotaUsedVal) quotaUsedVal.textContent = String(guestUsedNights);
      if (quotaSlots) {
        quotaSlots.setAttribute('aria-label', `Pemakaian kuota tamu gratis ${guestUsedNights} dari 2 malam`);
        quotaSlots.querySelectorAll('.kpi-seg-pill').forEach((slot, idx) => {
          const filled = idx < guestUsedNights;
          slot.classList.toggle('is-filled', filled);
          slot.classList.toggle('is-dark', filled);
        });
      }
      if (quotaBadge) {
        setBadge(
          quotaBadge,
          guestFreeRemaining > 0 ? `Sisa ${guestFreeRemaining} Malam Gratis` : 'Kuota Gratis Terpakai Penuh',
          guestFreeRemaining > 0 ? 'badge-brand' : 'badge-neutral'
        );
        quotaBadge.classList.add('tabular');
      }
      if (kpiGuestUsed) kpiGuestUsed.textContent = String(guestUsedNights);
      if (dashQuotaBadge) {
        setBadge(
          dashQuotaBadge,
          guestFreeRemaining > 0 ? `Sisa ${guestFreeRemaining} Malam` : 'Kuota Habis',
          guestFreeRemaining > 0 ? 'badge-neutral' : 'badge-dark'
        );
        dashQuotaBadge.classList.add('tabular');
      }
      if (dashQuotaSlots) {
        dashQuotaSlots.setAttribute('aria-label', `Pemakaian kuota tamu gratis ${guestUsedNights} dari 2 malam`);
        dashQuotaSlots.querySelectorAll('[data-guest-slot]').forEach((slot, idx) => {
          const isUsed = idx < guestUsedNights;
          slot.classList.toggle('is-used', isUsed);
          slot.classList.toggle('is-available', !isUsed);
          slot.textContent = '';
          const icon = document.createElementNS(svgNs, 'svg');
          icon.setAttribute('aria-hidden', 'true');
          icon.setAttribute('width', '12');
          icon.setAttribute('height', '12');
          icon.setAttribute('viewBox', '0 0 24 24');
          icon.setAttribute('fill', 'none');
          icon.setAttribute('stroke', 'currentColor');
          icon.setAttribute('stroke-width', isUsed ? '2.25' : '2');
          if (isUsed) {
            const poly = document.createElementNS(svgNs, 'polyline');
            poly.setAttribute('points', '20 6 9 17 4 12');
            icon.appendChild(poly);
          } else {
            const circ = document.createElementNS(svgNs, 'circle');
            circ.setAttribute('cx', '12');
            circ.setAttribute('cy', '12');
            circ.setAttribute('r', '9');
            icon.appendChild(circ);
          }
          const lbl = document.createElement('span');
          lbl.textContent = `Malam ${idx + 1} • ${isUsed ? 'Terpakai' : 'Tersedia'}`;
          slot.append(icon, lbl);
        });
      }

      guestForm.reset();
      if (gRelationWrap) {
        const relHidden = gRelationWrap.querySelector('.select-value');
        const relDisplay = gRelationWrap.querySelector('.select-display');
        const relTrigger = gRelationWrap.querySelector('.select-trigger');
        if (relHidden) relHidden.value = '';
        if (relDisplay) relDisplay.value = '';
        gRelationWrap.classList.remove('has-value', 'is-open');
        if (relTrigger) relTrigger.classList.remove('has-value', 'has-error');
        gRelationWrap.querySelectorAll('.select-option').forEach(opt => {
          opt.classList.remove('is-selected');
          opt.setAttribute('aria-selected', 'false');
        });
      }
      const gDateWrap = document.getElementById('tenant-guest-datepicker');
      if (gDateWrap) {
        const dDisp = gDateWrap.querySelector('.datepicker-display');
        const dSr = gDateWrap.querySelector('.datepicker-sr-value');
        if (dDisp) dDisp.value = '';
        if (dSr) dSr.textContent = '';
        if (gDateVal) gDateVal.value = '';
        if (gDateTrigger) gDateTrigger.classList.remove('has-value', 'has-error');
      }
      if (nightsInput) nightsInput.value = '1';
      const valSpan = nightsStepper?.querySelector('[data-stepper-val]');
      const decBtn = nightsStepper?.querySelector('[data-stepper-dec]');
      const incBtn = nightsStepper?.querySelector('[data-stepper-inc]');
      if (valSpan) valSpan.textContent = '1';
      if (decBtn) decBtn.disabled = true;
      if (incBtn) incBtn.disabled = false;
      syncGuestPreview();

      if (window.showToast) {
        window.showToast(
          needsApproval
            ? 'Pendaftaran tamu > 3 malam dikirim untuk persetujuan Manajer Cabang.'
            : 'Tamu berhasil didaftarkan ke buku tamu cabang Cilandak.',
          needsApproval ? 'neutral' : 'brand',
          false
        );
      }
    });

    syncGuestPreview();
  }

  // 6. Change Password Form (SCR-013)
  const passForm = document.getElementById('tenant-password-form');
  if (passForm) {
    const passCur = document.getElementById('prof-pass-current');
    const passNew = document.getElementById('prof-pass-new');
    const passConf = document.getElementById('prof-pass-confirm');

    const isStrongPass = (val) => val.length >= 8 && /[A-Za-z]/.test(val) && /[0-9]/.test(val) && !/\s/.test(val);

    const validatePassNew = () => {
      if (!passNew) return null;
      const wrap = passNew.closest('.input-wrapper');
      const target = passNew.closest('.pill-input-box') || passNew;
      const val = passNew.value || '';
      if (!isStrongPass(val)) {
        renderFieldError(wrap, target, 'Kata sandi minimal 8 karakter, kombinasi huruf & angka, tanpa spasi.');
        return passNew;
      }
      clearFieldError(wrap, target);
      return null;
    };

    const validatePassConfirm = () => {
      if (!passConf) return null;
      const wrap = passConf.closest('.input-wrapper');
      const target = passConf.closest('.pill-input-box') || passConf;
      const val = passConf.value || '';
      if (!val) {
        renderFieldError(wrap, target, passConf.getAttribute('data-error-msg') || 'Konfirmasi kata sandi wajib diisi.');
        return passConf;
      }
      if (val !== (passNew?.value || '')) {
        renderFieldError(wrap, target, 'Konfirmasi kata sandi tidak cocok.');
        return passConf;
      }
      clearFieldError(wrap, target);
      return null;
    };

    if (passNew) {
      passNew.addEventListener('input', () => {
        if (passNew.closest('.input-wrapper')?.classList.contains('has-error')) validatePassNew();
        if (passConf?.closest('.input-wrapper')?.classList.contains('has-error')) validatePassConfirm();
      });
      passNew.addEventListener('blur', () => {
        if (passNew.value) validatePassNew();
      });
    }

    if (passConf) {
      passConf.addEventListener('input', () => {
        if (passConf.closest('.input-wrapper')?.classList.contains('has-error')) validatePassConfirm();
      });
      passConf.addEventListener('blur', () => {
        if (passConf.value) validatePassConfirm();
      });
    }

    passForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let firstInvalid = null;
      if (passCur) {
        const invCur = validateRequiredField(passCur);
        if (invCur) firstInvalid = passCur;
      }
      const invNew = validatePassNew();
      if (invNew && !firstInvalid) firstInvalid = invNew;
      const invConf = validatePassConfirm();
      if (invConf && !firstInvalid) firstInvalid = invConf;

      if (firstInvalid) {
        firstInvalid.focus();
        if (window.showToast) window.showToast('Harap periksa isian kata sandi yang ditandai merah.', 'error', true);
        return;
      }
      passForm.reset();
      if (window.showToast) window.showToast('Kata sandi akun berhasil diperbarui.', 'brand', false);
    });
  }

  // 7. Notifications Popover & Mark All Read
  const notifWrap = document.getElementById('tenant-notif-wrap');
  const notifList = document.getElementById('tenant-notif-list');
  const markReadBtn = document.getElementById('tenant-notif-mark-read');
  const notifBadge = document.getElementById('tenant-notif-badge');
  const notifUnreadPill = document.getElementById('tenant-notif-unread-pill');

  const syncNotifState = () => {
    const unreadCount = notifList ? notifList.querySelectorAll('.portal-notify-item.is-unread').length : 0;
    if (notifBadge) {
      notifBadge.textContent = String(unreadCount);
      notifBadge.hidden = unreadCount === 0;
    }
    if (notifUnreadPill) {
      setBadge(
        notifUnreadPill,
        unreadCount > 0 ? `${unreadCount} Baru` : 'Semua Dibaca',
        unreadCount > 0 ? 'badge-error' : 'badge-neutral'
      );
      notifUnreadPill.classList.add('tabular');
    }
    if (markReadBtn) {
      markReadBtn.textContent = unreadCount > 0 ? 'Tandai Semua Sudah Dibaca' : 'Semua Sudah Dibaca';
      markReadBtn.setAttribute('aria-disabled', String(unreadCount === 0));
    }
  };

  if (notifList) {
    notifList.addEventListener('click', (e) => {
      const item = e.target.closest('.portal-notify-item');
      if (!item) return;
      if (item.classList.contains('is-unread')) {
        item.classList.remove('is-unread');
        syncNotifState();
      }
      const invId = item.getAttribute('data-tenant-notif-invoice');
      if (invId && INVOICES[invId]) {
        renderInvoiceDetail(invId);
      }
      const ticketId = item.getAttribute('data-tenant-notif-ticket');
      if (ticketId) {
        const ticketRow = root.querySelector(`[data-tenant-ticket-list] [data-tenant-ticket-id="${ticketId}"]`);
        if (ticketRow) ticketRow.click();
      }
      if (notifWrap && typeof notifWrap._closeNotif === 'function') {
        notifWrap._closeNotif(false);
      }
      const targetView = item.getAttribute('data-tenant-notif-view');
      if (targetView && VIEW_META[targetView]) {
        switchTenantView(targetView, true);
      }
    });
  }

  if (markReadBtn) {
    markReadBtn.addEventListener('click', () => {
      const hadUnread = notifList ? notifList.querySelectorAll('.portal-notify-item.is-unread').length > 0 : false;
      if (notifList) {
        notifList.querySelectorAll('.portal-notify-item.is-unread').forEach(el => el.classList.remove('is-unread'));
      }
      syncNotifState();
      if (window.showToast) {
        window.showToast(
          hadUnread ? 'Seluruh notifikasi ditandai sudah dibaca.' : 'Semua notifikasi sudah dibaca.',
          'neutral',
          false
        );
      }
    });
  }

  syncNotifState();

  renderInvoiceDetail('INV-2026-1201');
  syncLeaseState();
  syncMeterMode();
  switchTenantView('dashboard', false);
}


function initStaffPortalPage() {
  if (!document.body || !document.body.hasAttribute('data-staff-portal')) return;

  const state = {
    role: 'manager',
    activeView: 'dashboard',
    selectedRoomId: '102',
    selectedTenantId: 't-102',
    selectedTicketId: 'TK-201',
    skipoutContractId: 'c-101',
    handoverLocked: false,
    room103Ready: false,
    parkingMotorUsed: 16,
    parkingMotorCap: 20,
    parkingCarUsed: 5,
    parkingCarCap: 5,
    metersDone: 18,
    metersTarget: 22,
    metersTotalKwh: 2460,
    openTickets: 2
  };

  const VIEW_TITLES = {
    dashboard: 'Dashboard Operasional Cabang',
    rooms: 'Manajemen Kamar, Handover & Parkir',
    tenants: 'Penghuni, Onboarding, Kontrak & RT/RW',
    meters: 'Pencatatan Sub-Meter Listrik & Token PLN',
    tickets: 'Antrean Tiket SLA & Pengumuman Cabang',
    bookings: 'Survei, Screening & Hold DP Booking',
    profile: 'Pengaturan Akun & Shift Petugas'
  };

  const ROOMS = {
    '101': {
      title: 'Kamar 101',
      sub: 'Lantai 1 • Standard Single • Rp 1,85 Jt/bln',
      badge: 'Terisi',
      badgeClass: 'badge badge-dark badge-sm',
      key: '2 Kunci Fisik + #RFID-884101',
      tenant: 'Siti Rahma (+ Maya Lestari)',
      lease: '05 Agu 2026 – 04 Agu 2027',
      meter: '1.890 kWh (28 Okt 2026)',
      clean: 'Check-In Terkunci (05 Agu 2026)',
      history: 'Siti Rahma & Maya Lestari (Aktif)',
      status: 'occupied',
      assets: [
        ['AC 1 PK Daikin', 'Baik', 'AC-101'],
        ['Kasur Springbed', 'Baik', 'BD-101'],
        ['Meja & Kursi Kerja', 'Baik', 'DK-101'],
        ['Lemari 2 Pintu', 'Baik', 'WD-101']
      ]
    },
    '102': {
      title: 'Kamar 102',
      sub: 'Lantai 1 • Standard Single • Rp 1,85 Jt/bln',
      badge: 'Terisi',
      badgeClass: 'badge badge-dark badge-sm',
      key: '2 Kunci Fisik + #RFID-884102',
      tenant: 'Rina Novita',
      lease: '01 Feb 2026 – 31 Jan 2027',
      meter: '1.250 kWh (25 Nov 2026)',
      clean: 'Check-In Terkunci (01 Feb 2026)',
      history: 'Faisal Ahmad (2025) • Rina Novita (Aktif)',
      status: 'occupied',
      assets: [
        ['AC Daikin Split 1 PK', 'Jadwal Cuci', 'AC-102'],
        ['Kasur Queen & Dipan', 'Baik', 'BD-102'],
        ['Meja Kerja & Kursi', 'Baik', 'DK-102'],
        ['Lemari 2 Pintu + Cermin', 'Baik', 'WD-102']
      ]
    },
    '103': {
      title: 'Kamar 103',
      sub: 'Lantai 1 • Standard Single • Rp 1,85 Jt/bln',
      badge: 'Cleaning (8/10)',
      badgeClass: 'badge badge-neutral badge-sm',
      key: 'Di Loket (#RFID-884103)',
      tenant: 'Kosong (Pasca Check-Out)',
      lease: 'Menunggu Turnover 10/10',
      meter: '1.492 kWh (Terkunci Handover)',
      clean: 'Proses Kebersihan (8/10 Poin)',
      history: 'Aldi Pratama (Keluar Nov 2026)',
      status: 'cleaning',
      assets: [
        ['AC 1 PK Panasonic', 'Dicuci', 'AC-103'],
        ['Kasur Single', 'Divakum', 'BD-103'],
        ['Meja Belajar', 'Baik', 'DK-103'],
        ['Kamar Mandi Dalam', 'Sanitasi', 'KM-103']
      ]
    },
    '104': {
      title: 'Kamar 104',
      sub: 'Lantai 1 • Deluxe Queen • Rp 2,45 Jt/bln',
      badge: 'Dipesan DP',
      badgeClass: 'badge badge-neutral badge-sm',
      key: 'Siap Serah Terima',
      tenant: 'Hold: Nadia Putri (#BK-041)',
      lease: 'Check-in Rencana 02 Des 2026',
      meter: '2.100 kWh (Nol Pemakaian)',
      clean: 'Lulus 10/10 (28 Nov 2026)',
      history: 'Hold DP Aktif — Nadia Putri',
      status: 'booked',
      assets: [
        ['AC 1 PK Daikin', 'Prima', 'AC-104'],
        ['Kasur Queen', 'Prima', 'BD-104'],
        ['Smart TV 32"', 'Prima', 'TV-104'],
        ['Water Heater', 'Prima', 'WH-104']
      ]
    },
    '105': {
      title: 'Kamar 105',
      sub: 'Lantai 1 • Deluxe Queen • Rp 2,45 Jt/bln',
      badge: 'Siap Huni',
      badgeClass: 'badge badge-brand badge-sm',
      key: '2 Kunci + Kartu #RFID-884105',
      tenant: 'Unit Tersedia (Siap Onboarding)',
      lease: 'Belum ada kontrak aktif',
      meter: '1.620 kWh (Siap Pakai)',
      clean: 'Lulus 10/10 Checklist',
      history: 'Siap disewa calon penghuni baru',
      status: 'available',
      assets: [
        ['AC 1 PK Daikin', 'Prima', 'AC-105'],
        ['Kasur Queen', 'Prima', 'BD-105'],
        ['Meja Kerja', 'Prima', 'DK-105'],
        ['Kamar Mandi Dalam', 'Prima', 'KM-105']
      ]
    },
    '201': {
      title: 'Kamar 201',
      sub: 'Lantai 2 • Deluxe Balkon • Rp 2,60 Jt/bln',
      badge: 'Maintenance',
      badgeClass: 'badge badge-error badge-sm',
      key: 'Diakses Pak Joko (#TK-201)',
      tenant: 'Perbaikan Pipa Wastafel (#TK-201)',
      lease: 'Unit diblokir sementara',
      meter: '1.780 kWh',
      clean: 'Menunggu Penutupan #TK-201',
      history: 'Rendi Putra (Keluar Nov 2026)',
      status: 'maintenance',
      assets: [
        ['Pipa Wastafel PVC', 'Dalam Servis', 'PP-201'],
        ['AC 1 PK Daikin', 'Baik', 'AC-201'],
        ['Kasur Queen', 'Baik', 'BD-201'],
        ['Balkon Pribadi', 'Baik', 'BL-201']
      ]
    },
    '202': {
      title: 'Kamar 202',
      sub: 'Lantai 2 • Deluxe Balkon • Rp 2,60 Jt/bln',
      badge: 'Terisi',
      badgeClass: 'badge badge-dark badge-sm',
      key: '2 Kunci + Kartu #RFID-884202',
      tenant: 'Dewi Kartika',
      lease: '01 Jun 2026 – 31 Mei 2027',
      meter: 'Token PLN #4412098812 (118 kWh)',
      clean: 'Check-In Terkunci',
      history: 'Dewi Kartika (Aktif • Jun 2026)',
      status: 'occupied',
      assets: [
        ['AC 1 PK LG', 'Baik', 'AC-202'],
        ['Kasur Queen', 'Baik', 'BD-202'],
        ['Token Meter Prabayar', 'Aktif', 'PL-202'],
        ['Meja Rias', 'Baik', 'DK-202']
      ]
    },
    '301': {
      title: 'Suite 301',
      sub: 'Lantai 3 • Executive Balcony • Rp 3,50 Jt/bln',
      badge: 'Terisi',
      badgeClass: 'badge badge-dark badge-sm',
      key: '2 Kunci + Kartu #RFID-884301',
      tenant: 'Raka Mahendra',
      lease: '15 Mar 2026 – 14 Mar 2027',
      meter: '2.595 kWh (Terkunci)',
      clean: 'Check-In Terkunci',
      history: 'Raka Mahendra (Aktif • Mar 2026)',
      status: 'occupied',
      assets: [
        ['AC 1.5 PK Daikin', 'Baik', 'AC-301'],
        ['Kulkas Mini 90L', 'Baik', 'RF-301'],
        ['Kasur King', 'Baik', 'BD-301'],
        ['Meja Kerja Eksekutif', 'Baik', 'DK-301']
      ]
    }
  };

  const TENANTS = {
    't-102': {
      initials: 'RN',
      avatarClass: 'avatar avatar-md',
      avatarSrc: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop',
      ktpSrc: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=160&h=200&fit=crop',
      name: 'Rina Novita',
      room: 'Kamar 102 • Lantai 1 • Standard Single',
      statusText: 'Aktif',
      statusClass: 'badge badge-brand badge-sm',
      riskText: 'Lancar',
      riskClass: 'badge badge-neutral badge-sm',
      phone: '+62 812-8840-2190',
      emergency: 'Ibu Sri Wahyuni (+62 813-1120-4450)',
      vehicle: 'Honda Vario (B 4821 SYZ) • Slot #M-04',
      lease: '01 Feb 2026 – 31 Jan 2027 (Deposit Rp 1,85 Jt)',
      rtrw: 'Lengkap • Dilaporkan 03 Feb 2026',
      nikFull: '3273014408980004',
      internalNote: 'Pembayaran tepat waktu selama 10 bulan berturut-turut; seluruh berita acara dan laporan domisili RT/RW lengkap.'
    },
    't-101': {
      initials: 'SR',
      avatarClass: 'avatar avatar-md',
      avatarSrc: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop',
      ktpSrc: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=160&h=200&fit=crop',
      name: 'Siti Rahma (+ Maya Lestari)',
      room: 'Kamar 101 • Lantai 1 • Sekamar Berdua',
      statusText: 'Telat 3 Hr',
      statusClass: 'badge badge-error badge-sm',
      riskText: 'Tunggakan Rp 1,92 Jt',
      riskClass: 'badge badge-error badge-sm',
      phone: '+62 815-4021-8890',
      emergency: 'Bpk. Ridwan (+62 812-2209-1180)',
      vehicle: 'Toyota Avanza (B 1842 KZM) • Slot #C-02',
      lease: '05 Agu 2026 – 04 Agu 2027 (Deposit Rp 1,85 Jt)',
      rtrw: 'Lengkap • Dilaporkan 08 Agu 2026',
      nikFull: '3273025501950012',
      internalNote: 'Pengingat tagihan H+1 dan H+3 sudah dikirim via WhatsApp; pantau konfirmasi transfer sebelum eskalasi Skip-Out.'
    },
    't-202': {
      initials: 'DK',
      avatarClass: 'avatar avatar-md',
      avatarSrc: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=80&h=80&fit=crop',
      ktpSrc: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=160&h=200&fit=crop',
      name: 'Dewi Kartika',
      room: 'Kamar 202 • Lantai 2 • Deluxe Balkon',
      statusText: 'Aktif',
      statusClass: 'badge badge-brand badge-sm',
      riskText: 'Tamu >3 Malam',
      riskClass: 'badge badge-neutral badge-sm',
      phone: '+62 877-5520-1940',
      emergency: 'Ibu Kartini (+62 813-3390-7741)',
      vehicle: 'Tanpa Kendaraan',
      lease: '01 Jun 2026 – 31 Mei 2027 (Deposit Rp 2,60 Jt)',
      rtrw: 'Menunggu Lapor Bulan Ini',
      nikFull: '3578046104990008',
      internalNote: 'Sedang mengajukan izin tamu menginap 4 malam (Hendra Kusuma) & belum masuk rekap lapor RT/RW Desember.'
    },
    't-301': {
      initials: 'RM',
      avatarClass: 'avatar avatar-md',
      avatarSrc: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop',
      ktpSrc: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=160&h=200&fit=crop',
      name: 'Raka Mahendra',
      room: 'Suite 301 • Lantai 3 • Executive Balcony',
      statusText: 'Aktif',
      statusClass: 'badge badge-dark badge-sm',
      riskText: 'Lancar',
      riskClass: 'badge badge-neutral badge-sm',
      phone: '+62 811-7740-9090',
      emergency: 'Reno Mahendra (+62 812-8080-5541)',
      vehicle: 'Honda Brio (B 1920 RKA) • Slot #C-01',
      lease: '15 Mar 2026 – 14 Mar 2027 (Deposit Rp 3,50 Jt)',
      rtrw: 'Lengkap • Dilaporkan 17 Mar 2026',
      nikFull: '3404071209940002',
      internalNote: 'Penghuni korporat jangka panjang; pembukuan parkir mobil #C-01 berjalan lancar.'
    },
    't-106': {
      initials: 'AW',
      avatarClass: 'avatar avatar-md',
      avatarSrc: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop',
      ktpSrc: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=160&h=200&fit=crop',
      name: 'Andi Wijaya',
      room: 'Eks Kamar 106 • Nonaktif',
      statusText: 'Blacklist',
      statusClass: 'badge badge-error is-solid badge-sm',
      riskText: 'Skip-Out 14 Okt',
      riskClass: 'badge badge-error badge-sm',
      phone: '+62 819-3301-4420 (Tidak Merespons)',
      emergency: 'Sdr. Bagas (+62 813-9022-4411)',
      vehicle: 'Tanpa Kendaraan',
      lease: 'Diputus Sepihak (Skip-Out 14 Okt 2026)',
      rtrw: 'Sudah Keluar',
      nikFull: '3273051911920009',
      internalNote: 'NIK masuk daftar hitam seluruh cabang Rumakost karena skip-out tanpa pemberitahuan; deposit hangus menutup tunggakan.'
    }
  };

  const TICKETS = {
    'TK-201': {
      cat: 'air',
      roomLabel: 'Kamar 201',
      assignee: 'Pak Joko (Penjaga Kos)',
      waPhone: '6281288402190',
      title: '#TK-201 • Kebocoran Pipa Kamar 201',
      sub: 'Dilaporkan Kamar 201 • Penanggung Jawab: Pak Joko',
      complaint: 'Air merembes dari sambungan pipa bawah wastafel saat keran dibuka.',
      beforeImg: '../../../assets/images/ticket-faucet-before.jpg',
      afterImg: '../../../assets/images/ticket-faucet-after.jpg',
      slaText: 'Lewat SLA +45 mnt',
      slaClass: 'badge badge-error badge-sm tabular',
      chatName: 'Koordinasi #TK-201',
      chatMeta: 'Kamar 201 & Pak Joko (Penjaga Kos)',
      defaultCost: '65.000',
      resolved: false,
      messages: [
        { who: 'Kamar 201 • 09:00 WIB', out: false, text: 'Permisi Pak, pipa bawah wastafel Kamar 201 menetes terus saat kran dibuka. Mohon bantuannya ya.' },
        { who: 'Pak Joko (Penjaga Kos) • 09:18 WIB', out: true, text: 'Siap, saya sudah matikan katup bawah dan sedang beli seal karet ukuran 1/2 inci di toko material.' }
      ]
    },
    'TK-204': {
      cat: 'ac',
      roomLabel: 'Kamar 102',
      assignee: 'Teknisi AC (CV Sejuk)',
      waPhone: '6281288402190',
      title: '#TK-204 • AC Kamar Kurang Dingin',
      sub: 'Dilaporkan Rina Novita (Kamar 102) • Teknisi AC (CV Sejuk)',
      complaint: 'AC unit kamar sudah dinyalakan 30 menit tetapi suhu tetap terasa gerah.',
      beforeImg: '../../../assets/images/ticket-ac-before.jpg',
      afterImg: '../../../assets/images/ticket-faucet-after.jpg',
      slaText: 'Sisa SLA 2j 15m',
      slaClass: 'badge badge-brand badge-sm tabular',
      chatName: 'Koordinasi #TK-204',
      chatMeta: 'Rina Novita (Kamar 102) & Teknisi AC',
      defaultCost: '100.000',
      resolved: false,
      messages: [
        { who: 'Rina Novita • 09:45 WIB', out: false, text: 'Pagi Pak Joko, AC di Kamar 102 sejak semalam anginnya terasa kurang dingin.' },
        { who: 'Pak Joko (Penjaga Kos) • 10:02 WIB', out: true, text: 'Baik Mbak Rina, sudah saya cek filternya agak tebal. Teknisi AC cabang terjadwal masuk pukul 14:00 WIB hari ini ya.' }
      ]
    },
    'TK-301': {
      cat: 'perabot',
      roomLabel: 'Suite 301',
      assignee: 'Pak Joko (Penjaga Kos)',
      waPhone: '6281177409090',
      title: '#TK-301 • Engsel Lemari Suite 301',
      sub: 'Dilaporkan Raka Mahendra • Ditutup 27 Nov 2026',
      complaint: 'Engsel pintu kanan lemari longgar dan pintu sulit menutup rapat.',
      beforeImg: '../../../assets/images/ticket-faucet-before.jpg',
      afterImg: '../../../assets/images/ticket-faucet-after.jpg',
      slaText: 'Selesai & Terverifikasi',
      slaClass: 'badge badge-dark badge-sm tabular',
      chatName: 'Koordinasi #TK-301',
      chatMeta: 'Raka Mahendra (Suite 301) • Arsip Selesai',
      defaultCost: '45.000',
      resolved: true,
      messages: [
        { who: 'Raka Mahendra • 27 Nov 08:40 WIB', out: false, text: 'Engsel pintu kanan lemari agak longgar.' },
        { who: 'Pak Joko (Penjaga Kos) • 27 Nov 11:05 WIB', out: true, text: 'Sudah diganti engsel baru (nota Rp 45.000 terlampir) dan pintu sudah rata kembali.' }
      ]
    }
  };

  function toast(msg, tone = 'brand', persistent = false) {
    if (window.showToast) window.showToast(msg, tone, persistent);
  }

  function formatIdr(amount) {
    return 'Rp ' + Number(amount || 0).toLocaleString('id-ID');
  }

  function parseCurrencyDigits(raw) {
    const digits = String(raw == null ? '' : raw).replace(/\D/g, '');
    return digits ? Number(digits) : 0;
  }

  function escapeCsvCell(raw) {
    const str = String(raw == null ? '' : raw).replace(/\r?\n/g, ' ');
    // Prefix leading spreadsheet formula characters so RT/RW CSV exports stay safe as plain text.
    const safe = /^[=+\-@\t\r]/.test(str) ? "'" + str : str;
    return '"' + safe.replace(/"/g, '""') + '"';
  }

  function clearStaffFormErrors(form) {
    if (!form) return;
    form.querySelectorAll('.input-wrapper').forEach(wrap => {
      const target = wrap.querySelector('.pill-input-box, .compact-file-upload, .input-pill, .textarea-rounded');
      clearFieldError(wrap, target);
      if (target) target.classList.remove('has-error');
    });
  }

  function validateFormControls(form) {
    let firstInvalid = null;
    form.querySelectorAll('input, textarea, select').forEach(control => {
      if (control.disabled || control.classList.contains('select-display') || control.classList.contains('datepicker-display')) return;
      if (control.type === 'hidden') {
        if (!control.hasAttribute('required')) return;
        const wrap = control.closest('.input-wrapper');
        const target = getFormFieldTarget(control);
        clearFieldError(wrap, target);
        if (!String(control.value || '').trim()) {
          const msg = control.getAttribute('data-error-msg') || 'Bagian ini wajib dipilih.';
          renderFieldError(wrap, target, msg);
          if (!firstInvalid) firstInvalid = target || control;
        }
        return;
      }
      if (control.type === 'file') return;
      const wrapper = control.closest('.input-wrapper');
      const target = getFormFieldTarget(control);
      clearFieldError(wrapper, target);
      if (control.hasAttribute('required')) {
        const res = validateRequiredField(control);
        if (res) {
          renderFieldError(wrapper, target, res);
          if (!firstInvalid) firstInvalid = control;
        }
      }
    });
    if (firstInvalid && typeof firstInvalid.focus === 'function') firstInvalid.focus();
    return !firstInvalid;
  }

  function resetCustomSelect(wrapperId, targetValue) {
    const wrapper = document.getElementById(wrapperId);
    if (!wrapper) return;
    const hidden = wrapper.querySelector('.select-value');
    const display = wrapper.querySelector('.select-display');
    const labelText = wrapper.querySelector('.select-label-text');
    const opts = Array.from(wrapper.querySelectorAll('.select-option'));
    const chosen = opts.find(o => o.getAttribute('data-value') === targetValue) || opts[0];
    if (!chosen) return;
    opts.forEach(o => {
      const match = o === chosen;
      o.classList.toggle('is-selected', match);
      o.setAttribute('aria-selected', match ? 'true' : 'false');
    });
    const titleEl = chosen.querySelector('.option-title');
    const text = titleEl ? titleEl.textContent : '';
    if (hidden) hidden.value = chosen.getAttribute('data-value') || '';
    if (display) display.value = text;
    if (labelText) labelText.textContent = text;
    wrapper.classList.add('has-value');
  }

  function resetStaffDatepicker(containerId, isoDate, formattedText) {
    const cont = document.getElementById(containerId);
    if (!cont) return;
    const valInput = cont.querySelector('.datepicker-value');
    const dispInput = cont.querySelector('.datepicker-display');
    const srEl = cont.querySelector('.datepicker-sr-value');
    if (valInput) valInput.value = isoDate;
    if (dispInput) dispInput.value = formattedText;
    if (srEl) srEl.textContent = formattedText;
  }

  function resetStaffStepper(stepperId, targetVal) {
    const stepper = document.getElementById(stepperId);
    if (!stepper) return;
    const min = Number(stepper.getAttribute('data-min') || 1);
    const max = Number(stepper.getAttribute('data-max') || 14);
    const valEl = stepper.querySelector('[data-stepper-val]');
    const input = stepper.querySelector('[data-stepper-input]');
    const dec = stepper.querySelector('[data-stepper-dec]');
    const inc = stepper.querySelector('[data-stepper-inc]');
    const next = Math.min(max, Math.max(min, Number(targetVal)));
    if (valEl) valEl.textContent = String(next);
    if (input) input.value = String(next);
    if (dec) dec.disabled = next <= min;
    if (inc) inc.disabled = next >= max;
  }

  function withSubmitSpinner(form, onRun) {
    const btn = (form && (form.querySelector('button[type="submit"]') || document.querySelector(`button[form="${form.id}"][type="submit"]`))) || null;
    if (!btn) {
      onRun();
      return;
    }
    if (btn.disabled) return;
    const origNodes = Array.from(btn.childNodes).map(n => n.cloneNode(true));
    const loadingText = btn.getAttribute('data-loading-text') || 'Menyimpan...';
    btn.disabled = true;
    setButtonLoadingContent(btn, 'spinner-white', loadingText);
    window.setTimeout(() => {
      try {
        onRun();
      } finally {
        btn.disabled = false;
        btn.replaceChildren(...origNodes);
      }
    }, 180);
  }

  function createSvgEl(pathMarkup) {
    const div = document.createElement('div');
    div.innerHTML = pathMarkup;
    return div.firstElementChild;
  }

  function createBadge(text, className, withDot = true) {
    const span = document.createElement('span');
    span.className = className;
    if (withDot) {
      const dot = document.createElement('span');
      dot.className = 'badge-dot';
      span.appendChild(dot);
    }
    span.appendChild(document.createTextNode(text));
    return span;
  }

  const headerBar = document.getElementById('staff-header-bar');
  const pageHeading = document.getElementById('staff-page-heading');
  const navViews = Array.from(document.querySelectorAll('[data-staff-view]'));
  const navTriggers = Array.from(document.querySelectorAll('[data-staff-nav]'));
  const mobileDrawer = document.getElementById('staff-mobile-drawer');
  const mobileToggle = document.querySelector('[data-nav-mobile-toggle]');

  function bindSubTabs(tabAttr, panelAttr) {
    const tabs = Array.from(document.querySelectorAll(`[${tabAttr}]`));
    const panels = Array.from(document.querySelectorAll(`[${panelAttr}]`));
    function activate(key) {
      tabs.forEach(t => {
        const isMatch = t.getAttribute(tabAttr) === key;
        t.classList.toggle('active', isMatch);
        t.setAttribute('aria-selected', isMatch ? 'true' : 'false');
      });
      panels.forEach(p => {
        p.hidden = p.getAttribute(panelAttr) !== key;
      });
    }
    tabs.forEach(t => {
      t.addEventListener('click', () => activate(t.getAttribute(tabAttr)));
    });
    return activate;
  }

  const activateRoomTab = bindSubTabs('data-staff-rooms-tab', 'data-staff-rooms-panel');
  const activateTenantTab = bindSubTabs('data-staff-tenants-tab', 'data-staff-tenants-panel');
  const activateTicketTab = bindSubTabs('data-staff-tickets-tab', 'data-staff-tickets-panel');

  function activateSubView(viewKey, subKey) {
    if (!subKey) return;
    if (viewKey === 'rooms') activateRoomTab(subKey);
    if (viewKey === 'tenants') activateTenantTab(subKey);
    if (viewKey === 'tickets') activateTicketTab(subKey);
  }

  function closeMenus() {
    document.querySelectorAll('.popover-menu-wrapper.is-open, .notif-popover-wrap.is-open').forEach(wrap => {
      wrap.classList.remove('is-open');
      const pop = wrap.querySelector('.popover-menu, .notif-popover');
      if (pop) pop.hidden = true;
      const trg = wrap.querySelector('[aria-expanded]');
      if (trg) trg.setAttribute('aria-expanded', 'false');
    });
  }

  function switchStaffView(viewKey, moveFocus = false) {
    if (!VIEW_TITLES[viewKey]) return;
    state.activeView = viewKey;
    navViews.forEach(sec => {
      sec.hidden = sec.getAttribute('data-staff-view') !== viewKey;
    });
    if (headerBar) headerBar.classList.toggle('is-dashboard-clean', viewKey === 'dashboard');
    if (pageHeading) pageHeading.textContent = VIEW_TITLES[viewKey];
    document.title = `${VIEW_TITLES[viewKey]} — Rumakost Cilandak`;

    navTriggers.forEach(btn => {
      if (btn.classList.contains('nav-brand')) return;
      const isMatch = btn.getAttribute('data-staff-nav') === viewKey;
      if (btn.classList.contains('nav-pill') || btn.classList.contains('nav-mobile-drawer-item')) {
        btn.classList.toggle('active', isMatch);
        btn.setAttribute('aria-current', isMatch ? 'page' : 'false');
        if (btn.classList.contains('nav-pill')) btn.setAttribute('tabindex', isMatch ? '0' : '-1');
      }
    });

    if (mobileDrawer && !mobileDrawer.hidden) {
      mobileDrawer.hidden = true;
      if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
    }
    closeMenus();
    if (moveFocus) {
      window.scrollTo(0, 0);
      if (pageHeading && viewKey !== 'dashboard') pageHeading.focus();
    }
  }

  navTriggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      const targetView = trigger.getAttribute('data-staff-nav');
      if (!targetView) return;
      if (trigger.tagName === 'A') e.preventDefault();
      const subJump = trigger.getAttribute('data-staff-sub-jump');
      const ticketPick = trigger.getAttribute('data-staff-ticket-pick');
      const heroBranchName = trigger.getAttribute('data-hero-branch-name');
      switchStaffView(targetView, true);
      if (heroBranchName && targetView === 'rooms') {
        const headingEl = document.getElementById('staff-rooms-branch-heading');
        if (headingEl) headingEl.textContent = `Papan Status Kamar \u2014 ${heroBranchName}`;
        toast(`Menampilkan inventaris kamar ${heroBranchName}.`, 'brand');
      }
      if (subJump) activateSubView(targetView, subJump);
      if (ticketPick) {
        loadTicketDetail(ticketPick);
        activateTicketTab('detail');
      }
    });
  });

  function syncNotifCounters() {
    const list = document.getElementById('staff-notif-list');
    const unread = list ? list.querySelectorAll('.portal-notify-item.is-unread').length : 0;
    const badge = document.getElementById('staff-notif-badge');
    const pill = document.getElementById('staff-notif-unread-pill');
    if (badge) {
      badge.textContent = String(unread);
      badge.hidden = unread === 0;
    }
    if (pill) {
      pill.textContent = '';
      if (unread > 0) {
        const dot = document.createElement('span');
        dot.className = 'badge-dot';
        pill.appendChild(dot);
        pill.appendChild(document.createTextNode(`${unread} Baru`));
      } else {
        pill.textContent = 'Semua Dibaca';
      }
    }
  }

  const notifList = document.getElementById('staff-notif-list');
  if (notifList) {
    notifList.addEventListener('click', (e) => {
      const item = e.target.closest('.portal-notify-item');
      if (!item) return;
      item.classList.remove('is-unread');
      syncNotifCounters();
      const targetView = item.getAttribute('data-staff-notif-nav');
      const targetSub = item.getAttribute('data-staff-notif-sub');
      const targetTicket = item.getAttribute('data-staff-notif-ticket');
      if (targetView) switchStaffView(targetView, true);
      if (targetSub) activateSubView(targetView, targetSub);
      if (targetTicket) {
        loadTicketDetail(targetTicket);
        activateTicketTab('detail');
      }
    });
  }

  const notifMarkAll = document.getElementById('staff-notif-mark-read');
  if (notifMarkAll) {
    notifMarkAll.addEventListener('click', () => {
      document.querySelectorAll('#staff-notif-list .portal-notify-item.is-unread').forEach(el => el.classList.remove('is-unread'));
      syncNotifCounters();
      closeMenus();
      toast('Semua notifikasi operasional ditandai sudah dibaca.', 'success');
    });
  }

  function syncAvatarPhoto(wrapperId, imgId, initials, src, name) {
    const wrap = document.getElementById(wrapperId);
    const img = document.getElementById(imgId);
    if (wrap) wrap.setAttribute('data-avatar-initials', initials);
    if (img) {
      img.src = src;
      img.alt = `Foto ${name}`;
    } else if (wrap) {
      wrap.textContent = initials;
    }
  }

  function applyRole(nextRole) {
    state.role = nextRole === 'caretaker' ? 'caretaker' : 'manager';
    const isManager = state.role === 'manager';

    document.querySelectorAll('[data-staff-manager-only]').forEach(el => {
      el.hidden = !isManager;
    });
    document.querySelectorAll('[data-staff-caretaker-only]').forEach(el => {
      el.hidden = isManager;
    });

    document.querySelectorAll('[data-staff-role-sim]').forEach(btn => {
      const match = btn.getAttribute('data-staff-role-sim') === state.role;
      btn.classList.toggle('active', match);
      btn.setAttribute('aria-pressed', match ? 'true' : 'false');
    });

    const person = isManager
      ? {
          initials: 'BS',
          avatarSrc: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=80&h=80&fit=crop',
          name: 'Budi Santoso',
          topRole: 'Manajer \u2022 3 Cabang',
          drawerRole: 'Manajer Cabang \u2022 3 Kos',
          badgeText: 'Akses Manajer Cabang',
          simBadgeText: 'Manajer Cabang',
          profRole: 'Manajer Cabang • budi.santoso@rumakost.id',
          shift: 'Senin – Sabtu • 08:00 – 17:00 WIB',
          shiftBadge: 'Shift Pagi',
          phone: '812-9040-1122',
          scope: 'Penuh Cabang (Kontrak, e-KTP, RT/RW, Hold DP)'
        }
      : {
          initials: 'PJ',
          avatarSrc: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop',
          name: 'Pak Joko',
          topRole: 'Penjaga Kos • Cilandak',
          drawerRole: 'Penjaga Kos • Cilandak',
          badgeText: 'Mode Penjaga Kos',
          simBadgeText: 'Penjaga Kos',
          profRole: 'Penjaga Kos • joko.penjaga@rumakost.id',
          shift: 'Setiap Hari (Shift Operasional) • 07:00 – 19:00 WIB',
          shiftBadge: 'Shift Jaga',
          phone: '812-3456-7890',
          scope: 'Lapangan (Catat kWh, Housekeeping, Servis Tiket, Tamu Lokal)'
        };

    syncAvatarPhoto('staff-top-avatar', 'staff-top-avatar-img', person.initials, person.avatarSrc, person.name);
    syncAvatarPhoto('staff-drawer-avatar', 'staff-drawer-avatar-img', person.initials, person.avatarSrc, person.name);
    syncAvatarPhoto('staff-prof-avatar', 'staff-prof-avatar-img', person.initials, person.avatarSrc, person.name);

    const setElText = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    setElText('staff-top-name', person.name);
    setElText('staff-top-role', person.topRole);
    setElText('staff-drawer-name', person.name);
    setElText('staff-drawer-role', person.drawerRole);
    setElText('staff-prof-name', person.name);
    setElText('staff-prof-role', person.profRole);
    setElText('staff-prof-shift', person.shift);
    setElText('staff-prof-scope', person.scope);

    const profPhone = document.getElementById('staff-prof-phone');
    if (profPhone) profPhone.value = person.phone;
    const profBadge = document.getElementById('staff-prof-badge');
    if (profBadge) profBadge.replaceChildren(createBadge(person.shiftBadge, 'badge badge-dark badge-sm').firstChild, document.createTextNode(person.shiftBadge));

    const headBadge = document.getElementById('staff-role-header-badge');
    const simBadge = document.getElementById('staff-sim-role-badge');
    if (headBadge) {
      headBadge.replaceChildren(createBadge(person.badgeText, isManager ? 'badge badge-brand badge-sm' : 'badge badge-neutral badge-sm'));
    }
    if (simBadge) {
      simBadge.className = isManager ? 'badge badge-brand badge-sm' : 'badge badge-dark badge-sm';
      const dot = document.createElement('span');
      dot.className = 'badge-dot';
      simBadge.replaceChildren(dot, document.createTextNode(person.simBadgeText));
    }

    renderTenantDetail(state.selectedTenantId);
    loadTicketDetail(state.selectedTicketId);
    const meterGuardBanner = document.getElementById('staff-meter-guard-banner');
    if (meterGuardBanner && !isManager) {
      const replaced = document.getElementById('staff-meter-replaced-check');
      if (replaced) replaced.checked = false;
    }
    if (!isManager) {
      const firstSlideDot = document.querySelector('[data-staff-view="dashboard"] [data-hero-slide="0"]');
      if (firstSlideDot && !firstSlideDot.classList.contains('is-active')) {
        firstSlideDot.click();
      }
    }

    syncDashboardRoleKpis();
    updateMeterPreview();
  }

  function syncDashboardRoleKpis() {
    const isManager = state.role === 'manager';
    const setKpiText = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    const setGauge = (id, pillId, pct, label) => {
      setKpiText(pillId, `${pct}%`);
      const gEl = document.getElementById(id);
      if (gEl) {
        gEl.setAttribute('data-arc-gauge', String(pct));
        gEl.setAttribute('aria-label', label);
        renderSegmentedArcSvg(gEl);
      }
    };

    const occArrow = document.getElementById('staff-kpi-occ-arrow');
    const midArrow = document.getElementById('staff-kpi-mid-arrow');
    const ticketTrend = document.getElementById('staff-kpi-ticket-trend');

    if (isManager) {
      setKpiText('staff-kpi-occ-title', 'Okupansi 3 Cabang');
      setKpiText('staff-kpi-occ-sub', 'Dari 66 Unit Kelolaan');
      setKpiText('staff-kpi-occ-val', '60');
      setKpiText('staff-kpi-occ-foot', '4 Siap Huni \u2022 1 Cleaning \u2022 1 Servis');
      setGauge('staff-kpi-occ-gauge', 'staff-kpi-occ-pill', 91, 'Okupansi 3 cabang 91 persen, 60 dari 66 kamar terisi');
      if (occArrow) occArrow.setAttribute('data-staff-nav', 'rooms');

      setKpiText('staff-kpi-mid-title', 'Booking & Hold DP');
      setKpiText('staff-kpi-mid-sub', 'Dari 6 Unit Kosong');
      setKpiText('staff-kpi-meter-val', '5');
      setKpiText('staff-kpi-mid-unit', 'proses');
      setKpiText('staff-kpi-meter-foot', '3 Lulus Screening \u2022 2 DP < 12 jam');
      setGauge('staff-kpi-meter-gauge', 'staff-kpi-meter-pill', 83, 'Konversi booking 83 persen dari unit kosong');
      if (midArrow) midArrow.setAttribute('data-staff-nav', 'bookings');

      const approvalCount = Math.max(0, state.openTickets + 2);
      const approvalPct = Math.round((approvalCount / 24) * 100);
      setKpiText('staff-kpi-ticket-title', 'Eskalasi & Approval');
      setKpiText('staff-kpi-ticket-sub', 'Lintas 3 Cabang');
      setKpiText('staff-kpi-ticket-val', String(approvalCount));
      setKpiText('staff-kpi-ticket-unit', 'item');
      setGauge('staff-kpi-ticket-gauge', 'staff-kpi-ticket-pill', approvalPct, `${approvalCount} item eskalasi dan persetujuan aktif lintas 3 cabang`);
      if (ticketTrend) ticketTrend.classList.toggle('is-error', state.openTickets > 0);
      setKpiText('staff-kpi-ticket-foot', state.openTickets >= 2
        ? '1 SLA Urgent \u2022 2 Tamu \u2022 1 Struk Biaya'
        : state.openTickets === 1
          ? '1 Tiket Dalam SLA \u2022 2 Approval Tamu'
          : '0 Tiket Aktif \u2022 2 Approval Tamu');
    } else {
      const remaining = Math.max(0, state.metersTarget - state.metersDone);
      const meterPct = Math.min(100, Math.round((state.metersDone / state.metersTarget) * 100));
      const ticketPct = Math.round((state.openTickets / 24) * 100);

      setKpiText('staff-kpi-occ-title', 'Okupansi Cilandak');
      setKpiText('staff-kpi-occ-sub', 'Dari 24 Unit Aktif');
      setKpiText('staff-kpi-occ-val', '20');
      setKpiText('staff-kpi-occ-foot', '1 Siap Huni \u2022 1 Cleaning \u2022 1 Dipesan \u2022 1 Servis');
      setGauge('staff-kpi-occ-gauge', 'staff-kpi-occ-pill', 83, 'Okupansi Cilandak 83 persen, 20 dari 24 kamar terisi');
      if (occArrow) occArrow.setAttribute('data-staff-nav', 'rooms');

      setKpiText('staff-kpi-mid-title', 'Pencatatan Meteran Nov');
      setKpiText('staff-kpi-mid-sub', `Target ${state.metersTarget} Meter Aktif`);
      setKpiText('staff-kpi-meter-val', String(state.metersDone));
      setKpiText('staff-kpi-mid-unit', 'kamar');
      setKpiText('staff-kpi-meter-foot', remaining === 0 ? 'Seluruh unit terisi sudah dicatat' : `${remaining} unit sisa sebelum H-7 terbit`);
      setGauge('staff-kpi-meter-gauge', 'staff-kpi-meter-pill', meterPct, `Progres pencatatan meteran listrik ${meterPct} persen atau ${state.metersDone} dari ${state.metersTarget} kamar`);
      if (midArrow) midArrow.setAttribute('data-staff-nav', 'meters');

      setKpiText('staff-kpi-ticket-title', 'Tiket Servis Cilandak');
      setKpiText('staff-kpi-ticket-sub', 'Dari 24 Unit Cabang');
      setKpiText('staff-kpi-ticket-val', String(state.openTickets));
      setKpiText('staff-kpi-ticket-unit', 'tiket');
      setGauge('staff-kpi-ticket-gauge', 'staff-kpi-ticket-pill', ticketPct, `Rasio komplain terbuka ${ticketPct} persen atau ${state.openTickets} tiket perbaikan aktif`);
      if (ticketTrend) ticketTrend.classList.toggle('is-error', state.openTickets > 0 && state.selectedTicketId === 'TK-201');
      setKpiText('staff-kpi-ticket-foot', state.openTickets === 0
        ? 'Semua tiket selesai \u2022 Sesuai SLA'
        : state.openTickets >= 2
          ? '#TK-201 Kamar 201 \u2022 Lewat SLA +45 mnt'
          : '#TK-204 Kamar 102 \u2022 Dalam batas SLA');
    }
  }

  document.querySelectorAll('[data-staff-role-sim]').forEach(btn => {
    btn.addEventListener('click', () => {
      const next = btn.getAttribute('data-staff-role-sim');
      applyRole(next);
      toast(
        next === 'manager'
          ? 'Simulasi beralih ke Manajer Cabang: akses penuh kontrak, e-KTP, RT/RW, dan otorisasi aktif.'
          : 'Simulasi beralih ke Penjaga Kos: NIK e-KTP tersamar dan aksi manajerial dikunci.',
        'neutral'
      );
    });
  });

  document.querySelectorAll('form[data-staff-validate]').forEach(form => {
    bindLiveFieldValidation(form);
    form.addEventListener('reset', () => {
      window.setTimeout(() => clearStaffFormErrors(form), 0);
    });
  });
  document.addEventListener('modal:opening', (e) => {
    const modal = e.target;
    if (modal) modal.querySelectorAll('form').forEach(clearStaffFormErrors);
  });
  document.addEventListener('modal:closed', (e) => {
    const modal = e.target;
    if (modal) modal.querySelectorAll('form').forEach(clearStaffFormErrors);
  });

  // === MODULE: ROOMS, DETAIL, HANDOVER LOCK, 10-PT TURNOVER & PARKING ===
  const roomSearchInput = document.getElementById('staff-room-search');
  const roomFloorVal = document.getElementById('staff-room-floor-val');
  const roomStatusBtns = Array.from(document.querySelectorAll('[data-staff-room-status]'));
  const roomGrid = document.getElementById('staff-room-grid');
  const roomsCountEl = document.getElementById('staff-rooms-count');
  const roomsEmptyEl = document.getElementById('staff-rooms-empty');
  let activeRoomStatus = 'all';

  function filterRooms() {
    if (!roomGrid) return;
    const q = (roomSearchInput ? roomSearchInput.value : '').trim().toLowerCase();
    const floor = roomFloorVal ? roomFloorVal.value : 'all';
    let visible = 0;

    roomGrid.querySelectorAll('.room-tile').forEach(tile => {
      const tStatus = tile.getAttribute('data-status') || '';
      const tFloor = tile.getAttribute('data-floor') || '';
      const tSearch = (tile.getAttribute('data-search') || tile.textContent || '').toLowerCase();
      const match =
        (activeRoomStatus === 'all' || tStatus === activeRoomStatus) &&
        (floor === 'all' || tFloor === floor) &&
        (!q || tSearch.includes(q));
      tile.hidden = !match;
      if (match) visible += 1;
    });

    if (roomsCountEl) roomsCountEl.textContent = `${visible} unit tampil`;
    if (roomsEmptyEl) roomsEmptyEl.hidden = visible > 0;
  }

  roomStatusBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      activeRoomStatus = btn.getAttribute('data-staff-room-status') || 'all';
      roomStatusBtns.forEach(b => {
        const match = b === btn;
        b.classList.toggle('active', match);
        b.setAttribute('aria-selected', match ? 'true' : 'false');
      });
      filterRooms();
    });
  });

  if (roomSearchInput) roomSearchInput.addEventListener('input', filterRooms);
  if (roomFloorVal) roomFloorVal.addEventListener('change', filterRooms);
  const resetRoomsBtn = document.getElementById('staff-rooms-reset-btn');
  if (resetRoomsBtn) {
    resetRoomsBtn.addEventListener('click', () => {
      if (roomSearchInput) roomSearchInput.value = '';
      if (roomFloorVal) roomFloorVal.value = 'all';
      const triggerTxt = document.querySelector('#staff-room-floor-trigger .select-label-text');
      if (triggerTxt) triggerTxt.textContent = 'Semua Lantai';
      activeRoomStatus = 'all';
      roomStatusBtns.forEach((b, idx) => {
        b.classList.toggle('active', idx === 0);
        b.setAttribute('aria-selected', idx === 0 ? 'true' : 'false');
      });
      filterRooms();
    });
  }

  function syncRoomTileVisual(roomId) {
    const r = ROOMS[roomId];
    const tile = roomGrid && roomGrid.querySelector(`[data-room-id="${roomId}"]`);
    if (!r || !tile) return;
    tile.setAttribute('data-status', r.status);
    tile.classList.toggle('is-available', r.status === 'available');
    tile.classList.toggle('is-maintenance', r.status === 'maintenance');
    const topBadge = tile.querySelector('.room-tile-top .badge');
    if (topBadge) {
      topBadge.className = r.badgeClass;
      topBadge.replaceChildren(createBadge(r.badge, r.badgeClass).firstChild, document.createTextNode(r.badge));
    }
    const mainEl = tile.querySelector('.room-tile-main');
    if (mainEl && r.tenant) mainEl.textContent = r.tenant;
    tile.setAttribute('data-search', `${roomId} ${r.title} ${r.sub} ${r.tenant}`.toLowerCase());
  }

  function renderRoomDetail(roomId) {
    const r = ROOMS[roomId];
    if (!r) return;
    state.selectedRoomId = roomId;
    const setText = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    setText('staff-room-detail-title', r.title);
    setText('staff-room-detail-sub', r.sub);
    setText('staff-room-detail-key', r.key);
    setText('staff-room-detail-tenant', r.tenant);
    setText('staff-room-detail-lease', r.lease);
    setText('staff-room-detail-meter', r.meter);
    setText('staff-room-detail-clean', r.clean);
    setText('staff-room-detail-history', r.history || r.tenant);

    const badgeEl = document.getElementById('staff-room-detail-badge');
    if (badgeEl) {
      badgeEl.className = r.badgeClass;
      const dot = document.createElement('span');
      dot.className = 'badge-dot';
      badgeEl.replaceChildren(dot, document.createTextNode(r.badge));
    }

    const assetsGrid = document.getElementById('staff-room-assets-grid');
    if (assetsGrid && Array.isArray(r.assets)) {
      assetsGrid.textContent = '';
      r.assets.forEach(([label, cond, serial], idx) => {
        const item = document.createElement('div');
        item.className = 'portal-asset-item';
        const icon = createSvgEl('<div class="icon-box icon-box-sm icon-box-brand is-circle" aria-hidden="true"><svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg></div>');
        const box = document.createElement('div');
        const title = document.createElement('div');
        title.className = 'portal-asset-title';
        title.textContent = label;
        const sub = document.createElement('div');
        sub.className = 'text-caption text-muted';
        const serialCode = serial || `AST-${roomId}-${idx + 1}`;
        sub.textContent = `Serial #${serialCode} • ${cond}`;
        box.append(title, sub);
        item.append(icon, box);
        assetsGrid.appendChild(item);
      });
    }
  }

  if (roomGrid) {
    roomGrid.addEventListener('click', (e) => {
      const tile = e.target.closest('.room-tile');
      if (!tile) return;
      const roomId = tile.getAttribute('data-room-id');
      if (roomId && ROOMS[roomId]) {
        renderRoomDetail(roomId);
        activateRoomTab('detail');
      }
    });
  }

  const roomToHandoverBtn = document.getElementById('staff-room-to-handover');
  if (roomToHandoverBtn) roomToHandoverBtn.addEventListener('click', () => activateRoomTab('handover'));

  const markMaintBtn = document.getElementById('staff-room-mark-maint');
  if (markMaintBtn) {
    markMaintBtn.addEventListener('click', () => {
      const r = ROOMS[state.selectedRoomId];
      if (!r) return;
      if (r.status === 'occupied') {
        toast('Kamar sedang ditempati penghuni aktif; buat tiket perbaikan tanpa memutus status Terisi.', 'error', true);
        return;
      }
      r.status = 'maintenance';
      r.badge = 'Maintenance';
      r.badgeClass = 'badge badge-error badge-sm';
      syncRoomTileVisual(state.selectedRoomId);
      renderRoomDetail(state.selectedRoomId);
      filterRooms();
      toast(`${r.title} dialihkan ke status Maintenance.`, 'brand');
    });
  }

  const markAvailBtn = document.getElementById('staff-room-mark-avail');
  if (markAvailBtn) {
    markAvailBtn.addEventListener('click', () => {
      const r = ROOMS[state.selectedRoomId];
      if (!r) return;
      if (r.status === 'occupied') {
        toast('Aturan proteksi aktif: Kamar Terisi tidak dapat diubah ke Siap Huni sebelum check-out & handover.', 'error', true);
        return;
      }
      if (state.selectedRoomId === '103' && !state.room103Ready) {
        toast('Selesaikan seluruh 10/10 poin checklist kebersihan Kamar 103 di tab Housekeeping 10-Poin.', 'error', true);
        activateRoomTab('turnover');
        return;
      }
      if (r.status === 'maintenance') {
        toast('Selesaikan tiket perbaikan dan unggah dokumentasi terlebih dahulu sebelum menandai Siap Huni.', 'error', true);
        return;
      }
      r.status = 'available';
      r.badge = 'Siap Huni';
      r.badgeClass = 'badge badge-brand badge-sm';
      syncRoomTileVisual(state.selectedRoomId);
      renderRoomDetail(state.selectedRoomId);
      filterRooms();
      toast(`${r.title} ditandai Siap Huni.`, 'success');
    });
  }

  // SCR-021 Handover Lock
  const handoverLockBtn = document.getElementById('staff-handover-lock-btn');
  if (handoverLockBtn) {
    handoverLockBtn.addEventListener('click', () => {
      if (state.handoverLocked) return;
      const items = Array.from(document.querySelectorAll('[data-staff-handover-item]'));
      if (items.some(cb => !cb.checked)) {
        toast('Pastikan seluruh item serah terima check-out sudah diperiksa sebelum mengunci berita acara.', 'error', true);
        return;
      }
      state.handoverLocked = true;
      items.forEach(cb => {
        cb.disabled = true;
        const row = cb.closest('.checklist-row');
        if (row) row.classList.add('is-locked');
      });
      const banner = document.getElementById('staff-handover-locked-banner');
      if (banner) banner.hidden = false;
      const statusBadge = document.getElementById('staff-handover-status-badge');
      if (statusBadge) {
        statusBadge.className = 'badge badge-dark badge-sm';
        const dot = document.createElement('span');
        dot.className = 'badge-dot';
        statusBadge.replaceChildren(dot, document.createTextNode('Terkunci Permanen'));
      }
      handoverLockBtn.disabled = true;
      handoverLockBtn.textContent = 'Handover Terkunci';
      toast('Berita acara handover Kamar 103 terkunci permanen (Refund Rp 1.778.600).', 'success');
    });
  }

  // SCR-027 10-Point Housekeeping Turnover Gate
  const turnoverItems = Array.from(document.querySelectorAll('[data-staff-turnover-item]'));
  const turnoverPctEl = document.getElementById('staff-turnover-pct');
  const turnoverCountEl = document.getElementById('staff-turnover-count');
  const turnoverBadgeEl = document.getElementById('staff-turnover-badge');
  const turnoverBarEl = document.getElementById('staff-turnover-bar');
  const turnoverFillEl = document.getElementById('staff-turnover-fill');
  const turnoverCompleteBtn = document.getElementById('staff-turnover-complete-btn');

  function syncTurnoverProgress() {
    const checked = turnoverItems.filter(i => i.checked).length;
    const total = turnoverItems.length || 10;
    const pct = Math.round((checked / total) * 100);
    if (turnoverPctEl) turnoverPctEl.textContent = `${pct}%`;
    if (turnoverCountEl) turnoverCountEl.textContent = `${checked} dari ${total} selesai`;
    if (turnoverBadgeEl) {
      const dot = document.createElement('span');
      dot.className = 'badge-dot';
      turnoverBadgeEl.replaceChildren(dot, document.createTextNode(`Proses ${checked} / ${total}`));
    }
    if (turnoverBarEl) turnoverBarEl.setAttribute('aria-valuenow', String(pct));
    if (turnoverFillEl) {
      turnoverFillEl.className = checked === total ? 'condition-fill is-dark is-w-100' : 'condition-fill is-brand';
      if (checked < total) turnoverFillEl.style.width = `${pct}%`;
      else turnoverFillEl.style.width = '';
    }
    turnoverItems.forEach(cb => {
      const row = cb.closest('.checklist-row');
      if (row) row.classList.toggle('is-checked', cb.checked);
    });
  }

  turnoverItems.forEach(cb => cb.addEventListener('change', syncTurnoverProgress));

  if (turnoverCompleteBtn) {
    turnoverCompleteBtn.addEventListener('click', () => {
      const checked = turnoverItems.filter(i => i.checked).length;
      const total = turnoverItems.length || 10;
      if (checked < total) {
        toast(`Masih ${checked}/${total} poin selesai. Wajib 10/10 tercentang agar Kamar 103 dapat dibuka Siap Huni.`, 'error', true);
        return;
      }
      state.room103Ready = true;
      ROOMS['103'].status = 'available';
      ROOMS['103'].badge = 'Siap Huni';
      ROOMS['103'].badgeClass = 'badge badge-brand badge-sm';
      ROOMS['103'].clean = 'Lulus 10/10 Checklist';

      const statusLabel = document.getElementById('staff-turnover-room-status');
      if (statusLabel) statusLabel.textContent = 'Siap Huni (Terbuka di Onboarding & Booking)';
      const hero = document.getElementById('staff-turnover-hero');
      if (hero) hero.classList.add('is-complete');

      const t103 = document.getElementById('staff-tile-103');
      if (t103) {
        t103.setAttribute('data-status', 'available');
        t103.classList.add('is-available');
        const b = document.getElementById('staff-tile-103-badge');
        if (b) {
          b.className = 'badge badge-brand badge-sm';
          b.replaceChildren(createBadge('Siap Huni', 'badge badge-brand badge-sm').firstChild, document.createTextNode('Siap Huni'));
        }
        const m = document.getElementById('staff-tile-103-main');
        const sp = document.getElementById('staff-tile-103-spec');
        const su = document.getElementById('staff-tile-103-sub');
        const bar = document.getElementById('staff-tile-103-bar');
        if (m) m.textContent = 'Unit Siap Disewakan';
        if (sp) sp.textContent = '12 m² • KM Dalam + AC • Turnover lulus 10/10';
        if (su) su.textContent = 'Terbuka untuk Onboarding';
        if (bar) bar.className = 'room-tile-progress-fill is-w-100';
      }

      const opt103 = document.querySelector('#staff-onb-room-listbox .select-option[data-value="103"]');
      if (opt103) {
        opt103.hidden = false;
        opt103.removeAttribute('data-locked');
        opt103.classList.remove('is-disabled');
        opt103.removeAttribute('aria-disabled');
      }

      turnoverCompleteBtn.disabled = true;
      turnoverCompleteBtn.textContent = 'Kamar 103 Sudah Siap Huni';
      filterRooms();
      toast('Kamar 103 lulus 10/10 poin kebersihan dan resmi terbuka sebagai Siap Huni.', 'success');
    });
  }

  // SCR-028 Parking Quota Block
  const parkingForm = document.getElementById('staff-parking-form');
  if (parkingForm) {
    parkingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validateFormControls(parkingForm)) return;
      const typeVal = (document.getElementById('staff-park-type-val') || {}).value || 'motor';
      const tenantStr = (document.getElementById('staff-park-tenant') || {}).value.trim();
      const plateStr = (document.getElementById('staff-park-plate') || {}).value.trim().toUpperCase();

      if (typeVal === 'mobil' && state.parkingCarUsed >= state.parkingCarCap) {
        const wrap = document.getElementById('staff-park-type-wrap') && document.getElementById('staff-park-type-wrap').closest('.input-wrapper');
        renderFieldError(wrap, document.getElementById('staff-park-type-trigger'), 'Kuota parkir Mobil cabang sudah penuh (5/5 slot).');
        toast('Alokasi Mobil ditolak: seluruh 5 slot parkir mobil Cabang Cilandak sudah terpakai.', 'error', true);
        return;
      }

      const parkTypeWrap = document.getElementById('staff-park-type-wrap') && document.getElementById('staff-park-type-wrap').closest('.input-wrapper');
      clearFieldError(parkTypeWrap, document.getElementById('staff-park-type-trigger'));

      if (typeVal === 'motor' && state.parkingMotorUsed >= state.parkingMotorCap) {
        toast('Kuota parkir Motor penuh.', 'error', true);
        return;
      }

      withSubmitSpinner(parkingForm, () => {
        if (typeVal === 'motor') {
          state.parkingMotorUsed += 1;
          const remainingMotor = Math.max(0, state.parkingMotorCap - state.parkingMotorUsed);
          const motorPill = document.getElementById('staff-parking-motor-pill');
          if (motorPill) motorPill.textContent = `Motor ${state.parkingMotorUsed}/${state.parkingMotorCap}`;
          const motorOptTitle = document.querySelector('#staff-park-type-listbox .select-option[data-value="motor"] .option-title');
          if (motorOptTitle) motorOptTitle.textContent = `Motor (Rp 50.000/bln • Sisa ${remainingMotor} Slot)`;
        }

        const list = document.getElementById('staff-parking-list');
        if (list) {
          const card = document.createElement('div');
          card.className = 'resource-card';
          const main = document.createElement('div');
          main.className = 'resource-card-main';
          const icon = createSvgEl('<div class="icon-box icon-box-md icon-box-brand" aria-hidden="true"><svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path d="M15 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm-3 11.5V14l-3-3 4-3 2 3h2"/></svg></div>');
          const body = document.createElement('div');
          body.className = 'min-w-0';
          const t = document.createElement('div');
          t.className = 'resource-card-title';
          t.textContent = `Slot Motor #M-${String(state.parkingMotorUsed).padStart(2, '0')} • ${plateStr}`;
          const meta = document.createElement('div');
          meta.className = 'resource-card-meta';
          const price = document.createElement('span');
          price.className = 'resource-price tabular';
          price.textContent = 'Rp 50.000/bln';
          const who = document.createElement('span');
          who.className = 'badge badge-neutral badge-sm';
          who.textContent = tenantStr;
          meta.append(price, who);
          body.append(t, meta);
          main.append(icon, body);
          card.append(main, createBadge('Aktif', 'badge badge-brand badge-sm', false));
          list.prepend(card);
        }

        parkingForm.reset();
        resetCustomSelect('staff-park-type-wrap', 'motor');
        toast(`Slot parkir Motor untuk ${plateStr} berhasil ditetapkan.`, 'success');
      });
    });
  }

  // Modal 1: Add Room
  const newRoomForm = document.getElementById('staff-new-room-form');
  if (newRoomForm) {
    newRoomForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validateFormControls(newRoomForm)) return;
      const num = document.getElementById('staff-new-room-num').value.trim();
      const priceInput = document.getElementById('staff-new-room-price');
      const price = parseCurrencyDigits(priceInput ? priceInput.value : '') || 0;
      if (price < 500000) {
        renderFieldError(priceInput.closest('.input-wrapper'), getFormFieldTarget(priceInput), 'Tarif sewa minimal Rp 500.000/bulan.');
        if (priceInput) priceInput.focus();
        return;
      }
      const typeLabel = document.getElementById('staff-new-room-type').value.trim();
      if (ROOMS[num]) {
        toast(`Nomor kamar ${num} sudah terdaftar di cabang ini.`, 'error', true);
        return;
      }

      withSubmitSpinner(newRoomForm, () => {
        const floorNum = /^[123]/.test(num) ? num.charAt(0) : '2';
        ROOMS[num] = {
          title: `Kamar ${num}`,
          sub: `${typeLabel} • ${(price / 1000000).toFixed(2).replace('.', ',')} Jt/bln`,
          badge: 'Siap Huni',
          badgeClass: 'badge badge-brand badge-sm',
          key: `2 Kunci + Kartu #RFID-884${num}`,
          tenant: 'Unit Baru (Siap Huni)',
          lease: 'Belum ada kontrak aktif',
          meter: '0 kWh (Unit Baru)',
          clean: 'Siap Huni Baru',
          history: 'Unit baru didaftarkan cabang',
          status: 'available',
          assets: [
            ['AC 1 PK', 'Baru', `AC-${num}`],
            ['Kasur & Lemari', 'Baru', `BD-${num}`]
          ]
        };
        if (roomGrid) {
          const tileBtn = document.createElement('button');
          tileBtn.type = 'button';
          tileBtn.className = 'card-base is-interactive room-tile is-available';
          tileBtn.setAttribute('data-room-id', num);
          tileBtn.setAttribute('data-floor', floorNum);
          tileBtn.setAttribute('data-status', 'available');
          tileBtn.setAttribute('data-search', `${num} ${typeLabel}`.toLowerCase());
          tileBtn.innerHTML = '<div class="room-tile-top"><div class="room-tile-lead"><div class="room-tile-thumb is-neutral"><svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21h18M3 7v14M21 7v14M9 21V3h6v18"/></svg></div><div class="room-tile-id"><span class="room-tile-num tabular"></span><span class="room-tile-floor"></span></div></div><span class="badge badge-brand badge-sm"><span class="badge-dot"></span>Siap Huni</span></div><div class="room-tile-body"><div class="room-tile-main">Unit Baru Siap Disewakan</div><div class="room-tile-specs tabular">Siap onboarding &amp; pemetaan sub-meter</div></div><div class="room-tile-foot"><div class="room-tile-val-wrap"><div class="room-tile-val-row"><span class="room-tile-val tabular"></span><span class="room-tile-unit">/bln</span></div><span class="room-tile-sub is-brand">Baru Ditambahkan</span></div></div>';
          tileBtn.querySelector('.room-tile-num').textContent = `Kamar ${num}`;
          tileBtn.querySelector('.room-tile-floor').textContent = typeLabel;
          tileBtn.querySelector('.room-tile-val').textContent = `Rp ${(price / 1000000).toFixed(2).replace('.', ',')} Jt`;
          roomGrid.prepend(tileBtn);
        }
        filterRooms();
        if (window.closeActiveModal) window.closeActiveModal();
        newRoomForm.reset();
        toast(`Kamar ${num} ditambahkan ke papan inventaris cabang.`, 'success');
      });
    });
  }

  // === MODULE: TENANTS, KYC MASKING, ONBOARDING PRO-RATA, CONTRACTS, GUESTS, RT/RW ===
  const tenantSearchInput = document.getElementById('staff-tenant-search');
  const tenantFilterBtns = Array.from(document.querySelectorAll('[data-staff-tenant-filter]'));
  const tenantListEl = document.getElementById('staff-tenant-list');
  const tenantsCountEl = document.getElementById('staff-tenants-count');
  const tenantsEmptyEl = document.getElementById('staff-tenants-empty');
  let activeTenantFilter = 'all';

  function maskNikByRole(fullNik) {
    if (!fullNik) return '';
    return state.role === 'manager' ? fullNik : `${fullNik.slice(0, 4)}********${fullNik.slice(-4)}`;
  }

  function renderTenantDetail(tenantId) {
    const t = TENANTS[tenantId];
    if (!t) return;
    state.selectedTenantId = tenantId;
    const setText = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    syncAvatarPhoto('staff-kyc-avatar', 'staff-kyc-avatar-img', t.initials, t.avatarSrc, t.name);
    setText('staff-kyc-name', t.name);
    setText('staff-kyc-room', t.room);
    setText('staff-kyc-phone', t.phone);
    setText('staff-kyc-emergency', t.emergency);
    setText('staff-kyc-vehicle', t.vehicle);
    setText('staff-kyc-lease', t.lease);
    setText('staff-kyc-rtrw', t.rtrw);
    setText('staff-kyc-internal-note', t.internalNote || 'Tidak ada catatan khusus kepatuhan cabang.');

    const sBadge = document.getElementById('staff-kyc-status-badge');
    if (sBadge) sBadge.replaceChildren(createBadge(t.statusText, t.statusClass).firstChild, document.createTextNode(t.statusText));
    const rBadge = document.getElementById('staff-kyc-risk-badge');
    if (rBadge) {
      rBadge.className = t.riskClass;
      rBadge.textContent = t.riskText;
    }

    const maskedNik = maskNikByRole(t.nikFull);
    setText('staff-kyc-nik', maskedNik);
    const shortRoom = t.room.split('•')[0].trim();
    setText('staff-modal-ktp-name', `${t.name} • ${shortRoom}`);
    setText('staff-modal-ktp-nik', t.nikFull);
    setText('staff-modal-ktp-room', `${shortRoom} • Cabang Cilandak Executive`);
    setText('staff-modal-ktp-watermark', `ARSIP RUMAKOST CILANDAK • DIAKSES ${state.role === 'manager' ? 'BUDI SANTOSO' : 'TERBATAS'} (UU PDP)`);
    const ktpImg = document.getElementById('staff-modal-ktp-img');
    if (ktpImg && t.ktpSrc) {
      ktpImg.src = t.ktpSrc;
      ktpImg.alt = `Pasfoto e-KTP ${t.name}`;
    }

    const pBadge = document.getElementById('staff-kyc-privacy-badge');
    const pNote = document.getElementById('staff-kyc-privacy-note');
    if (pBadge) {
      pBadge.className = state.role === 'manager' ? 'badge badge-brand badge-sm' : 'badge badge-dark badge-sm';
      pBadge.textContent = state.role === 'manager' ? 'Akses Manajer Cabang' : 'Tersamar • Penjaga Kos';
    }
    if (pNote) {
      pNote.textContent = state.role === 'manager'
        ? 'Akses penuh dokumen kependudukan dibuka khusus untuk Manajer Cabang demi verifikasi kontrak.'
        : '8 digit tengah NIK dan berkas foto e-KTP disembunyikan otomatis saat memakai peran Penjaga Kos.';
    }

    if (tenantListEl) {
      tenantListEl.querySelectorAll('[data-tenant-id]').forEach(row => {
        row.classList.toggle('is-brand', row.getAttribute('data-tenant-id') === tenantId);
      });
    }
  }

  function filterTenants() {
    if (!tenantListEl) return;
    const q = (tenantSearchInput ? tenantSearchInput.value : '').trim().toLowerCase();
    let count = 0;
    tenantListEl.querySelectorAll('[data-tenant-id]').forEach(row => {
      const st = row.getAttribute('data-tenant-status') || '';
      const txt = (row.getAttribute('data-tenant-search') || row.textContent || '').toLowerCase();
      const ok = (activeTenantFilter === 'all' || st === activeTenantFilter) && (!q || txt.includes(q));
      row.hidden = !ok;
      if (ok) count += 1;
    });
    if (tenantsCountEl) tenantsCountEl.textContent = `${count} penghuni`;
    if (tenantsEmptyEl) tenantsEmptyEl.hidden = count > 0;
  }

  tenantFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      activeTenantFilter = btn.getAttribute('data-staff-tenant-filter') || 'all';
      tenantFilterBtns.forEach(b => {
        const match = b === btn;
        b.classList.toggle('active', match);
        b.setAttribute('aria-selected', match ? 'true' : 'false');
      });
      filterTenants();
    });
  });

  if (tenantSearchInput) tenantSearchInput.addEventListener('input', filterTenants);
  const resetTenantsBtn = document.getElementById('staff-tenants-reset-btn');
  if (resetTenantsBtn) {
    resetTenantsBtn.addEventListener('click', () => {
      if (tenantSearchInput) tenantSearchInput.value = '';
      activeTenantFilter = 'all';
      tenantFilterBtns.forEach((b, i) => {
        b.classList.toggle('active', i === 0);
        b.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
      });
      filterTenants();
    });
  }

  if (tenantListEl) {
    tenantListEl.addEventListener('click', (e) => {
      const row = e.target.closest('[data-tenant-id]');
      if (!row) return;
      renderTenantDetail(row.getAttribute('data-tenant-id'));
    });
  }

  const jumpOnbBtn = document.getElementById('staff-tenants-new-btn');
  if (jumpOnbBtn) jumpOnbBtn.addEventListener('click', () => activateTenantTab('onboarding'));
  const toContractBtn = document.getElementById('staff-kyc-to-contract-btn');
  if (toContractBtn) toContractBtn.addEventListener('click', () => activateTenantTab('contracts'));
  const toGuestBtn = document.getElementById('staff-kyc-to-guest-btn');
  if (toGuestBtn) toGuestBtn.addEventListener('click', () => activateTenantTab('guests'));

  // SCR-019 Onboarding Pro-Rata Calculator
  const onbRoomVal = document.getElementById('staff-onb-room-val');
  const onbSchemeVal = document.getElementById('staff-onb-scheme-val');
  const onbCheckin = document.getElementById('staff-onb-checkin');
  const onbCotenantToggle = document.getElementById('staff-onb-cotenant-toggle');
  const onbCotenantWrap = document.getElementById('staff-onb-cotenant-wrap');
  const onbDeposit = document.getElementById('staff-onb-deposit');
  const onbKtpInput = document.getElementById('staff-onb-ktp-input');
  const onbKtpUpload = document.getElementById('staff-onb-ktp-upload');

  function updateOnboardingCalc() {
    const selectedOpt = document.querySelector('#staff-onb-room-listbox .select-option.is-selected');
    const basePrice = Number((selectedOpt && selectedOpt.getAttribute('data-price')) || 2450000);
    const roomCode = (onbRoomVal && onbRoomVal.value) || '105';
    const scheme = (onbSchemeVal && onbSchemeVal.value) || 'monthly';
    const rawDate = (onbCheckin && onbCheckin.value) || '2026-12-15';
    const parts = rawDate.split('-').map(Number);
    const year = parts[0] || 2026;
    const month = parts[1] || 12;
    const day = parts[2] || 15;
    const daysInMonth = new Date(year, month, 0).getDate();
    const occupiedDays = Math.max(1, daysInMonth - day + 1);

    let firstCharge = basePrice;
    let durationLabel = `${occupiedDays} dari ${daysInMonth} hari`;
    if (scheme === 'monthly') {
      firstCharge = day === 1 ? basePrice : Math.round((basePrice * (occupiedDays / daysInMonth)) / 1000) * 1000;
    } else if (scheme === 'yearly') {
      firstCharge = basePrice * 11;
      durationLabel = '12 Bulan (Hemat 1 Bln)';
    } else if (scheme === 'weekly') {
      firstCharge = Math.round((basePrice * 0.3) / 1000) * 1000;
      durationLabel = '7 Hari Penuh';
    } else if (scheme === 'daily') {
      firstCharge = Math.round((basePrice * 0.08) / 1000) * 1000;
      durationLabel = '1 Hari (Transient)';
    }

    const cotenantFee = onbCotenantToggle && onbCotenantToggle.checked ? 350000 : 0;
    const parsedDeposit = onbDeposit ? parseCurrencyDigits(onbDeposit.value) : basePrice;
    const depositAmt = scheme === 'daily' || scheme === 'weekly' ? parsedDeposit : (onbDeposit ? parsedDeposit : basePrice);
    const total = firstCharge + cotenantFee + depositAmt;

    const setText = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    setText('staff-onb-sum-room', `Kamar ${roomCode}`);
    setText('staff-onb-sum-base', formatIdr(basePrice));
    setText('staff-onb-sum-days', durationLabel);
    setText('staff-onb-sum-prorata', formatIdr(firstCharge));
    setText('staff-onb-sum-cotenant', formatIdr(cotenantFee));
    setText('staff-onb-sum-deposit', formatIdr(depositAmt));
    setText('staff-onb-sum-total', formatIdr(total));
  }

  if (onbRoomVal) {
    onbRoomVal.addEventListener('change', () => {
      const opt = document.querySelector('#staff-onb-room-listbox .select-option.is-selected');
      if (opt && onbDeposit) {
        const p = Number(opt.getAttribute('data-price') || 2450000);
        onbDeposit.value = p.toLocaleString('id-ID');
        onbDeposit.dataset.rawValue = String(p);
      }
      updateOnboardingCalc();
    });
  }
  if (onbSchemeVal) onbSchemeVal.addEventListener('change', updateOnboardingCalc);
  if (onbCheckin) {
    onbCheckin.addEventListener('change', updateOnboardingCalc);
    onbCheckin.addEventListener('datepicker:change', updateOnboardingCalc);
  }
  if (onbDeposit) onbDeposit.addEventListener('input', updateOnboardingCalc);
  if (onbCotenantToggle) {
    onbCotenantToggle.addEventListener('change', () => {
      const checked = onbCotenantToggle.checked;
      if (onbCotenantWrap) onbCotenantWrap.hidden = !checked;
      const nameInput = document.getElementById('staff-onb-cotenant-name');
      if (nameInput) {
        if (checked) nameInput.setAttribute('required', '');
        else nameInput.removeAttribute('required');
      }
      updateOnboardingCalc();
    });
  }
  if (onbKtpInput) {
    onbKtpInput.addEventListener('change', () => {
      const wrap = onbKtpInput.closest('.input-wrapper');
      const file = onbKtpInput.files && onbKtpInput.files[0];
      const lbl = document.getElementById('staff-onb-ktp-filename');
      if (!file) {
        if (lbl) lbl.textContent = 'Belum ada foto dipilih';
        return;
      }
      const check = validateUploadFile(file, 5);
      if (!check.valid) {
        onbKtpInput.value = '';
        if (onbKtpUpload) onbKtpUpload.classList.add('has-error');
        renderFieldError(wrap, onbKtpUpload || onbKtpInput, check.message);
        toast(check.message, 'error', true);
        return;
      }
      if (onbKtpUpload) onbKtpUpload.classList.remove('has-error');
      clearFieldError(wrap, onbKtpUpload || onbKtpInput);
      if (lbl) lbl.textContent = `${file.name} (${formatUploadSize(file.size)})`;
    });
  }

  const onboardingForm = document.getElementById('staff-onboarding-form');
  if (onboardingForm) {
    onboardingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validateFormControls(onboardingForm)) return;
      const nikInput = document.getElementById('staff-onb-nik');
      const nikDigits = (nikInput ? nikInput.value : '').replace(/\D/g, '');
      if (nikDigits.length !== 16) {
        renderFieldError(nikInput.closest('.input-wrapper'), nikInput, 'NIK e-KTP wajib tepat 16 digit angka.');
        nikInput.focus();
        return;
      }
      const selectedRoomOpt = document.querySelector('#staff-onb-room-listbox .select-option.is-selected');
      if (selectedRoomOpt && (selectedRoomOpt.getAttribute('data-locked') === 'true' || selectedRoomOpt.hidden)) {
        toast('Kamar belum lulus inspeksi kebersihan 10-poin dan masih terkunci.', 'error', true);
        return;
      }
      if (!onbKtpInput || !onbKtpInput.files || !onbKtpInput.files[0]) {
        const ktpWrap = onbKtpInput ? onbKtpInput.closest('.input-wrapper') : null;
        if (onbKtpUpload) onbKtpUpload.classList.add('has-error');
        renderFieldError(ktpWrap, onbKtpUpload || onbKtpInput, 'Foto e-KTP calon penghuni wajib diunggah.');
        toast('Unggah foto e-KTP calon penghuni wajib sebelum menerbitkan kontrak.', 'error', true);
        return;
      }

      withSubmitSpinner(onboardingForm, () => {
        const tenantName = document.getElementById('staff-onb-name').value.trim();
        const cotenantNameInput = document.getElementById('staff-onb-cotenant-name');
        const cotenantName = onbCotenantToggle && onbCotenantToggle.checked && cotenantNameInput ? cotenantNameInput.value.trim() : '';
        const displayName = cotenantName ? `${tenantName} (+ ${cotenantName})` : tenantName;
        const roomCode = onbRoomVal ? onbRoomVal.value : '105';
        const checkinVal = onbCheckin ? onbCheckin.value : '2026-12-15';
        const depositAmt = onbDeposit ? parseCurrencyDigits(onbDeposit.value) : 2450000;
        const schemeVal = (onbSchemeVal && onbSchemeVal.value) || 'monthly';
        const schemeLabelMap = { monthly: 'Bulanan', yearly: 'Tahunan', weekly: 'Mingguan', daily: 'Harian' };
        const newId = `t-${roomCode}`;
        const parts = tenantName.split(/\s+/);
        const initials = ((parts[0] ? parts[0][0] : 'P') + (parts[1] ? parts[1][0] : '')).toUpperCase();

        TENANTS[newId] = {
          initials,
          avatarClass: 'avatar avatar-md avatar-initials-brand',
          avatarSrc: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop',
          ktpSrc: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=160&h=200&fit=crop',
          name: displayName,
          room: `Kamar ${roomCode} • Baru Aktif (${schemeLabelMap[schemeVal] || 'Bulanan'})`,
          statusText: 'Aktif',
          statusClass: 'badge badge-brand badge-sm',
          riskText: 'Lancar',
          riskClass: 'badge badge-neutral badge-sm',
          phone: '+62 ' + document.getElementById('staff-onb-phone').value.trim(),
          emergency: document.getElementById('staff-onb-emergency').value.trim(),
          vehicle: 'Belum mendaftar parkir',
          lease: `Aktif per ${checkinVal} (Deposit ${formatIdr(depositAmt)})`,
          rtrw: 'Menunggu Lapor RT/RW',
          nikFull: nikDigits,
          internalNote: `Onboarding baru skema ${schemeLabelMap[schemeVal] || 'Bulanan'} selesai; menunggu pelaporan RT/RW bulan berjalan.`
        };

        if (tenantListEl) {
          const rowBtn = document.createElement('button');
          rowBtn.type = 'button';
          rowBtn.className = 'card-list-row is-interactive';
          rowBtn.setAttribute('data-tenant-id', newId);
          rowBtn.setAttribute('data-tenant-status', 'active');
          rowBtn.setAttribute('data-tenant-search', `${displayName} ${roomCode} aktif`.toLowerCase());
          const main = document.createElement('div');
          main.className = 'card-list-main';
          const avSpan = document.createElement('span');
          avSpan.className = 'avatar avatar-md avatar-initials-brand';
          avSpan.setAttribute('data-avatar-initials', initials);
          avSpan.textContent = initials;
          const txtBox = document.createElement('div');
          txtBox.className = 'min-w-0';
          const tTitle = document.createElement('div');
          tTitle.className = 'card-list-title';
          tTitle.textContent = displayName;
          const tSub = document.createElement('div');
          tSub.className = 'card-list-sub tabular';
          tSub.textContent = `Kamar ${roomCode} • ${schemeLabelMap[schemeVal] || 'Bulanan'} (${checkinVal})`;
          txtBox.append(tTitle, tSub);
          main.append(avSpan, txtBox);
          const acts = document.createElement('div');
          acts.className = 'card-list-actions';
          acts.appendChild(createBadge('Aktif', 'badge badge-brand badge-sm'));
          rowBtn.append(main, acts);
          tenantListEl.prepend(rowBtn);
        }

        const rtrwTbody = document.getElementById('staff-rtrw-tbody');
        if (rtrwTbody) {
          const tr = document.createElement('tr');
          tr.setAttribute('data-rtrw-pending-row', 'true');
          const cRoom = document.createElement('td');
          cRoom.setAttribute('data-label', 'Kamar');
          cRoom.className = 'tabular';
          cRoom.textContent = roomCode;
          const cName = document.createElement('td');
          cName.setAttribute('data-label', 'Nama Penghuni');
          cName.className = 'table-primary-cell';
          cName.textContent = displayName;
          const cCity = document.createElement('td');
          cCity.setAttribute('data-label', 'Kota Asal e-KTP');
          cCity.textContent = 'Sesuai Arsip e-KTP Baru';
          const cDate = document.createElement('td');
          cDate.setAttribute('data-label', 'Tanggal Masuk');
          cDate.className = 'tabular';
          cDate.textContent = checkinVal;
          const cSt = document.createElement('td');
          cSt.setAttribute('data-label', 'Status Pelaporan');
          const stBadge = createBadge('Menunggu Lapor', 'badge badge-brand badge-sm');
          stBadge.setAttribute('data-rtrw-status-badge', '');
          cSt.appendChild(stBadge);
          tr.append(cRoom, cName, cCity, cDate, cSt);
          rtrwTbody.appendChild(tr);

          const totalRows = rtrwTbody.querySelectorAll('tr').length;
          const pendCount = rtrwTbody.querySelectorAll('[data-rtrw-status-badge], #staff-rtrw-pending-badge').length;
          const setEl = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
          setEl('staff-rtrw-total', `${totalRows} Orang`);
          setEl('staff-rtrw-complete', `${Math.max(0, totalRows - pendCount)} Orang`);
          setEl('staff-rtrw-pending', `${pendCount} Orang`);
        }

        if (ROOMS[roomCode]) {
          ROOMS[roomCode].status = 'occupied';
          ROOMS[roomCode].tenant = displayName;
          ROOMS[roomCode].lease = `Mulai ${checkinVal} • ${schemeLabelMap[schemeVal] || 'Bulanan'}`;
          ROOMS[roomCode].badge = 'Terisi';
          ROOMS[roomCode].badgeClass = 'badge badge-dark badge-sm';
          syncRoomTileVisual(roomCode);
        }

        filterTenants();
        onboardingForm.reset();
        resetCustomSelect('staff-onb-room-wrap', '105');
        resetCustomSelect('staff-onb-scheme-wrap', 'monthly');
        resetStaffDatepicker('staff-onb-checkin-datepicker', '2026-12-15', 'Selasa, 15 Des 2026');
        if (onbDeposit) onbDeposit.value = '2.450.000';
        if (onbCotenantWrap) onbCotenantWrap.hidden = true;
        if (cotenantNameInput) cotenantNameInput.removeAttribute('required');
        const lbl = document.getElementById('staff-onb-ktp-filename');
        if (lbl) lbl.textContent = 'Belum ada foto dipilih';
        updateOnboardingCalc();
        activateTenantTab('directory');
        renderTenantDetail(newId);
        toast(`Kontrak baru ${displayName} (Kamar ${roomCode}) aktif dan masuk daftar Wajib Lapor.`, 'success');
      });
    });
  }

  // SCR-020 Contracts & Skip-Out
  const contractScanMap = {
    'c-101': {
      title: 'Siti Rahma (+ Maya Lestari) • Kamar 101',
      fileName: 'Kontrak-KTR-CIL-2026-101-Signed.pdf',
      status: 'uploaded'
    },
    'c-102': {
      title: 'Rina Novita • Kamar 102',
      fileName: getContractScanRecord().fileName,
      status: getContractScanRecord().status
    },
    'c-202': {
      title: 'Dewi Kartika • Kamar 202',
      fileName: '',
      status: 'pending'
    }
  };
  const contractListEl = document.getElementById('staff-contract-list');
  const scanTargetTitleEl = document.getElementById('staff-scan-target-title');
  const scanCurrentFileEl = document.getElementById('staff-scan-current-file');
  const scanUploadForm = document.getElementById('staff-contract-scan-form');
  const scanPdfInput = document.getElementById('staff-scan-pdf-input');
  const scanUploadBox = document.getElementById('staff-scan-upload-box');
  const scanNotesInput = document.getElementById('staff-scan-notes');
  const skipoutReasonEl = document.getElementById('staff-skipout-reason');
  const skipoutCounterEl = document.getElementById('staff-skipout-counter');
  const skipoutConfirmInput = document.getElementById('staff-skipout-confirm-input');

  if (skipoutReasonEl && skipoutCounterEl) {
    skipoutReasonEl.addEventListener('input', () => {
      skipoutCounterEl.textContent = `${skipoutReasonEl.value.length} / ${skipoutReasonEl.getAttribute('maxlength') || 280} karakter`;
    });
  }

  if (contractListEl) {
    const c102Row = contractListEl.querySelector('[data-contract-id="c-102"]');
    const c102Sub = c102Row && c102Row.querySelector('[data-contract-scan-sub]');
    if (c102Sub && contractScanMap['c-102'].status === 'uploaded') {
      c102Sub.textContent = `Arsip scan: Scan PDF tersimpan • ${contractScanMap['c-102'].fileName}`;
    }

    contractListEl.addEventListener('click', (e) => {
      const uploadBtn = e.target.closest('[data-staff-contract-upload]');
      if (uploadBtn) {
        const cId = uploadBtn.getAttribute('data-staff-contract-upload');
        state.scanTargetContractId = cId;
        const meta = contractScanMap[cId];
        if (scanTargetTitleEl && meta) scanTargetTitleEl.textContent = meta.title;
        if (scanCurrentFileEl && meta) {
          scanCurrentFileEl.textContent = meta.status === 'uploaded' && meta.fileName
            ? `Arsip aktif: ${meta.fileName}`
            : 'Status: Menunggu unggahan scan PDF bertanda tangan basah';
        }
        if (scanUploadForm) scanUploadForm.reset();
        return;
      }

      const remindBtn = e.target.closest('[data-staff-contract-remind]');
      if (remindBtn) {
        remindBtn.disabled = true;
        remindBtn.textContent = 'Pengingat Terkirim';
        toast('Pengingat pembayaran tunggakan beserta rincian denda harian dikirim ke WhatsApp Siti Rahma (Kamar 101).', 'brand');
        return;
      }

      const renewBtn = e.target.closest('[data-staff-contract-renew]');
      if (renewBtn) {
        const row = renewBtn.closest('[data-contract-id]');
        const badge = row && row.querySelector('[data-contract-badge]');
        if (badge) badge.replaceChildren(createBadge('Diperpanjang +1 Bln', 'badge badge-dark badge-sm').firstChild, document.createTextNode('Diperpanjang +1 Bln'));
        toast('Masa sewa kontrak diperpanjang +1 bulan dan tagihan berikutnya dijadwalkan.', 'success');
        return;
      }

      const coBtn = e.target.closest('[data-staff-contract-checkout]');
      if (coBtn) {
        const row = coBtn.closest('[data-contract-id]');
        const badge = row && row.querySelector('[data-contract-badge]');
        if (badge) badge.replaceChildren(createBadge('Check-Out Handover', 'badge badge-neutral badge-sm').firstChild, document.createTextNode('Check-Out Handover'));
        toast('Check-out disetujui; lanjutkan pemeriksaan serah terima kamar & deposit.', 'brand');
        return;
      }

      const skipBtn = e.target.closest('[data-staff-contract-skipout]');
      if (skipBtn) {
        state.skipoutContractId = skipBtn.getAttribute('data-staff-contract-skipout');
        const row = skipBtn.closest('[data-contract-id]');
        const titleEl = row && row.querySelector('.card-list-title');
        const targetBox = document.getElementById('staff-skipout-target');
        const subBox = document.getElementById('staff-skipout-target-sub');
        const amtBox = document.getElementById('staff-skipout-target-amt');
        if (targetBox && titleEl) targetBox.textContent = titleEl.textContent;
        if (subBox) subBox.textContent = 'Deposit Rp 1.850.000 akan langsung diperhitungkan menutup tunggakan Rp 1.925.000.';
        if (amtBox) amtBox.textContent = 'Sisa Rp 75.000';
        if (skipoutCounterEl) skipoutCounterEl.textContent = '0 / 280 karakter';
      }
    });
  }

  const skipoutForm = document.getElementById('staff-skipout-form');
  if (skipoutForm) {
    skipoutForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validateFormControls(skipoutForm)) return;
      if (skipoutReasonEl && skipoutReasonEl.value.trim().length < 10) {
        renderFieldError(skipoutReasonEl.closest('.input-wrapper'), skipoutReasonEl, 'Jelaskan kronologi pemeriksaan kamar minimal 10 karakter.');
        skipoutReasonEl.focus();
        return;
      }
      if (skipoutConfirmInput && skipoutConfirmInput.value.trim().toUpperCase() !== 'BLACKLIST') {
        renderFieldError(skipoutConfirmInput.closest('.input-wrapper'), skipoutConfirmInput, 'Ketik BLACKLIST persis untuk mengonfirmasi pencatatan.');
        skipoutConfirmInput.focus();
        return;
      }

      withSubmitSpinner(skipoutForm, () => {
        const cId = state.skipoutContractId || 'c-101';
        const roomNum = cId.replace(/^c-/, '');
        const tenantKey = `t-${roomNum}`;
        const row = contractListEl && contractListEl.querySelector(`[data-contract-id="${cId}"]`);
        if (row) {
          const badge = row.querySelector('[data-contract-badge]');
          if (badge) {
            badge.className = 'badge badge-error is-solid badge-sm';
            badge.replaceChildren(createBadge('Blacklist Cabang', 'badge badge-error is-solid badge-sm').firstChild, document.createTextNode('Blacklist Cabang'));
          }
          row.querySelectorAll('[data-staff-contract-renew], [data-staff-contract-remind], [data-staff-contract-skipout]').forEach(btn => { btn.hidden = true; });
        }

        if (TENANTS[tenantKey]) {
          TENANTS[tenantKey].statusText = 'Blacklist';
          TENANTS[tenantKey].statusClass = 'badge badge-error is-solid badge-sm';
          TENANTS[tenantKey].riskText = 'Skip-Out';
          TENANTS[tenantKey].riskClass = 'badge badge-error badge-sm';
          TENANTS[tenantKey].lease = 'Diputus Sepihak (Skip-Out Hari Ini)';
          const tenantRow = tenantListEl && tenantListEl.querySelector(`[data-tenant-id="${tenantKey}"]`);
          if (tenantRow) {
            tenantRow.setAttribute('data-tenant-status', 'blacklist');
            const tBadge = tenantRow.querySelector('.badge');
            if (tBadge) {
              tBadge.className = 'badge badge-error is-solid badge-sm';
              tBadge.replaceChildren(createBadge('Blacklist', 'badge badge-error is-solid badge-sm').firstChild, document.createTextNode('Blacklist'));
            }
          }
          if (state.selectedTenantId === tenantKey) renderTenantDetail(tenantKey);
          filterTenants();
        }

        if (ROOMS[roomNum]) {
          ROOMS[roomNum].status = 'cleaning';
          ROOMS[roomNum].badge = 'Cleaning (Skip-Out)';
          ROOMS[roomNum].badgeClass = 'badge badge-neutral badge-sm';
          ROOMS[roomNum].tenant = 'Kosong (Pasca Skip-Out)';
          syncRoomTileVisual(roomNum);
          filterRooms();
        }

        if (window.closeActiveModal) window.closeActiveModal();
        skipoutForm.reset();
        if (skipoutCounterEl) skipoutCounterEl.textContent = '0 / 280 karakter';
        toast('Status Skip-Out & Blacklist dicatat. Kontrak ditutup dan kamar dialihkan ke pembersihan.', 'error', true);
      });
    });
  }

  if (scanUploadForm && scanPdfInput) {
    scanUploadForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const file = scanPdfInput.files && scanPdfInput.files[0];
      const check = validateUploadFile(file, 10, 'pdf');
      const wrapper = scanUploadBox ? scanUploadBox.closest('.input-wrapper') : null;
      if (!check.valid) {
        if (scanUploadBox) scanUploadBox.classList.add('has-error');
        renderFieldError(wrapper, scanUploadBox || scanPdfInput, check.message);
        toast(check.message, 'error', true);
        return;
      }
      clearFieldError(wrapper, scanUploadBox || scanPdfInput);
      if (scanUploadBox) scanUploadBox.classList.remove('has-error');

      withSubmitSpinner(scanUploadForm, () => {
        const targetId = state.scanTargetContractId || 'c-102';
        const sizeStr = formatUploadSize(file.size);
        const notesVal = scanNotesInput && scanNotesInput.value.trim()
          ? scanNotesInput.value.trim()
          : 'Dokumen fisik rangkap dua ditandatangani basah & bermeterai Rp 10.000.';
        const nowLabel = new Date().toLocaleDateString('id-ID', {
          day: '2-digit',
          month: 'short',
          year: 'numeric'
        });

        if (contractScanMap[targetId]) {
          contractScanMap[targetId].fileName = file.name;
          contractScanMap[targetId].status = 'uploaded';
        }

        const row = contractListEl && contractListEl.querySelector(`[data-contract-id="${targetId}"]`);
        if (row) {
          const scanSub = row.querySelector('[data-contract-scan-sub]');
          const uploadBtn = row.querySelector('[data-staff-contract-upload]');
          if (scanSub) scanSub.textContent = `Arsip scan: Scan PDF tersimpan • ${file.name} (${sizeStr})`;
          if (uploadBtn) uploadBtn.textContent = 'Kelola Scan PDF';
        }

        const finalizeRecord = (pdfDataUrl) => {
          if (targetId === 'c-102') {
            const saved = saveContractScanRecord({
              ...getContractScanRecord(),
              status: 'uploaded',
              fileName: file.name,
              fileSize: sizeStr,
              uploadedBy: 'Budi Santoso (Manajer Cabang)',
              uploadedAt: `${nowLabel} • Baru diunggah`,
              notes: notesVal,
              pdfDataUrl: pdfDataUrl || null
            });
            if (!saved) {
              toast('Metadata scan tersimpan untuk sesi ini (ukuran PDF besar tidak disimpan di localStorage).', 'brand');
            }
          }
          if (window.closeActiveModal) window.closeActiveModal();
          scanUploadForm.reset();
          toast(`Scan kontrak "${file.name}" berhasil diunggah dan tersedia untuk diunduh penghuni.`, 'success');
        };

        if (targetId === 'c-102' && file.size <= 1.5 * 1024 * 1024) {
          const reader = new FileReader();
          reader.onload = () => finalizeRecord(typeof reader.result === 'string' ? reader.result : null);
          reader.onerror = () => finalizeRecord(null);
          reader.readAsDataURL(file);
        } else {
          finalizeRecord(null);
        }
      });
    });
  }

  // SCR-023 Guests & >3 Nights Approval
  const guestNightsInput = document.getElementById('staff-guest-nights');
  const guestRuleTitle = document.getElementById('staff-guest-rule-title');
  const guestRuleDesc = document.getElementById('staff-guest-rule-desc');
  const guestRuleBadge = document.getElementById('staff-guest-rule-badge');

  function syncGuestRulePreview() {
    const nights = Number((guestNightsInput && guestNightsInput.value) || 2);
    const over3 = nights > 3;
    const extraCharge = nights > 2 ? (nights - 2) * 50000 : 0;
    if (guestRuleTitle) {
      guestRuleTitle.textContent = over3
        ? 'Menginap >3 Malam • Wajib Persetujuan Manajer Cabang'
        : 'Sesuai Batas Check-In Loket';
    }
    if (guestRuleDesc) {
      guestRuleDesc.textContent = over3
        ? `Durasi ${nights} malam melebihi batas 3 malam (ekstra ${formatIdr(extraCharge)}); masuk antrean persetujuan Manajer Cabang.`
        : `Durasi ${nights} malam dapat langsung dicatat Penjaga Kos.`;
    }
    if (guestRuleBadge) {
      guestRuleBadge.className = over3 ? 'badge badge-error badge-sm tabular' : 'badge badge-brand badge-sm tabular';
      guestRuleBadge.textContent = `${nights} Malam`;
    }
  }

  const guestStepperEl = document.getElementById('staff-guest-stepper');
  if (guestStepperEl) {
    guestStepperEl.addEventListener('click', () => window.setTimeout(syncGuestRulePreview, 0));
  }

  function syncGuestPendingCount() {
    const list = document.getElementById('staff-guest-list');
    const pendingCount = list ? list.querySelectorAll('.card-list-row[data-guest-pending="true"]').length : 0;
    const tabBadge = document.getElementById('staff-guest-tab-badge');
    const cardBadge = document.getElementById('staff-guest-pending-count');
    if (tabBadge) {
      tabBadge.textContent = String(pendingCount);
      tabBadge.hidden = pendingCount === 0;
    }
    if (cardBadge) cardBadge.textContent = `${pendingCount} Menunggu`;
  }

  const guestListEl = document.getElementById('staff-guest-list');
  if (guestListEl) {
    const firstRow = guestListEl.querySelector('[data-guest-id="g-1"]');
    if (firstRow) firstRow.setAttribute('data-guest-pending', 'true');
  }

  const guestForm = document.getElementById('staff-guest-checkin-form');
  if (guestForm) {
    guestForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validateFormControls(guestForm)) return;
      const gNikEl = document.getElementById('staff-guest-nik');
      const gNikDigits = (gNikEl ? gNikEl.value : '').replace(/\D/g, '');
      if (gNikDigits.length !== 16) {
        if (gNikEl) {
          renderFieldError(gNikEl.closest('.input-wrapper'), gNikEl, 'NIK e-KTP tamu wajib terdiri dari 16 digit angka.');
          gNikEl.focus();
        }
        return;
      }

      withSubmitSpinner(guestForm, () => {
        const hostVal = (document.getElementById('staff-guest-tenant-val') || {}).value || 'Kamar 102 — Rina Novita';
        const gName = document.getElementById('staff-guest-name').value.trim();
        const gRel = document.getElementById('staff-guest-relation').value.trim();
        const nights = Number((guestNightsInput && guestNightsInput.value) || 2);
        const needsManager = nights > 3;
        const extraCharge = nights > 2 ? (nights - 2) * 50000 : 0;
        const gId = `g-${Date.now()}`;
        const initials = gName.split(/\s+/).slice(0, 2).map(s => s[0] || '').join('').toUpperCase() || 'TM';

        const list = document.getElementById('staff-guest-list');
        if (list) {
          const row = document.createElement('div');
          row.className = needsManager ? 'card-list-row is-brand' : 'card-list-row';
          row.setAttribute('data-guest-id', gId);
          if (needsManager) row.setAttribute('data-guest-pending', 'true');
          const main = document.createElement('div');
          main.className = 'card-list-main';
          const av = document.createElement('span');
          av.className = 'avatar avatar-md avatar-initials-brand';
          av.setAttribute('data-avatar-initials', initials);
          av.textContent = initials;
          const box = document.createElement('div');
          box.className = 'min-w-0';
          const title = document.createElement('div');
          title.className = 'card-list-title';
          title.textContent = `${gName} (${gRel}) • ${nights} Malam`;
          const sub = document.createElement('div');
          sub.className = 'card-list-sub tabular';
          sub.textContent = needsManager
            ? `${hostVal} • Ekstra ${formatIdr(extraCharge)} (Belum Ditagih)`
            : `${hostVal} • e-KTP terverifikasi di loket hari ini`;
          box.append(title, sub);
          main.append(av, box);

          const acts = document.createElement('div');
          acts.className = 'card-list-actions';
          if (needsManager) {
            const b = createBadge('Perlu Izin Manajer', 'badge badge-brand badge-sm', false);
            b.setAttribute('data-guest-badge', '');
            const appBtn = document.createElement('button');
            appBtn.type = 'button';
            appBtn.className = 'btn btn-primary btn-sm';
            appBtn.setAttribute('data-staff-guest-approve', gId);
            appBtn.setAttribute('data-staff-manager-only', '');
            appBtn.hidden = state.role !== 'manager';
            appBtn.textContent = 'Setujui';
            const rejBtn = document.createElement('button');
            rejBtn.type = 'button';
            rejBtn.className = 'btn btn-destructive btn-sm';
            rejBtn.setAttribute('data-staff-guest-reject', gId);
            rejBtn.setAttribute('data-staff-manager-only', '');
            rejBtn.hidden = state.role !== 'manager';
            rejBtn.textContent = 'Tolak';
            acts.append(b, appBtn, rejBtn);
          } else {
            const b = createBadge('Menginap', 'badge badge-dark badge-sm');
            b.setAttribute('data-guest-badge', '');
            const coBtn = document.createElement('button');
            coBtn.type = 'button';
            coBtn.className = 'btn btn-secondary btn-sm';
            coBtn.setAttribute('data-staff-guest-checkout', gId);
            coBtn.textContent = 'Check-Out';
            acts.append(b, coBtn);
          }
          row.append(main, acts);
          list.prepend(row);
        }

        guestForm.reset();
        resetCustomSelect('staff-guest-tenant-wrap', 'Kamar 102 — Rina Novita');
        resetStaffStepper('staff-guest-stepper', 2);
        syncGuestRulePreview();
        syncGuestPendingCount();
        toast(
          needsManager
            ? `Permohonan tamu ${gName} (${nights} malam) masuk antrean persetujuan Manajer Cabang.`
            : `Tamu ${gName} (${nights} malam) resmi check-in ke buku tamu cabang.`,
          needsManager ? 'brand' : 'success'
        );
      });
    });
  }

  if (guestListEl) {
    guestListEl.addEventListener('click', (e) => {
      const appBtn = e.target.closest('[data-staff-guest-approve]');
      if (appBtn) {
        const row = appBtn.closest('[data-guest-id]');
        if (row) row.removeAttribute('data-guest-pending');
        const badge = row && row.querySelector('[data-guest-badge]');
        if (badge) {
          badge.className = 'badge badge-dark badge-sm';
          badge.replaceChildren(createBadge('Disetujui Menginap', 'badge badge-dark badge-sm').firstChild, document.createTextNode('Disetujui Menginap'));
        }
        row.querySelectorAll('[data-staff-guest-approve], [data-staff-guest-reject]').forEach(btn => { btn.hidden = true; });
        syncGuestPendingCount();
        toast('Kunjungan tamu >3 malam disetujui Manajer Cabang & tagihan ekstra ditambahkan.', 'success');
        return;
      }

      const rejBtn = e.target.closest('[data-staff-guest-reject]');
      if (rejBtn) {
        const row = rejBtn.closest('[data-guest-id]');
        if (row) row.removeAttribute('data-guest-pending');
        const badge = row && row.querySelector('[data-guest-badge]');
        if (badge) {
          badge.className = 'badge badge-error badge-sm';
          badge.textContent = 'Ditolak (>3 Malam)';
        }
        row.querySelectorAll('[data-staff-guest-approve], [data-staff-guest-reject]').forEach(btn => { btn.hidden = true; });
        syncGuestPendingCount();
        toast('Permohonan tamu menginap lebih dari 3 malam ditolak.', 'error');
        return;
      }

      const coBtn = e.target.closest('[data-staff-guest-checkout]');
      if (coBtn) {
        const row = coBtn.closest('[data-guest-id]');
        const badge = row && row.querySelector('[data-guest-badge]');
        if (badge) {
          badge.className = 'badge badge-neutral badge-sm';
          badge.textContent = 'Sudah Pulang';
        }
        coBtn.disabled = true;
        toast('Kepulangan tamu berhasil dicatat di buku tamu cabang.', 'neutral');
      }
    });
  }

  // SCR-030 RT/RW Report & Formula-Safe CSV + PDF Export
  function buildRtrwPdfBlob(rowsData) {
    const sanitize = txt => String(txt || '').replace(/[()\\]/g, '\\$&').replace(/[^\x20-\x7E]/g, ' ');
    const lines = [
      'LAPORAN WAJIB LAPOR DOMISILI PENGHUNI',
      'Rumakost Cilandak Executive - RT 04 / RW 02',
      '------------------------------------------------------------'
    ];
    rowsData.forEach(cols => {
      lines.push(`Kamar ${cols[0]} | ${cols[1]} | ${cols[2]} | ${cols[3]} | ${cols[4]}`);
    });
    const textCommands = ['BT', '/F1 10 Tf', '50 760 Td', '16 TL'];
    lines.forEach((line, idx) => {
      if (idx === 0) textCommands.push(`(${sanitize(line)}) Tj`);
      else textCommands.push(`T* (${sanitize(line)}) Tj`);
    });
    textCommands.push('ET');
    const stream = textCommands.join('\n');
    const objs = [
      '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj',
      '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj',
      '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>\nendobj',
      `4 0 obj\n<< /Length ${stream.length} >>\nstream\n${stream}\nendstream\nendobj`,
      '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj'
    ];
    let pdf = '%PDF-1.4\n';
    const offsets = [0];
    objs.forEach(obj => {
      offsets.push(pdf.length);
      pdf += `${obj}\n`;
    });
    const xrefPos = pdf.length;
    pdf += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n`;
    for (let i = 1; i <= objs.length; i += 1) {
      pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
    }
    pdf += `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`;
    return new Blob([pdf], { type: 'application/pdf' });
  }

  const rtrwExportBtn = document.getElementById('staff-rtrw-export-csv');
  if (rtrwExportBtn) {
    rtrwExportBtn.addEventListener('click', () => {
      const headers = ['Kamar', 'Nama Penghuni', 'Kota Asal e-KTP', 'Tanggal Masuk', 'Status Lapor RT/RW'];
      const rows = [headers.map(escapeCsvCell).join(',')];
      document.querySelectorAll('#staff-rtrw-tbody tr').forEach(tr => {
        const cells = Array.from(tr.querySelectorAll('td')).map(td => td.textContent.trim());
        rows.push(cells.map(escapeCsvCell).join(','));
      });
      const csvBlob = new Blob(['\uFEFF' + rows.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(csvBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'wajib-lapor-rt04-cilandak.csv';
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      const noteEl = document.getElementById('staff-rtrw-last-export');
      if (noteEl) noteEl.textContent = 'Terakhir diekspor (CSV): Baru saja • Seluruh teks sel CSV sudah diamankan dari rumus spreadsheet.';
      toast('Berkas wajib-lapor-rt04-cilandak.csv berhasil diunduh dengan proteksi rumus sel.', 'success');
    });
  }

  const rtrwExportPdfBtn = document.getElementById('staff-rtrw-export-pdf');
  if (rtrwExportPdfBtn) {
    rtrwExportPdfBtn.addEventListener('click', () => {
      const rowsData = [];
      document.querySelectorAll('#staff-rtrw-tbody tr').forEach(tr => {
        rowsData.push(Array.from(tr.querySelectorAll('td')).map(td => td.textContent.trim()));
      });
      const pdfBlob = buildRtrwPdfBlob(rowsData);
      const url = URL.createObjectURL(pdfBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'wajib-lapor-rt04-cilandak.pdf';
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      const noteEl = document.getElementById('staff-rtrw-last-export');
      if (noteEl) noteEl.textContent = 'Terakhir diekspor (PDF): Baru saja • Rekap resmi RT 04 / RW 02 siap cetak.';
      toast('Rekap resmi wajib-lapor-rt04-cilandak.pdf berhasil diunduh.', 'success');
    });
  }

  const rtrwMarkBtn = document.getElementById('staff-rtrw-mark-submitted');
  if (rtrwMarkBtn) {
    rtrwMarkBtn.addEventListener('click', () => {
      document.querySelectorAll('#staff-rtrw-pending-badge, #staff-rtrw-tbody [data-rtrw-status-badge]').forEach(badge => {
        badge.className = 'badge badge-dark badge-sm';
        badge.replaceChildren(createBadge('Sudah Lapor', 'badge badge-dark badge-sm').firstChild, document.createTextNode('Sudah Lapor'));
        badge.removeAttribute('data-rtrw-status-badge');
      });
      const totalRows = document.querySelectorAll('#staff-rtrw-tbody tr').length + 1;
      const completeEl = document.getElementById('staff-rtrw-complete');
      const pendEl = document.getElementById('staff-rtrw-pending');
      if (completeEl) completeEl.textContent = `${totalRows} Orang`;
      if (pendEl) pendEl.textContent = '0 Orang';
      toast('Seluruh penghuni aktif bulan ini ditandai sudah dilaporkan ke RT 04 / RW 02.', 'success');
    });
  }

  // === MODULE: SUB-METER LISTRIK & < PREV GUARD (SCR-022) ===
  const meterRoomVal = document.getElementById('staff-meter-room-val');
  const meterNewInput = document.getElementById('staff-meter-new-input');
  const meterReplacedCheck = document.getElementById('staff-meter-replaced-check');
  const meterPhotoInput = document.getElementById('staff-meter-photo-input');
  const meterPhotoUpload = document.getElementById('staff-meter-photo-upload');
  const meterGuardBanner = document.getElementById('staff-meter-guard-banner');
  const meterLockBanner = document.getElementById('staff-meter-lock-banner');
  const meterSaveBtn = document.getElementById('staff-meter-save-btn');
  const meterForm = document.getElementById('staff-meter-form');
  const meterLogList = document.getElementById('staff-meter-log-list');
  const meterFilterBtns = Array.from(document.querySelectorAll('[data-staff-meter-filter]'));

  function getSelectedMeterMeta() {
    const opt = document.querySelector('#staff-meter-room-listbox .select-option.is-selected');
    const room = (opt && opt.getAttribute('data-value')) || '101';
    const logRow = meterLogList && meterLogList.querySelector(`[data-meter-room="${room}"]`);
    const isLocked = Boolean(logRow && logRow.getAttribute('data-meter-state') === 'done');
    return {
      room,
      prev: Number((opt && opt.getAttribute('data-prev')) || 1890),
      date: (opt && opt.getAttribute('data-date')) || '28 Okt 2026',
      isLocked
    };
  }

  function updateMeterPreview() {
    const meta = getSelectedMeterMeta();
    const prevEl = document.getElementById('staff-meter-prev-display');
    const dateEl = document.getElementById('staff-meter-prev-date');
    const titleEl = document.getElementById('staff-meter-delta-title');
    const descEl = document.getElementById('staff-meter-delta-desc');
    const badgeEl = document.getElementById('staff-meter-delta-badge');

    if (prevEl) prevEl.textContent = `${meta.prev.toLocaleString('id-ID')} kWh`;
    if (dateEl) dateEl.textContent = `Tercatat ${meta.date} • Arsip foto tersedia`;
    if (meterLockBanner) meterLockBanner.hidden = !meta.isLocked;
    if (meterNewInput) {
      meterNewInput.disabled = meta.isLocked;
      meterNewInput.placeholder = meta.isLocked
        ? 'Angka periode ini sudah terkunci'
        : `Masukkan angka lebih dari ${meta.prev}`;
    }
    if (meterPhotoInput) meterPhotoInput.disabled = meta.isLocked;
    if (meterSaveBtn) {
      meterSaveBtn.disabled = meta.isLocked;
      meterSaveBtn.textContent = meta.isLocked ? 'Angka Meteran Sudah Terkunci' : 'Simpan & Kunci Angka Meteran';
    }

    if (meta.isLocked) {
      if (meterGuardBanner) meterGuardBanner.hidden = true;
      if (titleEl) titleEl.textContent = `Kamar ${meta.room} Terkunci di Invoice`;
      if (descEl) descEl.textContent = 'Pembacaan bulan berjalan sudah final dan tidak dapat ditimpa.';
      if (badgeEl) { badgeEl.className = 'badge badge-dark badge-sm tabular'; badgeEl.textContent = 'Terkunci'; }
      return;
    }

    const raw = meterNewInput ? meterNewInput.value.trim() : '';
    const digitsOnly = raw.replace(/\D/g, '');
    if (!digitsOnly) {
      if (meterGuardBanner) meterGuardBanner.hidden = true;
      if (titleEl) titleEl.textContent = 'Menunggu Input Angka Baru';
      if (descEl) descEl.textContent = 'Selisih kWh dan estimasi tagihan listrik dihitung otomatis.';
      if (badgeEl) { badgeEl.className = 'badge badge-neutral badge-sm tabular'; badgeEl.textContent = '0 kWh'; }
      return;
    }

    const newVal = Number(digitsOnly);
    const isReset = Boolean(state.role === 'manager' && meterReplacedCheck && meterReplacedCheck.checked);
    const invalidLower = newVal < meta.prev && !isReset;
    if (meterGuardBanner) meterGuardBanner.hidden = !invalidLower;

    const delta = isReset ? newVal : Math.max(0, newVal - meta.prev);
    const estCost = delta * 1700;

    if (invalidLower) {
      if (titleEl) titleEl.textContent = 'Pembacaan Lebih Kecil dari Bulan Lalu';
      if (descEl) descEl.textContent = `Angka baru (${newVal} kWh) ditolak terhadap meter awal (${meta.prev} kWh).`;
      if (badgeEl) { badgeEl.className = 'badge badge-error badge-sm tabular'; badgeEl.textContent = 'Ditolak'; }
    } else {
      if (titleEl) titleEl.textContent = `Estimasi Tagihan Listrik: ${formatIdr(estCost)}`;
      if (descEl) descEl.textContent = isReset ? 'Dihitung dari nol akibat penggantian unit meteran.' : `Kenaikan pemakaian bulan ini (+${delta} kWh × Rp 1.700).`;
      if (badgeEl) { badgeEl.className = 'badge badge-brand badge-sm tabular'; badgeEl.textContent = `+${delta} kWh`; }
    }
  }

  if (meterRoomVal) meterRoomVal.addEventListener('change', updateMeterPreview);
  if (meterNewInput) meterNewInput.addEventListener('input', updateMeterPreview);
  if (meterReplacedCheck) meterReplacedCheck.addEventListener('change', updateMeterPreview);

  const meterRefBtn = document.getElementById('staff-meter-ref-photo-btn');
  if (meterRefBtn) {
    meterRefBtn.addEventListener('click', () => {
      const meta = getSelectedMeterMeta();
      const cap = document.getElementById('staff-meter-zoom-caption');
      if (cap) cap.textContent = `Arsip foto sub-meter Kamar ${meta.room} (${meta.date}) • Cabang Cilandak Executive`;
    });
  }

  if (meterPhotoInput) {
    meterPhotoInput.addEventListener('change', () => {
      const wrap = meterPhotoInput.closest('.input-wrapper');
      const f = meterPhotoInput.files && meterPhotoInput.files[0];
      const lbl = document.getElementById('staff-meter-photo-label');
      if (!f) {
        if (lbl) lbl.textContent = 'Belum ada foto dipilih';
        return;
      }
      const check = validateUploadFile(f, 5);
      if (!check.valid) {
        meterPhotoInput.value = '';
        if (meterPhotoUpload) meterPhotoUpload.classList.add('has-error');
        renderFieldError(wrap, meterPhotoUpload || meterPhotoInput, check.message);
        toast(check.message, 'error', true);
        return;
      }
      if (meterPhotoUpload) meterPhotoUpload.classList.remove('has-error');
      clearFieldError(wrap, meterPhotoUpload || meterPhotoInput);
      if (lbl) lbl.textContent = `${f.name} (${formatUploadSize(f.size)})`;
    });
  }

  if (meterLogList) {
    meterLogList.addEventListener('click', (e) => {
      const zoomBtn = e.target.closest('[data-modal-open="modal-staff-meter-zoom"]');
      if (zoomBtn) {
        const row = zoomBtn.closest('[data-meter-room]');
        const rNum = row ? row.getAttribute('data-meter-room') : '';
        const cap = document.getElementById('staff-meter-zoom-caption');
        if (cap && rNum) cap.textContent = `Bukti pembacaan digital Kamar ${rNum} • Cabang Cilandak Executive`;
        return;
      }
      const pickBtn = e.target.closest('[data-staff-meter-pick]');
      if (!pickBtn) return;
      const roomCode = pickBtn.getAttribute('data-staff-meter-pick');
      const opt = document.querySelector(`#staff-meter-room-listbox .select-option[data-value="${roomCode}"]`);
      if (opt) opt.click();
      if (meterNewInput && !meterNewInput.disabled) meterNewInput.focus();
    });
  }

  meterFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const f = btn.getAttribute('data-staff-meter-filter') || 'all';
      meterFilterBtns.forEach(b => {
        const match = b === btn;
        b.classList.toggle('active', match);
        b.setAttribute('aria-selected', match ? 'true' : 'false');
      });
      if (meterLogList) {
        meterLogList.querySelectorAll('[data-meter-room]').forEach(row => {
          row.hidden = !(f === 'all' || row.getAttribute('data-meter-state') === f);
        });
      }
    });
  });

  if (meterForm) {
    meterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const meta = getSelectedMeterMeta();
      if (meta.isLocked) {
        toast(`Angka sub-meter Kamar ${meta.room} sudah terkunci untuk periode berjalan.`, 'error', true);
        return;
      }
      if (!validateFormControls(meterForm)) return;
      const newVal = Number(String(meterNewInput.value || '').replace(/\D/g, ''));
      const isReset = Boolean(state.role === 'manager' && meterReplacedCheck && meterReplacedCheck.checked);
      if (newVal < meta.prev && !isReset) {
        if (meterGuardBanner) meterGuardBanner.hidden = false;
        renderFieldError(meterNewInput.closest('.input-wrapper'), getFormFieldTarget(meterNewInput), `Tidak boleh lebih kecil dari ${meta.prev} kWh.`);
        toast(`Angka meter baru (${newVal} kWh) lebih kecil dari bulan lalu (${meta.prev} kWh). Simpan diblokir.`, 'error', true);
        return;
      }
      if (!meterPhotoInput || !meterPhotoInput.files || !meterPhotoInput.files[0]) {
        if (meterPhotoUpload) meterPhotoUpload.classList.add('has-error');
        renderFieldError(meterPhotoInput.closest('.input-wrapper'), meterPhotoUpload || meterPhotoInput, 'Foto bukti layar meteran kWh wajib diunggah.');
        toast('Wajib melampirkan foto angka sub-meter sebelum angka dikunci.', 'error', true);
        return;
      }

      withSubmitSpinner(meterForm, () => {
        const delta = isReset ? newVal : (newVal - meta.prev);
        const est = delta * 1700;
        const row = meterLogList && meterLogList.querySelector(`[data-meter-room="${meta.room}"]`);
        if (row) {
          const wasPending = row.getAttribute('data-meter-state') === 'pending';
          row.setAttribute('data-meter-state', 'done');
          row.classList.remove('is-brand');
          const sub = row.querySelector('[data-meter-meta]');
          const badge = row.querySelector('[data-meter-status-badge]');
          if (sub) sub.textContent = `${meta.prev.toLocaleString('id-ID')} → ${newVal.toLocaleString('id-ID')} kWh (+${delta} kWh) • ${formatIdr(est)}`;
          if (badge) {
            badge.className = 'badge badge-dark badge-sm';
            badge.replaceChildren(createBadge('Terkunci', 'badge badge-dark badge-sm').firstChild, document.createTextNode('Terkunci'));
          }
          const pickBtn = row.querySelector('[data-staff-meter-pick]');
          if (pickBtn) pickBtn.hidden = true;
          if (wasPending) {
            state.metersDone += 1;
            state.metersTotalKwh += delta;
            const remaining = Math.max(0, state.metersTarget - state.metersDone);
            const pct = Math.min(100, Math.round((state.metersDone / state.metersTarget) * 100));
            const setText = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
            setText('staff-meter-progress', String(state.metersDone));
            setText('staff-meter-pending-count', `${remaining} Tertunda`);
            setText('staff-meter-total-kwh', state.metersTotalKwh.toLocaleString('id-ID'));
            setText('staff-meter-kpi-pill', `${pct}%`);
            const meterKpiEl = document.getElementById('staff-meter-kpi-gauge');
            if (meterKpiEl) {
              meterKpiEl.setAttribute('data-arc-gauge', String(pct));
              meterKpiEl.setAttribute('aria-label', `Progres pencatatan meteran listrik ${pct} persen atau ${state.metersDone} dari ${state.metersTarget} kamar`);
              renderSegmentedArcSvg(meterKpiEl);
            }
            syncDashboardRoleKpis();
          }
        }

        const optTitle = document.querySelector(`#staff-meter-room-listbox .select-option[data-value="${meta.room}"] .option-title`);
        if (optTitle) optTitle.textContent = `Kamar ${meta.room} — Terkunci ${newVal.toLocaleString('id-ID')} kWh`;
        meterNewInput.value = '';
        if (meterPhotoInput) meterPhotoInput.value = '';
        const photoLbl = document.getElementById('staff-meter-photo-label');
        if (photoLbl) photoLbl.textContent = 'Belum ada foto dipilih';
        updateMeterPreview();
        toast(`Pembacaan listrik Kamar ${meta.room} (+${delta} kWh / ${formatIdr(est)}) terkunci dengan foto bukti.`, 'success');
      });
    });
  }

  // === MODULE: TICKETS SLA, CHAT CARETAKER & ANNOUNCEMENTS ===
  const ticketListEl = document.getElementById('staff-ticket-list');
  const ticketFilterBtns = Array.from(document.querySelectorAll('[data-staff-ticket-filter]'));
  const ticketCatVal = document.getElementById('staff-ticket-cat-val');
  const ticketsEmptyEl = document.getElementById('staff-tickets-empty');
  let activeTicketStateFilter = 'all';

  function applyTicketFilters() {
    if (!ticketListEl) return;
    const cat = (ticketCatVal && ticketCatVal.value) || 'all';
    const counts = { all: 0, urgent: 0, open: 0, resolved: 0 };
    let visible = 0;

    ticketListEl.querySelectorAll('[data-ticket-id]').forEach(row => {
      const st = row.getAttribute('data-ticket-state') || '';
      const rCat = row.getAttribute('data-ticket-cat') || '';
      counts.all += 1;
      if (counts[st] != null) counts[st] += 1;
      const match = (activeTicketStateFilter === 'all' || st === activeTicketStateFilter) && (cat === 'all' || rCat === cat);
      row.hidden = !match;
      if (match) visible += 1;
    });

    ticketFilterBtns.forEach(btn => {
      const key = btn.getAttribute('data-staff-ticket-filter');
      const labelMap = {
        all: `Semua (${counts.all})`,
        urgent: `Lewat SLA (${counts.urgent})`,
        open: `Berjalan (${counts.open})`,
        resolved: `Selesai (${counts.resolved})`
      };
      if (labelMap[key]) btn.textContent = labelMap[key];
    });
    if (ticketsEmptyEl) ticketsEmptyEl.hidden = visible > 0;
  }

  ticketFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      activeTicketStateFilter = btn.getAttribute('data-staff-ticket-filter') || 'all';
      ticketFilterBtns.forEach(b => {
        const match = b === btn;
        b.classList.toggle('active', match);
        b.setAttribute('aria-selected', match ? 'true' : 'false');
      });
      applyTicketFilters();
    });
  });

  if (ticketCatVal) ticketCatVal.addEventListener('change', applyTicketFilters);

  const ticketsResetBtn = document.getElementById('staff-tickets-reset-btn');
  if (ticketsResetBtn) {
    ticketsResetBtn.addEventListener('click', () => {
      activeTicketStateFilter = 'all';
      ticketFilterBtns.forEach((b, idx) => {
        b.classList.toggle('active', idx === 0);
        b.setAttribute('aria-selected', idx === 0 ? 'true' : 'false');
      });
      resetCustomSelect('staff-ticket-cat-wrap', 'all');
      applyTicketFilters();
    });
  }

  function appendChatBubble(logEl, whoText, msgText, isOut) {
    const wrap = document.createElement('div');
    wrap.className = isOut ? 'msg-bubble-wrap is-outgoing' : 'msg-bubble-wrap is-incoming';
    const bubble = document.createElement('div');
    bubble.className = 'msg-bubble';
    bubble.textContent = msgText;
    const meta = document.createElement('span');
    meta.className = 'msg-bubble-meta tabular';
    meta.textContent = whoText;
    wrap.append(bubble, meta);
    logEl.appendChild(wrap);
  }

  function syncExpenseThresholdHint(costNum) {
    const noteEl = document.getElementById('staff-tk-threshold-note');
    if (!noteEl) return;
    if (costNum > 250000) {
      noteEl.textContent = `Biaya ${formatIdr(costNum)} melebihi batas Rp 250.000 — butuh persetujuan Pemilik saat pelaporan.`;
      noteEl.classList.add('is-urgent');
    } else {
      noteEl.textContent = 'Otorisasi biaya: ≤ Rp 250.000 disetujui cabang; > Rp 250.000 butuh persetujuan Pemilik.';
      noteEl.classList.remove('is-urgent');
    }
  }

  function loadTicketDetail(ticketId) {
    const t = TICKETS[ticketId];
    if (!t) return;
    state.selectedTicketId = ticketId;
    const setText = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    setText('staff-tk-detail-title', t.title);
    setText('staff-tk-detail-sub', t.sub);
    setText('staff-tk-complaint-desc', t.complaint);
    setText('staff-tk-assignee-readonly', t.assignee);
    setText('staff-tk-chat-name', t.chatName);
    setText('staff-tk-chat-meta', t.chatMeta);

    resetCustomSelect('staff-tk-assignee-wrap', t.assignee);

    const beforeImg = document.getElementById('staff-tk-before-img');
    const afterImg = document.getElementById('staff-tk-after-img');
    const afterBadge = document.getElementById('staff-tk-after-badge');
    if (beforeImg && t.beforeImg) beforeImg.src = t.beforeImg;
    if (afterImg && t.afterImg) afterImg.src = t.afterImg;
    if (afterBadge) afterBadge.textContent = t.resolved ? 'Foto Sesudah' : 'Referensi Hasil';

    const slaEl = document.getElementById('staff-tk-detail-sla');
    if (slaEl) {
      slaEl.className = t.slaClass;
      slaEl.replaceChildren(createBadge(t.slaText, t.slaClass).firstChild, document.createTextNode(t.slaText));
    }
    const costInput = document.getElementById('staff-tk-cost-input');
    if (costInput) {
      costInput.value = t.defaultCost;
      syncExpenseThresholdHint(parseCurrencyDigits(t.defaultCost));
    }

    const stepWork = document.getElementById('staff-tk-step-work');
    if (stepWork) {
      stepWork.classList.toggle('is-done', Boolean(t.resolved));
      stepWork.classList.toggle('is-active', !t.resolved);
    }
    const stepTime = document.getElementById('staff-tk-step-time');
    if (stepTime) stepTime.textContent = t.resolved ? 'Nota & Pekerjaan Selesai' : 'Menunggu Nota';

    const completeBtn = document.getElementById('staff-tk-complete-btn');
    if (completeBtn) {
      completeBtn.disabled = t.resolved;
      completeBtn.textContent = t.resolved ? 'Tiket Sudah Selesai' : 'Simpan Struk & Tandai Tiket Selesai';
    }

    const logEl = document.getElementById('staff-tk-chat-log');
    if (logEl) {
      logEl.textContent = '';
      t.messages.forEach(m => appendChatBubble(logEl, m.who, m.text, m.out));
    }
  }

  const tkCostInput = document.getElementById('staff-tk-cost-input');
  if (tkCostInput) {
    tkCostInput.addEventListener('input', () => syncExpenseThresholdHint(parseCurrencyDigits(tkCostInput.value)));
  }

  const tkAssigneeVal = document.getElementById('staff-tk-assignee-val');
  if (tkAssigneeVal) {
    tkAssigneeVal.addEventListener('change', () => {
      const tk = TICKETS[state.selectedTicketId];
      if (!tk) return;
      tk.assignee = tkAssigneeVal.value || tk.assignee;
      tk.sub = `${tk.roomLabel} • Penanggung Jawab: ${tk.assignee}`;
      const subEl = document.getElementById('staff-tk-detail-sub');
      const roEl = document.getElementById('staff-tk-assignee-readonly');
      if (subEl) subEl.textContent = tk.sub;
      if (roEl) roEl.textContent = tk.assignee;
      const row = ticketListEl && ticketListEl.querySelector(`[data-ticket-id="${state.selectedTicketId}"]`);
      const listSub = row && row.querySelector('[data-tk-list-sub]');
      if (listSub) listSub.textContent = `Diperbarui sekarang • Penanggung Jawab: ${tk.assignee}`;
      toast(`Penanggung jawab #${state.selectedTicketId} dialihkan ke ${tk.assignee}.`, 'brand');
    });
  }

  if (ticketListEl) {
    ticketListEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-staff-ticket-open]');
      if (!btn) return;
      loadTicketDetail(btn.getAttribute('data-staff-ticket-open'));
      activateTicketTab('detail');
    });
  }

  const tkReceiptInput = document.getElementById('staff-tk-receipt-input');
  const tkReceiptUpload = document.getElementById('staff-tk-receipt-upload');
  if (tkReceiptInput) {
    tkReceiptInput.addEventListener('change', () => {
      const wrap = tkReceiptInput.closest('.input-wrapper');
      const f = tkReceiptInput.files && tkReceiptInput.files[0];
      const lbl = document.getElementById('staff-tk-receipt-label');
      if (!f) {
        if (lbl) lbl.textContent = 'Belum ada foto dipilih';
        return;
      }
      const check = validateUploadFile(f, 5);
      if (!check.valid) {
        tkReceiptInput.value = '';
        if (tkReceiptUpload) tkReceiptUpload.classList.add('has-error');
        renderFieldError(wrap, tkReceiptUpload || tkReceiptInput, check.message);
        toast(check.message, 'error', true);
        return;
      }
      if (tkReceiptUpload) tkReceiptUpload.classList.remove('has-error');
      clearFieldError(wrap, tkReceiptUpload || tkReceiptInput);
      if (lbl) lbl.textContent = `${f.name} (${formatUploadSize(f.size)})`;
    });
  }

  const tkExpenseForm = document.getElementById('staff-ticket-expense-form');
  if (tkExpenseForm) {
    tkExpenseForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validateFormControls(tkExpenseForm)) return;
      const costVal = parseCurrencyDigits((document.getElementById('staff-tk-cost-input') || {}).value);
      if (costVal > 0 && (!tkReceiptInput || !tkReceiptInput.files || !tkReceiptInput.files[0])) {
        if (tkReceiptUpload) tkReceiptUpload.classList.add('has-error');
        renderFieldError(tkReceiptInput.closest('.input-wrapper'), tkReceiptUpload || tkReceiptInput, 'Pengeluaran material > Rp 0 wajib melampirkan foto struk asli.');
        toast('Pengeluaran material/suku cadang > Rp 0 wajib melampirkan foto struk asli sebelum tiket ditutup.', 'error', true);
        return;
      }
      const tk = TICKETS[state.selectedTicketId];
      if (!tk || tk.resolved) return;

      withSubmitSpinner(tkExpenseForm, () => {
        tk.resolved = true;
        tk.slaText = 'Selesai & Struk Terlampir';
        tk.slaClass = 'badge badge-dark badge-sm tabular';

        const row = ticketListEl && ticketListEl.querySelector(`[data-ticket-id="${state.selectedTicketId}"]`);
        if (row) {
          row.setAttribute('data-ticket-state', 'resolved');
          row.classList.remove('is-urgent', 'is-brand');
          const b = row.querySelector('[data-tk-list-badge]');
          if (b) {
            b.className = 'badge badge-dark badge-sm';
            b.replaceChildren(createBadge('Selesai', 'badge badge-dark badge-sm').firstChild, document.createTextNode('Selesai'));
          }
          const openBtn = row.querySelector('[data-staff-ticket-open]');
          if (openBtn) {
            openBtn.className = 'btn btn-secondary btn-sm';
            openBtn.textContent = 'Lihat Riwayat';
          }
        }

        state.openTickets = Math.max(0, state.openTickets - 1);
        ['staff-nav-ticket-count', 'staff-ticket-tab-badge'].forEach(id => {
          const el = document.getElementById(id);
          if (el) {
            el.textContent = String(state.openTickets);
            el.hidden = state.openTickets === 0;
          }
        });
        syncDashboardRoleKpis();

        if (state.selectedTicketId === 'TK-201' && ROOMS['201']) {
          ROOMS['201'].status = 'available';
          ROOMS['201'].badge = 'Siap Huni';
          ROOMS['201'].badgeClass = 'badge badge-brand badge-sm';
          ROOMS['201'].tenant = 'Unit Tersedia (Siap Sewa)';
          syncRoomTileVisual('201');
          filterRooms();
        }

        if (tkReceiptInput) tkReceiptInput.value = '';
        const rLbl = document.getElementById('staff-tk-receipt-label');
        if (rLbl) rLbl.textContent = 'Belum ada foto dipilih';
        applyTicketFilters();
        loadTicketDetail(state.selectedTicketId);
        toast(`Tiket #${state.selectedTicketId} ditutup dengan catatan biaya ${formatIdr(costVal)} masuk pembukuan cabang.`, 'success');
      });
    });
  }

  const tkChatForm = document.getElementById('staff-tk-chat-form');
  if (tkChatForm) {
    tkChatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('staff-tk-chat-input');
      const msg = input ? input.value.trim() : '';
      if (!msg) return;
      const logEl = document.getElementById('staff-tk-chat-log');
      const sender = state.role === 'manager' ? 'Budi Santoso (Manajer Cabang) • Baru saja' : 'Pak Joko (Penjaga Kos) • Baru saja';
      if (TICKETS[state.selectedTicketId]) {
        TICKETS[state.selectedTicketId].messages.push({ who: sender, out: true, text: msg });
      }
      if (logEl) {
        appendChatBubble(logEl, sender, msg, true);
        logEl.scrollTop = logEl.scrollHeight;
      }
      input.value = '';
      toast('Pembaruan tiket terkirim ke penghuni.', 'brand');
    });
  }

  const tkWaBtn = document.getElementById('staff-tk-wa-btn');
  if (tkWaBtn) {
    tkWaBtn.addEventListener('click', () => {
      const tk = TICKETS[state.selectedTicketId];
      const phone = (tk && tk.waPhone) || '6281288402190';
      window.open(`https://wa.me/${phone}?text=${encodeURIComponent(`Halo, terkait tindak lanjut tiket #${state.selectedTicketId} (${(tk && tk.roomLabel) || 'Cabang Cilandak'})...`)}`, '_blank', 'noopener,noreferrer');
      toast('Membuka saluran WhatsApp langsung ke penghuni.', 'neutral');
    });
  }

  // SCR-026 Announcements & WhatsApp Fallback
  const bcSimBtn = document.getElementById('staff-bc-sim-fallback-btn');
  const bcFallbackBox = document.getElementById('staff-bc-fallback-box');
  const bcFallbackLink = document.getElementById('staff-bc-fallback-link');
  function syncBcFallbackHref(title, target, body) {
    if (!bcFallbackLink) return;
    const text = `[${target}] ${title || 'Pengumuman Cabang Rumakost Cilandak'}${body ? ': ' + body : ''}`;
    bcFallbackLink.href = `https://wa.me/6281288402190?text=${encodeURIComponent(text)}`;
  }
  if (bcSimBtn && bcFallbackBox) {
    bcSimBtn.addEventListener('click', () => {
      bcFallbackBox.hidden = !bcFallbackBox.hidden;
      if (!bcFallbackBox.hidden) {
        const title = (document.getElementById('staff-bc-title') || {}).value || '';
        const target = (document.getElementById('staff-bc-target-val') || {}).value || 'Seluruh Penghuni Aktif';
        const body = (document.getElementById('staff-bc-body') || {}).value || '';
        syncBcFallbackHref(title.trim(), target, body.trim());
        toast('Simulasi gateway WhatsApp terputus: tautan cadangan wa.me tersedia.', 'brand');
      }
    });
  }

  const broadcastForm = document.getElementById('staff-broadcast-form');
  if (broadcastForm) {
    broadcastForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validateFormControls(broadcastForm)) return;

      withSubmitSpinner(broadcastForm, () => {
        const title = document.getElementById('staff-bc-title').value.trim();
        const target = (document.getElementById('staff-bc-target-val') || {}).value || 'Seluruh Penghuni Aktif';
        const bodyText = document.getElementById('staff-bc-body').value.trim();
        const sendWa = Boolean((document.getElementById('staff-bc-wa-toggle') || {}).checked);
        if (bcFallbackBox) bcFallbackBox.hidden = sendWa;
        if (!sendWa) syncBcFallbackHref(title, target, bodyText);

        const hist = document.getElementById('staff-broadcast-history');
        if (hist) {
          const row = document.createElement('div');
          row.className = 'card-list-row is-brand';
          const main = document.createElement('div');
          main.className = 'card-list-main';
          const box = document.createElement('div');
          box.className = 'min-w-0';
          const tEl = document.createElement('div');
          tEl.className = 'card-list-title';
          tEl.textContent = title;
          const sEl = document.createElement('div');
          sEl.className = 'card-list-sub tabular';
          sEl.textContent = sendWa
            ? `Baru saja • ${target} • Terkirim via Portal & WhatsApp`
            : `Baru saja • ${target} • Portal aktif (Butuh kirim wa.me manual)`;
          box.append(tEl, sEl);
          main.appendChild(box);
          row.append(main, createBadge(sendWa ? 'Terkirim' : 'Fallback WA', sendWa ? 'badge badge-dark badge-sm' : 'badge badge-brand badge-sm'));
          hist.prepend(row);
        }
        broadcastForm.reset();
        resetCustomSelect('staff-bc-target-wrap', 'Seluruh Penghuni Aktif');
        toast(sendWa ? 'Pengumuman diterbitkan ke Portal Penghuni & WhatsApp.' : 'Pengumuman tayang di Portal. Gunakan tombol wa.me untuk kirim manual.', sendWa ? 'success' : 'brand');
      });
    });
  }

  // === MODULE: BOOKINGS HOLD & SURVEYS (SCR-029) ===
  const bookingListEl = document.getElementById('staff-booking-list');
  const bkHoldCountEl = document.getElementById('staff-bk-hold-count');
  if (bookingListEl) {
    bookingListEl.addEventListener('click', (e) => {
      const confBtn = e.target.closest('[data-staff-booking-confirm]');
      if (confBtn) {
        const bkId = confBtn.getAttribute('data-staff-booking-confirm');
        const row = confBtn.closest('[data-booking-id]');
        const badge = row && row.querySelector('[data-booking-badge]');
        if (badge) {
          badge.className = 'badge badge-dark badge-sm';
          badge.replaceChildren(createBadge('DP Lunas • Siap Check-In', 'badge badge-dark badge-sm').firstChild, document.createTextNode('DP Lunas • Siap Check-In'));
        }
        row.querySelectorAll('[data-staff-booking-confirm], [data-staff-booking-expire]').forEach(btn => { btn.hidden = true; });
        if (bkHoldCountEl) bkHoldCountEl.textContent = String(bookingListEl.querySelectorAll('[data-staff-booking-confirm]:not([hidden])').length);
        toast(`DP booking #${bkId} terverifikasi; calon penghuni siap onboarding.`, 'success');
        return;
      }

      const expBtn = e.target.closest('[data-staff-booking-expire]');
      if (expBtn) {
        const bkId = expBtn.getAttribute('data-staff-booking-expire');
        const row = expBtn.closest('[data-booking-id]');
        const badge = row && row.querySelector('[data-booking-badge]');
        if (badge) {
          badge.className = 'badge badge-neutral badge-sm';
          badge.textContent = 'Hold Dilepas';
        }
        row.querySelectorAll('[data-staff-booking-confirm], [data-staff-booking-expire]').forEach(btn => { btn.hidden = true; });
        if (bkId === 'BK-041' && ROOMS['104']) {
          ROOMS['104'].status = 'available';
          ROOMS['104'].badge = 'Siap Huni';
          ROOMS['104'].badgeClass = 'badge badge-brand badge-sm';
          ROOMS['104'].tenant = 'Unit Tersedia (Hold Dilepas)';
          syncRoomTileVisual('104');
          filterRooms();
        }
        if (bkHoldCountEl) bkHoldCountEl.textContent = String(bookingListEl.querySelectorAll('[data-staff-booking-confirm]:not([hidden])').length);
        toast(`Hold kamar untuk #${bkId} dilepas; unit kembali Siap Huni.`, 'neutral');
      }
    });
  }

  const surveyListEl = document.getElementById('staff-survey-list');
  const surveyCountEl = document.getElementById('staff-survey-count');
  function syncActiveSurveyCount() {
    if (!surveyCountEl || !surveyListEl) return;
    surveyCountEl.textContent = String(surveyListEl.querySelectorAll('[data-staff-survey-done]:not(:disabled)').length);
  }
  if (surveyListEl) {
    surveyListEl.addEventListener('click', (e) => {
      const doneBtn = e.target.closest('[data-staff-survey-done]');
      if (!doneBtn) return;
      const row = doneBtn.closest('[data-survey-id]');
      const badge = row && row.querySelector('[data-survey-badge]');
      if (badge) {
        badge.className = 'badge badge-dark badge-sm';
        badge.textContent = 'Survei Selesai';
      }
      doneBtn.disabled = true;
      syncActiveSurveyCount();
      toast('Kunjungan survei calon penghuni tercatat selesai.', 'success');
    });
  }

  const surveyForm = document.getElementById('staff-survey-form');
  if (surveyForm) {
    surveyForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validateFormControls(surveyForm)) return;

      withSubmitSpinner(surveyForm, () => {
        const sName = document.getElementById('staff-survey-name').value.trim();
        const sPhoneRaw = document.getElementById('staff-survey-phone').value.trim();
        const sPhone = sPhoneRaw.startsWith('+62') ? sPhoneRaw : `+62 ${sPhoneRaw}`;
        const sRoom = document.getElementById('staff-survey-room').value.trim();
        const sWhen = document.getElementById('staff-survey-when').value.trim();
        if (surveyListEl) {
          const row = document.createElement('div');
          row.className = 'card-list-row is-brand';
          row.setAttribute('data-survey-id', `sv-${Date.now()}`);
          const main = document.createElement('div');
          main.className = 'card-list-main';
          const box = document.createElement('div');
          box.className = 'min-w-0';
          const t = document.createElement('div');
          t.className = 'card-list-title';
          t.textContent = `${sName} • ${sRoom}`;
          const s = document.createElement('div');
          s.className = 'card-list-sub tabular';
          s.textContent = `${sWhen} • ${sPhone}`;
          box.append(t, s);
          main.appendChild(box);
          const acts = document.createElement('div');
          acts.className = 'card-list-actions';
          const b = createBadge('Terjadwal', 'badge badge-brand badge-sm', false);
          b.setAttribute('data-survey-badge', '');
          const dBtn = document.createElement('button');
          dBtn.type = 'button';
          dBtn.className = 'btn btn-secondary btn-sm';
          dBtn.setAttribute('data-staff-survey-done', 'new');
          dBtn.textContent = 'Selesai Survei';
          acts.append(b, dBtn);
          row.append(main, acts);
          surveyListEl.prepend(row);
          syncActiveSurveyCount();
        }
        if (window.closeActiveModal) window.closeActiveModal();
        surveyForm.reset();
        toast(`Jadwal survei untuk ${sName} berhasil ditambahkan.`, 'success');
      });
    });
  }

  // === MODULE: STAFF ACCOUNT SECURITY (SCR-031) ===
  const passForm = document.getElementById('staff-password-form');
  if (passForm) {
    passForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validateFormControls(passForm)) return;
      const newPass = document.getElementById('staff-pass-new');
      const confPass = document.getElementById('staff-pass-confirm');
      const pw = newPass ? newPass.value : '';
      if (pw.length < 8 || /\s/.test(pw) || !/[A-Za-z]/.test(pw) || !/\d/.test(pw)) {
        renderFieldError(newPass.closest('.input-wrapper'), getFormFieldTarget(newPass), 'Gunakan minimal 8 karakter gabungan huruf dan angka tanpa spasi.');
        newPass.focus();
        return;
      }
      if (confPass.value !== pw) {
        renderFieldError(confPass.closest('.input-wrapper'), getFormFieldTarget(confPass), 'Konfirmasi kata sandi tidak cocok.');
        confPass.focus();
        return;
      }
      withSubmitSpinner(passForm, () => {
        passForm.reset();
        toast('Kata sandi akun petugas berhasil diperbarui.', 'success');
      });
    });
  }

  // Initial Hydration
  applyRole('manager');
  renderRoomDetail('102');
  renderTenantDetail('t-102');
  loadTicketDetail('TK-201');
  updateOnboardingCalc();
  updateMeterPreview();
  syncTurnoverProgress();
  syncNotifCounters();
  syncGuestPendingCount();
  applyTicketFilters();
  syncActiveSurveyCount();
  switchStaffView('dashboard', false);
}
