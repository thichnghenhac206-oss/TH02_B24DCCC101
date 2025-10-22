import React, { useState } from 'react';
import axios from 'axios';
interface WeatherData {
  temp_C: string;
  weatherDesc: { value: string }[];
}

const WeatherApp: React.FC = () => {
  const [city, setCity] = useState<string>('');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const fetchWeather = async (cityName: string) => {
    if (!cityName) {
      setError('Vui lòng nhập tên thành phố.');
      setWeather(null);
      return;
    }
    
    setLoading(true);
    setError('');

    try {
      const url = `https://wttr.in/${cityName}?format=j1`;
      const response = await axios.get(url);
      const currentCondition = response.data.current_condition?.[0];

      if (currentCondition) {
        setWeather(currentCondition as WeatherData);
      } else {
        setError('Không tìm thấy dữ liệu thời tiết cho thành phố này.');
        setWeather(null);
      }

    } catch (err) {
      setError('Lỗi khi lấy dữ liệu thời tiết (Có thể thành phố không hợp lệ).');
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchWeather(city.trim().toLowerCase()); 
  };

  return (
    <div>
      <h2>Bài 1: Ứng dụng Thời tiết</h2>
      <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
        <input 
          type="text" 
          value={city} 
          onChange={(e) => setCity(e.target.value)} 
          placeholder="Nhập tên thành phố "
          required
          style={{ padding: '8px', marginRight: '10px' }}
        />
        <button type="submit" disabled={loading} style={{ padding: '8px 15px' }}>
          {loading ? 'Đang tải...' : 'Xem Thời tiết'}
        </button>
      </form>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {weather && (
        <div style={{ padding: '15px', border: '1px solid #007bff', borderRadius: '5px' }}>
          <h3>Thời tiết hiện tại tại {city.toUpperCase()}</h3>
          <p>Nhiệt độ: <strong>{weather.temp_C}°C</strong></p>
          {/* Lấy giá trị đầu tiên của mảng weatherDesc */}
          <p>Tình trạng: <strong>{weather.weatherDesc[0]?.value || 'Không rõ'}</strong></p>
        </div>
      )}
    </div>
  );
};

export default WeatherApp;