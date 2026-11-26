import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import {
  collection,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  type Timestamp,
} from 'firebase/firestore';
import {
  ArrowLeft,
  CheckCircle2,
  KeyRound,
  Link2,
  Loader2,
  LogOut,
  MessageCircle,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  BOOTSTRAPPED_ADMIN_EMAIL,
  INTEREST_AREA_OPTIONS,
  OperationType,
  VALIDATION_LIMITS,
  WHATSAPP_LINK_REGEX,
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  type RegistrationStatus,
} from '../firebase';

interface StudentRegistrationRecord {
  id: string;
  fullName: string;
  universityMajor: string;
  course: string;
  whatsappNumber: string;
  interestArea: string;
  motivation?: string;
  status: RegistrationStatus;
  createdAt?: Timestamp | null;
}

const PIN_SESSION_KEY = 'bmu_cyber_admin_pin_verified';

function formatWhatsAppDigits(rawPhone: string): string {
  const digits = rawPhone.replace(/\D/g, '');
  if (digits.startsWith('994')) {
    return digits;
  }
  if (digits.startsWith('0')) {
    return `994${digits.slice(1)}`;
  }
  return `994${digits}`;
}

function formatDateTime(ts?: Timestamp | null): string {
  if (!ts || typeof ts.toDate !== 'function') {
    return 'İndicə';
  }
  return ts.toDate().toLocaleString('az-AZ', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function AdminPage() {
  const [pinVerified, setPinVerified] = useState<boolean>(() => {
    return sessionStorage.getItem(PIN_SESSION_KEY) === 'true';
  });
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');
  const [verifyingPin, setVerifyingPin] = useState(false);

  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authError, setAuthError] = useState('');
  const [signingIn, setSigningIn] = useState(false);

  const [registrations, setRegistrations] = useState<StudentRegistrationRecord[]>([]);
  const [loadingRegistrations, setLoadingRegistrations] = useState(true);
  const [firestoreAccessError, setFirestoreAccessError] = useState('');

  const [whatsappGroupLink, setWhatsappGroupLink] = useState('');
  const [savingLink, setSavingLink] = useState(false);
  const [linkError, setLinkError] = useState('');

  const [searchQuery, setSearchQuery] = useState('');
  const [interestFilter, setInterestFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | RegistrationStatus>('all');
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setAuthReady(true);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(''), 4500);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const isAuthorizedAdmin =
    Boolean(currentUser?.emailVerified) &&
    currentUser?.email?.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL.toLowerCase();

  // Real-time listeners active only after PIN verification + Admin Firebase Auth
  useEffect(() => {
    if (!pinVerified || !authReady || !isAuthorizedAdmin) {
      setLoadingRegistrations(false);
      return;
    }

    setLoadingRegistrations(true);
    setFirestoreAccessError('');

    const regQuery = query(collection(db, 'registrations'), orderBy('createdAt', 'desc'));
    const unsubRegistrations = onSnapshot(
      regQuery,
      (snapshot) => {
        const items: StudentRegistrationRecord[] = snapshot.docs.map((docSnap) => {
          const data = docSnap.data();
          return {
            id: docSnap.id,
            fullName: String(data.fullName ?? ''),
            universityMajor: String(data.universityMajor ?? ''),
            course: String(data.course ?? ''),
            whatsappNumber: String(data.whatsappNumber ?? ''),
            interestArea: String(data.interestArea ?? ''),
            motivation: typeof data.motivation === 'string' ? data.motivation : '',
            status: data.status === 'invited' ? 'invited' : 'pending',
            createdAt: (data.createdAt as Timestamp | null) ?? null,
          };
        });
        setRegistrations(items);
        setLoadingRegistrations(false);
      },
      (error) => {
        setLoadingRegistrations(false);
        setFirestoreAccessError('Qeydiyyat siyahısını yükləmək mümkün olmadı.');
        try {
          handleFirestoreError(error, OperationType.LIST, 'registrations');
        } catch {
          // Surfaced via UI state
        }
      },
    );

    const settingsRef = doc(db, 'settings', 'community');
    const unsubSettings = onSnapshot(
      settingsRef,
      (docSnap) => {
        if (docSnap.exists()) {
          const link = docSnap.data()?.whatsappGroupLink;
          if (typeof link === 'string') {
            setWhatsappGroupLink(link);
          }
        }
      },
      (error) => {
        try {
          handleFirestoreError(error, OperationType.GET, 'settings/community');
        } catch {
          // Handled silently if document doesn't exist yet
        }
      },
    );

    return () => {
      unsubRegistrations();
      unsubSettings();
    };
  }, [pinVerified, authReady, isAuthorizedAdmin]);

  const handlePinSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setPinError('');

    if (!pinInput.trim()) {
      setPinError('Zəhmət olmasa admin PIN kodunu daxil edin.');
      return;
    }

    setVerifyingPin(true);
    try {
      const response = await fetch('/api/admin/verify-pin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pin: pinInput.trim() }),
      });

      const data = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !data.ok) {
        setPinError(data.error || 'Yanlış PIN kodu.');
        return;
      }

      sessionStorage.setItem(PIN_SESSION_KEY, 'true');
      setPinVerified(true);
      setPinInput('');
    } catch {
      setPinError('Serverlə əlaqə yaradılmadı. Yenidən cəhd edin.');
    } finally {
      setVerifyingPin(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setAuthError('');
    setSigningIn(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch {
      setAuthError('Google hesabı ilə giriş tamamlanmadı. Yenidən cəhd edin.');
    } finally {
      setSigningIn(false);
    }
  };

  const handleSignOutAll = async () => {
    sessionStorage.removeItem(PIN_SESSION_KEY);
    setPinVerified(false);
    try {
      await signOut(auth);
    } catch {
      // Ignore signout errors
    }
  };

  const handleSaveInviteLink = async (e: FormEvent) => {
    e.preventDefault();
    setLinkError('');
    const trimmed = whatsappGroupLink.trim();

    if (
      trimmed.length < VALIDATION_LIMITS.whatsappLinkMin ||
      trimmed.length > VALIDATION_LIMITS.whatsappLinkMax ||
      !WHATSAPP_LINK_REGEX.test(trimmed)
    ) {
      setLinkError(
        'Link https://chat.whatsapp.com/... və ya https://wa.me/... formatında olmalıdır.',
      );
      return;
    }

    setSavingLink(true);
    try {
      await setDoc(doc(db, 'settings', 'community'), {
        whatsappGroupLink: trimmed,
        updatedAt: serverTimestamp(),
      });
      setToastMessage('WhatsApp qrup dəvət linki Firestore-da yadda saxlanıldı.');
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.WRITE, 'settings/community');
      } catch {
        setLinkError('Linki yadda saxlamaq mümkün olmadı.');
      }
    } finally {
      setSavingLink(false);
    }
  };

  const handleSendWhatsAppInvite = async (student: StudentRegistrationRecord) => {
    const cleanPhone = formatWhatsAppDigits(student.whatsappNumber);
    const groupLinkText = whatsappGroupLink.trim()
      ? `İcmanın rəsmi WhatsApp qrupuna qoşulmaq üçün link: ${whatsappGroupLink.trim()}`
      : 'Tezliklə rəsmi WhatsApp qrup linki sizinlə paylaşılacaq.';

    const message = `Salam ${student.fullName}! BMU Kibertəhlükəsizlik İcmasına qeydiyyatınız təsdiqləndi. ${groupLinkText}`;
    const waUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;

    const linkEl = document.createElement('a');
    linkEl.href = waUrl;
    linkEl.target = '_blank';
    linkEl.rel = 'noopener noreferrer';
    linkEl.click();

    if (student.status !== 'invited') {
      setUpdatingId(student.id);
      try {
        await updateDoc(doc(db, 'registrations', student.id), {
          status: 'invited',
        });
        setToastMessage(`${student.fullName} üçün dəvət açıldı və status "Dəvət Göndərilib" oldu.`);
      } catch (err) {
        try {
          handleFirestoreError(err, OperationType.UPDATE, `registrations/${student.id}`);
        } catch {
          setToastMessage('WhatsApp açıldı, lakin status yenilənərkən xəta baş verdi.');
        }
      } finally {
        setUpdatingId(null);
      }
    } else {
      setToastMessage(`${student.fullName} üçün WhatsApp dəvət mesajı yenidən açıldı.`);
    }
  };

  const filteredRegistrations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return registrations.filter((item) => {
      if (statusFilter !== 'all' && item.status !== statusFilter) return false;
      if (interestFilter !== 'all' && item.interestArea !== interestFilter) return false;
      if (!q) return true;
      return (
        item.fullName.toLowerCase().includes(q) ||
        item.universityMajor.toLowerCase().includes(q) ||
        item.whatsappNumber.toLowerCase().includes(q)
      );
    });
  }, [registrations, searchQuery, interestFilter, statusFilter]);

  const stats = useMemo(() => {
    const total = registrations.length;
    const invited = registrations.filter((r) => r.status === 'invited').length;
    const pending = total - invited;
    return { total, pending, invited };
  }, [registrations]);

  /* GATE STEP 1: ADMIN PIN SCREEN */
  if (!pinVerified) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#F8FAFC] px-4 py-12">
        <div className="w-full max-w-md rounded-xl border border-[#E2E8F0] bg-white p-6 sm:p-8 shadow-sm">
          <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#2563EB]">
                <KeyRound className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h1 className="font-display text-lg font-bold text-[#0F172A]">İdarəçi Girişi</h1>
                <p className="text-xs text-[#64748B]">BMU Kibertəhlükəsizlik İcması</p>
              </div>
            </div>
            <Link
              to="/"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#475569] hover:text-[#2563EB]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Ana Səhifə</span>
            </Link>
          </div>

          <form onSubmit={handlePinSubmit} className="mt-5 space-y-4">
            <p className="text-sm text-[#475569]">
              Qeydiyyatdan keçən tələbələri görmək və WhatsApp dəvətləri göndərmək üçün admin PIN
              kodunu daxil edin.
            </p>

            {pinError && (
              <div
                role="alert"
                className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800"
              >
                {pinError}
              </div>
            )}

            <div>
              <label htmlFor="admin-pin-input" className="block text-xs font-semibold text-[#0F172A]">
                Admin PIN Kodu
              </label>
              <input
                id="admin-pin-input"
                type="password"
                autoFocus
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="PIN kodunu daxil edin"
                className="mt-1.5 h-11 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 font-mono text-sm text-[#0F172A] focus:border-[#2563EB] focus:bg-white focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={verifyingPin}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 text-sm font-semibold text-white hover:bg-[#1D4ED8] disabled:opacity-60 transition-colors cursor-pointer"
            >
              {verifyingPin ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>Yoxlanılır...</span>
                </>
              ) : (
                <span>Davam Et</span>
              )}
            </button>
          </form>
        </div>
      </div>
    );
  }

  /* GATE STEP 2: FIREBASE ADMIN VERIFICATION */
  if (!authReady || !isAuthorizedAdmin) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#F8FAFC] px-4 py-12">
        <div className="w-full max-w-md rounded-xl border border-[#E2E8F0] bg-white p-6 sm:p-8 shadow-sm">
          <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-emerald-200 bg-emerald-50 text-[#10B981]">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h1 className="font-display text-lg font-bold text-[#0F172A]">
                  İdarəçi Hesab Təsdiqi
                </h1>
                <p className="text-xs text-[#64748B]">Tələbə məlumatlarının mühafizəsi</p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleSignOutAll}
              className="text-xs font-medium text-[#475569] hover:text-[#0F172A] cursor-pointer"
            >
              Geri
            </button>
          </div>

          {!authReady ? (
            <div className="flex items-center gap-2 py-8 text-sm text-[#475569]">
              <Loader2 className="h-4 w-4 animate-spin text-[#2563EB]" aria-hidden="true" />
              <span>Sessiya yoxlanılır...</span>
            </div>
          ) : (
            <div className="mt-5 space-y-4">
              <p className="text-sm leading-relaxed text-[#475569]">
                PIN kodu təsdiqləndi. Tələbələrin şəxsi WhatsApp nömrələrinə Firestore üzərindən
                çıxış əldə etmək üçün səlahiyyətli idarəçi Google hesabınızı təsdiqləyin.
              </p>

              {currentUser && !isAuthorizedAdmin && (
                <div
                  role="alert"
                  className="rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs font-medium text-amber-900"
                >
                  Daxil olan hesab ({currentUser.email}) idarəçi siyahısında deyil. Zəhmət olmasa{' '}
                  <span className="font-mono">{BOOTSTRAPPED_ADMIN_EMAIL}</span> hesabı ilə daxil
                  olun.
                </div>
              )}

              {authError && (
                <div
                  role="alert"
                  className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800"
                >
                  {authError}
                </div>
              )}

              <button
                type="button"
                onClick={handleGoogleSignIn}
                disabled={signingIn}
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#0F172A] px-4 text-sm font-semibold text-white hover:bg-[#1E293B] disabled:opacity-60 transition-colors cursor-pointer"
              >
                {signingIn ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Doğrulanır...</span>
                  </>
                ) : (
                  <span>Google İdarəçi Hesabı ilə Daxil Ol</span>
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  /* AUTHORIZED ADMIN DASHBOARD */
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      {/* Admin Top Bar */}
      <header className="sticky top-0 z-40 border-b border-[#E2E8F0] bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-[#0F172A] hover:border-[#2563EB] hover:text-[#2563EB] transition-colors whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Ana Səhifə</span>
            </Link>
            <span className="font-display text-sm sm:text-base font-bold text-[#0F172A] truncate">
              İdarəçi Paneli
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="hidden sm:inline font-mono text-xs text-[#475569]">
              {currentUser?.email}
            </span>
            <button
              type="button"
              onClick={handleSignOutAll}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-semibold text-[#475569] hover:border-red-200 hover:text-red-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Çıxış</span>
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

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
        {/* KPI Summary Strip */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-[#E2E8F0] bg-white p-5">
            <p className="text-xs font-medium text-[#64748B]">Ümumi Qeydiyyat</p>
            <p className="mt-1 font-display text-2xl font-bold text-[#0F172A] tabular-nums">
              {stats.total}
            </p>
          </div>
          <div className="rounded-xl border border-[#E2E8F0] bg-white p-5">
            <p className="text-xs font-medium text-[#64748B]">Gözləyir</p>
            <p className="mt-1 font-display text-2xl font-bold text-amber-600 tabular-nums">
              {stats.pending}
            </p>
          </div>
          <div className="rounded-xl border border-[#E2E8F0] bg-white p-5">
            <p className="text-xs font-medium text-[#64748B]">Dəvət Göndərilib</p>
            <p className="mt-1 font-display text-2xl font-bold text-[#10B981] tabular-nums">
              {stats.invited}
            </p>
          </div>
        </div>

        {/* WhatsApp Group Invite Link Editor */}
        <section
          aria-labelledby="wa-link-heading"
          className="rounded-xl border border-[#E2E8F0] bg-white p-5 sm:p-6"
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <Link2 className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                <h2 id="wa-link-heading" className="font-display text-base font-bold text-[#0F172A]">
                  WhatsApp Qrup Dəvət Linki
                </h2>
              </div>
              <p className="mt-1 text-xs text-[#64748B]">
                Burada saxlanılan link tələbələrə “WhatsApp Linki At” düyməsi ilə göndərilən
                mesaja avtomatik əlavə olunur.
              </p>

              <form onSubmit={handleSaveInviteLink} className="mt-3 flex flex-col sm:flex-row gap-2.5">
                <input
                  type="url"
                  value={whatsappGroupLink}
                  onChange={(e) => setWhatsappGroupLink(e.target.value)}
                  placeholder="https://chat.whatsapp.com/..."
                  aria-label="WhatsApp Qrup Dəvət Linki"
                  className="h-10 flex-1 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 font-mono text-xs text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={savingLink}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#0F172A] px-4 text-xs font-semibold text-white hover:bg-[#1E293B] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {savingLink ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                      <span>Saxlanılır...</span>
                    </>
                  ) : (
                    <span>Linki Yadda Saxla</span>
                  )}
                </button>
              </form>
              {linkError && <p className="mt-2 text-xs font-medium text-red-700">{linkError}</p>}
            </div>
          </div>
        </section>

        {/* Student Registrations Table & Filters */}
        <section
          aria-labelledby="registrations-table-heading"
          className="rounded-xl border border-[#E2E8F0] bg-white"
        >
          <div className="flex flex-col gap-4 border-b border-[#E2E8F0] p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2
                id="registrations-table-heading"
                className="font-display text-lg font-bold text-[#0F172A]"
              >
                Qeydiyyatdan Keçmiş Tələbələr
              </h2>
              <p className="text-xs text-[#64748B]">
                Ən yeni müraciətlər yuxarıda göstərilir (real vaxtda yenilənir).
              </p>
            </div>

            {/* Search & Filters */}
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative flex-1 sm:flex-initial">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#64748B]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Ad, universitet və ya nömrə..."
                  aria-label="Tələbələrdə axtar"
                  className="h-9 w-full sm:w-56 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] pl-8 pr-3 text-xs text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                />
              </div>

              <select
                value={interestFilter}
                onChange={(e) => setInterestFilter(e.target.value)}
                aria-label="Maraq sahəsi üzrə filtr"
                className="h-9 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 text-xs text-[#0F172A] focus:border-[#2563EB] focus:bg-white focus:outline-none"
              >
                <option value="all">Bütün Sahələr</option>
                {INTEREST_AREA_OPTIONS.map((area) => (
                  <option key={area} value={area}>
                    {area}
                  </option>
                ))}
              </select>

              <div
                role="group"
                aria-label="Status filtri"
                className="inline-flex items-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-0.5"
              >
                {(
                  [
                    { value: 'all', label: 'Hamısı' },
                    { value: 'pending', label: 'Gözləyir' },
                    { value: 'invited', label: 'Dəvət Göndərilib' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.value}
                    type="button"
                    onClick={() => setStatusFilter(tab.value)}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      statusFilter === tab.value
                        ? 'bg-white text-[#0F172A] shadow-xs'
                        : 'text-[#64748B] hover:text-[#0F172A]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {firestoreAccessError && (
            <div className="m-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800">
              {firestoreAccessError}
            </div>
          )}

          {loadingRegistrations ? (
            <div className="space-y-3 p-6">
              {[1, 2, 3, 4].map((row) => (
                <div
                  key={row}
                  className="h-12 w-full animate-pulse rounded-lg bg-slate-100"
                />
              ))}
            </div>
          ) : filteredRegistrations.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <p className="font-display text-sm font-semibold text-[#0F172A]">
                Uyğun qeydiyyat tapılmadı
              </p>
              <p className="mt-1 text-xs text-[#64748B]">
                {registrations.length === 0
                  ? 'Hələlik tələbə qeydiyyatı daxil olmayıb. Ana səhifədəki formadan ilk müraciəti sınaqdan keçirə bilərsiniz.'
                  : 'Axtarış və ya filtr meyarlarını dəyişərək yenidən yoxlayın.'}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[11px] font-semibold text-[#475569]">
                    <th className="px-5 py-3">Tələbə</th>
                    <th className="px-4 py-3">Universitet / İxtisas</th>
                    <th className="px-4 py-3">Kurs</th>
                    <th className="px-4 py-3">WhatsApp</th>
                    <th className="px-4 py-3">Maraq Sahəsi</th>
                    <th className="px-4 py-3">Tarix</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-5 py-3 text-right">Əməliyyat</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {filteredRegistrations.map((student) => (
                    <tr key={student.id} className="hover:bg-[#F8FAFC]/80 transition-colors">
                      <td className="px-5 py-3.5 align-top">
                        <p className="font-semibold text-[#0F172A]">{student.fullName}</p>
                        {student.motivation && (
                          <p
                            className="mt-0.5 max-w-xs truncate text-[11px] text-[#64748B]"
                            title={student.motivation}
                          >
                            {student.motivation}
                          </p>
                        )}
                      </td>
                      <td className="px-4 py-3.5 align-top text-[#334155]">
                        {student.universityMajor}
                      </td>
                      <td className="px-4 py-3.5 align-top font-mono text-[#334155] tabular-nums">
                        {student.course}
                      </td>
                      <td className="px-4 py-3.5 align-top font-mono text-[#0F172A] tabular-nums whitespace-nowrap">
                        {student.whatsappNumber}
                      </td>
                      <td className="px-4 py-3.5 align-top text-[#334155] whitespace-nowrap">
                        {student.interestArea}
                      </td>
                      <td className="px-4 py-3.5 align-top font-mono text-[11px] text-[#64748B] tabular-nums whitespace-nowrap">
                        {formatDateTime(student.createdAt)}
                      </td>
                      <td className="px-4 py-3.5 align-top whitespace-nowrap">
                        {student.status === 'invited' ? (
                          <span className="font-semibold text-[#10B981]">Dəvət Göndərilib</span>
                        ) : (
                          <span className="font-semibold text-amber-600">Gözləyir</span>
                        )}
                      </td>
                      <td className="px-5 py-3.5 align-top text-right whitespace-nowrap">
                        <button
                          type="button"
                          disabled={updatingId === student.id}
                          onClick={() => void handleSendWhatsAppInvite(student)}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#10B981] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#059669] disabled:opacity-60 transition-colors cursor-pointer"
                        >
                          {updatingId === student.id ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                          ) : (
                            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          <span>WhatsApp Linki At</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
