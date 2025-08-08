import React from 'react';
import Header from './Header';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <Header />
      <div className="space-y-6">
        {children}
      </div>
    </div>
  );
};

export default Layout;