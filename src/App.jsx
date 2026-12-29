import React, { useEffect, useRef, useState } from 'react'

const specialties = [
  ['Онкология', '/uslugi/konsultatsii-i-lechenie/onkologiya/'],
  ['Урология и андрология', '/uslugi/konsultatsii-i-lechenie/urologiya-i-andrologiya/'],
  ['Акушерство и гинекология', '/uslugi/konsultatsii-i-lechenie/akusherstvo-ginekologiya/'],
  ['Дерматология и венерология', '/uslugi/konsultatsii-i-lechenie/dermatologiya-i-venerologiya/'],
  ['Кардиология', '/uslugi/konsultatsii-i-lechenie/kardiologiya/'],
  ['Флебология', '/uslugi/konsultatsii-i-lechenie/flebologiya/'],
]

const promos = [
  {
    label: 'Трихология',
    title: 'Консультация трихолога и цифровая трихоскопия',
    price: '4 500 ₽',
    oldPrice: null,
    href: 'https://verona-med.ru/sale/konsultatsiya-trikhologa-tsifrovaya-trikhoskopiya-kozhi-golovy-22-za-4500-r/',
    external: true,
  },
  {
    label: 'Маммология',
    title: 'Консультация маммолога-онколога и УЗИ',
    price: '5 000 ₽',
    oldPrice: '6 500 ₽',
    href: '/aktsii/konsultatsiya-mammologa-onkologa-uzi/',
    external: false,
  },
  {
    label: 'Гинекология',
    title: 'Консультация гинеколога и УЗИ органов малого таза',
    price: '4 600 ₽',
    oldPrice: null,
    href: 'https://verona-med.ru/sale/konsultatsiya-ginekologa-uzi-organov-malogo-taza-4600r/',
    external: true,
  },
]

const doctors = [
  ['Шмелев Алексей Юрьевич', 'Врач-онколог (химиотерапевт), уролог, онколог-уролог. Главный исследователь КИ.', '/vrachi/shmelev/', '/assets/doctor-0.png'],
  ['Тецкий Руслан Владимирович', 'Акушерство и гинекология. УЗИ в гинекологии.', '/vrachi/tetskiy-ruslan-vladimirovich/', '/assets/doctor-3.png'],
  ['Сыропятов Виктор Александрович', 'Дерматовенерология. Онкодерматология. Трихология.', '/vrachi/syropyatov-viktor-aleksandrovich/', '/assets/doctor-5.png'],
  ['Хусаинов Руслан Халилович', 'Терапия. Ультразвуковая диагностика. Главный исследователь КИ.', '/vrachi/khusainov/', '/assets/doctor-1.png'],
]

const patientCards = [
  ['Подготовка к приёму', 'Что взять с собой и как уточнить подготовку к обследованию.', '/patsientam/podgotovka/'],
  ['Частые вопросы', 'Запись, результаты обследований и повторное посещение.', '/patsientam/voprosy/'],
  ['Блог о здоровье', 'Материалы врачей о здоровье и медицинской помощи.', '/patsientam/stati/'],
]

const articles = [
  ['Планирование семьи', 'Планирование беременности: что нужно сделать будущим родителям', 'https://verona-med.ru/blog/planirovanie-beremennosti-chto-nuzhno-sdelat-budushchim-roditelyam/'],
  ['Здоровье кожи', 'Акне: как изменились подходы к лечению за последние 20 лет', 'https://verona-med.ru/blog/akne-kak-izmenilis-podkhody-k-lecheniyu-za-poslednie-20-let/'],
  ['Неврология', 'Головная боль: виды, причины, диагностика', 'https://verona-med.ru/blog/golovnaya-bol-vidy-prichiny-diagnostika/'],
]

const news = [
  ['2026-07-01', '1 июля 2026', 'Травматология', 'Биоимплантация сустава в «ВеронаМед»', 'Материал клиники о методике биоимплантации и консультации травматолога-ортопеда.', '/o-klinike/novosti/lechim-tyazhelyy-formy-artroza-bioimplant-vmesto-endoprotezirovaniya/', false],
  ['2026-05-01', '1 мая 2026', 'Диагностика', 'Фьюжен-биопсия простаты в клинике', 'В «ВеронаМед» проводят биопсию с совмещением данных МРТ и ультразвукового исследования.', 'https://verona-med.ru/news/fyuzhen-biopsiya-prostaty-v-klinike-veronamed-innovatsionnaya-diagnostika/', true],
  ['2025-12-05', '5 декабря 2025', 'Клинические исследования', 'Исследование пембролизумаба при раке лёгкого', 'Сообщение о запуске исследования. Текущий статус набора уточняйте у исследовательской команды.', 'https://verona-med.ru/news/veronamed-zapuskaet-unikalnoe-klinicheskoe-issledovanie-pembrolizumaba-dlya-lecheniya-raka-lyegkogo/', true],
]

function Brand({ className = 'vm-brand' }) {
  return (
    <a className={className} href="/" aria-label="ВеронаМед — главная">
      <b aria-hidden="true">+</b>
      <span>Верона<em>Мед</em><small>Медицинский центр</small></span>
    </a>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const headerRef = useRef(null)
  const menuRef = useRef(null)
  const toggleRef = useRef(null)

  useEffect(() => {
    const onDocumentClick = (event) => {
      if (!headerRef.current?.contains(event.target)) {
        setMenuOpen(false)
        if (menuRef.current) menuRef.current.open = false
      }
    }
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return
      if (menuRef.current?.open) {
        menuRef.current.open = false
        menuRef.current.querySelector('summary')?.focus()
      } else if (toggleRef.current?.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false)
        toggleRef.current.focus()
      }
    }
    const media = window.matchMedia('(min-width: 681px)')
    const onMediaChange = (event) => {
      if (event.matches) setMenuOpen(false)
    }
    document.addEventListener('click', onDocumentClick)
    document.addEventListener('keydown', onKeyDown)
    media.addEventListener('change', onMediaChange)
    return () => {
      document.removeEventListener('click', onDocumentClick)
      document.removeEventListener('keydown', onKeyDown)
      media.removeEventListener('change', onMediaChange)
    }
  }, [])

  const closeAll = () => {
    setMenuOpen(false)
    if (menuRef.current) menuRef.current.open = false
  }

  return <>
    <a className="vm-skip" href="#main">Перейти к содержанию</a>
    <header className="vm-header" ref={headerRef}>
      <div className="wrap vm-top">
        <Brand />
        <div className="vm-location">Санкт-Петербург<span>Северный проспект, 18/1</span></div>
        <div className="vm-hours">Ежедневно<span>08:00–21:00</span></div>
        <a className="vm-telephone" href="tel:+78122230610">+7 (812) 223-06-10</a>
        <a href="https://verona-med.ru/test/rnova.php" className="vm-button" target="_blank" rel="noopener">Записаться на приём</a>
        <button
          className="vm-mobile-toggle"
          ref={toggleRef}
          aria-controls="vm-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
          onClick={() => setMenuOpen((open) => !open)}
        >{menuOpen ? '×' : '☰'}</button>
      </div>
      <nav id="vm-navigation" className={`wrap vm-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Основная навигация">
        <details className="vm-menu" ref={menuRef}>
          <summary>Услуги</summary>
          <div className="vm-mega">
            <div className="wrap vm-mega-grid">
              <div>
                <strong>Консультации и лечение</strong>
                <a href="/uslugi/konsultatsii-i-lechenie/onkologiya/" onClick={closeAll}>Онкология</a>
                <a href="/uslugi/konsultatsii-i-lechenie/urologiya-i-andrologiya/" onClick={closeAll}>Урология и андрология</a>
                <a href="/uslugi/konsultatsii-i-lechenie/akusherstvo-ginekologiya/" onClick={closeAll}>Акушерство и гинекология</a>
                <a href="/uslugi/konsultatsii-i-lechenie/dermatologiya-i-venerologiya/" onClick={closeAll}>Дерматология и венерология</a>
                <a href="/uslugi/konsultatsii-i-lechenie/kardiologiya/" onClick={closeAll}>Кардиология</a>
                <a href="/uslugi/konsultatsii-i-lechenie/flebologiya/" onClick={closeAll}>Флебология</a>
                <a href="/uslugi/konsultatsii-i-lechenie/" onClick={closeAll}>Все специальности →</a>
              </div>
              <div>
                <strong>Диагностика и процедуры</strong>
                <a href="/uslugi/diagnostika/" onClick={closeAll}>Диагностика</a>
                <a href="/uslugi/analizy/" onClick={closeAll}>Анализы</a>
                <a href="/uslugi/dnevnoy-statsionar/" onClick={closeAll}>Дневной стационар</a>
                <a href="/uslugi/spravki/" onClick={closeAll}>Медицинские справки</a>
                <a href="/uslugi/" onClick={closeAll}>Все услуги →</a>
              </div>
              <div>
                <strong>Подготовьтесь к визиту</strong>
                <p>Что взять с собой, как подготовиться к обследованию и где узнать стоимость.</p>
                <a href="/patsientam/podgotovka/" onClick={closeAll}>Подготовка к приёму</a>
                <a href="/tseny/" onClick={closeAll}>Цены на услуги</a>
                <a href="/kontakty/" onClick={closeAll}>Как нас найти</a>
              </div>
            </div>
          </div>
        </details>
        <a href="/vrachi/" onClick={closeAll}>Врачи</a>
        <a href="/tseny/" onClick={closeAll}>Цены</a>
        <a href="/aktsii/" onClick={closeAll}>Акции</a>
        <a href="/klinicheskie-issledovaniya/" onClick={closeAll}>Клинические исследования</a>
        <a href="/o-klinike/" onClick={closeAll}>О клинике</a>
        <a href="/patsientam/" onClick={closeAll}>Пациентам</a>
        <a href="/kontakty/" onClick={closeAll}>Контакты</a>
      </nav>
    </header>
    <main id="main">
      <section className="wrap vm-home-hero">
        <div>
          <p className="vm-eyebrow">ВЕРОНАМЕД · САНКТ-ПЕТЕРБУРГ</p>
          <h1>Ваша клиника<br/><em>на Северном.</em></h1>
          <p className="lead">Консультации врачей, диагностика и лечение. Поможем выбрать специалиста и разобраться в следующих шагах.</p>
          <div className="vm-actions">
            <a href="/vrachi/" className="vm-button">Выбрать врача</a>
            <a href="/uslugi/" className="vm-button outline">Найти услугу</a>
          </div>
        </div>
        <div className="vm-hero-image">
          <img src="/assets/clinic.jpg" alt="Врач беседует с пациенткой" width="1400" height="600" fetchPriority="high"/>
          <div className="vm-image-note">
            <span>Северный проспект, 18/1<small>Принимаем ежедневно · 08:00–21:00</small></span>
            <a href="/kontakty/">↗</a>
          </div>
        </div>
      </section>

      <div className="wrap vm-quickbar">
        <a href="/tseny/"><span>Узнать стоимость<small>Цены на консультации и обследования</small></span><b aria-hidden="true">↗</b></a>
        <a href="/patsientam/podgotovka/"><span>Подготовиться к визиту<small>Документы, результаты и инструкции</small></span><b aria-hidden="true">↗</b></a>
        <a href="/kontakty/"><span>Связаться с клиникой<small>Телефон, адрес и время работы</small></span><b aria-hidden="true">↗</b></a>
      </div>

      <section className="wrap vm-section">
        <div className="vm-section-heading">
          <div>
            <p className="vm-eyebrow">ЧЕМ МЫ МОЖЕМ ПОМОЧЬ</p>
            <h2>Услуги без сложного поиска</h2>
          </div>
          <a href="/uslugi/" className="vm-text-link">Все услуги <span aria-hidden="true">↗</span></a>
        </div>
        <div className="vm-services-grid">
          <article className="vm-service-card featured">
            <span>01 / ПРИЁМ ВРАЧА</span>
            <h3>Консультации и лечение</h3>
            <ul>
              {specialties.map(([name, url]) => (
                <li key={name}><a href={url}>{name} <span aria-hidden="true">↗</span></a></li>
              ))}
            </ul>
            <a href="/uslugi/konsultatsii-i-lechenie/" className="vm-text-link">Все специальности <span aria-hidden="true">↗</span></a>
          </article>
          <article className="vm-service-card">
            <span>02</span>
            <h3>Диагностика</h3>
            <p>УЗИ, функциональные исследования, эндоскопия и биопсии.</p>
            <a href="/uslugi/diagnostika/" className="vm-text-link">Подробнее <span aria-hidden="true">↗</span></a>
          </article>
          <article className="vm-service-card">
            <span>03</span>
            <h3>Анализы</h3>
            <p>Лабораторные исследования и подготовка к сдаче.</p>
            <a href="/uslugi/analizy/" className="vm-text-link">Подробнее <span aria-hidden="true">↗</span></a>
          </article>
          <article className="vm-service-card">
            <span>04</span>
            <h3>Дневной стационар</h3>
            <p>Лечение и процедуры по назначению врача.</p>
            <a href="/uslugi/dnevnoy-statsionar/" className="vm-text-link">Подробнее <span aria-hidden="true">↗</span></a>
          </article>
          <article className="vm-service-card">
            <span>05</span>
            <h3>Медицинские справки</h3>
            <p>Оформление медицинских документов по результатам осмотра.</p>
            <a href="/uslugi/spravki/" className="vm-text-link">Подробнее <span aria-hidden="true">↗</span></a>
          </article>
        </div>
      </section>

      <section className="wrap vm-band">
        <div>
          <p className="vm-eyebrow">КЛИНИЧЕСКИЕ ИССЛЕДОВАНИЯ</p>
          <h2>Новые возможности.<br/>Осознанное решение.</h2>
          <p>Узнайте, как устроено участие в исследовании, и обсудите свой случай с нашей командой.</p>
        </div>
        <div className="vm-band-links">
          <a href="/klinicheskie-issledovaniya/">Пациентам <span aria-hidden="true">↗</span></a>
          <a href="/klinicheskie-issledovaniya/vracham/">Направляющим врачам <span aria-hidden="true">↗</span></a>
          <a href="/klinicheskie-issledovaniya/sponsoram/">Спонсорам и CRO <span aria-hidden="true">↗</span></a>
        </div>
      </section>

      <section className="wrap vm-section" id="aktsii">
        <div className="vm-section-heading">
          <div>
            <p className="vm-eyebrow">СПЕЦИАЛЬНЫЕ ПРЕДЛОЖЕНИЯ</p>
            <h2>Акции на приём и диагностику</h2>
          </div>
          <a href="/aktsii/" className="vm-text-link">Все акции <span aria-hidden="true">↗</span></a>
        </div>
        <div className="vm-promo-grid">
          {promos.map((promo) => (
            <article className="vm-promo-card" key={promo.title}>
              <span className="vm-content-label">{promo.label}</span>
              <h3>{promo.title}</h3>
              <p className="vm-promo-price">{promo.price}{promo.oldPrice && <> <s>{promo.oldPrice}</s></>}</p>
              <p className="vm-promo-date">До <time dateTime="2026-09-30">30 сентября 2026</time></p>
              <a
                href={promo.href}
                className="vm-text-link"
                {...(promo.external ? { target: '_blank', rel: 'noopener' } : {})}
              >Условия акции <span aria-hidden="true">↗</span></a>
            </article>
          ))}
        </div>
      </section>

      <section className="wrap vm-section">
        <div className="vm-section-heading">
          <div>
            <p className="vm-eyebrow">НАША КОМАНДА</p>
            <h2>Врачи, к которым можно обратиться</h2>
          </div>
          <a href="/vrachi/" className="vm-text-link">Все врачи <span aria-hidden="true">↗</span></a>
        </div>
        <div className="vm-doctor-grid home">
          {doctors.map(([name, role, url, photo]) => (
            <article className="vm-doctor-card" key={name}>
              <a href={url} className="vm-doctor-image">
                <img src={photo} alt={name} width="453" height="610" loading="lazy"/>
              </a>
              <div className="vm-doctor-content">
                <h3><a href={url}>{name}</a></h3>
                <p>{role}</p>
                <a href={url} className="vm-text-link">О враче и запись <span aria-hidden="true">↗</span></a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="vm-soft">
        <div className="wrap vm-section vm-about-home">
          <div>
            <p className="vm-eyebrow">О КЛИНИКЕ</p>
            <h2>Знакомство начинается<br/>с доверия.</h2>
            <p>«ВеронаМед» — многопрофильный медицинский центр в Санкт-Петербурге. В клинике работают врачи разных специальностей, доступны обследования, амбулаторное лечение и дневной стационар.</p>
            <a href="/o-klinike/" className="vm-text-link">Больше о клинике <span aria-hidden="true">↗</span></a>
            <div className="vm-features">
              <div>
                <strong>Рядом с пациентом</strong>
                <span>Приём, обследование и дальнейшее наблюдение</span>
              </div>
              <div>
                <strong>Понятная информация</strong>
                <span>Врачи, услуги, стоимость и подготовка к визиту</span>
              </div>
            </div>
          </div>
          <img src="/assets/research.jpg" alt="Обсуждение лечения с пациенткой" width="1400" height="800" loading="lazy"/>
        </div>
      </section>

      <section className="wrap vm-section">
        <div className="vm-section-heading">
          <div>
            <p className="vm-eyebrow">ПАЦИЕНТАМ</p>
            <h2>Всё необходимое перед визитом</h2>
          </div>
          <a href="/patsientam/" className="vm-text-link">Раздел для пациентов <span aria-hidden="true">↗</span></a>
        </div>
        <div className="vm-grid">
          {patientCards.map(([title, text, url]) => (
            <a href={url} className="vm-link-card" key={title}>
              <h3>{title} <span aria-hidden="true">↗</span></h3>
              <p>{text}</p>
            </a>
          ))}
        </div>
      </section>

      <section className="vm-soft">
        <div className="wrap vm-section">
          <div className="vm-section-heading">
            <div>
              <p className="vm-eyebrow">ПОНЯТНО О ЗДОРОВЬЕ</p>
              <h2>Блог о здоровье</h2>
            </div>
            <a href="/patsientam/stati/" className="vm-text-link">Все статьи <span aria-hidden="true">↗</span></a>
          </div>
          <div className="vm-article-grid">
            {articles.map(([label, title, href]) => (
              <a href={href} className="vm-article-card" key={title} target="_blank" rel="noopener">
                <span className="vm-content-label">{label}</span>
                <h3>{title}</h3>
                <span className="vm-article-action">Читать статью</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap vm-section">
        <div className="vm-section-heading">
          <div>
            <p className="vm-eyebrow">ЖИЗНЬ КЛИНИКИ</p>
            <h2>Новости «ВеронаМед»</h2>
          </div>
          <a href="/o-klinike/novosti/" className="vm-text-link">Все новости <span aria-hidden="true">↗</span></a>
        </div>
        <div className="vm-news-list">
          {news.map(([iso, dateLabel, label, title, text, href, external]) => (
            <article className="vm-news-row" key={title}>
              <time dateTime={iso}>{dateLabel}</time>
              <div>
                <span className="vm-content-label">{label}</span>
                <h3>
                  <a href={href} {...(external ? { target: '_blank', rel: 'noopener' } : {})}>{title}</a>
                </h3>
                <p>{text}</p>
              </div>
              <a href={href} className="vm-text-link" {...(external ? { target: '_blank', rel: 'noopener' } : {})}>Читать новость <span aria-hidden="true">↗</span></a>
            </article>
          ))}
        </div>
      </section>
    </main>

    <section className="wrap vm-contact-band">
      <div>
        <p className="vm-eyebrow">ПОМОЖЕМ СОРИЕНТИРОВАТЬСЯ</p>
        <h2>Не знаете, с чего начать?</h2>
        <p>Расскажите администратору, к какому врачу или на какое обследование хотите записаться.</p>
        <div className="vm-actions">
          <a href="https://verona-med.ru/test/rnova.php" className="vm-button" target="_blank" rel="noopener">Записаться на приём</a>
          <a href="/kontakty/" className="vm-text-link">Контакты <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div className="vm-contact-right">
        <a className="vm-big-phone" href="tel:+78122230610">+7 (812) 223-06-10</a>
        <small>Ежедневно, 08:00–21:00</small>
        <p>Санкт-Петербург,<br/>Северный проспект, 18/1</p>
        <a
          href="https://yandex.ru/maps/?text=%D0%92%D0%B5%D1%80%D0%BE%D0%BD%D0%B0%D0%9C%D0%B5%D0%B4%20%D0%A1%D0%B0%D0%BD%D0%BA%D1%82-%D0%9F%D0%B5%D1%82%D0%B5%D1%80%D0%B1%D1%83%D1%80%D0%B3%20%D0%A1%D0%B5%D0%B2%D0%B5%D1%80%D0%BD%D1%8B%D0%B9%20%D0%BF%D1%80%D0%BE%D1%81%D0%BF%D0%B5%D0%BA%D1%82%2018/1"
          className="vm-text-link"
          target="_blank"
          rel="noopener"
        >Открыть на карте <span aria-hidden="true">↗</span></a>
      </div>
    </section>

    <footer className="wrap vm-footer">
      <div className="vm-footer-warning">Имеются противопоказания. Необходима консультация специалиста.</div>
      <div className="vm-footer-main">
        <div>
          <Brand />
          <p>ООО «ВеронаМед»<br/>ИНН 7802928935 · ОГРН 1227800105939<br/>Лицензия № Л041-01148-78/00647131 от 11.04.2023</p>
        </div>
        <div>
          <h3>Услуги</h3>
          <a href="/uslugi/konsultatsii-i-lechenie/">Консультации и лечение</a>
          <a href="/uslugi/diagnostika/">Диагностика</a>
          <a href="/uslugi/analizy/">Анализы</a>
          <a href="/uslugi/dnevnoy-statsionar/">Дневной стационар</a>
          <a href="/uslugi/spravki/">Медицинские справки</a>
        </div>
        <div>
          <h3>Полезные разделы</h3>
          <a href="/vrachi/">Врачи</a>
          <a href="/tseny/">Цены</a>
          <a href="/aktsii/">Акции</a>
          <a href="/o-klinike/novosti/">Новости клиники</a>
          <a href="/patsientam/stati/">Блог о здоровье</a>
          <a href="/klinicheskie-issledovaniya/">Клинические исследования</a>
          <a href="/patsientam/podgotovka/">Подготовка к визиту</a>
          <a href="/o-klinike/dokumenty/">Лицензии и документы</a>
        </div>
        <div>
          <h3>Связаться с нами</h3>
          <a href="tel:+78122230610">+7 (812) 223-06-10</a>
          <a href="/kontakty/">Северный проспект, 18/1</a>
          <a href="mailto:director@verona-med.ru">director@verona-med.ru</a>
          <a href="https://vk.com/veronamed" target="_blank" rel="noopener">ВКонтакте ↗</a>
          <a href="https://t.me/VeronaMed_bot" target="_blank" rel="noopener">Telegram ↗</a>
        </div>
      </div>
      <div className="vm-footer-bottom">
        <p>© 2026 ООО «ВеронаМед» · Санкт-Петербург<br/>Информация на сайте не является публичной офертой.</p>
        <p>
          <a href="https://verona-med.ru/politika-konfidentsialnosti/" target="_blank" rel="noopener">Политика обработки персональных данных</a><br/>
          <a href="https://verona-med.ru/soglasie/" target="_blank" rel="noopener">Согласие на обработку персональных данных</a>
        </p>
      </div>
    </footer>
  </>
}
