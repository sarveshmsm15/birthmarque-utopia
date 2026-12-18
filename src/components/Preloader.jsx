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
      onFinish?.();
    }, 900);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className={`the-preloader ${done ? 'is-done' : ''}`} aria-hidden={done}>
      <div className="the-preloader__center">
        <div className="the-preloader__circle" />
        <EightPointStar className="the-preloader__star" />
      </div>
    </div>
  );
}
