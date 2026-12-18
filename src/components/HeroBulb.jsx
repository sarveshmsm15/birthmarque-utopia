import { useState } from 'react';

export default function HeroBulb() {
  const [isLit, setIsLit] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -14;
    setTilt({ x, y });
  };

  return (
    <div
      onClick={() => setIsLit((prev) => !prev)}
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setIsLit((prev) => !prev);
        }
      }}
      aria-pressed={isLit}
      aria-label={isLit ? 'Turn off idea bulb' : 'Click to turn on idea bulb'}
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        cursor: 'pointer',
        userSelect: 'none',
      }}
    >
      {/* Warm golden glow bloom behind bulb when ON */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          width: 'clamp(16rem, 26vw, 28rem)',
          height: 'clamp(16rem, 26vw, 28rem)',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(255, 208, 102, 0.72) 0%, rgba(196, 162, 110, 0.32) 42%, transparent 72%)',
          opacity: isLit ? 1 : 0,
          transform: isLit ? 'scale(1.12)' : 'scale(0.65)',
          transition: 'opacity 0.65s cubic-bezier(0.25, 1, 0.5, 1), transform 0.85s cubic-bezier(0.25, 1, 0.5, 1)',
          pointerEvents: 'none',
          filter: 'blur(18px)',
        }}
      />

      {/* Interactive Bulb Image */}
      <div
        style={{
          position: 'relative',
          height: '100%',
          maxHeight: 'clamp(17rem, 29vw, 30rem)',
          aspectRatio: '3 / 4',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `perspective(900px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg) scale(${isLit ? 1.04 : 0.98})`,
          transition: 'transform 0.55s cubic-bezier(0.25, 1, 0.5, 1)',
        }}
      >
        <img
          src="./images/hero-bulb.jpg"
          alt="Birth Marque Idea Bulb"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            borderRadius: '1.25rem',
            mixBlendMode: isLit ? 'lighten' : 'normal',
            filter: isLit
              ? 'brightness(1.14) saturate(1.22) drop-shadow(0 0 28px rgba(255, 205, 95, 0.65))'
              : 'brightness(0.32) saturate(0.25) contrast(1.15)',
            WebkitMaskImage: 'radial-gradient(ellipse at center, #000 58%, transparent 96%)',
            maskImage: 'radial-gradient(ellipse at center, #000 58%, transparent 96%)',
            transition: 'filter 0.65s cubic-bezier(0.25, 1, 0.5, 1)',
          }}
        />
      </div>

      {/* Subtle Interactive Hint Pill */}
      <span
        style={{
          marginTop: '0.6rem',
          padding: '0.35rem 0.9rem',
          borderRadius: '999px',
          border: '1px solid rgba(255,255,255,0.35)',
          background: isLit ? 'rgba(255, 205, 95, 0.2)' : 'rgba(0, 0, 0, 0.28)',
          color: '#ffffff',
          fontSize: '0.72rem',
          fontWeight: 500,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          transition: 'background 0.4s ease, border-color 0.4s ease',
        }}
      >
        {isLit ? 'Idea Lit · Click to Dim' : 'Click Bulb to Turn On'}
      </span>
    </div>
  );
}
