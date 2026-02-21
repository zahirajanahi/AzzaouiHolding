import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './layout/MainLayout';
import Home from './pages/Home';
import CompanyDetails from './pages/CompanyDetails';

function App() {
  return (
    <Router>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/filiale/:id" element={<CompanyDetails />} />
          <Route path="*" element={<div className="container py-40 text-center"><h1>404 Not Found</h1></div>} />
        </Routes>
      </MainLayout>
    </Router>
  );
}

export default App;
