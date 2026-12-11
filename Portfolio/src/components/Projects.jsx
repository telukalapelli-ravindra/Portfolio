import { Suspense, useState } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import { usePortfolio } from '../context/PortfolioContext';
import styles from './Projects.module.css';
import ProjectCard3D from './3d/ProjectCard3D';
import BulletText, { parseBulletLines } from './BulletText';

function getCardPositions(count) {
  if (count <= 1) return [[0, 0, 0]];
  if (count === 2) return [[-1.45, 0, 0], [1.45, 0, 0]];
  const rows = Math.ceil(count / 2);
  return Array.from({ length: count }, (_, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const isLastOdd = count % 2 === 1 && i === count - 1;
    const x = isLastOdd ? 0 : col === 0 ? -1.45 : 1.45;
    const y = ((rows - 1) / 2 - row) * 1.7;
    return [x, y, 0];
  });
}

function ProjectsScene({ selectedId, onSelect, projects }) {
  const { viewport } = useThree();
  const positions = getCardPositions(projects.length);
  const clusterWidth = projects.length <= 1 ? 2.8 : 5.6;
  const rows = Math.max(1, Math.ceil(projects.length / 2));
  const clusterHeight = rows === 1 ? 2.0 : rows * 1.85;
  const responsiveScale = Math.min(
    1,
    (viewport.width * 0.88) / clusterWidth,
    (viewport.height * 0.86) / clusterHeight
  );

  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 5, 5]} intensity={1} />
      <pointLight position={[-5, 5, 0]} intensity={0.8} color="#7c3aed" />
      <pointLight position={[5, -5, 0]} intensity={0.5} color="#f43f5e" />
      <hemisphereLight args={['#ffffff', '#222233', 0.8]} />
      <group scale={responsiveScale}>
        {projects.map((project, i) => (
          <ProjectCard3D
            key={project.id}
            project={project}
            position={positions[i] || [0, 0, 0]}
            onClick={() => onSelect(selectedId === project.id ? null : project.id)}
          />
        ))}
      </group>
      <OrbitControls enableZoom={false} enablePan={false} enableDamping dampingFactor={0.08} autoRotate={!selectedId} autoRotateSpeed={0.3} maxPolarAngle={Math.PI/2.2} minPolarAngle={Math.PI/3} />
    </>
  );
}

function ProjectDetailModal({ project, onClose }) {
  if (!project) return null;
  return (
    <motion.div className={styles.modal} initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 32 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
      <div className={styles.modalInner}>
        <div className={styles.dragPill} />
        <div className={styles.modalHeader}>
          <div>
            <span className={styles.modalLabel} style={{ color: project.color, background: `${project.color}18` }}>{project.role}</span>
            <h2 className={styles.modalTitle}>{project.title}</h2>
            <p className={styles.modalDuration}>{project.duration}</p>
          </div>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Close">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 6L6 18M6 6l12 12"/></svg>
          </button>
        </div>
        {project.imageUrl && <img src={project.imageUrl} alt={project.title} className={styles.modalImage} />}
        <BulletText text={project.description} className={styles.modalDesc} />
        <div className={styles.metricsRow}>
          {(project.metrics || []).map((m) => (
            <div key={m} className={styles.metricChip} style={{ borderColor: `${project.color}40` }}><span style={{ color: project.color }}>{m}</span></div>
          ))}
        </div>
        <div className={styles.techRow}>
          {(project.tech || []).map((t) => <span key={t} className={styles.techChip}>{t}</span>)}
        </div>
        {project.link && project.link !== '#' && (
          <a href={project.link} target="_blank" rel="noopener noreferrer" className={styles.modalCta} style={{ background: `linear-gradient(135deg, ${project.color} 0%, #f43f5e 100%)` }}>
            View Project
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </a>
        )}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const { projects } = usePortfolio();
  const [selectedId, setSelectedId] = useState(null);
  const selectedProject = projects.find((p) => p.id === selectedId);

  return (
    <section id="projects" className={styles.section}>
      <motion.div className={styles.header} initial={{ opacity:0, y:24 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ duration:0.6 }}>
        <span className="section-label">Featured Work</span>
        <h2 className={styles.title}>Projects that <span className="gradient-text">move people</span></h2>
        <p className={styles.subtitle}>Click a card to explore — drag to orbit the scene</p>
      </motion.div>

      {projects.length > 0 ? (
        <div className={styles.canvas}>
          <Canvas camera={{ position:[0,0,6], fov:55 }} gl={{ antialias:true, alpha:true }} dpr={[1,2]}>
            <Suspense fallback={null}>
              <ProjectsScene selectedId={selectedId} onSelect={setSelectedId} projects={projects} />
            </Suspense>
          </Canvas>
        </div>
      ) : (
        <div className={styles.emptyState}>
          <p>No projects yet. <a href="/admin/projects">Add your first project →</a></p>
        </div>
      )}

      <AnimatePresence>
        {selectedProject && <ProjectDetailModal project={selectedProject} onClose={() => setSelectedId(null)} />}
      </AnimatePresence>

      <div className={styles.cardGrid}>
        {projects.map((p, i) => (
          <motion.div key={p.id} className={`${styles.card} ${selectedId===p.id ? styles.cardActive : ''}`} onClick={() => setSelectedId(selectedId===p.id ? null : p.id)} initial={{ opacity:0, y:32 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ duration:0.5, delay:i*0.1 }} whileHover={{ y:-4 }}>
            <div className={styles.cardAccent} style={{ background: p.color }} />
            <div className={styles.cardBody}>
              <div className={styles.cardTop}>
                <span className={styles.cardRole}>{p.role}</span>
                <span className={styles.cardDuration}>{p.duration}</span>
              </div>
              {p.imageUrl && <img src={p.imageUrl} alt={p.title} className={styles.cardImage} />}
              <h3 className={styles.cardTitle}>{p.title}</h3>
              <p className={styles.cardDesc}>
                {parseBulletLines(p.description)[0] || p.description}
              </p>
              <div className={styles.cardMetrics}>
                {(p.metrics||[]).map((m) => <span key={m} className={styles.metric} style={{ color: p.color }}>{m}</span>)}
              </div>
              <div className={styles.cardTech}>
                {(p.tech||[]).map((t) => <span key={t} className={styles.techBadge}>{t}</span>)}
              </div>
            </div>
            <div className={styles.cardArrow} style={{ color: p.color }}>→</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
