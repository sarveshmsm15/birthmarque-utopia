import { ArrowUpRight } from 'lucide-react';

export function EqualizerBars() {
  return (
    <svg className="equalizer-svg" viewBox="0 0 24 18" aria-hidden="true">
      <rect x="0" y="0" width="2.5" height="18" rx="1" />
      <rect x="4" y="0" width="2.5" height="18" rx="1" />
      <rect x="8" y="0" width="2.5" height="18" rx="1" />
      <rect x="12" y="0" width="2.5" height="18" rx="1" />
      <rect x="16" y="0" width="2.5" height="18" rx="1" />
      <rect x="20" y="0" width="2.5" height="18" rx="1" />
    </svg>
  );
}

export default function StickyFooter({ isHidden, isPlaying, onToggleAudio, onOpenBoost }) {
  return (
    <div className={`the-sticky-footer ${isHidden ? 'is-hidden' : ''}`}>
      <div className="utopia-container the-sticky-footer__inner">
        <button
          type="button"
          onClick={onToggleAudio}
          className={`the-audio-button ${isPlaying ? 'is-playing' : ''}`}
          aria-label={isPlaying ? 'Mute ambient sound' : 'Play ambient sound'}
        >
          <EqualizerBars />
          <span style={{ fontSize: '0.78rem', fontWeight: 500, letterSpacing: '0.08em' }}>
            {isPlaying ? 'SOUND ON' : 'SOUND'}
          </span>
        </button>

        <button
          type="button"
          onClick={onOpenBoost}
          className="button-main button-main--filled"
          style={{ padding: '0.6rem 1.2rem', fontSize: '0.85rem' }}
        >
          <span>SAY HI!</span>
          <span className="button-main__arrow">
            <ArrowUpRight size={15} />
          </span>
        </button>
      </div>
    </div>
  );
}
