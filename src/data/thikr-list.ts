// ─── Shared Thikr type (used by DB layer and components) ─────────────────────
export interface Thikr {
  id: string;
  nameAr: string;
  nameEn: string;
  transliterationEn?: string;
  targetCount?: number;
  sortOrder: number;
  isDefault: boolean;
}

// ─── Default seed list ────────────────────────────────────────────────────────
// Kept here so db.ts can import it without circular deps.
// Components should load from DB, not from this array directly.
export const DEFAULT_THIKR_LIST: Thikr[] = [
  {
    id: 'subhanallah',
    nameAr: 'سبحان الله',
    nameEn: 'SubhanAllah',
    transliterationEn: 'Glory be to Allah',
    targetCount: 33,
    sortOrder: 0,
    isDefault: true,
  },
  {
    id: 'alhamdulillah',
    nameAr: 'الحمد لله',
    nameEn: 'Alhamdulillah',
    transliterationEn: 'All praise is due to Allah',
    targetCount: 33,
    sortOrder: 1,
    isDefault: true,
  },
  {
    id: 'allahuakbar',
    nameAr: 'الله أكبر',
    nameEn: 'Allahu Akbar',
    transliterationEn: 'Allah is the Greatest',
    targetCount: 33,
    sortOrder: 2,
    isDefault: true,
  },
  {
    id: 'lailahaillallah',
    nameAr: 'لا إله إلا الله',
    nameEn: 'La ilaha illAllah',
    transliterationEn: 'There is no god but Allah',
    targetCount: 100,
    sortOrder: 3,
    isDefault: true,
  },
  {
    id: 'astaghfirullah',
    nameAr: 'أستغفر الله',
    nameEn: 'Astaghfirullah',
    transliterationEn: 'I seek forgiveness from Allah',
    targetCount: 100,
    sortOrder: 4,
    isDefault: true,
  },
  {
    id: 'hawqala',
    nameAr: 'لا حول ولا قوة إلا بالله',
    nameEn: 'La hawla wa la quwwata illa billah',
    transliterationEn: 'There is no power except with Allah',
    targetCount: 100,
    sortOrder: 5,
    isDefault: true,
  },
  {
    id: 'basmala',
    nameAr: 'بسم الله الرحمن الرحيم',
    nameEn: 'Bismillah ar-Rahman ar-Raheem',
    transliterationEn: 'In the name of Allah, the Most Gracious',
    sortOrder: 6,
    isDefault: true,
  },
  {
    id: 'salawat',
    nameAr: 'اللهم صل على محمد',
    nameEn: 'Allahumma salli ala Muhammad',
    transliterationEn: 'O Allah, send blessings upon Muhammad',
    targetCount: 100,
    sortOrder: 7,
    isDefault: true,
  },
  {
    id: 'tahlil',
    nameAr: 'لا إله إلا الله وحده لا شريك له',
    nameEn: 'La ilaha illAllah wahdahu',
    transliterationEn: 'No god but Allah alone, no partner',
    targetCount: 100,
    sortOrder: 8,
    isDefault: true,
  },
  {
    id: 'hasbiyallah',
    nameAr: 'حسبي الله ونعم الوكيل',
    nameEn: "Hasbiyallahu wa ni'mal wakeel",
    transliterationEn: 'Allah is sufficient for me',
    targetCount: 7,
    sortOrder: 9,
    isDefault: true,
  },
  {
    id: 'subhanallah_wabihamdih',
    nameAr: 'سبحان الله وبحمده',
    nameEn: 'SubhanAllah wa bihamdihi',
    transliterationEn: 'Glory be to Allah and His praise',
    targetCount: 100,
    sortOrder: 10,
    isDefault: true,
  },
  {
    id: 'subhanallah_alatheem',
    nameAr: 'سبحان الله العظيم',
    nameEn: 'SubhanAllah al-Atheem',
    transliterationEn: 'Glory be to Allah, the Magnificent',
    targetCount: 100,
    sortOrder: 11,
    isDefault: true,
  },
];
