// Shared lead form helper for Muna Media
function createLeadFormState(defaults = {}) {
  return {
    name: '',
    company: '',
    phone: '',
    email: '',
    task: '',
    ...defaults,
  };
}

const MUNA_TURNSTILE_SITEKEY = '0x4AAAAAAGCwGHnBTCLE0xHr';
const munaFormLoadedAt = Date.now();
const munaTurnstileWidgets = new WeakMap();

function isProdTurnstileHost() {
  const host = typeof window !== 'undefined' ? window.location?.hostname || '' : '';
  return host === 'munamedia.uz' || host === 'www.munamedia.uz';
}

function mountMunaTurnstileOnDemand() {
  if (typeof document === 'undefined' || !isProdTurnstileHost()) return;
  const renderWidgets = () => {
    if (!window.turnstile) return;
    document.querySelectorAll('form').forEach((formEl) => {
      if (munaTurnstileWidgets.has(formEl)) return;
      const submitBtn = formEl.querySelector('button[type="submit"]');
      if (!submitBtn) return;
      const slot = document.createElement('div');
      slot.className = 'muna-turnstile-slot';
      slot.style.margin = '8px 0 4px';
      submitBtn.parentNode.insertBefore(slot, submitBtn);
      try {
        const id = window.turnstile.render(slot, {
          sitekey: MUNA_TURNSTILE_SITEKEY,
          action: 'contact',
          theme: 'light',
        });
        munaTurnstileWidgets.set(formEl, { id, slot });
      } catch {
        /* ignore render error */
      }
    });
  };
  if (!document.querySelector('script[src*="challenges.cloudflare.com/turnstile"]')) {
    const s = document.createElement('script');
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    s.async = true;
    s.defer = true;
    s.addEventListener('load', renderWidgets);
    document.head.appendChild(s);
  }
  renderWidgets();
  const timer = window.setInterval(() => {
    if (window.turnstile) {
      renderWidgets();
      window.clearInterval(timer);
    }
  }, 300);
  window.setTimeout(() => window.clearInterval(timer), 15000);
}

// RAM only: no form values/nonces in localStorage, sessionStorage, or analytics.
// Keep failed/unknown submissions keyed by their exact bytes across explicit retries.
const pendingLeadSubmissions = new Map();
async function submitLeadForm(form, page) {
  const city = munaCityTask();
  const focusRaw = Array.isArray(form.focus) ? form.focus.join(', ') : (typeof form.focus === 'string' ? form.focus : '');
  const focus = focusRaw.trim();
  const focusLine = focus ? `${munaText('Приоритет', 'Ustuvor savol')}: ${focus}` : '';
  const task = form.task || form.budget || '';
  const combinedTask = [city && !task.startsWith(city) ? city : '', focusLine, task].filter(Boolean).join('\n');
  const payload = {
    name: form.name || '',
    company: form.company || '',
    phone: form.phone || '',
    email: form.email || '',
    task: combinedTask.length > 4000 ? combinedTask.slice(0, 4000) : combinedTask,
    page: page || (typeof window !== 'undefined' ? window.location.pathname : ''),
  };
  const body = JSON.stringify(payload);
  let nonce = pendingLeadSubmissions.get(body);
  if (!nonce) {
    if (pendingLeadSubmissions.size >= 32) throw new Error(munaText('Слишком много незавершённых отправок. Свяжитесь с нами по email.', "Tugallanmagan arizalar ko'p. Email orqali bog'laning."));
    nonce = crypto.randomUUID();
    pendingLeadSubmissions.set(body, nonce);
  }
  const headers = { 'Content-Type': 'application/json', 'Idempotency-Key': nonce };
  let activeWidgetId = null;
  if (typeof document !== 'undefined' && isProdTurnstileHost()) {
    headers['X-Form-Dwell-Ms'] = String(Math.max(0, Date.now() - munaFormLoadedAt));
    const formEl = document.querySelector('form .muna-turnstile-slot')?.closest('form');
    const entry = formEl ? munaTurnstileWidgets.get(formEl) : null;
    if (entry) {
      activeWidgetId = entry.id;
      const token = window.turnstile?.getResponse?.(entry.id) || document.querySelector('[name="cf-turnstile-response"]')?.value || '';
      if (!token) {
        throw new Error(munaText('Подтвердите проверку от спама (Cloudflare Turnstile) и повторите отправку.', 'Robot emasligingizni tasdiqlang (Cloudflare Turnstile) va qayta yuboring.'));
      }
      headers['X-Turnstile-Token'] = token;
    }
  }
  let response;
  try {
    response = await fetch('/api/contact', {
      method: 'POST',
      headers,
      body,
    });
  } catch {
    if (activeWidgetId !== null && typeof window !== 'undefined') try { window.turnstile?.reset?.(activeWidgetId); } catch {}
    throw new Error(munaText('Подтверждение не получено. Повторите без изменения полей или свяжитесь с нами.', "Tasdiq olinmadi. Maydonlarni o'zgartirmay qayta urining yoki biz bilan bog'laning."));
  }
  const result = await response.json().catch(() => ({}));
  if (!response.ok || result.ok !== true || result.stored !== true || result.delivered?.telegram !== true || result.delivered?.email !== true || typeof result.receipt !== 'string' || !/^lead\.[0-9a-f-]{36}$/.test(result.receipt)) {
    if (result.code === 'CHALLENGE_REQUIRED' || result.code === 'BOT_VERIFICATION_FAILED') {
      mountMunaTurnstileOnDemand();
      if (activeWidgetId !== null && typeof window !== 'undefined') try { window.turnstile?.reset?.(activeWidgetId); } catch {}
    }
    const messages = {
      CHALLENGE_REQUIRED: munaText('Подтвердите, что вы не робот (ниже появилась проверка), и нажмите отправку ещё раз.', "Robot emasligingizni tasdiqlang (pastda tekshiruv paydo bo'ldi) va qayta yuboring."),
      SPAM_REJECTED: munaText('Укажите реальные контактные данные (тестовые и временные адреса отклоняются).', "Haqiqiy aloqa ma'lumotlarini kiriting (test va vaqtinchalik manzillar qabul qilinmaydi)."),
      BOT_VERIFICATION_FAILED: munaText('Проверка от спама не пройдена. Повторите проверку и отправьте заявку снова.', 'Spamdan himoya tekshiruvi muvaffaqiyatsiz. Qayta tasdiqlab yuboring.'),
      DELIVERY_UNKNOWN: munaText('Отправка подтверждена не полностью. Не создавайте новую заявку; свяжитесь с нами по email или в Telegram.', "Yuborish to'liq tasdiqlanmadi. Yangi ariza yubormang; email yoki Telegram orqali bog'laning."),
      DELIVERY_PARTIAL: munaText('Заявка отправлена не в оба канала. Повторите без изменения полей — подтверждённый канал не получит дубликат.', "Ariza ikkala kanalga ham yuborilmadi. Maydonlarni o'zgartirmay qayta urining — tasdiqlangan kanalga qayta yuborilmaydi."),
      UNAVAILABLE: munaText('Форма сейчас недоступна. Напишите нам по email или в Telegram.', "Shakl hozir ishlamayapti. Email yoki Telegram orqali yozing."),
      IDEMPOTENCY_CONFLICT: munaText('Ключ отправки уже использован. Свяжитесь с нами по email.', "Yuborish kaliti ishlatilgan. Email orqali bog'laning."),
    };
    throw new Error(messages[result.code] || munaText('Не удалось подтвердить отправку в оба канала. Проверьте поля и повторите без изменений или свяжитесь с нами.', "Ikkala kanalga yuborish tasdiqlanmadi. Maydonlarni tekshiring, o'zgartirmay qayta urining yoki biz bilan bog'laning."));
  }
  pendingLeadSubmissions.delete(body);
  return result;
}

function leadErrorMessage(error) {
  return error instanceof Error ? error.message : 'Не удалось отправить заявку. Попробуйте позже.';
}
