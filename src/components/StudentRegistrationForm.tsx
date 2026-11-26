import { useState, type FormEvent } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { ArrowRight, CheckCircle2, Loader2, UserPlus } from 'lucide-react';
import {
  COURSE_OPTIONS,
  INTEREST_AREA_OPTIONS,
  OperationType,
  VALIDATION_LIMITS,
  WHATSAPP_PHONE_REGEX,
  db,
  handleFirestoreError,
  type CourseOption,
  type InterestAreaOption,
} from '../firebase';

interface StudentRegistrationFormProps {
  onSuccessToast?: (fullName: string) => void;
}

export function StudentRegistrationForm({ onSuccessToast }: StudentRegistrationFormProps) {
  const [fullName, setFullName] = useState('');
  const [universityMajor, setUniversityMajor] = useState('');
  const [course, setCourse] = useState<CourseOption>('2');
  const [whatsappNumber, setWhatsappNumber] = useState('+994 ');
  const [interestArea, setInterestArea] = useState<InterestAreaOption>('Blue Team / SOC');
  const [motivation, setMotivation] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedStudent, setSubmittedStudent] = useState<{
    fullName: string;
    interestArea: string;
    whatsappNumber: string;
  } | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmedName = fullName.trim();
    const trimmedUni = universityMajor.trim();
    const trimmedPhone = whatsappNumber.trim();
    const trimmedMotivation = motivation.trim();

    if (
      trimmedName.length < VALIDATION_LIMITS.fullNameMin ||
      trimmedName.length > VALIDATION_LIMITS.fullNameMax
    ) {
      setErrorMsg('Zəhmət olmasa ad və soyadınızı düzgün daxil edin (minimum 2 simvol).');
      return;
    }

    if (
      trimmedUni.length < VALIDATION_LIMITS.universityMajorMin ||
      trimmedUni.length > VALIDATION_LIMITS.universityMajorMax
    ) {
      setErrorMsg('Zəhmət olmasa universitet və ixtisasınızı qeyd edin.');
      return;
    }

    if (
      trimmedPhone.length < VALIDATION_LIMITS.whatsappMin ||
      trimmedPhone.length > VALIDATION_LIMITS.whatsappMax ||
      !WHATSAPP_PHONE_REGEX.test(trimmedPhone)
    ) {
      setErrorMsg(
        'WhatsApp nömrəsi +994 prefiksi ilə başlamalıdır (məsələn: +994 50 123 45 67).',
      );
      return;
    }

    if (trimmedMotivation.length > VALIDATION_LIMITS.motivationMax) {
      setErrorMsg(`Qısa motivasiya mətni ${VALIDATION_LIMITS.motivationMax} simvoldan çox ola bilməz.`);
      return;
    }

    setIsSubmitting(true);
    try {
      const payload: Record<string, unknown> = {
        fullName: trimmedName,
        universityMajor: trimmedUni,
        course,
        whatsappNumber: trimmedPhone,
        interestArea,
        status: 'pending',
        createdAt: serverTimestamp(),
      };

      if (trimmedMotivation) {
        payload.motivation = trimmedMotivation;
      }

      await addDoc(collection(db, 'registrations'), payload);

      setSubmittedStudent({
        fullName: trimmedName,
        interestArea,
        whatsappNumber: trimmedPhone,
      });
      onSuccessToast?.(trimmedName);
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.CREATE, 'registrations');
      } catch {
        setErrorMsg(
          'Qeydiyyat zamanı xəta baş verdi. İnternet bağlantınızı yoxlayıb yenidən cəhd edin.',
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFullName('');
    setUniversityMajor('');
    setCourse('2');
    setWhatsappNumber('+994 ');
    setInterestArea('Blue Team / SOC');
    setMotivation('');
    setErrorMsg('');
    setSubmittedStudent(null);
  };

  return (
    <section
      id="student-registration"
      aria-labelledby="student-reg-heading"
      className="w-full scroll-mt-24"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Invitation & Expectations */}
        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <p className="text-xs font-medium text-[#10B981]">08. Tələbə Qəbulu</p>
            <h2
              id="student-reg-heading"
              className="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A] text-balance"
            >
              BMU Kibertəhlükəsizlik İcmasına Qoşul
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#334155]">
              Nəzəri bilikləri real Blue Team, CTF, GRC və OSINT təcrübəsinə çevirmək istəyən
              bütün tələbələr qeydiyyatdan keçə bilər. Müraciətiniz nəzərdən keçirildikdən sonra
              rəsmi WhatsApp icma qrupuna dəvət göndəriləcək.
            </p>
          </div>

          <div className="mt-6 space-y-3 rounded-xl border border-[#E2E8F0] bg-white p-5">
            <h3 className="font-display text-sm font-bold text-[#0F172A]">
              Qeydiyyatdan sonra sizi nə gözləyir?
            </h3>
            <div className="space-y-2.5 text-xs sm:text-sm text-[#475569]">
              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 font-mono text-xs font-semibold text-[#2563EB] tabular-nums">
                  01.
                </span>
                <span>Maraq sahənizə uyğun texniki və ya GRC alt-qrupuna yönləndirmə</span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 font-mono text-xs font-semibold text-[#2563EB] tabular-nums">
                  02.
                </span>
                <span>İcmanın WhatsApp qrupuna dəvət və həftəlik laboratoriya cədvəli</span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 font-mono text-xs font-semibold text-[#2563EB] tabular-nums">
                  03.
                </span>
                <span>Daxili CTF məşqlərində və İDDA / ASAN AI layihələrində iştirak imkanı</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Firestore Registration Form */}
        <div className="rounded-xl border border-[#E2E8F0] bg-white p-6 sm:p-7 lg:col-span-7">
          {submittedStudent ? (
            <div className="flex h-full flex-col items-start justify-center py-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 text-[#10B981]">
                <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-[#0F172A]">
                Qeydiyyatınız uğurla tamamlandı!
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                Təşəkkür edirik, <strong className="text-[#0F172A]">{submittedStudent.fullName}</strong>.
                Müraciətiniz <strong className="text-[#2563EB]">{submittedStudent.interestArea}</strong>{' '}
                istiqaməti üzrə qeydə alındı. İdarə heyətimiz{' '}
                <span className="font-mono text-[#0F172A]">{submittedStudent.whatsappNumber}</span>{' '}
                nömrəsinə WhatsApp qrup dəvəti göndərəcək.
              </p>

              <button
                type="button"
                onClick={handleReset}
                className="mt-6 inline-flex items-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-4 py-2.5 text-xs font-semibold text-[#0F172A] hover:border-[#2563EB] hover:text-[#2563EB] transition-colors cursor-pointer"
              >
                Yeni tələbə qeydiyyatı et
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="flex items-center justify-between gap-2 border-b border-[#E2E8F0] pb-4">
                <div>
                  <h3 className="font-display text-lg font-bold text-[#0F172A]">
                    Tələbə Qeydiyyat Forması
                  </h3>
                  <p className="text-xs text-[#64748B]">
                    Bütün məlumatlar yalnız icma qəbulu və qrup dəvəti üçün istifadə olunur.
                  </p>
                </div>
                <UserPlus className="h-5 w-5 text-[#2563EB] shrink-0" aria-hidden="true" />
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800"
                >
                  {errorMsg}
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="reg-fullname" className="block text-xs font-semibold text-[#0F172A]">
                    Ad və Soyad
                  </label>
                  <input
                    id="reg-fullname"
                    type="text"
                    required
                    maxLength={VALIDATION_LIMITS.fullNameMax}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Məs: Murad Məmmədov"
                    className="mt-1.5 h-10 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="reg-whatsapp" className="block text-xs font-semibold text-[#0F172A]">
                    WhatsApp Nömrəsi
                  </label>
                  <input
                    id="reg-whatsapp"
                    type="tel"
                    required
                    maxLength={VALIDATION_LIMITS.whatsappMax}
                    value={whatsappNumber}
                    onChange={(e) => setWhatsappNumber(e.target.value)}
                    placeholder="+994 50 123 45 67"
                    className="mt-1.5 h-10 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 font-mono text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                <div className="sm:col-span-7">
                  <label htmlFor="reg-uni" className="block text-xs font-semibold text-[#0F172A]">
                    Universitet və İxtisas
                  </label>
                  <input
                    id="reg-uni"
                    type="text"
                    required
                    maxLength={VALIDATION_LIMITS.universityMajorMax}
                    value={universityMajor}
                    onChange={(e) => setUniversityMajor(e.target.value)}
                    placeholder="BMU, İnformasiya Təhlükəsizliyi"
                    className="mt-1.5 h-10 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-5">
                  <label htmlFor="reg-course" className="block text-xs font-semibold text-[#0F172A]">
                    Kurs
                  </label>
                  <select
                    id="reg-course"
                    value={course}
                    onChange={(e) => setCourse(e.target.value as CourseOption)}
                    className="mt-1.5 h-10 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-sm text-[#0F172A] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                  >
                    {COURSE_OPTIONS.map((c) => (
                      <option key={c} value={c}>
                        {c === 'Magistr' ? 'Magistr' : `${c}-ci kurs`}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="reg-interest" className="block text-xs font-semibold text-[#0F172A]">
                  Maraq Sahəsi
                </label>
                <select
                  id="reg-interest"
                  value={interestArea}
                  onChange={(e) => setInterestArea(e.target.value as InterestAreaOption)}
                  className="mt-1.5 h-10 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-sm text-[#0F172A] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                >
                  {INTEREST_AREA_OPTIONS.map((area) => (
                    <option key={area} value={area}>
                      {area}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label htmlFor="reg-motivation" className="block text-xs font-semibold text-[#0F172A]">
                    Qısa Motivasiya (İstəyə bağlı)
                  </label>
                  <span className="font-mono text-[11px] text-[#64748B] tabular-nums">
                    {motivation.length}/{VALIDATION_LIMITS.motivationMax}
                  </span>
                </div>
                <textarea
                  id="reg-motivation"
                  rows={3}
                  maxLength={VALIDATION_LIMITS.motivationMax}
                  value={motivation}
                  onChange={(e) => setMotivation(e.target.value)}
                  placeholder="Kibertəhlükəsizlikdə nə öyrənmək və ya hansı komandaya qatılmaq istəyirsiniz?"
                  className="mt-1.5 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 text-sm font-semibold text-white hover:bg-[#1D4ED8] disabled:opacity-60 transition-colors cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Qeydiyyat göndərilir...</span>
                  </>
                ) : (
                  <>
                    <span>Qeydiyyatı Tamamla</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
