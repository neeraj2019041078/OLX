import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Home from './Pages/Home';
import Dashboard from './Components/Dashboard';

const App = () => {
  const token=localStorage.getItem("token");
  return (
   <>
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
   </>
  )
}

export default App