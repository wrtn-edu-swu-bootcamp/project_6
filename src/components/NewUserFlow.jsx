import React, { useState } from 'react';

function NewUserFlow({ onReset }) {
  const [step, setStep] = useState('input'); // 'input', 'analyzing', 'result'
  const [cardInfo, setCardInfo] = useState({
    bank: '',
    cardNumber: ''
  });
  const [analysisResult, setAnalysisResult] = useState(null);

  const banks = [
    '신한카드', 'KB국민카드', '현대카드', '삼성카드', 
    '우리카드', '하나카드', '롯데카드', 'NH농협카드',
    '씨티카드', 'IBK기업은행', '기타'
  ];

  const handleAnalyze = () => {
    if (!cardInfo.bank) {
      alert('카드사를 선택해주세요.');
      return;
    }
    if (!cardInfo.cardNumber || cardInfo.cardNumber.length < 14) {
      alert('카드 번호를 정확히 입력해주세요.');
      return;
    }

    // 분석 시작
    setStep('analyzing');

    // 5초 후 결과 표시
    setTimeout(() => {
      const result = analyzeCardUsage(cardInfo);
      setAnalysisResult(result);
      setStep('result');
    }, 5000);
  };

  const handleCardNumberChange = (value) => {
    // 숫자만 추출
    const numbers = value.replace(/[^0-9]/g, '');
    // 최대 16자리
    const limited = numbers.slice(0, 16);
    // 4자리씩 하이픈 추가
    const formatted = limited.replace(/(\d{4})(?=\d)/g, '$1-');
    setCardInfo(prev => ({ ...prev, cardNumber: formatted }));
  };

  return (
    <div>
      {/* 뒤로가기 버튼 */}
      <button
        onClick={onReset}
        style={{
          padding: '10px 20px',
          background: 'white',
          color: '#f5576c',
          border: '2px solid #f5576c',
          borderRadius: '8px',
          cursor: 'pointer',
          marginBottom: '20px',
          fontWeight: '600'
        }}
      >
        ← 처음으로
      </button>

      {/* 입력 단계 */}
      {step === 'input' && (
        <div className="form-section">
          <h2 style={{ 
            fontSize: '28px', 
            color: '#333', 
            marginBottom: '15px',
            textAlign: 'center'
          }}>
            🔍 카드번호로 손쉽게 알아보는<br/>최적의 교통카드 안내받기
          </h2>
          <p style={{ 
            textAlign: 'center', 
            color: '#666', 
            marginBottom: '35px',
            fontSize: '15px'
          }}>
            현재 사용 중인 카드 정보를 입력하시면<br/>
            교통 이용 패턴을 분석하여 최적의 카드를 추천해드립니다
          </p>

          <div className="form-group">
            <label>카드사 선택</label>
            <select
              value={cardInfo.bank}
              onChange={(e) => setCardInfo(prev => ({ ...prev, bank: e.target.value }))}
              style={{ fontSize: '16px' }}
            >
              <option value="">카드사를 선택하세요</option>
              {banks.map(bank => (
                <option key={bank} value={bank}>{bank}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>카드 번호 (앞 14~16자리)</label>
            <input
              type="text"
              value={cardInfo.cardNumber}
              onChange={(e) => handleCardNumberChange(e.target.value)}
              placeholder="1234-5678-9012-3456"
              maxLength="19"
              style={{ 
                fontSize: '18px',
                letterSpacing: '2px',
                textAlign: 'center'
              }}
            />
            <p style={{ 
              fontSize: '13px', 
              color: '#999', 
              marginTop: '8px',
              textAlign: 'center'
            }}>
              🔒 카드 번호는 분석 후 즉시 삭제되며 저장되지 않습니다
            </p>
          </div>

          <button 
            onClick={handleAnalyze} 
            className="button-primary"
            style={{
              background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
              marginTop: '20px'
            }}
          >
            🔍 교통 패턴 분석하기
          </button>
        </div>
      )}

      {/* 분석 중 단계 */}
      {step === 'analyzing' && (
        <div style={{
          textAlign: 'center',
          padding: '80px 40px',
          background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
          borderRadius: '20px',
          color: 'white'
        }}>
          <div style={{
            width: '80px',
            height: '80px',
            border: '8px solid rgba(255,255,255,0.3)',
            borderTop: '8px solid white',
            borderRadius: '50%',
            margin: '0 auto 30px',
            animation: 'spin 1s linear infinite'
          }} />
          <style>{`
            @keyframes spin {
              0% { transform: rotate(0deg); }
              100% { transform: rotate(360deg); }
            }
          `}</style>
          <h2 style={{ fontSize: '32px', marginBottom: '15px' }}>
            분석 중...
          </h2>
          <p style={{ fontSize: '18px', opacity: 0.95, lineHeight: '1.8' }}>
            카드 사용 내역을 분석하고 있습니다<br/>
            잠시만 기다려주세요
          </p>
        </div>
      )}

      {/* 결과 단계 */}
      {step === 'result' && analysisResult && (
        <div>
          {/* 이용 패턴 요약 */}
          <div style={{
            background: '#f8f9fa',
            padding: '30px',
            borderRadius: '15px',
            marginBottom: '30px'
          }}>
            <h3 style={{ fontSize: '22px', color: '#333', marginBottom: '20px' }}>
              📊 분석된 교통 이용 패턴
            </h3>
            <div style={{
              fontSize: '20px',
              fontWeight: '600',
              color: '#667eea',
              textAlign: 'center',
              padding: '20px',
              background: 'white',
              borderRadius: '10px'
            }}>
              {analysisResult.usagePattern}
            </div>
          </div>

          {/* 추천 카드들 */}
          <h2 style={{ fontSize: '28px', color: '#333', marginBottom: '25px' }}>
            💳 추천 교통카드 TOP 3
          </h2>

          {analysisResult.recommendations.map((card, index) => (
            <RecommendationCard key={index} card={card} rank={index + 1} />
          ))}

          {/* 다시 분석하기 */}
          <div style={{ marginTop: '40px', textAlign: 'center' }}>
            <button
              onClick={() => {
                setStep('input');
                setCardInfo({ bank: '', cardNumber: '' });
                setAnalysisResult(null);
              }}
              style={{
                padding: '14px 40px',
                background: 'white',
                color: '#f5576c',
                border: '2px solid #f5576c',
                borderRadius: '10px',
                fontSize: '16px',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              🔄 다시 분석하기
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// 카드사 링크 데이터
const CARD_COMPANY_LINKS = {
  '국민카드': {
    name: 'KB국민카드',
    logo: '🏦',
    url: 'https://card-search.naver.com/item?cardAdId=10267',
    color: '#FFB800'
  },
  '삼성카드': {
    name: '삼성카드',
    logo: '💳',
    url: 'https://www.samsungcard.com/personal/main/UHPPCO0101M0.jsp',
    color: '#1428A0'
  },
  '우리카드': {
    name: '우리카드',
    logo: '🏛️',
    url: 'https://pc.wooricard.com/dcpc/yh1/crd/crd01/H1CRD101S02.do?cdPrdCd=102864&canvasser=88804620&utm_source=pc_naver&utm_medium=card&utm_campaign=credit&utm_content=K%ED%8C%A8%EC%8A%A4%EC%9A%B0%EB%A6%AC%EC%B9%B4%EB%93%9C&utm_term=%EB%AA%A8%EB%91%90%EC%9D%98%EC%B9%B4%EB%93%9CK%ED%8C%A8%EC%8A%A4&NaPm=ct%3Dmkq82by7%7Cci%3DERa5f1a9da%2Df7fd%2D11f0%2D975e%2Da21e249d65b4%7Ctr%3Dsa%7Chk%3D79cd7f0ef2cf368231fb9c78d85ad1accbbd8b45%7Cnacn%3DaeqQDIBWc68MA',
    color: '#0066B3'
  },
  '농협': {
    name: 'NH농협카드',
    logo: '🌾',
    url: 'https://card-search.naver.com/item?cardAdId=10350',
    color: '#009A44'
  },
  '신한카드': {
    name: '신한카드',
    logo: '💙',
    url: 'https://www.shinhancard.com/pconts/html/card/apply/credit/1225543_2207.html?EntryLoc2=3460&empSeq=2&btnApp=L0S1H3&n_media=335738&n_query=%EB%AA%A8%EB%91%90%EC%9D%98%EC%B9%B4%EB%93%9C&n_rank=2&n_ad_group=grp-a001-01-000000050654314&n_ad=nad-a001-01-000000384224373&n_keyword_id=nkw-a001-01-000007750955433&n_keyword=%EB%AA%A8%EB%91%90%EC%9D%98%EC%B9%B4%EB%93%9C&n_campaign_type=1&n_ad_group_type=1&n_match=1',
    color: '#0046FF'
  },
  '현대카드': {
    name: '현대카드',
    logo: '🚗',
    url: 'https://card-search.naver.com/item?cardAdId=10338',
    color: '#000000'
  },
  'BC카드': {
    name: 'BC카드',
    logo: '🔴',
    url: 'https://card-search.naver.com/item?cardAdId=10268',
    color: '#E60012'
  },
  'IBK': {
    name: 'IBK기업은행',
    logo: '🏢',
    url: 'https://card-search.naver.com/item?cardAdId=10354',
    color: '#00529B'
  }
};

// 추천 카드 컴포넌트 (팝업 포함)
function RecommendationCard({ card, rank }) {
  const [showDetail, setShowDetail] = useState(false);
  const [showCardSelection, setShowCardSelection] = useState(false);

  const badgeColors = {
    1: { bg: '#ff6b6b', text: 'BEST' },
    2: { bg: '#51cf66', text: '추천' },
    3: { bg: '#667eea', text: '대안' },
    default: { bg: '#999', text: '기타' }
  };

  const badge = badgeColors[rank] || badgeColors.default;

  // 모두의 카드인지 확인
  const isModuCard = card.name.includes('모두의 카드');

  const handleApplyClick = () => {
    setShowDetail(false);
    setShowCardSelection(true);
  };

  const handleCardCompanyClick = (url) => {
    window.open(url, '_blank');
  };

  return (
    <>
      <div className="card" style={{
        border: rank === 1 ? '3px solid #ff6b6b' : '2px solid #e0e0e0',
        marginBottom: '20px'
      }}>
        <div className="card-header">
          <div>
            <h3 className="card-title">{card.name}</h3>
            <p style={{ fontSize: '14px', color: '#666', marginTop: '5px' }}>
              {card.type}
            </p>
          </div>
          <span style={{
            padding: '6px 12px',
            borderRadius: '20px',
            fontSize: '12px',
            fontWeight: '600',
            background: badge.bg,
            color: 'white'
          }}>
            {badge.text}
          </span>
        </div>

        <div style={{ margin: '20px 0' }}>
          <div style={{ fontSize: '14px', color: '#666', marginBottom: '8px' }}>
            월 예상 절감 금액
          </div>
          <div style={{ 
            fontSize: rank === 1 ? '32px' : '28px', 
            fontWeight: '900',
            color: rank === 1 ? '#ff6b6b' : '#667eea'
          }}>
            {card.savings.toLocaleString()}원
          </div>
        </div>

        <div style={{ marginBottom: '15px' }}>
          <p style={{ fontSize: '15px', color: '#333', lineHeight: '1.6' }}>
            {card.description}
          </p>
        </div>

        <button
          onClick={() => setShowDetail(true)}
          style={{
            width: '100%',
            padding: '12px',
            background: rank === 1 ? '#ff6b6b' : '#667eea',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontSize: '15px',
            fontWeight: '600',
            cursor: 'pointer'
          }}
        >
          📋 자세히 알아보기
        </button>
      </div>

      {/* 상세 정보 팝업 */}
      {showDetail && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.7)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: '20px'
        }} onClick={() => setShowDetail(false)}>
          <div style={{
            background: 'white',
            borderRadius: '20px',
            padding: '40px',
            maxWidth: '600px',
            width: '100%',
            maxHeight: '80vh',
            overflow: 'auto'
          }} onClick={(e) => e.stopPropagation()}>
            <h2 style={{ fontSize: '28px', color: '#333', marginBottom: '20px' }}>
              {card.name}
            </h2>
            
            <div style={{ marginBottom: '25px' }}>
              <h3 style={{ fontSize: '18px', color: '#333', marginBottom: '10px' }}>
                💰 혜택
              </h3>
              <p style={{ fontSize: '15px', color: '#666', lineHeight: '1.8' }}>
                {card.benefits}
              </p>
            </div>

            <div style={{ marginBottom: '25px' }}>
              <h3 style={{ fontSize: '18px', color: '#333', marginBottom: '10px' }}>
                📋 신청 방법
              </h3>
              <p style={{ fontSize: '15px', color: '#666', lineHeight: '1.8' }}>
                {card.application}
              </p>
            </div>

            <div style={{ marginBottom: '25px' }}>
              <h3 style={{ fontSize: '18px', color: '#333', marginBottom: '10px' }}>
                ⚠️ 유의사항
              </h3>
              <p style={{ fontSize: '15px', color: '#666', lineHeight: '1.8' }}>
                {card.note}
              </p>
            </div>

            {/* 모두의 카드인 경우 신청하기 버튼 추가 */}
            {isModuCard && (
              <button
                onClick={handleApplyClick}
                style={{
                  width: '100%',
                  padding: '16px',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '10px',
                  fontSize: '18px',
                  fontWeight: '700',
                  cursor: 'pointer',
                  marginBottom: '12px',
                  boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)'
                }}
              >
                🚀 지금 바로 신청하기
              </button>
            )}

            <button
              onClick={() => setShowDetail(false)}
              style={{
                width: '100%',
                padding: '14px',
                background: isModuCard ? '#f0f0f0' : '#667eea',
                color: isModuCard ? '#666' : 'white',
                border: 'none',
                borderRadius: '10px',
                fontSize: '16px',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              닫기
            </button>
          </div>
        </div>
      )}

      {/* 카드사 선택 팝업 */}
      {showCardSelection && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.8)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1001,
          padding: '20px'
        }} onClick={() => setShowCardSelection(false)}>
          <div style={{
            background: 'white',
            borderRadius: '24px',
            padding: '40px',
            maxWidth: '500px',
            width: '100%',
            maxHeight: '85vh',
            overflow: 'auto'
          }} onClick={(e) => e.stopPropagation()}>
            {/* 자동 전환 안내 공지 */}
            <div style={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              padding: '15px 20px',
              borderRadius: '12px',
              marginBottom: '20px',
              textAlign: 'center'
            }}>
              <p style={{ fontSize: '14px', fontWeight: '600', margin: 0 }}>
                📢 2026년 1월 1일부터 기존 K-패스가<br/>
                "모두의 카드"로 자동 전환됩니다!
              </p>
            </div>

            <div style={{ textAlign: 'center', marginBottom: '30px' }}>
              <div style={{ fontSize: '48px', marginBottom: '15px' }}>💳</div>
              <h2 style={{ fontSize: '26px', color: '#333', marginBottom: '10px' }}>
                카드사 선택
              </h2>
              <p style={{ fontSize: '15px', color: '#666', lineHeight: '1.6' }}>
                원하시는 카드사를 선택하시면<br/>
                해당 카드사의 모두의 카드 신청 페이지로 이동합니다
              </p>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '12px',
              marginBottom: '25px'
            }}>
              {Object.entries(CARD_COMPANY_LINKS).map(([key, company]) => (
                <button
                  key={key}
                  onClick={() => handleCardCompanyClick(company.url)}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '20px 15px',
                    background: 'white',
                    border: '2px solid #e0e0e0',
                    borderRadius: '16px',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.borderColor = company.color;
                    e.currentTarget.style.transform = 'translateY(-3px)';
                    e.currentTarget.style.boxShadow = `0 8px 20px ${company.color}30`;
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.borderColor = '#e0e0e0';
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <span style={{ fontSize: '32px', marginBottom: '8px' }}>
                    {company.logo}
                  </span>
                  <span style={{ 
                    fontSize: '14px', 
                    fontWeight: '600', 
                    color: '#333'
                  }}>
                    {company.name}
                  </span>
                </button>
              ))}
            </div>

            <div style={{
              background: '#f8f9fa',
              padding: '15px',
              borderRadius: '12px',
              marginBottom: '20px'
            }}>
              <p style={{ fontSize: '13px', color: '#666', lineHeight: '1.6', textAlign: 'center' }}>
                💡 <strong>TIP:</strong> 기존에 주로 사용하시는 카드사를 선택하시면<br/>
                카드 관리가 더 편리합니다!
              </p>
            </div>

            <button
              onClick={() => setShowCardSelection(false)}
              style={{
                width: '100%',
                padding: '14px',
                background: '#f0f0f0',
                color: '#666',
                border: 'none',
                borderRadius: '10px',
                fontSize: '16px',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              닫기
            </button>
          </div>
        </div>
      )}
    </>
  );
}

// 카드 분석 로직 (가상)
function analyzeCardUsage(cardInfo) {
  // 랜덤하게 이용 패턴 생성 (실제로는 카드사 API 연동 필요)
  const busCount = Math.floor(Math.random() * 15) + 15;
  const subwayCount = Math.floor(Math.random() * 20) + 15;
  const expressCount = Math.floor(Math.random() * 3);

  const usagePattern = `버스 ${busCount}회 + 지하철 ${subwayCount}회${expressCount > 0 ? ` + 고속버스 ${expressCount}회` : ''} 이용`;

  const totalUsage = busCount + subwayCount + expressCount;
  const estimatedCost = totalUsage * 1500; // 평균 1,500원으로 가정

  // 추천 카드 생성
  const recommendations = [
    {
      name: '모두의 카드 - 플러스형',
      type: '공공 교통카드 • 전 수단 포함',
      savings: Math.min(estimatedCost * 0.53, 70000),
      description: '🚄 GTX, 신분당선 포함 모든 교통수단 53% 환급 (청년 기준)',
      benefits: '대중교통 이용 시 최대 53% 환급됩니다. 🚄 GTX, 신분당선, 지역간 광역버스 등 모든 교통수단이 포함되는 플러스형입니다! 수도권 환급 기준금액: 70,000원, 지방권: 66,000원 (청년 만 19-34세)',
      application: '신한, 국민, 우리, 하나 등 원하는 카드사 앱/홈페이지에서 "모두의 카드"를 신청하세요.',
      note: '월 15회 이상 이용 시 20%, 21회 이상 이용 시 53% 환급됩니다. 환급은 다음 달에 지급됩니다. 플러스형은 GTX, 신분당선 등 1회 이용요금 3,000원 이상 교통수단도 모두 환급 적용됩니다.'
    },
    {
      name: '모두의 카드 - 일반형',
      type: '공공 교통카드 • 일반 수단',
      savings: Math.min(estimatedCost * 0.53, 43000),
      description: '일반 대중교통 53% 환급 (청년 기준)',
      benefits: '버스, 지하철 등 일반 대중교통 이용 시 최대 53% 환급됩니다. 수도권 환급 기준금액: 43,000원, 지방권: 39,000원 (청년 만 19-34세)',
      application: '신한, 국민, 우리, 하나 등 원하는 카드사 앱/홈페이지에서 "모두의 카드"를 신청하세요.',
      note: '월 15회 이상 이용 시 20%, 21회 이상 이용 시 53% 환급됩니다. 환급은 다음 달에 지급됩니다. 일반형은 1회 이용요금(환승 포함) 3,000원 미만 교통수단만 환급이 적용됩니다. GTX, 신분당선 등 고가 교통수단 이용 시 플러스형을 추천합니다.'
    },
    {
      name: '기후동행카드',
      type: '공공 교통카드',
      savings: estimatedCost > 62000 ? estimatedCost - 62000 : 0,
      description: '서울 시내 대중교통 무제한 이용 (월 62,000원)',
      benefits: '서울 지하철, 버스, 따릉이를 무제한으로 이용할 수 있습니다. 횟수 제한이 없어 자주 이용하시는 분께 유리합니다.',
      application: '티머니GO 앱 다운로드 → 회원가입 및 본인인증 → 앱 내에서 월 62,000원 결제 → 즉시 모바일 카드 발급',
      note: '서울 지역에서만 사용 가능하며, 매월 자동 갱신됩니다. 수도권 광역버스나 경기/인천 지역은 이용할 수 없습니다.'
    }
  ];

  // 절감액 순으로 정렬
  recommendations.sort((a, b) => b.savings - a.savings);

  return {
    usagePattern,
    recommendations
  };
}

export default NewUserFlow;
