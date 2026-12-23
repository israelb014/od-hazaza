import type { Surf } from '../view/bake';
export interface Theme {
  id: string; name: string;
  tile: Surf; tileTint?: number; tileRough?: number; coat?: number; bump?: number; metal?: number;
  inlay: number; inlayRough: number; inlayMetal: number;
  frame: Surf; frameTint?: number; frameMetal?: number; frameCoat?: number;
  trim: number;                    // metal line set into the frame
  floor: Surf; floorTint?: number;
  table: Surf; tableTint?: number;
  key: number; keyPow: number;     // main light
  sky: number; warm: number; envPow: number; // reflections: cool side, warm side
  accent: string;                  // interface accent
  bg: string;
  sound: 'wood' | 'ceramic' | 'ice' | 'metal' | 'bronze' | 'stone' | 'ember' | 'glass';
  music: number;
}
export const THEMES: Theme[] = [
  { id: 'walnut', name: 'אגוז ופליז', tile: 'walnut', coat: 0.55, bump: 1, inlay: 0xf0bd68, inlayRough: 0.24, inlayMetal: 1, frame: 'ebony', frameCoat: 0.5, trim: 0xe0a850, floor: 'felt', table: 'leather', key: 0xffe2bd, keyPow: 3.4, sky: 0x9fb4cf, warm: 0xffb46a, envPow: 1.0, accent: '#e9b765', bg: '#140d09', sound: 'wood', music: 0 },
  { id: 'ceramic', name: 'קרמיקה', tile: 'ceramic', coat: 1, bump: 0.8, inlay: 0x173a63, inlayRough: 0.16, inlayMetal: 0, frame: 'oak', frameCoat: 0.25, trim: 0xb98b4a, floor: 'linen', table: 'linen', tableTint: 0xb9c6d2, key: 0xfff0da, keyPow: 3.2, sky: 0xbfd6ea, warm: 0xffe0b0, envPow: 1.05, accent: '#8fc0e6', bg: '#101821', sound: 'ceramic', music: 1 },
  { id: 'ice', name: 'פלדה קפואה', tile: 'steel', tileTint: 0x77828c, metal: 1, bump: 0.5, inlay: 0xe9f4fb, inlayRough: 0.3, inlayMetal: 1, frame: 'slate', trim: 0xa8c4d6, floor: 'slate', floorTint: 0x7f98a8, table: 'slate', tableTint: 0x8fb0c8, key: 0xdcefff, keyPow: 3.3, sky: 0x86c5f0, warm: 0xc9d6ff, envPow: 1.1, accent: '#9ad8f5', bg: '#0a1219', sound: 'ice', music: 2 },
  { id: 'rails', name: 'נחושת ופלדה', tile: 'basalt', tileTint: 0xc9d0d6, tileRough: 0.7, coat: 0.35, inlay: 0xf09a62, inlayRough: 0.24, inlayMetal: 1, frame: 'steel', frameTint: 0x5b5f66, frameMetal: 1, trim: 0xe08a55, floor: 'leather', floorTint: 0x8a8f96, table: 'basalt', key: 0xffe6cc, keyPow: 3.6, sky: 0x8aa0b8, warm: 0xff9a5c, envPow: 1.1, accent: '#f2a06b', bg: '#0f0d0d', sound: 'metal', music: 3 },
  { id: 'locks', name: 'ברונזה עתיקה', tile: 'bronze', metal: 0.7, bump: 0.9, inlay: 0xffe2a4, inlayRough: 0.28, inlayMetal: 1, frame: 'ebony', frameTint: 0xb8d0c4, frameCoat: 0.4, trim: 0x7fae98, floor: 'velvet', table: 'leather', tableTint: 0x7fae9a, key: 0xffe9c4, keyPow: 3.6, sky: 0x7fb8a4, warm: 0xffc27a, envPow: 1.15, accent: '#8fd0b4', bg: '#0a1210', sound: 'bronze', music: 4 },
  { id: 'marble', name: 'שיש ואוניקס', tile: 'marble', coat: 0.8, bump: 0.4, inlay: 0x96631f, inlayRough: 0.24, inlayMetal: 1, frame: 'walnut', frameTint: 0xa07a66, frameCoat: 0.6, trim: 0xe3b66c, floor: 'velvet', floorTint: 0x9a8080, table: 'velvet', tableTint: 0x9a6a70, key: 0xfff2e0, keyPow: 2.9, sky: 0xd8d0e8, warm: 0xffd6a0, envPow: 0.95, accent: '#efc98a', bg: '#150a0c', sound: 'stone', music: 5 },
  { id: 'fuse', name: 'בזלת וגחלים', tile: 'basalt', tileTint: 0xe8d6cc, bump: 1.3, inlay: 0xd9b89a, inlayRough: 0.34, inlayMetal: 1, frame: 'bronze', frameTint: 0x8a6a58, frameMetal: 0.9, trim: 0xff8a3c, floor: 'slate', floorTint: 0x8f7a70, table: 'basalt', tableTint: 0xb89a8c, key: 0xffcfa0, keyPow: 3.4, sky: 0x6a6f8a, warm: 0xff7a35, envPow: 1.1, accent: '#ff9a57', bg: '#110a08', sound: 'ember', music: 6 },
  { id: 'gates', name: 'לאפיס וזהב', tile: 'lapis', coat: 1, bump: 0.4, inlay: 0xffd27a, inlayRough: 0.2, inlayMetal: 1, frame: 'brass', frameTint: 0xb08a5a, frameMetal: 1, trim: 0x3d6fe0, floor: 'velvet', floorTint: 0x3a4a90, table: 'velvet', tableTint: 0x30386a, key: 0xfff0d8, keyPow: 3.5, sky: 0x7a90ff, warm: 0xffd08a, envPow: 1.15, accent: '#8fa8ff', bg: '#080a18', sound: 'glass', music: 7 },
];
export const themeById = (id: string) => THEMES.find((t) => t.id === id) || THEMES[0];
