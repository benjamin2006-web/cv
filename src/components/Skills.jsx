// components/Skills.jsx
import React, { useEffect, useRef } from 'react';
import './Skills.css';

const translations = {
  en: {
    title: 'Technical Skills',
    backend: 'Backend Development',
    database: 'Databases',
    frontend: 'Frontend & Mobile',
  },
  rw: {
    title: 'Ubumenyi bwihariye',
    backend: 'Gukora Backend',
    database: "Ububiko bw'amakuru",
    frontend: 'Frontend na Mobile',
  },
};

const skillsData = {
  backend: [
    { name: 'Go', level: 90 },
    { name: 'Express.js', level: 95 },
    { name: 'Fastify', level: 85 },
  ],
  database: [
    { name: 'MySQL', level: 90 },
    { name: 'MongoDB', level: 85 },
    { name: 'PostgreSQL', level: 80 },
  ],
  frontend: [
    { name: 'React / Next.js', level: 92 },
    { name: 'React Native', level: 80 },
    { name: 'Flutter', level: 75 },
  ],
};

const SkillCard = ({ icon, title, skills, language }) => {
  const progressRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const bar = entry.target;
            const width = bar.getAttribute('data-width');
            bar.style.width = width;
          }
        });
      },
      { threshold: 0.5 },
    );

    progressRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className='skill-card'>
      <i className={`bi ${icon} skill-icon`}></i>
      <h3>{title}</h3>
      {skills.map((skill, idx) => (
        <div key={skill.name} className='skill-item'>
          <div className='skill-header'>
            <span>{skill.name}</span>
            <span>{skill.level}%</span>
          </div>
          <div className='progress-bar-bg'>
            <div
              ref={(el) => (progressRefs.current[idx] = el)}
              className='progress-bar-fill'
              data-width={`${skill.level}%`}
              style={{ width: '0%' }}
            ></div>
          </div>
        </div>
      ))}
    </div>
  );
};

const Skills = ({ language }) => {
  const t = translations[language];
  const sectionRef = useRef(null);

  return (
    <section id='skills' className='skills-section' ref={sectionRef}>
      <div className='container-custom'>
        <h2 className='section-title'>{t.title}</h2>
        <div className='skills-grid'>
          <SkillCard
            icon='bi-gear'
            title={t.backend}
            skills={skillsData.backend}
            language={language}
          />
          <SkillCard
            icon='bi-database'
            title={t.database}
            skills={skillsData.database}
            language={language}
          />
          <SkillCard
            icon='bi-phone'
            title={t.frontend}
            skills={skillsData.frontend}
            language={language}
          />
        </div>
      </div>
    </section>
  );
};

export default Skills;
