import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
// Đã sửa: Thêm .tsx cho tất cả các imports component
import WeatherApp from './components/WeatherApp.tsx';
// Đã sửa: Đổi StudentsListApp thành StudentListApp VÀ thêm .tsx
import StudentsListApp from './components/StudentListApp.tsx'; 
import NewsApp from './components/NewsApp.tsx';
// Import file CSS nếu có, hoặc dùng inline style
import './App.css'; 

function App() {
  return (
    <div className="container" style={{ padding: '20px' }}>
      <h1>Bài Thực Hành 02</h1>
      <nav style={{ padding: '10px 0', borderBottom: '2px solid #ddd', marginBottom: '20px' }}>
        {/* Link điều hướng */}
        <Link to="/" style={{ marginRight: '15px' }}>Bài 1: Thời tiết</Link> |{' '}
        <Link to="/students" style={{ marginRight: '15px' }}>Bài 2: Sinh viên</Link> |{' '}
        <Link to="/news">Bài 3: Tin tức</Link>
      </nav>

      <div>
        {/* Định nghĩa Routes */}
        <Routes>
          {/* Trang chủ: Bài 1 Thời tiết */}
          <Route path="/" element={<WeatherApp />} />
          
          {/* Bài 2: Dùng /* để chứa nested routes (chi tiết sinh viên) */}
          {/* Component StudentListApp đã được sửa tên file */}
          <Route path="/students/*" element={<StudentsListApp />} /> 
          
          {/* Bài 3: Tin tức */}
          <Route path="/news" element={<NewsApp />} />
          
          {/* 404 Not Found */}
          <Route path="*" element={<h2>404 - Trang không tồn tại</h2>} />
        </Routes>
      </div>
    </div>
  );
}

export default App;