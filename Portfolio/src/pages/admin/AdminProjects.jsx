import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { usePortfolio } from '../../context/PortfolioContext';
import AdminLogin from './AdminLogin';
import AdminProjectCard from './AdminProjectCard';
import styles from './Admin.module.css';

const COLORS = ['#7c3aed','#f43f5e','#06b6d4','#a855f7','#f97316','#10b981','#ec4899','#3b82f6'];

export default function AdminProjects() {
  const { isAuthenticated, authUsername, logout, projects, addProject, updateProject, deleteProject } = usePortfolio();
  const [editing, setEditing] = useState(null); // null | 'new' | project.id
  const [apiError, setApiError] = useState('');
  const [form, setForm] = useState({
    title: '', role: '', duration: '', description: '',
    color: '#7c3aed', metrics: '', tech: '', link: '', imageUrl: '', featured: false,
  });

  if (!isAuthenticated) {
    return <AdminLogin />;
  }

  const openNew = () => {
    setForm({ title:'', role:'', duration:'', description:'', color:'#7c3aed', metrics:'', tech:'', link:'', imageUrl:'', featured:false });
    setEditing('new');
  };

  const openEdit = (p) => {
    setForm({
      title: p.title, role: p.role||'', duration: p.duration||'',
      description: p.description, color: p.color||'#7c3aed',
      metrics: (p.metrics||[]).join(', '), tech: (p.tech||[]).join(', '),
      link: p.link||'', imageUrl: p.imageUrl||'', featured: p.featured||false,
    });
    setEditing(p.id);
  };

  const handleSave = async () => {
    setApiError('');
    const data = {
      ...form,
      metrics: form.metrics.split(',').map(s => s.trim()).filter(Boolean),
      tech: form.tech.split(',').map(s => s.trim()).filter(Boolean),
    };
    try {
      if (editing === 'new') await addProject(data);
      else await updateProject(editing, data);
      setEditing(null);
    } catch (err) {
      setApiError(err?.message || 'Failed to save project');
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => setForm(f => ({ ...f, imageUrl: reader.result }));
    reader.readAsDataURL(file);
  };

  return (
    <div className={styles.adminPage}>
      {/* Sidebar */}
      <aside className={styles.sidebar}>
        <Link to="/" className={styles.backLink}>← Portfolio</Link>
        <h2 className={styles.sidebarTitle}>Admin</h2>
        {authUsername && (
          <p style={{ fontSize: '0.8rem', opacity: 0.75, marginBottom: '12px' }}>
            Signed in as <strong>{authUsername}</strong>
          </p>
        )}
        <nav className={styles.sideNav}>
          <Link to="/admin" className={styles.navItem}>👤 Profile & Skills</Link>
          <Link to="/admin/projects" className={`${styles.navItem} ${styles.navActive}`}>📁 Projects</Link>
        </nav>
        <div className={styles.sidebarBottom}>
          <button className={styles.resetBtn} onClick={logout}>
            ⎋ Sign out
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className={styles.main}>
        {apiError && (
          <div style={{
            padding: '10px 14px',
            borderRadius: '8px',
            background: 'rgba(244, 63, 94, 0.12)',
            border: '1px solid rgba(244, 63, 94, 0.4)',
            color: '#f43f5e',
            marginBottom: '16px',
          }}>
            {apiError}
          </div>
        )}
        <div className={styles.pageHeader}>
          <div>
            <h1 className={styles.pageTitle}>Manage Projects</h1>
            <p className={styles.pageSubtitle}>{projects.length} project{projects.length !== 1 ? 's' : ''} in your portfolio</p>
          </div>
          <button className={styles.btnPrimary} onClick={openNew}>+ Add Project</button>
        </div>

        {/* Project list */}
        <div className={styles.projectGrid}>
          {projects.map((p) => (
            <AdminProjectCard
              key={p.id}
              project={p}
              onEdit={openEdit}
              onDelete={deleteProject}
            />
          ))}

          {projects.length === 0 && (
            <div className={styles.emptyState}>
              <p>No projects yet. Add your first project to get started!</p>
            </div>
          )}
        </div>

        {/* Modal form */}
        {editing !== null && (
          <div className={styles.modalOverlay} onClick={(e) => { if(e.target === e.currentTarget) setEditing(null); }}>
            <motion.div className={styles.modal} initial={{ opacity:0, y:32, scale:0.97 }} animate={{ opacity:1, y:0, scale:1 }} exit={{ opacity:0, scale:0.97 }}>
              <div className={styles.modalHeader}>
                <h2>{editing === 'new' ? 'Add New Project' : 'Edit Project'}</h2>
                <button className={styles.closeBtn} onClick={() => setEditing(null)}>✕</button>
              </div>

              <div className={styles.formGrid}>
                <div className={styles.field}>
                  <label>Project Title *</label>
                  <input className={styles.input} value={form.title} onChange={e => setForm(f=>({...f, title:e.target.value}))} placeholder="e.g. Lumina 3D Dashboard" required />
                </div>
                <div className={styles.field}>
                  <label>Your Role</label>
                  <input className={styles.input} value={form.role} onChange={e => setForm(f=>({...f, role:e.target.value}))} placeholder="e.g. Lead Frontend Engineer" />
                </div>
                <div className={styles.field}>
                  <label>Duration</label>
                  <input className={styles.input} value={form.duration} onChange={e => setForm(f=>({...f, duration:e.target.value}))} placeholder="e.g. Jan 2026 – Present" />
                </div>
                <div className={styles.field}>
                  <label>Project Link</label>
                  <input className={styles.input} type="url" value={form.link} onChange={e => setForm(f=>({...f, link:e.target.value}))} placeholder="https://..." />
                </div>
                <div className={`${styles.field} ${styles.fieldFull}`}>
                  <label>Description *</label>
                  <textarea className={styles.textarea} rows={3} value={form.description} onChange={e => setForm(f=>({...f, description:e.target.value}))} placeholder="Describe what you built and your impact..." required />
                </div>
                <div className={styles.field}>
                  <label>Metrics (comma-separated)</label>
                  <input className={styles.input} value={form.metrics} onChange={e => setForm(f=>({...f, metrics:e.target.value}))} placeholder="+140% Conversion, 400k MAU" />
                </div>
                <div className={styles.field}>
                  <label>Tech Stack (comma-separated)</label>
                  <input className={styles.input} value={form.tech} onChange={e => setForm(f=>({...f, tech:e.target.value}))} placeholder="React, Three.js, Node.js" />
                </div>
                <div className={styles.field}>
                  <label>Card Color</label>
                  <div className={styles.colorRow}>
                    {COLORS.map(c => (
                      <button key={c} className={`${styles.colorDot} ${form.color===c ? styles.colorActive : ''}`} style={{ background:c }} onClick={() => setForm(f=>({...f,color:c}))} title={c} />
                    ))}
                    <input type="color" value={form.color} onChange={e => setForm(f=>({...f,color:e.target.value}))} className={styles.colorPicker} />
                  </div>
                </div>
                <div className={styles.field}>
                  <label>Project Image / Screenshot</label>
                  <input type="file" accept="image/*" onChange={handleImageUpload} className={styles.fileInput} />
                  {form.imageUrl && <img src={form.imageUrl} alt="preview" className={styles.imgPreview} />}
                </div>
                <div className={`${styles.field} ${styles.fieldFull}`}>
                  <label className={styles.checkboxLabel}>
                    <input type="checkbox" checked={form.featured} onChange={e => setForm(f=>({...f,featured:e.target.checked}))} />
                    Mark as Featured Project
                  </label>
                </div>
              </div>

              <div className={styles.modalFooter}>
                <button className={styles.btnSecondary} onClick={() => setEditing(null)}>Cancel</button>
                <button className={styles.btnPrimary} onClick={handleSave} disabled={!form.title || !form.description}>
                  {editing === 'new' ? 'Add Project' : 'Save Changes'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </main>
    </div>
  );
}
