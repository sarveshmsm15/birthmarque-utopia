import { useEffect, useState } from 'react';

export function EightPointStar({ className = '', style = {} }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <path
        d="M32 2L37.8 20.6L55 11L44.8 27.6L62 32L44.8 36.4L55 53L37.8 43.4L32 62L26.2 43.4L9 53L19.2 36.4L2 32L19.2 27.6L9 11L26.2 20.6L32 2Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function Preloader({ onFinish }) {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDone(true);
      onFinish?.(false);
    }, 1150);
    return () => clearTimeout(timer);
  }, [onFinish]);

  const enterWithSound = (withSound) => {
    setDone(true);
    onFinish?.(withSound);
  };

  return (
    <div className={`the-preloader ${done ? 'is-done' : ''}`} aria-hidden={done}>
      <div className="the-preloader__center">
        <div className="the-preloader__circle" />
        <EightPointStar className="the-preloader__star" />
      </div>

      <div className="the-preloader__bottom">
        <span style={{ fontSize: '0.85rem', letterSpacing: '0.16em', opacity: 0.75, textTransform: 'uppercase' }}>
          Birth Marque — Brand · Tech · Studio
        </span>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button
            type="button"
            onClick={() => enterWithSound(true)}
            className="button-main"
            style={{ padding: '0.55rem 1.15rem', fontSize: '0.8rem' }}
          >
            Enter with Sound
          </button>
          <button
            type="button"
            onClick={() => enterWithSound(false)}
            className="button-main button-main--filled"
            style={{ padding: '0.55rem 1.15rem', fontSize: '0.8rem' }}
          >
            Skip
          </button>
        </div>
      </div>
    </div>
  );
}
