import { kpassData, climateCard, transportCards, recommendationWeights, transportCostRanges } from './cardData';

// 월 예상 절감 금액 계산
export function calculateSavings(userProfile, card) {
  const monthlyTransport = userProfile.monthlyTransportCost;
  const usageCount = userProfile.monthlyUsageCount;

  if (card.type === 'public') {
    // K-패스 계산
    if (card.name.includes('K-패스')) {
      if (usageCount >= 21) {
        // 청년 53% 환급
        const refund = Math.min(monthlyTransport * 0.53, 53000);
        return Math.round(refund);
      } else if (usageCount >= 15) {
        // 20% 환급
        const refund = Math.min(monthlyTransport * 0.20, 44000);
        return Math.round(refund);
      }
      return 0;
    }
    
    // 기후동행카드 계산
    if (card.name.includes('기후동행카드')) {
      const cardCost = 62000;
      if (monthlyTransport > cardCost) {
        return monthlyTransport - cardCost;
      }
      return 0;
    }
  }

  // 일반 카드사 카드 계산
  if (card.transportBenefit) {
    const benefit = card.transportBenefit;
    if (benefit.type === '할인') {
      const savings = Math.min(
        (monthlyTransport * benefit.rate) / 100,
        benefit.monthlyLimit
      );
      return Math.round(savings);
    } else if (benefit.type === '캐시백') {
      const savings = Math.min(
        (monthlyTransport * benefit.rate) / 100,
        benefit.monthlyLimit
      );
      return Math.round(savings);
    }
  }

  return 0;
}

// 카드 점수 계산
export function calculateCardScore(userProfile, card) {
  let score = 0;
  const savings = calculateSavings(userProfile, card);

  // 절감 금액 점수 (최대 50점)
  score += Math.min((savings / 1000) * 2, 50);

  // 사용 지역 적합도 (최대 30점)
  if (userProfile.primaryRegion === 'seoul' && card.name.includes('기후동행카드')) {
    score += 30;
  } else if (userProfile.primaryRegion === 'nationwide' && card.name.includes('K-패스')) {
    score += 25;
  } else if (card.type !== 'public') {
    score += 20;
  }

  // 대학생 적합도 (최대 20점)
  if (card.studentFriendly || card.type === 'public') {
    score += 20;
  }

  // 연회비 (가산점)
  if (card.annualFee === 0) {
    score += 10;
  }

  // 할인 체감도 반영
  if (userProfile.discountFeeling === 'none' && savings > 5000) {
    score += 15; // 혜택을 못 느끼는 사용자에게 큰 혜택 카드 추천
  }

  return Math.round(score);
}

// TOP 3 카드 추천
export function getTop3Recommendations(userProfile) {
  const allCards = [
    { ...kpassData, type: 'public' },
    ...transportCards
  ];

  // 서울 전용 활동자에게는 기후동행카드 추가
  if (userProfile.primaryRegion === 'seoul' && userProfile.monthlyTransportCost >= 60000) {
    allCards.push({ ...climateCard, type: 'public' });
  }

  // 각 카드 점수 계산
  const scoredCards = allCards.map(card => ({
    ...card,
    score: calculateCardScore(userProfile, card),
    savings: calculateSavings(userProfile, card)
  }));

  // 점수순으로 정렬
  scoredCards.sort((a, b) => b.score - a.score);

  return scoredCards.slice(0, 3);
}

// K-패스 vs 기후동행카드 비교
export function compareKPassAndClimate(userProfile) {
  if (userProfile.primaryRegion !== 'seoul') {
    return {
      applicable: false,
      message: '서울 주요 활동자가 아니므로 기후동행카드는 적합하지 않습니다.'
    };
  }

  const kpassSavings = calculateSavings(userProfile, kpassData);
  const climateSavings = calculateSavings(userProfile, climateCard);

  return {
    applicable: true,
    kpass: {
      name: 'K-패스',
      savings: kpassSavings,
      pros: [
        '전국 어디서나 사용 가능',
        '월 21회 이상 시 53% 환급',
        '다양한 카드사 선택 가능'
      ],
      cons: [
        '최소 이용 횟수 필요 (15회 이상)',
        '환급은 다음 달에 지급'
      ]
    },
    climate: {
      name: '기후동행카드',
      savings: climateSavings,
      pros: [
        '무제한 이용 (횟수 제한 없음)',
        '즉시 혜택 (선불제)',
        '따릉이 포함'
      ],
      cons: [
        '서울 지역만 사용 가능',
        '월 62,000원 고정 비용'
      ]
    },
    recommendation: climateSavings > kpassSavings ? 'climate' : 'kpass'
  };
}

// 최종 추천 카드 선정
export function getFinalRecommendation(userProfile) {
  const top3 = getTop3Recommendations(userProfile);
  const final = top3[0];

  return {
    card: final,
    reason: generateRecommendationReason(userProfile, final),
    expectedMonthlySavings: final.savings,
    expectedYearlySavings: final.savings * 12
  };
}

// 추천 이유 생성
function generateRecommendationReason(userProfile, card) {
  const reasons = [];

  if (card.savings > 10000) {
    reasons.push(`월 ${card.savings.toLocaleString()}원을 절감할 수 있어 가장 경제적입니다.`);
  }

  if (userProfile.primaryRegion === 'seoul' && card.name.includes('기후동행카드')) {
    reasons.push('서울 내에서만 활동하시므로 무제한 이용이 가능한 기후동행카드가 최적입니다.');
  }

  if (card.name.includes('K-패스')) {
    reasons.push('전국 어디서나 사용 가능하며, 청년 혜택(53%)을 받을 수 있습니다.');
  }

  if (card.studentFriendly) {
    reasons.push('대학생 전용 혜택이 포함되어 있어 추가 할인을 받을 수 있습니다.');
  }

  if (card.annualFee === 0) {
    reasons.push('연회비가 없어 부담 없이 사용할 수 있습니다.');
  }

  return reasons.join(' ');
}

// 카드 신청 절차 안내
export function getApplicationGuide(card) {
  if (card.type === 'public') {
    if (card.name.includes('K-패스')) {
      return {
        steps: [
          {
            step: 1,
            title: '카드사 선택',
            description: '신한, 국민, 우리, 하나 등 원하는 카드사 선택'
          },
          {
            step: 2,
            title: '카드 신청',
            description: '각 카드사 홈페이지 또는 앱에서 "K-패스 카드" 신청'
          },
          {
            step: 3,
            title: 'K-패스 등록',
            description: 'K-패스 홈페이지(kpass.go.kr)에서 카드 등록'
          },
          {
            step: 4,
            title: '신분 인증',
            description: '청년 인증 (만 19~39세 확인)'
          },
          {
            step: 5,
            title: '카드 수령',
            description: '신청 후 5~7일 내 카드 수령 (택배/방문)'
          },
          {
            step: 6,
            title: '사용 시작',
            description: '월 15회 이상 이용 시 다음 달 20% 환급'
          }
        ],
        expectedDays: '5~7일',
        note: '2025년 2월부터 "모두의 카드"로 자동 전환됩니다.',
        url: card.url
      };
    }

    if (card.name.includes('기후동행카드')) {
      return {
        steps: [
          {
            step: 1,
            title: '티머니GO 앱 다운로드',
            description: '플레이스토어/앱스토어에서 "티머니GO" 검색'
          },
          {
            step: 2,
            title: '회원가입',
            description: '본인인증 후 회원가입'
          },
          {
            step: 3,
            title: '기후동행카드 구매',
            description: '앱 내에서 월 62,000원 결제'
          },
          {
            step: 4,
            title: '모바일 카드 발급',
            description: '즉시 모바일 카드 발급 (실물카드 선택 가능)'
          },
          {
            step: 5,
            title: '사용 시작',
            description: '서울 지하철, 버스, 따릉이 무제한 이용'
          }
        ],
        expectedDays: '즉시 (모바일), 3~5일 (실물카드)',
        note: '서울 지역에서만 사용 가능하며, 매월 자동 갱신됩니다.',
        url: card.url
      };
    }
  }

  // 일반 카드사 카드
  return {
    steps: [
      {
        step: 1,
        title: '카드사 홈페이지/앱 접속',
        description: `${card.bank || '해당 카드사'} 홈페이지 또는 모바일 앱 실행`
      },
      {
        step: 2,
        title: '카드 신청',
        description: `"${card.name || '원하시는 카드'}" 검색 후 신청하기 클릭`
      },
      {
        step: 3,
        title: '본인인증',
        description: '휴대폰 또는 공인인증서 인증'
      },
      {
        step: 4,
        title: '필수 정보 입력',
        description: '신분증, 학생증(대학생 확인용) 준비'
      },
      {
        step: 5,
        title: '카드 발급 심사',
        description: '신용/체크카드 발급 심사 (1~2일 소요)'
      },
      {
        step: 6,
        title: '카드 수령',
        description: '택배 수령 또는 모바일 카드 발급'
      }
    ],
    expectedDays: '3~7일 (실물카드), 즉시 (모바일카드)',
    note: card.type === '신용카드' 
      ? '신용카드는 신용점수에 따라 발급이 거부될 수 있습니다.' 
      : '체크카드는 계좌만 있으면 누구나 발급 가능합니다.',
    url: card.url
  };
}
