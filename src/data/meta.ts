import type { Profile } from '../game/save';
import { THEMES } from './themes';
export const WORLDS = [
  { name: 'מספרים', theme: 'walnut', icon: 'grid', rule: 'מסדרים את האריחים לפי הסדר' },
  { name: 'תמונה', theme: 'ceramic', icon: 'picture', rule: 'מרכיבים את הציור' },
  { name: 'קרח', theme: 'ice', icon: 'snow', rule: 'אריח קפוא מחליק עד שנתקע' },
  { name: 'מסילות', theme: 'rails', icon: 'path', rule: 'מחברים מסילה מהכדור אל הטבעת' },
  { name: 'מנעולים', theme: 'locks', icon: 'key', rule: 'מפתח שנוגע במנעול פותח אותו' },
  { name: 'דו צדדי', theme: 'marble', icon: 'swap', rule: 'כל הזזה הופכת את האריח. בסוף הצד הבהיר למעלה' },
  { name: 'פתיל', theme: 'fuse', icon: 'flame', rule: 'מביאים את האריח למקומו לפני שהפתיל נגמר' },
  { name: 'שערים', theme: 'gates', icon: 'gate', rule: 'יוצאים מצד אחד ונכנסים מהשני' },
];
export const worldStars = (p: Profile, w: number) => { let s = 0; for (let l = 0; l < 20; l++) s += p.levels[`${w}-${l}`]?.s || 0; return s; };
export const worldDone = (p: Profile, w: number) => { let s = 0; for (let l = 0; l < 20; l++) s += p.levels[`${w}-${l}`] ? 1 : 0; return s; };
export const allStars = (p: Profile) => Object.values(p.levels).reduce((a, b) => a + b.s, 0);
export const levelOpen = (p: Profile, w: number, l: number) => (l === 0 ? worldOpen(p, w) : !!p.levels[`${w}-${l - 1}`]);
/** A world opens after ten levels of the one before it. */
export const worldOpen = (p: Profile, w: number) => w === 0 || worldDone(p, w - 1) >= 10;

export interface Unlock { id: string; name: string; how: string; test: (p: Profile) => boolean }
export const THEME_UNLOCKS: Unlock[] = THEMES.map((t, i) => ({ id: t.id, name: t.name, how: i === 0 ? '' : `10 שלבים בעולם ${WORLDS[i].name}, או ${4 + i * 2} לוחות בריצה אחת`, test: (p) => i === 0 || worldDone(p, i) >= 10 || p.best.round >= 4 + i * 2 }));
export const SOUND_UNLOCKS: (Unlock & { mat: string; goal: number })[] = [['auto', 'לפי החומר', 0], ['wood', 'עץ', 0], ['stone', 'אבן', 100], ['ceramic', 'קרמיקה', 250], ['metal', 'פלדה', 500], ['glass', 'זכוכית', 1000], ['bronze', 'פעמון ברונזה', 2000], ['ice', 'קרח', 4000]].map(([id, name, n]) => ({ id: id as string, mat: id as string, name: name as string, goal: n as number, how: n ? `${n.toLocaleString('en')} מהלכים` : '', test: (p: Profile) => p.st.moves >= (n as number) }));

export interface Ach { id: string; name: string; text: string; icon: string; goal: number; at: (p: Profile) => number }
const A = (id: string, name: string, text: string, icon: string, goal: number, at: (p: Profile) => number): Ach => ({ id, name, text, icon, goal, at });
export const ACHIEVEMENTS: Ach[] = [
  A('first', 'הזזה ראשונה', 'פותרים לוח אחד', 'check', 1, (p) => p.st.solved), A('solve25', 'מתחמם', '25 לוחות', 'grid', 25, (p) => p.st.solved), A('solve100', 'מאה לוחות', '100 לוחות', 'grid', 100, (p) => p.st.solved), A('solve500', 'יד בטוחה', '500 לוחות', 'grid', 500, (p) => p.st.solved),
  A('moves1k', 'אלף הזזות', '1,000 מהלכים', 'arrow', 1000, (p) => p.st.moves), A('moves10k', 'עשרת אלפים', '10,000 מהלכים', 'arrow', 10000, (p) => p.st.moves),
  ...WORLDS.map((w, i) => A(`world${i}`, `סוף עולם ${w.name}`, `פותרים את שלב המאסטר של ${w.name}`, w.icon, 1, (p) => (p.levels[`${i}-19`] ? 1 : 0))),
  A('stars60', 'עולם מושלם', '60 כוכבים בעולם אחד', 'star', 60, (p) => Math.max(...WORLDS.map((_, i) => worldStars(p, i)))), A('stars150', 'שמיים', '150 כוכבים', 'star', 150, allStars), A('stars300', 'גלקסיה', '300 כוכבים', 'star', 300, allStars), A('stars480', 'כל הכוכבים', '480 כוכבים', 'star', 480, allStars),
  A('three', 'בדיוק מושלם', '3 כוכבים ב-10 שלבים', 'star', 10, (p) => p.st.three),
  A('run5', 'חמישה לוחות', 'פותרים 5 לוחות בריצה אחת', 'play', 5, (p) => p.best.round), A('run10', 'עשרה לוחות', 'פותרים 10 לוחות בריצה אחת', 'play', 10, (p) => p.best.round), A('run20', 'אי אפשר להפסיק', 'פותרים 20 לוחות בריצה אחת', 'play', 20, (p) => p.best.round), A('run30', 'שלושים', 'פותרים 30 לוחות בריצה אחת', 'play', 30, (p) => p.best.round),
  A('score10k', 'חמש ספרות', '10,000 נקודות בריצה', 'trophy', 10000, (p) => p.best.score), A('streak5', 'רצף נקי', '5 לוחות נקיים ברצף', 'chain', 5, (p) => p.best.streak), A('streak10', 'יד של מנתח', '10 לוחות נקיים ברצף', 'chain', 10, (p) => p.best.streak),
  A('ups20', 'אספן', '20 שדרוגים שונים', 'cards', 20, (p) => Object.keys(p.upsUsed).length), A('upsall', 'ארגז כלים מלא', 'כל 40 השדרוגים', 'cards', 40, (p) => Object.keys(p.upsUsed).length),
  A('daily1', 'הלוח של היום', 'אתגר יומי אחד', 'calendar', 1, (p) => Object.keys(p.daily).length), A('daily10', 'עשרה ימים', '10 אתגרים יומיים, מתי שבא לך', 'calendar', 10, (p) => Object.keys(p.daily).length),
  A('classic4', 'קלאסיקה', 'פותרים 4×4 קלאסי בלי רמז', 'grid', 1, (p) => (p.classic['4x4'] ? 1 : 0)), A('classic5', 'המגש הגדול', 'פותרים 5×4 קלאסי בלי רמז', 'grid', 1, (p) => (p.classic['5x4'] ? 1 : 0)), A('fast3', 'חצי דקה', '3×3 קלאסי בפחות מ-30 שניות, בלי רמז', 'clock', 1, (p) => (p.classic['3x3'] && p.classic['3x3'].ms < 30000 ? 1 : 0)), A('ghost', 'מהר מעצמי', 'מנצחים את רוח הרפאים בלי רמז', 'ghost', 1, (p) => p.st.races),
  A('undo100', 'חושבים שוב', '100 ביטולי מהלך', 'undo', 100, (p) => p.st.undos),
  A('calm10', 'שקט', '10 לוחות במצב רגוע', 'leaf', 10, (p) => p.st.calm), A('push100', 'רכבת ארוכה', '100 דחיפות של כמה אריחים יחד', 'train', 100, (p) => p.st.pushes), A('glide100', 'מחליק', '100 החלקות על קרח', 'snow', 100, (p) => p.st.glides), A('quench20', 'כבאי', 'מכבים 20 פתילים', 'flame', 20, (p) => p.st.quench), A('gates50', 'קיצור דרך', '50 מעברים בשער', 'gate', 50, (p) => p.st.gates),
];
