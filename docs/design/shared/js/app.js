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
});

function initSegmentedArcGauges() {
  const svgNs = 'http://www.w3.org/2000/svg';
  const tonePalette = {
    brand: ['#FF8A24', '#F97316', '#EA580C'],
    dark: ['#000000'],
    error: ['#B91C1C']
  };

  document.querySelectorAll('[data-arc-gauge]').forEach(container => {
    const svg = container.querySelector('svg');
    if (!svg) return;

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
  });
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

function validateUploadFile(file, maxMb = 5) {
  if (!file) return { valid: false, message: 'Tidak ada berkas yang dipilih.' };
  const allowedTypes = ['image/jpeg', 'image/png'];
  const hasValidMime = allowedTypes.includes(file.type);
  const hasValidExt = /\.(jpe?g|png)$/i.test(file.name);
  if (!hasValidMime && !(file.type === '' && hasValidExt)) {
    return { valid: false, message: 'Format berkas harus JPG atau PNG.' };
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
    const wrapper = box.closest('.input-wrapper');

    fileInput.addEventListener('change', () => {
      const file = fileInput.files && fileInput.files[0];
      if (!file) {
        nameEl.textContent = 'Belum ada berkas terpilih';
        box.classList.remove('has-error');
        clearFieldError(wrapper, fileInput);
        return;
      }
      const check = validateUploadFile(file, maxMb);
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
      if (document.querySelector('.datepicker-container.is-open, .custom-select-wrapper.is-open, .popover-menu-wrapper.is-open')) {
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

function initForms() {
  const forms = document.querySelectorAll('form[data-validate]');

  forms.forEach(form => {
    form.querySelectorAll('[required], input[type="email"]').forEach(input => {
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
          syncFormErrorSummary(form);
        }
      });

      if (input.type !== 'hidden' && input.type !== 'checkbox' && input.type !== 'radio') {
        input.addEventListener('blur', () => {
          const val = input.value.trim();
          const malformedEmail = input.type === 'email' && Boolean(val) && !isEmailValid(val);
          if (malformedEmail || input.dataset.ffTouched === 'true') {
            validateRequiredField(input);
            syncFormErrorSummary(form);
          }
        });
      }
    });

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
      if (focusCalendar && daysEl) {
        const focusTarget =
          daysEl.querySelector('.datepicker-day.is-selected') ||
          daysEl.querySelector('.datepicker-day:not(.is-outside)');
        if (focusTarget) focusTarget.focus();
      }
    }

    function closePicker(restoreFocus = false) {
      container.classList.remove('is-open');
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

    renderCalendar();
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.datepicker-container')) {
      document.querySelectorAll('.datepicker-container.is-open').forEach(c => {
        c.classList.remove('is-open');
        const trigger = c.querySelector('.datepicker-trigger');
        if (trigger) trigger.setAttribute('aria-expanded', 'false');
      });
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.datepicker-container.is-open').forEach(c => {
        const hasFocusInside = c.contains(document.activeElement);
        c.classList.remove('is-open');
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
  const popHeight = Math.min(popover.scrollHeight || 240, 320);
  const spaceBelow = window.innerHeight - triggerRect.bottom;
  const spaceAbove = triggerRect.top;
  if (spaceBelow < popHeight + 12 && spaceAbove > spaceBelow) {
    wrapper.classList.add('is-open-up');
  }

  const vw = document.documentElement.clientWidth || window.innerWidth;
  const popRect = popover.getBoundingClientRect();
  const alignRight = wrapper.classList.contains('is-align-right');
  if (!alignRight && popRect.right > vw - 12 && triggerRect.right > vw - triggerRect.left) {
    wrapper.classList.add('is-flip-right');
  } else if (alignRight && popRect.left < 12 && (vw - triggerRect.left) > triggerRect.right) {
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
      d.classList.remove('is-open');
      const t = d.querySelector('.datepicker-trigger');
      if (t) t.setAttribute('aria-expanded', 'false');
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
      return !opt || opt.classList.contains('is-disabled') || opt.getAttribute('aria-disabled') === 'true';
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
      location: 'Cilandak, Jakarta Selatan',
      occupancyBadge: 'Okupansi 96%',
      titleLine1: 'Rumakost Cilandak',
      titleLine2: 'Executive',
      occupiedStrong: '23 / 24',
      roomSub: 'Kamar Terisi • Tipe Deluxe',
      revenueLabel: 'Pendapatan Nov',
      revenueVal: 'Rp 52,8 Jt',
      revenueTrend: '+8,4% vs Okt',
      tenantCounter: '+20',
      tenantSummary: '23 penghuni aktif • 1 unit kosong'
    },
    {
      name: 'Rumakost Kemang Residence',
      location: 'Kemang Timur, Jakarta Selatan',
      occupancyBadge: 'Okupansi 92%',
      titleLine1: 'Rumakost Kemang',
      titleLine2: 'Residence',
      occupiedStrong: '22 / 24',
      roomSub: 'Kamar Terisi • Tipe Suite',
      revenueLabel: 'Pendapatan Nov',
      revenueVal: 'Rp 49,4 Jt',
      revenueTrend: '+6,2% vs Okt',
      tenantCounter: '+19',
      tenantSummary: '22 penghuni aktif • 2 unit kosong'
    },
    {
      name: 'Rumakost Tebet Signature',
      location: 'Tebet Barat, Jakarta Selatan',
      occupancyBadge: 'Okupansi 100%',
      titleLine1: 'Rumakost Tebet',
      titleLine2: 'Signature',
      occupiedStrong: '18 / 18',
      roomSub: 'Kamar Terisi • Tipe Eksekutif',
      revenueLabel: 'Pendapatan Nov',
      revenueVal: 'Rp 41,2 Jt',
      revenueTrend: '+11,5% vs Okt',
      tenantCounter: '+15',
      tenantSummary: '18 penghuni aktif • Penuh terisi'
    }
  ];

  document.querySelectorAll('[data-hero-carousel]').forEach(card => {
    const dots = Array.from(card.querySelectorAll('[data-hero-slide]'));
    const ctaBtn = card.querySelector('[data-hero-cta]');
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
      setField('revenueLabel', item.revenueLabel);
      setField('revenueVal', item.revenueVal);
      setField('revenueTrend', item.revenueTrend);
      setField('tenantCounter', item.tenantCounter);
      setField('tenantSummary', item.tenantSummary);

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
  const datasets = {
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

  document.querySelectorAll('[data-hatched-chart]').forEach(card => {
    const colsWrap = card.querySelector('.hatched-cols');
    const tooltip = card.querySelector('.hatched-tooltip');
    const periodInput = card.querySelector('.select-value');
    if (!colsWrap || !tooltip) return;

    let currentMode = periodInput && datasets[periodInput.value] ? periodInput.value : 'monthly';
    let activeIdx = datasets[currentMode].length - 1;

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
      if (rentEl) rentEl.textContent = `Sewa ${item.rentVal}`;
      if (netEl) netEl.textContent = `Kas ${item.netVal}`;

      positionTooltip(cols[activeIdx]);
    };

    const renderMode = (mode) => {
      currentMode = datasets[mode] ? mode : 'monthly';
      const items = datasets[currentMode];
      colsWrap.innerHTML = items.map((item, idx) => {
        const rentFillInCap = Math.min(100, Math.round((item.rentPct / item.rentCap) * 100));
        const netFillInCap = Math.min(100, Math.round((item.netPct / item.netCap) * 100));
        return `
        <button type="button" class="hatched-col" data-chart-idx="${idx}" aria-pressed="false" aria-label="${item.period}: Pendapatan Sewa ${item.rentVal}, Kas Bersih ${item.netVal}">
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
