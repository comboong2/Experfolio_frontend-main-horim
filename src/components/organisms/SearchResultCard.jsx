import React, { useState } from 'react';
// --- [추가] 1. useNavigate, routes, Button을 임포트합니다. ---
import { useNavigate } from 'react-router-dom';
import { routes } from '../../routes';
import { KeywordTag, Button } from '../atoms';
import '../../styles/components/SearchResultCard.css';

const formatPercent = (decimal) => {
  return `${(decimal * 100).toFixed(0)}%`;
};
/**
 * 검색 결과 인재 카드 (organism)
 */
const SearchResultCard = ({ candidate }) => {
  const [isOpen, setIsOpen] = useState(false);
  // --- [추가] 2. 페이지 이동을 위한 navigate 훅 ---
  const navigate = useNavigate();

  const {
    userId, // userId가 필요합니다.
    name = "김OO", 
    school = "OO대학교", 
    department = "컴퓨터공학과", 
    grade = "4.1/4.5", 
    awards = "3회", 
    matchScore,
    keywords,
    matchReason
  } = candidate;

  const accuracy = formatPercent(matchScore);

  // --- [추가] 3. 프로필 조회 버튼 클릭 핸들러 ---
  const handleProfileView = (e) => {
    // [중요] 이벤트가 부모 <div>로 전파(버블링)되는 것을 막습니다.
    // 이것이 없으면 버튼 클릭 시 토글도 같이 실행됩니다.
    e.stopPropagation();
    
    // routes.js의 TALENT_DETAIL 경로로 이동
    navigate(routes.TALENT_DETAIL.replace(':id', userId));
  };


  return (
    <div className={`search-card ${isOpen ? 'open' : ''}`}>
      {/* --- [수정] 4. <button> -> <div>로 변경, onClick 추가 --- */}
      <div 
        className="search-card-summary"
        onClick={() => setIsOpen(!isOpen)} // 이제 이 div 전체가 토글 버튼입니다.
        role="button" // 접근성을 위해 role 추가
        aria-expanded={isOpen}
        tabIndex={0} // 키보드 포커스가 가능하도록
      >
        <img src="/icons/person-placeholder.svg" alt="" className="summary-icon" />
        <span className="summary-item name">{name}</span>
        <span className="summary-item school">{school}</span>
        <span className="summary-item dept">{department}</span>
        <span className="summary-item grade">{grade}</span>
        <span className="summary-item awards">{awards}</span>
        <span className="summary-item accuracy">{accuracy}</span>
        
        {/* --- [수정] 5. 화살표 <img>를 Button 컴포넌트로 교체 --- */}
        <div className="summary-button-wrapper">
          <Button 
            variant="black" 
            onClick={handleProfileView}
            className="summary-profile-button" // (CSS에서 크기 조절용)
          >
            프로필 조회
          </Button>
        </div>
      </div>

      {/* 4. 상세 정보 섹션 (이전 상태로 원상복구) */}
      {isOpen && (
        <div className="search-card-details">
          
          <div className="detail-accuracy-section">
            <span className="detail-label">정확도 {accuracy}</span>
            <div className="accuracy-bar-wrapper">
              <div 
                className="accuracy-bar-fill" 
                style={{ width: accuracy }} 
              />
            </div>
          </div>

          <div className="detail-keywords-section">
            <span className="detail-label">분석 근거</span>
            <div className="keywords-list">
              {keywords.map((kw, idx) => (
                <KeywordTag key={idx}>{kw}</KeywordTag>
              ))}
            </div>
          </div>

          <div className="detail-reason-section">
            <span className="detail-label">분석 근거 내용</span>
            <p className="reason-text">
              {matchReason}
            </p>
          </div>
          
          {/* --- [삭제] 6. 상세 정보 하단의 버튼은 삭제합니다. --- */}
          
        </div>
      )}
    </div>
  );
};

export default SearchResultCard;