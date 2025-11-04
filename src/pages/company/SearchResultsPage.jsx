// --- [수정] 1. useState와 useMemo를 React에서 임포트합니다. ---
import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
// import api from '../../services/api';
// import { useApi } from '../../hooks/useApi';

// --- [수정] 2. SearchResultHeader를 organisms에서 임포트합니다. ---
import { SearchResultCard, SearchResultHeader } from '../../components/organisms';
import '../../styles/pages/SearchResultsPage.css';

// ... (MOCK_SEARCH_RESULT 데이터는 동일) ...
const MOCK_SEARCH_RESULT = {
  data: {
    totalResults: 8,
    searchTime: "0.42s",
    candidates: [
      { 
        userId: 1, 
        name: "김철수",
        school: "한국대학교",
        department: "소프트웨어학과",
        grade: "4.3/4.5",
        awards: "3회",
        matchScore: 0.92, 
        keywords: ['React', '리더십', 'AWS'], 
        matchReason: 'React, TypeScript, AWS 키워드와 일치하며 3회 이상의 수상 경력 및 리더 경험을 보유하고 있습니다.' 
      },
      { 
        userId: 2, 
        name: "이영희",
        school: "대한대학교",
        department: "컴퓨터공학과",
        grade: "4.1/4.5",
        awards: "1회",
        matchScore: 0.85, 
        keywords: ['React', 'TypeScript'], 
        matchReason: 'React, TypeScript 키워드와 일치합니다.' 
      },
      { 
        userId: 3, 
        name: "박지성",
        school: "민국대학교",
        department: "정보통신공학과",
        grade: "3.9/4.5",
        awards: "0회",
        matchScore: 0.78, 
        keywords: ['AWS', 'Java'], 
        matchReason: 'AWS 키워드와 일치합니다.' 
      },
      { userId: 4, name: "김태희", school: "OO대학교", department: "컴퓨터공학과", grade: "4.0/4.5", awards: "2회", matchScore: 0.75, keywords: ['React'], matchReason: 'React 키워드 일치' },
      { userId: 5, name: "송혜교", school: "OO대학교", department: "컴퓨터공학과", grade: "3.8/4.5", awards: "5회", matchScore: 0.72, keywords: ['리더십'], matchReason: '리더십 경험 보유' },
      { userId: 6, name: "전지현", school: "OO대학교", department: "컴퓨터공학과", grade: "3.7/4.5", awards: "1회", matchScore: 0.68, keywords: ['학점 3.5'], matchReason: '학점 3.5 이상' },
      { userId: 7, name: "손예진", school: "OO대학교", department: "컴퓨터공학과", grade: "4.2/4.5", awards: "3회", matchScore: 0.65, keywords: ['수상 3회'], matchReason: '수상 경력 3회' },
      { userId: 8, name: "현빈", school: "OO대학교", department: "컴퓨터공학과", grade: "3.5/4.5", awards: "0회", matchScore: 0.60, keywords: ['Java'], matchReason: 'Java 키워드 일치' },
    ]
  }
};

// ... (parseGrade, parseAwards 헬퍼 함수는 동일) ...
const parseGrade = (gradeStr) => parseFloat(gradeStr.split('/')[0]) || 0;
const parseAwards = (awardsStr) => parseInt(awardsStr.replace('회', '')) || 0;


const SearchResultsPage = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || "수상 경력 3회 이상..."; 

  // (API 호출 로직은 주석 처리된 상태)
  
  // 4. 정렬 상태 관리
  const [sortConfig, setSortConfig] = useState({ 
    key: 'matchScore', 
    direction: 'ascending' 
  });
  
  const searchResult = MOCK_SEARCH_RESULT;
  const loading = false;
  const error = null;

  // 5. 정렬 로직
  const sortedCandidates = useMemo(() => {
    // ... (정렬 로직은 제공해주신 코드가 정확합니다) ...
    if (!searchResult) return [];
    const sortableCandidates = searchResult.data.candidates.map(c => ({
      ...c,
      sortableGrade: parseGrade(c.grade),
      sortableAwards: parseAwards(c.awards)
    }));
    sortableCandidates.sort((a, b) => {
      let aValue, bValue;
      if (sortConfig.key === 'grade') {
        aValue = a.sortableGrade;
        bValue = b.sortableGrade;
      } else if (sortConfig.key === 'awards') {
        aValue = a.sortableAwards;
        bValue = b.sortableAwards;
      } else { 
        aValue = a.matchScore;
        bValue = b.matchScore;
      }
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

  // 6. 정렬 핸들러
  const handleSort = (key) => {
    // ... (정렬 핸들러 로직은 제공해주신 코드가 정확합니다) ...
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
      

      {searchResult && (
        <>
          <div className="search-summary">
            <p>
              <span className="query-highlight">"{query}"</span>에 대한 
              총 {searchResult.data.totalResults}명의 인재를 찾았습니다. 
            </p>
          </div>

          <SearchResultHeader 
            sortConfig={sortConfig} 
            onSort={handleSort} 
          />

          {/* --- [수정] 이 부분을 통째로 덮어쓰세요 --- */}
          <div className="search-results-list">
            {sortedCandidates.map((candidate) => (
              <SearchResultCard 
                key={candidate.userId} 
                candidate={candidate} 
              />
            ))}
          </div>
          {/* --- [수정 끝] --- */}

        </>
      )}
    </div>
  );
};

export default SearchResultsPage;