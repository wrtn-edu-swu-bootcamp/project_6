import React from 'react';

function SurveyForm({ formData, setFormData, onSubmit }) {
  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <form onSubmit={handleSubmit} className="form-section">
      <h2 style={{ marginBottom: '25px', color: '#333', fontSize: '24px' }}>
        📝 교통 이용 패턴 설문
      </h2>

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

      {/* 현재 사용 카드 */}
      <div className="form-group">
        <label>현재 사용 중인 카드 유형은?</label>
        <div className="radio-group">
          <div className="radio-option">
            <input
              type="radio"
              id="card-check"
              name="currentCardType"
              value="check"
              checked={formData.currentCardType === 'check'}
              onChange={(e) => handleChange('currentCardType', e.target.value)}
            />
            <label htmlFor="card-check">체크카드</label>
          </div>
          <div className="radio-option">
            <input
              type="radio"
              id="card-credit"
              name="currentCardType"
              value="credit"
              checked={formData.currentCardType === 'credit'}
              onChange={(e) => handleChange('currentCardType', e.target.value)}
            />
            <label htmlFor="card-credit">신용카드</label>
          </div>
          <div className="radio-option">
            <input
              type="radio"
              id="card-none"
              name="currentCardType"
              value="none"
              checked={formData.currentCardType === 'none'}
              onChange={(e) => handleChange('currentCardType', e.target.value)}
            />
            <label htmlFor="card-none">없음</label>
          </div>
        </div>
      </div>

      {/* 할인 체감도 */}
      <div className="form-group">
        <label>현재 교통비 할인을 얼마나 받고 있다고 느끼시나요?</label>
        <div className="radio-group">
          <div className="radio-option">
            <input
              type="radio"
              id="feeling-none"
              name="discountFeeling"
              value="none"
              checked={formData.discountFeeling === 'none'}
              onChange={(e) => handleChange('discountFeeling', e.target.value)}
            />
            <label htmlFor="feeling-none">전혀 못 느낌</label>
          </div>
          <div className="radio-option">
            <input
              type="radio"
              id="feeling-little"
              name="discountFeeling"
              value="little"
              checked={formData.discountFeeling === 'little'}
              onChange={(e) => handleChange('discountFeeling', e.target.value)}
            />
            <label htmlFor="feeling-little">조금 받는 편</label>
          </div>
          <div className="radio-option">
            <input
              type="radio"
              id="feeling-enough"
              name="discountFeeling"
              value="enough"
              checked={formData.discountFeeling === 'enough'}
              onChange={(e) => handleChange('discountFeeling', e.target.value)}
            />
            <label htmlFor="feeling-enough">충분히 받는 편</label>
          </div>
        </div>
      </div>

      <button type="submit" className="button-primary">
        💳 나에게 맞는 카드 추천받기
      </button>
    </form>
  );
}

export default SurveyForm;
