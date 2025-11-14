import type { Question } from '../types/mbti';

export const questions: Question[] = [
  // E vs I (외향 vs 내향)
  {
    id: 1,
    text: '주말에 에너지를 충전하는 방법은?',
    dimension: 'EI',
    options: [
      { text: '친구들과 만나서 활동적으로 보낸다', score: -2 },
      { text: '집에서 혼자만의 시간을 가진다', score: 2 },
    ],
  },
  {
    id: 2,
    text: '새로운 사람들과의 모임에서 나는?',
    dimension: 'EI',
    options: [
      { text: '먼저 다가가서 대화를 시작한다', score: -2 },
      { text: '누가 먼저 말을 걸어주길 기다린다', score: 2 },
    ],
  },
  {
    id: 3,
    text: '생각을 정리할 때',
    dimension: 'EI',
    options: [
      { text: '다른 사람과 대화하며 정리한다', score: -2 },
      { text: '혼자 조용히 생각하며 정리한다', score: 2 },
    ],
  },

  // S vs N (감각 vs 직관)
  {
    id: 4,
    text: '새로운 프로젝트를 시작할 때',
    dimension: 'SN',
    options: [
      { text: '구체적인 계획과 현실적인 방법을 먼저 생각한다', score: -2 },
      { text: '전체적인 비전과 가능성을 먼저 생각한다', score: 2 },
    ],
  },
  {
    id: 5,
    text: '대화할 때 나는',
    dimension: 'SN',
    options: [
      { text: '구체적이고 사실적인 내용을 선호한다', score: -2 },
      { text: '추상적이고 개념적인 내용을 선호한다', score: 2 },
    ],
  },
  {
    id: 6,
    text: '과거의 경험을 떠올릴 때',
    dimension: 'SN',
    options: [
      { text: '세부적인 사실들을 잘 기억한다', score: -2 },
      { text: '전체적인 느낌과 의미를 기억한다', score: 2 },
    ],
  },

  // T vs F (사고 vs 감정)
  {
    id: 7,
    text: '친구가 고민을 털어놓을 때',
    dimension: 'TF',
    options: [
      { text: '논리적인 해결책을 제시한다', score: -2 },
      { text: '공감하고 위로해준다', score: 2 },
    ],
  },
  {
    id: 8,
    text: '결정을 내릴 때 더 중요하게 생각하는 것은?',
    dimension: 'TF',
    options: [
      { text: '객관적 사실과 논리', score: -2 },
      { text: '사람들의 감정과 관계', score: 2 },
    ],
  },
  {
    id: 9,
    text: '비판을 받았을 때',
    dimension: 'TF',
    options: [
      { text: '비판의 내용이 논리적인지 분석한다', score: -2 },
      { text: '비판한 사람의 의도와 감정을 먼저 생각한다', score: 2 },
    ],
  },

  // J vs P (판단 vs 인식)
  {
    id: 10,
    text: '여행을 갈 때 나는',
    dimension: 'JP',
    options: [
      { text: '미리 계획을 세우고 일정표를 만든다', score: -2 },
      { text: '그때그때 상황에 맞춰 유연하게 움직인다', score: 2 },
    ],
  },
  {
    id: 11,
    text: '업무를 처리할 때',
    dimension: 'JP',
    options: [
      { text: '미리미리 계획적으로 처리한다', score: -2 },
      { text: '마감 직전에 몰아서 처리한다', score: 2 },
    ],
  },
  {
    id: 12,
    text: '변경이 생겼을 때',
    dimension: 'JP',
    options: [
      { text: '기존 계획이 틀어져서 불편하다', score: -2 },
      { text: '새로운 가능성이 생겨서 흥미롭다', score: 2 },
    ],
  },
];
