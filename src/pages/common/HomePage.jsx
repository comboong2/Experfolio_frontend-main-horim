import React, { useState } from 'react'; // 1. useState 임포트
// 2. Button과 새로 만든 모달 임포트
import { Button } from '../../components/atoms';
import { SignupCompleteModal } from '../../components/molecules';

const HomePage = () => {
  // 3. 모달 표시 여부를 위한 state 생성
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <> {/* 4. 프래그먼트(<>)로 감싸기 */}
      <div className="home-page">
        <div className="hero-section">
          <h1>AI 기반 채용 플랫폼</h1>
          <p>학생과 기업을 연결하는 스마트한 채용 솔루션</p>
          <div className="cta-buttons">
            <a href="/signup/student" className="btn btn-black">학생 회원가입</a>
            <a href="/signup/company" className="btn btn-trans">기업 회원가입</a>
          </div>
          
          {/* --- [추가] 모달 테스트용 임시 버튼 --- */}
          <div style={{ marginTop: '40px' }}>
            <Button 
              variant="trans" 
              onClick={() => setIsModalOpen(true)}
            >
              (임시) 회원가입 완료 모달 테스트
            </Button>
          </div>
          {/* --- [추가 끝] --- */}
          
        </div>
      </div>
      
      {/* --- [추가] 모달 렌더링 --- */}
      {/* isOpen이 true가 되면 모달이 나타납니다. */}
      <SignupCompleteModal isOpen={isModalOpen} />
    </>
  );
};

export default HomePage;