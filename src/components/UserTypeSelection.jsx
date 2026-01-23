import React from 'react';

function UserTypeSelection({ onSelect }) {
  return (
    <div style={{ padding: '40px 0' }}>
      <h2 style={{ 
        fontSize: '28px', 
        color: '#333', 
        textAlign: 'center',
        marginBottom: '40px' 
      }}>
        어떤 서비스를 이용하시겠어요?
      </h2>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '30px',
        maxWidth: '800px',
        margin: '0 auto'
      }}>
        {/* K패스/기후동행카드 이용자 */}
        <div
          onClick={() => onSelect('existing')}
          style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            padding: '40px 30px',
            borderRadius: '20px',
            color: 'white',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            boxShadow: '0 10px 30px rgba(102, 126, 234, 0.3)',
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = 'translateY(-5px)';
            e.currentTarget.style.boxShadow = '0 15px 40px rgba(102, 126, 234, 0.4)';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 10px 30px rgba(102, 126, 234, 0.3)';
          }}
        >
          <div style={{ fontSize: '48px', textAlign: 'center', marginBottom: '20px' }}>
            🎫
          </div>
          <h3 style={{ 
            fontSize: '22px', 
            fontWeight: '700',
            marginBottom: '15px',
            textAlign: 'center'
          }}>
            K패스 이용자 및<br/>기후동행카드 이용자
          </h3>
          <p style={{ 
            fontSize: '15px', 
            opacity: 0.95,
            textAlign: 'center',
            lineHeight: '1.6'
          }}>
            현재 K패스나 기후동행카드를<br/>
            사용 중이시라면 클릭하세요
          </p>
          <div style={{
            marginTop: '20px',
            padding: '12px',
            background: 'rgba(255,255,255,0.2)',
            borderRadius: '10px',
            textAlign: 'center',
            fontSize: '14px'
          }}>
            ✨ 모두의 카드와 비교 분석
          </div>
        </div>

        {/* 할인형교통카드 비이용자 */}
        <div
          onClick={() => onSelect('new')}
          style={{
            background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            padding: '40px 30px',
            borderRadius: '20px',
            color: 'white',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            boxShadow: '0 10px 30px rgba(245, 87, 108, 0.3)',
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = 'translateY(-5px)';
            e.currentTarget.style.boxShadow = '0 15px 40px rgba(245, 87, 108, 0.4)';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 10px 30px rgba(245, 87, 108, 0.3)';
          }}
        >
          <div style={{ fontSize: '48px', textAlign: 'center', marginBottom: '20px' }}>
            💳
          </div>
          <h3 style={{ 
            fontSize: '22px', 
            fontWeight: '700',
            marginBottom: '15px',
            textAlign: 'center'
          }}>
            할인형교통카드<br/>비이용자
          </h3>
          <p style={{ 
            fontSize: '15px', 
            opacity: 0.95,
            textAlign: 'center',
            lineHeight: '1.6'
          }}>
            일반 체크/신용카드를<br/>
            교통카드로 사용 중이시라면 클릭하세요
          </p>
          <div style={{
            marginTop: '20px',
            padding: '12px',
            background: 'rgba(255,255,255,0.2)',
            borderRadius: '10px',
            textAlign: 'center',
            fontSize: '14px'
          }}>
            🔍 카드 분석으로 최적 추천
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserTypeSelection;
