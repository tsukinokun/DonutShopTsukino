import type { CSSProperties } from 'react';
import type { RewardRank } from '../content/types';
import { frostingColor } from '../lib/donut';
import './Donut.css';

interface DonutProps {
  /** 色の種（学習順の通し番号） */
  seed: number;
  size?: number;
  /** まだ獲得していないときはシルエット */
  locked?: boolean;
  rank?: RewardRank | null;
  label?: string;
}

// 画像を使わず CSS だけで描くドーナツ。記事ごとにアイシングの色が変わる。
export const Donut = ({ seed, size = 56, locked = false, rank = null, label }: DonutProps) => {
  const style = {
    '--donut-size': `${size}px`,
    '--donut-frosting': frostingColor(seed),
  } as CSSProperties;

  return (
    <span
      className={`donut${locked ? ' donut--locked' : ''}${rank ? ` donut--${rank}` : ''}`}
      style={style}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <span className="donut__body">
        <span className="donut__frosting" />
      </span>
    </span>
  );
};
