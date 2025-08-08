import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import CCTVPreview from './components/cctv/CCTVPreview';
import ViolationList from './components/violations/ViolationList';
import CCTVDetail from './components/cctv/CCTVDetail';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';

const DashboardPage = () => (
  <>
    <CCTVPreview />
    <ViolationList />
  </>
);

const App = () => {
  return (
    <Router>
      <Routes>
        {/* Auth pages */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected pages */}
        <Route path="/" element={<Layout><DashboardPage /></Layout>} />
        <Route path="/cctv/:id" element={<Layout><CCTVDetail /></Layout>} />
      </Routes>
    </Router>
  );
};

export default App;
