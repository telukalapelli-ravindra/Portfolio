import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { usePortfolio } from '../../context/PortfolioContext';
import AdminLogin from './AdminLogin';
import BulletText from '../../components/BulletText';
import styles from './Admin.module.css';

export default function AdminProfile() {
  const {
    isAuthenticated, authUsername, logout, backendSynced,
    profile, updateProfile,
    skills, addSkillItem, updateSkillItem, removeSkillItem,
    education, addEducationItem, updateEducationItem, removeEducationItem,
    experience, addExperienceItem, updateExperienceItem, removeExperienceItem,
    certificates, addCertificateItem, updateCertificateItem, removeCertificateItem,
  } = usePortfolio();

  const [profileForm, setProfileForm] = useState({ ...profile });
  const [saved, setSaved] = useState('');
  const [apiError, setApiError] = useState('');

  useEffect(() => {
    setProfileForm({ ...profile });
  }, [profile]);

  // ── Skills ──
  const [skillForm, setSkillForm] = useState({ name:'', level:80, category:'Frontend' });
  const [editingSkillId, setEditingSkillId] = useState(null);
  const saveSkill = async () => {
    if (!skillForm.name) return;
    setApiError('');
    try {
      if (editingSkillId != null) {
        await updateSkillItem(editingSkillId, { ...skillForm, level: Number(skillForm.level) });
        setEditingSkillId(null);
      } else {
        await addSkillItem({ ...skillForm, level: Number(skillForm.level) });
      }
      setSkillForm({ name:'', level:80, category:'Frontend' });
    } catch (err) {
      setApiError(err?.message || 'Failed to save skill');
    }
  };
  const startEditSkill = (s) => {
    setEditingSkillId(s.skillId ?? s.id);
    setSkillForm({ name: s.name, level: s.level, category: s.category || 'Frontend' });
  };
  const cancelEditSkill = () => {
    setEditingSkillId(null);
    setSkillForm({ name:'', level:80, category:'Frontend' });
  };
  const removeSkill = async (name) => {
    setApiError('');
    const target = skills.find(s => s.name === name);
    if (!target) return;
    try {
      await removeSkillItem(target);
      if (editingSkillId === (target.skillId ?? target.id)) cancelEditSkill();
    } catch (err) {
      setApiError(err?.message || 'Failed to remove skill');
    }
  };

  // ── Education ──
  const [eduForm, setEduForm] = useState({ degree:'', field:'', institution:'', joiningDate:'', endingDate:'', grade:'' });
  const [editingEduId, setEditingEduId] = useState(null);
  const saveEdu = async () => {
    if (!eduForm.degree || !eduForm.institution) return;
    setApiError('');
    try {
      if (editingEduId != null) {
        await updateEducationItem(editingEduId, eduForm);
        setEditingEduId(null);
      } else {
        await addEducationItem(eduForm);
      }
      setEduForm({ degree:'', field:'', institution:'', joiningDate:'', endingDate:'', grade:'' });
    } catch (err) {
      setApiError(err?.message || 'Failed to save education');
    }
  };
  const startEditEdu = (e) => {
    setEditingEduId(e.eduId ?? e.id);
    setEduForm({
      degree: e.degree || '',
      field: e.field || '',
      institution: e.institution || '',
      year: e.year || '',
      grade: e.grade || '',
      joiningDate: (e.joiningDate || '').slice(0, 10),
      endingDate: (e.endingDate || '').slice(0, 10),
      address: e.address || '',
    });
  };
  const cancelEditEdu = () => {
    setEditingEduId(null);
    setEduForm({ degree:'', field:'', institution:'', joiningDate:'', endingDate:'', grade:'' });
  };
  const removeEdu = async (id) => {
    setApiError('');
    const target = education.find(e => e.id === id);
    if (!target) return;
    try {
      await removeEducationItem(target);
      if (editingEduId === (target.eduId ?? target.id)) cancelEditEdu();
    } catch (err) {
      setApiError(err?.message || 'Failed to delete education');
    }
  };

  // ── Experience ──
  const [expForm, setExpForm] = useState({ role:'', company:'', joiningDate:'', endingDate:'', stillWorking:false, description:'' });
  const [editingExpId, setEditingExpId] = useState(null);
  const saveExp = async () => {
    if (!expForm.role || !expForm.company) return;
    setApiError('');
    try {
      if (editingExpId != null) {
        await updateExperienceItem(editingExpId, expForm);
        setEditingExpId(null);
      } else {
        await addExperienceItem(expForm);
      }
      setExpForm({ role:'', company:'', joiningDate:'', endingDate:'', stillWorking:false, description:'' });
    } catch (err) {
      setApiError(err?.message || 'Failed to save experience');
    }
  };
  const startEditExp = (e) => {
    setEditingExpId(e.expId ?? e.id);
    setExpForm({
      role: e.role || '',
      company: e.company || '',
      joiningDate: (e.joiningDate || '').slice(0, 10),
      endingDate: (e.endingDate || '').slice(0, 10),
      stillWorking: !!e.stillWorking,
      description: e.description || '',
    });
  };
  const cancelEditExp = () => {
    setEditingExpId(null);
    setExpForm({ role:'', company:'', joiningDate:'', endingDate:'', stillWorking:false, description:'' });
  };
  const removeExp = async (id) => {
    setApiError('');
    const target = experience.find(e => e.id === id);
    if (!target) return;
    try {
      await removeExperienceItem(target);
      if (editingExpId === (target.expId ?? target.id)) cancelEditExp();
    } catch (err) {
      setApiError(err?.message || 'Failed to delete experience');
    }
  };

  // ── Certificates ──
  const [certForm, setCertForm] = useState({ name:'', issuedBy:'', url:'', startingDate:'', endingDate:'' });
  const [editingCertId, setEditingCertId] = useState(null);
  const saveCert = async () => {
    if (!certForm.name) return;
    setApiError('');
    try {
      if (editingCertId != null) {
        await updateCertificateItem(editingCertId, certForm);
        setEditingCertId(null);
      } else {
        await addCertificateItem(certForm);
      }
      setCertForm({ name:'', issuedBy:'', url:'', startingDate:'', endingDate:'' });
    } catch (err) {
      setApiError(err?.message || 'Failed to save certificate');
    }
  };
  const startEditCert = (c) => {
    setEditingCertId(c.certificateId ?? c.id);
    setCertForm({
      name: c.name || '',
      issuedBy: c.issuedBy || '',
      url: c.url || '',
      startingDate: c.startingDate || '',
      endingDate: c.endingDate || '',
    });
  };
  const cancelEditCert = () => {
    setEditingCertId(null);
    setCertForm({ name:'', issuedBy:'', url:'', startingDate:'', endingDate:'' });
  };
  const removeCert = async (id) => {
    setApiError('');
    const target = certificates.find(c => c.id === id);
    if (!target) return;
    try {
      await removeCertificateItem(target);
      if (editingCertId === (target.certificateId ?? target.id)) cancelEditCert();
    } catch (err) {
      setApiError(err?.message || 'Failed to delete certificate');
    }
  };

  const handleSaveProfile = async () => {
    setApiError('');
    try {
      await updateProfile(profileForm);
      setSaved('profile');
      setTimeout(() => setSaved(''), 2500);
    } catch (err) {
      setApiError(err?.message || 'Failed to save profile');
    }
  };

  if (!isAuthenticated) {
    return <AdminLogin />;
  }

  return (
    <div className={styles.adminPage}>
      {/* Sidebar */}
      <aside className={styles.sidebar}>
        <Link to="/" className={styles.backLink}>← Portfolio</Link>
        <h2 className={styles.sidebarTitle}>Admin</h2>
        {authUsername && (
          <p style={{ fontSize: '0.8rem', opacity: 0.75, marginBottom: '12px' }}>
            Signed in as <strong>{authUsername}</strong> {backendSynced ? '· Synced' : ''}
          </p>
        )}
        <nav className={styles.sideNav}>
          <Link to="/admin" className={`${styles.navItem} ${styles.navActive}`}>👤 Profile & Skills</Link>
          <Link to="/admin/projects" className={styles.navItem}>📁 Projects</Link>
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

        {/* ── PROFILE ── */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Profile Information</h2>
          <div className={styles.formGrid}>
            <div className={styles.field}>
              <label>Display Name *</label>
              <input className={styles.input} value={profileForm.name} onChange={e => setProfileForm(f=>({...f,name:e.target.value}))} placeholder="Ravindra" />
            </div>
            <div className={styles.field}>
              <label>Full Name</label>
              <input className={styles.input} value={profileForm.fullName||''} onChange={e => setProfileForm(f=>({...f,fullName:e.target.value}))} placeholder="Ravindra Kumar" />
            </div>
            <div className={`${styles.field} ${styles.fieldFull}`}>
              <label>Title / Headline</label>
              <input className={styles.input} value={profileForm.title} onChange={e => setProfileForm(f=>({...f,title:e.target.value}))} placeholder="Creative Developer & UI Engineer" />
            </div>
            <div className={`${styles.field} ${styles.fieldFull}`}>
              <label>Tagline</label>
              <input className={styles.input} value={profileForm.tagline} onChange={e => setProfileForm(f=>({...f,tagline:e.target.value}))} placeholder="Building immersive digital experiences..." />
            </div>
            <div className={`${styles.field} ${styles.fieldFull}`}>
              <label>Bio (paragraph 1)</label>
              <textarea className={styles.textarea} rows={3} value={profileForm.bio} onChange={e => setProfileForm(f=>({...f,bio:e.target.value}))} />
            </div>
            <div className={`${styles.field} ${styles.fieldFull}`}>
              <label>Bio (paragraph 2)</label>
              <textarea className={styles.textarea} rows={2} value={profileForm.bio2||''} onChange={e => setProfileForm(f=>({...f,bio2:e.target.value}))} />
            </div>
            <div className={styles.field}>
              <label>Location</label>
              <input className={styles.input} value={profileForm.location} onChange={e => setProfileForm(f=>({...f,location:e.target.value}))} placeholder="India" />
            </div>
            <div className={styles.field}>
              <label>Email</label>
              <input className={styles.input} type="email" value={profileForm.email} onChange={e => setProfileForm(f=>({...f,email:e.target.value}))} />
            </div>
            <div className={styles.field}>
              <label>GitHub URL</label>
              <input className={styles.input} type="url" value={profileForm.github||''} onChange={e => setProfileForm(f=>({...f,github:e.target.value}))} />
            </div>
            <div className={styles.field}>
              <label>LinkedIn URL</label>
              <input className={styles.input} type="url" value={profileForm.linkedin||''} onChange={e => setProfileForm(f=>({...f,linkedin:e.target.value}))} />
            </div>
            <div className={`${styles.field} ${styles.fieldFull}`}>
              <label className={styles.checkboxLabel}>
                <input type="checkbox" checked={profileForm.availableForWork} onChange={e => setProfileForm(f=>({...f,availableForWork:e.target.checked}))} />
                Show "Available for new projects" badge
              </label>
            </div>
          </div>
          <div className={styles.saveRow}>
            <button className={styles.btnPrimary} onClick={handleSaveProfile}>Save Profile</button>
            {saved === 'profile' && <span className={styles.savedMsg}>✓ Saved!</span>}
          </div>
        </section>

        {/* ── SKILLS ── */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Skills</h2>
          <div className={styles.tagList}>
            {skills.map((s) => (
              <div key={s.skillId ?? s.id ?? s.name} className={styles.skillTag}>
                <span className={styles.skillName}>{s.name}</span>
                <span className={styles.skillCat}>{s.category}</span>
                <span className={styles.skillLvl}>{s.level}%</span>
                <button className={styles.btnEdit} onClick={() => startEditSkill(s)} style={{ padding: '2px 8px', fontSize: '0.75rem' }}>Edit</button>
                <button className={styles.removeBtn} onClick={() => removeSkill(s.name)}>✕</button>
              </div>
            ))}
          </div>
          <div className={styles.addRow}>
            <input className={styles.input} placeholder="Skill name" value={skillForm.name} onChange={e => setSkillForm(f=>({...f,name:e.target.value}))} style={{ flex:2 }} />
            <select className={styles.input} value={skillForm.category} onChange={e => setSkillForm(f=>({...f,category:e.target.value}))} style={{ flex:1 }}>
              {['Frontend','Backend','3D/WebGL','Language','Design','Animation','DevOps','Database','Version Control','Build Tools','AI Tools','AI','Microservices','System Design','Design Pattern','CS Fundamentals','Tools and Editor'].map(c => <option key={c}>{c}</option>)}
            </select>
            <input className={styles.input} type="number" min={0} max={100} value={skillForm.level} onChange={e => setSkillForm(f=>({...f,level:e.target.value}))} style={{ width:'80px', flex:'none' }} />
            <button className={styles.btnPrimary} onClick={saveSkill}>{editingSkillId != null ? 'Save' : 'Add'}</button>
            {editingSkillId != null && (
              <button className={styles.btnSecondary} onClick={cancelEditSkill}>Cancel</button>
            )}
          </div>
        </section>

        {/* ── EDUCATION ── */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Education</h2>
          {education.map((e) => (
            <div key={e.eduId ?? e.id} className={styles.timelineCard}>
              <div>
                <strong>{e.degree}</strong>
                <span className={styles.chip}>{e.year}</span>
              </div>
              <p>{e.institution} · {e.field}{e.grade ? ` · ${e.grade}` : ''}</p>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button className={styles.btnEdit} onClick={() => startEditEdu(e)}>Edit</button>
                <button className={styles.removeBtn} onClick={() => removeEdu(e.id)}>Remove</button>
              </div>
            </div>
          ))}
          <div className={styles.formGrid} style={{ marginTop:'1rem' }}>
            <div className={styles.field}>
              <label>Degree *</label>
              <input className={styles.input} value={eduForm.degree} onChange={e => setEduForm(f=>({...f,degree:e.target.value}))} placeholder="B.Tech / B.Sc / MBA..." />
            </div>
            <div className={styles.field}>
              <label>Field of Study</label>
              <input className={styles.input} value={eduForm.field} onChange={e => setEduForm(f=>({...f,field:e.target.value}))} placeholder="Computer Science & Engineering" />
            </div>
            <div className={styles.field}>
              <label>Institution *</label>
              <input className={styles.input} value={eduForm.institution} onChange={e => setEduForm(f=>({...f,institution:e.target.value}))} placeholder="University / College name" />
            </div>
            <div className={styles.field}>
              <label>Starting Date</label>
              <input className={styles.input} type="date" value={eduForm.joiningDate} onChange={e => setEduForm(f=>({...f,joiningDate:e.target.value}))} />
            </div>
            <div className={styles.field}>
              <label>Ending Date</label>
              <input className={styles.input} type="date" value={eduForm.endingDate} onChange={e => setEduForm(f=>({...f,endingDate:e.target.value}))} />
            </div>
            <div className={styles.field}>
              <label>Grade / CGPA</label>
              <input className={styles.input} value={eduForm.grade} onChange={e => setEduForm(f=>({...f,grade:e.target.value}))} placeholder="8.5 CGPA / First Class" />
            </div>
          </div>
          <div style={{ display: 'flex', gap: '8px', marginTop:'0.75rem' }}>
            <button className={styles.btnOutline} onClick={saveEdu}>
              {editingEduId != null ? 'Save Education Changes' : '+ Add Education'}
            </button>
            {editingEduId != null && (
              <button className={styles.btnSecondary} onClick={cancelEditEdu}>Cancel</button>
            )}
          </div>
        </section>

        {/* ── EXPERIENCE ── */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Experience</h2>
          {experience.map((e) => (
            <div key={e.expId ?? e.id} className={styles.timelineCard}>
              <div>
                <strong>{e.role}</strong> at <strong>{e.company}</strong>
                {e.period && <span className={styles.chip}>{e.period}</span>}
                {e.duration && <span className={styles.chip}>{e.duration}</span>}
              </div>
              <BulletText text={e.description} className={styles.timelineDesc} />
              <div style={{ display: 'flex', gap: '8px' }}>
                <button className={styles.btnEdit} onClick={() => startEditExp(e)}>Edit</button>
                <button className={styles.removeBtn} onClick={() => removeExp(e.id)}>Remove</button>
              </div>
            </div>
          ))}
          <div className={styles.formGrid} style={{ marginTop:'1rem' }}>
            <div className={styles.field}>
              <label>Role *</label>
              <input className={styles.input} value={expForm.role} onChange={e => setExpForm(f=>({...f,role:e.target.value}))} placeholder="Senior Frontend Engineer" />
            </div>
            <div className={styles.field}>
              <label>Company *</label>
              <input className={styles.input} value={expForm.company} onChange={e => setExpForm(f=>({...f,company:e.target.value}))} placeholder="TechCorp Solutions" />
            </div>
            <div className={styles.field}>
              <label>Joining Date</label>
              <input className={styles.input} type="date" value={expForm.joiningDate} onChange={e => setExpForm(f=>({...f,joiningDate:e.target.value}))} />
            </div>
            <div className={styles.field}>
              <label>Ending Date</label>
              <input className={styles.input} type="date" value={expForm.stillWorking ? '' : expForm.endingDate} disabled={expForm.stillWorking} onChange={e => setExpForm(f=>({...f,endingDate:e.target.value}))} />
            </div>
            <div className={`${styles.field} ${styles.fieldFull}`}>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  checked={expForm.stillWorking}
                  onChange={e => setExpForm(f => ({
                    ...f,
                    stillWorking: e.target.checked,
                    endingDate: e.target.checked ? '' : f.endingDate,
                  }))}
                />
                Currently working here (Present)
              </label>
            </div>
            <div className={`${styles.field} ${styles.fieldFull}`}>
              <label>Description</label>
              <textarea className={styles.textarea} rows={2} value={expForm.description} onChange={e => setExpForm(f=>({...f,description:e.target.value}))} placeholder="What did you build / achieve?" />
            </div>
          </div>
          <div style={{ display: 'flex', gap: '8px', marginTop:'0.75rem' }}>
            <button className={styles.btnOutline} onClick={saveExp}>
              {editingExpId != null ? 'Save Experience Changes' : '+ Add Experience'}
            </button>
            {editingExpId != null && (
              <button className={styles.btnSecondary} onClick={cancelEditExp}>Cancel</button>
            )}
          </div>
        </section>

        {/* ── CERTIFICATES ── */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Certificates</h2>
          {certificates.map((c) => (
            <div key={c.certificateId ?? c.id} className={styles.timelineCard}>
              <div>
                <strong>{c.name}</strong>
                {c.issuedBy && <span className={styles.chip}>{c.issuedBy}</span>}
              </div>
              <p>
                {c.startingDate || ''}{c.endingDate ? ` – ${c.endingDate}` : ''}
                {c.url && <> · <a href={c.url} target="_blank" rel="noreferrer">{c.url}</a></>}
              </p>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button className={styles.btnEdit} onClick={() => startEditCert(c)}>Edit</button>
                <button className={styles.removeBtn} onClick={() => removeCert(c.id)}>Remove</button>
              </div>
            </div>
          ))}
          <div className={styles.formGrid} style={{ marginTop:'1rem' }}>
            <div className={styles.field}>
              <label>Certificate Name *</label>
              <input className={styles.input} value={certForm.name} onChange={e => setCertForm(f=>({...f,name:e.target.value}))} placeholder="AWS Certified Developer" />
            </div>
            <div className={styles.field}>
              <label>Issued By</label>
              <input className={styles.input} value={certForm.issuedBy} onChange={e => setCertForm(f=>({...f,issuedBy:e.target.value}))} placeholder="Amazon Web Services" />
            </div>
            <div className={styles.field}>
              <label>Credential URL</label>
              <input className={styles.input} type="url" value={certForm.url} onChange={e => setCertForm(f=>({...f,url:e.target.value}))} placeholder="https://..." />
            </div>
            <div className={styles.field}>
              <label>Starting Date</label>
              <input className={styles.input} type="date" value={certForm.startingDate} onChange={e => setCertForm(f=>({...f,startingDate:e.target.value}))} />
            </div>
            <div className={styles.field}>
              <label>Ending Date</label>
              <input className={styles.input} type="date" value={certForm.endingDate} onChange={e => setCertForm(f=>({...f,endingDate:e.target.value}))} />
            </div>
          </div>
          <div style={{ display: 'flex', gap: '8px', marginTop:'0.75rem' }}>
            <button className={styles.btnOutline} onClick={saveCert}>
              {editingCertId != null ? 'Save Certificate Changes' : '+ Add Certificate'}
            </button>
            {editingCertId != null && (
              <button className={styles.btnSecondary} onClick={cancelEditCert}>Cancel</button>
            )}
          </div>
        </section>

      </main>
    </div>
  );
}
