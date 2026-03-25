// components/Projects.jsx
import './Projects.css';

const translations = {
  en: {
    title: 'Featured Projects',
    viewDetails: 'View Details',
  },
  rw: {
    title: "Imyirongo y'ibanze",
    viewDetails: 'Reba Byinshi',
  },
};

const projects = [
  {
    id: 1,
    titleEn: 'RESTful API with Go',
    titleRw: 'RESTful API na Go',
    tech: 'Go • MySQL • JWT • Redis',
    descEn:
      'Scalable REST API with authentication, rate limiting, and comprehensive documentation.',
    descRw:
      'REST API ikozwe na Go, ifite authentication, rate limiting, na documentation.',
    image: 'user.png',
  },
  {
    id: 2,
    titleEn: 'E-Commerce Backend',
    titleRw: 'E-Commerce Backend',
    tech: 'Express • MongoDB • Redis • Stripe',
    descEn:
      'Full-featured e-commerce platform with payment integration and real-time inventory.',
    descRw: 'Urubuga rwo kugurisha no kugura rukozwe na Express na MongoDB.',
    image: 'e-C.jpg',
  },
  {
    id: 3,
    titleEn: 'Task Management App',
    titleRw: 'Porogaramu yo Gucunga Imirimo',
    tech: 'Next.js • PostgreSQL • Tailwind • Prisma',
    descEn:
      'Modern task management with real-time updates and team collaboration features.',
    descRw: 'Gucunga imirimo ukoresheje Next.js na PostgreSQL.',
    image: 'task.png',
  },
  {
    id: 4,
    titleEn: 'AI Skin Disease Detection',
    titleRw: "Kumenya Indwara z'Uruhu ukoresheje AI",
    tech: 'Python • TensorFlow • OpenCV • Flask • CNN',
    descEn:
      'Deep learning model that detects skin conditions from images. Uses convolutional neural networks to identify various skin diseases including melanoma, eczema, psoriasis, and acne with 89% accuracy.',
    descRw:
      "Modeli yo kumenya indwara z'uruhu ikoresheje deep learning. Ikoresha convolutional neural networks kugirango imenye indwara nka melanoma, eczema, psoriasis, na acne ifite ubushobozi bwa 89%.",
    image: 'AI.png',
    features: [
      'Real-time skin disease detection from images',
      'Supports 8 different skin conditions',
      'Provides confidence scores and treatment suggestions',
      'Mobile-responsive web interface',
      'Medical disclaimer and consultation recommendations',
    ],
  },
];

const ProjectCard = ({ project, language, openGallery }) => {
  const title = language === 'en' ? project.titleEn : project.titleRw;
  const desc = language === 'en' ? project.descEn : project.descRw;
  const t = translations[language];

  const showDetails = () => {
    if (project.id === 4) {
      // For the skin disease project, show enhanced details
      const details = `📌 ${title}\n\n📝 ${desc}\n\n🔧 ${project.tech}\n\n✨ Features:\n${project.features.map((f) => `• ${f}`).join('\n')}\n\n⚠️ Note: This is for educational purposes only. Always consult a dermatologist for medical advice.`;
      alert(details);
    } else {
      alert(`📌 ${title}\n\n📝 ${desc}\n\n🔧 ${project.tech}`);
    }
  };

  return (
    <div className='project-card'>
      <div className='project-image' onClick={() => openGallery(project.image)}>
        <img src={project.image} alt={title} />
        <div className='image-overlay'>
          <i className='bi bi-zoom-in'></i>
        </div>
      </div>
      <div className='project-content'>
        <h3>{title}</h3>
        <p className='project-tech'>{project.tech}</p>
        <p className='project-desc'>{desc}</p>
        {project.id === 4 && <div className='project-badge'></div>}
        <button className='btn-details' onClick={showDetails}>
          {t.viewDetails} <i className='bi bi-arrow-right'></i>
        </button>
      </div>
    </div>
  );
};

const Projects = ({ language, openGallery }) => {
  const t = translations[language];

  return (
    <section id='projects' className='projects-section'>
      <div className='container-custom'>
        <h2 className='section-title'>{t.title}</h2>
        <div className='projects-grid'>
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              language={language}
              openGallery={openGallery}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
