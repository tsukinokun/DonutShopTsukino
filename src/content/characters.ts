import type { Character } from './types';
import tsukinoIcon from '../assets/images/chataIcons/TsukinoIcon.webp';

// 会話（passage ブロック）と例文に登場するキャラクター。
// 画像がないキャラクターは emoji を丸アイコンとして表示する。
export const characters: Record<string, Character> = {
  tsukino: {
    id: 'tsukino',
    name: 'つきの。',
    avatar: tsukinoIcon,
    side: 'left',
  },
  student: {
    id: 'student',
    name: 'せいと',
    emoji: '🧑‍🎓',
    side: 'right',
  },
  guest: {
    id: 'guest',
    name: 'おきゃくさん',
    emoji: '🙋',
    side: 'right',
  },
};

export function getCharacter(id: string): Character | undefined {
  return characters[id];
}
