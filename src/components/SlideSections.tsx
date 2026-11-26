import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Shield,
  Terminal,
  FileCheck2,
  MailWarning,
  Users,
  Handshake,
  Award,
  Linkedin,
  Github,
  Mail,
} from 'lucide-react';
import {
  HERO_METRICS,
  ECOSYSTEM_PILLARS,
  ROADMAP_PHASES,
  ACTIVITY_TRACKS,
  AUDIT_WORKFLOW_STEPS,
  FOUNDING_TEAM,
  COLLABORATION_TRACKS,
} from '../data/communityData';

export interface PartnerSubmission {
  fullName: string;
  companyRole: string;
  supportType: 'Mentor' | 'Speaker' | 'Sponsor';
  contact: string;
  note: string;
}

interface SectionNavigateProps {
  onNavigateSlide: (slideIndex: number) => void;
}

function ResilientImage({
  src,
  alt,
  fallbackTitle,
  fallbackSubtitle,
}: {
  src: string;
  alt: string;
  fallbackTitle: string;
  fallbackSubtitle: string;
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="flex h-full min-h-[240px] w-full flex-col justify-between rounded-xl border border-[#E2E8F0] bg-gradient-to-br from-slate-100 via-white to-sky-50 p-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#0284C7]">
          <Shield className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <p className="font-display text-base font-semibold text-[#0F172A]">{fallbackTitle}</p>
          <p className="mt-1 text-xs text-[#475569]">{fallbackSubtitle}</p>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className="h-full w-full rounded-xl border border-[#E2E8F0] object-cover"
    />
  );
}

interface HeroSectionProps extends SectionNavigateProps {
  onJoinCommunity?: () => void;
}

/* 1. HERO SECTION */
export function HeroSection({ onNavigateSlide, onJoinCommunity }: HeroSectionProps) {
  return (
    <section aria-labelledby="hero-heading" className="w-full">
      {/* Typographic Partner Strip */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#475569]">
          <span className="font-medium text-[#0F172A]">Bakı Mühəndislik Universiteti</span>
          <span aria-hidden="true">·</span>
          <span>Tələbə Elmi Cəmiyyəti nəzdində yeni nəsil kibertəhlükəsizlik təşəbbüsü</span>
        </div>
        <div className="flex items-center gap-3 text-xs">
          <span className="text-[#64748B]">Tərəfdaşlar:</span>
          <span className="rounded-md border border-[#E2E8F0] bg-white px-2.5 py-1 font-display font-bold tracking-tight text-[#0F172A]">
            İDDA
          </span>
          <span className="rounded-md border border-[#E2E8F0] bg-white px-2.5 py-1 font-display font-bold tracking-tight text-[#0284C7]">
            ASAN AI
          </span>
        </div>
      </div>

      {/* Main 2-Column Hero Split */}
      <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
        <div className="flex flex-col justify-center lg:col-span-7">
          <h1
            id="hero-heading"
            className="font-display text-[clamp(2rem,3.6vw,3.15rem)] font-extrabold leading-[1.12] tracking-tight text-[#0F172A] text-balance"
          >
            BMU Kibertəhlükəsizlik İcması: Nəzəriyyədən Real Müdafiəyə
          </h1>

          <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[#334155]">
            İDDA və ASAN AI dəstəyi ilə Bakı Mühəndislik Universitetində praktiki kibertəhlükəsizlik,
            Blue Team, GRC, CTF yarışları və startapların təhlükəsizlik auditi üzrə tələbələri real
            bazar təcrübəsi ilə birləşdirən yeni nəsil icma.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onJoinCommunity ?? (() => onNavigateSlide(6))}
              className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
            >
              <span>{onJoinCommunity ? 'İcmaya Qoşul' : 'Mentor və ya Sponsor Ol'}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigateSlide(2)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-4 py-3 text-sm font-medium text-[#0F172A] hover:border-[#0284C7] hover:text-[#0284C7] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>30-90-365 Yol Xəritəsinə Bax</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 min-h-[240px] lg:min-h-[320px]">
          <ResilientImage
            src="/src/assets/images/hero_cyber_lab_1795541869843.jpg"
            alt="Bakı Mühəndislik Universiteti tələbələri müasir kibertəhlükəsizlik laboratoriyasında şəbəkə müdafiəsi üzərində işləyərkən"
            fallbackTitle="BMU Kibertəhlükəsizlik Laboratoriyası"
            fallbackSubtitle="Praktiki SOC, CTF və Startap Təhlükəsizliyi Mühiti"
          />
        </div>
      </div>

      {/* Full-Width Key Metrics Strip */}
      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
        {HERO_METRICS.map((item) => (
          <div
            key={item.index}
            className="rounded-xl border border-[#E2E8F0] bg-white p-5 transition-colors hover:border-[#0284C7]/40"
          >
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-mono text-xs font-semibold text-[#0284C7] tabular-nums">
                {item.index}.
              </span>
              <span className="text-xs text-[#64748B]">Əsas Sütun</span>
            </div>
            <h2 className="mt-2 font-display text-base font-bold text-[#0F172A]">{item.title}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">{item.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* 2. MISSION & ECOSYSTEM SECTION */
export function MissionSection() {
  return (
    <section aria-labelledby="mission-heading" className="w-full">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-xs font-medium text-[#0284C7]">02. Missiya və Ekosistem</p>
          <h2
            id="mission-heading"
            className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A] text-balance"
          >
            Universitet auditoriyası ilə real sənaye tələbləri arasında körpü
          </h2>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#334155]">
            Klassik akademik proqramlar fundamental bilik verir, lakin real kibertəhlükəsizlik
            əməliyyatları sürətli analiz, alət hakimiyyəti və komanda koordinasiyası tələb edir.
            İcmamız bu boşluğu praktiki laboratoriyalar, simulyasiyalar və birbaşa ekosistem
            əlaqələri ilə bağlayır.
          </p>

          <div className="mt-6 space-y-3 border-t border-[#E2E8F0] pt-5 text-sm">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 font-mono text-xs font-semibold text-[#0284C7] tabular-nums">
                01
              </span>
              <p className="text-[#334155]">
                <strong className="font-semibold text-[#0F172A]">Əzbər deyil, icra:</strong> Hər
                mövzu real log faylları, zəiflik ssenariləri və GRC sənədləri üzərində işlənir.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <span className="mt-0.5 font-mono text-xs font-semibold text-[#0284C7] tabular-nums">
                02
              </span>
              <p className="text-[#334155]">
                <strong className="font-semibold text-[#0F172A]">Açıq ekosistem:</strong> Tədris
                prosesi dövlət qurumları, süni intellekt mərkəzləri və proqramçı icmaları ilə
                sinxron qurulur.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:col-span-7">
          {ECOSYSTEM_PILLARS.map((pillar) => (
            <div
              key={pillar.code}
              className="flex flex-col sm:flex-row sm:items-start gap-4 rounded-xl border border-[#E2E8F0] bg-white p-5"
            >
              <div className="flex h-11 min-w-[88px] items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 font-display text-sm font-bold tracking-tight text-[#0F172A] shrink-0">
                {pillar.code}
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
                  <span className="font-medium text-[#0284C7]">{pillar.role}</span>
                </div>
                <h3 className="mt-1 font-display text-base font-bold text-[#0F172A]">
                  {pillar.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 3. 30-90-365 ROADMAP SECTION */
export function RoadmapSection() {
  const [activePhaseId, setActivePhaseId] = useState<string>('30');
  const activePhase = ROADMAP_PHASES.find((p) => p.id === activePhaseId) ?? ROADMAP_PHASES[0];

  return (
    <section aria-labelledby="roadmap-heading" className="w-full">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium text-[#0284C7]">03. Strateji İcra Cədvəli</p>
          <h2
            id="roadmap-heading"
            className="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]"
          >
            30-90-365 Günlük Fəaliyyət Planı
          </h2>
        </div>

        {/* Interactive Phase Selector */}
        <div
          role="tablist"
          aria-label="Fəaliyyət mərhələləri"
          className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] bg-white p-1 self-start sm:self-auto"
        >
          {ROADMAP_PHASES.map((phase) => (
            <button
              key={phase.id}
              type="button"
              role="tab"
              aria-selected={activePhaseId === phase.id}
              onClick={() => setActivePhaseId(phase.id)}
              className={`rounded-md px-3 py-1.5 font-mono text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activePhaseId === phase.id
                  ? 'bg-[#0284C7] text-white'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              {phase.timeframe}
            </button>
          ))}
        </div>
      </div>

      {/* 3 Interactive Timeline Cards */}
      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        {ROADMAP_PHASES.map((phase) => {
          const isActive = phase.id === activePhaseId;
          return (
            <button
              key={phase.id}
              type="button"
              onClick={() => setActivePhaseId(phase.id)}
              className={`flex h-full flex-col justify-between rounded-xl border p-5 text-left transition-all cursor-pointer ${
                isActive
                  ? 'border-[#0284C7] bg-white shadow-sm ring-1 ring-[#0284C7]/20'
                  : 'border-[#E2E8F0] bg-white/80 hover:border-[#94A3B8] hover:bg-white'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono font-semibold text-[#0284C7] tabular-nums">
                    {phase.timeframe}
                  </span>
                  <span className="text-[#64748B]">{phase.label}</span>
                </div>
                <h3 className="mt-2 font-display text-lg font-bold text-[#0F172A]">
                  {phase.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">{phase.summary}</p>
              </div>

              <div className="mt-4 border-t border-[#E2E8F0] pt-3 text-xs font-medium text-[#0F172A] tabular-nums">
                {phase.targetMetric}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Phase Detailed Deliverables Panel */}
      <div className="mt-4 rounded-xl border border-[#E2E8F0] bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#0F172A]">
            <span className="font-mono text-[#0284C7]">{activePhase.timeframe}</span>
            <span aria-hidden="true">·</span>
            <span>Əsas Nəticələr və Görüləcək İşlər</span>
          </div>
          <span className="text-xs text-[#64748B] tabular-nums">{activePhase.targetMetric}</span>
        </div>

        <ul className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
          {activePhase.deliverables.map((item, idx) => (
            <li key={item} className="flex items-start gap-2.5 text-sm text-[#334155]">
              <span className="mt-0.5 font-mono text-xs font-semibold text-[#0284C7] tabular-nums">
                0{idx + 1}.
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* 4. CORE ACTIVITIES GRID */
export function ActivitiesSection() {
  const [selectedTrackId, setSelectedTrackId] = useState<string>('soc');

  const getTrackIcon = (id: string) => {
    switch (id) {
      case 'soc':
        return <Shield className="h-5 w-5 text-[#0284C7]" aria-hidden="true" />;
      case 'ctf':
        return <Terminal className="h-5 w-5 text-[#0284C7]" aria-hidden="true" />;
      case 'grc':
        return <FileCheck2 className="h-5 w-5 text-[#0284C7]" aria-hidden="true" />;
      default:
        return <MailWarning className="h-5 w-5 text-[#0284C7]" aria-hidden="true" />;
    }
  };

  return (
    <section aria-labelledby="activities-heading" className="w-full">
      <div className="max-w-2xl">
        <p className="text-xs font-medium text-[#0284C7]">04. İcra İstiqamətləri</p>
        <h2
          id="activities-heading"
          className="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]"
        >
          4 Əsas Fəaliyyət İstiqaməti
        </h2>
        <p className="mt-2 text-sm sm:text-base text-[#475569]">
          Texniki müdafiə, hücum simulyasiyası, idarəetmə standartları və insan faktoru təhlükəsizliyi
          bir sistem daxilində birləşdirilir.
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        {ACTIVITY_TRACKS.map((track) => {
          const isSelected = track.id === selectedTrackId;
          return (
            <article
              key={track.id}
              onClick={() => setSelectedTrackId(track.id)}
              className={`rounded-xl border bg-white p-5 sm:p-6 transition-all cursor-pointer ${
                isSelected
                  ? 'border-[#0284C7] shadow-sm'
                  : 'border-[#E2E8F0] hover:border-[#94A3B8]'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] shrink-0">
                    {getTrackIcon(track.id)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#64748B]">
                      <span className="font-mono font-semibold text-[#0284C7] tabular-nums">
                        {track.number}.
                      </span>
                      <span>{track.subtitle}</span>
                    </div>
                    <h3 className="font-display text-base sm:text-lg font-bold text-[#0F172A]">
                      {track.title}
                    </h3>
                  </div>
                </div>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#475569]">{track.description}</p>

              <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-[#E2E8F0] pt-3 text-xs text-[#334155]">
                {track.toolsAndFocus.map((tool, index) => (
                  <span key={tool} className="inline-flex items-center gap-2">
                    <span>{tool}</span>
                    {index < track.toolsAndFocus.length - 1 && (
                      <span className="text-[#CBD5E1]" aria-hidden="true">
                        /
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

/* 5. STARTUP SECURITY AUDIT MODEL SECTION */
export function AuditModelSection({ onNavigateSlide }: SectionNavigateProps) {
  return (
    <section aria-labelledby="audit-heading" className="w-full">
      <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <p className="text-xs font-medium text-[#0284C7]">05. Qarşılıqlı Dəyər Modeli</p>
            <h2
              id="audit-heading"
              className="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A] text-balance"
            >
              Startap Təhlükəsizlik Auditi Modeli
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#334155]">
              Senior mentorların nəzarəti altında çalışan tələbə komandaları erkən mərhələdə olan
              universitet və yerli startaplar üçün ilkin zəiflik qiymətləndirməsi və təhlükəsizlik
              yoxlamaları aparır.
            </p>
          </div>

          <div className="mt-6 min-h-[220px] flex-1">
            <ResilientImage
              src="/src/assets/images/soc_audit_workshop_1795541870232.jpg"
              alt="Senior kibertəhlükəsizlik mentoru tələbə komandası ilə startap təhlükəsizlik auditi nəticələrini müzakirə edir"
              fallbackTitle="Mentor Nəzarətli Təhlükəsizlik Auditi"
              fallbackSubtitle="Startaplar üçün ödənişsiz yoxlama · Tələbələr üçün real portfolio"
            />
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-white p-6 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-4">
              <h3 className="font-display text-base font-bold text-[#0F172A]">
                4 Mərhələli Audit Mexanizmi (Win-Win)
              </h3>
              <span className="text-xs font-medium text-[#0284C7]">
                NDA və Etik Çərçivə Daxilində
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {AUDIT_WORKFLOW_STEPS.map((item) => (
                <div key={item.step} className="flex flex-col">
                  <span className="font-mono text-xs font-semibold text-[#0284C7] tabular-nums">
                    Addım {item.step}
                  </span>
                  <h4 className="mt-1 font-display text-sm sm:text-base font-bold text-[#0F172A]">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E8F0] pt-4">
            <p className="text-xs sm:text-sm text-[#334155]">
              Startap ilkin təhlükəsizlik xəritəsi əldə edir, tələbə isə real məhsul təcrübəsi qazanır.
            </p>
            <button
              type="button"
              onClick={() => onNavigateSlide(6)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0284C7] hover:text-[#0369A1] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Auditor / Mentor kimi qoşul</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* 6. FOUNDING TEAM SECTION */
export function TeamSection() {
  return (
    <section aria-labelledby="team-heading" className="w-full">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium text-[#0284C7]">06. İcraedici Struktur</p>
          <h2
            id="team-heading"
            className="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]"
          >
            İdarə Heyəti
          </h2>
        </div>
        <p className="max-w-md text-sm text-[#475569]">
          Texniki mühəndislik, GRC idarəçiliyi və əməliyyat koordinasiyasını aparan əsas komanda.
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {FOUNDING_TEAM.map((member) => (
          <article
            key={member.name}
            className="flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-white p-5"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] font-display text-sm font-bold text-[#0F172A]">
                  {member.initials}
                </div>
                <div className="text-right">
                  <span className="font-mono text-xs font-semibold text-[#2563EB]">
                    {member.role}
                  </span>
                  <p className="text-[11px] text-[#64748B]">{member.roleEn}</p>
                </div>
              </div>

              <h3 className="mt-4 font-display text-lg font-bold text-[#0F172A]">{member.name}</h3>
              <p className="mt-1 text-xs font-medium text-[#475569]">{member.affiliation}</p>
              <p className="mt-3 text-sm leading-relaxed text-[#475569]">{member.focus}</p>
            </div>

            <div className="mt-4 flex items-center gap-3 border-t border-[#E2E8F0] pt-3">
              <a
                href={member.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${member.name} LinkedIn profili`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-[#2563EB] hover:text-[#2563EB] transition-colors"
              >
                <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={member.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${member.name} GitHub profili`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-[#0F172A] hover:text-[#0F172A] transition-colors"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={member.email}
                aria-label={`${member.name} e-poçt`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-[#10B981] hover:text-[#10B981] transition-colors"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* 7. MENTORSHIP, SPONSORSHIP & COLLABORATION PORTAL */
interface PartnersSectionProps {
  onFormSubmitted: (submission: PartnerSubmission) => void;
}

export function PartnersSection({ onFormSubmitted }: PartnersSectionProps) {
  const [fullName, setFullName] = useState('');
  const [companyRole, setCompanyRole] = useState('');
  const [supportType, setSupportType] = useState<'Mentor' | 'Speaker' | 'Sponsor'>('Mentor');
  const [contact, setContact] = useState('');
  const [note, setNote] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedData, setSubmittedData] = useState<PartnerSubmission | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!fullName.trim() || fullName.trim().length < 3) {
      setErrorMsg('Zəhmət olmasa ad və soyadınızı tam daxil edin.');
      return;
    }
    if (!companyRole.trim()) {
      setErrorMsg('Zəhmət olmasa təmsil etdiyiniz şirkət və vəzifəni qeyd edin.');
      return;
    }
    if (!contact.trim() || contact.trim().length < 5) {
      setErrorMsg('Zəhmət olmasa etibarlı e-poçt, telefon və ya LinkedIn əlaqəsi daxil edin.');
      return;
    }

    const payload: PartnerSubmission = {
      fullName: fullName.trim(),
      companyRole: companyRole.trim(),
      supportType,
      contact: contact.trim(),
      note: note.trim(),
    };

    setSubmittedData(payload);
    onFormSubmitted(payload);
  };

  const resetForm = () => {
    setFullName('');
    setCompanyRole('');
    setSupportType('Mentor');
    setContact('');
    setNote('');
    setErrorMsg('');
    setSubmittedData(null);
  };

  return (
    <section aria-labelledby="partners-heading" className="w-full">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Call to action for Mentors & Sponsors */}
        <div className="flex flex-col justify-between lg:col-span-6">
          <div>
            <p className="text-xs font-medium text-[#0284C7]">07. Birgə İnkişaf Çağırışı</p>
            <h2
              id="partners-heading"
              className="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A] text-balance"
            >
              Mentorluq, Sponsorluq və Əməkdaşlıq Portalı
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#334155]">
              Sənaye mütəxəssislərini təcrübələrini bölüşməyə, şirkətləri isə gənc kibertəhlükəsizlik
              istedadlarının yetişməsinə dəstək olmağa dəvət edirik.
            </p>
          </div>

          <div className="mt-6 space-y-4">
            {COLLABORATION_TRACKS.map((track) => (
              <div
                key={track.id}
                className="rounded-xl border border-[#E2E8F0] bg-white p-5"
              >
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#0284C7]">
                    {track.id === 'mentor' ? (
                      <Users className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Award className="h-4 w-4" aria-hidden="true" />
                    )}
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-[#0F172A]">
                      {track.title}
                    </h3>
                    <p className="text-xs text-[#64748B]">{track.audience}</p>
                  </div>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                  {track.description}
                </p>
                <ul className="mt-3 space-y-1.5 border-t border-[#E2E8F0] pt-3">
                  {track.commitments.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs text-[#334155]">
                      <Check className="mt-0.5 h-3.5 w-3.5 text-[#0284C7] shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Interactive Application Form */}
        <div className="rounded-xl border border-[#E2E8F0] bg-white p-6 sm:p-7 lg:col-span-6">
          {submittedData ? (
            <div className="flex h-full flex-col items-start justify-center py-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-700">
                <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-[#0F172A]">
                Müraciətiniz qeydə alındı
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                Təşəkkür edirik, <strong className="text-[#0F172A]">{submittedData.fullName}</strong>.
                <strong className="text-[#0284C7]"> {submittedData.supportType}</strong> istiqaməti
                üzrə müraciətiniz BMU Kibertəhlükəsizlik İcmasının İdarə Heyətinə yönləndirildi.
              </p>

              <div className="mt-5 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-xs text-[#334155] space-y-1.5">
                <div>
                  <span className="text-[#64748B]">Təmsilçilik: </span>
                  <span className="font-medium text-[#0F172A]">{submittedData.companyRole}</span>
                </div>
                <div>
                  <span className="text-[#64748B]">Əlaqə: </span>
                  <span className="font-mono text-[#0F172A]">{submittedData.contact}</span>
                </div>
                {submittedData.note && (
                  <div>
                    <span className="text-[#64748B]">Qeyd: </span>
                    <span>{submittedData.note}</span>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={resetForm}
                className="mt-6 inline-flex items-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-4 py-2.5 text-xs font-semibold text-[#0F172A] hover:border-[#0284C7] hover:text-[#0284C7] transition-colors cursor-pointer"
              >
                Yeni müraciət göndər
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="flex items-center justify-between gap-2 border-b border-[#E2E8F0] pb-4">
                <div>
                  <h3 className="font-display text-lg font-bold text-[#0F172A]">
                    Əməkdaşlıq Müraciət Formu
                  </h3>
                  <p className="text-xs text-[#64748B]">
                    24 saat ərzində koordinasiya komandamız sizinlə əlaqə saxlayacaq.
                  </p>
                </div>
                <Handshake className="h-5 w-5 text-[#0284C7] shrink-0" aria-hidden="true" />
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800"
                >
                  {errorMsg}
                </div>
              )}

              <div>
                <label htmlFor="partner-fullname" className="block text-xs font-semibold text-[#0F172A]">
                  Ad və Soyad
                </label>
                <input
                  id="partner-fullname"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Məs: Kamran Əliyev"
                  className="mt-1.5 h-10 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#0284C7] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="partner-company" className="block text-xs font-semibold text-[#0F172A]">
                  Şirkət / Vəzifə
                </label>
                <input
                  id="partner-company"
                  type="text"
                  required
                  value={companyRole}
                  onChange={(e) => setCompanyRole(e.target.value)}
                  placeholder="Məs: Kapital Bank · Senior SOC Analyst"
                  className="mt-1.5 h-10 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#0284C7] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <span className="block text-xs font-semibold text-[#0F172A]">Dəstək İstiqaməti</span>
                <div className="mt-1.5 grid grid-cols-3 gap-2">
                  {(['Mentor', 'Speaker', 'Sponsor'] as const).map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setSupportType(option)}
                      className={`h-10 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                        supportType === option
                          ? 'border-[#0284C7] bg-[#0284C7]/10 text-[#0284C7]'
                          : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:text-[#0F172A]'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="partner-contact" className="block text-xs font-semibold text-[#0F172A]">
                  Əlaqə vasitəsi (E-poçt, Telefon və ya LinkedIn)
                </label>
                <input
                  id="partner-contact"
                  type="text"
                  required
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="name@company.az və ya +994 50 ..."
                  className="mt-1.5 h-10 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#0284C7] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="partner-note" className="block text-xs font-semibold text-[#0F172A]">
                  Qısa qeyd (İstəyə bağlı)
                </label>
                <textarea
                  id="partner-note"
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Hansı mövzu, hakaton mükafatı və ya mentorluq formatı üzrə dəstək vermək istərdiniz?"
                  className="mt-1.5 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#0284C7] focus:bg-white focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 text-sm font-semibold text-white hover:bg-[#1D4ED8] transition-colors cursor-pointer"
              >
                <span>Müraciəti Göndər</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
