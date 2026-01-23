import React, { useState } from 'react';

function ExistingUserFlow({ onReset }) {
  const [currentCard, setCurrentCard] = useState(''); // 'kpass' or 'climate'
  const [formData, setFormData] = useState({
    transportType: 'mixed',
    monthlyUsageCount: '',
    monthlyTransportCost: '',
    primaryRegion: 'seoul'
  });
  const [result, setResult] = useState(null);

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleAnalyze = () => {
    if (!currentCard) {
      alert('현재 사용 중인 카드를 선택해주세요.');
      return;
    }
    if (!formData.monthlyUsageCount || !formData.monthlyTransportCost) {
      alert('모든 항목을 선택해주세요.');
      return;
    }

    // 분석 로직
    const analysis = analyzeCardChange(currentCard, formData);
    setResult(analysis);

    // 결과로 스크롤
    setTimeout(() => {
      document.querySelector('.result-section')?.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }, 100);
  };

  return (
    <div>
      {/* 뒤로가기 버튼 */}
      <button
        onClick={onReset}
        style={{
          padding: '10px 20px',
          background: 'white',
          color: '#667eea',
          border: '2px solid #667eea',
          borderRadius: '8px',
          cursor: 'pointer',
          marginBottom: '20px',
          fontWeight: '600'
        }}
      >
        ← 처음으로
      </button>

      <div className="form-section">
        <h2 style={{ marginBottom: '25px', color: '#333', fontSize: '24px' }}>
          📝 현재 사용 중인 카드 분석
        </h2>

        {/* 현재 카드 선택 */}
        <div className="form-group">
          <label>현재 사용 중인 카드는?</label>
          <div className="radio-group">
            <div className="radio-option">
              <input
                type="radio"
                id="card-kpass"
                name="currentCard"
                value="kpass"
                checked={currentCard === 'kpass'}
                onChange={(e) => setCurrentCard(e.target.value)}
              />
              <label htmlFor="card-kpass">K-패스</label>
            </div>
            <div className="radio-option">
              <input
                type="radio"
                id="card-climate"
                name="currentCard"
                value="climate"
                checked={currentCard === 'climate'}
                onChange={(e) => setCurrentCard(e.target.value)}
              />
              <label htmlFor="card-climate">기후동행카드</label>
            </div>
          </div>
        </div>

        {/* 주 이용 교통수단 */}
        <div className="form-group">
          <label>주로 이용하는 교통수단은?</label>
          <div className="radio-group">
            <div className="radio-option">
              <input
                type="radio"
                id="transport-bus"
                name="transportType"
                value="bus"
                checked={formData.transportType === 'bus'}
                onChange={(e) => handleChange('transportType', e.target.value)}
              />
              <label htmlFor="transport-bus">버스</label>
            </div>
            <div className="radio-option">
              <input
                type="radio"
                id="transport-subway"
                name="transportType"
                value="subway"
                checked={formData.transportType === 'subway'}
                onChange={(e) => handleChange('transportType', e.target.value)}
              />
              <label htmlFor="transport-subway">지하철</label>
            </div>
            <div className="radio-option">
              <input
                type="radio"
                id="transport-mixed"
                name="transportType"
                value="mixed"
                checked={formData.transportType === 'mixed'}
                onChange={(e) => handleChange('transportType', e.target.value)}
              />
              <label htmlFor="transport-mixed">버스+지하철</label>
            </div>
          </div>
        </div>

        {/* 월 평균 이용 횟수 */}
        <div className="form-group">
          <label>월 평균 교통 이용 횟수는? (왕복 = 2회)</label>
          <select
            value={formData.monthlyUsageCount}
            onChange={(e) => handleChange('monthlyUsageCount', parseInt(e.target.value))}
          >
            <option value="">선택하세요</option>
            <option value="10">10회 이하 (주 2~3회)</option>
            <option value="20">20회 (주 4~5회, 하루 왕복)</option>
            <option value="40">40회 (매일 왕복)</option>
            <option value="60">60회 이상 (매일 여러 번)</option>
          </select>
        </div>

        {/* 월 평균 교통비 */}
        <div className="form-group">
          <label>월 평균 교통비는?</label>
          <select
            value={formData.monthlyTransportCost}
            onChange={(e) => handleChange('monthlyTransportCost', parseInt(e.target.value))}
          >
            <option value="">선택하세요</option>
            <option value="30000">3만원 이하</option>
            <option value="50000">3~5만원</option>
            <option value="70000">5~7만원</option>
            <option value="90000">7~9만원</option>
            <option value="110000">9~11만원</option>
            <option value="130000">11만원 이상</option>
          </select>
        </div>

        {/* 주 이용 지역 */}
        <div className="form-group">
          <label>주로 활동하는 지역은?</label>
          <div className="radio-group">
            <div className="radio-option">
              <input
                type="radio"
                id="region-seoul"
                name="primaryRegion"
                value="seoul"
                checked={formData.primaryRegion === 'seoul'}
                onChange={(e) => handleChange('primaryRegion', e.target.value)}
              />
              <label htmlFor="region-seoul">서울 시내만</label>
            </div>
            <div className="radio-option">
              <input
                type="radio"
                id="region-metro"
                name="primaryRegion"
                value="metro"
                checked={formData.primaryRegion === 'metro'}
                onChange={(e) => handleChange('primaryRegion', e.target.value)}
              />
              <label htmlFor="region-metro">수도권 (경기/인천)</label>
            </div>
            <div className="radio-option">
              <input
                type="radio"
                id="region-nationwide"
                name="primaryRegion"
                value="nationwide"
                checked={formData.primaryRegion === 'nationwide'}
                onChange={(e) => handleChange('primaryRegion', e.target.value)}
              />
              <label htmlFor="region-nationwide">전국</label>
            </div>
          </div>
        </div>

        <button onClick={handleAnalyze} className="button-primary">
          🔍 진단하기
        </button>
      </div>

      {/* 결과 표시 */}
      {result && (
        <div className="result-section" style={{ marginTop: '40px' }}>
          {/* K-패스 사용자를 위한 자동 전환 안내 배너 */}
          {currentCard === 'kpass' && (
            <div style={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              padding: '25px 30px',
              borderRadius: '15px',
              marginBottom: '25px',
              textAlign: 'center',
              boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)'
            }}>
              <div style={{ fontSize: '24px', marginBottom: '10px' }}>
                📢 K-패스 자동 전환 안내
              </div>
              <p style={{ fontSize: '16px', lineHeight: '1.8', margin: 0 }}>
                <strong>2026년 1월 1일</strong>부터 현재 사용 중이신 K-패스가<br/>
                <strong>"모두의 카드"</strong>로 자동 전환됩니다.<br/>
                별도의 신청 절차 없이 기존 카드를 그대로 사용하시면 됩니다!
              </p>
            </div>
          )}

          <div style={{
            background: result.shouldChange ? '#fff5f5' : '#f0f9ff',
            border: `3px solid ${result.shouldChange ? '#ff6b6b' : '#667eea'}`,
            borderRadius: '20px',
            padding: '40px',
            textAlign: 'center'
          }}>
            <h2 style={{ 
              fontSize: '32px', 
              color: result.shouldChange ? '#ff6b6b' : '#667eea',
              marginBottom: '20px'
            }}>
              {result.title}
            </h2>
            <p style={{ fontSize: '18px', color: '#333', lineHeight: '1.8', marginBottom: '30px' }}>
              {result.message}
            </p>
            
            {result.shouldChange && (
              <div style={{
                background: 'white',
                padding: '30px',
                borderRadius: '15px',
                marginTop: '30px'
              }}>
                <h3 style={{ fontSize: '24px', color: '#333', marginBottom: '20px' }}>
                  💰 예상 절감 효과
                </h3>
                <div style={{ fontSize: '36px', fontWeight: '900', color: '#ff6b6b', marginBottom: '10px' }}>
                  월 {result.savingsDiff?.toLocaleString()}원
                </div>
                <div style={{ fontSize: '18px', color: '#666' }}>
                  연간 {(result.savingsDiff * 12)?.toLocaleString()}원 절감
                </div>
              </div>
            )}

            <div style={{
              marginTop: '30px',
              padding: '25px',
              background: 'white',
              borderRadius: '15px'
            }}>
              <h3 style={{ fontSize: '20px', color: '#333', marginBottom: '15px' }}>
                📊 상세 비교
              </h3>
              <table style={{ width: '100%', textAlign: 'left' }}>
                <tbody>
                  <tr style={{ borderBottom: '1px solid #e0e0e0' }}>
                    <td style={{ padding: '15px', fontWeight: '600' }}>현재 카드</td>
                    <td style={{ padding: '15px' }}>{result.currentCardName}</td>
                    <td style={{ padding: '15px', fontWeight: '700', color: '#667eea' }}>
                      월 {result.currentSavings?.toLocaleString()}원
                    </td>
                  </tr>
                  <tr>
                    <td style={{ padding: '15px', fontWeight: '600' }}>추천 카드</td>
                    <td style={{ padding: '15px' }}>{result.recommendedCardName}</td>
                    <td style={{ padding: '15px', fontWeight: '700', color: '#ff6b6b' }}>
                      월 {result.recommendedSavings?.toLocaleString()}원
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// 분석 로직
function analyzeCardChange(currentCard, formData) {
  const { monthlyTransportCost, monthlyUsageCount, primaryRegion } = formData;

  // K-패스 혜택 계산
  let kpassSavings = 0;
  if (monthlyUsageCount >= 21) {
    // 청년 53% 환급 (플러스형 기준)
    kpassSavings = Math.min(monthlyTransportCost * 0.53, 70000);
  } else if (monthlyUsageCount >= 15) {
    // 20% 환급
    kpassSavings = Math.min(monthlyTransportCost * 0.20, 70000);
  }

  // 모두의 카드 혜택 (2026.01.01 자동 전환, 플러스형 기준)
  const modooSavings = kpassSavings;

  // 기후동행카드 혜택 계산
  const climateSavings = monthlyTransportCost > 62000 ? monthlyTransportCost - 62000 : 0;

  let result = {
    currentCardName: currentCard === 'kpass' ? 'K-패스' : '기후동행카드',
    currentSavings: currentCard === 'kpass' ? kpassSavings : climateSavings,
    shouldChange: false
  };

  // K-패스 사용자
  if (currentCard === 'kpass') {
    if (primaryRegion === 'seoul' && climateSavings > kpassSavings) {
      result = {
        ...result,
        shouldChange: true,
        title: '🔄 기후동행카드로 변경을 추천합니다!',
        message: `현재 사용 중이신 K-패스보다 기후동행카드가 월 ${(climateSavings - kpassSavings).toLocaleString()}원 더 유리합니다.`,
        recommendedCardName: '기후동행카드',
        recommendedSavings: climateSavings,
        savingsDiff: climateSavings - kpassSavings
      };
    } else {
      result = {
        ...result,
        title: '✅ 현재 K-패스를 계속 사용하세요!',
        message: '2026년 1월 1일부터 "모두의 카드"로 자동 전환됩니다. 별도 신청 없이 기존 카드를 그대로 사용하시면 됩니다. 현재 혜택이 가장 최적입니다.',
        recommendedCardName: '모두의 카드 (K-패스 자동전환)',
        recommendedSavings: modooSavings
      };
    }
  }
  
  // 기후동행카드 사용자
  if (currentCard === 'climate') {
    if (kpassSavings > climateSavings) {
      result = {
        ...result,
        shouldChange: true,
        title: '🔄 모두의 카드로 변경을 추천합니다!',
        message: `현재 사용 중이신 기후동행카드보다 모두의 카드가 월 ${(kpassSavings - climateSavings).toLocaleString()}원 더 유리합니다.`,
        recommendedCardName: '모두의 카드',
        recommendedSavings: modooSavings,
        savingsDiff: kpassSavings - climateSavings
      };
    } else {
      result = {
        ...result,
        title: '✅ 현재 기후동행카드를 계속 사용하세요!',
        message: '서울 시내 무제한 이용으로 현재 혜택이 가장 최적입니다.',
        recommendedCardName: '기후동행카드',
        recommendedSavings: climateSavings
      };
    }
  }

  return result;
}

export default ExistingUserFlow;
