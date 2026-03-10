import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, Float, PerspectiveCamera } from '@react-three/drei';
import { motion } from 'framer-motion';

// Cyber Grid component
const CyberGrid = () => {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]}>
      <planeGeometry args={[100, 100, 20, 20]} />
      <meshBasicMaterial color="#00f3ff" wireframe opacity={0.1} transparent />
    </mesh>
  );
};

// Floating Cyber Cube component
const CyberCube = ({ position, color, scale }) => {
  const meshRef = useRef();
  
  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    meshRef.current.rotation.x = Math.sin(time / 2) * 0.5 + position[0];
    meshRef.current.rotation.y = Math.cos(time / 3) * 0.5 + position[1];
  });

  return (
    <Float speed={1.5} rotationIntensity={1} floatIntensity={2}>
      <mesh ref={meshRef} position={position} scale={scale}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial 
          color={color} 
          emissive={color}
          emissiveIntensity={0.5}
          wireframe={Math.random() > 0.5}
          opacity={0.8}
          transparent
        />
      </mesh>
    </Float>
  );
};

// Camera Controller for Mouse Parallax
const CameraController = () => {
  useFrame((state) => {
    // Smoothed mouse position (-1 to +1)
    const mouseX = (state.mouse.x * Math.PI) / 10;
    const mouseY = (state.mouse.y * Math.PI) / 10;

    // Gently move the camera based on mouse
    state.camera.position.x += (mouseX - state.camera.position.x) * 0.05;
    state.camera.position.y += (mouseY - state.camera.position.y) * 0.05;
    state.camera.lookAt(0, 0, 0);
  });
  return null;
};

const Hero = () => {
  return (
    <section id="hero" style={{ height: '100vh', position: 'relative', overflow: 'hidden' }}>
      {/* 3D Background */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}>
        <Canvas>
          <PerspectiveCamera makeDefault position={[0, 0, 10]} />
          <CameraController />
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} color="#00f3ff" />
          <pointLight position={[-10, -10, -10]} intensity={1} color="#bc13fe" />
          
          <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
          <CyberGrid />
          
          <CyberCube position={[4, 2, -5]} color="#00f3ff" scale={1.5} />
          <CyberCube position={[-5, -1, -3]} color="#bc13fe" scale={1} />
          <CyberCube position={[3, -3, -8]} color="#00f3ff" scale={2} />
          <CyberCube position={[-2, 3, -6]} color="#bc13fe" scale={0.8} />
        </Canvas>
      </div>

      {/* Hero Content */}
      <div style={{ 
        position: 'relative', 
        zIndex: 1, 
        height: '100%', 
        display: 'flex', 
        flexDirection: 'column', 
        justifyContent: 'center', 
        alignItems: 'center',
        textAlign: 'center',
        padding: '0 20px'
      }}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <h1 style={{ fontSize: 'clamp(2rem, 5vw, 4.5rem)', marginBottom: '1rem', textShadow: '0 0 10px rgba(0, 243, 255, 0.5)' }}>
            Hi, I'm <span className="text-gradient">Abhishek</span>
            <br />
            Ethical Hacker & Developer
          </h1>
          
          <h2 style={{ fontSize: 'clamp(1rem, 2vw, 1.5rem)', color: 'var(--color-text-muted)', marginBottom: '2rem' }}>
            BCA Student | Cybersecurity Enthusiast | Linux User
          </h2>

          <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
            <a href="#projects" className="neon-border glass" style={{ 
              padding: '12px 24px', 
              borderRadius: '8px', 
              color: 'var(--color-primary)',
              fontWeight: 'bold',
              letterSpacing: '1px'
            }}>
              View Projects
            </a>
            <a href="#contact" className="neon-border glass" style={{ 
              padding: '12px 24px', 
              borderRadius: '8px', 
              color: 'var(--color-secondary)',
              borderColor: 'var(--color-secondary)',
              fontWeight: 'bold',
              letterSpacing: '1px'
            }}>
              Contact Me
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
