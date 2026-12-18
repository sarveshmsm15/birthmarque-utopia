import { useState } from 'react';
import { ArrowUpRight, MessageCircle, X } from 'lucide-react';
import { BRAND_INFO, MEGAMENU_PILLARS, NAV_LINKS, SOCIAL_LINKS } from '../data/birthmarqueData';
import { EightPointStar } from './Preloader';

export default function Header({ isShortLogo, onOpenBoost, onOpenCareers, onOpenEnquiry }) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleNavClick = (e, item) => {
    if (item.isModal === 'careers') {
      e.preventDefault();
      setDrawerOpen(false);
      onOpenCareers();
      return;
    }
    setDrawerOpen(false);
  };

  return (
    <>
      <header className={`the-header ${isShortLogo ? '--header-logo-short' : ''}`}>
        <div className="utopia-container the-header__inner">
          <a href="#hero" className="the-logo" aria-label="Birth Marque Home">
            <EightPointStar className="the-logo__icon" />
            <span className="the-logo__text">Birth Marque</span>
          </a>

          <nav className="the-nav" aria-label="Primary Navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item)}
                className="the-nav__item"
              >
                <span>{item.label}</span>
                {item.badge && <span className="the-nav__badge">{item.badge}</span>}
              </a>
            ))}
          </nav>

          <div className="the-header__actions">
            <button
              type="button"
              onClick={onOpenBoost}
              className="button-main the-header__desktop-cta"
              style={{ padding: '0.55rem 1.05rem', fontSize: '0.82rem' }}
            >
              <span>Schedule an appointment</span>
              <span className="button-main__arrow">
                <ArrowUpRight size={14} />
              </span>
            </button>

            <a
              href={BRAND_INFO.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="circle-icon-btn the-header__desktop-cta"
              style={{ borderColor: 'currentColor', width: '2.45rem', height: '2.45rem' }}
              aria-label="WhatsApp Birth Marque"
              title="WhatsApp Birth Marque"
            >
              <MessageCircle size={16} />
            </a>

            <button
              type="button"
              className="hamburger-btn"
              onClick={() => setDrawerOpen((prev) => !prev)}
              aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={drawerOpen}
            >
              {drawerOpen ? (
                <X size={18} />
              ) : (
                <>
                  <span />
                  <span />
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Megamenu Drawer (Mobile & Quick Navigate) */}
      <div className={`megamenu-drawer ${drawerOpen ? 'is-open' : ''}`} aria-hidden={!drawerOpen}>
        <div className="utopia-container">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderBottom: '1px solid rgba(8,23,62,0.18)',
              paddingBottom: '1rem',
              marginBottom: '2rem',
            }}
          >
            <span style={{ fontSize: '0.85rem', letterSpacing: '0.18em', fontWeight: 600 }}>NAVIGATE</span>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                fontWeight: 600,
                color: '#08173e',
              }}
            >
              Close <X size={18} />
            </button>
          </div>

          {/* 3 Service Pillar Cards */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '1.25rem',
              marginBottom: '2.5rem',
            }}
          >
            {MEGAMENU_PILLARS.map((p) => (
              <div
                key={p.title}
                style={{
                  border: '1px solid rgba(8,23,62,0.15)',
                  borderRadius: '1rem',
                  padding: '1.25rem',
                  background: '#f6f8fc',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '1rem',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong style={{ fontSize: '1.25rem' }}>{p.title}</strong>
                  <img src={p.icon} alt={p.title} style={{ width: '2rem', height: '2rem' }} />
                </div>
                <p className="par-4" style={{ opacity: 0.78 }}>
                  {p.description}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onOpenEnquiry();
                  }}
                  style={{
                    alignSelf: 'flex-start',
                    padding: '0.45rem 1rem',
                    borderRadius: '999px',
                    background: '#08173e',
                    color: '#fff',
                    fontSize: '0.8rem',
                    fontWeight: 500,
                  }}
                >
                  Enquiry
                </button>
              </div>
            ))}
          </div>

          {/* Navigation Links */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
              gap: '1rem',
              marginBottom: '2.5rem',
            }}
          >
            <a href="#hero" onClick={() => setDrawerOpen(false)} className="heading-5">
              Home
            </a>
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item)}
                className="heading-5"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Contact & Socials */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              gap: '1.5rem',
              borderTop: '1px solid rgba(8,23,62,0.18)',
              paddingTop: '1.5rem',
            }}
          >
            <div>
              <div style={{ fontSize: '0.8rem', opacity: 0.65, marginBottom: '0.4rem' }}>PHONES</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', fontWeight: 500 }}>
                {BRAND_INFO.phones.map((ph) => (
                  <a key={ph} href={`tel:${ph.replace(/\s+/g, '')}`}>
                    {ph}
                  </a>
                ))}
              </div>
              <div style={{ marginTop: '0.5rem', fontWeight: 600 }}>
                <a href={`mailto:${BRAND_INFO.email}`}>{BRAND_INFO.email}</a>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    padding: '0.45rem 0.85rem',
                    borderRadius: '999px',
                    border: '1px solid rgba(8,23,62,0.25)',
                    fontSize: '0.8rem',
                    fontWeight: 500,
                  }}
                >
                  {s.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
