import React, { useState } from 'react';
import SurveyForm from './components/SurveyForm';
import Top3Cards from './components/Top3Cards';
import KPassComparison from './components/KPassComparison';
import FinalRecommendation from './components/FinalRecommendation';
import ApplicationGuide from './components/ApplicationGuide';
import {
  getTop3Recommendations,
  compareKPassAndClimate,
  getFinalRecommendation,
  getApplicationGuide
} from './utils/recommendationEngine';

function App() {
  const [formData, setFormData] = useState({
    transportType: 'mixed',
    monthlyUsageCount: '',
    monthlyTransportCost: '',
    primaryRegion: 'seoul',
    currentCardType: 'check',
    discountFeeling: 'none'
  });

  const [results, setResults] = useState(null);
  const [showResults, setShowResults] = useState(false);

  const handleSubmit = () => {
    // 입력 검증
    if (!formData.monthlyUsageCount) {
      alert('월 평균 이용 횟수를 선택해주세요.');
      return;
    }

    if (!formData.monthlyTransportCost) {
      alert('월 평균 교통비를 선택해주세요.');
      return;
    }

    // 추천 계산
    const top3 = getTop3Recommendations(formData);
    const comparison = compareKPassAndClimate(formData);
    const final = getFinalRecommendation(formData);
    const applicationGuide = getApplicationGuide(final.card);

    setResults({
      top3,
      comparison,
      final,
      applicationGuide
    });

    setShowResults(true);

    // 결과 섹션으로 스크롤
    setTimeout(() => {
      document.querySelector('.results-section')?.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }, 100);
  };

  const handleReset = () => {
    setFormData({
      transportType: 'mixed',
      monthlyUsageCount: '',
      monthlyTransportCost: '',
      primaryRegion: 'seoul',
      currentCardType: 'check',
      discountFeeling: 'none'
    });
    setResults(null);
    setShowResults(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="container">
      <div className="header">
        <h1>💳 대학생 교통카드 추천</h1>
        <p>2025년 최신 K-패스·모두의 카드·기후동행카드 맞춤 추천</p>
      </div>

      <div className="content">
        <SurveyForm 
          formData={formData}
          setFormData={setFormData}
          onSubmit={handleSubmit}
        />

        {showResults && results && (
          <div className="results-section">
            {/* TOP 3 추천 */}
            <Top3Cards 
              recommendations={results.top3}
              userProfile={formData}
            />

            {/* K-패스 vs 기후동행카드 비교 */}
            <KPassComparison comparison={results.comparison} />

            {/* 최종 추천 */}
            <FinalRecommendation finalRecommendation={results.final} />

            {/* 신청 가이드 */}
            <ApplicationGuide 
              guide={results.applicationGuide}
              cardName={results.final.card.name}
            />

            {/* 다시 진단하기 버튼 */}
            <div style={{ marginTop: '30px', textAlign: 'center' }}>
              <button 
                onClick={handleReset}
                style={{
                  padding: '12px 40px',
                  background: 'white',
                  color: '#667eea',
                  border: '2px solid #667eea',
                  borderRadius: '8px',
                  fontSize: '16px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
                onMouseOver={(e) => {
                  e.target.style.background = '#667eea';
                  e.target.style.color = 'white';
                }}
                onMouseOut={(e) => {
                  e.target.style.background = 'white';
                  e.target.style.color = '#667eea';
                }}
              >
                🔄 다시 진단하기
              </button>
            </div>
          </div>
        )}

        {/* 안내 사항 */}
        <div style={{ 
          marginTop: '40px', 
          padding: '25px', 
          background: '#f8f9fa', 
          borderRadius: '15px'
        }}>
          <h3 style={{ fontSize: '18px', color: '#333', marginBottom: '15px' }}>
            ℹ️ 서비스 안내
          </h3>
          <ul style={{ paddingLeft: '20px', fontSize: '14px', color: '#666', lineHeight: '1.8' }}>
            <li>본 서비스는 2025년 2월 기준 정보를 제공합니다.</li>
            <li>K-패스는 2025년 2월부터 "모두의 카드"로 전환됩니다.</li>
            <li>실제 혜택은 카드사 정책 및 개인 사용 패턴에 따라 다를 수 있습니다.</li>
            <li>정확한 정보는 각 카드사 공식 홈페이지를 확인하세요.</li>
            <li>본 서비스는 카드 번호를 수집하지 않으며, 개인정보를 저장하지 않습니다.</li>
          </ul>
        </div>

        {/* 참고 자료 */}
        <div style={{
          marginTop: '30px',
          padding: '20px',
          background: '#e3f2fd',
          borderRadius: '10px',
          fontSize: '13px',
          color: '#1565c0'
        }}>
          <p style={{ fontWeight: '600', marginBottom: '10px' }}>📚 참고 자료</p>
          <ul style={{ paddingLeft: '20px', lineHeight: '1.6' }}>
            <li><a href="https://www.kpass.go.kr" target="_blank" rel="noopener noreferrer" style={{ color: '#1565c0' }}>K-패스 공식 홈페이지</a></li>
            <li><a href="https://www.seoul.go.kr/climatecard" target="_blank" rel="noopener noreferrer" style={{ color: '#1565c0' }}>서울시 기후동행카드</a></li>
            <li>ZDNet, 네이버 블로그 등 2025년 최신 카드 정보 참고</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;
