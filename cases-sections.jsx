// Muna Media — Cases Hub Sections

function CasesHero() {
  return (
    <section id="cases-hero" style={{paddingTop: 100, paddingBottom: 60, overflow: 'hidden'}}>
      <div className="blob-shape" style={{
        width: 400, height: 400, background: 'var(--accent)',
        top: -100, right: -100, opacity: .12, filter: 'blur(80px)'
      }} />
      <div className="container" style={{position: 'relative', zIndex: 1}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, marginBottom: 28, flexWrap: 'wrap'}}>
          <span className="pill solid"><span className="dot" /> Case Hub</span>
          <span className="mono" style={{color: 'var(--muted)'}}>Результаты и примеры работ</span>
        </div>
        <h1 className="display" style={{fontSize: 'clamp(44px, 7.5vw, 96px)', margin: '0 0 28px', maxWidth: 1150, lineHeight: 1.05}}>
          Кейсы и примеры работ | <span className="serif" style={{fontFamily: 'Instrument Serif', fontStyle: 'italic'}}>Muna Media</span>
        </h1>
        <p style={{fontSize: 22, lineHeight: 1.5, maxWidth: 840, margin: 0, color: 'var(--ink-soft)'}}>
          Подборка проектов Muna Media для международных и локальных брендов: запуск продуктов, промо, инфлюенсеры, наружная реклама и результативный маркетинг с привязкой к бизнес-метрикам.
        </p>
      </div>
    </section>
  );
}

function CasesGrid() {
  const cases = [
    {
      brand: 'Xiaomi',
      logo: '/assets/cases/logos/xiaomi.svg',
      glyph: 'Mi',
      tag: 'Запуск продукта',
      title: 'Кейс Xiaomi',
      desc: 'Полная маркетинговая поддержка официального представительства: ведение соцсетей, визуальный контент, коллаборации и презентация Xiaomi 13T в Узбекистане.',
      constraint: 'Локализация глобального бренда и выстраивание регулярного контента к запуску линейки 13T.',
      metrics: [['Соцсети', 'социальные сети'], ['13T', 'презентация линейки'], ['PUBG', 'коллаборация']],
      href: '/xiaomi',
      tags: ['Инфлюенсеры', 'Наружка', 'Ритейл']
    },
    {
      brand: 'UnionPay',
      logo: '/assets/cases/logos/unionpay.svg',
      glyph: 'UP',
      tag: 'Промо / Ритейл',
      title: 'Кейс UnionPay',
      desc: '6-месячная промо-акция для роста транзакций в системе HUMO: сайт, Telegram-бот, розничные точки, таргетированная реклама, инфлюенсеры и Telegram-маркетинг.',
      constraint: 'Многоэтапная механика оплаты через HUMO и необходимость объяснить правила акции онлайн и в ритейле.',
      metrics: [['6 мес', 'промо-кампания'], ['38', 'Telegram-каналов'], ['1.15M', 'охват публикаций']],
      href: '/unionpay',
      tags: ['Промо', 'Ритейл', 'Узнаваемость']
    },
    {
      brand: 'KoronaPay',
      logo: '/assets/cases/logos/koronapay.png',
      glyph: 'KP',
      tag: 'Финтех / Кейс',
      title: 'Кейс Золотая Корона',
      desc: 'Трехмесячная маркетинговая кампания по всему Узбекистану для роста переводов через приложение и преодоления дефицита доверия.',
      constraint: 'Высокий барьер доверия к денежным переводам и привычка аудитории к офлайну и локальным SuperApps.',
      metrics: [['344 762', 'просмотра'], ['4 918', 'взаимодействий'], ['2 486', 'кликов']],
      href: '/koronapay',
      tags: ['Финтех', 'Инфлюенсеры', 'Наружка']
    },
    {
      brand: 'MIRATORG',
      logo: '/assets/cases/logos/miratorg.svg',
      glyph: 'MT',
      tag: 'Ритейл / Шоурум',
      title: 'Кейс MIRATORG Signature',
      desc: 'Запуск флагманского шоурума в Ташкенте с 5 фуд- и лайфстайл-блогерами на русском и узбекском языках с нативными видеорецептами.',
      constraint: 'Вывод нового флагманского шоурума на двуязычную аудиторию Ташкента без готовой локальной привычки.',
      metrics: [['690 422', 'просмотров у блогеров'], ['10 524', 'взаимодействий'], ['2 103', 'кликов по интеграциям']],
      href: '/#contact',
      tags: ['Фуд-блогеры', 'UGC', 'Ритейл']
    },
    {
      brand: 'SalamPay',
      logo: '/assets/cases/logos/salampay.webp',
      glyph: 'SP',
      tag: 'Финтех / Амбассадор',
      title: 'Кейс SalamPay',
      desc: 'Вывод мобильного приложения денежных переводов: амбассадорство Хабиба Нурмагомедова и Eagles MMA, YouTube-интеграции, таргет и Telegram.',
      constraint: 'Запуск нового финтех-приложения при высоком пороге доверия аудитории к сервисам переводов.',
      metrics: [['27M+', 'общий охват'], ['430K+', 'скачиваний'], ['YouTube', 'спонсорские выходы']],
      href: '/#contact',
      tags: ['Амбассадоры', 'Финтех', 'Мобильное приложение']
    },
    {
      brand: 'Unistream',
      logo: '/assets/cases/logos/unistream.png',
      glyph: 'US',
      tag: 'Финтех / 5 городов',
      title: 'Кейс Юнистрим',
      desc: 'Синхронизация узбекоязычных YouTube-интеграций с уличными LED-экранами и вокзальными баннерами в 5 городах Узбекистана.',
      constraint: 'Охват пяти городов Узбекистана и синхронизация узбекоязычного YouTube с региональной наружкой.',
      metrics: [['1 542 450', 'просмотров у блогеров'], ['14', 'LED-экранов по стране'], ['8', 'баннеров на вокзалах']],
      href: '/#contact',
      tags: ['YouTube', 'Наружка', 'Финтех']
    },
    {
      brand: 'Huawei',
      logo: '/assets/cases/logos/huawei.svg',
      glyph: 'HW',
      tag: 'Гаджеты / Performance',
      title: 'Кейс Huawei Band 6',
      desc: 'Запуск фитнес-трекера через лидеров мнений и мультиканальный performance-баинг в Google Search, GDN, YouTube и Meta.',
      constraint: 'Одновременный вывод носимого устройства через блогеров и мультиканальный performance под единый KPI.',
      metrics: [['459 344', 'просмотров у блогеров'], ['3 485', 'кликов от блогеров'], ['234,8%', 'среднее выполнение KPI']],
      href: '/#contact',
      tags: ['Инфлюенсеры', 'Google Ads', 'Электроника']
    },
    {
      brand: 'Kabrita',
      logo: '/assets/cases/logos/kabrita.webp',
      glyph: 'KB',
      tag: 'FMCG / Telegram',
      title: 'Кейс Kabrita',
      desc: 'Точечные посевы в 20 проверенных Telegram-каналах для мам и семей Узбекистана с отбором по качеству аудитории.',
      constraint: 'Чувствительная семейная категория и риск некачественной аудитории без ручной проверки каналов.',
      metrics: [['20', 'тематических каналов'], ['235K+', 'совокупная аудитория'], ['100%', 'проверка каналов']],
      href: '/#contact',
      tags: ['Telegram', 'Посевы', 'FMCG']
    },
    {
      brand: 'Uzbekistan Airways',
      logo: '/assets/cases/logos/uzairways.webp',
      glyph: 'HY',
      tag: 'Авиа / Срочный PR',
      title: 'Кейс Uzbekistan Airways',
      desc: 'Оперативное размещение стратегической новости о сделке с SITA Mission Watch в 3 крупнейших деловых и новостных Telegram-каналах.',
      constraint: 'Сжатое 24-часовое окно публикации корпоративной новости и строгие требования к точности формулировок.',
      metrics: [['3', 'крупных канала'], ['180K+', 'аудитория охвачена'], ['24ч', 'оперативный запуск']],
      href: '/#contact',
      tags: ['Telegram', 'Корпоративный PR', 'Авиация']
    },
    {
      brand: 'Open Card',
      logo: '/assets/cases/logos/open-card.webp',
      glyph: 'OC',
      tag: 'Финтех / UGC + Поиск',
      title: 'Кейс Open Card',
      desc: 'Серия коротких видео-Reels на русском и узбекском языках и поисковый трафик Google Ads по запросам сервисов рассрочки.',
      constraint: 'Высокая конкуренция в сегменте рассрочки и необходимость двуязычной коммуникации в Reels и поиске.',
      metrics: [['UZ + RU', 'двуязычные Reels'], ['Google Ads', 'поисковый спрос'], ['BNPL', 'сегмент рассрочки']],
      href: '/#contact',
      tags: ['UGC', 'Reels', 'Контекстная реклама']
    },
    {
      brand: 'NL International',
      logo: '/assets/cases/logos/nl-international.webp',
      glyph: 'NL',
      tag: 'Ритейл / Локализация',
      title: 'Кейс NL International',
      desc: 'От аудита присутствия до системного ведения Instagram и визуальной сетки бренда на узбекском языке на горизонте более двух лет.',
      constraint: 'Отсутствие системной узбекоязычной контентной и визуальной базы на старте долгосрочного ведения.',
      metrics: [['UZ + RU', 'локализация контента'], ['2+ года', 'сопровождение бренда'], ['SMM', 'регулярный контент']],
      href: '/#contact',
      tags: ['SMM', 'Локализация', 'Ритейл']
    },
    {
      brand: 'Yandex Eats',
      logo: '/assets/cases/logos/yandex-eats.svg',
      glyph: 'YE',
      tag: 'Доставка / Промо СНГ',
      title: 'Кейс Яндекс Еда',
      desc: 'Юридическое сопровождение промо-акции в Узбекистане и Казахстане, закупка призов и проведение 8 прямых эфиров с розыгрышами.',
      constraint: 'Юридический комплаенс промо-акции сразу в двух странах СНГ и прозрачное проведение розыгрышей в эфире.',
      metrics: [['888 239', 'заказов за акцию'], ['8', 'прямых эфиров'], ['79', 'победителей']],
      href: '/#contact',
      tags: ['Промо', 'Прямые эфиры', 'Юридика СНГ']
    },
    {
      brand: 'Yadea',
      logo: '/assets/cases/logos/yadea.svg',
      glyph: 'YD',
      tag: 'Электротранспорт / OOH',
      title: 'Кейс Yadea',
      desc: 'Наружные размещения на трафиковых перекрёстках в Самарканде и Коканде под открытие новых шоурумов электротранспорта.',
      constraint: 'Региональная география за пределами Ташкента и жёсткая привязка монтажа к открытию шоурумов.',
      metrics: [['2 города', 'Самарканд и Коканд'], ['OOH', 'трафиковые перекрёстки'], ['Запуск', 'поддержка открытий']],
      href: '/#contact',
      tags: ['Наружка', 'Регионы', 'Авто и мото']
    },
    {
      brand: 'UniSat (UNICEF)',
      logo: '/assets/cases/logos/unicef.png',
      glyph: 'UN',
      tag: 'Видеопродакшн / STEM',
      title: 'Кейс UniSat (UNICEF)',
      desc: 'Полный цикл видеопродакшна для образовательной STEM-программы: сценарий, съёмка на кинокамеры, цветокоррекция и звук.',
      constraint: 'Соблюдение стандартов международной образовательной программы и полный цикл кинопродакшна в едином сроке.',
      metrics: [['Полный цикл', 'сценарий и монтаж'], ['Киносъёмка', 'продакшн под ключ'], ['UNICEF', 'программа UniSat']],
      href: '/#contact',
      tags: ['Видеопродакшн', 'Образование', 'Под ключ']
    },
    {
      brand: 'Jōja',
      logo: '/assets/cases/logos/joja.svg',
      glyph: 'JJ',
      tag: 'HoReCa / BTL-дегустация',
      title: 'Кейс Jōja',
      desc: 'Вывод нового бренда на семейную аудиторию Ташкента через живую горячую дегустацию и фирменный стенд на фестивале еды.',
      constraint: 'Вывод незнакомого HoReCa-бренда в плотной конкурентной среде городского фестиваля еды.',
      metrics: [['BTL', 'стенд на фестивале'], ['Дегустация', 'горячая подача'], ['Ташкент', 'семейная аудитория']],
      href: '/#contact',
      tags: ['BTL', 'Ивенты', 'HoReCa']
    }
  ];

  return (
    <section id="case-list" style={{background: 'var(--bg-2)', borderTop: '1.5px solid var(--ink)', borderBottom: '1.5px solid var(--ink)'}}>
      <div className="container">
        <div className="sec-head">
          <div>
            <div className="sec-eyebrow">
              <span className="pill"><span className="dot" /> 01 — Кейсы</span>
            </div>
            <h2 className="display sec-title" style={{margin: 0}}>Хаб кейсов</h2>
          </div>
          <p style={{maxWidth: 460, color: 'var(--ink-soft)', margin: 0}}>
            Детальные разборы доступны для Xiaomi, UnionPay и KoronaPay, а также ещё 12 подтверждённых проектов для брендов в Узбекистане и СНГ.
          </p>
        </div>

        <div className="grid-3" style={{gap: 28}}>
          {cases.map((item, idx) => (
            <article key={idx} className="card" style={{padding: 32, display: 'flex', flexDirection: 'column', gap: 18, minHeight: 440}}>
              <div style={{display: 'flex', justifyContent: 'space-between', gap: 16, alignItems: 'center'}}>
                <div style={{display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: '#ffffff', border: '1.5px solid var(--ink)', borderRadius: 12, padding: '8px 14px', height: 48, minWidth: 88, maxWidth: 176}}>
                  <img
                    src={item.logo}
                    alt={`${item.brand} logo`}
                    loading="eager"
                    decoding="sync"
                    style={{height: 28, width: 'auto', maxWidth: 144, objectFit: 'contain', display: 'block'}}
                  />
                </div>
                <span className="mono" style={{color: 'var(--muted)', textAlign: 'right'}}>{item.tag}</span>
              </div>
              <h3 className="display" style={{fontSize: 28, margin: 0}}>{item.title}</h3>
              <p style={{margin: 0, color: 'var(--ink-soft)', fontSize: 16, lineHeight: 1.6}}>{item.desc}</p>
              <div style={{background: 'var(--bg-2)', border: '1.5px solid var(--ink)', borderRadius: 12, padding: '10px 12px'}}>
                <div className="mono" style={{fontSize: 10, color: 'var(--muted)', marginBottom: 4}}>Сложность / ограничение на старте</div>
                <div style={{fontSize: 13, lineHeight: 1.45, color: 'var(--ink)'}}>{item.constraint}</div>
              </div>
              <div style={{display: 'flex', gap: 8, flexWrap: 'wrap'}}>
                {item.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
              </div>
              <div className="cases-list-metrics" style={{display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 0, borderTop: '1.5px solid var(--ink)', paddingTop: 18, marginTop: 'auto'}}>
                {item.metrics.map(([n, label], i) => (
                  <div key={i} style={{paddingRight: 10, paddingLeft: i > 0 ? 10 : 0, borderRight: i < 2 ? '1px dashed var(--ink)' : 'none'}}>
                    <div className="num-big" style={{fontSize: 24, color: 'var(--accent)', lineHeight: 1.1}}>{n}</div>
                    <div className="mono" style={{fontSize: 10, color: 'var(--muted)', marginTop: 8}}>{label}</div>
                  </div>
                ))}
              </div>
              <a
                href={item.href}
                className={item.href === '/#contact' ? 'btn ghost' : 'btn lime'}
                style={{justifyContent: 'center'}}
              >
                {item.href === '/#contact' ? 'Обсудить похожий кейс' : 'Открыть кейс'}
                <span className="arrow">→</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CasesCTA() {
  return (
    <section id="cases-cta" style={{paddingBottom: 60}}>
      <div className="container">
        <div className="card" style={{padding: 'clamp(40px, 6vw, 72px)', background: 'var(--ink)', color: 'var(--bg)', textAlign: 'center'}}>
          <h2 className="display" style={{fontSize: 'clamp(36px, 5vw, 64px)', margin: '0 0 20px', color: 'var(--bg)'}}>
            Хотите такой же разбор для вашего бренда?
          </h2>
          <p style={{margin: '0 auto 28px', maxWidth: 720, color: 'rgba(255,255,255,.78)', fontSize: 18}}>
            Оставьте заявку, и мы подготовим сценарий выхода на рынок Узбекистана с прогнозом стоимости привлечения, ценности клиента и репутационных рисков.
          </p>
          <a href="/#contact" className="btn lime" style={{background: 'var(--accent)', color: 'var(--bg)'}}>
            Запустить проект
            <span className="arrow">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return <MunaFooter />;
}

Object.assign(window, { CasesHero, CasesGrid, CasesCTA, Footer });
