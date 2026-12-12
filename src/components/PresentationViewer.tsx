import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  Maximize2,
  Minimize2,
  NotebookPen,
  X,
  ZoomIn,
} from "lucide-react";
import { PRESENTATION_SLIDES } from "../data/slidesData";
import { PAPER_META } from "../data/paperData";

interface PresentationViewerProps {
  mode: "embedded" | "standalone";
  initialSlide?: number;
}

export function PresentationViewer({ mode, initialSlide = 0 }: PresentationViewerProps) {
  const [currentIndex, setCurrentIndex] = useState(() =>
    Math.min(Math.max(initialSlide, 0), PRESENTATION_SLIDES.length - 1),
  );
  const [direction, setDirection] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showNotes, setShowNotes] = useState(mode === "standalone");
  const [zoomedSlide, setZoomedSlide] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const totalSlides = PRESENTATION_SLIDES.length;
  const activeSlide = PRESENTATION_SLIDES[currentIndex];
  const progressPct = ((currentIndex + 1) / totalSlides) * 100;

  const goToSlide = useCallback(
    (nextIndex: number) => {
      if (nextIndex < 0 || nextIndex >= totalSlides || nextIndex === currentIndex) return;
      setDirection(nextIndex > currentIndex ? 1 : -1);
      setCurrentIndex(nextIndex);
    },
    [currentIndex, totalSlides],
  );

  const goNext = useCallback(() => {
    if (currentIndex < totalSlides - 1) {
      setDirection(1);
      setCurrentIndex((prev) => prev + 1);
    }
  }, [currentIndex, totalSlides]);

  const goPrev = useCallback(() => {
    if (currentIndex > 0) {
      setDirection(-1);
      setCurrentIndex((prev) => prev - 1);
    }
  }, [currentIndex]);

  const toggleFullscreen = useCallback(async () => {
    const el = stageRef.current;
    if (!el) return;
    try {
      if (!document.fullscreenElement) {
        await el.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fallback gracefully if fullscreen is blocked by iframe/browser policy
      setIsFullscreen((prev) => !prev);
    }
  }, []);

  const exitPresentation = useCallback(async () => {
    if (document.fullscreenElement) {
      try {
        await document.exitFullscreen();
      } catch {
        // ignore
      }
    }
    setIsFullscreen(false);
    if (mode === "standalone") {
      navigate("/");
    }
  }, [mode, navigate]);

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", handleFsChange);
    return () => document.removeEventListener("fullscreenchange", handleFsChange);
  }, []);

  // Keyboard navigation (presenter-controlled, no autoplay)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return;

      if (e.key === "ArrowRight" || e.key === "PageDown") {
        e.preventDefault();
        goNext();
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        goPrev();
      } else if (e.key === "Home") {
        e.preventDefault();
        goToSlide(0);
      } else if (e.key === "End") {
        e.preventDefault();
        goToSlide(totalSlides - 1);
      } else if (e.key.toLowerCase() === "f" && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        toggleFullscreen();
      } else if (e.key === "Escape") {
        if (zoomedSlide) {
          setZoomedSlide(false);
        } else if (isFullscreen) {
          exitPresentation();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [exitPresentation, goNext, goPrev, goToSlide, isFullscreen, toggleFullscreen, totalSlides, zoomedSlide]);

  return (
    <div
      ref={stageRef}
      className={`${
        isFullscreen
          ? "fixed inset-0 z-50 flex flex-col bg-[#071529] text-white p-3 sm:p-5 overflow-y-auto"
          : mode === "standalone"
            ? "min-h-screen flex flex-col bg-[#071529] text-white"
            : "rounded-2xl border border-[var(--color-border-strong)] bg-[#0B1F3A] text-white shadow-[0_24px_60px_-24px_rgba(11,31,58,0.55)] overflow-hidden"
      }`}
    >
      {/* Top Presenter Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#071529]/90 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          {mode === "standalone" && (
            <button
              type="button"
              onClick={exitPresentation}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/15 transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Exit Presentation</span>
            </button>
          )}
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded bg-[var(--color-ieee-blue)] px-2 py-0.5 text-[11px] font-bold tracking-wide text-white">
                {PAPER_META.conferenceShort}
              </span>
              <span className="text-xs font-semibold text-white/80">
                Paper ID: {PAPER_META.paperId}
              </span>
            </div>
            <p className="mt-0.5 text-xs sm:text-sm font-medium text-white truncate max-w-[240px] sm:max-w-md lg:max-w-xl">
              Slide {activeSlide.id}: {activeSlide.title}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Slide counter */}
          <span
            aria-live="polite"
            className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-xs font-semibold text-white"
          >
            {String(currentIndex + 1).padStart(2, "0")} / {String(totalSlides).padStart(2, "0")}
          </span>

          {/* Toggle presenter notes */}
          <button
            type="button"
            onClick={() => setShowNotes((prev) => !prev)}
            aria-pressed={showNotes}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              showNotes
                ? "border-[var(--color-purple)] bg-[var(--color-purple)]/25 text-white"
                : "border-white/15 bg-white/5 text-white/85 hover:bg-white/15"
            }`}
          >
            <NotebookPen className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Notes</span>
          </button>

          {/* Zoom full-resolution slide */}
          <button
            type="button"
            onClick={() => setZoomedSlide(true)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white/90 hover:bg-white/15 transition-colors cursor-pointer"
          >
            <ZoomIn className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Full Res</span>
          </button>

          {/* Download slides PDF */}
          <a
            href={PAPER_META.slidesPdfPath}
            download
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white/90 hover:bg-white/15 transition-colors"
            title="Download Presentation Slides (PDF)"
          >
            <Download className="h-3.5 w-3.5" />
            <span className="hidden md:inline">Deck PDF</span>
          </a>

          {/* Dedicated route shortcut when embedded */}
          {mode === "embedded" && (
            <Link
              to="/presentation"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white/90 hover:bg-white/15 transition-colors"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span className="hidden md:inline">Presenter Route</span>
            </Link>
          )}

          {/* Fullscreen toggle */}
          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? "Exit fullscreen presentation" : "Enter fullscreen presentation"}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--color-ieee-blue)] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#174AD6] transition-colors cursor-pointer"
          >
            {isFullscreen ? (
              <>
                <Minimize2 className="h-3.5 w-3.5" />
                <span>Exit Fullscreen</span>
              </>
            ) : (
              <>
                <Maximize2 className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Fullscreen</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-1 w-full bg-white/10">
        <motion.div
          className="h-full bg-gradient-to-r from-[var(--color-ieee-blue)] to-[var(--color-purple)]"
          initial={false}
          animate={{ width: `${progressPct}%` }}
          transition={{ duration: 0.28, ease: "easeOut" }}
        />
      </div>

      {/* Main Slide Stage + Optional Presenter Notes */}
      <div
        className={`flex-1 grid grid-cols-1 ${
          showNotes ? "lg:grid-cols-12" : ""
        } gap-4 p-4 sm:p-6 items-center`}
      >
        <div className={showNotes ? "lg:col-span-9" : "mx-auto w-full max-w-6xl"}>
          {/* Strict 16:9 Slide Container */}
          <div className="relative mx-auto w-full aspect-video overflow-hidden rounded-xl border border-white/15 bg-white shadow-2xl">
            <AnimatePresence initial={false} mode="wait" custom={direction}>
              <motion.img
                key={activeSlide.id}
                src={activeSlide.imagePath}
                alt={`Slide ${activeSlide.id}: ${activeSlide.title}`}
                custom={direction}
                initial={{ opacity: 0, x: direction > 0 ? 28 : -28 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction > 0 ? -28 : 28 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full object-contain select-none"
                draggable={false}
              />
            </AnimatePresence>

            {/* Left / Right Overlay Controls */}
            <button
              type="button"
              onClick={goPrev}
              disabled={currentIndex === 0}
              aria-label="Previous slide"
              className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-navy)]/75 text-white backdrop-blur-sm transition-all hover:bg-[var(--color-navy)] disabled:opacity-25 disabled:cursor-not-allowed cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={goNext}
              disabled={currentIndex === totalSlides - 1}
              aria-label="Next slide"
              className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-navy)]/75 text-white backdrop-blur-sm transition-all hover:bg-[var(--color-navy)] disabled:opacity-25 disabled:cursor-not-allowed cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Primary Controls Footer */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                disabled={currentIndex === 0}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/15 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                onClick={goNext}
                disabled={currentIndex === totalSlides - 1}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--color-ieee-blue)] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#174AD6] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <p className="text-xs text-white/70">
              Use <kbd className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[11px]">←</kbd>{" "}
              <kbd className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[11px]">→</kbd>{" "}
              keys to navigate ·{" "}
              <kbd className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[11px]">F</kbd>{" "}
              fullscreen · Manual presenter control
            </p>
          </div>
        </div>

        {/* Optional Presenter Notes Panel */}
        {showNotes && (
          <aside className="lg:col-span-3 flex flex-col justify-between rounded-xl border border-white/12 bg-white/5 p-4 sm:p-5">
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#9DBBFF]">
                  Presenter Guide
                </span>
                <span className="font-mono text-xs text-white/70">
                  Slide {activeSlide.id}/{totalSlides}
                </span>
              </div>

              <h3 className="mt-3 font-display text-base font-bold text-white">
                {activeSlide.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-white/75">
                {activeSlide.sectionSummary}
              </p>

              <ul className="mt-4 space-y-2.5 border-t border-white/10 pt-3">
                {activeSlide.presenterNotes.map((note) => (
                  <li
                    key={note}
                    className="flex items-start gap-2 text-xs leading-relaxed text-white/85"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-purple)]" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 border-t border-white/10 pt-3 flex flex-col gap-2">
              <a
                href={PAPER_META.slidesPdfPath}
                download
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-white hover:bg-white/15"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>Download Slide Deck (PDF)</span>
              </a>
            </div>
          </aside>
        )}
      </div>

      {/* 9-Slide Thumbnail Strip */}
      <div className="border-t border-white/10 bg-[#071529]/85 px-4 py-3 sm:px-6">
        <div
          role="tablist"
          aria-label="Presentation slide thumbnails"
          className="thin-scrollbar flex items-center gap-3 overflow-x-auto pb-1"
        >
          {PRESENTATION_SLIDES.map((slide, idx) => {
            const isSelected = idx === currentIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => goToSlide(idx)}
                className={`group shrink-0 rounded-lg border p-1 text-left transition-all cursor-pointer ${
                  isSelected
                    ? "border-[var(--color-purple)] bg-white/15 ring-1 ring-[var(--color-purple)]"
                    : "border-white/15 bg-white/5 opacity-75 hover:opacity-100 hover:border-white/40"
                }`}
              >
                <div className="relative h-14 w-24 overflow-hidden rounded bg-white">
                  <img
                    src={slide.imagePath}
                    alt={`Thumbnail ${slide.id}: ${slide.shortTitle}`}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute bottom-0.5 right-1 rounded bg-[var(--color-navy)]/85 px-1 text-[10px] font-bold text-white">
                    {slide.id}
                  </span>
                </div>
                <div className="mt-1 w-24 truncate px-0.5 text-[10px] font-medium text-white/90">
                  {slide.shortTitle}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Full-Resolution Lightbox View */}
      {zoomedSlide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Full resolution Slide ${activeSlide.id}: ${activeSlide.title}`}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-3 sm:p-6"
          onClick={() => setZoomedSlide(false)}
        >
          <div
            className="relative w-full max-w-7xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setZoomedSlide(false)}
              aria-label="Close full resolution view"
              className="absolute -top-11 right-0 inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/20 cursor-pointer"
            >
              <X className="h-4 w-4" />
              <span>Close</span>
            </button>
            <img
              src={activeSlide.imagePath}
              alt={`Full resolution Slide ${activeSlide.id}: ${activeSlide.title}`}
              className="mx-auto max-h-[85vh] w-auto rounded-lg bg-white shadow-2xl"
            />
          </div>
        </div>
      )}
    </div>
  );
}

