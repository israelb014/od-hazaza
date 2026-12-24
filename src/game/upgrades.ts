// Upgrades of "one more". Every one changes how a board is played; the numbers live in run.ts.
export interface Upgrade { id: string; name: string; text: string; icon: string; kind: 'tool' | 'time' | 'board' | 'score' | 'sense'; max?: number; needs?: string[]; minRound?: number }
export const UPGRADES: Upgrade[] = [
  // tools: used by hand, once per board
  { id: 'swap', name: 'החלפה', text: 'פעם בכל לוח שני: מחליפים בין שני אריחים, והאריח האחרון יוצא מהלוח.', icon: 'trade', kind: 'tool' },
  { id: 'lift', name: 'צבת', text: 'פעם בכל לוח שני: מוציאים אריח אחד ונשאר עוד רווח.', icon: 'lift', kind: 'tool' },
  { id: 'freeze', name: 'הקפאה', text: 'פעם בלוח: השעון עומד 5 שניות.', icon: 'hold', kind: 'tool' },
  { id: 'guide', name: 'מצפן', text: 'פעם בלוח: שלושת המהלכים הבאים משחקים את עצמם.', icon: 'compass', kind: 'tool' },
  { id: 'recharge', name: 'טעינה כפולה', text: 'בכל כלי אפשר להשתמש פעמיים בלוח.', icon: 'bolt', kind: 'tool', needs: ['swap', 'lift', 'freeze', 'guide'] },
  { id: 'toolbell', name: 'כלי עבודה', text: 'כל שימוש בכלי נותן 3 שניות.', icon: 'bell', kind: 'time', needs: ['swap', 'lift', 'freeze', 'guide'] },
  // time
  { id: 'homesec', name: 'הביתה', text: 'אריח שמגיע לראשונה למקומו נותן 0.7 שנייה.', icon: 'home', kind: 'time', max: 3 },
  { id: 'rowsec', name: 'שורה שלמה', text: 'השלמת שורה בפעם הראשונה בלוח נותנת 2 שניות.', icon: 'row', kind: 'time', max: 2 },
  { id: 'colsec', name: 'עמודה שלמה', text: 'השלמת עמודה בפעם הראשונה בלוח נותנת 2 שניות.', icon: 'col', kind: 'time', max: 2 },
  { id: 'corner', name: 'אבני פינה', text: 'אריח פינה שמגיע למקומו נותן שנייה וחצי.', icon: 'corner', kind: 'time', max: 2 },
  { id: 'combo', name: 'נשימה', text: 'שלושה אריחים שמגיעים למקום ברצף מהיר מקפיאים את השעון ל-3 שניות.', icon: 'wind', kind: 'time' },
  { id: 'clean', name: 'יד נקייה', text: 'פתרון נקי נותן 5 שניות נוספות.', icon: 'star', kind: 'time', max: 2 },
  { id: 'slow', name: 'קפיץ רך', text: 'השעון איטי ב-12 אחוז.', icon: 'clock', kind: 'time', max: 3 },
  { id: 'tank', name: 'שעון גדול', text: 'השעון מחזיק 25 שניות יותר, ומתמלא מיד ב-15.', icon: 'tank', kind: 'time', max: 2 },
  { id: 'think', name: 'רגע לחשוב', text: 'השעון מתחיל לרוץ רק במהלך הראשון, עד 6 שניות.', icon: 'eye', kind: 'time', max: 2 },
  { id: 'wind2', name: 'נשמה שנייה', text: 'פעם אחת בריצה: כשהזמן נגמר חוזרות 20 שניות.', icon: 'heart', kind: 'time' },
  { id: 'push', name: 'רכבת', text: 'דחיפת שני אריחים או יותר יחד מחזירה שנייה, עד 5 פעמים בלוח.', icon: 'train', kind: 'time', max: 2 },
  { id: 'tempo', name: 'קצב', text: 'חמישה מהלכים מהירים ברצף, והשעון רץ בחצי מהירות כל עוד ממשיכים.', icon: 'wave', kind: 'time' },
  { id: 'interest', name: 'ריבית', text: 'בסוף לוח מתווספים 12 אחוז מהזמן שנשאר.', icon: 'percent', kind: 'time', max: 2 },
  { id: 'sprint', name: 'ספרינט', text: 'סיום לפני זמן היעד נותן 4 שניות. היעד סופר לאחור בסמל הדגל.', icon: 'flag', kind: 'time', max: 2 },
  { id: 'last10', name: 'קצה החבל', text: 'ב-10 השניות האחרונות השעון רץ בחצי מהירות.', icon: 'rope', kind: 'time' },
  { id: 'rewind', name: 'גלגול לאחור', text: 'ביטול מהלך מחזיר גם את הזמן שעבר מאז, עד 20 שניות.', icon: 'undo', kind: 'time' },
  // boards
  { id: 'gap2', name: 'רווח שני', text: 'בכל לוח יש עוד משבצת ריקה.', icon: 'gap', kind: 'board' },
  { id: 'joker', name: 'ג׳וקר', text: 'האריח האחרון מתאים לכל מקום.', icon: 'joker', kind: 'board' },
  { id: 'head', name: 'התחלה טובה', text: 'לוחות מתחילים 3 מהלכים קרוב יותר לפתרון.', icon: 'steps', kind: 'board', max: 3 },
  { id: 'gate', name: 'שער קבוע', text: 'בכל לוח השורה האמצעית מחוברת מקצה לקצה.', icon: 'gate', kind: 'board' },
  { id: 'small', name: 'מנוחה', text: 'כל לוח רביעי קצר במיוחד.', icon: 'cup', kind: 'board' },
  { id: 'magnet', name: 'מגנט', text: 'אריח שהבית הריק שלו צמוד אליו קופץ לשם לבד, פעם אחת לכל אריח.', icon: 'magnet', kind: 'board' },
  { id: 'finish', name: 'נחיתה רכה', text: 'כשנשארו 3 מהלכים לסיום הלוח מסיים את עצמו.', icon: 'check', kind: 'board' },
  // rules
  { id: 'skates', name: 'מחליקיים', text: 'החלקה על קרח עוצרת את השעון לשנייה וחצי, עד 6 פעמים בלוח. קרח מופיע יותר.', icon: 'skate', kind: 'time', minRound: 3 },
  { id: 'master', name: 'מפתח מאסטר', text: 'מנעול שנפתח במפתח נותן 4 שניות. מנעולים מופיעים יותר.', icon: 'key', kind: 'time', minRound: 3 },
  { id: 'fire', name: 'חסין אש', text: 'לפתילים יש 6 מהלכים נוספים, וכיבוי נותן 4 שניות.', icon: 'flame', kind: 'time', minRound: 3 },
  // senses
  { id: 'xray', name: 'עין טובה', text: 'אריח שכבר במקום מקבל מסגרת זהב.', icon: 'ring', kind: 'sense' },
  { id: 'first', name: 'דחיפה ראשונה', text: 'המהלך הראשון בכל לוח מסומן, ונותן שנייה אם הולכים איתו.', icon: 'arrow', kind: 'sense' },
  // score and risk
  { id: 'gamble', name: 'הימור', text: 'לוחות ארוכים ב-20 אחוז, ופי שניים ניקוד.', icon: 'dice', kind: 'score' },
  { id: 'overflow', name: 'גלישה', text: 'זמן מעבר לקיבולת הופך לניקוד: 25 לכל שנייה.', icon: 'cascade', kind: 'score' },
  { id: 'keeper', name: 'שומר הרצף', text: 'פתרון לא נקי מוריד את הרצף רק באחד, לא לאפס.', icon: 'shield', kind: 'score' },
  { id: 'chain', name: 'שרשרת', text: 'כל לוח נקי ברצף מוסיף גם שנייה, עד 6.', icon: 'chain', kind: 'time' },
  { id: 'pick4', name: 'מבחר', text: 'בוחרים מתוך 4 שדרוגים במקום 3.', icon: 'cards', kind: 'sense' },
  { id: 'double', name: 'שניים במחיר אחד', text: 'עכשיו בוחרים עוד שני שדרוגים.', icon: 'two', kind: 'sense' },
];
export const upgradeById = (id: string) => UPGRADES.find((u) => u.id === id)!;
/** Pairs that feed each other, checked against the rules in run.ts. Shown on the card when one half is already owned. */
const PAIRS: [string, string][] = [['recharge', 'swap'], ['recharge', 'lift'], ['recharge', 'freeze'], ['recharge', 'guide'], ['toolbell', 'swap'], ['toolbell', 'lift'], ['toolbell', 'freeze'], ['toolbell', 'guide'], ['toolbell', 'recharge'], ['magnet', 'homesec'], ['magnet', 'combo'], ['magnet', 'corner'], ['gap2', 'joker'], ['gap2', 'push'], ['homesec', 'corner'], ['rowsec', 'colsec'], ['clean', 'chain'], ['keeper', 'chain'], ['keeper', 'gamble'], ['sprint', 'head'], ['sprint', 'guide'], ['sprint', 'finish'], ['overflow', 'interest'], ['overflow', 'homesec'], ['tank', 'interest'], ['tempo', 'push'], ['last10', 'slow']];
export const partnerOf = (id: string, owned: string[]): Upgrade | null => { for (const [a, b] of PAIRS) { const o = a === id ? b : b === id ? a : ''; if (o && owned.includes(o)) return upgradeById(o); } return null; };
