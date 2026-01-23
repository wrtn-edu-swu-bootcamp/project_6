import React from 'react';

function KPassComparison({ comparison }) {
  if (!comparison || !comparison.applicable) {
    return (
      <div style={{
        background: '#f8f9fa',
        padding: '30px',
        borderRadius: '15px',
        marginBottom: '40px'
      }}>
        <h2 style={{ fontSize: '24px', color: '#333', marginBottom: '15px' }}>
          🔄 K-패스 vs 기후동행카드 비교
        </h2>
        <p style={{ fontSize: '16px', color: '#666' }}>
          {comparison.message}
        </p>
      </div>
    );
  }

  const { kpass, climate, recommendation } = comparison;

  return (
    <div style={{ marginBottom: '40px' }}>
      <h2 style={{ fontSize: '28px', color: '#333', marginBottom: '20px' }}>
        🔄 K-패스 vs 기후동행카드 심층 비교
      </h2>
      <p style={{ fontSize: '16px', color: '#666', marginBottom: '30px' }}>
        서울 주요 활동자를 위한 특별 비교 분석
      </p>

      <div className="grid-2">
        {/* K-패스 */}
        <div className="card" style={{
          border: recommendation === 'kpass' ? '3px solid #667eea' : '2px solid #e0e0e0'
        }}>
          <div className="card-header">
            <h3 className="card-title">{kpass.name}</h3>
            {recommendation === 'kpass' && (
              <span className="card-badge badge-best">추천</span>
            )}
          </div>

          <div style={{ marginBottom: '20px' }}>
            <p style={{ fontSize: '14px', color: '#666', marginBottom: '8px' }}>
              월 예상 절감액
            </p>
            <p className="savings-amount">
              {kpass.savings.toLocaleString()}원
            </p>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <p style={{ fontSize: '14px', fontWeight: '600', marginBottom: '10px', color: '#51cf66' }}>
              ✅ 장점
            </p>
            <ul style={{ paddingLeft: '20px', fontSize: '14px', color: '#666', lineHeight: '1.8' }}>
              {kpass.pros.map((pro, idx) => (
                <li key={idx}>{pro}</li>
              ))}
            </ul>
          </div>

          <div>
            <p style={{ fontSize: '14px', fontWeight: '600', marginBottom: '10px', color: '#ff6b6b' }}>
              ⚠️ 단점
            </p>
            <ul style={{ paddingLeft: '20px', fontSize: '14px', color: '#666', lineHeight: '1.8' }}>
              {kpass.cons.map((con, idx) => (
                <li key={idx}>{con}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* 기후동행카드 */}
        <div className="card" style={{
          border: recommendation === 'climate' ? '3px solid #667eea' : '2px solid #e0e0e0'
        }}>
          <div className="card-header">
            <h3 className="card-title">{climate.name}</h3>
            {recommendation === 'climate' && (
              <span className="card-badge badge-best">추천</span>
            )}
          </div>

          <div style={{ marginBottom: '20px' }}>
            <p style={{ fontSize: '14px', color: '#666', marginBottom: '8px' }}>
              월 예상 절감액
            </p>
            <p className="savings-amount">
              {climate.savings.toLocaleString()}원
            </p>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <p style={{ fontSize: '14px', fontWeight: '600', marginBottom: '10px', color: '#51cf66' }}>
              ✅ 장점
            </p>
            <ul style={{ paddingLeft: '20px', fontSize: '14px', color: '#666', lineHeight: '1.8' }}>
              {climate.pros.map((pro, idx) => (
                <li key={idx}>{pro}</li>
              ))}
            </ul>
          </div>

          <div>
            <p style={{ fontSize: '14px', fontWeight: '600', marginBottom: '10px', color: '#ff6b6b' }}>
              ⚠️ 단점
            </p>
            <ul style={{ paddingLeft: '20px', fontSize: '14px', color: '#666', lineHeight: '1.8' }}>
              {climate.cons.map((con, idx) => (
                <li key={idx}>{con}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div style={{
        marginTop: '20px',
        padding: '20px',
        background: '#e3f2fd',
        borderRadius: '10px',
        textAlign: 'center'
      }}>
        <p style={{ fontSize: '16px', fontWeight: '600', color: '#1976d2' }}>
          💡 {recommendation === 'climate' ? '기후동행카드' : 'K-패스'}가 
          월 {Math.abs(climate.savings - kpass.savings).toLocaleString()}원 더 유리합니다!
        </p>
      </div>
    </div>
  );
}

export default KPassComparison;
