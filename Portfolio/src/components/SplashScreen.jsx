import { useRef, useEffect, useState, useContext } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Float, Stars, Torus } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import * as THREE from 'three';
import styles from './SplashScreen.module.css';
import { usePortfolio } from '../context/PortfolioContext';

/* ── Cursor- & Touch-tracking 3D Avatar ── */
function CursorAvatar({ mousePos, tapStateRef, onTap }) {
  const groupRef = useRef();
  const leftEyeRef = useRef();
  const rightEyeRef = useRef();
  const leftPupilRef = useRef();
  const rightPupilRef = useRef();
  const smileRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const { size } = useThree();

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    const tapState = tapStateRef.current;
    const msSinceTap = performance.now() - tapState.lastTapTime;
    const tapActive = msSinceTap >= 0 && msSinceTap < 900;
    const tapNorm = tapActive ? msSinceTap / 900 : 1;

    // Responsive avatar sizing and vertical placement for all screen dimensions
    let baseScale = 1;
    let baseY = 0.45;
    if (size.height < 580) {
      baseScale = 0.68;
      baseY = 0.85;
    } else if (size.width <= 380) {
      baseScale = 0.7;
      baseY = 0.7;
    } else if (size.width <= 640) {
      baseScale = 0.8;
      baseY = 0.65;
    } else if (size.width <= 1024) {
      baseScale = 0.9;
      baseY = 0.52;
    }

    // Bounce + squish on tap/touch
    const tapBounce = tapActive ? Math.sin(tapNorm * Math.PI) * 0.14 : 0;
    const tapJumpY = tapActive ? Math.sin(tapNorm * Math.PI) * 0.24 : 0;
    const idleBreath = Math.sin(t * 1.2) * 0.012;
    const touchScaleBoost = tapState.isTouching ? 0.05 : 0;
    groupRef.current.scale.setScalar(baseScale * (1 + idleBreath + tapBounce + touchScaleBoost));
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, baseY + tapJumpY, 0.14);

    // Map pointer/touch [-1, 1] -> head tilt/turn
    const spinDirection = tapState.tapCount % 2 === 0 ? 1 : -1;
    const tapWiggle = tapActive ? Math.sin(tapNorm * Math.PI * 2) * 0.35 * spinDirection : 0;
    const sensitivity = tapState.isTouching ? 0.55 : 0.45;
    const targetX = -mousePos.current.y * (tapState.isTouching ? 0.45 : 0.35);
    const targetY = mousePos.current.x * sensitivity + tapWiggle;
    const lerpSpeed = tapState.isTouching ? 0.14 : 0.07;

    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, lerpSpeed);
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, lerpSpeed);

    // Eyes blink briefly on tap/touch
    const isBlinking = tapActive && tapNorm < 0.28;
    const eyeScaleY = isBlinking ? 0.15 : 1;
    if (leftEyeRef.current) {
      leftEyeRef.current.scale.y = THREE.MathUtils.lerp(leftEyeRef.current.scale.y, eyeScaleY, 0.35);
    }
    if (rightEyeRef.current) {
      rightEyeRef.current.scale.y = THREE.MathUtils.lerp(rightEyeRef.current.scale.y, eyeScaleY, 0.35);
    }

    // Smile expands slightly during touch/tap
    if (smileRef.current) {
      const smileTarget = tapActive || tapState.isTouching ? 1.18 : 1;
      smileRef.current.scale.x = THREE.MathUtils.lerp(smileRef.current.scale.x, smileTarget, 0.15);
    }

    // Pupils track cursor or finger movement
    const pupilRange = tapState.isTouching ? 0.055 : 0.045;
    const pupilTargetX = THREE.MathUtils.clamp(mousePos.current.x * pupilRange, -0.055, 0.055);
    const pupilTargetY = THREE.MathUtils.clamp(mousePos.current.y * pupilRange, -0.055, 0.055);

    if (leftPupilRef.current) {
      leftPupilRef.current.position.x = THREE.MathUtils.lerp(leftPupilRef.current.position.x, pupilTargetX, 0.14);
      leftPupilRef.current.position.y = THREE.MathUtils.lerp(leftPupilRef.current.position.y, pupilTargetY, 0.14);
    }
    if (rightPupilRef.current) {
      rightPupilRef.current.position.x = THREE.MathUtils.lerp(rightPupilRef.current.position.x, pupilTargetX, 0.14);
      rightPupilRef.current.position.y = THREE.MathUtils.lerp(rightPupilRef.current.position.y, pupilTargetY, 0.14);
    }

    // Orbit rings accelerate dynamically on touch/tap
    const ringBoost = tapActive ? 2.4 : tapState.isTouching ? 1.6 : 0.35;
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * ringBoost;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= delta * ringBoost * 0.8;
    }
  });

  return (
    <group
      ref={groupRef}
      position={[0, 0.45, 0]}
      onPointerDown={(e) => {
        e.stopPropagation();
        onTap?.(e);
      }}
    >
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
      <group ref={leftEyeRef} position={[-0.28, 0.14, 0.92]}>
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
      <group ref={rightEyeRef} position={[0.28, 0.14, 0.92]}>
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
      <Torus ref={smileRef} args={[0.22, 0.025, 16, 32, Math.PI]} position={[0, -0.18, 0.95]} rotation={[0, 0, Math.PI]}>
        <meshStandardMaterial color="#f43f5e" roughness={0} metalness={0.3} />
      </Torus>

      {/* Orbiting rings */}
      <Float speed={2} floatIntensity={0.1}>
        <Torus ref={ring1Ref} args={[1.55, 0.03, 16, 100]} rotation={[Math.PI / 3, 0.3, 0]}>
          <meshStandardMaterial color="#f43f5e" roughness={0} metalness={0.6} transparent opacity={0.65} />
        </Torus>
      </Float>
      <Float speed={1.4} floatIntensity={0.08}>
        <Torus ref={ring2Ref} args={[1.85, 0.02, 16, 100]} rotation={[Math.PI / 5, Math.PI / 3, 0.5]}>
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

function SplashScene({ mousePos, tapStateRef, showAvatar, onTap }) {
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
          <CursorAvatar mousePos={mousePos} tapStateRef={tapStateRef} onTap={onTap} />
        </Float>
      )}
    </>
  );
}

/* ── Main Splash Screen ── */
export default function SplashScreen({ onComplete }) {
  const { profile } = usePortfolio();
  const mousePos = useRef({ x: 0, y: 0 });
  const tapStateRef = useRef({ lastTapTime: -10000, tapCount: 0, isTouching: false });

  // Phase: 'name' → (2.2 s) → 'avatar' → stays until user clicks
  const [phase, setPhase] = useState('name');
  const [showAvatar, setShowAvatar] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  // Detect touch devices cleanly
  useEffect(() => {
    const checkTouch = () => {
      const coarse = window.matchMedia?.('(pointer: coarse)')?.matches;
      setIsTouchDevice(Boolean(coarse || 'ontouchstart' in window || navigator.maxTouchPoints > 0));
    };
    checkTouch();
    window.addEventListener('touchstart', () => setIsTouchDevice(true), { once: true, passive: true });
  }, []);

  // Show avatar after 2.2 s — NO auto-redirect anymore
  useEffect(() => {
    const t = setTimeout(() => {
      setPhase('avatar');
      setShowAvatar(true);
    }, 2200);
    return () => clearTimeout(t);
  }, []);

  const triggerTap = () => {
    tapStateRef.current.lastTapTime = performance.now();
    tapStateRef.current.tapCount += 1;
  };

  // Track cursor AND touch/pointer gestures on all screen types
  useEffect(() => {
    const updatePos = (clientX, clientY) => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      mousePos.current = {
        x: THREE.MathUtils.clamp((clientX / w) * 2 - 1, -1, 1),
        y: THREE.MathUtils.clamp(-((clientY / h) * 2 - 1), -1, 1),
      };
    };

    const onMouseMove = (e) => {
      updatePos(e.clientX, e.clientY);
    };

    const onPointerDown = (e) => {
      if (e.target?.closest?.('button, a')) return;
      updatePos(e.clientX, e.clientY);
      if (e.pointerType === 'touch' || e.pointerType === 'pen') {
        tapStateRef.current.isTouching = true;
      }
      triggerTap();
    };

    const onPointerMove = (e) => {
      if (e.pointerType === 'touch' || e.pointerType === 'pen') {
        updatePos(e.clientX, e.clientY);
      }
    };

    const onPointerUp = (e) => {
      if (e.pointerType === 'touch' || e.pointerType === 'pen') {
        tapStateRef.current.isTouching = false;
      }
    };

    const onTouchStart = (e) => {
      if (e.target?.closest?.('button, a')) return;
      const touch = e.touches?.[0];
      if (!touch) return;
      updatePos(touch.clientX, touch.clientY);
      tapStateRef.current.isTouching = true;
      triggerTap();
    };

    const onTouchMove = (e) => {
      const touch = e.touches?.[0];
      if (!touch) return;
      updatePos(touch.clientX, touch.clientY);
    };

    const onTouchEnd = () => {
      tapStateRef.current.isTouching = false;
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('pointercancel', onTouchEnd, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('touchcancel', onTouchEnd, { passive: true });

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onTouchEnd);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('touchcancel', onTouchEnd);
    };
  }, []);

  // Smooth exit then trigger parent callback
  const handleEnter = () => {
    setExiting(true);
    setTimeout(() => onComplete?.(), 700);
  };

  const displayName = profile?.fullName || profile?.name || 'Telukalapelli Ravindra';
  const displayTitle = profile?.title || '';
  const nameWords = displayName.trim().split(/\s+/);
  let charCounter = 0;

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
              <SplashScene
                mousePos={mousePos}
                tapStateRef={tapStateRef}
                showAvatar={showAvatar}
                onTap={triggerTap}
              />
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

              {/* Full name — word-grouped letter-by-letter reveal */}
              <motion.h1 className={styles.fullName}>
                {nameWords.map((word, wi) => (
                  <span key={`${word}-${wi}`} className={styles.nameWord}>
                    {word.split('').map((char, ci) => {
                      const idx = charCounter++;
                      return (
                        <motion.span
                          key={ci}
                          className={styles.nameChar}
                          initial={{ opacity: 0, y: 40, rotateX: -60 }}
                          animate={{ opacity: 1, y: 0, rotateX: 0 }}
                          transition={{
                            duration: 0.5,
                            delay: 0.5 + idx * 0.052,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                        >
                          {char}
                        </motion.span>
                      );
                    })}
                  </span>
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
                  {/* Cursor / Touch hint */}
                  <div className={styles.cursorHint}>
                    <span className={styles.pulseDot} />
                    {isTouchDevice
                      ? 'Touch, drag, or tap the avatar — it reacts to you'
                      : 'Move your cursor or click — the avatar follows you'}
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
