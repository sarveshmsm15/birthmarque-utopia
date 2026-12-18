import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  Download,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Play,
  Sparkles,
} from 'lucide-react';

import {
  ABOUT_CONTENT,
  ACHIEVEMENTS,
  ALL_CLIENTS_WALL,
  BRAND_INFO,
  CLIENT_LOGOS,
  CSR_ASSOCIATES,
  EBOOK_BANNER,
  INDUSTRIES,
  LATEST_NEWS,
  METAVERSE_FEATURE,
  OFFICE_LOCATIONS,
  SERVICES,
  SOCIAL_LINKS,
  STATS,
  VIDEO_STORIES,
  WORKS_CASES,
  WRITTEN_TESTIMONIALS,
} from './data/birthmarqueData';

import LavaLampBgCanvas from './components/LavaLampBgCanvas';
import HeroStar3D from './components/HeroStar3D';
import Preloader from './components/Preloader';
import Header from './components/Header';
import StickyFooter, { EqualizerBars } from './components/StickyFooter';
import { BoostModal, CareersModal, EnquiryModal, VideoModal } from './components/Modals';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [theme, setTheme] = useState('dark');
  const [heroDisappeared, setHeroDisappeared] = useState(false);
  const [stickyHidden, setStickyHidden] = useState(true);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  const [boostOpen, setBoostOpen] = useState(false);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [careersOpen, setCareersOpen] = useState(false);
  const [activeVideo, setActiveVideo] = useState(null);
  const [expandedService, setExpandedService] = useState(null);
  const [servicePreviewLeft, setServicePreviewLeft] = useState('62%');

  const [sayHelloSent, setSayHelloSent] = useState(false);
  const [subscribeSent, setSubscribeSent] = useState(false);

  const audioCtxRef = useRef(null);
  const parallaxBtnRef = useRef(null);
  const showreelBoxRef = useRef(null);
  const casesListRef = useRef(null);
  const mainRef = useRef(null);

  // Sync body theme class
  useEffect(() => {
    document.body.className = `__body --theme-${theme}`;
  }, [theme]);

  // Ambient Web Audio API synthesizer for Equalizer button
  const toggleAudio = useCallback((forceState) => {
    const nextState = typeof forceState === 'boolean' ? forceState : !isPlayingAudio;
    if (nextState) {
      try {
        if (!audioCtxRef.current) {
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          const ctx = new AudioCtx();
          const osc1 = ctx.createOscillator();
          const osc2 = ctx.createOscillator();
          const gain = ctx.createGain();
          osc1.type = 'sine';
          osc2.type = 'triangle';
          osc1.frequency.value = 110;
          osc2.frequency.value = 164.81;
          gain.gain.value = 0.03;
          osc1.connect(gain);
          osc2.connect(gain);
          gain.connect(ctx.destination);
          osc1.start();
          osc2.start();
          audioCtxRef.current = ctx;
        } else if (audioCtxRef.current.state === 'suspended') {
          audioCtxRef.current.resume();
        }
        setIsPlayingAudio(true);
      } catch {
        setIsPlayingAudio(true);
      }
    } else {
      if (audioCtxRef.current && audioCtxRef.current.state === 'running') {
        audioCtxRef.current.suspend();
      }
      setIsPlayingAudio(false);
    }
  }, [isPlayingAudio]);

  // Lenis + GSAP ScrollTrigger Choreography
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      // 1. Hero scroll exit & sticky footer visibility
      ScrollTrigger.create({
        trigger: '#hero',
        start: 'top top',
        end: 'bottom top',
        onUpdate: (self) => {
          const pastThreshold = self.progress > 0.08;
          setHeroDisappeared(pastThreshold);
          setStickyHidden(!pastThreshold && window.innerWidth >= 1024);
        },
      });

      // 2. Showreel expand on scroll
      if (showreelBoxRef.current) {
        gsap.fromTo(
          showreelBoxRef.current,
          { scale: 0.88, borderRadius: '1.5rem' },
          {
            scale: 1.03,
            borderRadius: '0.75rem',
            ease: 'power2.inOut',
            scrollTrigger: {
              trigger: '#showreel',
              start: 'top 85%',
              end: 'top 25%',
              scrub: 1,
            },
          }
        );
      }

      // 3. Theme switch: Dark -> Light at 50% of Advantages
      ScrollTrigger.create({
        trigger: '#advantages',
        start: 'top 50%',
        end: 'bottom top',
        onEnter: () => setTheme('light'),
        onLeaveBack: () => setTheme('dark'),
      });

      // 4. Theme switch: Light -> Dark at bottom 50% of Cases
      ScrollTrigger.create({
        trigger: '#cases-end-trigger',
        start: 'top 55%',
        onEnter: () => setTheme('dark'),
        onLeaveBack: () => setTheme('light'),
      });

      // 5. Masked title reveals
      gsap.utils.toArray('.hidden-appear-inner').forEach((el) => {
        gsap.fromTo(
          el,
          { y: '140%' },
          {
            y: '0%',
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });

      // 6. Separation lines scaleX
      gsap.utils.toArray('.separation-line').forEach((line) => {
        gsap.fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: line,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });

      // 7. Cases horizontal subtle scrub on desktop
      if (casesListRef.current && window.innerWidth >= 1024) {
        gsap.fromTo(
          casesListRef.current,
          { xPercent: 4 },
          {
            xPercent: -4,
            ease: 'none',
            scrollTrigger: {
              trigger: casesListRef.current,
              start: 'top 80%',
              end: 'bottom 20%',
              scrub: 1.2,
            },
          }
        );
      }
    }, mainRef);

    // Ensure sticky footer visible on mobile/tablet
    const checkSticky = () => {
      if (window.innerWidth < 1024) setStickyHidden(false);
    };
    checkSticky();
    window.addEventListener('resize', checkSticky);

    return () => {
      window.removeEventListener('resize', checkSticky);
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  // Cursor-following LET'S TALK button handlers
  const handleTickerEnter = () => {
    if (!parallaxBtnRef.current || window.innerWidth < 1024) return;
    gsap.to(parallaxBtnRef.current, { opacity: 1, scale: 1, duration: 0.35, ease: 'power3.out' });
  };

  const handleTickerLeave = () => {
    if (!parallaxBtnRef.current) return;
    gsap.to(parallaxBtnRef.current, { opacity: 0, scale: 0, duration: 0.3, ease: 'power3.in' });
  };

  const handleTickerMove = (e) => {
    if (!parallaxBtnRef.current || window.innerWidth < 1024) return;
    gsap.to(parallaxBtnRef.current, {
      x: e.clientX,
      y: e.clientY,
      duration: 0.25,
      ease: 'none',
    });
  };

  return (
    <div ref={mainRef}>
      <LavaLampBgCanvas theme={theme} />
      <Preloader onFinish={(withSound) => withSound && toggleAudio(true)} />

      <Header
        isShortLogo={theme === 'light'}
        onOpenBoost={() => setBoostOpen(true)}
        onOpenCareers={() => setCareersOpen(true)}
        onOpenEnquiry={() => setEnquiryOpen(true)}
      />

      <StickyFooter
        isHidden={stickyHidden}
        isPlaying={isPlayingAudio}
        onToggleAudio={() => toggleAudio()}
        onOpenBoost={() => setBoostOpen(true)}
      />

      {/* Cursor-following LET'S TALK button */}
      <div ref={parallaxBtnRef} className="button-parallax" aria-hidden="true">
        LET&apos;S TALK
      </div>

      {/* ====================================================================
          SECTION 1: HERO (Dark Theme, 100vh)
         ==================================================================== */}
      <section id="hero" className={`section-hero ${heroDisappeared ? 'is-disappeared' : ''}`}>
        <div className="utopia-container section-hero__grid">
          <div className="section-hero__header">
            <h1 className="heading-1">
              <span className="hidden-appear-container">
                <span className="hidden-appear-inner">{BRAND_INFO.headlineLine1}</span>
              </span>
              <span className="hidden-appear-container section-hero__line2">
                <span className="hidden-appear-inner">{BRAND_INFO.headlineLine2}</span>
              </span>
            </h1>
          </div>

          <div className="section-hero__model">
            <HeroStar3D />
          </div>

          <div className="section-hero__footer">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => toggleAudio()}
                className={`the-audio-button ${isPlayingAudio ? 'is-playing' : ''}`}
                aria-label="Toggle ambient audio"
              >
                <EqualizerBars />
              </button>
              <a href="#works" className="button-main">
                <span>OUR WORKS</span>
                <span className="button-main__arrow">
                  <ArrowUpRight size={15} />
                </span>
              </a>
              <a href="#about" className="button-main button-main--filled">
                <span>ABOUT US</span>
              </a>
            </div>

            <p className="par-2" style={{ maxWidth: '28rem', opacity: 0.9 }}>
              {BRAND_INFO.tagline}
            </p>

            <button type="button" onClick={() => setBoostOpen(true)} className="button-main">
              <span>Accelerate Your Brand</span>
              <span className="button-main__arrow">
                <ArrowUpRight size={15} />
              </span>
            </button>
          </div>
        </div>

        {/* Giant Background Ticker */}
        <div className="ticker-text section-hero__ticker" aria-hidden="true">
          <div className="ticker-text__mover">
            <span className="ticker-text__item">BIRTH MARQUE</span>
            <span className="ticker-text__item">BIRTH MARQUE</span>
            <span className="ticker-text__item">BIRTH MARQUE</span>
            <span className="ticker-text__item">BIRTH MARQUE</span>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 2: FEATURED METAVERSE LAUNCH / SHOWREEL
         ==================================================================== */}
      <section id="showreel" className="section-showreel">
        <div className="utopia-container" style={{ textAlign: 'center', marginBottom: '2.25rem' }}>
          <span style={{ fontSize: '0.82rem', letterSpacing: '0.18em', opacity: 0.72, textTransform: 'uppercase' }}>
            Featured Launch · Subham Logistics
          </span>
          <h2 className="heading-3" style={{ maxWidth: '58rem', margin: '0.75rem auto' }}>
            {METAVERSE_FEATURE.title}
          </h2>
          <p className="par-1" style={{ opacity: 0.8, marginBottom: '1.5rem' }}>
            {METAVERSE_FEATURE.description}
          </p>
        </div>

        <div ref={showreelBoxRef} className="section-showreel__box">
          <div style={{ position: 'relative', aspectRatio: '16 / 9' }}>
            <img
              src={METAVERSE_FEATURE.thumbnail}
              alt={METAVERSE_FEATURE.videoTitle}
              style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.75)' }}
            />
            <button
              type="button"
              onClick={() =>
                setActiveVideo({
                  title: METAVERSE_FEATURE.videoTitle,
                  youtubeId: METAVERSE_FEATURE.youtubeId,
                })
              }
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '1rem',
              }}
              aria-label="Play Subham Logistics Metaverse Rebranding video"
            >
              <span
                style={{
                  width: '5.5rem',
                  height: '5.5rem',
                  borderRadius: '50%',
                  background: '#ffffff',
                  color: '#08173e',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 15px 40px rgba(0,0,0,0.4)',
                }}
              >
                <Play size={28} fill="currentColor" />
              </span>
              <span className="par-3" style={{ fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                Watch Metaverse Launch Film
              </span>
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '1rem', marginTop: '2.25rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <button type="button" onClick={() => setBoostOpen(true)} className="button-main button-main--filled">
            <span>Know More</span>
            <span className="button-main__arrow">
              <ArrowUpRight size={15} />
            </span>
          </button>
          <button type="button" onClick={() => setEnquiryOpen(true)} className="button-main">
            <span>Quick Enquiry</span>
          </button>
        </div>
      </section>

      {/* ====================================================================
          SECTION 3: ABOUT US, BRAND DEFINITION, FOUNDER'S DESK & STATS
         ==================================================================== */}
      <section id="about" className="section-about">
        <div className="utopia-container">
          <h2 className="heading-1">
            <span className="hidden-appear-container">
              <span className="hidden-appear-inner">ABOUT</span>
            </span>
            <span className="hidden-appear-container section-about__us">
              <span className="hidden-appear-inner">US</span>
            </span>
          </h2>

          <div className="section-about__grid">
            <div style={{ display: 'grid', gap: '2rem' }}>
              <p className="heading-3">{ABOUT_CONTENT.statement}</p>
              <p className="par-1" style={{ opacity: 0.82 }}>
                {ABOUT_CONTENT.intro1}
              </p>

              {/* Brand Definition Cards */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
                {ABOUT_CONTENT.definitions.map((d) => (
                  <div
                    key={d.term}
                    style={{
                      padding: '1.25rem',
                      borderRadius: '1rem',
                      border: '1px solid rgba(255,255,255,0.18)',
                      background: 'rgba(255,255,255,0.04)',
                    }}
                  >
                    <div className="heading-6" style={{ marginBottom: '0.45rem' }}>
                      {d.term}
                    </div>
                    <p className="par-4" style={{ opacity: 0.78 }}>
                      {d.meaning}
                    </p>
                  </div>
                ))}
              </div>

              {/* Founder's Desk */}
              <div
                style={{
                  padding: '1.75rem',
                  borderRadius: '1.15rem',
                  border: '1px solid rgba(255,255,255,0.22)',
                  background: 'rgba(8,23,62,0.45)',
                }}
              >
                <div style={{ fontSize: '0.78rem', letterSpacing: '0.16em', opacity: 0.7, marginBottom: '0.6rem' }}>
                  MESSAGE FROM THE FOUNDERS DESK
                </div>
                <p className="par-2" style={{ fontStyle: 'italic', opacity: 0.92, marginBottom: '1.25rem' }}>
                  &ldquo;{ABOUT_CONTENT.founderQuote}&rdquo;
                </p>
                <button type="button" onClick={() => setBoostOpen(true)} className="button-main">
                  <span>Connect with Birth Marque Founder</span>
                  <span className="button-main__arrow">
                    <ArrowUpRight size={15} />
                  </span>
                </button>
              </div>
            </div>

            {/* Right Column: 8 Key Stats + 5 Pillars */}
            <div style={{ display: 'grid', gap: '2rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, 1fr)',
                  gap: '1.15rem',
                }}
              >
                {STATS.map((st) => (
                  <div
                    key={st.label}
                    style={{
                      padding: '1.35rem',
                      borderRadius: '1rem',
                      border: '1px solid rgba(255,255,255,0.16)',
                      background: 'rgba(255,255,255,0.05)',
                    }}
                  >
                    <div className="heading-3" style={{ color: '#ffffff' }}>
                      {st.value}
                    </div>
                    <div style={{ fontSize: '0.75rem', letterSpacing: '0.12em', opacity: 0.75, marginTop: '0.35rem' }}>
                      {st.label}
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ display: 'grid', gap: '0.75rem' }}>
                {ABOUT_CONTENT.pillars.map((pil) => (
                  <div
                    key={pil.title}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '0.85rem 1.1rem',
                      borderBottom: '1px solid rgba(255,255,255,0.15)',
                    }}
                  >
                    <span className="heading-6">{pil.title}</span>
                    <span className="par-4" style={{ opacity: 0.75 }}>
                      {pil.subtitle}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="separation-line" style={{ marginTop: '5rem' }} />
        </div>
      </section>

      {/* ====================================================================
          SECTION 4: ACHIEVEMENTS, INDUSTRIES & CSR (Triggers Light Theme)
         ==================================================================== */}
      <section id="advantages" className="section-advantages">
        <div className="ticker-text section-advantages__ticker" aria-hidden="true">
          <div className="ticker-text__mover">
            <span className="ticker-text__item">ADVANTAGES</span>
            <span className="ticker-text__item">ACHIEVEMENTS</span>
            <span className="ticker-text__item">ADVANTAGES</span>
            <span className="ticker-text__item">ACHIEVEMENTS</span>
          </div>
        </div>

        <div className="utopia-container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1.5rem' }}>
            <h2 className="heading-2">
              <span className="hidden-appear-container">
                <span className="hidden-appear-inner">MILESTONES &amp; ACHIEVEMENTS</span>
              </span>
            </h2>
            <p className="par-2" style={{ maxWidth: '28rem', opacity: 0.8 }}>
              9 industry-first breakthroughs across branding, metaverse, NFTs, and sustainable innovation.
            </p>
          </div>

          <div className="section-advantages__grid">
            {ACHIEVEMENTS.map((item) => (
              <div
                key={item.num}
                style={{
                  padding: '1.75rem',
                  borderRadius: '1rem',
                  border: '1px solid currentColor',
                  borderColor: theme === 'light' ? 'rgba(8,23,62,0.18)' : 'rgba(255,255,255,0.2)',
                  background: theme === 'light' ? 'rgba(255,255,255,0.55)' : 'rgba(255,255,255,0.04)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                  <span style={{ fontSize: '0.85rem', fontWeight: 600, letterSpacing: '0.12em', opacity: 0.65 }}>
                    {item.num}
                  </span>
                  <Sparkles size={20} />
                </div>
                <h3 className="heading-5" style={{ marginBottom: '0.6rem', textTransform: 'uppercase' }}>
                  {item.title}
                </h3>
                <p className="par-4" style={{ opacity: 0.8 }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          {/* 16 Industries We Cater */}
          <div style={{ marginTop: '5.5rem' }}>
            <div style={{ fontSize: '0.82rem', letterSpacing: '0.16em', opacity: 0.7, marginBottom: '1.25rem' }}>
              INDUSTRIES WE CATER ({INDUSTRIES.length})
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
              {INDUSTRIES.map((ind) => (
                <span
                  key={ind}
                  style={{
                    padding: '0.55rem 1.1rem',
                    borderRadius: '999px',
                    border: '1px solid currentColor',
                    fontSize: '0.9rem',
                    fontWeight: 500,
                  }}
                >
                  {ind}
                </span>
              ))}
            </div>
          </div>

          {/* CSR Associates */}
          <div
            style={{
              marginTop: '4.5rem',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '1.5rem',
            }}
          >
            {CSR_ASSOCIATES.map((csr) => (
              <div
                key={csr.title}
                style={{
                  padding: '1.75rem',
                  borderRadius: '1rem',
                  border: '1px solid currentColor',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '0.75rem',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', opacity: 0.7 }}>
                  <span>OUR CSR ASSOCIATES · {csr.index}</span>
                  <span>{csr.category}</span>
                </div>
                <h4 className="heading-4">{csr.title}</h4>
                <p className="par-4" style={{ opacity: 0.82 }}>
                  {csr.desc}
                </p>
                {csr.link && (
                  <a href={csr.link} target="_blank" rel="noreferrer" style={{ textDecoration: 'underline', fontWeight: 500 }}>
                    Visit pabt.in →
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 5: OUR SERVICES (Light Theme)
         ==================================================================== */}
      <section id="services" className="section-services">
        <div className="ticker-text section-services__vertical-ticker" aria-hidden="true">
          <div className="ticker-text__mover">
            <span className="ticker-text__item">BIRTH MARQUE</span>
            <span className="ticker-text__item">BIRTH MARQUE</span>
          </div>
        </div>

        <div className="utopia-container">
          <div style={{ marginBottom: '3.5rem' }}>
            <h2 className="heading-1">
              <span className="hidden-appear-container">
                <span className="hidden-appear-inner">SERVICES</span>
              </span>
            </h2>
            <p className="par-1" style={{ opacity: 0.82, marginTop: '1rem', maxWidth: '48rem' }}>
              We specialise in three key services that will completely transform your business.
            </p>
          </div>

          <div>
            {SERVICES.map((srv) => {
              const isOpen = expandedService === srv.num;
              return (
                <div
                  key={srv.num}
                  className="section-services__item"
                  onMouseEnter={() => setServicePreviewLeft(`${48 + Math.random() * 28}%`)}
                  onClick={() => setExpandedService(isOpen ? null : srv.num)}
                >
                  <img
                    src={srv.preview}
                    alt={srv.title}
                    className="section-services__preview"
                    style={{ left: servicePreviewLeft }}
                  />

                  <div className="section-services__row-head">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'clamp(1.25rem, 4vw, 3.5rem)' }}>
                      <span className="par-2" style={{ opacity: 0.65, fontWeight: 600 }}>
                        {srv.num}
                      </span>
                      <img src={srv.icon} alt="" style={{ width: '2.5rem', height: '2.5rem' }} />
                      <h3 className="heading-3">{srv.title}</h3>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <span className="par-4" style={{ opacity: 0.7 }}>
                        {isOpen ? 'Hide' : 'Explore'}
                      </span>
                      <ArrowUpRight size={28} />
                    </div>
                  </div>

                  <p className="par-2" style={{ maxWidth: '52rem', marginTop: '1rem', opacity: 0.82 }}>
                    {srv.copy}
                  </p>

                  {isOpen && (
                    <div
                      style={{
                        marginTop: '1.5rem',
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '0.65rem',
                        alignItems: 'center',
                      }}
                    >
                      {srv.subServices.map((sub) => (
                        <span
                          key={sub}
                          style={{
                            padding: '0.5rem 1rem',
                            borderRadius: '999px',
                            border: '1px solid currentColor',
                            fontSize: '0.88rem',
                            fontWeight: 500,
                          }}
                        >
                          {sub}
                        </span>
                      ))}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setBoostOpen(true);
                        }}
                        className="button-main button-main--filled"
                        style={{ marginLeft: 'auto', padding: '0.6rem 1.2rem', fontSize: '0.82rem' }}
                      >
                        Know More <ArrowUpRight size={14} />
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 6: OUR WORKS, EBOOK, 16 VIDEO STORIES, NEWS, 20 CLIENTS & 9 REVIEWS
         ==================================================================== */}
      <section id="works" className="section-cases">
        <div className="ticker-text section-cases__ticker" aria-hidden="true">
          <div className="ticker-text__mover">
            <span className="ticker-text__item">OUR WORKS</span>
            <span className="ticker-text__item">OUR WORKS</span>
            <span className="ticker-text__item">OUR WORKS</span>
          </div>
        </div>

        <div className="utopia-container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1.5rem' }}>
            <h2 className="heading-1">
              <span className="hidden-appear-container">
                <span className="hidden-appear-inner">CASES</span>
              </span>
            </h2>
            <p className="par-1" style={{ maxWidth: '30rem', opacity: 0.85 }}>
              Our quality of work includes meeting the expectations and performance-driven output.
            </p>
          </div>

          {/* Staggered 2-Column Asymmetric Works Grid */}
          <div ref={casesListRef} className="section-cases__list">
            {WORKS_CASES.map((work) => (
              <article key={work.id} className="section-cases__card">
                <div className="section-cases__thumb">
                  <img src={work.image} alt={work.title} loading="lazy" />
                </div>
                <div
                  style={{
                    borderTop: '1px solid currentColor',
                    marginTop: '1.25rem',
                    paddingTop: '1rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    gap: '1rem',
                  }}
                >
                  <h3 className="heading-5">{work.title}</h3>
                  <button
                    type="button"
                    onClick={() =>
                      work.youtubeId
                        ? setActiveVideo({ title: work.title, youtubeId: work.youtubeId })
                        : setBoostOpen(true)
                    }
                    aria-label={`Open ${work.title}`}
                  >
                    <ArrowUpRight size={24} />
                  </button>
                </div>
                <p className="par-4" style={{ opacity: 0.78, marginTop: '0.5rem' }}>
                  {work.description}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.9rem', marginTop: '0.85rem' }}>
                  {work.tags.map((tag) => (
                    <span key={tag} className="section-cases__tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          {/* Circular ALL CASES CTA + Ebook Banner */}
          <div
            style={{
              marginTop: '8rem',
              padding: '2.5rem',
              borderRadius: '1.25rem',
              border: '1px solid rgba(8,23,62,0.2)',
              background: 'rgba(255,255,255,0.6)',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              alignItems: 'center',
              gap: '2rem',
            }}
          >
            <img
              src={EBOOK_BANNER.image}
              alt={EBOOK_BANNER.title}
              style={{ width: '100%', maxWidth: '18rem', margin: '0 auto', objectFit: 'contain' }}
            />
            <div>
              <div style={{ fontSize: '0.8rem', letterSpacing: '0.15em', opacity: 0.65, marginBottom: '0.5rem' }}>
                FREE DESIGN RESOURCE
              </div>
              <h3 className="heading-3" style={{ marginBottom: '0.75rem' }}>
                {EBOOK_BANNER.title}
              </h3>
              <p className="par-2" style={{ opacity: 0.82, marginBottom: '1.5rem' }}>
                {EBOOK_BANNER.body}
              </p>
              <button type="button" onClick={() => setBoostOpen(true)} className="button-main button-main--filled">
                <Download size={16} />
                <span>{EBOOK_BANNER.cta}</span>
              </button>
            </div>
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <button type="button" onClick={() => setBoostOpen(true)} className="button-round">
                ALL CASES
              </button>
            </div>
          </div>

          {/* Views on Marquer's — 16 Video Stories */}
          <div id="stories" style={{ marginTop: '7rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem', marginBottom: '2.5rem' }}>
              <div>
                <div style={{ fontSize: '0.8rem', letterSpacing: '0.16em', opacity: 0.65 }}>CLIENT VIDEO STORIES</div>
                <h3 className="heading-2">VIEWS ON MARQUER&apos;S</h3>
              </div>
              <span className="par-4" style={{ opacity: 0.72 }}>
                {VIDEO_STORIES.length} Featured Founder &amp; CXO Stories
              </span>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
                gap: '1.5rem',
              }}
            >
              {VIDEO_STORIES.map((story) => (
                <div
                  key={story.youtubeId}
                  style={{
                    borderRadius: '1rem',
                    overflow: 'hidden',
                    border: '1px solid rgba(8,23,62,0.16)',
                    background: 'rgba(255,255,255,0.65)',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  <div style={{ position: 'relative', aspectRatio: '16 / 10', overflow: 'hidden' }}>
                    <img
                      src={story.image}
                      alt={story.name}
                      loading="lazy"
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    <button
                      type="button"
                      onClick={() => setActiveVideo(story)}
                      style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'rgba(8,23,62,0.28)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                      aria-label={`Play video story by ${story.name}`}
                    >
                      <span
                        style={{
                          width: '3.25rem',
                          height: '3.25rem',
                          borderRadius: '50%',
                          background: '#ffffff',
                          color: '#08173e',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Play size={18} fill="currentColor" />
                      </span>
                    </button>
                  </div>
                  <div style={{ padding: '1.15rem', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '0.65rem' }}>
                    <div>
                      <div className="heading-6">{story.name}</div>
                      <div style={{ fontSize: '0.8rem', opacity: 0.65, marginBottom: '0.5rem' }}>{story.role}</div>
                      <p className="par-4" style={{ opacity: 0.82 }}>
                        &ldquo;{story.quote}&rdquo;
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveVideo(story)}
                      style={{ alignSelf: 'flex-start', fontSize: '0.82rem', fontWeight: 600, textDecoration: 'underline' }}
                    >
                      Watch Story →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Latest News from Birth Marque (5 Articles) */}
          <div id="news" style={{ marginTop: '7rem' }}>
            <div style={{ marginBottom: '2.25rem' }}>
              <div style={{ fontSize: '0.8rem', letterSpacing: '0.16em', opacity: 0.65 }}>PRESS &amp; CAMPAIGNS</div>
              <h3 className="heading-2">LATEST NEWS FROM BIRTH MARQUE</h3>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))',
                gap: '1.5rem',
              }}
            >
              {LATEST_NEWS.map((item) => (
                <article
                  key={item.title}
                  style={{
                    borderRadius: '1rem',
                    overflow: 'hidden',
                    border: '1px solid rgba(8,23,62,0.16)',
                    background: 'rgba(255,255,255,0.68)',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    style={{ width: '100%', aspectRatio: '16 / 10', objectFit: 'cover' }}
                  />
                  <div style={{ padding: '1.25rem', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '0.85rem' }}>
                    <div>
                      <h4 className="heading-6" style={{ marginBottom: '0.5rem' }}>
                        {item.title}
                      </h4>
                      <p className="par-4" style={{ opacity: 0.8 }}>
                        {item.summary}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setBoostOpen(true)}
                      style={{ alignSelf: 'flex-start', fontSize: '0.82rem', fontWeight: 600, textDecoration: 'underline' }}
                    >
                      Know More →
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Our Clients (20 Client Logos) */}
          <div style={{ marginTop: '7rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem', marginBottom: '2.25rem' }}>
              <div>
                <h3 className="heading-3">Our Clients</h3>
                <p className="par-2" style={{ opacity: 0.75 }}>
                  Now you can see how trustworthy we are!
                </p>
              </div>
              <a href="#about" className="button-main button-main--filled">
                Know More about us
              </a>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(145px, 1fr))',
                gap: '1rem',
              }}
            >
              {CLIENT_LOGOS.map((client) => (
                <div
                  key={client.name}
                  style={{
                    height: '5.25rem',
                    borderRadius: '0.75rem',
                    border: '1px solid rgba(44,29,21,0.16)',
                    background: 'rgba(255,255,255,0.82)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '0.85rem',
                  }}
                  title={client.name}
                >
                  <img
                    src={`https://birthmarque.com/images/clients/grey-color/${client.file}`}
                    alt={client.name}
                    loading="lazy"
                    style={{ maxHeight: '2.6rem', maxWidth: '100%', objectFit: 'contain' }}
                  />
                </div>
              ))}
            </div>

            {/* Complete 94-Client Gold-on-Obsidian Wall */}
            <div
              style={{
                marginTop: '2rem',
                padding: 'clamp(1.25rem, 3vw, 2.25rem)',
                borderRadius: '1.25rem',
                background: '#160f0b',
                border: '1px solid rgba(196,162,110,0.35)',
              }}
            >
              <div
                style={{
                  fontSize: '0.78rem',
                  letterSpacing: '0.18em',
                  color: '#c4a26e',
                  marginBottom: '1.25rem',
                  textTransform: 'uppercase',
                }}
              >
                COMPLETE CLIENT PORTFOLIO ({ALL_CLIENTS_WALL.length} BRANDS)
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(135px, 1fr))',
                  gap: '0.75rem',
                }}
              >
                {ALL_CLIENTS_WALL.map((brand) => (
                  <div
                    key={brand}
                    style={{
                      padding: '0.85rem 0.65rem',
                      borderRadius: '0.6rem',
                      border: '1px solid rgba(196,162,110,0.18)',
                      background: 'rgba(157,107,83,0.08)',
                      color: '#c4a26e',
                      fontSize: '0.76rem',
                      fontWeight: 600,
                      letterSpacing: '0.07em',
                      textAlign: 'center',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      minHeight: '3.25rem',
                    }}
                  >
                    {brand}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Don't take our Word for it / Trust our Customers (9 Written Testimonials) */}
          <div id="cases-end-trigger" style={{ marginTop: '7rem' }}>
            <div style={{ marginBottom: '2.25rem' }}>
              <div style={{ fontSize: '0.8rem', letterSpacing: '0.16em', opacity: 0.65 }}>TRUST OUR CUSTOMERS</div>
              <h3 className="heading-3">Don&apos;t take our Word for it</h3>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))',
                gap: '1.25rem',
              }}
            >
              {WRITTEN_TESTIMONIALS.map((t) => (
                <div
                  key={t.author + t.badge}
                  style={{
                    padding: '1.5rem',
                    borderRadius: '1rem',
                    border: '1px solid rgba(8,23,62,0.16)',
                    background: 'rgba(255,255,255,0.7)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '1rem',
                  }}
                >
                  <div>
                    <span
                      style={{
                        display: 'inline-block',
                        padding: '0.25rem 0.7rem',
                        borderRadius: '999px',
                        background: '#08173e',
                        color: '#ffffff',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        marginBottom: '0.85rem',
                      }}
                    >
                      {t.badge}
                    </span>
                    <p className="par-4" style={{ opacity: 0.85 }}>
                      &ldquo;{t.quote}&rdquo;
                    </p>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <img
                      src={t.avatar}
                      alt={t.author}
                      style={{ width: '2.5rem', height: '2.5rem', borderRadius: '50%', objectFit: 'cover' }}
                    />
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>{t.author}</div>
                      <div style={{ fontSize: '0.8rem', opacity: 0.65 }}>{t.company}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 7: CONTACTS / LET'S TALK (Dark Theme)
         ==================================================================== */}
      <section id="contacts" className="section-contacts">
        <div className="utopia-container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
              gap: '3rem',
              alignItems: 'start',
            }}
          >
            <div>
              <div style={{ fontSize: '0.82rem', letterSpacing: '0.16em', opacity: 0.7, marginBottom: '0.75rem' }}>
                THINKING ABOUT YOUR NEXT PROJECT?
              </div>
              <h2 className="heading-3" style={{ marginBottom: '1.25rem' }}>
                Change the way you promote your brand.
              </h2>
              <p className="par-2" style={{ opacity: 0.8, marginBottom: '1.75rem' }}>
                Let&apos;s build great projects together. We usually respond within 30 minutes.
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
                <button type="button" onClick={() => setBoostOpen(true)} className="button-main button-main--filled">
                  <span>Boost Your Brand</span>
                  <span className="button-main__arrow">
                    <ArrowUpRight size={15} />
                  </span>
                </button>
                <a href={BRAND_INFO.whatsappUrl} target="_blank" rel="noreferrer" className="button-main">
                  <MessageCircle size={16} />
                  <span>WhatsApp</span>
                </a>
                <a href="tel:09500666668" className="button-main">
                  <Phone size={16} />
                  <span>095006 66668</span>
                </a>
              </div>
            </div>

            {/* Inline Say Hello Form */}
            <div
              style={{
                padding: '2rem',
                borderRadius: '1.25rem',
                border: '1px solid rgba(255,255,255,0.22)',
                background: 'rgba(255,255,255,0.05)',
              }}
            >
              <div className="heading-5" style={{ marginBottom: '1rem' }}>
                Say Hello
              </div>
              {sayHelloSent ? (
                <p className="par-2">Thank you! We&apos;ll reach out within 30 minutes.</p>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSayHelloSent(true);
                  }}
                  style={{ display: 'grid', gap: '0.9rem' }}
                >
                  <p className="par-4" style={{ opacity: 0.82 }}>
                    Hello there, my name is...
                  </p>
                  <input className="modal-input" type="text" required placeholder="Enter Your Name *" />
                  <input
                    className="modal-input"
                    type="text"
                    required
                    placeholder="I am looking for a team to help me with (Short Description) *"
                  />
                  <input className="modal-input" type="email" required placeholder="Your Email Address or Phone *" />
                  <button type="submit" className="button-main button-main--filled" style={{ justifyContent: 'center' }}>
                    Send
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Full-Width Cursor-Interactive LET'S TALK Ticker */}
        <div
          className="ticker-text ticker-text--interactive"
          style={{ marginTop: '4.5rem', color: 'rgba(255,255,255,0.9)' }}
          onMouseEnter={handleTickerEnter}
          onMouseLeave={handleTickerLeave}
          onMouseMove={handleTickerMove}
          onClick={() => setBoostOpen(true)}
        >
          <div className="ticker-text__mover">
            <span className="ticker-text__item">LET&apos;S TALK</span>
            <span className="ticker-text__item">LET&apos;S TALK</span>
            <span className="ticker-text__item">LET&apos;S TALK</span>
            <span className="ticker-text__item">LET&apos;S TALK</span>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 8: FOOTER (Dark #08173e)
         ==================================================================== */}
      <footer className="the-footer">
        <div className="ticker-text small" style={{ borderBottom: '1px solid rgba(255,255,255,0.14)' }}>
          <div className="ticker-text__mover ticker-text__mover--slow">
            <span className="ticker-text__item">
              BIRTH MARQUE · BRANDING AGENCY IN CHENNAI, BENGALURU &amp; HYDERABAD · BRAND · TECH · STUDIO · ALL RIGHTS RESERVED
            </span>
            <span className="ticker-text__item">
              BIRTH MARQUE · BRANDING AGENCY IN CHENNAI, BENGALURU &amp; HYDERABAD · BRAND · TECH · STUDIO · ALL RIGHTS RESERVED
            </span>
          </div>
        </div>

        <div className="utopia-container">
          <div className="the-footer__grid">
            {/* Col 1: Brand + Email Subscribe + Presentation PDF */}
            <div>
              <div className="heading-5" style={{ marginBottom: '0.75rem' }}>
                BIRTH MARQUE
              </div>
              <p className="par-4" style={{ opacity: 0.75 }}>
                Transforming your Ideas to reality. Need our presentation? Download our PDF for PC or Mobile.
              </p>

              <div style={{ display: 'flex', gap: '0.6rem', marginTop: '1rem' }}>
                <button
                  type="button"
                  onClick={() => setBoostOpen(true)}
                  style={{
                    padding: '0.35rem 0.8rem',
                    borderRadius: '999px',
                    border: '1px solid rgba(255,255,255,0.35)',
                    fontSize: '0.78rem',
                  }}
                >
                  PDF: PC
                </button>
                <button
                  type="button"
                  onClick={() => setBoostOpen(true)}
                  style={{
                    padding: '0.35rem 0.8rem',
                    borderRadius: '999px',
                    border: '1px solid rgba(255,255,255,0.35)',
                    fontSize: '0.78rem',
                  }}
                >
                  PDF: Mobile
                </button>
              </div>

              {subscribeSent ? (
                <p className="par-4" style={{ marginTop: '1rem', color: '#8ab4ff' }}>
                  Subscribed! Thank you.
                </p>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubscribeSent(true);
                  }}
                  className="pill-input-wrap"
                >
                  <input type="email" required placeholder="Subscribe with your email" />
                  <button type="submit" className="circle-icon-btn" style={{ width: '2.25rem', height: '2.25rem' }} aria-label="Subscribe">
                    <ArrowUpRight size={15} />
                  </button>
                </form>
              )}
            </div>

            {/* Col 2: Menu */}
            <div>
              <div style={{ fontSize: '0.8rem', opacity: 0.55, marginBottom: '0.9rem', letterSpacing: '0.12em' }}>MENU</div>
              <div style={{ display: 'grid', gap: '0.55rem' }}>
                <a href="#hero">Home</a>
                <a href="#about">About</a>
                <a href="#services">Services</a>
                <a href="#works">Works</a>
                <a href={BRAND_INFO.blogUrl} target="_blank" rel="noreferrer">
                  Blog
                </a>
                <a href="#stories">Stories</a>
                <button type="button" onClick={() => setCareersOpen(true)} style={{ textAlign: 'left' }}>
                  Career
                </button>
                <a href="#contacts">Connect</a>
                <a href={BRAND_INFO.privacyUrl} target="_blank" rel="noreferrer">
                  Privacy Policy
                </a>
              </div>
            </div>

            {/* Col 3: Offices */}
            <div>
              <div style={{ fontSize: '0.8rem', opacity: 0.55, marginBottom: '0.9rem', letterSpacing: '0.12em' }}>OFFICES</div>
              <div style={{ display: 'grid', gap: '1rem' }}>
                {OFFICE_LOCATIONS.map((loc) => (
                  <div key={loc.city}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontWeight: 600, fontSize: '0.9rem' }}>
                      <MapPin size={14} /> {loc.city}
                    </div>
                    <p style={{ fontSize: '0.8rem', opacity: 0.72, margin: '0.25rem 0 0' }}>{loc.address}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Col 4: Direct Contact */}
            <div>
              <div style={{ fontSize: '0.8rem', opacity: 0.55, marginBottom: '0.9rem', letterSpacing: '0.12em' }}>CONNECT</div>
              <div style={{ display: 'grid', gap: '0.55rem', fontSize: '0.9rem' }}>
                <a href={`mailto:${BRAND_INFO.email}`} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Mail size={14} /> {BRAND_INFO.email}
                </a>
                {BRAND_INFO.fullPhones.map((p) => (
                  <a key={p} href={`tel:${p.replace(/\s+/g, '')}`} style={{ opacity: 0.85 }}>
                    {p}
                  </a>
                ))}
              </div>
            </div>

            {/* Col 5: Socials & Credits */}
            <div>
              <div style={{ fontSize: '0.8rem', opacity: 0.55, marginBottom: '0.9rem', letterSpacing: '0.12em' }}>
                JOIN OUR SOCIAL NETWORKS
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem', marginBottom: '1.5rem' }}>
                {SOCIAL_LINKS.map((s) => (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="circle-icon-btn"
                    title={s.name}
                    aria-label={s.name}
                    style={{ fontSize: '0.75rem', fontWeight: 600 }}
                  >
                    {s.short}
                  </a>
                ))}
              </div>
              <div style={{ fontSize: '0.78rem', opacity: 0.6 }}>{BRAND_INFO.poweredBy}</div>
            </div>
          </div>

          <div
            style={{
              textAlign: 'center',
              paddingTop: '1.5rem',
              borderTop: '1px solid rgba(255,255,255,0.12)',
              fontSize: '0.82rem',
              opacity: 0.65,
            }}
          >
            {BRAND_INFO.copyright}
          </div>
        </div>
      </footer>

      {/* Modals */}
      <BoostModal open={boostOpen} onClose={() => setBoostOpen(false)} />
      <EnquiryModal open={enquiryOpen} onClose={() => setEnquiryOpen(false)} />
      <CareersModal
        open={careersOpen}
        onClose={() => setCareersOpen(false)}
        onApply={() => setBoostOpen(true)}
      />
      <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </div>
  );
}
