export interface BadgeDefinition {
  type: 'bronze' | 'silver' | 'gold' | 'special';
  requiredDays: number;
  icon: string;
  titleKey: string;
  descriptionAr: string;
  descriptionEn: string;
  color: string;
  gradient: string;
  glowColor: string;
}

export const BADGE_DEFINITIONS: BadgeDefinition[] = [
  {
    type: 'bronze',
    requiredDays: 100,
    icon: '🥉',
    titleKey: 'badges.bronze',
    descriptionAr: '100 يوم متواصل من الذكر',
    descriptionEn: '100 consecutive days of Thikr',
    color: '#CD7F32',
    gradient: 'from-amber-700 to-amber-500',
    glowColor: 'rgba(205,127,50,0.4)',
  },
  {
    type: 'silver',
    requiredDays: 150,
    icon: '🥈',
    titleKey: 'badges.silver',
    descriptionAr: '150 يوم متواصل من الذكر',
    descriptionEn: '150 consecutive days of Thikr',
    color: '#C0C0C0',
    gradient: 'from-gray-400 to-gray-200',
    glowColor: 'rgba(192,192,192,0.4)',
  },
  {
    type: 'gold',
    requiredDays: 200,
    icon: '🥇',
    titleKey: 'badges.gold',
    descriptionAr: '200 يوم متواصل من الذكر',
    descriptionEn: '200 consecutive days of Thikr',
    color: '#D4AF37',
    gradient: 'from-yellow-500 to-yellow-300',
    glowColor: 'rgba(212,175,55,0.5)',
  },
  {
    type: 'special',
    requiredDays: 300,
    icon: '🏆',
    titleKey: 'badges.special',
    descriptionAr: '300 يوم متواصل - ما شاء الله!',
    descriptionEn: '300 consecutive days - MashaAllah!',
    color: '#1B5E20',
    gradient: 'from-emerald-700 to-emerald-400',
    glowColor: 'rgba(27,94,32,0.5)',
  },
];
