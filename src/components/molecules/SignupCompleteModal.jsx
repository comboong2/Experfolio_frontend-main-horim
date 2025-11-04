import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts';
import { routes } from '../../routes';
import { Button } from '../atoms';
import '../../styles/components/SignupCompleteModal.css';

/**
 * 회원가입 완료 모달 (molecule)
 * @param {boolean} isOpen - 모달의 표시 여부
 */
const SignupCompleteModal = ({ isOpen }) => {
  const navigate = useNavigate();
  // useAuth 훅을 통해 현재 로그인된 사용자 정보를 가져옵니다.
  const { user } = useAuth();

  const handleNavigate = () => {
    // 사용자의 역할(role)에 따라 다른 경로로 이동시킵니다.
    if (user?.role === 'STUDENT') {
      // 'job-seeker' (학생)은 포트폴리오 페이지로 이동
      navigate(routes.PORTFOLIO);
    } else if (user?.role === 'COMPANY') {
      // 'recruiter' (기업)은 인재 검색 페이지로 이동
      navigate(routes.SEARCH);
    } else {
      // 그 외의 경우 (혹은 user 정보가 없는 경우) 홈으로 이동
      navigate(routes.HOME);
    }
  };

  // isOpen이 false이면 아무것도 렌더링하지 않습니다.
  if (!isOpen) {
    return null;
  }

  return (
    // 모달 배경 (Backdrop)
    <div className="modal-backdrop">
      {/* 모달 본문 */}
      <div className="modal-content">
        
        
        <h2>회원가입 완료!</h2>
        <p>Experfolio의 회원이 되신 것을 환영합니다.</p>
        
        <Button 
          variant="black" 
          size="full" 
          onClick={handleNavigate}
        >
          홈화면으로 이동
        </Button>
      </div>
    </div>
  );
};

export default SignupCompleteModal;