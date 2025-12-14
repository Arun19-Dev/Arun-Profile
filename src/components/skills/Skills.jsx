import React from 'react';
import './Skills.css';

const skillsData = {
    frontend: [
        { name: 'React.js', level: 90, icon: 'fa-brands fa-react' },
        { name: 'JavaScript', level: 88, icon: 'fa-brands fa-js' },
        { name: 'HTML/CSS', level: 95, icon: 'fa-brands fa-html5' },
        { name: 'Bootstrap', level: 85, icon: 'fa-brands fa-bootstrap' },
    ],
    backend: [
        { name: 'Node.js', level: 85, icon: 'fa-brands fa-node' },
        { name: 'Express.js', level: 82, icon: 'fa-solid fa-server' },
        { name: 'MongoDB', level: 80, icon: 'fa-solid fa-database' },
        { name: 'REST APIs', level: 87, icon: 'fa-solid fa-code' },
    ],
    tools: [
        { name: 'Git/GitHub', level: 88, icon: 'fa-brands fa-github' },
        { name: 'VS Code', level: 92, icon: 'fa-solid fa-code' },
        { name: 'Postman', level: 80, icon: 'fa-solid fa-paper-plane' },
        { name: 'Gravity', level: 75, icon: 'fa-solid fa-g' },
    ]
};

const Skills = () => {
    return (
        <section className="skills container section" id="skills">
            <h2 className="section__title">Skills & Expertise</h2>

            <div className="skills__container grid">
                <div className="skills__category fade-in-up">
                    <div className="skills__header">
                        <i className="fa-solid fa-palette skills__header-icon"></i>
                        <h3 className="skills__category-title">Frontend Development</h3>
                    </div>
                    <div className="skills__list">
                        {skillsData.frontend.map((skill, index) => (
                            <div className="skill__item" key={index} style={{ animationDelay: `${index * 0.1}s` }}>
                                <div className="skill__info">
                                    <i className={skill.icon}></i>
                                    <span className="skill__name">{skill.name}</span>
                                    <span className="skill__level">{skill.level}%</span>
                                </div>
                                <div className="skill__bar">
                                    <div
                                        className="skill__progress skill__progress--frontend"
                                        style={{ width: `${skill.level}%` }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="skills__category fade-in-up" style={{ animationDelay: '0.2s' }}>
                    <div className="skills__header">
                        <i className="fa-solid fa-server skills__header-icon"></i>
                        <h3 className="skills__category-title">Backend Development</h3>
                    </div>
                    <div className="skills__list">
                        {skillsData.backend.map((skill, index) => (
                            <div className="skill__item" key={index} style={{ animationDelay: `${(index + 4) * 0.1}s` }}>
                                <div className="skill__info">
                                    <i className={skill.icon}></i>
                                    <span className="skill__name">{skill.name}</span>
                                    <span className="skill__level">{skill.level}%</span>
                                </div>
                                <div className="skill__bar">
                                    <div
                                        className="skill__progress skill__progress--backend"
                                        style={{ width: `${skill.level}%` }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="skills__category fade-in-up" style={{ animationDelay: '0.4s' }}>
                    <div className="skills__header">
                        <i className="fa-solid fa-toolbox skills__header-icon"></i>
                        <h3 className="skills__category-title">Tools & Technologies</h3>
                    </div>
                    <div className="skills__list">
                        {skillsData.tools.map((skill, index) => (
                            <div className="skill__item" key={index} style={{ animationDelay: `${(index + 8) * 0.1}s` }}>
                                <div className="skill__info">
                                    <i className={skill.icon}></i>
                                    <span className="skill__name">{skill.name}</span>
                                    <span className="skill__level">{skill.level}%</span>
                                </div>
                                <div className="skill__bar">
                                    <div
                                        className="skill__progress skill__progress--tools"
                                        style={{ width: `${skill.level}%` }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Skills;
