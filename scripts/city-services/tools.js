/* Shared pure planning arithmetic and progressive, local-only UI. No requests or persistence. */
(function (root, factory) {
 'use strict';
 const api = factory();
 if (typeof module === 'object' && module.exports) module.exports = api;
 else api.attach(root.document);
})(typeof window !== 'undefined' ? window : globalThis, function () {
 'use strict';
 const MAX = 1e12, TOTAL_MAX = 1e15;
 function parseNumber(raw, max = MAX, integer = false) {
  const s = String(raw).trim().replace(/[\u00a0\u202f]/g, ' ');
  if (!s) throw Error('empty');
  // Decimal comma OR dot; spaces only in strict three-digit thousands groups.
  if (!/^(?:\d+|\d{1,3}(?: \d{3})+)(?:[.,]\d{1,6})?$/.test(s)) throw Error('number');
  const n = Number(s.replace(/ /g, '').replace(',', '.'));
  if (!Number.isFinite(n) || n < 0 || n > max || (integer && !Number.isInteger(n))) throw Error('range');
  return n;
 }
 const bounded = n => { if (!Number.isFinite(n) || n > TOTAL_MAX || n < 0) throw Error('overflow'); return n; };
 function calculate(service, rows) {
  if (!rows.length || rows.length > 20) throw Error('rows');
  if (service === 'influencer-marketing') {
   let cost = 0, views = 0;
   for (const r of rows) { cost = bounded(cost + parseNumber(r.cost)); views = bounded(views + parseNumber(r.views)); }
   return {cost, views, cpm: views ? bounded(cost / views * 1000) : null};
  }
  if (service === 'telegram-marketing') {
   if (rows.length !== 1) throw Error('rows');
   const r = rows[0], budget = parseNumber(r.budget), rate = parseNumber(r.rate), cost = parseNumber(r.cost), views = parseNumber(r.views);
   if (rate === 0) throw Error('zeroCPM');
   return {budget, adsViews: bounded(budget / rate * 1000), directCost: cost, directViews: views, directCPM: views ? bounded(cost / views * 1000) : null};
  }
  if (service === 'outdoor-advertising') {
   let placement = 0, production = 0, extras = 0;
   for (const r of rows) {
    const count = parseNumber(r.count, 10000, true), periods = parseNumber(r.periods, 10000, true), rate = parseNumber(r.rate);
    placement = bounded(placement + bounded(count * periods * rate));
    production = bounded(production + parseNumber(r.production)); extras = bounded(extras + parseNumber(r.extras));
   }
   return {placement, production, extras, total: bounded(placement + production + extras)};
  }
  throw Error('service');
 }
 const copy = {
  ru: {
   empty: 'Введите свои значения и нажмите «Рассчитать». Пустое поле не равно нулю.',
   invalid: 'Проверьте поля: нужны неотрицательные числа до 1 000 000 000 000, не более 6 знаков после запятой. Слишком большой итог также отклоняется.', invalidOutdoor: ' Количество мест и периодов: целые числа до 10 000.', invalidTelegram: ' CPM официального Ads должен быть больше нуля.',
   stale: 'Значения изменены. Рассчитайте заново.',
   zero: 'не рассчитывается: просмотры равны нулю',
   labels: {cost: 'Общая стоимость, UZS', views: 'Сумма прогнозных просмотров', cpm: 'Расчетный CPM, UZS / 1000 просмотров', budget: 'Бюджет Ads, UZS', adsViews: 'Прогноз показов Ads по введенному CPM', directCost: 'Прямое размещение, UZS', directViews: 'Прогноз просмотров прямого размещения', directCPM: 'CPM прямого размещения, UZS / 1000 просмотров', placement: 'Размещение, UZS', production: 'Производство, UZS', extras: 'Прочие расходы, UZS', total: 'Итого, UZS'},
   remove: 'Удалить строку', row: 'Позиция', limit: 'Можно добавить до 20 позиций.',
   ready: 'Бриф собран только на этом устройстве. Проверьте текст перед отправкой.', copied: 'Текст скопирован. Он никуда не отправлен.',
   failed: 'Копирование недоступно. Текст выделен: скопируйте его вручную.', downloaded: 'Текстовый файл подготовлен на этом устройстве.',
   heading: 'БРИФ · ПЛАНИРОВАНИЕ', unanswered: 'не указано', checks: 'Проверки перед согласованием', yes: 'проверено', no: 'нужно проверить', assumptions: 'Исходные значения пользователя (UZS; прогнозы, не результаты)', result: 'Расчет по введенным значениям', noResult: 'Расчет не выполнен или требует обновления.', note: 'Плановый расчет, не коммерческое предложение. Просмотры и показы не равны уникальному охвату. Условия и доступность нужно согласовать отдельно.'
  },
  uz: {
   empty: "O'z qiymatlaringizni kiriting va «Hisoblash»ni bosing. Bo'sh maydon nolga teng emas.",
   invalid: "Maydonlarni tekshiring: 0 dan 1 000 000 000 000 gacha son, verguldan keyin ko'pi bilan 6 raqam. Juda katta yakuniy summa ham qabul qilinmaydi.", invalidOutdoor: " Joylar va davrlar soni butun, 10 000 gacha bo'lsin.", invalidTelegram: " Rasmiy Ads CPM noldan katta bo'lishi kerak.",
   stale: "Qiymatlar o'zgardi. Qayta hisoblang.", zero: "hisoblanmaydi: ko'rishlar soni nol",
   labels: {cost: 'Jami xarajat, UZS', views: "Taxminiy ko'rishlar yig'indisi", cpm: "Hisoblangan CPM, UZS / 1000 ko'rish", budget: 'Ads budjeti, UZS', adsViews: 'Kiritilgan CPM asosida taxminiy Ads namoyishlari', directCost: "Bevosita joylashtirish, UZS", directViews: "Bevosita joylashtirishning taxminiy ko'rishlari", directCPM: "Bevosita joylashtirish CPM, UZS / 1000 ko'rish", placement: 'Joylashtirish, UZS', production: 'Tayyorlash, UZS', extras: 'Boshqa xarajatlar, UZS', total: 'Jami, UZS'},
   remove: "Qatorni o'chirish", row: 'Pozitsiya', limit: "Ko'pi bilan 20 pozitsiya qo'shish mumkin.",
   ready: "Brif faqat shu qurilmada tuzildi. Yuborishdan oldin matnni tekshiring.", copied: "Matn nusxalandi. U hech qayerga yuborilmadi.",
   failed: "Nusxalab bo'lmadi. Matn belgilandi: uni o'zingiz nusxalang.", downloaded: "Matnli fayl shu qurilmada tayyorlandi.",
   heading: 'BRIF · REJALASHTIRISH', unanswered: "ko'rsatilmagan", checks: 'Kelishishdan oldingi tekshiruvlar', yes: 'tekshirildi', no: 'tekshirish kerak', assumptions: "Siz kiritgan qiymatlar (UZS; taxmin, natija emas)", result: 'Kiritilgan qiymatlar asosidagi hisob', noResult: "Hisob bajarilmadi yoki uni yangilash kerak.", note: "Bu rejalashtirish hisobi, tijoriy taklif emas. Ko'rishlar va namoyishlar noyob qamrovga teng emas. Shartlar va mavjud imkoniyatlar alohida kelishiladi."
  }
 };
 function briefText({locale, city, service, answers, checks, assumptions, result}) {
  const t = copy[locale];
  return [t.heading, city + ' · ' + service, '', ...answers.flatMap(a => [a.prompt, a.value.trim() || t.unanswered, '']), t.checks, ...checks.map(c => '[' + (c.checked ? 'x' : ' ') + '] ' + c.label + ': ' + (c.checked ? t.yes : t.no)), '', t.assumptions, ...assumptions, '', t.result, result || t.noResult, '', t.note].join('\n');
 }
 function attach(document) {
  const planner = document.querySelector('[data-planner]');
  if (!planner) return;
  const locale = document.documentElement.lang === 'uz' ? 'uz' : 'ru', t = copy[locale], service = planner.dataset.planner;
  const rows = planner.querySelector('[data-rows]'), result = planner.querySelector('[data-result]'), status = planner.querySelector('[data-state]');
  const brief = document.querySelector('[data-brief]'), preview = brief.querySelector('[data-preview]'), briefStatus = brief.querySelector('[data-brief-state]');
  let latest = '';
  const buttons = [...brief.querySelectorAll('[data-copy],[data-download]')];
  const invalidateBrief = () => { preview.value = ''; buttons.forEach(b => { b.disabled = true; }); briefStatus.textContent = ''; };
  const stale = () => { latest = ''; result.textContent = ''; status.textContent = t.stale; status.dataset.state = 'empty'; invalidateBrief(); };
  function renumber() {
   [...rows.children].forEach((row, i) => {
    row.querySelector('[data-row-name]').textContent = t.row + ' ' + (i + 1);
    const remove = row.querySelector('[data-remove]');
    if (remove) remove.disabled = rows.children.length === 1;
   });
  }
  planner.addEventListener('input', e => { e.target.removeAttribute('aria-invalid'); stale(); });
  planner.addEventListener('click', e => {
   const action = e.target.closest('button'); if (!action) return;
   if (action.hasAttribute('data-add')) {
    if (rows.children.length >= 20) { status.textContent = t.limit; return; }
    const row = rows.children[0].cloneNode(true);
    row.querySelectorAll('input').forEach(input => { input.value = ''; input.removeAttribute('aria-invalid'); });
    rows.append(row); renumber(); stale(); row.querySelector('input').focus();
   }
   if (action.hasAttribute('data-remove') && rows.children.length > 1) {
    action.closest('[data-row]').remove(); renumber(); stale(); rows.querySelector('input').focus();
   }
   if (action.hasAttribute('data-reset')) {
    while (rows.children.length > 1) rows.lastElementChild.remove();
    planner.querySelectorAll('input').forEach(input => { input.value = ''; input.removeAttribute('aria-invalid'); });
    renumber(); latest = ''; result.textContent = ''; status.textContent = t.empty; status.dataset.state = 'empty'; invalidateBrief(); rows.querySelector('input').focus();
   }
   if (action.hasAttribute('data-calculate')) {
    try {
     let firstInvalid;
     const values = [...rows.children].map(row => Object.fromEntries([...row.querySelectorAll('input[data-field]')].map(input => {
      try { parseNumber(input.value, input.dataset.integer ? 10000 : MAX, !!input.dataset.integer); input.removeAttribute('aria-invalid'); }
      catch (_) { input.setAttribute('aria-invalid', 'true'); firstInvalid ||= input; }
      return [input.dataset.field, input.value];
     })));
     if (firstInvalid) { firstInvalid.focus(); throw Error('input'); }
     if (service === 'telegram-marketing' && parseNumber(values[0].rate) === 0) {
      const rateInput = rows.querySelector('[data-field="rate"]'); rateInput.setAttribute('aria-invalid', 'true'); rateInput.focus(); throw Error('zeroCPM');
     }
     const output = calculate(service, values);
     const format = n => new Intl.NumberFormat(locale === 'ru' ? 'ru-RU' : 'uz-UZ', {maximumFractionDigits: 2}).format(n);
     latest = Object.entries(output).map(([key, n]) => t.labels[key] + ': ' + (n === null ? t.zero : format(n))).join('\n');
     result.textContent = latest; status.textContent = t.note; status.dataset.state = 'calculated'; invalidateBrief();
    } catch (_) { latest = ''; result.textContent = ''; status.textContent = t.invalid + (service === 'outdoor-advertising' ? t.invalidOutdoor : service === 'telegram-marketing' ? t.invalidTelegram : ''); status.dataset.state = 'error'; invalidateBrief(); }
   }
  });
  function prepare() {
   preview.value = briefText({locale, city: brief.dataset.city, service: brief.dataset.service,
    answers: [...brief.querySelectorAll('[data-answer]')].map(input => ({prompt: input.dataset.prompt, value: input.value})),
    checks: [...brief.querySelectorAll('[data-check]')].map(input => ({label: input.dataset.label, checked: input.checked})),
    assumptions: [...rows.children].flatMap((row, i) => [t.row + ' ' + (i + 1), ...[...row.querySelectorAll('input')].map(input => input.dataset.label + ': ' + (input.value.trim() || t.unanswered))]), result: latest});
   buttons.forEach(b => { b.disabled = false; }); briefStatus.textContent = t.ready;
  }
  brief.addEventListener('input', invalidateBrief);
  brief.querySelector('[data-prepare]').addEventListener('click', prepare);
  brief.querySelector('[data-clear-brief]').addEventListener('click', () => {
   brief.querySelectorAll('[data-answer]').forEach(input => { input.value = ''; });
   brief.querySelectorAll('[data-check]').forEach(input => { input.checked = false; }); invalidateBrief();
  });
  brief.querySelector('[data-copy]').addEventListener('click', async () => {
   try { await document.defaultView.navigator.clipboard.writeText(preview.value); briefStatus.textContent = t.copied; }
   catch (_) { preview.focus(); preview.select(); briefStatus.textContent = t.failed; }
  });
  brief.querySelector('[data-download]').addEventListener('click', () => {
   const view = document.defaultView, url = view.URL.createObjectURL(new view.Blob([preview.value], {type: 'text/plain;charset=utf-8'}));
   const link = document.createElement('a'); link.href = url; link.download = 'muna-media-' + service + '-brief-' + locale + '.txt'; document.body.append(link); link.click(); link.remove();
   view.setTimeout(() => view.URL.revokeObjectURL(url), 1000); briefStatus.textContent = t.downloaded;
  });
  renumber(); status.textContent = t.empty;
  document.querySelectorAll('[data-enhanced-fieldset]').forEach(fieldset => { fieldset.disabled = false; });
  document.querySelectorAll('[data-tool-fallback]').forEach(x => { x.hidden = true; });
  buttons.forEach(b => { b.disabled = true; });
 }
 return {parseNumber, calculate, briefText, attach, copy};
});
