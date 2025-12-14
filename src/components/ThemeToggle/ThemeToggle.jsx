import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import './ThemeToggle.css';

const ThemeToggle = () => {
    const { theme, toggleTheme } = useTheme();

    return (
        <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle theme"
        >
            <div className={`toggle-track ${theme === 'dark' ? 'dark' : 'light'}`}>
                <div className="toggle-thumb">
                    {theme === 'light' ? (
                        <i className="fa-solid fa-sun"></i>
                    ) : (
                        <i className="fa-solid fa-moon"></i>
                    )}
                </div>
            </div>
        </button>
    );
};

export default ThemeToggle;
