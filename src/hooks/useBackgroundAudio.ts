import { useCallback, useEffect, useRef, useState } from 'react';
import { CLOSING_SLIDE_INDEX } from '../data/films';

type AudioAvailability = 'checking' | 'ready' | 'unavailable';
type TransitionCue = 'advance' | 'swell';

export function useBackgroundAudio(currentSlide: number) {
  const musicRef = useRef<HTMLAudioElement | null>(null);
  const cueRefs = useRef<Record<TransitionCue, HTMLAudioElement | null>>({ advance: null, swell: null });
  const fadeFrameRef = useRef<number | null>(null);
  const startedRef = useRef(false);
  const previousSlideRef = useRef(currentSlide);
  const volumeRef = useRef(0.2);
  const sfxMutedRef = useRef(false);
  const [availability, setAvailability] = useState<AudioAvailability>('checking');
  const [sfxAvailability, setSfxAvailability] = useState<AudioAvailability>('checking');
  const [muted, setMuted] = useState(true);
  const [started, setStarted] = useState(false);
  const [sfxMuted, setSfxMuted] = useState(false);
  const [volume, setVolumeState] = useState(volumeRef.current);

  const cancelFade = useCallback(() => {
    if (fadeFrameRef.current !== null) {
      cancelAnimationFrame(fadeFrameRef.current);
      fadeFrameRef.current = null;
    }
  }, []);

  const fadeTo = useCallback(
    (target: number, duration: number) => {
      const audio = musicRef.current;
      if (!audio) return;
      cancelFade();
      const initial = audio.volume;
      const start = performance.now();

      const tick = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = progress * progress * (3 - 2 * progress);
        audio.volume = initial + (target - initial) * eased;
        if (progress < 1) {
          fadeFrameRef.current = requestAnimationFrame(tick);
        } else {
          fadeFrameRef.current = null;
        }
      };
      fadeFrameRef.current = requestAnimationFrame(tick);
    },
    [cancelFade],
  );

  useEffect(() => {
    const baseUrl = import.meta.env.BASE_URL;
    const music = new Audio(`${baseUrl}audio/background.mp3`);
    const advance = new Audio(`${baseUrl}audio/film-advance.mp3`);
    const swell = new Audio(`${baseUrl}audio/chapter-swell.mp3`);
    music.loop = true;
    music.preload = 'auto';
    music.volume = volumeRef.current;
    music.muted = true;
    advance.preload = 'auto';
    swell.preload = 'auto';
    musicRef.current = music;
    cueRefs.current = { advance, swell };

    const handleReady = () => setAvailability('ready');
    const handleError = () => {
      setAvailability('unavailable');
      setMuted(true);
    };
    music.addEventListener('canplay', handleReady);
    music.addEventListener('error', handleError);

    let readyCues = 0;
    const handleCueReady = () => {
      readyCues += 1;
      if (readyCues === 2) setSfxAvailability('ready');
    };
    const handleCueError = () => setSfxAvailability('unavailable');
    for (const cue of [advance, swell]) {
      cue.addEventListener('canplay', handleCueReady);
      cue.addEventListener('error', handleCueError);
      cue.load();
    }
    music.load();

    return () => {
      cancelFade();
      for (const audio of [music, advance, swell]) audio.pause();
      music.removeEventListener('canplay', handleReady);
      music.removeEventListener('error', handleError);
      for (const cue of [advance, swell]) {
        cue.removeEventListener('canplay', handleCueReady);
        cue.removeEventListener('error', handleCueError);
      }
      musicRef.current = null;
      cueRefs.current = { advance: null, swell: null };
    };
  }, [cancelFade]);

  const startAudio = useCallback(async () => {
    startedRef.current = true;
    setStarted(true);
    const music = musicRef.current;
    if (!music || availability === 'unavailable') return;
    try {
      cancelFade();
      music.volume = 0;
      music.muted = false;
      await music.play();
      setMuted(false);
      setAvailability('ready');
      fadeTo(currentSlide === CLOSING_SLIDE_INDEX ? 0 : volumeRef.current, 2500);
    } catch {
      setAvailability('unavailable');
      setMuted(true);
    }
  }, [availability, cancelFade, currentSlide, fadeTo]);

  const toggleMute = useCallback(() => {
    const music = musicRef.current;
    if (!music || availability === 'unavailable') return;
    if (!startedRef.current) {
      void startAudio();
      return;
    }
    const nextMuted = !music.muted;
    music.muted = nextMuted;
    setMuted(nextMuted);
  }, [availability, startAudio]);

  const toggleSfx = useCallback(() => {
    if (sfxAvailability === 'unavailable') return;
    if (!startedRef.current) void startAudio();
    setSfxMuted((current) => {
      sfxMutedRef.current = !current;
      return !current;
    });
  }, [sfxAvailability, startAudio]);

  const setVolume = useCallback(
    (nextVolume: number) => {
      const safeVolume = Math.min(Math.max(nextVolume, 0), 1);
      volumeRef.current = safeVolume;
      setVolumeState(safeVolume);
      cancelFade();
      if (musicRef.current) musicRef.current.volume = safeVolume;
    },
    [cancelFade],
  );

  useEffect(() => {
    if (!startedRef.current || !musicRef.current) return;
    fadeTo(currentSlide === CLOSING_SLIDE_INDEX ? 0 : volumeRef.current,
      currentSlide === CLOSING_SLIDE_INDEX ? 5000 : 1200);
  }, [currentSlide, fadeTo]);

  useEffect(() => {
    const previousSlide = previousSlideRef.current;
    previousSlideRef.current = currentSlide;
    if (previousSlide === currentSlide || !startedRef.current || sfxMutedRef.current || sfxAvailability !== 'ready') return;

    const cue: TransitionCue | null = currentSlide === CLOSING_SLIDE_INDEX
      ? 'swell'
      : currentSlide >= 3 && currentSlide <= 7
        ? 'advance'
        : null;
    if (!cue) return;
    const audio = cueRefs.current[cue];
    if (!audio) return;
    audio.pause();
    audio.currentTime = 0;
    // The shared volume control also scales SFX; cues stay well below speech.
    audio.volume = volumeRef.current * (cue === 'advance' ? 0.45 : 0.65);
    void audio.play().catch(() => {
      // A browser may still require a more explicit gesture; never force playback.
    });
  }, [currentSlide, sfxAvailability]);

  return {
    availability,
    muted,
    started,
    volume,
    startAudio,
    toggleMute,
    setVolume,
    sfxAvailability,
    sfxMuted,
    toggleSfx,
  };
}

export type BackgroundAudio = ReturnType<typeof useBackgroundAudio>;
