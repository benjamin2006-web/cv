// components/Hero.jsx
import './Hero.css';

const translations = {
  en: {
    subtitle: 'Software Developer | A2 Degree',
    description:
      'Passionate about building scalable applications with modern technologies. Specialized in backend development with Go, Express, and Fastify.',
    hire: 'Hire Me',
    viewWork: 'View Work',
  },
  rw: {
    subtitle: 'Umuhanga mu gukora software | A2 Degree',
    description:
      'Nkunda gukora porogaramu zikoresha tekinoloji zigezweho. Ndaboboka mu gukora backend ukoresheje Go, Express, na Fastify.',
    hire: 'Nkoreshe',
    viewWork: 'Reba Imirimo',
  },
};

const Hero = ({ language }) => {
  const t = translations[language];

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id='home' className='hero-section'>
      <div className='container-custom'>
        <div className='hero-grid'>
          <div className='hero-content fade-up'>
            <h1 className='hero-title'>Benjamin Sibomana</h1>
            <p className='hero-subtitle'>
              <i className='bi bi-arrow-right-circle'></i>
              {t.subtitle}
            </p>
            <p className='hero-description'>{t.description}</p>
            <div className='hero-buttons'>
              <button
                className='btn-primary-custom'
                onClick={() => scrollToSection('contact')}
              >
                <i className='bi bi-envelope'></i>
                {t.hire}
              </button>
              <button
                className='btn-outline-custom'
                onClick={() => scrollToSection('projects')}
              >
                <i className='bi bi-eye'></i>
                {t.viewWork}
              </button>
            </div>
          </div>
          <div
            className='hero-image fade-up'
            style={{ animationDelay: '0.2s' }}
          >
            <div className='image-wrapper'>
              <img
                src='/profile.png'
                alt='Benjamin Sibomana'
                className='profile-img'
              />
              <div className='floating-badge'>
                <i className='bi bi-code-slash'></i>
                <span>4+ Projects</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
