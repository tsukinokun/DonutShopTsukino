import { RANK_LABEL } from '../content/rewards';
import type { RewardRank } from '../content/types';
import { useProgress } from '../lib/progress';
import './ProgressBoard.css';

const RANKS: RewardRank[] = ['gold', 'silver', 'bronze'];

// トップに出す、学習の進み具合の表示。
export const ProgressBoard = () => {
  const { total, done, percent, byRank } = useProgress();

  return (
    <section className="progress-board" aria-label="学習の進み具合">
      <div className="progress-board__stats">
        <div className="progress-board__stat">
          <p className="progress-board__label">受講した記事</p>
          <p className="progress-board__value">
            {done}
            <span className="progress-board__unit">/{total}</span>
          </p>
        </div>
        <div className="progress-board__stat">
          <p className="progress-board__label">集めたドーナツ</p>
          <p className="progress-board__value progress-board__value--ranks">
            {RANKS.map((rank) => (
              <span className={`progress-board__rank progress-board__rank--${rank}`} key={rank}>
                {RANK_LABEL[rank]} {byRank[rank]}
              </span>
            ))}
          </p>
        </div>
        <div className="progress-board__stat">
          <p className="progress-board__label">進捗</p>
          <p className="progress-board__value">
            {percent}
            <span className="progress-board__unit">%</span>
          </p>
        </div>
      </div>
      <div
        className="progress-board__bar"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        aria-label="進捗"
      >
        <span className="progress-board__bar-fill" style={{ width: `${percent}%` }} />
      </div>
    </section>
  );
};
