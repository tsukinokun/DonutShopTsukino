import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-part1-2',
  slug: 'part1-2',
  title: 'Part1〜2 のコツ',
  summary: '写真問題と応答問題。音が似ているワナと、最初の疑問詞を聞き逃さないコツ。',
  rewardId: 'reward-part1-2',
  sections: {
    intro: [
      {
        type: 'passage',
        lines: [
          { speakerId: 'student', text: 'Part 2 で、聞こえた単語が入っている答えを選んだら、間違いでした…。' },
          { speakerId: 'tsukino', text: 'それは典型的なワナです。質問と同じ単語や似た音の単語が入った選択肢は、不正解のことが多いんですよ。' },
          { speakerId: 'student', text: 'えっ、わざとなんですか？' },
          { speakerId: 'tsukino', text: 'はい。今日は Part 1 と Part 2 のワナと、その避け方を覚えましょう。' },
        ],
      },
    ],
    concept: [
      { type: 'heading', text: 'Part 1（写真描写）のコツ', level: 2 },
      {
        type: 'list',
        items: [
          '音声が流れる前に写真を見て、「人の動作」「物の状態」「場所」を確かめておく。',
          '写っていない物や、していない動作を言う選択肢を消していく。',
          '物の状態は受け身の完了形（have been + 過去分詞）や受け身（are + 過去分詞）で表すことが多い：The chairs have been stacked.（いすが積み重ねられている）。人が写っていない写真で is being + 過去分詞 はほぼ不正解。',
          '人が「〜しているところ」（is putting on）と「身につけている状態」（is wearing）の違いに注意。',
        ],
      },
      { type: 'heading', text: 'Part 2（応答問題）のコツ', level: 2 },
      {
        type: 'table',
        headers: ['質問の始まり', '答えのポイント'],
        rows: [
          ['When ...?', '時を答える（Next Monday. / At three.）'],
          ['Where ...?', '場所を答える（In the lobby. / On your desk.）'],
          ['Who ...?', '人・部署を答える（Ms. Kim did. / The sales team.）'],
          ['Why ...?', '理由を答える（Because ... / To ...）'],
          ['Yes/No 疑問文', 'Yes / No を言わずに答えることも多い'],
        ],
      },
      {
        type: 'term',
        term: '似た音のワナ',
        description: '質問の単語と同じ音・似た音（copy と coffee など）が入った選択肢は不正解のことが多い。意味がつながるかで選ぶ。',
      },
    ],
    examples: [
      { type: 'text', text: 'Part 1・Part 2 によく出る英文です。🔊 で聞きましょう。' },
      { type: 'example', en: 'Some boxes have been placed on the shelf.', ja: 'いくつかの箱が棚に置かれている。（Part 1）', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'A woman is putting on a jacket.', ja: '女性が上着を着ようとしている（袖を通している）ところだ。（Part 1）', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'When does the training session start? — Right after lunch.', ja: '研修はいつ始まりますか。— 昼食の直後です。（Part 2）', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Who is in charge of the event? — Ms. Lopez is.', ja: 'イベントの担当は誰ですか。— ロペスさんです。（Part 2）', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      { type: 'text', text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問以上正解で銅のドーナツがもらえます。' },
    ],
    summary: [
      {
        type: 'summary',
        items: [
          'Part 1 は音声の前に写真を観察し、写っていないものを消していく。',
          '物の状態は has been + 過去分詞 などの受け身で言うことが多い。',
          'Part 2 は最初の疑問詞（When / Where / Who / Why）を絶対に聞き逃さない。',
          '質問と同じ単語・似た音の選択肢はワナであることが多い。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: '「Where should I put these documents?」への応答として最も自然なのは？',
        choices: ['Yes, I put them.', 'On the table by the door.', 'Tomorrow morning.', 'The documents are long.'],
        answerIndex: 1,
        explanation: 'Where（どこに）には場所で答えます。On the table by the door. が正解です。',
      },
      {
        id: 'q2',
        prompt: '「Did you make copies of the report?」への、似た音を使ったワナの選択肢は？',
        choices: ['Yes, they are on your desk.', "I'll do it right now.", "I'd like some coffee.", 'Ten copies, as you asked.'],
        answerIndex: 2,
        explanation: 'copies と音が似た coffee を使ったワナです。意味がつながりません。',
      },
      {
        id: 'q3',
        prompt: '写真に「棚に並んだ本」だけが写っています。正しい説明は？',
        choices: [
          'A man is reading a book.',
          'Some books have been arranged on the shelves.',
          'A woman is putting books in a box.',
          'The shelves are being painted.',
        ],
        answerIndex: 1,
        explanation: '人は写っていないので、物の状態を受け身で言う have been arranged が正解です。',
      },
      {
        id: 'q4',
        prompt: '「Why was the meeting canceled?」への応答として最も自然なのは？',
        choices: ['At ten o\'clock.', 'Because the manager is sick.', 'In room B.', 'Yes, it was.'],
        answerIndex: 1,
        explanation: 'Why（なぜ）には理由で答えます。',
      },
    ],
  },
};
