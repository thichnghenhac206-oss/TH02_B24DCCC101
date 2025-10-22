import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';


interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  company: { name: string };
  address: { street: string, suite: string, city: string, zipcode: string };
}

const StudentDetail: React.FC = () => {

  const { id } = useParams<{ id: string }>(); 
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true);
    
        const response = await axios.get<User>(`https://jsonplaceholder.typicode.com/users/${id}`);
        setUser(response.data);
      } catch (error) {
        console.error("Lỗi lấy chi tiết sinh viên:", error);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [id]); 

  if (loading) return <div>Đang tải chi tiết sinh viên...</div>;
  if (!user) return <div>Không tìm thấy sinh viên có ID: {id}.</div>;

  return (
    <div style={{ border: '2px solid #007bff', padding: '20px', borderRadius: '8px' }}>
      <button onClick={() => navigate('/students')} style={{ marginBottom: '15px', padding: '8px 12px' }}>
        &lt; Quay lại Danh sách
      </button>
      
      <h3>Chi tiết Sinh viên: {user.name}</h3>
      <p><strong>Username:</strong> {user.username}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Điện thoại:</strong> {user.phone}</p>
      <p><strong>Trang web:</strong> {user.website}</p>
      <p><strong>Công ty:</strong> {user.company.name}</p>
      <p><strong>Địa chỉ:</strong> {user.address.suite}, {user.address.street}, {user.address.city}, {user.address.zipcode}</p>
    </div>
  );
};

export default StudentDetail;