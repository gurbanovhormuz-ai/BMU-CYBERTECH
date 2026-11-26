import { useState, type FormEvent } from 'react';
import { Mic, MicOff, Send, HelpCircle, X, AlertCircle, CheckCircle2 } from 'lucide-react';
import type { MicStatus, VoiceCommandMatch, VoiceLang } from '../hooks/useVoicePresentationEngine';
import { SLIDES } from '../data/communityData';

interface VoiceStatusBarProps {
  lang: VoiceLang;
  onChangeLang: (lang: VoiceLang) => void;
  status: MicStatus;
  transcript: string;
  isInterim: boolean;
  lastMatch: VoiceCommandMatch | null;
  notice: string;
  onToggleMic: () => void;
  onSimulateCommand: (text: string) => { matched: boolean; match: VoiceCommandMatch | null };
}

const QUICK_SAMPLE_COMMANDS = [
  'giriş',
  'missiya',
  'yol xəritəsi',
  'ctf',
  'startap',
  'komanda',
  'mentor',
  'növbəti',
  'əvvəlki',
];

export function VoiceStatusBar({
  lang,
  onChangeLang,
  status,
  transcript,
  isInterim,
  lastMatch,
  notice,
  onToggleMic,
  onSimulateCommand,
}: VoiceStatusBarProps) {
  const [commandInput, setCommandInput] = useState('');
  const [showCommandsGuide, setShowCommandsGuide] = useState(false);

  const isListening = status === 'listening';
  const isReconnecting = status === 'reconnecting';
  const isBlockedOrError = status === 'blocked' || status === 'error' || status === 'unsupported';

  const handleManualSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!commandInput.trim()) return;
    const res = onSimulateCommand(commandInput);
    if (res.matched) {
      setCommandInput('');
    }
  };

  const langLabel = lang === 'tr-TR' ? 'TR' : lang === 'az-AZ' ? 'AZ' : 'EN';

  const statusText =
    status === 'listening'
      ? 'Dinlənilir'
      : status === 'reconnecting'
        ? 'Qoşulur...'
        : status === 'blocked'
          ? 'İcazə bloklanıb'
          : status === 'unsupported'
            ? 'Dəstəklənmir'
            : status === 'error'
              ? 'Şəbəkə / Xəta'
              : 'Hazırdır';

  return (
    <div className="fixed bottom-3 left-1/2 z-40 w-[calc(100%-1.5rem)] max-w-5xl -translate-x-1/2">
      {/* Expandable Keyword Cheatsheet Popover */}
      {showCommandsGuide && (
        <div className="mb-2 rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-lg">
          <div className="flex items-center justify-between gap-4 border-b border-[#E2E8F0] pb-2.5">
            <div>
              <h3 className="font-display text-sm font-semibold text-[#0F172A]">
                Səsli Açar Sözlər və Test Əmrləri
              </h3>
              <p className="text-xs text-[#475569]">
                Danışıq zamanı bu sözlərdən birini səsləndirdikdə slayd dərhal dəyişir (1.5 san kilidləmə ilə).
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowCommandsGuide(false)}
              className="rounded-md p-1.5 text-[#475569] hover:bg-slate-100 hover:text-[#0F172A] cursor-pointer"
              aria-label="Açar sözlər panelini bağla"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs">
            {SLIDES.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  onSimulateCommand(s.voiceHint.split(' · ')[0]);
                  setShowCommandsGuide(false);
                }}
                className="flex flex-col items-start rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-left hover:border-[#0284C7] hover:bg-white transition-colors cursor-pointer"
              >
                <span className="font-semibold text-[#0F172A]">
                  {s.numberLabel}. {s.shortTitle}
                </span>
                <span className="mt-0.5 font-mono text-[11px] text-[#0284C7]">{s.voiceHint}</span>
              </button>
            ))}
            <div className="flex flex-col justify-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2">
              <span className="font-semibold text-[#0F172A]">Keçid Əmrləri</span>
              <span className="mt-0.5 font-mono text-[11px] text-[#475569]">
                növbəti / irəli · əvvəlki / geri
              </span>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-[#E2E8F0] pt-2.5">
            <span className="text-[11px] font-medium text-[#475569] mr-1">Sürətli test:</span>
            {QUICK_SAMPLE_COMMANDS.map((cmd) => (
              <button
                key={cmd}
                type="button"
                onClick={() => onSimulateCommand(cmd)}
                className="rounded-md border border-[#E2E8F0] bg-white px-2 py-1 font-mono text-[11px] text-[#0F172A] hover:border-[#0284C7] hover:text-[#0284C7] transition-colors cursor-pointer"
              >
                {cmd}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Readable Notice Banner for Network / Fallback / Permission Info */}
      {notice && (
        <div
          role="status"
          className="mb-2 flex items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2 text-xs text-amber-900 shadow-sm"
        >
          <div className="flex items-center gap-2 min-w-0">
            <AlertCircle className="h-4 w-4 text-amber-700 shrink-0" aria-hidden="true" />
            <span className="leading-snug">{notice}</span>
          </div>
          {isBlockedOrError && (
            <button
              type="button"
              onClick={onToggleMic}
              className="rounded-md border border-amber-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-amber-900 hover:bg-amber-100 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Yenidən yoxla
            </button>
          )}
        </div>
      )}

      {/* Main Compact Floating Bar */}
      <div className="rounded-xl border border-[#E2E8F0] bg-white/95 px-3 py-2 shadow-lg backdrop-blur-md">
        <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3">
          {/* Left: Live Mic Status + Language + Live Transcript */}
          <div className="flex min-w-0 flex-1 items-center gap-2.5">
            <button
              type="button"
              onClick={onToggleMic}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isListening
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                  : isReconnecting
                    ? 'border-amber-200 bg-amber-50 text-amber-800'
                    : isBlockedOrError
                      ? 'border-red-200 bg-red-50 text-red-800'
                      : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#334155] hover:bg-slate-100'
              }`}
              title={isListening || isReconnecting ? 'Mikrofonu dayandır' : 'Səsli idarəni başlat'}
            >
              {isListening ? (
                <>
                  <span className="h-2 w-2 rounded-full bg-emerald-600 animate-pulse" aria-hidden="true" />
                  <Mic className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                  <span>{statusText}</span>
                </>
              ) : isReconnecting ? (
                <>
                  <span className="h-2 w-2 rounded-full bg-amber-500 animate-pulse" aria-hidden="true" />
                  <Mic className="h-3.5 w-3.5 text-amber-700" aria-hidden="true" />
                  <span>{statusText}</span>
                </>
              ) : isBlockedOrError ? (
                <>
                  <AlertCircle className="h-3.5 w-3.5 text-red-600" aria-hidden="true" />
                  <span>{statusText}</span>
                </>
              ) : (
                <>
                  <MicOff className="h-3.5 w-3.5 text-[#475569]" aria-hidden="true" />
                  <span>{statusText}</span>
                </>
              )}
            </button>

            {/* Mobile Language Switcher */}
            <div className="flex sm:hidden items-center rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-0.5 shrink-0">
              {(['tr-TR', 'az-AZ', 'en-US'] as VoiceLang[]).map((code) => {
                const short = code === 'tr-TR' ? 'TR' : code === 'az-AZ' ? 'AZ' : 'EN';
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => onChangeLang(code)}
                    className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold cursor-pointer ${
                      lang === code ? 'bg-[#0F172A] text-white' : 'text-[#475569]'
                    }`}
                  >
                    {short}
                  </button>
                );
              })}
            </div>

            <span className="hidden sm:inline font-mono text-[11px] font-semibold text-[#0284C7] shrink-0">
              {langLabel}
            </span>

            <span className="hidden sm:inline text-slate-300" aria-hidden="true">
              ·
            </span>

            {/* Live Transcript */}
            <div className="min-w-0 flex-1 truncate text-xs text-[#475569]" title={transcript}>
              {transcript ? (
                <span className={isInterim ? 'text-[#0F172A] font-medium' : 'text-[#334155]'}>
                  “{transcript}”
                </span>
              ) : (
                <span className="text-[#64748B]">
                  Canlı altyazı: mikrofonu açın və ya səsli əmri sağdan test edin
                </span>
              )}
            </div>

            {lastMatch && (
              <div className="hidden lg:inline-flex items-center gap-1 text-[11px] font-medium text-[#0284C7] whitespace-nowrap shrink-0">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{lastMatch.label}</span>
              </div>
            )}
          </div>

          {/* Right: Manual Text-Input Fallback ("Test Voice Command") + Guide Toggle */}
          <form onSubmit={handleManualSubmit} className="flex items-center gap-1.5 shrink-0 w-full sm:w-auto">
            <input
              type="text"
              value={commandInput}
              onChange={(e) => setCommandInput(e.target.value)}
              placeholder="Səsli Əmr Testi (məs: yol xəritəsi)"
              aria-label="Səsli əmr testi"
              className="h-8 flex-1 sm:w-52 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 text-xs text-[#0F172A] placeholder:text-[#64748B] focus:border-[#0284C7] focus:bg-white focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex h-8 items-center gap-1 rounded-lg bg-[#0F172A] px-2.5 text-xs font-medium text-white hover:bg-[#1E293B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              title="Test əmrini icra et"
            >
              <Send className="h-3 w-3" aria-hidden="true" />
              <span>Yoxla</span>
            </button>
            <button
              type="button"
              onClick={() => setShowCommandsGuide((prev) => !prev)}
              aria-expanded={showCommandsGuide}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:bg-slate-100 hover:text-[#0F172A] transition-colors shrink-0 cursor-pointer"
              title="Səsli açar sözlər"
              aria-label="Səsli açar sözlər siyahısı"
            >
              <HelpCircle className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
