import React from 'react';
import { useNavigate } from 'react-router-dom';
import { routes } from '../../routes';
// --- [삭제] 1. API 관련 훅과 컴포넌트를 삭제합니다. ---
// import api from '../../services/api';
// import { useLazyApi } from '../../hooks/useApi';
// import { TextInput, Button } from '../../components/atoms';

// --- [추가] 2. 새로 만든 SearchBar를 임포트합니다. ---
import { SearchBar } from '../../components/molecules';

const SearchPage = () => {
  // --- [삭제] 3. useState(query)는 SearchBar가 내부적으로 관리합니다. ---
  // const [query, setQuery] = useState('');
  
  // --- [추가] 4. 페이지 이동을 위한 navigate 훅을 사용합니다. ---
  const navigate = useNavigate();

  // --- [삭제] 5. API 호출 로직을 전부 삭제합니다. ---
  // const { data: searchResult, ... } = useLazyApi(...);

  // --- [수정] 6. handleSearch 로직을 '페이지 이동'으로 변경합니다. ---
  const handleSearch = (query) => {
    // 쿼리 파라미터(?q=...)를 포함하여 결과 페이지로 이동
    navigate(`${routes.SEARCH_RESULTS}?q=${encodeURIComponent(query)}`);
  };

  return (
    <div className="search-page">
      <h1>인재 검색</h1>
      <p>AI 기반 자연어 검색으로 원하는 인재를 찾아보세요.</p>
      
      {/* --- [수정] 7. 기존 form을 SearchBar 컴포넌트로 교체합니다. --- */}
      <SearchBar
        onSearch={handleSearch}
        placeholder="어떤 인재를 찾고 계세요?"
      />
      {/* --- [수정 끝] --- */}


      {/* --- [삭제] 8. 결과 표시는 SearchResultsPage.jsx로 이동했으므로 삭제합니다. --- */}
      {/* <div className="search-results-container"> ... </div> */}
    </div>
  );
};

export default SearchPage;