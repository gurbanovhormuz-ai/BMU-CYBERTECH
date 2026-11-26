export interface SlideMeta {
  id: string;
  index: number;
  numberLabel: string;
  shortTitle: string;
  voiceHint: string;
}

export const SLIDES: SlideMeta[] = [
  {
    id: 'hero',
    index: 0,
    numberLabel: '01',
    shortTitle: 'Giriş',
    voiceHint: 'giriş · başla · salam',
  },
  {
    id: 'mission',
    index: 1,
    numberLabel: '02',
    shortTitle: 'Missiya',
    voiceHint: 'missiya · idda · ekosistem',
  },
  {
    id: 'roadmap',
    index: 2,
    numberLabel: '03',
    shortTitle: '30-90-365 Plan',
    voiceHint: 'plan · yol xəritəsi · 30 gün',
  },
  {
    id: 'activities',
    index: 3,
    numberLabel: '04',
    shortTitle: 'Fəaliyyət',
    voiceHint: 'fəaliyyət · ctf · soc · grc',
  },
  {
    id: 'audit',
    index: 4,
    numberLabel: '05',
    shortTitle: 'Startap Auditi',
    voiceHint: 'startap · audit · zəiflik',
  },
  {
    id: 'team',
    index: 5,
    numberLabel: '06',
    shortTitle: 'İdarə Heyəti',
    voiceHint: 'komanda · heyət · üzvlər',
  },
  {
    id: 'partners',
    index: 6,
    numberLabel: '07',
    shortTitle: 'Əməkdaşlıq',
    voiceHint: 'mentor · sponsor · hakaton',
  },
];

export const HERO_METRICS = [
  {
    index: '01',
    title: '30-90-365 Günlük Yol Xəritəsi',
    detail: 'İlk seminardan universitetlərarası CTF yarışlarına və inkubasiyaya qədər mərhələli plan.',
  },
  {
    index: '02',
    title: 'Blue Team, GRC & CTF Laboratoriyaları',
    detail: 'SIEM və Sysmon log analizi, GRC standartları və komanda əsaslı texniki CTF məşqləri.',
  },
  {
    index: '03',
    title: 'Startap Təhlükəsizlik Auditi',
    detail: 'Senior mentor nəzarəti altında yerli startaplar üçün ödənişsiz təhlükəsizlik qiymətləndirməsi.',
  },
];

export const ECOSYSTEM_PILLARS = [
  {
    code: 'İDDA',
    role: 'Strateji İnnovasiya Tərəfdaşı',
    title: 'İnnovasiya və Rəqəmsal İnkişaf Agentliyi',
    description:
      'Ölkə üzrə rəqəmsal təhlükəsizlik standartlarının tələbə ekosisteminə inteqrasiyası, inkubasiya dəstəyi və milli təşəbbüslərlə əlaqə.',
  },
  {
    code: 'ASAN AI',
    role: 'Texnoloji və İntellektual Dəstək',
    title: 'ASAN AI Ekosistemi',
    description:
      'Süni intellekt və kibertəhlükəsizlik kəsişməsində müasir təhdid analitikası, avtomatlaşdırılmış müdafiə yanaşmaları və inkubasiya layihələri.',
  },
  {
    code: 'DEVORA',
    role: 'Texniki İcma Tərəfdaşlığı',
    title: 'Devora Development Community',
    description:
      'Proqram təminatı tərtibatçıları ilə təhlükəsizlik mühəndislərini bir araya gətirən təhlükəsiz kodlaşdırma (DevSecOps) və birgə tədbirlər.',
  },
];

export interface RoadmapPhase {
  id: string;
  timeframe: string;
  label: string;
  title: string;
  summary: string;
  deliverables: string[];
  targetMetric: string;
}

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    id: '30',
    timeframe: '30 Gün',
    label: 'Mərhələ 01',
    title: 'Təməl və Struktur',
    summary:
      'İcma strukturunun qurulması, ilk GRC və rəqəmsal gigiyena seminarlarının keçirilməsi, eləcə də daxili CTF məşqlərinin başlaması.',
    deliverables: [
      'İcma strukturunun və texniki/GRC alt-qruplarının qurulması',
      'İlk GRC və rəqəmsal gigiyena seminarlarının təşkili',
      'Tələbələr üçün daxili CTF məşqlərinin başlanması',
    ],
    targetMetric: 'İlk 30 gün · Struktur və ilkin seminarlar',
  },
  {
    id: '90',
    timeframe: '90 Gün',
    label: 'Mərhələ 02',
    title: 'Alətlər və Simulyasiyalar',
    summary:
      'Aylıq təhlükəsizlik alətləri (SIEM, Sysmon, OSINT) çağırışları, saxta fişinq (phishing) simulyasiyaları və Devora Development Community ilə birgə tədbirlər.',
    deliverables: [
      'Aylıq SIEM, Sysmon və OSINT alət çağırışları',
      'Universitet daxili saxta fişinq (phishing) simulyasiyaları',
      'Devora Development Community ilə birgə texniki tədbirlər',
    ],
    targetMetric: '90 gün · Praktiki laboratoriyalar və birgə tədbirlər',
  },
  {
    id: '365',
    timeframe: '365 Gün',
    label: 'Mərhələ 03',
    title: 'Ekosistem və İnkubasiya',
    summary:
      'Universitetlərarası böyük CTF yarışları, yerli startaplar üçün təhlükəsizlik qiymətləndirmələri (Security Assessments) və İDDA / ASAN AI dəstəyi ilə inkubasiya layihələri.',
    deliverables: [
      'Universitetlərarası böyük CTF yarışlarının keçirilməsi',
      'Yerli startaplar üçün təhlükəsizlik qiymətləndirmələri (Security Assessments)',
      'İDDA və ASAN AI dəstəyi ilə inkubasiya layihələri',
    ],
    targetMetric: '365 gün · Böyük CTF və inkubasiya mərhələsi',
  },
];

export interface ActivityTrack {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  toolsAndFocus: string[];
  outcome: string;
}

export const ACTIVITY_TRACKS: ActivityTrack[] = [
  {
    id: 'soc',
    number: '01',
    title: 'Blue Team & SOC Analitikası',
    subtitle: 'Müdafiə və Monitorinq',
    description:
      'Real əməliyyat sistemləri və şəbəkə trafiki üzərində anomaliyaların izlənməsi, SIEM/Sysmon log analizi və insidentlərin vaxtında aşkarlanması.',
    toolsAndFocus: ['SIEM & Sysmon konfiqurasiyası', 'Windows & Linux log analizi', 'İnsidentlərin triajı'],
    outcome: 'Junior SOC Analyst səviyyəsində praktiki hadisə araşdırma bacarığı.',
  },
  {
    id: 'ctf',
    number: '02',
    title: 'CTF & Hücum Simulyasiyaları',
    subtitle: 'Texniki Problem Həlli',
    description:
      'Veb zəiflikləri, şəbəkə trafiki analizi, OSINT və kriptoqrafiya üzrə daxili məşqlər və universitetlərarası komanda yarışları.',
    toolsAndFocus: ['Web Security & OWASP', 'OSINT & Şəbəkə analizi', 'Daxili və universitetlərarası CTF'],
    outcome: 'Hücum vektorlarını anlayan və sürətli texniki analiz aparan komanda.',
  },
  {
    id: 'grc',
    number: '03',
    title: 'GRC (Governance, Risk & Compliance)',
    subtitle: 'İdarəetmə və Uyğunluq',
    description:
      'Təşkilatlar üçün kibertəhlükəsizlik siyasətlərinin hazırlanması, risk qiymətləndirməsi və beynəlxalq uyğunluq standartları.',
    toolsAndFocus: ['Kibertəhlükəsizlik siyasətləri', 'Risk qiymətləndirmə matrisi', 'ISO 27001 və uyğunluq'],
    outcome: 'Texniki və idarəetmə dilini birləşdirən GRC mütəxəssislərinin yetişdirilməsi.',
  },
  {
    id: 'awareness',
    number: '04',
    title: 'Rəqəmsal Maarifləndirmə və Fişinq Simulyasiyaları',
    subtitle: 'İnsan Faktoru Müdafiəsi',
    description:
      'Tələbələr və əməkdaşlar üçün nəzarət olunan saxta fişinq testləri, sosial mühəndislik analizi və rəqəmsal gigiyena seminarları.',
    toolsAndFocus: ['Saxta fişinq simulyasiyaları', 'Sosial mühəndislik analizi', 'Rəqəmsal gigiyena'],
    outcome: 'Kampus daxilində insan xətalarından yaranan təhlükəsizlik risklərinin azaldılması.',
  },
];

export const AUDIT_WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Startap Müraciəti və Çərçivə',
    detail:
      'Universitet daxili və yerli erkən mərhələ startaplar MVP və ya veb tətbiqlərini məxfilik müqaviləsi (NDA) əsasında yoxlamaya təqdim edir.',
  },
  {
    step: '02',
    title: 'Mentor Nəzarətli Tələbə Qrupu',
    detail:
      'Seçilmiş 3–4 nəfərlik tələbə komandası sənayedən olan senior təhlükəsizlik mentorunun birbaşa rəhbərliyi altında işləyir.',
  },
  {
    step: '03',
    title: 'Texniki & GRC Qiymətləndirmə',
    detail:
      'OWASP əsaslı zəiflik yoxlaması, autentifikasiya axınları, API konfiqurasiyası və əsas məlumat mühafizəsi meyarları qiymətləndirilir.',
  },
  {
    step: '04',
    title: 'Praktiki Hesabat (Win-Win)',
    detail:
      'Startap ödənişsiz, prioritetləşdirilmiş təhlükəsizlik hesabatı əldə edir; tələbələr isə real məhsul üzərində təsdiqlənmiş portfolio qazanır.',
  },
];

export interface TeamMember {
  name: string;
  initials: string;
  role: string;
  roleEn: string;
  affiliation: string;
  focus: string;
  linkedinUrl: string;
  githubUrl: string;
  email: string;
}

export const FOUNDING_TEAM: TeamMember[] = [
  {
    name: 'Hörmüz Qurbanzadə',
    initials: 'HQ',
    role: 'İcma Rəhbəri',
    roleEn: 'Community Lead',
    affiliation: 'BMU TEC Sədr Müavini · İnformasiya Təhlükəsizliyi',
    focus: 'İcma strategiyası, universitet və İDDA / ASAN AI tərəfdaşlıqlarının koordinasiyası.',
    linkedinUrl: 'https://linkedin.com',
    githubUrl: 'https://github.com',
    email: 'mailto:cyber@beu.edu.az',
  },
  {
    name: 'Əli Həmidov',
    initials: 'ƏH',
    role: 'Texniki Rəhbər',
    roleEn: 'Technical Lead',
    affiliation: 'Blue Team, SIEM & CTF',
    focus: 'SOC laboratoriyaları, CTF tapşırıqları, texniki seçim mərhələləri və startap auditinin icrası.',
    linkedinUrl: 'https://linkedin.com',
    githubUrl: 'https://github.com',
    email: 'mailto:cyber@beu.edu.az',
  },
  {
    name: 'Nazxanım Hüseynova',
    initials: 'NH',
    role: 'GRC Rəhbəri',
    roleEn: 'GRC Lead',
    affiliation: 'Siyasət, Risk və Uyğunluq',
    focus: 'Kibertəhlükəsizlik siyasətləri, risk qiymətləndirmə metodologiyası və audit standartları.',
    linkedinUrl: 'https://linkedin.com',
    githubUrl: 'https://github.com',
    email: 'mailto:cyber@beu.edu.az',
  },
  {
    name: 'Pünhan Cəbrayılov',
    initials: 'PC',
    role: 'GRC və Əməliyyatlar',
    roleEn: 'GRC & Operations',
    affiliation: 'Tədbir və Proses İdarəçiliyi',
    focus: 'Seminarların əməliyyat planlaması, maarifləndirmə kampaniyaları və GRC koordinasiyası.',
    linkedinUrl: 'https://linkedin.com',
    githubUrl: 'https://github.com',
    email: 'mailto:cyber@beu.edu.az',
  },
  {
    name: 'Elcan Teymurlu',
    initials: 'ET',
    role: 'İdarə Heyəti Üzvü',
    roleEn: 'Board Member',
    affiliation: 'Texniki Laboratoriyalar & CTF',
    focus: 'Praktiki laboratoriya ssenarilərinin hazırlanması, alət çağırışları və komanda dəstəyi.',
    linkedinUrl: 'https://linkedin.com',
    githubUrl: 'https://github.com',
    email: 'mailto:cyber@beu.edu.az',
  },
  {
    name: 'Turqan Çıraqzadə',
    initials: 'TÇ',
    role: 'İdarə Heyəti Üzvü',
    roleEn: 'Board Member',
    affiliation: 'İcma Əlaqələri & Tədbirlər',
    focus: 'Tələbə qəbulu, tədbir koordinasiyası və tərəfdaş icmalarla birgə layihələrin təşkili.',
    linkedinUrl: 'https://linkedin.com',
    githubUrl: 'https://github.com',
    email: 'mailto:cyber@beu.edu.az',
  },
];

export const COLLABORATION_TRACKS = [
  {
    id: 'mentor',
    title: 'Spiker və Mentor Dəstəyi',
    audience: 'Sənaye Mütəxəssisləri · SOC / AppSec / GRC Ekspertləri',
    description:
      'Aylıq görüşlərdə real insident təcrübələrinizi paylaşın, texniki komandalara və ya startap auditi prosesinə senior mentor kimi rəhbərlik edin.',
    commitments: [
      'Ayda 1–2 saat praktiki seminar və ya texniki sessiya',
      'Startap Təhlükəsizlik Auditi qruplarına nəzarət',
      'Tələbələr üçün karyera və texniki müsahibə istiqamətləndirməsi',
    ],
  },
  {
    id: 'sponsor',
    title: 'Sponsorluq və Ekosistem Tərəfdaşlığı',
    audience: 'Texnologiya Şirkətləri · Banklar · İnnovasiya Qurumları',
    description:
      'Universitetlərarası CTF yarışlarını, hakaton mükafat fondunu, laboratoriya infrastrukturunu və tələbə təlimlərini dəstəkləyin.',
    commitments: [
      'BMU Kibertəhlükəsizlik Hakatonu və CTF yarışlarının mükafat dəstəyi',
      'Təlim və laboratoriya resurslarının (cloud/test mühitləri) təminatı',
      'Ən yüksək nəticə göstərən tələbələrə birbaşa təcrübə proqramı',
    ],
  },
];
