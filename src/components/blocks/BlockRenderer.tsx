import './blocks.css';
import type { Block } from '../../content/types';
import { ExampleBlock } from './ExampleBlock';
import { PassageBlock } from './PassageBlock';
import { CardsBlock } from './CardsBlock';

interface BlockRendererProps {
  blocks: Block[];
}

export const BlockRenderer = ({ blocks }: BlockRendererProps) => {
  return (
    <div className="blocks">
      {blocks.map((block, index) => {
        switch (block.type) {
          case 'text':
            return (
              <p className="block-text" key={index}>
                {block.text}
              </p>
            );
          case 'heading': {
            const level = block.level ?? 2;
            const className = `block-heading block-heading--${level}`;
            return level === 3 ? (
              <h3 className={className} key={index}>
                {block.text}
              </h3>
            ) : (
              <h2 className={className} key={index}>
                {block.text}
              </h2>
            );
          }
          case 'list':
            return (
              <ul className="block-list" key={index}>
                {block.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            );
          case 'cards':
            return <CardsBlock cards={block.cards} key={index} />;
          case 'example':
            return (
              <ExampleBlock en={block.en} ja={block.ja} speakable={block.speakable} speaker={block.speaker} key={index} />
            );
          case 'table':
            return (
              <div className="block-table" key={index}>
                <table>
                  <thead>
                    <tr>
                      {block.headers.map((h, i) => (
                        <th key={i}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, r) => (
                      <tr key={r}>
                        {row.map((cell, c) => (
                          <td key={c}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case 'passage':
            return <PassageBlock lines={block.lines} key={index} />;
          case 'term':
            return (
              <dl className="block-term" key={index}>
                <dt className="block-term__head">
                  <span className="block-term__tag">用語</span>
                  <span className="block-term__word">{block.term}</span>
                  {block.reading && <span className="block-term__reading">{block.reading}</span>}
                </dt>
                <dd className="block-term__desc">{block.description}</dd>
              </dl>
            );
          case 'summary':
            return (
              <div className="block-summary" key={index}>
                <p className="block-summary__title">この記事のまとめ</p>
                <ul className="block-summary__list">
                  {block.items.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            );
          default:
            return null;
        }
      })}
    </div>
  );
};
