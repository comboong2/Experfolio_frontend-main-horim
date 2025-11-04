import React from 'react';

import { CompanySidebar } from '../components/organisms';

const AuthenticatedLayout = ({ children, userRole }) => {


  return (
    <div className="authenticated-layout">
      <header className="auth-header">
        <div className="header-container">
          <div className="logo">
            <h1>Experfolio</h1>
          </div>
          <nav className="header-nav">
            <button className="nav-item">마이페이지</button>
            <button className="nav-item">로그아웃</button>
          </nav>
        </div>
      </header>
      
      <div className="layout-body">
        {userRole === 'COMPANY' ? (
          <CompanySidebar />
        ) : userRole === 'STUDENT' ? (
          <aside className="sidebar">
            <nav className="sidebar-nav">
              <a href="/portfolio" className="sidebar-item">포트폴리오</a>
              <a href="/portfolio/edit" className="sidebar-item">포트폴리오 수정</a>
              <a href="/profile" className="sidebar-item">개인 정보</a>
            </nav>
          </aside>
        ) : null}
        
        <main className="main-content">
          {children}
        </main>
      </div>
      
      <footer className="auth-footer">
        <div className="footer-container">
          <p>&copy; 2025 Experfolio. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default AuthenticatedLayout;