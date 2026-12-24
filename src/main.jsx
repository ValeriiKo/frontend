import React from 'react'
import { createRoot } from 'react-dom/client'
import './style.css'

const services = [
  ['01', 'Терапия', 'Комплексная диагностика и забота о здоровье'],
  ['02', 'Стоматология', 'Улыбка, в которой вы уверены'],
  ['03', 'Косметология', 'Естественная красота и бережный уход'],
]

function App() {
  return <>
    <header className="header">
      <a className="brand" href="#top" aria-label="Verona Med — на главную"><span className="brand-mark">v</span><span>VERONA<small>MEDICAL CLINIC</small></span></a>
      <nav><a href="#services">Услуги</a><a href="#about">О клинике</a><a href="#team">Специалисты</a><a href="#contacts">Контакты</a></nav>
      <a className="header-phone" href="tel:+74951234567">+7 495 123-45-67</a>
      <a className="menu-button" href="#contacts">Записаться <span>↗</span></a>
      <button className="burger" aria-label="Открыть меню">☰</button>
    </header>
    <main id="top">
      <section className="hero">
        <div className="hero-copy"><p className="eyebrow"><i/> КЛИНИКА ЭСТЕТИЧЕСКОЙ МЕДИЦИНЫ</p>
          <h1>Здоровье —<br/>это <em>красиво.</em></h1>
          <p className="lead">Медицина с вниманием к деталям.<br/>Помогаем чувствовать себя лучше<br/>и быть собой.</p>
          <a className="primary-button" href="#contacts">Записаться на приём <span>↗</span></a>
          <div className="hero-foot"><span>01 — 03</span><span className="line"/><span>Место, где о вас заботятся</span></div>
        </div>
        <div className="hero-image" role="img" aria-label="Светлый интерьер современной медицинской клиники"><div className="image-badge"><span>✳</span><small>МЕДИЦИНА<br/>С ЗАБОТОЙ</small></div><div className="image-caption">VERONA MED · МОСКВА</div></div>
        <div className="hero-side">CARE · CONFIDENCE · BEAUTY</div>
      </section>
      <section className="intro" id="about"><div className="intro-label"><span>01 / О НАС</span><span className="tiny-cross">✳</span></div><div><h2>В центре внимания<br/><em>всегда вы.</em></h2><p>Verona Med — пространство современной медицины, где профессионализм встречается с искренней заботой. Мы слышим ваши желания и вместе находим путь к хорошему самочувствию.</p></div></section>
      <section className="services" id="services"><div className="section-head"><div><p className="eyebrow">НАШИ НАПРАВЛЕНИЯ</p><h2>Забота, которая<br/><em>вам подходит.</em></h2></div><a href="#contacts" className="text-link">Все услуги <span>↗</span></a></div><div className="service-list">{services.map(([num,title,description])=><a className="service" href="#contacts" key={num}><span className="service-num">{num}</span><div><h3>{title}</h3><p>{description}</p></div><span className="service-arrow">↗</span></a>)}</div></section>
      <section className="contact" id="contacts"><p className="eyebrow">ВАШ СЛЕДУЮЩИЙ ШАГ</p><h2>Начните с заботы<br/><em>о себе.</em></h2><a className="primary-button light" href="tel:+74951234567">Записаться на приём <span>↗</span></a><p className="contact-note">Мы ответим на ваши вопросы и подберём удобное время.</p></section>
    </main>
    <footer id="team"><a className="brand footer-brand" href="#top"><span className="brand-mark">v</span><span>VERONA<small>MEDICAL CLINIC</small></span></a><span>© VERONA MED, 2026</span><a href="tel:+74951234567">+7 495 123-45-67</a></footer>
  </>
}

createRoot(document.getElementById('app')).render(<React.StrictMode><App /></React.StrictMode>)
