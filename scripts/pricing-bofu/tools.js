(() => {
  const parseNum = (raw) => {
    const clean = String(raw || '').trim().replace(/[\s\u00A0\u202F]+/g, '').replace(',', '.');
    if (!clean || !/^\d+(?:\.\d+)?$/.test(clean)) return null;
    const val = Number(clean);
    return Number.isFinite(val) && val >= 0 ? val : null;
  };
  const fmt = (n, locale) => new Intl.NumberFormat(locale === 'ru' ? 'ru-RU' : 'uz-UZ', { maximumFractionDigits: 0 }).format(Math.round(n));

  document.querySelectorAll('[data-bofu-estimator]').forEach((box) => {
    const mode = box.getAttribute('data-bofu-estimator');
    const locale = box.getAttribute('data-locale') || 'uz';
    const out = box.querySelector('[data-est-output]');
    const calcBtn = box.querySelector('[data-est-calc]');
    if (!out || !calcBtn) return;

    const run = () => {
      if (mode === 'ooh') {
        const units = parseNum(box.querySelector('[data-f="units"]')?.value);
        const months = parseNum(box.querySelector('[data-f="months"]')?.value);
        const rate = parseNum(box.querySelector('[data-f="rate"]')?.value);
        const prod = parseNum(box.querySelector('[data-f="prod"]')?.value) || 0;
        if (!units || !months || !rate) {
          out.textContent = locale === 'ru'
            ? 'Укажите количество поверхностей, срок в месяцах и ставку за 1 место.'
            : "Reklama joylari soni, oylar soni va bitta joy narxini kiriting.";
          return;
        }
        const media = units * months * rate;
        const fee = media * 0.15;
        const total = media + prod + fee;
        out.textContent = locale === 'ru'
          ? `Медиабаза: ${fmt(media, locale)} сум | Производство/монтаж: ${fmt(prod, locale)} сум | Комиссия 15% Open-Book: ${fmt(fee, locale)} сум | Итого ориентир: ${fmt(total, locale)} сум (Без НДС, ООО «MAERO»).`
          : `Media baza: ${fmt(media, locale)} so'm | Tayyorlash/montaj: ${fmt(prod, locale)} so'm | 15% Open-Book komissiya: ${fmt(fee, locale)} so'm | Jami mo'ljal: ${fmt(total, locale)} so'm (QQSsiz, «MAERO» MChJ).`;
      } else if (mode === 'telegram') {
        const direct = parseNum(box.querySelector('[data-f="direct"]')?.value) || 0;
        const ads = parseNum(box.querySelector('[data-f="ads"]')?.value) || 0;
        const cpm = parseNum(box.querySelector('[data-f="cpm"]')?.value);
        const media = direct + ads;
        if (!media) {
          out.textContent = locale === 'ru'
            ? 'Введите бюджет на прямые посевы и/или Telegram Ads в UZS.'
            : "Kanallarda joylashtirish va/yoki Telegram Ads budjetini so'mda kiriting.";
          return;
        }
        const fee = media * 0.15;
        const total = media + fee;
        const estImpr = ads > 0 && cpm && cpm > 0 ? Math.round((ads / cpm) * 1000) : null;
        const imprText = estImpr !== null
          ? (locale === 'ru' ? ` | Прогноз показов Ads: ~${fmt(estImpr, locale)}` : ` | Ads taxminiy namoyishlar: ~${fmt(estImpr, locale)}`)
          : '';
        out.textContent = locale === 'ru'
          ? `Медиабюджет: ${fmt(media, locale)} сум | Комиссия 15% Open-Book: ${fmt(fee, locale)} сум | Итого к счёту: ${fmt(total, locale)} сум (Без НДС, ООО «MAERO»)${imprText}.`
          : `Reklama budjeti: ${fmt(media, locale)} so'm | 15% Open-Book komissiya: ${fmt(fee, locale)} so'm | Jami to'lov: ${fmt(total, locale)} so'm (QQSsiz, «MAERO» MChJ)${imprText}.`;
      }
    };
    calcBtn.addEventListener('click', run);
  });

  document.querySelectorAll('[data-copy-summary]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const targetId = btn.getAttribute('data-copy-summary');
      const status = document.querySelector(`[data-copy-status="${targetId}"]`);
      const text = btn.getAttribute('data-summary-text') || '';
      if (!text) return;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(text);
        } else {
          const ta = document.createElement('textarea');
          ta.value = text;
          ta.setAttribute('readonly', '');
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
        }
        if (status) status.textContent = btn.getAttribute('data-copied-label') || 'Copied';
      } catch {
        if (status) status.textContent = btn.getAttribute('data-error-label') || 'Copy failed';
      }
    });
  });
})();
