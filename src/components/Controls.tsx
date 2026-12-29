import type { BackgroundAudio } from '../hooks/useBackgroundAudio';

interface ControlsProps {
  currentIndex: number;
  total: number;
  label: string;
  overview: boolean;
  fullscreen: boolean;
  audio: BackgroundAudio;
  onPrevious: () => void;
  onNext: () => void;
  onOverview: () => void;
  onFullscreen: () => void;
}

function SoundIcon({ muted }: { muted: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 9v6h4l5 4V5L8 9H4Z" />
      {muted ? (
        <path d="m17 9 5 5m0-5-5 5" />
      ) : (
        <>
          <path d="M16 9.5c1.3 1.4 1.3 3.6 0 5" />
          <path d="M18.5 7c2.7 2.8 2.7 7.2 0 10" />
        </>
      )}
    </svg>
  );
}

function CueIcon({ muted }: { muted: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="4" y="5" width="16" height="14" />
      <path d="M8 5v14M16 5v14M4 9h4M4 15h4M16 9h4M16 15h4" />
      {muted && <path d="m5 4 14 16" />}
    </svg>
  );
}

export function Controls({
  currentIndex,
  total,
  label,
  overview,
  fullscreen,
  audio,
  onPrevious,
  onNext,
  onOverview,
  onFullscreen,
}: ControlsProps) {
  const audioLabel = audio.availability === 'unavailable'
    ? 'NO MUSIC'
    : audio.availability === 'checking'
      ? 'MUSIC'
      : audio.muted
        ? 'MUSIC OFF'
        : 'MUSIC ON';
  const sfxLabel = audio.sfxAvailability === 'unavailable'
    ? 'NO SFX'
    : audio.sfxAvailability === 'checking'
      ? 'SFX'
      : audio.sfxMuted
        ? 'SFX OFF'
        : 'SFX ON';

  return (
    <div className="deck-chrome" aria-label="Presentation controls">
      <div className="progress-track" role="progressbar" aria-label="Presentation progress" aria-valuemin={1} aria-valuemax={total} aria-valuenow={currentIndex + 1}>
        <span style={{ transform: `scaleX(${(currentIndex + 1) / total})` }} />
      </div>
      <div className="deck-controls">
        <div className="slide-position">
          <span className="slide-count">{String(currentIndex + 1).padStart(2, '0')} <i>/</i> {String(total).padStart(2, '0')}</span>
          <span className="slide-label">{overview ? 'Overview' : label}</span>
        </div>

        <div className="control-group control-group--nav">
          <button type="button" className="icon-button" onClick={onPrevious} disabled={overview || currentIndex === 0} aria-label="Previous slide" title="Previous slide · Left arrow">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7" /></svg>
          </button>
          <button type="button" className="icon-button" onClick={onNext} disabled={overview || currentIndex === total - 1} aria-label="Next slide" title="Next slide · Right arrow or Space">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg>
          </button>
          <button type="button" className={`text-button ${overview ? 'is-active' : ''}`} onClick={onOverview} aria-pressed={overview} title="Toggle overview · Escape">
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="6" height="6" /><rect x="14" y="4" width="6" height="6" /><rect x="4" y="14" width="6" height="6" /><rect x="14" y="14" width="6" height="6" /></svg>
            <span>OVERVIEW</span>
          </button>
        </div>

        <div className="control-group control-group--utilities">
          <div className={`audio-controls ${audio.availability === 'unavailable' ? 'is-unavailable' : ''}`}>
            <button
              type="button"
              className="text-button"
              onClick={audio.toggleMute}
              disabled={audio.availability === 'unavailable'}
              aria-label={audio.availability === 'unavailable' ? 'Background music unavailable — NO MUSIC' : audio.muted ? 'Unmute background music' : 'Mute background music'}
              aria-pressed={audio.availability === 'unavailable' ? undefined : !audio.muted}
              title={audio.availability === 'unavailable' ? 'Music file missing · public/audio/background.mp3' : 'Toggle music · M'}
            >
              <SoundIcon muted={audio.muted || audio.availability === 'unavailable'} />
              <span>{audioLabel}</span>
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={audio.volume}
              onChange={(event) => audio.setVolume(Number(event.target.value))}
              disabled={audio.availability === 'unavailable'}
              aria-label="Background music volume"
              title="Music and sound-effects volume"
            />
            <button
              type="button"
              className={`text-button sfx-button ${audio.sfxAvailability === 'unavailable' ? 'is-unavailable' : ''}`}
              onClick={audio.toggleSfx}
              disabled={audio.sfxAvailability === 'unavailable'}
              aria-label={audio.sfxAvailability === 'unavailable' ? 'Transition sound effects unavailable — NO SFX' : audio.sfxMuted ? 'Enable transition sound effects' : 'Disable transition sound effects'}
              aria-pressed={audio.sfxAvailability === 'unavailable' ? undefined : !audio.sfxMuted}
              title={audio.sfxAvailability === 'unavailable' ? 'Transition audio files missing · public/audio/' : 'Toggle transition sound effects · S'}
            >
              <CueIcon muted={audio.sfxMuted || audio.sfxAvailability === 'unavailable'} />
              <span>{sfxLabel}</span>
            </button>
          </div>
          <button type="button" className="icon-button fullscreen-button" onClick={onFullscreen} aria-label={fullscreen ? 'Exit fullscreen' : 'Enter fullscreen'} title="Toggle fullscreen · F">
            <svg viewBox="0 0 24 24" aria-hidden="true">{fullscreen ? <path d="M9 4v5H4m11-5v5h5M9 20v-5H4m11 5v-5h5" /> : <path d="M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5" />}</svg>
          </button>
        </div>
      </div>
    </div>
  );
}
