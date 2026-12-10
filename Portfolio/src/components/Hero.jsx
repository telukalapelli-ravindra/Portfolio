import { Suspense, useRef, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Sphere, MeshDistortMaterial, Float, Stars } from '@react-three/drei';
import { motion } from 'framer-motion';
import * as THREE from 'three';
import { usePortfolio } from '../context/PortfolioContext';
import styles from './Hero.module.css';
import FloatingOrb from './3d/FloatingOrb';

function InteractiveHeroCore({ pointerRef, tapTimeRef }) {
  const coreRef = useRef();
  const matRef = useRef();
  const { size } = useThree();

  useFrame((state) => {
    if (!coreRef.current) return;
    const msSinceTap = performance.now() - tapTimeRef.current;
    const tapActive = msSinceTap >= 0 && msSinceTap < 700;
    const tapWave = tapActive ? Math.sin((msSinceTap / 700) * Math.PI) : 0;

    const responsiveScale = size.width <= 480 ? 0.78 : size.width <= 768 ? 0.88 : 1;
    coreRef.current.scale.setScalar(responsiveScale * (1 + tapWave * 0.12));

    const targetRotX = -pointerRef.current.y * 0.25;
    const targetRotY = pointerRef.current.x * 0.35 + tapWave * 0.4;
    coreRef.current.rotation.x = THREE.MathUtils.lerp(coreRef.current.rotation.x, targetRotX, 0.08);
    coreRef.current.rotation.y = THREE.MathUtils.lerp(coreRef.current.rotation.y, targetRotY, 0.08);

    if (matRef.current) {
      matRef.current.distort = THREE.MathUtils.lerp(matRef.current.distort, tapActive ? 0.7 : 0.45, 0.12);
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.4} floatIntensity={0.8}>
      <Sphere
        ref={coreRef}
        args={[1.4, 128, 128]}
        position={[0, 0, 0]}
        onPointerDown={(e) => {
          e.stopPropagation();
          tapTimeRef.current = performance.now();
        }}
      >
        <MeshDistortMaterial
          ref={matRef}
          color="#7c3aed"
          attach="material"
          distort={0.45}
          speed={2}
          roughness={0}
          metalness={0.1}
          transparent
          opacity={0.85}
        />
      </Sphere>
    </Float>
  );
}

function HeroScene({ pointerRef, tapTimeRef }) {
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[10, 10, 5]} intensity={1.2} color="#7c3aed" />
      <pointLight position={[-10, -10, -5]} intensity={0.8} color="#f43f5e" />
      <pointLight position={[0, 10, 0]} intensity={0.5} color="#06b6d4" />
      <hemisphereLight args={['#ffffff', '#222233', 0.8]} />
      <Stars radius={80} depth={50} count={3000} factor={4} fade speed={1} />
      <InteractiveHeroCore pointerRef={pointerRef} tapTimeRef={tapTimeRef} />
      <FloatingOrb position={[2.8, 1.2, -1.5]} color="#f43f5e" size={0.45} speed={1.5} distort={0.3} />
      <FloatingOrb position={[-2.6, -0.8, -2]} color="#06b6d4" size={0.35} speed={2.2} distort={0.5} />
      <FloatingOrb position={[1.5, -2, -1]} color="#a855f7" size={0.25} speed={1.8} distort={0.4} />
      <FloatingOrb position={[-1.8, 2, -0.5]} color="#7c3aed" size={0.2} speed={2.5} distort={0.6} />
      <OrbitControls enableZoom={false} enablePan={false} enableDamping dampingFactor={0.08} rotateSpeed={0.85} autoRotate autoRotateSpeed={0.6} maxPolarAngle={Math.PI / 1.8} minPolarAngle={Math.PI / 2.8} />
    </>
  );
}

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.3 } } };
const item = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } } };

export default function Hero() {
  const { profile, techStack } = usePortfolio();
  const pointerRef = useRef({ x: 0, y: 0 });
  const tapTimeRef = useRef(-10000);

  useEffect(() => {
    const updatePointer = (x, y) => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      pointerRef.current = {
        x: THREE.MathUtils.clamp((x / w) * 2 - 1, -1, 1),
        y: THREE.MathUtils.clamp(-((y / h) * 2 - 1), -1, 1),
      };
    };
    const onPointerMove = (e) => updatePointer(e.clientX, e.clientY);
    const onTouchMove = (e) => {
      const t = e.touches?.[0];
      if (t) updatePointer(t.clientX, t.clientY);
    };
    const onTouchStart = (e) => {
      if (e.target?.closest?.('#hero') && !e.target?.closest?.('a, button')) {
        const t = e.touches?.[0];
        if (t) updatePointer(t.clientX, t.clientY);
        tapTimeRef.current = performance.now();
      }
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchstart', onTouchStart);
    };
  }, []);

  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.canvas}>
        <Canvas camera={{ position: [0, 0, 5], fov: 60 }} gl={{ antialias: true, alpha: true }} dpr={[1, 2]}>
          <Suspense fallback={null}><HeroScene pointerRef={pointerRef} tapTimeRef={tapTimeRef} /></Suspense>
        </Canvas>
      </div>
      <div className={styles.gradientLeft} />
      <div className={styles.gradientRight} />
      <div className={styles.gradientBottom} />

      <motion.div className={styles.content} variants={container} initial="hidden" animate="show">
        {profile.availableForWork && (
          <motion.div className={styles.availableChip} variants={item}>
            <span className={styles.pulseDot} />
            Available for new projects
          </motion.div>
        )}
        <motion.h1 className={styles.headline} variants={item}>
          <span className={styles.greeting}>Hey, I'm</span>
          <br />
          <span className="gradient-text">{profile.name}</span>
        </motion.h1>
        <motion.p className={styles.title} variants={item}>{profile.title}</motion.p>
        <motion.p className={styles.tagline} variants={item}>{profile.tagline}</motion.p>
        <motion.div className={styles.ctas} variants={item}>
          <a href="#projects" className={styles.ctaPrimary} onClick={(e) => { e.preventDefault(); document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }); }}>
            View My Work
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </a>
        </motion.div>
        <motion.div className={styles.chipRow} variants={item}>
          {techStack.slice(0, 7).map((tech) => (
            <span key={tech} className={styles.chip}>{tech}</span>
          ))}
        </motion.div>
      </motion.div>

      <motion.div className={styles.scrollIndicator} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.6, duration: 0.6 }}>
        <div className={styles.scrollLine} />
        <span>Scroll</span>
      </motion.div>
    </section>
  );
}
