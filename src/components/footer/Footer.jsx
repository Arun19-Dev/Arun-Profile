import React from 'react';
import './Footer.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="footer__container container">
                <div className="footer__content">
                    <div className="footer__brand">
                        <h3 className="footer__name gradient-text">Arun.N</h3>
                        <p className="footer__description">
                            Full Stack Developer specializing in creating beautiful and functional web experiences
                        </p>
                    </div>

                    <div className="footer__social">
                        <h4 className="footer__title">Connect With Me</h4>
                        <div className="footer__social-links">
                            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="footer__social-link">
                                <i className="fa-brands fa-github"></i>
                            </a>
                            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="footer__social-link">
                                <i className="fa-brands fa-linkedin"></i>
                            </a>
                            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="footer__social-link">
                                <i className="fa-brands fa-twitter"></i>
                            </a>
                            <a href="mailto:your.email@example.com" className="footer__social-link">
                                <i className="fa-solid fa-envelope"></i>
                            </a>
                        </div>
                    </div>
                </div>

                <div className="footer__bottom">
                    <p className="footer__copy">
                        © {currentYear} Arun.N. All rights reserved. Built with <span className="footer__heart">❤️</span> and React
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
