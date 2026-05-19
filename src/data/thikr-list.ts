export interface Thikr {
  id: string;
  nameAr: string;
  nameEn: string;
  targetCount?: number;
  transliterationEn?: string;
}

export const thikrList: Thikr[] = [
  {
    id: 'subhanallah',
    nameAr: 'سبحان الله',
    nameEn: 'SubhanAllah',
    transliterationEn: 'Glory be to Allah',
    targetCount: 33,
  },
  {
    id: 'alhamdulillah',
    nameAr: 'الحمد لله',
    nameEn: 'Alhamdulillah',
    transliterationEn: 'All praise is due to Allah',
    targetCount: 33,
  },
  {
    id: 'allahuakbar',
    nameAr: 'الله أكبر',
    nameEn: 'Allahu Akbar',
    transliterationEn: 'Allah is the Greatest',
    targetCount: 33,
  },
  {
    id: 'lailahaillallah',
    nameAr: 'لا إله إلا الله',
    nameEn: 'La ilaha illAllah',
    transliterationEn: 'There is no god but Allah',
    targetCount: 100,
  },
  {
    id: 'astaghfirullah',
    nameAr: 'أستغفر الله',
    nameEn: 'Astaghfirullah',
    transliterationEn: 'I seek forgiveness from Allah',
    targetCount: 100,
  },
  {
    id: 'hawqala',
    nameAr: 'لا حول ولا قوة إلا بالله',
    nameEn: 'La hawla wa la quwwata illa billah',
    transliterationEn: 'There is no power except with Allah',
    targetCount: 100,
  },
  {
    id: 'basmala',
    nameAr: 'بسم الله الرحمن الرحيم',
    nameEn: 'Bismillah ar-Rahman ar-Raheem',
    transliterationEn: 'In the name of Allah, the Most Gracious',
  },
  {
    id: 'salawat',
    nameAr: 'اللهم صل على محمد',
    nameEn: 'Allahumma salli ala Muhammad',
    transliterationEn: 'O Allah, send blessings upon Muhammad',
    targetCount: 100,
  },
  {
    id: 'tahlil',
    nameAr: 'لا إله إلا الله وحده لا شريك له',
    nameEn: 'La ilaha illAllah wahdahu',
    transliterationEn: 'No god but Allah alone, no partner',
    targetCount: 100,
  },
  {
    id: 'hasbiyallah',
    nameAr: 'حسبي الله ونعم الوكيل',
    nameEn: 'Hasbiyallahu wa ni\'mal wakeel',
    transliterationEn: 'Allah is sufficient for me',
    targetCount: 7,
  },
  {
    id: 'subhanallah_wabihamdih',
    nameAr: 'سبحان الله وبحمده',
    nameEn: 'SubhanAllah wa bihamdihi',
    transliterationEn: 'Glory be to Allah and His praise',
    targetCount: 100,
  },
  {
    id: 'subhanallah_alatheem',
    nameAr: 'سبحان الله العظيم',
    nameEn: 'SubhanAllah al-Atheem',
    transliterationEn: 'Glory be to Allah, the Magnificent',
    targetCount: 100,
  },
];
