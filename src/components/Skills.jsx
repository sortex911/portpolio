import { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { gsap } from 'gsap';
import { SiKalilinux, SiPython, SiGnubash, SiJavascript, SiLinux } from 'react-icons/si';
import { FaNetworkWired, FaShieldAlt } from 'react-icons/fa';

const SkillBar = ({ skill, percentage, icon: Icon, delay }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div style={{ marginBottom: '20px' }} ref={ref}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Icon style={{ color: 'var(--color-primary)' }} />
          <span style={{ fontWeight: '500' }}>{skill}</span>
        </div>
        <span style={{ color: 'var(--color-primary)' }}>{percentage}%</span>
      </div>
      <div style={{ 
        height: '8px', 
        width: '100%', 
        background: 'rgba(255,255,255,0.05)', 
        borderRadius: '4px',
        overflow: 'hidden'
      }}>
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${percentage}%` } : { width: 0 }}
          transition={{ duration: 1.5, delay, ease: "easeOut" }}
          style={{
            height: '100%',
            background: 'var(--gradient-neon)',
            boxShadow: '0 0 10px rgba(188,19,254,0.5)',
            borderRadius: '4px'
          }}
        />
      </div>
    </div>
  );
};

const Skills = () => {
  const skillsData = [
    { name: 'Ethical Hacking', percent: 90, icon: FaShieldAlt },
    { name: 'Penetration Testing', percent: 85, icon: SiKalilinux },
    { name: 'Linux', percent: 95, icon: SiLinux },
    { name: 'Python', percent: 80, icon: SiPython },
    { name: 'Web Development', percent: 85, icon: SiJavascript },
    { name: 'Networking', percent: 75, icon: FaNetworkWired },
    { name: 'Cybersecurity Tools', percent: 88, icon: SiGnubash },
  ];

  return (
    <section id="skills" style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      padding: '100px 20px',
      position: 'relative'
    }}>
      <div style={{ maxWidth: '800px', margin: '0 auto', width: '100%' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '50px' }}
        >
          <h2 style={{ fontSize: '2.5rem' }}>
            <span className="text-gradient">Technical Arsenal</span>
          </h2>
          <p style={{ color: 'var(--color-text-muted)', marginTop: '10px' }}>Capabilities & Proficiency</p>
        </motion.div>

        <div className="glass neon-border" style={{ padding: '40px', borderRadius: '12px' }}>
          {skillsData.map((skill, index) => (
            <SkillBar 
              key={skill.name}
              skill={skill.name}
              percentage={skill.percent}
              icon={skill.icon}
              delay={0.2 * index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
