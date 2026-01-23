import React from 'react';

function FinalRecommendation({ finalRecommendation }) {
  if (!finalRecommendation) return null;

  const { card, reason, expectedMonthlySavings, expectedYearlySavings } = finalRecommendation;

  return (
    <div style={{
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      padding: '40px',
      borderRadius: '20px',
      marginBottom: '40px',
      boxShadow: '0 10px 40px rgba(102, 126, 234, 0.4)'
    }}>
      <h2 style={{ fontSize: '32px', marginBottom: '20px', textAlign: 'center' }}>
        🎯 당신에게 가장 적합한 카드
      </h2>

      <div style={{
        background: 'rgba(255,255,255,0.2)',
        padding: '30px',
        borderRadius: '15px',
        marginBottom: '25px'
      }}>
        <h3 style={{ fontSize: '28px', marginBottom: '15px', textAlign: 'center' }}>
          {card.name}
        </h3>
        <p style={{ fontSize: '16px', textAlign: 'center', opacity: 0.95 }}>
          {card.type === 'public' ? '공공 교통카드' : 
           `${card.bank} / ${card.type}`}
        </p>
      </div>

      <div style={{
        background: 'rgba(255,255,255,0.15)',
        padding: '25px',
        borderRadius: '12px',
        marginBottom: '25px'
      }}>
        <p style={{ fontSize: '16px', lineHeight: '1.8', marginBottom: '15px' }}>
          {reason}
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '15px'
      }}>
        <div style={{
          background: 'rgba(255,255,255,0.2)',
          padding: '20px',
          borderRadius: '10px',
          textAlign: 'center'
        }}>
          <p style={{ fontSize: '14px', opacity: 0.9, marginBottom: '8px' }}>
            월 절감액
          </p>
          <p style={{ fontSize: '28px', fontWeight: '900' }}>
            {expectedMonthlySavings.toLocaleString()}원
          </p>
        </div>

        <div style={{
          background: 'rgba(255,255,255,0.3)',
          padding: '20px',
          borderRadius: '10px',
          textAlign: 'center',
          border: '2px solid rgba(255,255,255,0.5)'
        }}>
          <p style={{ fontSize: '14px', opacity: 0.9, marginBottom: '8px' }}>
            연 절감액
          </p>
          <p style={{ fontSize: '28px', fontWeight: '900' }}>
            {expectedYearlySavings.toLocaleString()}원
          </p>
        </div>
      </div>

      <div style={{
        marginTop: '25px',
        padding: '20px',
        background: 'rgba(255,255,255,0.1)',
        borderRadius: '10px',
        textAlign: 'center',
        fontSize: '18px',
        fontWeight: '600'
      }}>
        💳 아래 신청 가이드를 참고하여 지금 바로 발급받으세요!
      </div>
    </div>
  );
}

export default FinalRecommendation;
