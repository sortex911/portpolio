import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const ProjectCard = ({ title, description, tech, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Tilt
        glareEnable={true}
        glareMaxOpacity={0.3}
        glareColor="#bc13fe"
        glarePosition="all"
        tiltMaxAngleX={10}
        tiltMaxAngleY={10}
        scale={1.02}
        transitionSpeed={1000}
        className="glass neon-border"
        style={{
          padding: '30px',
          borderRadius: '12px',
          height: '100%',
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        <div style={{ flex: 1 }}>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '15px', color: 'var(--color-primary)' }}>{title}</h3>
          <p style={{ color: 'var(--color-text-muted)', marginBottom: '20px', lineHeight: '1.6' }}>
            {description}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '20px' }}>
            {tech.map((t) => (
              <span key={t} style={{ 
                fontSize: '0.8rem', 
                color: 'var(--color-secondary)',
                background: 'rgba(188,19,254,0.1)',
                padding: '4px 10px',
                borderRadius: '20px',
                border: '1px solid rgba(188,19,254,0.3)'
              }}>
                {t}
              </span>
            ))}
          </div>
        </div>
        <div style={{ display: 'flex', gap: '15px', marginTop: 'auto' }}>
          <a href="#" className="text-gradient" style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.9rem' }}>
            <FaGithub /> Code
          </a>
          <a href="#" className="text-gradient" style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.9rem' }}>
            <FaExternalLinkAlt /> Live Demo
          </a>
        </div>
      </Tilt>
    </motion.div>
  );
};

const Projects = () => {
  const projects = [
    {
      title: 'Vulnerability Scanner Suite',
      description: 'An automated security scanner built in Python to detect and report common vulnerabilities like SQL Injection and XSS in web applications.',
      tech: ['Python', 'Bash', 'Networking']
    },
    {
      title: 'Secure Chat App',
      description: 'End-to-end encrypted messaging application using modern web technologies to ensure data privacy against man-in-the-middle attacks.',
      tech: ['React', 'Node.js', 'Cryptography']
    },
    {
      title: 'Network Traffic Analyzer',
      description: 'A tool for monitoring and summarizing packet flows within a network, utilizing custom deep packet inspection scripts.',
      tech: ['Python', 'Scapy', 'Linux']
    }
  ];

  return (
    <section id="projects" style={{
      minHeight: '100vh',
      padding: '100px 20px',
      position: 'relative'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '50px' }}
        >
          <h2 style={{ fontSize: '2.5rem' }}>
            <span className="text-gradient">Featured Projects</span>
          </h2>
          <p style={{ color: 'var(--color-text-muted)', marginTop: '10px' }}>Selected Cyber & Dev Work</p>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '30px'
        }}>
          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              index={index}
              {...project}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
