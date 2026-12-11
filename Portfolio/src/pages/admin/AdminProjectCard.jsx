import { motion } from 'framer-motion';
import { parseBulletLines } from '../../components/BulletText';
import styles from './Admin.module.css';

export default function AdminProjectCard({ project, onEdit, onDelete }) {
  return (
    <motion.div className={styles.projectCard} layout whileHover={{ y: -2 }}>
      <div className={styles.projectAccent} style={{ background: project.color }} />
      {project.imageUrl && (
        <img src={project.imageUrl} alt={project.title} className={styles.projectThumb} />
      )}
      <div className={styles.projectInfo}>
        <div className={styles.projectMeta}>
          <span className={styles.projectRole}>{project.role || 'No role'}</span>
          {project.featured && <span className={styles.featuredBadge}>Featured</span>}
        </div>
        <h3 className={styles.projectTitle}>{project.title}</h3>
        <p className={styles.projectDesc}>
          {parseBulletLines(project.description)[0] || project.description}
        </p>
        <div className={styles.projectTech}>
          {(project.tech || []).slice(0, 4).map((t) => (
            <span key={t} className={styles.techBadge}>{t}</span>
          ))}
        </div>
      </div>
      <div className={styles.projectActions}>
        <button className={styles.btnEdit} onClick={() => onEdit(project)}>
          Edit
        </button>
        <button
          className={styles.btnDelete}
          onClick={() => {
            if (confirm('Delete this project?')) onDelete(project.id);
          }}
        >
          Delete
        </button>
      </div>
    </motion.div>
  );
}
