import { useCallback, useEffect, useRef, useState } from 'react';
import Reveal from 'reveal.js';
import { gsap } from 'gsap';
import { Controls } from './components/Controls';
import { Overview } from './components/Overview';
import { PresentationSlides } from './components/Slides';
import { CLOSING_SLIDE_INDEX, SLIDE_COUNT, slideIndexForRank, slideLabels } from './data/films';
import { useBackgroundAudio } from './hooks/useBackgroundAudio';

export default function App() {
  const revealElementRef = useRef<HTMLDivElement>(null);
  const deckRef = useRef<Reveal.Api | null>(null);
  const lastFocusRef = useRef<HTMLElement | null>(null);
  const [ready, setReady] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [overview, setOverview] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const audio = useBackgroundAudio(currentIndex);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await document.documentElement.requestFullscreen();
      }
    } catch {
      // Fullscreen can be denied by the browser or classroom display policy.
    }
  }, []);

  useEffect(() => {
    const handleFullscreen = () => setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', handleFullscreen);
    return () => document.removeEventListener('fullscreenchange', handleFullscreen);
  }, []);

  useEffect(() => {
    if (!revealElementRef.current) return;
    window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const deck = new Reveal(revealElementRef.current, {
      width: 1920,
      height: 1080,
      margin: 0,
      minScale: 0.05,
      maxScale: 1,
      center: false,
      hash: false,
      controls: false,
      progress: false,
      keyboard: false,
      overview: false,
      transition: reducedMotion ? 'none' : 'fade',
      transitionSpeed: 'default',
      backgroundTransition: 'none',
      viewDistance: 1,
      mobileViewDistance: 1,
      disableLayout: false,
    });
    deckRef.current = deck;

    const handleSlideChanged = (event: Event) => {
      setCurrentIndex((event as Event & { indexh: number }).indexh);
    };

    void deck.initialize().then(() => {
      deck.slide(0, 0, 0);
      deck.on('slidechanged', handleSlideChanged);
      setReady(true);
    });

    return () => {
      deck.off('slidechanged', handleSlideChanged);
      deck.destroy();
      deckRef.current = null;
    };
  }, []);

  const restoreFocus = useCallback((target: HTMLElement | null) => {
    window.requestAnimationFrame(() => {
      if (target?.isConnected) {
        target.focus({ preventScroll: true });
      } else {
        revealElementRef.current?.focus({ preventScroll: true });
      }
    });
  }, []);

  const closeOverview = useCallback(() => {
    if (!overview) return;
    setOverview(false);
    restoreFocus(lastFocusRef.current);
  }, [overview, restoreFocus]);

  const toggleOverview = useCallback(() => {
    if (overview) {
      closeOverview();
      return;
    }
    lastFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setOverview(true);
  }, [closeOverview, overview]);

  useEffect(() => {
    if (!ready) return;
    const handleKeyboard = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      const target = event.target as HTMLElement | null;
      if (target?.matches('input, textarea, select, [contenteditable="true"]')) return;
      if (target?.closest('button') && event.key === ' ') return;
      const deck = deckRef.current;
      if (!deck) return;

      if (overview) {
        if (event.key === 'Escape') {
          toggleOverview();
        } else if (event.key === 'f' || event.key === 'F') {
          void toggleFullscreen();
        } else if (event.key === 'm' || event.key === 'M') {
          audio.toggleMute();
        } else if (event.key === 's' || event.key === 'S') {
          audio.toggleSfx();
        } else {
          return;
        }
        event.preventDefault();
        return;
      }

      switch (event.key) {
        case 'ArrowRight':
        case 'PageDown':
          deck.next();
          break;
        case ' ':
          deck.next();
          break;
        case 'ArrowLeft':
        case 'PageUp':
          deck.prev();
          break;
        case 'Home':
          deck.slide(0);
          break;
        case 'End':
          deck.slide(SLIDE_COUNT - 1);
          break;
        case 'Escape':
          toggleOverview();
          break;
        case 'f':
        case 'F':
          void toggleFullscreen();
          break;
        case 'm':
        case 'M':
          audio.toggleMute();
          break;
        case 's':
        case 'S':
          audio.toggleSfx();
          break;
        default:
          return;
      }
      event.preventDefault();
    };
    document.addEventListener('keydown', handleKeyboard);
    return () => document.removeEventListener('keydown', handleKeyboard);
  }, [audio, overview, ready, toggleFullscreen, toggleOverview]);

  useEffect(() => {
    if (!ready || !deckRef.current) return;
    const section = deckRef.current.getSlides()[currentIndex];
    if (!section) return;
    const items = section.querySelectorAll('[data-animate="item"]');
    const posters = section.querySelectorAll('[data-animate="poster"]');
    const stills = section.querySelectorAll('[data-animate="still"]');
    const stillImages = section.querySelectorAll('[data-animate="still-image"]');
    const passages = section.querySelectorAll('[data-animate="passage"]');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
      gsap.set([...items, ...posters, ...stills, ...stillImages, ...passages], { clearProps: 'all' });
      return;
    }

    const timeline = gsap.timeline();
    timeline.fromTo(
      stills,
      { autoAlpha: 0, clipPath: 'inset(0 0 100% 0)' },
      { autoAlpha: 1, clipPath: 'inset(0 0 0% 0)', duration: 0.85, stagger: { amount: 0.25 }, ease: 'power2.out', clearProps: 'clip-path,opacity,visibility' },
      0.02,
    );
    timeline.fromTo(
      stillImages,
      { scale: 1.06 },
      { scale: 1, duration: 1.8, stagger: { amount: 0.25 }, ease: 'power2.out', clearProps: 'transform' },
      0.02,
    );
    timeline.fromTo(
      posters,
      { autoAlpha: 0, scale: 1.025 },
      { autoAlpha: 1, scale: 1, duration: 0.8, stagger: { amount: 0.35 }, ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
      0.05,
    );
    timeline.fromTo(
      items,
      { autoAlpha: 0, y: 16 },
      { autoAlpha: 1, y: 0, duration: 0.65, stagger: { amount: 0.5 }, ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
      0.12,
    );
    timeline.fromTo(
      passages,
      { autoAlpha: 0, y: 12 },
      { autoAlpha: 1, y: 0, duration: 0.85, stagger: { amount: 1.5 }, ease: 'power2.out', clearProps: 'transform,opacity,visibility' },
      0.5,
    );
    return () => {
      timeline.kill();
    };
  }, [currentIndex, ready]);

  const handleStart = useCallback(() => {
    void audio.startAudio();
    void toggleFullscreen();
  }, [audio, toggleFullscreen]);

  const handleSelectFilm = useCallback((rank: number) => {
    deckRef.current?.slide(slideIndexForRank(rank));
  }, []);

  const handleSelectSlide = useCallback((index: number) => {
    deckRef.current?.slide(index);
    setOverview(false);
    window.requestAnimationFrame(() => revealElementRef.current?.focus({ preventScroll: true }));
  }, []);

  const handlePrevious = useCallback(() => deckRef.current?.prev(), []);
  const handleNext = useCallback(() => deckRef.current?.next(), []);

  return (
    <main className={`presentation-app ${overview ? 'is-overview' : ''}`}>
      <div className="grain" aria-hidden="true" />
      <div
        className="reveal"
        ref={revealElementRef}
        tabIndex={-1}
        aria-hidden={overview || undefined}
        inert={overview ? true : undefined}
      >
        <div className="slides">
          <PresentationSlides onStart={handleStart} onSelectFilm={handleSelectFilm} onNext={handleNext} />
        </div>
      </div>
      {overview && (
        <Overview currentIndex={currentIndex} onSelect={handleSelectSlide} onClose={closeOverview} />
      )}
      <Controls
        currentIndex={currentIndex}
        total={SLIDE_COUNT}
        label={slideLabels[currentIndex] ?? ''}
        overview={overview}
        fullscreen={fullscreen}
        audio={audio}
        onPrevious={handlePrevious}
        onNext={handleNext}
        onOverview={toggleOverview}
        onFullscreen={() => void toggleFullscreen()}
      />
      <p className="sr-only" aria-live="polite">Slide {currentIndex + 1} of {SLIDE_COUNT}: {slideLabels[currentIndex]}</p>
      {overview && (
        <p className="sr-only" aria-live="polite">Overview open. Use Tab to browse slides and Enter to select, or Escape to close.</p>
      )}
      {currentIndex === CLOSING_SLIDE_INDEX && <span className="sr-only">Closing slide. Music fades out.</span>}
    </main>
  );
}
