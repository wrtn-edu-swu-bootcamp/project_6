import React from 'react';

function Top3Cards({ recommendations, userProfile }) {
  if (!recommendations || recommendations.length === 0) return null;

  const getBadge = (index) => {
    if (index === 0) return { text: 'BEST', class: 'badge-best' };
    if (index === 1) return { text: '추천', class: 'badge-good' };
    return null;
  };

  return (
    <div style={{ marginBottom: '40px' }}>
      <h2 style={{ fontSize: '28px', color: '#333', marginBottom: '20px' }}>
        🏆 당신에게 추천하는 TOP 3 카드
      </h2>
      <p style={{ fontSize: '16px', color: '#666', marginBottom: '30px' }}>
        월 평균 {userProfile.monthlyTransportCost.toLocaleString()}원, 
        {userProfile.monthlyUsageCount}회 이용 기준
      </p>

      {recommendations.map((card, index) => {
        const badge = getBadge(index);
        const isHighlight = card.savings >= 10000;

        return (
          <div key={index} className="card" style={{
            border: index === 0 ? '3px solid #667eea' : '2px solid #e0e0e0'
          }}>
            <div className="card-header">
              <div>
                <h3 className="card-title">{card.name || (card.bank ? card.bank + ' ' + card.name : '알 수 없는 카드')}</h3>
                <p style={{ fontSize: '14px', color: '#666', marginTop: '5px' }}>
                  {card.type === 'public' ? '공공 교통카드' : 
                   `${card.bank || '카드사'} / ${card.type || '체크카드'}`}
                </p>
              </div>
              {badge && (
                <span className={`card-badge ${badge.class}`}>
                  {badge.text}
                </span>
              )}
            </div>

            <div style={{ marginBottom: '20px' }}>
              <p style={{ fontSize: '16px', color: '#333', marginBottom: '10px', fontWeight: '600' }}>
                💰 교통 혜택
              </p>
              {card.transportBenefit ? (
                <p style={{ fontSize: '14px', color: '#666', lineHeight: '1.6' }}>
                  {card.transportBenefit.description}
                  {card.transportBenefit.monthlyLimit && 
                    ` (월 최대 ${card.transportBenefit.monthlyLimit.toLocaleString()}원)`
                  }
                </p>
              ) : (
                <p style={{ fontSize: '14px', color: '#666', lineHeight: '1.6' }}>
                  {card.description}
                </p>
              )}
            </div>

            {/* 예상 절감 금액 - 빨간색 강조 */}
            <div style={{
              background: isHighlight ? '#fff5f5' : '#f8f9fa',
              padding: '20px',
              borderRadius: '10px',
              marginBottom: '15px',
              border: isHighlight ? '2px solid #ff6b6b' : '1px solid #e0e0e0'
            }}>
              <p style={{ fontSize: '14px', color: '#666', marginBottom: '8px' }}>
                월 예상 절감 금액
              </p>
              <p className={isHighlight ? 'highlight-red' : ''} style={{
                fontSize: isHighlight ? '32px' : '28px',
                fontWeight: '900',
                color: isHighlight ? '#ff6b6b' : '#667eea'
              }}>
                {card.savings.toLocaleString()}원
              </p>
              {isHighlight && (
                <p style={{ fontSize: '13px', color: '#ff6b6b', marginTop: '8px', fontWeight: '600' }}>
                  ⚡ 지금 카드 바꾸면 한 달에 {card.savings.toLocaleString()}원 아낄 수 있습니다!
                </p>
              )}
            </div>

            {/* 추가 혜택 */}
            {card.additionalBenefits && card.additionalBenefits.length > 0 && (
              <div style={{ marginBottom: '15px' }}>
                <p style={{ fontSize: '14px', fontWeight: '600', marginBottom: '8px', color: '#333' }}>
                  ✨ 추가 혜택
                </p>
                <ul style={{ paddingLeft: '20px', fontSize: '14px', color: '#666', lineHeight: '1.8' }}>
                  {card.additionalBenefits.map((benefit, idx) => (
                    <li key={idx}>{benefit}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* 연회비 */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              padding: '12px',
              background: '#f0f0f0',
              borderRadius: '8px',
              fontSize: '14px'
            }}>
              <span style={{ fontWeight: '600' }}>연회비</span>
              <span style={{ color: card.annualFee === 0 ? '#51cf66' : '#333', fontWeight: '600' }}>
                {card.annualFee === 0 ? '무료' : card.annualFee.toLocaleString() + '원'}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default Top3Cards;
