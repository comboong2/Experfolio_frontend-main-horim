import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// --- ▼ 1. Postman에서 받은 실제 데이터로 이 부분을 교체합니다. ▼ ---
const REAL_USER_INFO = {
    "userId": "8f49b2e7-bce9-45b0-94ba-65914f22c06c",
    "email": "user123@example.com",
    "name": "최호림",
    "phoneNumber": "010-1234-5678",
    // (중요) 백엔드(JOB_SEEKER)와 프론트(STUDENT) 역할 이름이 달라 강제 수정
    "role": "COMPANY", 
    "createdAt": "2025-11-01T21:54:36.412267"
};
const REAL_ACCESS_TOKEN = "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1c2VyMTIzQGV4YW1wbGUuY29tIiwicm9sZSI6IlJFQ1JVSVRFUiIsInVzZXJJZCI6IjhmNDliMmU3LWJjZTktNDViMC05NGJhLTY1OTE0ZjIyYzA2YyIsInRva2VuVHlwZSI6IkFDQ0VTUyIsImlhdCI6MTc2MjI3Mzc3NCwiZXhwIjoxNzYyMjc1NTc0fQ.OsiVX0RWO2OE7sNr6uUDuofSqBZFLWV8rL44LMPkEqQ";
// --- ▲ 교체 완료 ▲ ---


export const AuthProvider = ({ children }) => {
  // 2. 초기 상태를 'null'이나 'MOCK'이 아닌 실제 유저 정보로 설정
  const [user, setUser] = useState(REAL_USER_INFO); 
  const [loading, setLoading] = useState(false);

  // 3. (핵심) 앱 로드 시 localStorage에 실제 토큰과 유저 정보를 저장
  //    api.js가 이 'token'을 읽어 헤더에 사용합니다.
  useEffect(() => {
    localStorage.setItem('token', REAL_ACCESS_TOKEN);
    localStorage.setItem('userData', JSON.stringify(REAL_USER_INFO));
    setUser(REAL_USER_INFO); // 상태도 다시 한번 확인
  }, []); // 앱 실행 시 1회만

  const login = async (credentials) => {
    // (실제 로그인 기능 구현 시, 이 부분을 API 호출로 변경)
    try {
      const mockResponse = {
        user: REAL_USER_INFO,
        token: REAL_ACCESS_TOKEN
      };

      setUser(mockResponse.user);
      localStorage.setItem('token', mockResponse.token);
      localStorage.setItem('userData', JSON.stringify(mockResponse.user));
      
      return mockResponse;
    } catch (error) {
      throw new Error('로그인에 실패했습니다.');
    }
  };

  const logout = () => {
    setUser(null); 
    localStorage.removeItem('token');
    localStorage.removeItem('userData');
  };

  const updateUser = (userData) => {
    setUser(userData);
    localStorage.setItem('userData', JSON.stringify(userData));
  };

  // 4. isStudent가 "STUDENT"를 기준으로 판단
  const value = {
    user,
    loading,
    login,
    logout,
    updateUser,
    isAuthenticated: !!user,
    isCompany: user?.role === 'COMPANY',
    isStudent: user?.role === 'STUDENT'
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};