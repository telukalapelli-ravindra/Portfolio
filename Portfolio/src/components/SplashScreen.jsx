import { useRef, useEffect, useState, useContext } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Float, Stars, Torus } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import * as THREE from 'three';
import styles from './SplashScreen.module.css';
import { usePortfolio } from '../context/PortfolioContext';

/* ── Cursor-tracking 3D Avatar ── */
function CursorAvatar({ mousePos }) {
  const groupRef = useRef();
  const leftPupilRef = useRef();
  const rightPupilRef = useRef();

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;

    // Gentle idle breathing
    groupRef.current.scale.setScalar(1 + Math.sin(t * 1.2) * 0.012);

    // Map mouse [-1,1] → head tilt/turn
    const targetX = -mousePos.current.y * 0.35;
    const targetY = mousePos.current.x * 0.45;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, 0.06);
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, 0.06);

    // Eyes / pupils look toward cursor: X tracks X, Y tracks Y
    const pupilTargetX = mousePos.current.x * 0.045;
    const pupilTargetY = mousePos.current.y * 0.045;

    if (leftPupilRef.current) {
      leftPupilRef.current.position.x = THREE.MathUtils.lerp(leftPupilRef.current.position.x, pupilTargetX, 0.1);
      leftPupilRef.current.position.y = THREE.MathUtils.lerp(leftPupilRef.current.position.y, pupilTargetY, 0.1);
    }
    if (rightPupilRef.current) {
      rightPupilRef.current.position.x = THREE.MathUtils.lerp(rightPupilRef.current.position.x, pupilTargetX, 0.1);
      rightPupilRef.current.position.y = THREE.MathUtils.lerp(rightPupilRef.current.position.y, pupilTargetY, 0.1);
    }
  });

  return (
    <group ref={groupRef} position={[0, 0.4, 0]}>
      {/* Head / Main orb */}
      <Sphere args={[1, 128, 128]}>
        <MeshDistortMaterial
          color="#7c3aed"
          distort={0.18}
          speed={1.5}
          roughness={0.05}
          metalness={0.15}
          transparent
          opacity={0.92}
        />
      </Sphere>

      {/* Visor highlight */}
      <Sphere args={[1.01, 64, 64]} position={[0, 0.05, 0]}>
        <meshStandardMaterial color="#ffffff" transparent opacity={0.06} roughness={0} metalness={1} />
      </Sphere>

      {/* Left eye */}
      <group position={[-0.28, 0.14, 0.92]}>
        {/* Eye white */}
        <Sphere args={[0.13, 32, 32]}>
          <meshStandardMaterial color="#ffffff" roughness={0.1} />
        </Sphere>
        {/* Moving pupil group */}
        <group ref={leftPupilRef} position={[0, 0, 0.08]}>
          {/* Pupil */}
          <Sphere args={[0.065, 32, 32]}>
            <meshStandardMaterial color="#0b1c30" roughness={0} metalness={0.4} />
          </Sphere>
          {/* Pupil highlight */}
          <Sphere args={[0.022, 16, 16]} position={[0.02, 0.025, 0.045]}>
            <meshStandardMaterial color="#ffffff" />
          </Sphere>
        </group>
      </group>

      {/* Right eye */}
      <group position={[0.28, 0.14, 0.92]}>
        {/* Eye white */}
        <Sphere args={[0.13, 32, 32]}>
          <meshStandardMaterial color="#ffffff" roughness={0.1} />
        </Sphere>
        {/* Moving pupil group */}
        <group ref={rightPupilRef} position={[0, 0, 0.08]}>
          {/* Pupil */}
          <Sphere args={[0.065, 32, 32]}>
            <meshStandardMaterial color="#0b1c30" roughness={0} metalness={0.4} />
          </Sphere>
          {/* Pupil highlight */}
          <Sphere args={[0.022, 16, 16]} position={[0.02, 0.025, 0.045]}>
            <meshStandardMaterial color="#ffffff" />
          </Sphere>
        </group>
      </group>

      {/* Smile arc */}
      <Torus args={[0.22, 0.025, 16, 32, Math.PI]} position={[0, -0.18, 0.95]} rotation={[0, 0, Math.PI]}>
        <meshStandardMaterial color="#f43f5e" roughness={0} metalness={0.3} />
      </Torus>

      {/* Orbiting rings */}
      <Float speed={2} floatIntensity={0.1}>
        <Torus args={[1.55, 0.03, 16, 100]} rotation={[Math.PI / 3, 0.3, 0]}>
          <meshStandardMaterial color="#f43f5e" roughness={0} metalness={0.6} transparent opacity={0.65} />
        </Torus>
      </Float>
      <Float speed={1.4} floatIntensity={0.08}>
        <Torus args={[1.85, 0.02, 16, 100]} rotation={[Math.PI / 5, Math.PI / 3, 0.5]}>
          <meshStandardMaterial color="#06b6d4" roughness={0} metalness={0.6} transparent opacity={0.5} />
        </Torus>
      </Float>

      {/* Floating particle dots */}
      {[...Array(8)].map((_, i) => {
        const angle = (i / 8) * Math.PI * 2;
        return (
          <Sphere key={i} args={[0.04, 16, 16]} position={[
            Math.cos(angle) * 1.4,
            Math.sin(angle * 0.5) * 0.6,
            Math.sin(angle) * 1.2,
          ]}>
            <meshStandardMaterial
              color={i % 2 === 0 ? '#7c3aed' : '#f43f5e'}
              emissive={i % 2 === 0 ? '#7c3aed' : '#f43f5e'}
              emissiveIntensity={0.8}
            />
          </Sphere>
        );
      })}
    </group>
  );
}

function SplashScene({ mousePos, showAvatar }) {
  return (
    <>
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 5, 5]} intensity={0.8} color="#fff" />
      <pointLight position={[-4, 3, 3]} intensity={2} color="#7c3aed" distance={12} />
      <pointLight position={[4, -3, -2]} intensity={1.5} color="#f43f5e" distance={10} />
      <pointLight position={[0, 0, 5]} intensity={0.8} color="#06b6d4" distance={8} />
      <hemisphereLight args={['#a78bfa', '#09090b', 0.6]} />
      <Stars radius={120} depth={60} count={4000} factor={4} fade speed={0.6} />

      {showAvatar && (
        <Float speed={0.8} floatIntensity={0.3} rotationIntensity={0}>
          <CursorAvatar mousePos={mousePos} />
        </Float>
      )}
    </>
  );
}

/* ── Main Splash Screen ── */
export default function SplashScreen({ onComplete }) {
  const { profile } = usePortfolio();
  const mousePos = useRef({ x: 0, y: 0 });

  // Phase: 'name' → (2.2 s) → 'avatar' → stays until user clicks
  const [phase, setPhase] = useState('name');
  const [showAvatar, setShowAvatar] = useState(false);
  const [exiting, setExiting] = useState(false);

  // Show avatar after 2.2 s — NO auto-redirect anymore
  useEffect(() => {
    const t = setTimeout(() => {
      setPhase('avatar');
      setShowAvatar(true);
    }, 2200);
    return () => clearTimeout(t);
  }, []);

  // Track cursor
  useEffect(() => {
    const onMove = (e) => {
      mousePos.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -((e.clientY / window.innerHeight) * 2 - 1),
      };
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  // Smooth exit then trigger parent callback
  const handleEnter = () => {
    setExiting(true);
    setTimeout(() => onComplete?.(), 700);
  };

  const displayName = profile?.fullName || profile?.name || 'Telukalapelli Ravindra';
  const displayTitle = profile?.title || '';

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          className={styles.splash}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.7, ease: 'easeInOut' }}
        >
          {/* 3D Canvas full background */}
          <div className={styles.canvas}>
            <Canvas
              camera={{ position: [0, 0, 4.5], fov: 55 }}
              gl={{ antialias: true, alpha: true }}
              dpr={[1, 2]}
            >
              <SplashScene mousePos={mousePos} showAvatar={showAvatar} />
            </Canvas>
          </div>

          {/* Radial glow */}
          {showAvatar && (
            <motion.div
              className={styles.glow}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.4, ease: 'easeOut' }}
            />
          )}

          {/* Top-left logo mark */}
          <div className={styles.topBar}>
            <div className={styles.logoMark}>
              <span className={styles.logoLine} />
              <span className={styles.logoText}>{profile?.name || profile?.fullName || 'Ravindra'}</span>
            </div>
          </div>

          {/* Centre content */}
          <div className={styles.content}>

            {/* Name block */}
            <motion.div className={styles.nameWrap}>
              <motion.p
                className={styles.greeting}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
                Welcome to the portfolio of
              </motion.p>

              {/* Full name — letter-by-letter reveal */}
              <motion.h1 className={styles.fullName}>
                {displayName.split('').map((char, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 40, rotateX: -60 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.5 + i * 0.052,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {char === ' ' ? '\u00A0' : char}
                  </motion.span>
                ))}
              </motion.h1>

              {/* Title tag */}
              <motion.p
                className={styles.titleTag}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.6, ease: 'easeOut' }}
              >
                {displayTitle}
              </motion.p>
            </motion.div>

            {/* CTA block — appears with avatar */}
            <AnimatePresence>
              {showAvatar && (
                <motion.div
                  className={styles.ctaBlock}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  {/* Cursor hint */}
                  <div className={styles.cursorHint}>
                    <span className={styles.pulseDot} />
                    Move your cursor — the avatar follows you
                  </div>

                  {/* Primary CTA */}
                  <motion.button
                    className={styles.viewBtn}
                    onClick={handleEnter}
                    whileHover={{ scale: 1.04, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <span>View Portfolio</span>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </motion.button>

                  {/* Secondary — scroll/explore hint */}
                  <p className={styles.orHint}>or scroll down to explore ↓</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Corner decorations */}
          <div className={styles.cornerTL} />
          <div className={styles.cornerBR} />

          {/* Bottom bar with social links */}
          {showAvatar && (
            <motion.div
              className={styles.bottomBar}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              {profile?.github && (
                <a href={profile.github} target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
                  GitHub ↗
                </a>
              )}
              {profile?.linkedin && (
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
                  LinkedIn ↗
                </a>
              )}
              {profile?.email && (
                <a href={`mailto:${profile.email}`} className={styles.socialLink}>
                  Email ↗
                </a>
              )}
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
