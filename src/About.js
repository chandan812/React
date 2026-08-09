import { useContext } from 'react';
import { ThemeContext } from './ThemeContext';

function About() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div style={{
      textAlign: 'center',
      marginTop: '50px',
      backgroundColor: theme === 'light' ? 'white' : '#333',
      color: theme === 'light' ? 'black' : 'white',
      minHeight: '100vh'
    }}>
      <h1>About Page 👤</h1>
      <p>Current Theme: {theme}</p>
      <button onClick={toggleTheme} style={{ padding: '8px 16px', cursor: 'pointer' }}>
        Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
      </button>
    </div>
  );
}

export default About;
