import { useState } from 'react';
import FloorSection from './FloorSection';
import FloorPage  from './FlooPage';
import HomePage from './HomePage';
import { Routes } from 'react-router-dom';
import { Route } from 'react-router-dom';
import AllReports from './AllReports';
import './App.css';

function App() {
  const floors = Array.from({ length: 34 - 18 + 1 }, (_, i) => i + 18);

  return (

    <div>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/floor/:floorNumber" element={<FloorPage />} />
        <Route path="/reports" element={<AllReports />} />
      </Routes>
    </div>
 
  );
}

export default App;