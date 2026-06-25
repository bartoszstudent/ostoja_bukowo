"use client";

import { motion } from "framer-motion";
import { MapPin, Users, Waves, Coffee, TreePine, Anchor } from "lucide-react";
import clsx from "clsx";

export default function Home() {
  return (
    <main>
      {/* Navigation */}
      <nav className="nav-bar">
        <div className="container nav-container">
          <div className="logo">Ostoja Bukowo</div>
          <a href="#rezerwacja" className="btn btn-primary btn-sm">Rezerwuj</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <img src="/images/olx_image_1.jpg" alt="Domek z widokiem na jezioro" className="hero-bg" style={{ objectFit: 'cover', width: '100%', height: '100%' }} />
        <div className="hero-overlay"></div>
        <div className="container hero-content">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="badge">Kaszuby, Borowy Młyn</span>
            <h1 className="hero-title">
              Twój spokój <br/> nad jeziorem.
            </h1>
            <p className="hero-subtitle">
              Nowoczesny domek 8-osobowy zaledwie 250m od jeziora Gwiazda. 
              Zanurz się w naturze i odpocznij od zgiełku miasta.
            </p>
            <div className="hero-actions">
              <a href="#szczegoly" className="btn btn-primary">Zobacz szczegóły</a>
              <div className="hero-price">
                <strong>500 zł</strong> / doba
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="szczegoly" className="section bg-surface">
        <div className="container">
          <div className="grid-2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="section-title">Komfort i natura w jednym miejscu.</h2>
              <p className="section-text">
                Oferujemy nowoczesny, w pełni wyposażony domek z widokiem na las, zapewniający wygodę i prywatność. Przestronny taras to idealne miejsce na poranną kawę w otoczeniu śpiewu ptaków.
              </p>
              <ul className="feature-list">
                <li><Users className="feature-icon" /> <span>Dla 8 osób</span></li>
                <li><Waves className="feature-icon" /> <span>250m do jeziora Gwiazda</span></li>
                <li><TreePine className="feature-icon" /> <span>W otoczeniu lasów</span></li>
                <li><Coffee className="feature-icon" /> <span>Przestronny taras</span></li>
              </ul>
            </motion.div>
            <motion.div
              className="tall-img"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}
            >
              <img src="/images/olx_image_2.jpg" alt="Wnętrze domku" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Attraction / Rower Wodny */}
      <section className="section">
        <div className="container">
          <div className="grid-2 align-items-center reverse-mobile">
            <motion.div
              className="square-img"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}
            >
              <img src="/images/olx_image_3.jpg" alt="Rower wodny" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="icon-wrapper">
                <Anchor className="icon-accent" />
              </div>
              <h2 className="section-title">Wyłączna dyspozycja: Rower wodny platforma</h2>
              <p className="section-text">
                Dla Gości domku 6.1 zapewniamy przestronny rower wodny mieszczący do 6 osób. Doskonały sposób na relaks, opalanie czy mały piknik na środku jeziora.
              </p>
              <p className="section-text text-muted">
                Stabilna konstrukcja i antypoślizgowy pokład gwarantują bezpieczeństwo dla całej rodziny.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="section bg-surface">
        <div className="container text-center">
          <h2 className="section-title">Galeria</h2>
          <p className="section-text mx-auto">Odkryj uroki Ostoi Bukowo i pięknej okolicy.</p>
          
          <div className="gallery-grid mt-12">
            {[4, 5, 6, 7, 8, 9, 10, 11, 12].map((i, index) => (
              <motion.div 
                key={i} 
                className="gallery-item"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}
              >
                <img 
                  src={`/images/olx_image_${i}.jpg`} 
                  alt={`Galeria ${i}`} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }} 
                  onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'} 
                  onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'} 
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA / Footer */}
      <section id="rezerwacja" className="section cta-section">
        <div className="container text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="section-title text-white">Zaplanuj swój wypoczynek</h2>
            <div className="price-cards">
              <div className="price-card">
                <h3>Wakacje</h3>
                <div className="price">500 zł <span>/ doba</span></div>
                <p>Wynajem sobota-sobota</p>
              </div>
              <div className="price-card highlight">
                <h3>Długie weekendy</h3>
                <div className="price">600 zł <span>/ doba</span></div>
                <p>Rezerwacja minimum 3 doby</p>
              </div>
            </div>
            <a href="#" className="btn btn-primary btn-large mt-8">Skontaktuj się i zarezerwuj</a>
          </motion.div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <p>© {new Date().getFullYear()} Ostoja Bukowo 6/1. Wszystkie prawa zastrzeżone.</p>
        </div>
      </footer>

      {/* Scoped CSS for page layout since we aren't using Tailwind */}
      <style jsx>{`
        .nav-bar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: 80px;
          display: flex;
          align-items: center;
          z-index: 100;
          background: rgba(255, 255, 255, 0.8);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(0,0,0,0.05);
        }
        .nav-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .logo {
          font-family: var(--font-display);
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--ink);
        }
        .btn-sm {
          padding: 8px 20px;
          font-size: 0.875rem;
        }
        .hero {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          padding-top: 80px;
        }
        .hero-bg {
          position: absolute;
          inset: 0;
          z-index: -2;
          border-radius: 0;
        }
        .hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to bottom, rgba(255,255,255,0.7) 0%, rgba(255,255,255,1) 100%);
          z-index: -1;
        }
        @media (min-width: 768px) {
          .hero-overlay {
            background: linear-gradient(to right, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.4) 50%, transparent 100%);
          }
        }
        .hero-content {
          max-width: 600px;
          margin: 0;
        }
        .badge {
          display: inline-block;
          padding: 6px 12px;
          background: var(--surface);
          border: 1px solid var(--muted);
          border-radius: var(--radius-full);
          font-size: 0.875rem;
          font-weight: 500;
          margin-bottom: 24px;
        }
        .hero-title {
          font-size: clamp(3rem, 5vw, 4.5rem);
          margin-bottom: 24px;
          letter-spacing: -0.02em;
        }
        .hero-subtitle {
          font-size: 1.125rem;
          color: var(--muted);
          margin-bottom: 40px;
        }
        .hero-actions {
          display: flex;
          align-items: center;
          gap: 32px;
          flex-wrap: wrap;
        }
        .hero-price {
          font-size: 1.125rem;
          color: var(--muted);
        }
        .hero-price strong {
          color: var(--ink);
          font-size: 1.5rem;
          font-weight: 700;
        }
        .bg-surface {
          background-color: var(--surface);
        }
        .section-title {
          font-size: clamp(2rem, 3vw, 2.5rem);
          margin-bottom: 24px;
          letter-spacing: -0.01em;
        }
        .section-text {
          font-size: 1.125rem;
          color: var(--muted);
          margin-bottom: 32px;
        }
        .text-muted {
          color: var(--muted);
          opacity: 0.8;
        }
        .mx-auto {
          margin-left: auto;
          margin-right: auto;
        }
        .text-center {
          text-align: center;
        }
        .feature-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .feature-list li {
          display: flex;
          align-items: center;
          gap: 16px;
          font-size: 1.125rem;
          font-weight: 500;
        }
        .feature-icon {
          color: var(--primary);
          width: 24px;
          height: 24px;
        }
        .tall-img {
          height: 600px;
        }
        .square-img {
          aspect-ratio: 1;
        }
        .icon-wrapper {
          width: 64px;
          height: 64px;
          background: rgba(35, 229, 219, 0.1);
          border-radius: var(--radius-full);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 24px;
        }
        .icon-accent {
          color: var(--accent);
          width: 32px;
          height: 32px;
        }
        .mt-12 {
          margin-top: 48px;
        }
        .mt-8 {
          margin-top: 32px;
        }
        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 24px;
        }
        .gallery-item {
          aspect-ratio: 4/3;
        }
        .cta-section {
          background-color: var(--ink);
          color: white;
        }
        .text-white {
          color: white;
        }
        .price-cards {
          display: flex;
          justify-content: center;
          gap: 24px;
          margin-top: 48px;
          flex-wrap: wrap;
        }
        .price-card {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          padding: 40px;
          border-radius: var(--radius-lg);
          min-width: 280px;
          text-align: center;
        }
        .price-card h3 {
          color: rgba(255,255,255,0.8);
          font-size: 1.125rem;
          margin-bottom: 16px;
        }
        .price-card .price {
          font-size: 2.5rem;
          font-weight: 700;
          font-family: var(--font-display);
          margin-bottom: 8px;
        }
        .price-card .price span {
          font-size: 1rem;
          font-weight: 400;
          color: rgba(255,255,255,0.6);
        }
        .price-card p {
          color: rgba(255,255,255,0.6);
          font-size: 0.875rem;
        }
        .price-card.highlight {
          background: var(--primary);
          border-color: var(--primary);
        }
        .price-card.highlight h3 {
          color: rgba(255,255,255,0.9);
        }
        .price-card.highlight .price span {
          color: rgba(255,255,255,0.8);
        }
        .price-card.highlight p {
          color: rgba(255,255,255,0.8);
        }
        .btn-large {
          padding: 20px 48px;
          font-size: 1.125rem;
        }
        .footer {
          padding: 32px 0;
          text-align: center;
          color: var(--muted);
          font-size: 0.875rem;
          border-top: 1px solid var(--surface);
        }
        @media (max-width: 768px) {
          .reverse-mobile {
            display: flex;
            flex-direction: column-reverse;
          }
        }
      `}</style>
    </main>
  );
}
