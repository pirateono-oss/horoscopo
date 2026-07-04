export type Locale = 'en' | 'es' | 'pt';

export type ZodiacSignId =
  | 'aries' | 'tauro' | 'geminis' | 'cancer'
  | 'leo' | 'virgo' | 'libra' | 'escorpio'
  | 'sagitario' | 'capricornio' | 'acuario' | 'piscis';

export type PeriodTab = 'daily' | 'weekly' | 'monthly';
export type CategoryId = 'love' | 'money' | 'health' | 'luck';

export const zodiacEmojis: Record<ZodiacSignId, string> = {
  aries: '♈',
  tauro: '♉',
  geminis: '♊',
  cancer: '♋',
  leo: '♌',
  virgo: '♍',
  libra: '♎',
  escorpio: '♏',
  sagitario: '♐',
  capricornio: '♑',
  acuario: '♒',
  piscis: '♓',
};

export type TranslationDict = {
  siteTitle: string;
  siteTagline: string;
  today: string;
  week: string;
  month: string;
  love: string;
  money: string;
  health: string;
  luck: string;
  yourSign: string;
  selectSign: string;
  signs: Record<ZodiacSignId, string>;
  readingTitle: string;
  dailyReading: string;
  weeklyReading: string;
  monthlyReading: string;
  home: string;
  language: string;
  allRightsReserved: string;
};
