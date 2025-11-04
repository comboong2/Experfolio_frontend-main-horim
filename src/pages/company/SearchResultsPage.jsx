// --- [수정] 1. useEffect, useState, useMemo 임포트 ---
import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
// --- [추가] 2. api 서비스 임포트 ---
import api from '../../services/api';

import { SearchResultCard, SearchResultHeader } from '../../components/organisms';
import '../../styles/pages/SearchResultsPage.css';

// --- [삭제] 3. 헬퍼 함수 (parseGrade, parseAwards)를 제거합니다. ---
// const parseGrade = (gradeStr) => parseFloat(gradeStr?.split('/')[0]) || 0;
// const parseAwards = (awardsStr) => parseInt(awardsStr?.replace('회', '')) || 0;


const SearchResultsPage = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q'); 

  // API 호출을 위한 상태
  const [searchResult, setSearchResult] = useState(null); 
  const [loading, setLoading] = useState(true); 
  const [error, setError] = useState(null); 
  
  // 정렬 상태 관리 (기본값: 정확도 높은 순)
  const [sortConfig, setSortConfig] = useState({ 
    key: 'matchScore', 
    direction: 'descending'
  });
  
  // API 호출 로직 (useEffect)
  useEffect(() => {
    if (!query) {
      setLoading(false);
      setError('검색어가 없습니다.');
      return;
    }

    const fetchResults = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await api.post('/v1/search', { query });
        setSearchResult(response.data); 
        
      } catch (err) {
        setError(err.message || '검색 중 오류가 발생했습니다.');
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, [query]); 
  
  // --- [수정] 4. 정렬 로직 (useMemo) ---
  const sortedCandidates = useMemo(() => {
    if (!searchResult?.candidates) return [];
    
    // 헬퍼 함수가 필요 없으므로 바로 sort (원본 배열 수정을 피하기 위해 [...])
    const sortableCandidates = [...searchResult.candidates]; 
    
    sortableCandidates.sort((a, b) => {
      // API 응답에 userInfo가 없을 경우를 대비 (안전한 접근)
      const aInfo = a.userInfo || {};
      const bInfo = b.userInfo || {};

      let aValue, bValue;

      if (sortConfig.key === 'grade') {
        // 'grade' (성적) 키는 이제 'gpa'를 사용합니다.
        aValue = aInfo.gpa || 0;
        bValue = bInfo.gpa || 0;
      } else if (sortConfig.key === 'awards') {
        // 'awards' (수상이력) 키는 이제 'awardsCount'를 사용합니다.
        aValue = aInfo.awardsCount || 0;
        bValue = bInfo.awardsCount || 0;
      } else { 
        // 기본값: 'matchScore'
        aValue = a.matchScore || 0;
        bValue = b.matchScore || 0;
      }

      // (정렬 알고리즘은 동일)
      if (aValue < bValue) {
        return sortConfig.direction === 'ascending' ? -1 : 1;
      }
      if (aValue > bValue) {
        return sortConfig.direction === 'ascending' ? 1 : -1;
      }
      return 0;
    });
    return sortableCandidates;
  }, [searchResult, sortConfig]); 
  // --- [수정 끝] ---

  // 정렬 핸들러
  const handleSort = (key) => {
    setSortConfig(currentConfig => {
      const direction = currentConfig.key === key && currentConfig.direction === 'ascending'
        ? 'descending'
        : 'ascending';
      return { key, direction };
    });
  };

  return (
    <div className="search-results-page">
      <h1>검색 결과</h1>
      
      {loading && <p>AI 인재를 검색 중입니다...</p>}
      {error && <p style={{ color: 'var(--color-error)' }}>{error}</p>}
      
      {searchResult && !loading && (
        <>
          <div className="search-summary">
            <p>
              <span className="query-highlight">"{query}"</span>에 대한 
              총 {searchResult.totalResults}명의 인재를 찾았습니다.
              (검색 시간: {searchResult.searchTime})
            </p>
          </div>

          <SearchResultHeader 
            sortConfig={sortConfig} 
            onSort={handleSort} 
          />

          <div className="search-results-list">
            {sortedCandidates.map((candidate) => (
              <SearchResultCard 
                key={candidate.userId} 
                candidate={candidate} 
              />
            ))}
          </div>
          
          {sortedCandidates.length === 0 && (
            <p>"{query}"에 대한 검색 결과가 없습니다.</p>
          )}
        </>
      )}
    </div>
  );
};

export default SearchResultsPage;