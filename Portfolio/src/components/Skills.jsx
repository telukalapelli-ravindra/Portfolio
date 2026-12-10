import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, OrbitControls, Html } from '@react-three/drei';
import { motion } from 'framer-motion';
import * as THREE from 'three';
import { usePortfolio } from '../context/PortfolioContext';
import styles from './Skills.module.css';

function SkillSphere({ skill, position, color }) {
  const ref = useRef();
  const baseY = position[1];
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.position.y = baseY + Math.sin(state.clock.elapsedTime * 0.8 + position[0]) * 0.15;
    ref.current.rotation.y = state.clock.elapsedTime * 0.3;
  });
  return (
    <group ref={ref} position={position}>
      <Sphere args={[0.3, 32, 32]}>
        <meshStandardMaterial color={color} roughness={0.1} metalness={0.3} transparent opacity={0.8} />
      </Sphere>
      <Html center position={[0, -0.48, 0]} style={{ pointerEvents: 'none', userSelect: 'none', whiteSpace: 'nowrap' }}>
        <span style={{ fontSize: '11px', fontWeight: 600, color: '#0b1c30', fontFamily: 'system-ui, sans-serif' }}>
          {skill.name}
        </span>
      </Html>
    </group>
  );
}

function SkillsScene({ skills }) {
  const display = skills.slice(0, 8);
  const colors = ['#7c3aed','#f43f5e','#06b6d4','#a855f7','#7c3aed','#f43f5e','#06b6d4','#a855f7'];
  const positions = display.map((_, i) => {
    const angle = (i / display.length) * Math.PI * 2;
    return [Math.cos(angle) * 2.2, Math.sin(angle * 0.5) * 0.6, Math.sin(angle) * 2.2 * 0.5];
  });
  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[5,5,5]} intensity={0.8} />
      <pointLight position={[0,0,0]} intensity={1.5} color="#7c3aed" distance={8} />
      <hemisphereLight args={['#ffffff', '#222233', 0.8]} />
      {display.map((skill, i) => (
        <SkillSphere key={skill.name} skill={skill} position={positions[i]} color={colors[i % colors.length]} />
      ))}
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.8} maxPolarAngle={Math.PI/2} minPolarAngle={Math.PI/3} />
    </>
  );
}

export default function Skills() {
  const { skills, techStack } = usePortfolio();
  const categories = [...new Set(skills.map((s) => s.category))];

  return (
    <section id="skills" className={styles.section}>
      <div className={styles.inner}>
        <motion.div className={styles.header} initial={{ opacity:0, y:24 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ duration:0.6 }}>
          <span className="section-label">Expertise</span>
          <h2 className={styles.title}>Skills &amp; <span className="gradient-text">Technologies</span></h2>
        </motion.div>

        {skills.length > 0 && (
          <motion.div className={styles.canvas} initial={{ opacity:0, scale:0.95 }} whileInView={{ opacity:1, scale:1 }} viewport={{ once:true }} transition={{ duration:0.7 }}>
            <Canvas camera={{ position:[0,0,5], fov:60 }} gl={{ antialias:true, alpha:true }} dpr={[1,2]}>
              <Suspense fallback={null}><SkillsScene skills={skills} /></Suspense>
            </Canvas>
          </motion.div>
        )}

        <div className={styles.skillGroups}>
          {categories.map((cat, ci) => (
            <motion.div key={cat} className={styles.skillGroup} initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:ci*0.1 }}>
              <h3 className={styles.catTitle}>{cat}</h3>
              {skills.filter((s) => s.category === cat).map((skill, i) => (
                <div key={skill.name} className={styles.skillRow}>
                  <div className={styles.skillMeta}>
                    <span className={styles.skillName}>{skill.name}</span>
                    <span className={styles.skillLevel}>{skill.level}%</span>
                  </div>
                  <div className={styles.barTrack}>
                    <motion.div className={styles.barFill} initial={{ width:0 }} whileInView={{ width:`${skill.level}%` }} viewport={{ once:true }} transition={{ duration:1, delay:i*0.08+ci*0.15, ease:'easeOut' }} />
                  </div>
                </div>
              ))}
            </motion.div>
          ))}
        </div>

        {techStack.length > 0 && (
          <motion.div className={styles.techCloud} initial={{ opacity:0 }} whileInView={{ opacity:1 }} viewport={{ once:true }} transition={{ duration:0.8, delay:0.3 }}>
            <span className="section-label" style={{ textAlign:'center', display:'block', marginBottom:'1rem' }}>Full Stack</span>
            <div className={styles.chipGrid}>
              {techStack.map((tech, i) => (
                <motion.span key={tech} className={styles.techChip} initial={{ opacity:0, scale:0.8 }} whileInView={{ opacity:1, scale:1 }} viewport={{ once:true }} transition={{ delay:i*0.04 }} whileHover={{ y:-3, scale:1.05 }}>
                  {tech}
                </motion.span>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
