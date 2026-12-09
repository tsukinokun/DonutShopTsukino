import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-business-travel',
  slug: 'business-travel',
  title: '出張・旅行',
  summary: 'itinerary, reservation, delay…。空港・ホテル・出張のことば。',
  rewardId: 'reward-business-travel',
  sections: {
    intro: [
      {
        type: 'passage',
        lines: [
          { speakerId: 'student', text: 'Part 4 で、空港のアナウンスが聞き取れませんでした。' },
          { speakerId: 'tsukino', text: '「便が遅れる」「搭乗口が変わる」は TOEIC の定番ストーリーです。言葉を知っていれば、展開が予想できますよ。' },
          { speakerId: 'student', text: 'ストーリーが決まっているんですね！' },
          { speakerId: 'tsukino', text: 'そうなんです。出張・旅行の場面をまとめて覚えましょう。' },
        ],
      },
    ],
    concept: [
      { type: 'heading', text: '移動・空港', level: 2 },
      {
        type: 'table',
        headers: ['英語', '意味'],
        rows: [
          ['itinerary', '旅程表'],
          ['boarding pass', '搭乗券'],
          ['gate', '搭乗口'],
          ['delay / delayed', '遅れ / 遅れている'],
          ['depart / departure', '出発する / 出発'],
          ['baggage claim', '手荷物受取所'],
          ['fare', '運賃'],
        ],
      },
      { type: 'heading', text: 'ホテル・出張', level: 2 },
      {
        type: 'table',
        headers: ['英語', '意味'],
        rows: [
          ['make a reservation / book', '予約する'],
          ['accommodations', '宿泊施設'],
          ['check in / check out', 'チェックイン / チェックアウト'],
          ['business trip', '出張'],
          ['reimburse', '（経費を）払い戻す'],
          ['receipt', '領収書'],
        ],
      },
      {
        type: 'term',
        term: 'reimburse',
        reading: 'リーインバース',
        description: '立て替えた経費を会社が払い戻すこと。Travel expenses will be reimbursed.（出張費は精算されます）。出張の文書でよく出る。',
      },
    ],
    examples: [
      { type: 'text', text: '出張・旅行の英文です。🔊 で発音が聞けます。' },
      { type: 'example', en: 'Flight 205 to Seoul has been delayed due to bad weather.', ja: 'ソウル行き205便は悪天候のため遅れています。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Passengers should proceed to Gate 12.', ja: '乗客の皆様は12番搭乗口へお進みください。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'I attached my itinerary for the business trip.', ja: '出張の旅程表を添付しました。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Please keep your receipts so that we can reimburse you.', ja: '払い戻しのため、領収書を保管してください。', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      { type: 'text', text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問以上正解で銅のドーナツがもらえます。' },
    ],
    summary: [
      {
        type: 'summary',
        items: [
          '空港：itinerary（旅程表）, boarding pass（搭乗券）, delayed（遅れている）, gate（搭乗口）。',
          'ホテル：reservation（予約）, accommodations（宿泊施設）。',
          '出張の経費：receipt（領収書）, reimburse（払い戻す）。',
          '「遅れ → 搭乗口変更 → おわび」は Part 4 の定番の流れ。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: '「旅程表」は英語で？',
        choices: ['receipt', 'itinerary', 'fare', 'gate'],
        answerIndex: 1,
        explanation: 'itinerary は旅程表です。',
      },
      {
        id: 'q2',
        prompt: 'Employees will be ___ for travel expenses after they submit their receipts.',
        choices: ['reimbursed', 'reserved', 'delayed', 'departed'],
        answerIndex: 0,
        explanation: '領収書を出したあと経費を「払い戻される」。reimbursed です。',
      },
      {
        id: 'q3',
        prompt: 'The flight was ___ because of heavy snow.',
        choices: ['boarded', 'delayed', 'booked', 'claimed'],
        answerIndex: 1,
        explanation: '大雪のため「遅れた」。delayed です。',
      },
      {
        id: 'q4',
        prompt: 'Where can passengers pick up their suitcases after landing?',
        choices: ['At the gate', 'At the baggage claim', 'At the check-in counter', 'At the ticket office'],
        answerIndex: 1,
        explanation: '着陸後に荷物を受け取るのは baggage claim（手荷物受取所）です。',
      },
    ],
  },
};
