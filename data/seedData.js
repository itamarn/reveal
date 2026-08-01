const recurring = [
  { dayOfWeek: 0, type: 'swim', title: 'שחייה / טכניקה', subtitle: 'טכניקה + סבולת', targetMinutes: 50 },
  { dayOfWeek: 1, type: 'calisthenics', title: 'קליסטניקס', subtitle: 'אימון כוח במשקל גוף', targetMinutes: 30 },
  { dayOfWeek: 2, type: 'walk', title: 'הליכה מהירה', subtitle: 'קצב נוח-מאומץ', targetMinutes: 35 },
  { dayOfWeek: 3, type: 'swim', title: 'שחייה', subtitle: 'רציף ונעים', targetMinutes: 45 },
  { dayOfWeek: 4, type: 'calisthenics', title: 'קליסטניקס', subtitle: 'אימון כוח במשקל גוף', targetMinutes: 30 },
  { dayOfWeek: 5, type: 'rest', title: 'התאוששות', subtitle: 'מנוחה או הליכה קצרה', targetMinutes: 20, optional: true },
  { dayOfWeek: 6, type: 'bike', title: 'אופניים / פעילות בחוץ', subtitle: 'הפעילות הארוכה והכיפית', targetMinutes: 90 }
];

const program = Array.from({ length: 12 }, (_, index) => {
  const week = index + 1;
  const multiplier = week <= 2 ? 0.8 : week <= 6 ? 1 : week <= 10 ? 1.12 : 1;
  const focus = week <= 2 ? 'התנעה עדינה' : week <= 6 ? 'בניית הרגל' : week <= 10 ? 'בניית כושר' : 'ייצוב ושימור';
  return { week, focus, items: recurring.map((item, i) => ({ ...item, id: `w${week}-${i}`, targetMinutes: Math.round(item.targetMinutes * multiplier), completed: false })) };
});

export const seedData = {
  schemaVersion: 2,
  profile: {
    id: 'local-user',
    displayName: '',
    heightCm: null,
    startWeightKg: null,
    startWaistCm: null,
    targetWeightKg: null,
    targetWaistCm: null,
    onboardingComplete: false,
    createdAt: new Date().toISOString()
  },
  metrics: [],
  labs: [],
  imaging: [],
  program,
  game: { xp: 0, level: 1, streakDays: 0, longestStreak: 0, completedThisWeek: 0, weeklyTarget: 5, unlockedBadges: ['התחלה'] }
};
