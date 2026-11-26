import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, X } from 'lucide-react';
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
import { StudentRegistrationForm } from '../components/StudentRegistrationForm';

const SECTION_ANCHORS = [
  { id: 'section-hero', index: 0 },
  { id: 'section-mission', index: 1 },
  { id: 'section-roadmap', index: 2 },
  { id: 'section-activities', index: 3 },
  { id: 'section-audit', index: 4 },
  { id: 'section-team', index: 5 },
  { id: 'section-partners', index: 6 },
];

export function HomePage() {
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(''), 5000);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const scrollToElement = (elementId: string) => {
    const el = document.getElementById(elementId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleNavigateSection = (slideIndex: number) => {
    const match = SECTION_ANCHORS.find((s) => s.index === slideIndex);
    if (match) {
      scrollToElement(match.id);
    }
  };

  const handlePartnerFormSubmitted = (submission: PartnerSubmission) => {
    setToastMessage(
      `${submission.fullName} (${submission.supportType}) — əməkdaşlıq müraciətiniz qeydə alındı.`,
    );
  };

  const handleStudentRegistered = (fullName: string) => {
    setToastMessage(`${fullName} — icmaya qeydiyyatınız uğurla tamamlandı!`);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      {/* Clean 3-Zone Top Bar */}
      <header className="sticky top-0 z-40 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 lg:gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#section-hero"
            className="font-display text-sm sm:text-base font-bold tracking-tight text-[#0F172A] hover:text-[#2563EB] transition-colors whitespace-nowrap shrink-0"
          >
            BMU Kibertəhlükəsizlik İcması
          </a>

          {/* Zone 2: Concise Single-Line Navigation Links */}
          <nav
            aria-label="Əsas naviqasiya"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#475569]"
          >
            <a
              href="#section-team"
              className="hover:text-[#0F172A] transition-colors whitespace-nowrap shrink-0"
            >
              İdarə Heyəti
            </a>
            <a
              href="#section-roadmap"
              className="hover:text-[#0F172A] transition-colors whitespace-nowrap shrink-0"
            >
              Yol Xəritəsi
            </a>
            <a
              href="#section-activities"
              className="hover:text-[#0F172A] transition-colors whitespace-nowrap shrink-0"
            >
              Fəaliyyət
            </a>
            <Link
              to="/presentation"
              className="hover:text-[#2563EB] transition-colors whitespace-nowrap shrink-0"
            >
              Təqdimat
            </Link>
            <Link
              to="/admin"
              className="hover:text-[#0F172A] transition-colors whitespace-nowrap shrink-0"
            >
              İdarəçi
            </Link>
          </nav>

          {/* Zone 3: Primary CTA */}
          <div className="flex items-center gap-2 shrink-0">
            <Link
              to="/presentation"
              className="md:hidden rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-2 text-xs font-medium text-[#0F172A] whitespace-nowrap shrink-0"
            >
              Təqdimat
            </Link>
            <button
              type="button"
              onClick={() => scrollToElement('student-registration')}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>İcmaya Qoşul</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Toast Notification */}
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

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="divide-y divide-[#E2E8F0]">
          <div id="section-hero" className="py-10 sm:py-14 scroll-mt-20">
            <HeroSection
              onNavigateSlide={handleNavigateSection}
              onJoinCommunity={() => scrollToElement('student-registration')}
            />
          </div>

          <div id="section-mission" className="py-12 sm:py-16 scroll-mt-20">
            <MissionSection />
          </div>

          <div id="section-team" className="py-12 sm:py-16 scroll-mt-20">
            <TeamSection />
          </div>

          <div id="section-roadmap" className="py-12 sm:py-16 scroll-mt-20">
            <RoadmapSection />
          </div>

          <div id="section-activities" className="py-12 sm:py-16 scroll-mt-20">
            <ActivitiesSection />
          </div>

          <div id="section-audit" className="py-12 sm:py-16 scroll-mt-20">
            <AuditModelSection onNavigateSlide={handleNavigateSection} />
          </div>

          <div id="section-partners" className="py-12 sm:py-16 scroll-mt-20">
            <PartnersSection onFormSubmitted={handlePartnerFormSubmitted} />
          </div>

          <div className="py-12 sm:py-16">
            <StudentRegistrationForm onSuccessToast={handleStudentRegistered} />
          </div>
        </div>

        <footer className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-[#E2E8F0] py-8 text-xs text-[#64748B]">
          <div>
            <span className="font-display font-semibold text-[#0F172A]">
              BMU Kibertəhlükəsizlik İcması
            </span>
            <span className="mx-2" aria-hidden="true">
              ·
            </span>
            <span>Bakı Mühəndislik Universiteti · Tərəfdaşlar: İDDA &amp; ASAN AI</span>
          </div>
          <div className="flex items-center gap-5">
            <Link to="/presentation" className="font-medium text-[#475569] hover:text-[#2563EB]">
              Təqdimat Rejimi
            </Link>
            <Link to="/admin" className="font-medium text-[#475569] hover:text-[#0F172A]">
              İdarəçi Paneli
            </Link>
          </div>
        </footer>
      </main>
    </div>
  );
}
