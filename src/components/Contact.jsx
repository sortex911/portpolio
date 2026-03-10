import { motion } from 'framer-motion';
import { FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa';

const Contact = () => {
  return (
    <section id="contact" style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '100px 20px 20px 20px',
      position: 'relative'
    }}>
      <div style={{ maxWidth: '600px', width: '100%', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass neon-border"
          style={{ padding: '40px', borderRadius: '12px', textAlign: 'center' }}
        >
          <h2 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>
            <span className="text-gradient">Initiate Connection</span>
          </h2>
          <p style={{ color: 'var(--color-text-muted)', marginBottom: '30px' }}>
            Ready to secure your systems or collaborate on a project?
          </p>

          <form style={{ display: 'flex', flexDirection: 'column', gap: '20px' }} onSubmit={(e) => e.preventDefault()}>
            <input 
              type="text" 
              placeholder="System Name (Your Name)" 
              required
              className="glass"
              style={{
                padding: '15px',
                borderRadius: '8px',
                border: '1px solid rgba(0, 243, 255, 0.2)',
                color: 'var(--color-text)',
                outline: 'none',
                background: 'rgba(0,0,0,0.5)'
              }}
            />
            <input 
              type="email" 
              placeholder="Return Address (Your Email)" 
              required
              className="glass"
              style={{
                padding: '15px',
                borderRadius: '8px',
                border: '1px solid rgba(0, 243, 255, 0.2)',
                color: 'var(--color-text)',
                outline: 'none',
                background: 'rgba(0,0,0,0.5)'
              }}
            />
            <textarea 
              placeholder="Encrypted Message..." 
              required
              rows={5}
              className="glass"
              style={{
                padding: '15px',
                borderRadius: '8px',
                border: '1px solid rgba(0, 243, 255, 0.2)',
                color: 'var(--color-text)',
                outline: 'none',
                resize: 'none',
                background: 'rgba(0,0,0,0.5)'
              }}
            />
            <button type="submit" className="neon-border" style={{
              padding: '15px',
              background: 'var(--gradient-neon)',
              color: 'black',
              fontWeight: 'bold',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              marginTop: '10px'
            }}>
              Transmit
            </button>
          </form>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '40px' }}>
            <a href="https://www.linkedin.com/in/abhishek-ps-52007336b" target="_blank" rel="noreferrer" style={{ fontSize: '2rem', color: 'var(--color-primary)' }}>
              <FaLinkedin />
            </a>
            <a href="https://github.com/sortex911" target="_blank" rel="noreferrer" style={{ fontSize: '2rem', color: 'var(--color-text)' }}>
              <FaGithub />
            </a>
            <a href="mailto:contact@abhishek.com" style={{ fontSize: '2rem', color: 'var(--color-secondary)' }}>
              <FaEnvelope />
            </a>
          </div>
        </motion.div>
      </div>

      <footer style={{
        marginTop: 'auto',
        padding: '20px 0',
        width: '100%',
        textAlign: 'center',
        borderTop: '1px solid rgba(0, 243, 255, 0.1)',
        color: 'var(--color-text-muted)'
      }}>
        <p>© 2026 Abhishek P S &ndash; Ethical Hacker Portfolio</p>
      </footer>
    </section>
  );
};

export default Contact;
