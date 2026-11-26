import { useCallback, useEffect, useRef, useState } from 'react';

export type VoiceLang = 'tr-TR' | 'az-AZ' | 'en-US';
export type MicStatus = 'idle' | 'listening' | 'reconnecting' | 'error' | 'unsupported' | 'blocked';

export interface VoiceCommandMatch {
  type: 'slide' | 'next' | 'prev';
  slideIndex?: number;
  keyword: string;
  label: string;
}

interface SpeechRecognitionAlternativeLike {
  transcript: string;
  confidence: number;
}

interface SpeechRecognitionResultLike {
  isFinal: boolean;
  length: number;
  [index: number]: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike extends Event {
  resultIndex: number;
  results: {
    length: number;
    [index: number]: SpeechRecognitionResultLike;
  };
}

interface SpeechRecognitionErrorEventLike extends Event {
  error: string;
  message?: string;
}

interface SpeechRecognitionLike extends EventTarget {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onstart: ((ev: Event) => void) | null;
  onresult: ((ev: SpeechRecognitionEventLike) => void) | null;
  onerror: ((ev: SpeechRecognitionErrorEventLike) => void) | null;
  onend: ((ev: Event) => void) | null;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

declare global {
  interface Window {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  }
}

const SLIDE_KEYWORD_MAP: Array<{ slideIndex: number; label: string; keywords: string[] }> = [
  {
    slideIndex: 0,
    label: 'Slayd 1 · Giriş',
    keywords: ['giriş', 'başla', 'ana səhifə', 'birinci', 'salam', 'merhaba', 'intro'],
  },
  {
    slideIndex: 1,
    label: 'Slayd 2 · Missiya və Ekosistem',
    keywords: ['missiya', 'misyon', 'məqsəd', 'amaç', 'idda', 'asan', 'ekosistem', 'ikinci'],
  },
  {
    slideIndex: 2,
    label: 'Slayd 3 · 30-90-365 Plan',
    keywords: ['plan', 'yol xəritəsi', 'yol haritası', '30 gün', 'otuz gün', '90 gün', '365', 'üçüncü'],
  },
  {
    slideIndex: 3,
    label: 'Slayd 4 · Əsas Fəaliyyətlər',
    keywords: [
      'fəaliyyət',
      'faaliyet',
      'ctf',
      'təlim',
      'eğitim',
      'blue team',
      'soc',
      'grc',
      'fişinq',
      'phishing',
      'dördüncü',
    ],
  },
  {
    slideIndex: 4,
    label: 'Slayd 5 · Startap Auditi',
    keywords: ['startap', 'startup', 'audit', 'yoxlama', 'zəiflik', 'beşinci'],
  },
  {
    slideIndex: 5,
    label: 'Slayd 6 · İdarə Heyəti',
    keywords: ['komanda', 'takım', 'heyət', 'heyet', 'üzvlər', 'altıncı'],
  },
  {
    slideIndex: 6,
    label: 'Slayd 7 · Mentorluq və Sponsorluq',
    keywords: ['mentor', 'sponsor', 'dəstək', 'destek', 'hakaton', 'hackathon', 'əməkdaşlıq', 'yeddinci'],
  },
];

const NEXT_KEYWORDS = ['növbəti', 'sonraki', 'irəli', 'ileri', 'next'];
const PREV_KEYWORDS = ['əvvəlki', 'önceki', 'geri', 'back'];
const MAX_NETWORK_RETRIES = 2;

function normalizeText(input: string): string {
  return input
    .replace(/İ/g, 'i')
    .replace(/I/g, 'ı')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function foldPhonetic(input: string): string {
  return normalizeText(input)
    .replace(/ə/g, 'e')
    .replace(/ı/g, 'i')
    .replace(/ğ/g, 'g')
    .replace(/ş/g, 's')
    .replace(/ç/g, 'c')
    .replace(/ö/g, 'o')
    .replace(/ü/g, 'u');
}

function containsTokenOrPhrase(haystack: string, needle: string): boolean {
  if (!haystack || !needle) return false;
  const escaped = needle.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pattern = new RegExp(`(?:^|\\s)${escaped}(?:$|\\s)`, 'u');
  return pattern.test(haystack);
}

export function matchVoiceCommand(rawText: string): VoiceCommandMatch | null {
  const normalized = normalizeText(rawText);
  const folded = foldPhonetic(rawText);

  for (const kw of NEXT_KEYWORDS) {
    if (containsTokenOrPhrase(normalized, normalizeText(kw)) || containsTokenOrPhrase(folded, foldPhonetic(kw))) {
      return { type: 'next', keyword: kw, label: 'Növbəti slayd' };
    }
  }

  for (const kw of PREV_KEYWORDS) {
    if (containsTokenOrPhrase(normalized, normalizeText(kw)) || containsTokenOrPhrase(folded, foldPhonetic(kw))) {
      return { type: 'prev', keyword: kw, label: 'Əvvəlki slayd' };
    }
  }

  for (const group of SLIDE_KEYWORD_MAP) {
    for (const kw of group.keywords) {
      if (containsTokenOrPhrase(normalized, normalizeText(kw)) || containsTokenOrPhrase(folded, foldPhonetic(kw))) {
        return {
          type: 'slide',
          slideIndex: group.slideIndex,
          keyword: kw,
          label: group.label,
        };
      }
    }
  }

  return null;
}

interface UseVoiceEngineOptions {
  totalSlides: number;
  onSelectSlide: (index: number) => void;
  onNextSlide: () => void;
  onPrevSlide: () => void;
}

export function useVoicePresentationEngine({
  totalSlides,
  onSelectSlide,
  onNextSlide,
  onPrevSlide,
}: UseVoiceEngineOptions) {
  const [lang, setLang] = useState<VoiceLang>('tr-TR');
  const [status, setStatus] = useState<MicStatus>('idle');
  const [transcript, setTranscript] = useState<string>('');
  const [isInterim, setIsInterim] = useState<boolean>(false);
  const [lastMatch, setLastMatch] = useState<VoiceCommandMatch | null>(null);
  const [notice, setNotice] = useState<string>('');

  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const isListeningRef = useRef<boolean>(false);
  const langRef = useRef<VoiceLang>('tr-TR');
  const lastTriggerTimeRef = useRef<number>(0);
  const restartTimerRef = useRef<number | null>(null);
  const lastMatchedWindowRef = useRef<string>('');
  const networkRetryCountRef = useRef<number>(0);
  const pendingRestartDelayRef = useRef<number>(150);

  const callbacksRef = useRef({ onSelectSlide, onNextSlide, onPrevSlide, totalSlides });
  callbacksRef.current = { onSelectSlide, onNextSlide, onPrevSlide, totalSlides };

  const isSupported =
    typeof window !== 'undefined' &&
    Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);

  const executeCommand = useCallback((match: VoiceCommandMatch, bypassDebounce = false) => {
    const now = Date.now();
    if (!bypassDebounce && now - lastTriggerTimeRef.current < 1500) {
      return false;
    }

    lastTriggerTimeRef.current = now;
    setLastMatch(match);

    if (match.type === 'slide' && typeof match.slideIndex === 'number') {
      const safeIndex = Math.max(0, Math.min(callbacksRef.current.totalSlides - 1, match.slideIndex));
      callbacksRef.current.onSelectSlide(safeIndex);
    } else if (match.type === 'next') {
      callbacksRef.current.onNextSlide();
    } else if (match.type === 'prev') {
      callbacksRef.current.onPrevSlide();
    }

    return true;
  }, []);

  const stopRecognition = useCallback(() => {
    isListeningRef.current = false;
    networkRetryCountRef.current = 0;
    pendingRestartDelayRef.current = 150;
    if (restartTimerRef.current !== null) {
      window.clearTimeout(restartTimerRef.current);
      restartTimerRef.current = null;
    }
    if (recognitionRef.current) {
      try {
        recognitionRef.current.onstart = null;
        recognitionRef.current.onend = null;
        recognitionRef.current.onerror = null;
        recognitionRef.current.onresult = null;
        recognitionRef.current.stop();
      } catch {
        // Ignore stop errors if already inactive
      }
      recognitionRef.current = null;
    }
    setStatus('idle');
    setIsInterim(false);
  }, []);

  const startRecognitionWithLang = useCallback((targetLang: VoiceLang) => {
    const Ctor = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Ctor) {
      setStatus('unsupported');
      setNotice('Bu brauzerdə Web Speech API dəstəklənmir. Səsli əmr testi sahəsindən istifadə edin.');
      return;
    }

    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      isListeningRef.current = false;
      setStatus('error');
      setNotice('İnternet bağlantısı yoxdur. Aşağıdakı "Səsli Əmr Testi" ilə davam edə bilərsiniz.');
      return;
    }

    if (restartTimerRef.current !== null) {
      window.clearTimeout(restartTimerRef.current);
      restartTimerRef.current = null;
    }

    if (recognitionRef.current) {
      try {
        recognitionRef.current.onstart = null;
        recognitionRef.current.onend = null;
        recognitionRef.current.onerror = null;
        recognitionRef.current.onresult = null;
        recognitionRef.current.abort();
      } catch {
        // Ignore abort errors
      }
      recognitionRef.current = null;
    }

    const recognition = new Ctor();
    recognition.lang = targetLang;
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;
    pendingRestartDelayRef.current = 150;

    recognition.onstart = () => {
      if (networkRetryCountRef.current === 0) {
        setStatus('listening');
      }
    };

    recognition.onresult = (event: SpeechRecognitionEventLike) => {
      // Cloud speech connection confirmed healthy — reset any network retry state
      if (networkRetryCountRef.current > 0) {
        networkRetryCountRef.current = 0;
        setNotice('');
      }
      setStatus('listening');

      let latestChunk = '';
      let chunkHasInterim = false;

      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        const res = event.results[i];
        const part = res[0]?.transcript ?? '';
        latestChunk += ` ${part}`;
        if (!res.isFinal) {
          chunkHasInterim = true;
        }
      }

      const displayTranscript = latestChunk.trim();
      if (!displayTranscript) return;

      setTranscript(displayTranscript);
      setIsInterim(chunkHasInterim);

      const normalizedChunk = normalizeText(displayTranscript);
      if (normalizedChunk === lastMatchedWindowRef.current && Date.now() - lastTriggerTimeRef.current < 1500) {
        return;
      }

      const match = matchVoiceCommand(displayTranscript);
      if (match) {
        const triggered = executeCommand(match, false);
        if (triggered) {
          lastMatchedWindowRef.current = normalizedChunk;
        }
      }
    };

    recognition.onerror = (event: SpeechRecognitionErrorEventLike) => {
      const errCode = event.error;

      if (errCode === 'language-not-supported' && langRef.current === 'az-AZ') {
        langRef.current = 'tr-TR';
        setLang('tr-TR');
        pendingRestartDelayRef.current = 200;
        setNotice('Brauzer az-AZ dilini dəstəkləmədi — avtomatik olaraq tr-TR rejiminə keçildi.');
        return;
      }

      if (errCode === 'not-allowed' || errCode === 'service-not-allowed') {
        isListeningRef.current = false;
        networkRetryCountRef.current = 0;
        setStatus('blocked');
        setNotice('Mikrofon icazəsi bloklanıb. Aşağıdakı "Səsli Əmr Testi" sahəsi ilə davam edə bilərsiniz.');
        return;
      }

      if (errCode === 'audio-capture') {
        isListeningRef.current = false;
        networkRetryCountRef.current = 0;
        setStatus('error');
        setNotice('Mikrofon cihazı tapılmadı. Səsli əmr testi sahəsindən istifadə edə bilərsiniz.');
        return;
      }

      if (errCode === 'network') {
        if (typeof navigator !== 'undefined' && navigator.onLine === false) {
          isListeningRef.current = false;
          networkRetryCountRef.current = 0;
          setStatus('error');
          setNotice('İnternet bağlantısı kəsildi. Aşağıdakı "Səsli Əmr Testi" ilə davam edə bilərsiniz.');
          return;
        }

        if (langRef.current === 'az-AZ' && networkRetryCountRef.current === 0) {
          langRef.current = 'tr-TR';
          setLang('tr-TR');
          networkRetryCountRef.current = 1;
          pendingRestartDelayRef.current = 350;
          setStatus('reconnecting');
          setNotice('az-AZ xidmətində şəbəkə xətası — tr-TR rejimi ilə yenidən qoşulur...');
          return;
        }

        if (networkRetryCountRef.current < MAX_NETWORK_RETRIES) {
          networkRetryCountRef.current += 1;
          pendingRestartDelayRef.current = 800 * networkRetryCountRef.current;
          setStatus('reconnecting');
          setNotice(
            `Şəbəkə xətası — yenidən cəhd edilir (${networkRetryCountRef.current}/${MAX_NETWORK_RETRIES})...`,
          );
        } else {
          isListeningRef.current = false;
          networkRetryCountRef.current = 0;
          setStatus('error');
          setNotice(
            'Brauzer səs xidmətinə qoşula bilmədi (Brave/VPN/iframe məhdudiyyəti ola bilər). Chrome/Edge istifadə edin və ya "Səsli Əmr Testi" ilə davam edin.',
          );
        }
        return;
      }

      if (errCode !== 'no-speech' && errCode !== 'aborted') {
        setNotice(`Səs tanıma xətası (${errCode}).`);
      }
    };

    recognition.onend = () => {
      if (isListeningRef.current) {
        const delay = pendingRestartDelayRef.current;
        restartTimerRef.current = window.setTimeout(() => {
          if (isListeningRef.current) {
            try {
              startRecognitionWithLang(langRef.current);
            } catch {
              setStatus('error');
              isListeningRef.current = false;
            }
          }
        }, delay);
      } else {
        setStatus((prev) => (prev === 'listening' || prev === 'reconnecting' ? 'idle' : prev));
      }
    };

    recognitionRef.current = recognition;
    try {
      recognition.start();
      if (networkRetryCountRef.current === 0) {
        setStatus('listening');
      }
    } catch {
      isListeningRef.current = false;
      setStatus('error');
    }
  }, [executeCommand]);

  const startListening = useCallback(() => {
    if (!isSupported) {
      setStatus('unsupported');
      setNotice('Bu brauzer səs tanımanı dəstəkləmir. Mətnlə test əmrindən istifadə edin.');
      return;
    }
    setNotice('');
    networkRetryCountRef.current = 0;
    pendingRestartDelayRef.current = 150;
    isListeningRef.current = true;
    startRecognitionWithLang(langRef.current);
  }, [isSupported, startRecognitionWithLang]);

  const toggleListening = useCallback(() => {
    if (isListeningRef.current) {
      stopRecognition();
    } else {
      startListening();
    }
  }, [startListening, stopRecognition]);

  const changeLanguage = useCallback(
    (nextLang: VoiceLang) => {
      langRef.current = nextLang;
      setLang(nextLang);
      setNotice('');
      networkRetryCountRef.current = 0;
      if (isListeningRef.current) {
        startRecognitionWithLang(nextLang);
      }
    },
    [startRecognitionWithLang],
  );

  const simulateCommand = useCallback(
    (manualText: string): { matched: boolean; match: VoiceCommandMatch | null } => {
      const cleaned = manualText.trim();
      if (!cleaned) return { matched: false, match: null };
      setTranscript(cleaned);
      setIsInterim(false);
      const match = matchVoiceCommand(cleaned);
      if (match) {
        executeCommand(match, true);
        setNotice('');
        return { matched: true, match };
      }
      setNotice(`"${cleaned}" üçün uyğun slayd açar sözü tapılmadı.`);
      return { matched: false, match: null };
    },
    [executeCommand],
  );

  useEffect(() => {
    return () => {
      isListeningRef.current = false;
      if (restartTimerRef.current !== null) {
        window.clearTimeout(restartTimerRef.current);
      }
      if (recognitionRef.current) {
        try {
          recognitionRef.current.onend = null;
          recognitionRef.current.stop();
        } catch {
          // Ignore unmount cleanup errors
        }
      }
    };
  }, []);

  return {
    lang,
    status,
    transcript,
    isInterim,
    lastMatch,
    notice,
    isSupported,
    toggleListening,
    changeLanguage,
    simulateCommand,
  };
}
