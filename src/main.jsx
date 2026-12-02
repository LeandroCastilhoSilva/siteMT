import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const WHATSAPP = 'https://wa.me/5511977991982';
const firstMessage = encodeURIComponent('Olá! Tenho interesse nos serviços da MT Dedetizadora. Gostaria de consultar atendimento em meu bairro.');
const whatsappLink = `${WHATSAPP}?text=${firstMessage}`;

function Arrow({ diagonal = false }) {
  return <span className="arrow" aria-hidden="true">{diagonal ? '↗' : '→'}</span>;
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="header">
      <a className="brand" href="#inicio" aria-label="MT Dedetizadora, início" onClick={closeMenu}>
        <img src="/logo-mt.jpeg" alt="" />
        <span className="brand-copy"><strong>MT</strong><small>DEDETIZADORA</small></span>
      </a>
      <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
        <span /><span />
      </button>
      <nav className={`nav ${menuOpen ? 'nav-open' : ''}`} aria-label="Navegação principal">
        <a href="#atendimento" onClick={closeMenu}>Atendimento</a>
        <a href="#servicos" onClick={closeMenu}>Como funciona</a>
        <a className="nav-cta" href={whatsappLink} target="_blank" rel="noopener noreferrer" onClick={closeMenu}>Fale pelo WhatsApp <Arrow diagonal /></a>
      </nav>
    </header>
  );
}

const highlights = [
  { number: '01', title: 'Principais pragas urbanas', text: 'Conte à equipe o que está acontecendo e consulte o atendimento para a sua necessidade.', icon: '✳' },
  { number: '02', title: 'Toda São Paulo capital', text: 'Atendimento em bairros de toda a cidade. Consulte a disponibilidade pelo WhatsApp.', icon: '⌖' },
  { number: '03', title: 'Horário combinado', text: 'Converse diretamente com o vendedor para combinar o melhor horário.', icon: '◷' },
  { number: '04', title: 'Contato direto', text: 'Fale com a MT pelo WhatsApp e receba as informações para solicitar atendimento.', icon: '↗' },
];

function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero-glow hero-glow-blue" />
      <div className="hero-glow hero-glow-yellow" />
      <div className="hero-copy">
        <p className="eyebrow"><span /> MT DEDETIZADORA <i>·</i> SÃO PAULO</p>
        <h1>Seu espaço merece <em>cuidado de verdade.</em></h1>
        <p className="hero-description">Atendimento para as principais pragas urbanas em toda a cidade de São Paulo. Fale com a equipe e combine os detalhes pelo WhatsApp.</p>
        <div className="hero-actions">
          <a className="button button-primary" href={whatsappLink} target="_blank" rel="noopener noreferrer">Chamar no WhatsApp <Arrow diagonal /></a>
          <a className="quiet-link" href="#atendimento">Conheça a MT <span aria-hidden="true">↓</span></a>
        </div>
        <div className="hero-contact"><span className="contact-dot" /> <span>Atendemos toda São Paulo capital</span></div>
      </div>
      <div className="hero-visual" aria-label="Identidade visual da MT Dedetizadora">
        <div className="visual-orbit orbit-one" />
        <div className="visual-orbit orbit-two" />
        <div className="visual-orbit orbit-three" />
        <span className="visual-star star-one">✳</span><span className="visual-star star-two">✦</span>
        <div className="visual-logo-card">
          <div className="visual-card-top"><span>PROTEÇÃO URBANA</span><b>MT</b></div>
          <div className="logo-spinner" role="img" aria-label="Logo MT Dedetizadora">
            <img className="logo-front" src="/logo-mt.jpeg" alt="" />
            <img className="logo-back" src="/logo-mt.jpeg" alt="" aria-hidden="true" />
          </div>
          <div className="visual-card-bottom"><span>ATENDIMENTO LOCAL</span><span className="mini-bars"><i /><i /><i /></span></div>
        </div>
        <div className="visual-location"><span className="location-pin">⌖</span><span><b>SÃO PAULO</b><small>Capital inteira</small></span></div>
        <div className="visual-caption">MT <span>•</span> DEDETIZADORA</div>
      </div>
      <a className="scroll-cue" href="#atendimento" aria-label="Descer para atendimento"><span /> ROLE PARA EXPLORAR</a>
    </section>
  );
}

function Intro() {
  return (
    <section className="intro" id="atendimento">
      <div className="intro-heading">
        <p className="eyebrow"><span /> ATENDIMENTO PRÓXIMO</p>
        <h2>São Paulo inteira.<br /><em>Um contato direto.</em></h2>
      </div>
      <div className="intro-aside">
        <p>A MT atende em toda a capital. Conte à equipe o que você precisa; horários e disponibilidade são conversados diretamente com o vendedor.</p>
        <a className="underlined-link" href={whatsappLink} target="_blank" rel="noopener noreferrer">Consultar atendimento <Arrow diagonal /></a>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="services" id="servicos">
      <div className="services-grid">
        {highlights.map((item, index) => (
          <article className={`service-card ${index === 1 ? 'service-card-featured' : ''}`} key={item.number}>
            <span className="service-number">{item.number}</span>
            <span className="service-icon" aria-hidden="true">{item.icon}</span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" aria-label={`Consultar sobre ${item.title}`}><Arrow diagonal /></a>
          </article>
        ))}
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    ['01', 'Chame pelo WhatsApp', 'Envie seu bairro e conte brevemente o que está acontecendo.'],
    ['02', 'Converse com o vendedor', 'A equipe informa disponibilidade e combina o horário com você.'],
    ['03', 'Solicite seu atendimento', 'Confirme os detalhes diretamente com a MT Dedetizadora.'],
  ];
  return (
    <section className="how-it-works">
      <div className="how-heading">
        <p className="eyebrow"><span /> COMO FUNCIONA</p>
        <h2>Começa com uma<br /><em>conversa simples.</em></h2>
      </div>
      <div className="steps-list">
        {steps.map(([number, title, text]) => (
          <article className="step" key={number}>
            <span className="step-number">{number}</span>
            <div><h3>{title}</h3><p>{text}</p></div>
            <Arrow diagonal />
          </article>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact" id="contato">
      <div className="contact-watermark" aria-hidden="true">MT</div>
      <div className="contact-copy">
        <p className="eyebrow eyebrow-light"><span /> FALE COM A MT</p>
        <h2>Vamos cuidar do<br /><em>seu ambiente?</em></h2>
        <p>Atendimento em toda a cidade de São Paulo. Consulte horário e disponibilidade pelo WhatsApp.</p>
      </div>
      <a className="button button-yellow" href={whatsappLink} target="_blank" rel="noopener noreferrer">Falar com a equipe <Arrow diagonal /></a>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <a className="footer-brand" href="#inicio">MT <span>DEDETIZADORA</span></a>
      <span className="footer-area">São Paulo capital</span>
      <a className="footer-phone" href={`${WHATSAPP}`} target="_blank" rel="noopener noreferrer">(11) 97799-1982</a>
      <small>© {new Date().getFullYear()} MT Dedetizadora</small>
    </footer>
  );
}

function App() {
  return (
    <>
      <Header />
      <main><Hero /><Intro /><Services /><HowItWorks /><Contact /></main>
      <Footer />
      <a className="floating-whatsapp" href={whatsappLink} target="_blank" rel="noopener noreferrer" aria-label="Conversar pelo WhatsApp">WhatsApp <Arrow diagonal /></a>
    </>
  );
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
