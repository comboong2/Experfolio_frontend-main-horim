import React from 'react';
import { BookmarkSection, NewSearchButton, SearchQueryIndicator } from '../molecules';
import '../../styles/components/CompanySidebar.css';

/**
 * 기업 회원용 고정 사이드바 (organism)
 */
const CompanySidebar = () => {
  // 즐겨찾기 테스트를 위한 임시 데이터
  const MOCK_TALENTS = [
    { id: 1, name: '인재1', avatarUrl: null },
    { id: 2, name: '인재2', avatarUrl: null },
  ];

  return (
    <aside className="company-sidebar">
      <h4>메뉴</h4>
      <NewSearchButton />
      <SearchQueryIndicator />
      <BookmarkSection talents={MOCK_TALENTS} />
    </aside>
  );
};

export default CompanySidebar;