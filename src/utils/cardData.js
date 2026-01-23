// 2025년 기준 교통카드 데이터

// K-패스 / 모두의 카드 정보
export const kpassData = {
  name: 'K-패스 (모두의 카드로 전환 예정)',
  type: 'public',
  description: '대중교통 이용 시 최대 53% 환급',
  benefits: {
    seoul: '월 15회 이상 이용 시 20% 환급',
    metro: '월 15회 이상 이용 시 20% 환급',
    nationwide: '월 21회 이상 이용 시 30% 환급 (일반), 53% (청년)'
  },
  maxRefund: {
    general: 44000,
    youth: 53000,
    lowIncome: 60000
  },
  eligibility: '만 19~39세 청년 (대학생 포함)',
  applicationMethod: '각 카드사 앱 또는 홈페이지에서 신청',
  note: '2025년 2월부터 "모두의 카드"로 전환. 기존 K-패스 사용자 자동 전환',
  url: 'https://www.kpass.go.kr'
};

// 기후동행카드
export const climateCard = {
  name: '기후동행카드',
  type: 'public',
  description: '서울 시내 대중교통 무제한 이용',
  pricing: {
    monthly: 62000,
    student: true // 대학생도 이용 가능
  },
  coverage: '서울 지하철, 버스, 따릉이 무제한',
  eligibility: '누구나 (서울 주요 활동자)',
  applicationMethod: '티머니GO 앱 또는 편의점',
  note: '서울 내에서만 활동하는 대학생에게 최적',
  url: 'https://www.seoul.go.kr/climatecard'
};

// 주요 카드사 교통 특화 카드
export const transportCards = [
  {
    id: 'sinhan_deep_dream',
    bank: '신한카드',
    name: '신한카드 Deep Dream',
    type: '체크카드',
    studentFriendly: true,
    transportBenefit: {
      type: '할인',
      rate: 10,
      description: '대중교통 10% 할인',
      monthlyLimit: 5000,
      minSpend: 300000
    },
    additionalBenefits: [
      '편의점 5% 할인',
      '배달앱 10% 할인'
    ],
    annualFee: 0,
    rating: 4.5,
    url: 'https://www.shinhancard.com'
  },
  {
    id: 'kb_youth',
    bank: 'KB국민카드',
    name: 'KB국민 청년희망카드',
    type: '체크카드',
    studentFriendly: true,
    transportBenefit: {
      type: '할인',
      rate: 10,
      description: '대중교통 10% 즉시 할인',
      monthlyLimit: 5000,
      minSpend: 0
    },
    additionalBenefits: [
      '영화 3,000원 할인',
      '커피 1,500원 할인'
    ],
    annualFee: 0,
    rating: 4.7,
    url: 'https://card.kbcard.com'
  },
  {
    id: 'hyundai_zero',
    bank: '현대카드',
    name: '현대카드 Z zero',
    type: '체크카드',
    studentFriendly: true,
    transportBenefit: {
      type: '캐시백',
      rate: 2,
      description: '모든 가맹점 2% 캐시백 (교통 포함)',
      monthlyLimit: 10000,
      minSpend: 0
    },
    additionalBenefits: [
      '모든 가맹점 2% 캐시백',
      '해외 결제 수수료 면제'
    ],
    annualFee: 0,
    rating: 4.6,
    url: 'https://www.hyundaicard.com'
  },
  {
    id: 'samsung_iD',
    bank: '삼성카드',
    name: '삼성 iD YOUNG',
    type: '신용카드',
    studentFriendly: true,
    transportBenefit: {
      type: '할인',
      rate: 10,
      description: '대중교통 10% 할인',
      monthlyLimit: 7000,
      minSpend: 300000
    },
    additionalBenefits: [
      'CGV/롯데시네마 영화 6,000원',
      '스타벅스 30% 할인'
    ],
    annualFee: 0, // 전년도 실적 충족 시
    rating: 4.4,
    url: 'https://www.samsungcard.com'
  },
  {
    id: 'woori_youth',
    bank: '우리카드',
    name: '우리카드 청년플러스',
    type: '체크카드',
    studentFriendly: true,
    transportBenefit: {
      type: '할인',
      rate: 15,
      description: '대중교통 15% 할인',
      monthlyLimit: 5000,
      minSpend: 0
    },
    additionalBenefits: [
      '카페 20% 할인',
      '편의점 10% 할인'
    ],
    annualFee: 0,
    rating: 4.3,
    url: 'https://card.wooricard.com'
  },
  {
    id: 'hana_1Q',
    bank: '하나카드',
    name: '하나카드 1Q Youth',
    type: '체크카드',
    studentFriendly: true,
    transportBenefit: {
      type: '포인트',
      rate: 0.3,
      description: '대중교통 0.3% 포인트 적립',
      monthlyLimit: 5000,
      minSpend: 0
    },
    additionalBenefits: [
      '골라담는 혜택 (선택 가능)',
      '해외 ATM 수수료 면제'
    ],
    annualFee: 0,
    rating: 4.2,
    url: 'https://www.hanacard.co.kr'
  }
];

// 사용자 프로필별 추천 가중치
export const recommendationWeights = {
  busOnly: {
    kpass: 1.0,
    climate: 0.8,
    privateCard: 0.6
  },
  subwayOnly: {
    kpass: 1.0,
    climate: 0.9,
    privateCard: 0.6
  },
  mixed: {
    kpass: 1.0,
    climate: 0.85,
    privateCard: 0.7
  },
  seoulOnly: {
    climate: 1.2,
    kpass: 0.9,
    privateCard: 0.7
  },
  nationwide: {
    kpass: 1.1,
    climate: 0.3,
    privateCard: 0.8
  }
};

// 월 교통비 범위별 추천
export const transportCostRanges = {
  low: { max: 50000, bestOption: 'privateCard' },
  medium: { min: 50000, max: 100000, bestOption: 'kpass' },
  high: { min: 100000, bestOption: 'climate' }
};
