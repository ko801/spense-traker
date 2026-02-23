import React from 'react';

function ThemeToggle({ darkMode, setDarkMode }) {
    return (
        <div style={{ textAlign: 'right', marginBottom: '10px' }}>
            <button onClick={() => setDarkMode(!darkMode)}>
                {darkMode ? '☀ ' : '🌙 '}
            </button>
        </div>
    );
}

export default ThemeToggle;