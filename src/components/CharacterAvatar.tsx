import type { Character } from '../content/types';

interface CharacterAvatarProps {
  character: Character;
  className: string;
}

// 画像があれば画像、なければ絵文字の丸アイコンを出す。
export const CharacterAvatar = ({ character, className }: CharacterAvatarProps) => {
  if (character.avatar) {
    return <img className={className} src={character.avatar} alt={character.name} />;
  }
  return (
    <span className={`${className} character-avatar--emoji`} role="img" aria-label={character.name}>
      {character.emoji ?? '🙂'}
    </span>
  );
};
