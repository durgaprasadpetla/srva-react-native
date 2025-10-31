import React from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import BottomNavBar from './BottomNavBar';

interface MainLayoutProps {
  children: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <div className="flex h-screen bg-brand-bg font-sans">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-brand-bg p-4 sm:p-6 lg:p-8 pb-24 lg:pb-8">
          {children}
        </main>
        <BottomNavBar />
      </div>
    </div>
  );
};

export default MainLayout;