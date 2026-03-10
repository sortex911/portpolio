import { motion } from 'framer-motion';
import Typewriter from 'typewriter-effect';

const About = () => {
  return (
    <section id="about" style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      padding: '100px 20px',
      position: 'relative',
      zIndex: 1
    }}>
      <div style={{
        maxWidth: '1000px',
        margin: '0 auto',
        width: '100%',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '40px'
      }}>
        
        {/* Terminal Window */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass neon-border"
          style={{
            borderRadius: '12px',
            overflow: 'hidden',
          }}
        >
          <div style={{
            background: 'rgba(0,0,0,0.8)',
            padding: '10px 15px',
            display: 'flex',
            gap: '8px',
            borderBottom: '1px solid rgba(255,255,255,0.1)'
          }}>
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ff5f56' }} />
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ffbd2e' }} />
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#27c93f' }} />
          </div>
          <div style={{
            padding: '20px',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.9rem',
            color: '#00f3ff',
            minHeight: '200px'
          }}>
            <Typewriter
              options={{
                delay: 40,
                cursor: '█'
              }}
              onInit={(typewriter) => {
                typewriter
                  .typeString('<span style="color: #bc13fe">root@abhishek</span>:<span style="color: #535bf2">~</span>$ whoami<br/>')
                  .pauseFor(500)
                  .typeString('abhishek_p_s<br/><br/>')
                  .pauseFor(500)
                  .typeString('<span style="color: #bc13fe">root@abhishek</span>:<span style="color: #535bf2">~</span>$ cat info.txt<br/>')
                  .pauseFor(500)
                  .typeString('Role: Ethical Hacker & Pentester<br/>')
                  .typeString('Education: BCA (University of Calicut)<br/>')
                  .typeString('Interests: Cybersecurity, Linux OS, Web Tech<br/><br/>')
                  .pauseFor(500)
                  .typeString('<span style="color: #bc13fe">root@abhishek</span>:<span style="color: #535bf2">~</span>$ ./hack_the_planet.sh █')
                  .start();
              }}
            />
          </div>
        </motion.div>

        {/* Info Grid */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{ display: 'flex', flexDirection: 'column', gap: '20px', justifyContent: 'center' }}
        >
          <h2 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>
            <span className="text-gradient">About Me</span>
          </h2>
          <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.8' }}>
            I am a BCA 2nd-year student at the University of Calicut with a deep passion for cybersecurity, Linux systems, and web technologies. 
            I built and configured my first Linux machine at an early age, which sparked my journey into ethical hacking.
          </p>
          <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.8' }}>
            Currently, I focus on penetration testing, security research, and developing secure applications. My goal is to discover vulnerabilities before they are exploited and make the web a safer place.
          </p>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginTop: '10px' }}>
            <div className="glass" style={{ padding: '15px', borderRadius: '8px', textAlign: 'center' }}>
              <span className="text-gradient" style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>BCA</span>
              <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>University of Calicut</div>
            </div>
            <div className="glass" style={{ padding: '15px', borderRadius: '8px', textAlign: 'center' }}>
              <span className="text-gradient" style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Pentester</span>
              <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Ethical Hacker</div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default About;
