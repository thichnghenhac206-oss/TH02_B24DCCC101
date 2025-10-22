import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Routes, Route, Link } from 'react-router-dom';
import StudentDetail from './StudentDetail'; 


interface User {
  id: number;
  name: string;
  email: string;
}

const StudentsListApp: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get<User[]>('https://jsonplaceholder.typicode.com/users');
        setUsers(response.data);
      } catch (error) {
        console.error("Lỗi lấy danh sách sinh viên:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  if (loading) return <div>Đang tải danh sách sinh viên...</div>;

  return (
    <div>
      <h2>Bài 2: Ứng dụng Danh sách Sinh viên</h2>

      {/* Định tuyến nội bộ cho /students */}
      <Routes>
        {/* Route để hiển thị Chi tiết sinh viên (ID là tham số động) */}
        <Route path=":id" element={<StudentDetail />} /> 

        {/* Route Mặc định: Hiển thị Danh sách */}
        <Route path="/" element={
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
            {users.map((user) => (
              <div key={user.id} style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '5px' }}>
                <p><strong>Họ tên:</strong> {user.name}</p>
                <p><strong>Email:</strong> {user.email}</p>
                {/* Link dẫn đến trang chi tiết  */}
                <Link to={`${user.id}`} style={{ color: '#007bff', fontWeight: 'bold' }}>Xem chi tiết</Link>
              </div>
            ))}
          </div>
        } />
      </Routes>
    </div>
  );
};

export default StudentsListApp;