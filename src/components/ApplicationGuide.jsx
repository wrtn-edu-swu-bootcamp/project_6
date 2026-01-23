import React from 'react';

function ApplicationGuide({ guide, cardName }) {
  if (!guide) return null;

  return (
    <div style={{ marginBottom: '40px' }}>
      <h2 style={{ fontSize: '28px', color: '#333', marginBottom: '20px' }}>
        📋 {cardName} 신청 가이드
      </h2>

      <div style={{
        background: '#f8f9fa',
        padding: '30px',
        borderRadius: '15px',
        marginBottom: '25px'
      }}>
        <div style={{ marginBottom: '30px' }}>
          <h3 style={{ fontSize: '20px', color: '#333', marginBottom: '20px' }}>
            📍 신청 절차
          </h3>

          {guide.steps.map((step) => (
            <div
              key={step.step}
              style={{
                background: 'white',
                padding: '20px',
                borderRadius: '10px',
                marginBottom: '15px',
                border: '2px solid #e0e0e0',
                display: 'flex',
                gap: '20px',
                alignItems: 'flex-start'
              }}
            >
              <div style={{
                minWidth: '40px',
                height: '40px',
                background: '#667eea',
                color: 'white',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '18px',
                fontWeight: '700'
              }}>
                {step.step}
              </div>

              <div style={{ flex: 1 }}>
                <h4 style={{ fontSize: '16px', fontWeight: '600', color: '#333', marginBottom: '8px' }}>
                  {step.title}
                </h4>
                <p style={{ fontSize: '14px', color: '#666', lineHeight: '1.6' }}>
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '15px',
          marginBottom: '25px'
        }}>
          <div style={{
            background: 'white',
            padding: '20px',
            borderRadius: '10px',
            textAlign: 'center'
          }}>
            <p style={{ fontSize: '14px', color: '#666', marginBottom: '8px' }}>
              ⏰ 예상 소요 기간
            </p>
            <p style={{ fontSize: '20px', fontWeight: '700', color: '#667eea' }}>
              {guide.expectedDays}
            </p>
          </div>

          <div style={{
            background: 'white',
            padding: '20px',
            borderRadius: '10px',
            textAlign: 'center'
          }}>
            <a
              href={guide.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-block',
                padding: '12px 30px',
                background: '#667eea',
                color: 'white',
                textDecoration: 'none',
                borderRadius: '8px',
                fontWeight: '600',
                transition: 'all 0.3s ease'
              }}
              onMouseOver={(e) => e.target.style.background = '#5568d3'}
              onMouseOut={(e) => e.target.style.background = '#667eea'}
            >
              🌐 공식 홈페이지 방문
            </a>
          </div>
        </div>

        <div style={{
          padding: '20px',
          background: '#fff3cd',
          borderRadius: '10px',
          border: '2px solid #ffc107'
        }}>
          <p style={{ fontSize: '14px', fontWeight: '600', color: '#856404', marginBottom: '8px' }}>
            ⚠️ 유의사항
          </p>
          <p style={{ fontSize: '14px', color: '#856404', lineHeight: '1.6' }}>
            {guide.note}
          </p>
        </div>
      </div>

      {/* 추가 안내 */}
      <div style={{
        background: '#e3f2fd',
        padding: '25px',
        borderRadius: '12px'
      }}>
        <h3 style={{ fontSize: '18px', color: '#1976d2', marginBottom: '15px' }}>
          💡 신청 전 체크리스트
        </h3>
        <ul style={{ paddingLeft: '20px', fontSize: '14px', color: '#1565c0', lineHeight: '1.8' }}>
          <li>본인 명의 휴대폰 또는 공인인증서 준비</li>
          <li>대학생의 경우 학생증 또는 재학증명서 준비</li>
          <li>체크카드는 연결할 계좌 확인</li>
          <li>신용카드는 신용점수 확인 (500점 이상 권장)</li>
          <li>모바일카드 vs 실물카드 선택 고민</li>
        </ul>
      </div>
    </div>
  );
}

export default ApplicationGuide;
