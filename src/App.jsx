import React, { useState } from 'react';
import UserTypeSelection from './components/UserTypeSelection';
import ExistingUserFlow from './components/ExistingUserFlow';
import NewUserFlow from './components/NewUserFlow';

function App() {
  const [userType, setUserType] = useState(null); // 'existing' or 'new'

  const handleReset = () => {
    setUserType(null);
  };

  return (
    <div className="container">
      <div className="header">
        <h1>💳 대학생 교통카드 추천</h1>
        <p>2025년 최신 K-패스·모두의 카드·기후동행카드 맞춤 추천</p>
      </div>

      <div className="content">
        {!userType && (
          <UserTypeSelection onSelect={setUserType} />
        )}

        {userType === 'existing' && (
          <ExistingUserFlow onReset={handleReset} />
        )}

        {userType === 'new' && (
          <NewUserFlow onReset={handleReset} />
        )}
      </div>
    </div>
  );
}

export default App;
