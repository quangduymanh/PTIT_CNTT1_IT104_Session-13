import React, { useState } from 'react';

function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [language, setLanguage] = useState<'english' | 'vietnamese'>('vietnamese');

  const appStyle: React.CSSProperties = {
    backgroundColor: theme === 'light' ? '#fff' : '#000',
    color: theme === 'light' ? '#000' : '#fff',
    padding: '20px',
    fontSize: '20px',
    border: theme === 'light' ? '1px solid #ccc' : 'none'
  };

  return (
    <div style={appStyle}>
      <p><b>Nền:</b> {theme === 'light' ? 'Sáng' : 'Tối'}</p>
      <p><b>Ngôn ngữ:</b> {language === 'english' ? 'English' : 'Tiếng Việt'}</p>

      {/* Nút đổi theme */}
      <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
        Đổi nền
      </button>

      {/* Nút đổi ngôn ngữ */}
      <button onClick={() => setLanguage(language === 'english' ? 'vietnamese' : 'english')} style={{ marginLeft: '10px' }}>
        Đổi ngôn ngữ
      </button>
    </div>
  );
}

export default App;
