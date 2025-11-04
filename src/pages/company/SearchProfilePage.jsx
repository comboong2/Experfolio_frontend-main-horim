import React from 'react';
import { useParams } from 'react-router-dom';

/**
 * 인재 프로필 상세 페이지
 * (경로: /searchprofile/:id)
 */
const SearchProfilePage = () => {
  // URL 파라미터에서 :id 값을 가져옵니다.
  const { id } = useParams();

  // (추후 이 id를 사용하여 API를 호출합니다)

  return (
    <div className="search-profile-page" style={{ padding: '24px' }}>
      <h1>인재 프로필 상세</h1>
      <p>
        - (구현 예정) -
      </p>
      <p>
        요청된 인재 ID: <strong>{id}</strong>
      </p>
      {/*
        여기에 /api/v1/talent/{id} 같은 API를 호출하여
        상세 정보를 받아오는 로직을 추가하면 됩니다.
      */}
    </div>
  );
};

export default SearchProfilePage;