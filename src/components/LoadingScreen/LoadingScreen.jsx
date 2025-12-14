import React, { useEffect, useState } from 'react';
import './LoadingScreen.css';

const LoadingScreen = () => {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 2000);

        return () => clearTimeout(timer);
    }, []);

    if (!isLoading) return null;

    return (
        <div className="loading-screen">
            <div className="loader-content">
                <div className="loader-circle"></div>
                <h1 className="loader-name">Arun.N</h1>
                <p className="loader-title">Web Developer</p>
            </div>
        </div>
    );
};

export default LoadingScreen;
