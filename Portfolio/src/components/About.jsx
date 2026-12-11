import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Float, Torus, MeshDistortMaterial, OrbitControls, Sphere } from '@react-three/drei';
import { motion } from 'framer-motion';
import { usePortfolio } from '../context/PortfolioContext';
import BulletText from './BulletText';
import styles from './About.module.css';

function AboutScene() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5,5,3]} intensity={1} color="#fff" />
      <pointLight position={[-4,2,2]} intensity={1.2} color="#7c3aed" />
      <pointLight position={[4,-2,-2]} intensity={0.8} color="#06b6d4" />
      <hemisphereLight args={['#ffffff', '#222233', 0.8]} />
      <Float speed={1.5} floatIntensity={0.5} rotationIntensity={0.3}>
        <Sphere args={[1.1, 128, 128]}>
          <MeshDistortMaterial color="#7c3aed" distort={0.3} speed={1.5} roughness={0} metalness={0.15} transparent opacity={0.9} />
        </Sphere>
      </Float>
      <Float speed={2} floatIntensity={0.2}>
        <Torus args={[1.6, 0.04, 16, 100]} rotation={[Math.PI/3, 0, 0]}>
          <meshStandardMaterial color="#f43f5e" roughness={0} metalness={0.5} transparent opacity={0.6} />
        </Torus>
      </Float>
      <Float speed={1.8} floatIntensity={0.15}>
        <Torus args={[2.0, 0.025, 16, 100]} rotation={[Math.PI/5, Math.PI/4, 0]}>
          <meshStandardMaterial color="#06b6d4" roughness={0} metalness={0.5} transparent opacity={0.5} />
        </Torus>
      </Float>
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={1.2} maxPolarAngle={Math.PI/1.6} minPolarAngle={Math.PI/2.4} />
    </>
  );
}

export default function About() {
  const { profile, experience, education } = usePortfolio();

  return (
    <section id="about" className={styles.section}>
      <div className={styles.inner}>
        <motion.div className={styles.canvas} initial={{ opacity:0, x:-40 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }} transition={{ duration:0.7 }}>
          <Canvas camera={{ position:[0,0,5], fov:50 }} gl={{ antialias:true, alpha:true }} dpr={[1,2]}>
            <Suspense fallback={null}><AboutScene /></Suspense>
          </Canvas>
          <div className={styles.infoCard}>
            <span className={styles.pulseDot} />
            <div>
              <p className={styles.infoName}>{profile.fullName || profile.name}</p>
              <p className={styles.infoRole}>{profile.title}</p>
              <p className={styles.infoLoc}>📍 {profile.location}</p>
            </div>
          </div>
        </motion.div>

        <motion.div className={styles.content} initial={{ opacity:0, x:40 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }} transition={{ duration:0.7, delay:0.1 }}>
          <span className="section-label">About Me</span>
          <h2 className={styles.title}>Crafting digital <span className="gradient-text">experiences</span> that inspire</h2>
          <BulletText text={profile.bio} className={styles.bio} />
          {profile.bio2 && <BulletText text={profile.bio2} className={styles.bio} />}

          {/* Education */}
          {education.length > 0 && (
            <div className={styles.timeline}>
              <h3 className={styles.timelineTitle}>Education</h3>
              {education.map((edu) => (
                <div key={edu.id} className={styles.timelineItem}>
                  <div className={styles.timelineDot} />
                  <div className={styles.timelineContent}>
                    <div className={styles.timelineTop}>
                      <strong className={styles.timelineRole}>{edu.degree}</strong>
                      <span className={styles.timelinePeriod}>{edu.year}</span>
                    </div>
                    <p className={styles.timelineCompany}>{edu.institution}</p>
                    <p className={styles.timelineDesc}>{edu.field}{edu.grade ? ` · ${edu.grade}` : ''}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Experience */}
          {experience.length > 0 && (
            <div className={styles.timeline}>
              <h3 className={styles.timelineTitle}>Experience</h3>
              {experience.map((exp, i) => (
                <motion.div key={exp.id || i} className={styles.timelineItem} initial={{ opacity:0, x:20 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }} transition={{ delay: i*0.1 }}>
                  <div className={styles.timelineDot} />
                  <div className={styles.timelineContent}>
                    <div className={styles.timelineTop}>
                      <strong className={styles.timelineRole}>{exp.role}</strong>
                      {exp.period && <span className={styles.timelinePeriod}>{exp.period}</span>}
                      {exp.duration && <span className={styles.timelineDuration}>{exp.duration}</span>}
                    </div>
                    <p className={styles.timelineCompany}>{exp.company}</p>
                    <BulletText text={exp.description} className={styles.timelineDesc} />
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
