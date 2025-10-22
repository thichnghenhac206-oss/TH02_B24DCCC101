import React, { useState, useEffect } from 'react';
import axios from 'axios';


interface Article {
  id: number;
  title: string;
  summary: string;
  image_url: string;
  url: string; 
  publishedAt: string; 
}

const NewsApp: React.FC = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    const fetchNews = async () => {
      try {
        setLoading(true);
        const url = 'https://api.spaceflightnewsapi.net/v4/articles?limit=10';
        const response = await axios.get<{ results: Article[] }>(url); 
        setArticles(response.data.results);
      } catch (err) {
        setError('Lỗi khi lấy dữ liệu tin tức.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchNews();
  }, []);

  if (loading) return <div>Đang tải tin tức...</div>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;

  return (
    <div>
      <h2>Tin tức</h2>
      {/* Container cho tất cả các bài báo */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}> 
        {articles.map((article) => (
        
          <div 
            key={article.id} 
            style={{ 
              borderBottom: '1px solid #ddd', 
              paddingBottom: '20px', 
              overflow: 'auto' 
            }}
          >
            
            {/* 1. Tiêu đề */}
            <h3 style={{ margin: '0 0 10px 0' }}>{article.title}</h3>

            {/* 2. Ảnh (Sử dụng float: left) */}
            {article.image_url && (
              <img 
                src={article.image_url} 
                alt={article.title} 
                style={{ 
                  width: '300px', 
                  height: 'auto', 
                  objectFit: 'cover', 
                  float: 'left', 
                  marginRight: '20px',
                  marginBottom: '10px' 
                }} 
              />
            )}
            
            {/* 3. Mô tả (Text sẽ tự động bao quanh ảnh) */}
            <p style={{ margin: '0 0 10px 0', lineHeight: '1.5' }}>
              {article.summary}
            </p>

            {/* 4. Link Tin gốc */}
            <a 
              href={article.url} 
              target="_blank" 
              rel="noopener noreferrer" 
              style={{ 
                color: '#007bff', 
                textDecoration: 'none', 
                fontWeight: 'bold', 
                display: 'block',
                clear: 'left' 
              }}
            >
              Đọc thêm tại SpaceNews
            </a>
            
            {/* 5. Ngày đăng */}
            <p style={{ fontSize: '0.9em', color: '#666', marginTop: '5px', clear: 'left' }}>
              Ngày đăng: {new Date(article.publishedAt).toLocaleDateString()}
            </p>

          </div>
        ))}
      </div>
    </div>
  );
};

export default NewsApp;