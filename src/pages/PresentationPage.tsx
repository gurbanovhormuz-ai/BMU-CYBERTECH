import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Mic,
  MicOff,
  X,
} from 'lucide-react';
import { VoiceStatusBar } from '../components/VoiceStatusBar';
import {
  HeroSection,
  MissionSection,
  RoadmapSection,
  ActivitiesSection,
  AuditModelSection,
  TeamSection,
  PartnersSection,
  type PartnerSubmission,
} from '../components/SlideSections';
import { SLIDES } from '../data/communityData';
import { useVoicePresentationEngine, type VoiceLang } from '../hooks/useVoicePresentationEngine';

const LANG_OPTIONS: Array<{ value: VoiceLang; short: string; label: string }> = [
  { value: 'tr-TR', short: 'TR', label: 'Türkçə (TR — Tövsiyə olunan)' },
  { value: 'az-AZ', short: 'AZ', label: 'Azərbaycanca (AZ)' },
  { value: 'en-US', short: 'EN', label: 'English (EN)' },
];

export function PresentationPage() {
  const [activeSlide, setActiveSlide] = useState<number>(0);
  const [toastMessage, setToastMessage] = useState<string>('');

  const totalSlides = SLIDES.length;

  const navigateToSlide = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(totalSlides - 1, index));
      setActiveSlide(clamped);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [totalSlides],
  );

  const handleNextSlide = useCallback(() => {
    setActiveSlide((prev) => Math.min(totalSlides - 1, prev + 1));
  }, [totalSlides]);

  const handlePrevSlide = useCallback(() => {
    setActiveSlide((prev) => Math.max(0, prev - 1));
  }, []);

  const voice = useVoicePresentationEngine({
    totalSlides,
    onSelectSlide: navigateToSlide,
    onNextSlide: handleNextSlide,
    onPrevSlide: handlePrevSlide,
  });

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNextSlide();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrevSlide();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNextSlide, handlePrevSlide]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(''), 5000);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const handleFormSubmitted = (submission: PartnerSubmission) => {
    setToastMessage(
      `${submission.fullName} (${submission.supportType}) — müraciətiniz uğurla qeydə alındı.`,
    );
  };

  const currentSlideMeta = SLIDES[activeSlide];
  const isListening = voice.status === 'listening' || voice.status === 'reconnecting';

  const renderSlideContent = (index: number) => {
    switch (index) {
      case 0:
        return <HeroSection onNavigateSlide={navigateToSlide} />;
      case 1:
        return <MissionSection />;
      case 2:
        return <RoadmapSection />;
      case 3:
        return <ActivitiesSection />;
      case 4:
        return <AuditModelSection onNavigateSlide={navigateToSlide} />;
      case 5:
        return <TeamSection />;
      case 6:
        return <PartnersSection onFormSubmitted={handleFormSubmitted} />;
      default:
        return <HeroSection onNavigateSlide={navigateToSlide} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] pb-28 sm:pb-24">
      {/* Clean Presentation Header with Back to Home Link & Voice Controls */}
      <header className="sticky top-0 z-40 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-14 sm:h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 min-w-0">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-[#0F172A] hover:border-[#2563EB] hover:text-[#2563EB] transition-colors whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Ana Səhifəyə Qayıt</span>
            </Link>
            <span className="hidden md:inline font-display text-sm font-bold tracking-tight text-[#0F172A] truncate">
              BMU Kibertəhlükəsizlik İcması · Təqdimat Rejimi
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div
              role="group"
              aria-label="Səs tanıma dili"
              className="hidden sm:flex items-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-0.5 shrink-0"
            >
              {LANG_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  title={opt.label}
                  onClick={() => voice.changeLanguage(opt.value)}
                  className={`rounded-md px-2 py-1 font-mono text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    voice.lang === opt.value
                      ? 'bg-[#0F172A] text-white'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  {opt.short}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={voice.toggleListening}
              aria-pressed={isListening}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                isListening
                  ? 'bg-[#DC2626] text-white hover:bg-[#B91C1C]'
                  : 'bg-[#2563EB] text-white hover:bg-[#1D4ED8]'
              }`}
            >
              {isListening ? (
                <>
                  <MicOff className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Mikrofonu Dayandır</span>
                </>
              ) : (
                <>
                  <Mic className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Səsli İdarəni Başlat</span>
                  <span className="sm:hidden">Səsli İdarə</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-4 top-20 z-50 flex max-w-sm items-start gap-2.5 rounded-xl border border-emerald-200 bg-white p-4 shadow-lg"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 text-[#10B981] shrink-0" aria-hidden="true" />
          <p className="text-xs font-medium leading-relaxed text-[#0F172A]">{toastMessage}</p>
          <button
            type="button"
            onClick={() => setToastMessage('')}
            className="text-[#64748B] hover:text-[#0F172A] cursor-pointer"
            aria-label="Bildirişi bağla"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Full-Viewport Presentation Stage */}
      <main className="mx-auto flex min-h-[calc(100vh-10rem)] max-w-7xl flex-col justify-between px-4 py-6 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] pb-3">
          <div className="flex items-center gap-2 text-xs text-[#475569]">
            <span className="font-mono font-semibold text-[#2563EB] tabular-nums">
              Slayd {currentSlideMeta.numberLabel} / 0{totalSlides}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-medium text-[#0F172A]">{currentSlideMeta.shortTitle}</span>
          </div>

          <nav aria-label="Slayd göstəriciləri" className="flex items-center gap-1.5">
            {SLIDES.map((s) => {
              const isCurrent = s.index === activeSlide;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => navigateToSlide(s.index)}
                  aria-label={`Slayd ${s.numberLabel}: ${s.shortTitle}`}
                  aria-current={isCurrent ? 'step' : undefined}
                  title={`${s.numberLabel}. ${s.shortTitle}`}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${
                    isCurrent ? 'w-7 bg-[#2563EB]' : 'w-2.5 bg-[#CBD5E1] hover:bg-[#94A3B8]'
                  }`}
                />
              );
            })}
          </nav>
        </div>

        <div key={activeSlide} className="animate-slide-enter my-auto py-2">
          {renderSlideContent(activeSlide)}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E8F0] pt-4">
          <button
            type="button"
            onClick={handlePrevSlide}
            disabled={activeSlide === 0}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A] hover:border-[#2563EB] hover:text-[#2563EB] disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            <span>Əvvəlki</span>
          </button>

          <span className="hidden sm:inline text-xs text-[#64748B]">
            Klaviatura oxları (← / →) və ya səsli əmrlər ilə idarə edin
          </span>

          <button
            type="button"
            onClick={handleNextSlide}
            disabled={activeSlide === totalSlides - 1}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E293B] disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
          >
            <span>Növbəti</span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </main>

      <VoiceStatusBar
        lang={voice.lang}
        onChangeLang={voice.changeLanguage}
        status={voice.status}
        transcript={voice.transcript}
        isInterim={voice.isInterim}
        lastMatch={voice.lastMatch}
        notice={voice.notice}
        onToggleMic={voice.toggleListening}
        onSimulateCommand={voice.simulateCommand}
      />
    </div>
  );
}
