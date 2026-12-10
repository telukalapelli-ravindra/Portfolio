import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  authApi,
  portfolioApi,
  getToken,
  isTokenValid,
  getStoredAdminId,
  setStoredAdminId,
  getStoredUsername,
} from '../services/api';

const PUBLIC_ADMIN_ID = import.meta.env.VITE_ADMIN_ID || '6b19a4a03087061cd3377325';
const PROJECT_COLORS = ['#7c3aed', '#f43f5e', '#06b6d4', '#a855f7', '#f97316', '#10b981'];

const EMPTY_PROFILE = {
  name: '',
  fullName: '',
  title: '',
  tagline: '',
  bio: '',
  bio2: '',
  location: '',
  email: '',
  github: '',
  linkedin: '',
  phoneNumber: '',
  age: 0,
  availableForWork: true,
  avatarColor: '#7c3aed',
};

function getStoredFullName() {
  return localStorage.getItem('portfolio_full_name') || '';
}

const SKILL_CAT_KEY = 'portfolio_skill_categories';

function loadSkillCategoryMap() {
  try {
    return JSON.parse(localStorage.getItem(SKILL_CAT_KEY) || '{}');
  } catch {
    return {};
  }
}

function saveSkillCategory(skillName, category) {
  if (!skillName || !category) return;
  try {
    const map = loadSkillCategoryMap();
    map[skillName.trim().toLowerCase()] = category;
    localStorage.setItem(SKILL_CAT_KEY, JSON.stringify(map));
  } catch {
    // ignore storage quota errors
  }
}

function inferSkillCategory(skillName = '') {
  const n = skillName.toLowerCase();
  if (/\b(java(\s+core)?|python|c\+\+|c#|javascript|typescript|go|golang|rust|kotlin|swift|ruby|php)\b/.test(n)) return 'Language';
  if (/\b(react|angular|vue|next\.?js|html|css|tailwind|sass|bootstrap|redux|vite|jquery|ui)\b/.test(n)) return 'Frontend';
  if (/\b(spring|spring boot|spring security|hibernate|jpa|node\.?js|express|django|flask|fastapi|\.net|servlet|jsp|rest)\b/.test(n)) return 'Backend';
  if (/\b(mysql|sql|nosql|mongodb|postgres|postgresql|oracle|sqlite|dynamodb|cassandra|firebase)\b/.test(n)) return 'Database';
  if (/\b(git|github|gitlab|bitbucket|svn)\b/.test(n)) return 'Version Control';
  if (/\b(maven|gradle|npm|yarn|bun|webpack|parcel|ant)\b/.test(n)) return 'Build Tools';
  if (/\b(microservice|kafka|rabbitmq|grpc|eureka|feign|api gateway)\b/.test(n)) return 'Microservices';
  if (/\b(system design|redis|load balanc|caching|sharding|scalability)\b/.test(n)) return 'System Design';
  if (/\b(design pattern|singleton|factory|observer|builder|mvc|solid)\b/.test(n)) return 'Design Pattern';
  if (/\b(dsa|oop|os|dbms|computer network|data structure|algorithm)\b/.test(n)) return 'CS Fundamentals';
  if (/\b(chatgpt|copilot|cursor|claude|gemini|llm|prompt|openai)\b/.test(n)) return 'AI Tools';
  if (/\b(ai|machine learning|deep learning|nlp|tensorflow|pytorch)\b/.test(n)) return 'AI';
  if (/\b(docker|kubernetes|k8s|aws|azure|gcp|jenkins|ci\/cd|linux|terraform|nginx)\b/.test(n)) return 'DevOps';
  if (/\b(vs code|vscode|intellij|eclipse|postman|swagger|figma|jira|sts)\b/.test(n)) return 'Tools and Editor';
  return 'Technical';
}

function resolveSkillCategory(skill, storedMap) {
  if (skill.category && skill.category !== 'Technical') return skill.category;
  const key = (skill.skillName || skill.name || '').trim().toLowerCase();
  return storedMap[key] || inferSkillCategory(skill.skillName || skill.name);
}

function setStoredFullName(fullName) {
  if (fullName) localStorage.setItem('portfolio_full_name', fullName);
  else localStorage.removeItem('portfolio_full_name');
}

function formatYearRange(start, end, stillWorking = false) {
  const s = start ? String(start).slice(0, 4) : '';
  const e = stillWorking ? 'Present' : (end ? String(end).slice(0, 4) : '');
  if (s && e) return `${s} – ${e}`;
  return s || e || '';
}

function toIsoDate(val) {
  if (!val) return null;
  if (/^\d{4}-\d{2}-\d{2}$/.test(val)) return val;
  if (/^\d{4}$/.test(val)) return `${val}-01-01`;
  return null;
}

function mapDtoToFrontend(dto) {
  const profile = {
    ...EMPTY_PROFILE,
    name: dto.nickname || dto.fullName || '',
    fullName: dto.fullName || '',
    title: dto.headline || '',
    tagline: dto.tagline || '',
    bio: dto.bio || '',
    location: dto.address || '',
    email: dto.emailId || '',
    github: dto.githubLink || '',
    linkedin: dto.linkedInId || dto.linkedinId || dto.linkdinId || '',
    phoneNumber: dto.phoneNumber ?? '',
    age: dto.age ?? 0,
  };

  const storedCategoryMap = loadSkillCategoryMap();
  const skills = Array.isArray(dto.skillList)
    ? dto.skillList.map((s, idx) => ({
      id: s.skillId ?? idx + 1,
      skillId: s.skillId,
      name: s.skillName,
      level: s.level,
      category: resolveSkillCategory(s, storedCategoryMap),
    }))
    : [];

  const education = Array.isArray(dto.educationDetails)
    ? dto.educationDetails.map((e, idx) => ({
      id: e.eduId ?? idx + 1,
      eduId: e.eduId,
      degree: e.degree || '',
      field: e.fieldOfStudy || '',
      institution: e.collegeName || '',
      year: formatYearRange(e.joiningDate, e.endingDate),
      grade: e.cgpa ? `${e.cgpa} CGPA` : '',
      cgpa: e.cgpa,
      joiningDate: e.joiningDate,
      endingDate: e.endingDate,
      address: e.address || '',
    }))
    : [];

  const experience = Array.isArray(dto.experience)
    ? dto.experience.map((x, idx) => ({
      id: x.expId ?? idx + 1,
      expId: x.expId,
      role: x.role || '',
      company: x.companyName || '',
      period: formatYearRange(x.joiningDate, x.endingDate, x.stillWorking),
      description: x.workDescription || '',
      joiningDate: x.joiningDate,
      endingDate: x.endingDate,
      stillWorking: !!x.stillWorking,
    }))
    : [];

  const projects = Array.isArray(dto.projectList)
    ? dto.projectList.map((p, idx) => ({
      id: p.projectId ?? idx + 1,
      projectId: p.projectId,
      title: p.title || '',
      role: p.role || '',
      duration: formatYearRange(p.startingDate, p.endingDate),
      description: p.description || '',
      color: PROJECT_COLORS[idx % PROJECT_COLORS.length],
      metrics: (p.technologies || []).slice(0, 3),
      tech: p.technologies || [],
      link: p.liveUrl || '#',
      sourceCodeUrl: p.sourceCodeUrl || '',
      imageUrl: p.image || null,
      startingDate: p.startingDate,
      endingDate: p.endingDate,
      featured: idx < 2,
    }))
    : [];

  const certificates = Array.isArray(dto.certificateList)
    ? dto.certificateList.map((c, idx) => ({
      id: c.certificateId ?? idx + 1,
      certificateId: c.certificateId,
      name: c.name || '',
      url: c.url || '',
      issuedBy: c.issuedBy || '',
      startingDate: c.startingDate || '',
      endingDate: c.endingDate || '',
    }))
    : [];

  return { adminId: dto.adminId, profile, skills, education, experience, projects, certificates };
}

const PortfolioContext = createContext(null);

export function PortfolioProvider({ children }) {
  const [adminId, setAdminId] = useState(() => getStoredAdminId() || PUBLIC_ADMIN_ID);
  const [isAuthenticated, setIsAuthenticated] = useState(() => !!getToken());
  const [authUsername, setAuthUsername] = useState(() => getStoredUsername());
  const [loading, setLoading] = useState(true);
  const [backendSynced, setBackendSynced] = useState(false);
  const [backendError, setBackendError] = useState('');

  const [profile, setProfile] = useState(EMPTY_PROFILE);
  const [skills, setSkills] = useState([]);
  const [education, setEducation] = useState([]);
  const [experience, setExperience] = useState([]);
  const [certificates, setCertificates] = useState([]);
  const [techStack, setTechStack] = useState([]);
  const [projects, setProjects] = useState([]);

  const applyBackendDto = useCallback((dto) => {
    if (!dto) return;
    const mapped = mapDtoToFrontend(dto);
    if (mapped.adminId) {
      setAdminId(mapped.adminId);
      setStoredAdminId(mapped.adminId);
    }
    if (mapped.profile.fullName) {
      setStoredFullName(mapped.profile.fullName);
      document.title = `${mapped.profile.fullName} | TelukalaPelli Ravindra`;
    }
    setProfile(mapped.profile);
    setSkills(mapped.skills);
    setTechStack(mapped.skills.map((s) => s.name).filter(Boolean));
    setEducation(mapped.education);
    setExperience(mapped.experience);
    setCertificates(mapped.certificates);
    setProjects(mapped.projects);
    setBackendSynced(true);
    setBackendError('');
  }, []);

  const fetchFromBackend = useCallback(async (fullNameOverride, adminIdOverride) => {
    setLoading(true);
    setBackendError('');
    try {
      const targetId = adminIdOverride || getStoredAdminId() || PUBLIC_ADMIN_ID;

      if (fullNameOverride) {
        const dto = await portfolioApi.getByFullName(fullNameOverride);
        applyBackendDto(dto);
        return dto;
      }

      if (targetId) {
        const dto = await portfolioApi.getById(targetId);
        applyBackendDto(dto);
        return dto;
      }

      setBackendSynced(false);
      return null;
    } catch (err) {
      setBackendSynced(false);
      setBackendError(err?.message || 'Failed to load portfolio from backend');
      return null;
    } finally {
      setLoading(false);
    }
  }, [applyBackendDto]);

  useEffect(() => {
    fetchFromBackend();
  }, [fetchFromBackend]);

  useEffect(() => {
    const checkAuth = () => {
      const valid = isTokenValid() && !!getToken();
      setIsAuthenticated(valid);
      if (!valid) setAuthUsername('');
    };
    checkAuth();
    window.addEventListener('focus', checkAuth);
    const interval = setInterval(checkAuth, 15000);
    return () => {
      window.removeEventListener('focus', checkAuth);
      clearInterval(interval);
    };
  }, []);

  const handleAuthError = (err) => {
    if (err?.status === 401 || err?.status === 403) {
      authApi.logout();
      setIsAuthenticated(false);
      setAuthUsername('');
    }
    throw err;
  };

  const login = async (username, password) => {
    const res = await authApi.login(username, password);
    setIsAuthenticated(true);
    setAuthUsername(username);
    await fetchFromBackend(null, getStoredAdminId() || PUBLIC_ADMIN_ID);
    return res;
  };

  const updatePassword = async (username, password) => {
    return authApi.updatePassword(username, password);
  };

  const logout = () => {
    authApi.logout();
    setIsAuthenticated(false);
    setAuthUsername('');
  };

  const ensureAdminExists = async (profileData) => {
    if (adminId) return adminId;
    const payload = {
      bio: profileData.bio || '',
      headline: profileData.title || '',
      tagline: profileData.tagline || '',
      nickname: profileData.name || '',
      fullName: profileData.fullName || profileData.name || authUsername || 'Admin',
      age: Number(profileData.age) || 24,
      address: profileData.location || '',
      emailId: profileData.email || '',
      linkedInId: profileData.linkedin || '',
      githubLink: profileData.github || '',
      phoneNumber: Number(profileData.phoneNumber) || 0,
      skillList: [],
      projectList: [],
      educationDetails: [],
      certificates: [],
      experience: [],
    };
    const created = await portfolioApi.createAdmin(payload);
    if (created?.adminId) {
      setAdminId(created.adminId);
      setStoredAdminId(created.adminId);
      if (created.fullName) setStoredFullName(created.fullName);
      return created.adminId;
    }
    return '';
  };

  const updateProfile = async (data) => {
    try {
      const id = await ensureAdminExists(data);
      if (!id) throw new Error('Unable to resolve admin ID');
      await portfolioApi.updateDetails(id, {
        bio: data.bio || '',
        headline: data.title || '',
        tagline: data.tagline || '',
        nickname: data.name || '',
        fullName: data.fullName || data.name || '',
        age: Number(data.age) || 24,
        address: data.location || '',
        phoneNumber: Number(data.phoneNumber) || 0,
      });
      const updated = await portfolioApi.updateSocialMedia(id, {
        emailId: data.email || '',
        linkedinId: data.linkedin || '',
        githubLink: data.github || '',
      });
      if (updated) applyBackendDto(updated);
    } catch (err) {
      handleAuthError(err);
    }
  };

  const addSkillItem = async (skill) => {
    try {
      const id = await ensureAdminExists(profile);
      saveSkillCategory(skill.name, skill.category);
      const storedMap = loadSkillCategoryMap();
      const list = await portfolioApi.addSkill(id, {
        skillName: skill.name,
        level: Number(skill.level),
      });
      const mapped = list.map((s) => ({
        id: s.skillId,
        skillId: s.skillId,
        name: s.skillName,
        level: s.level,
        category: resolveSkillCategory(s, storedMap),
      }));
      setSkills(mapped);
      setTechStack(mapped.map((s) => s.name).filter(Boolean));
    } catch (err) {
      handleAuthError(err);
    }
  };

  const removeSkillItem = async (skill) => {
    try {
      if (adminId && skill.skillId != null) {
        await portfolioApi.deleteSkill(adminId, skill.skillId);
      }
      const updated = skills.filter((s) => s.name !== skill.name);
      setSkills(updated);
      setTechStack(updated.map((s) => s.name).filter(Boolean));
    } catch (err) {
      handleAuthError(err);
    }
  };

  const updateSkillItem = async (skillId, updatedSkill) => {
    try {
      const id = await ensureAdminExists(profile);
      saveSkillCategory(updatedSkill.name, updatedSkill.category);
      const storedMap = loadSkillCategoryMap();
      const nextList = skills.map((s) =>
        (s.skillId ?? s.id) === skillId
          ? { ...s, name: updatedSkill.name, level: Number(updatedSkill.level), category: updatedSkill.category || s.category }
          : s
      );
      const payload = nextList.map((s) => ({
        skillId: s.skillId ?? s.id,
        skillName: s.name,
        level: Number(s.level),
      }));
      const res = await portfolioApi.updateSkills(id, payload);
      const mapped = res.map((s) => {
        const prev = nextList.find((x) => (x.skillId ?? x.id) === s.skillId);
        return {
          id: s.skillId,
          skillId: s.skillId,
          name: s.skillName,
          level: s.level,
          category: prev?.category && prev.category !== 'Technical' ? prev.category : resolveSkillCategory(s, storedMap),
        };
      });
      setSkills(mapped);
      setTechStack(mapped.map((s) => s.name).filter(Boolean));
    } catch (err) {
      handleAuthError(err);
    }
  };

  const addEducationItem = async (edu) => {
    try {
      const id = await ensureAdminExists(profile);
      const parts = (edu.year || '').split(/[–-]/).map((s) => s.trim());
      const list = await portfolioApi.addEducation(id, {
        degree: edu.degree,
        collegeName: edu.institution,
        fieldOfStudy: edu.field || '',
        joiningDate: toIsoDate(edu.joiningDate || parts[0]),
        endingDate: toIsoDate(edu.endingDate || parts[1]),
        cgpa: parseFloat(edu.grade) || Number(edu.cgpa) || 0,
        address: edu.address || profile.location || '',
      });
      const mapped = list.map((e) => ({
        id: e.eduId,
        eduId: e.eduId,
        degree: e.degree,
        field: e.fieldOfStudy,
        institution: e.collegeName,
        year: formatYearRange(e.joiningDate, e.endingDate),
        grade: e.cgpa ? `${e.cgpa} CGPA` : '',
        cgpa: e.cgpa,
        joiningDate: e.joiningDate,
        endingDate: e.endingDate,
        address: e.address || '',
      }));
      setEducation(mapped);
    } catch (err) {
      handleAuthError(err);
    }
  };

  const removeEducationItem = async (edu) => {
    try {
      if (adminId && edu.eduId != null) {
        await portfolioApi.deleteEducation(adminId, edu.eduId);
      }
      setEducation((prev) => prev.filter((e) => e.id !== edu.id));
    } catch (err) {
      handleAuthError(err);
    }
  };

  const updateEducationItem = async (eduId, edu) => {
    try {
      const id = await ensureAdminExists(profile);
      const parts = (edu.year || '').split(/[–-]/).map((s) => s.trim());
      const updatedDto = await portfolioApi.updateEducation(id, eduId, {
        degree: edu.degree,
        collegeName: edu.institution,
        fieldOfStudy: edu.field || '',
        joiningDate: toIsoDate(edu.joiningDate || parts[0]),
        endingDate: toIsoDate(edu.endingDate || parts[1]),
        cgpa: parseFloat(edu.grade) || Number(edu.cgpa) || 0,
        address: edu.address || profile.location || '',
      });
      setEducation((prev) =>
        prev.map((e) =>
          (e.eduId ?? e.id) === eduId
            ? {
              id: updatedDto.eduId,
              eduId: updatedDto.eduId,
              degree: updatedDto.degree,
              field: updatedDto.fieldOfStudy,
              institution: updatedDto.collegeName,
              year: formatYearRange(updatedDto.joiningDate, updatedDto.endingDate),
              grade: updatedDto.cgpa ? `${updatedDto.cgpa} CGPA` : '',
              cgpa: updatedDto.cgpa,
              joiningDate: updatedDto.joiningDate,
              endingDate: updatedDto.endingDate,
              address: updatedDto.address || '',
            }
            : e
        )
      );
    } catch (err) {
      handleAuthError(err);
    }
  };

  const addExperienceItem = async (exp) => {
    try {
      const id = await ensureAdminExists(profile);
      const parts = (exp.period || '').split(/[–-]/).map((s) => s.trim());
      const stillWorking = /present/i.test(parts[1] || '');
      const list = await portfolioApi.addExperience(id, {
        companyName: exp.company,
        role: exp.role,
        joiningDate: toIsoDate(exp.joiningDate || parts[0]),
        endingDate: stillWorking ? null : toIsoDate(exp.endingDate || parts[1]),
        stillWorking,
        workDescription: exp.description || '',
      });
      const mapped = list.map((x) => ({
        id: x.expId,
        expId: x.expId,
        role: x.role,
        company: x.companyName,
        period: formatYearRange(x.joiningDate, x.endingDate, x.stillWorking),
        description: x.workDescription,
      }));
      setExperience(mapped);
    } catch (err) {
      handleAuthError(err);
    }
  };

  const removeExperienceItem = async (exp) => {
    try {
      if (adminId && exp.expId != null) {
        await portfolioApi.deleteExperience(adminId, exp.expId);
      }
      setExperience((prev) => prev.filter((e) => e.id !== exp.id));
    } catch (err) {
      handleAuthError(err);
    }
  };

  const updateExperienceItem = async (expId, exp) => {
    try {
      const id = await ensureAdminExists(profile);
      const parts = (exp.period || '').split(/[–-]/).map((s) => s.trim());
      const stillWorking = /present/i.test(parts[1] || '');
      const updatedDto = await portfolioApi.updateExperience(id, expId, {
        companyName: exp.company,
        role: exp.role,
        joiningDate: toIsoDate(exp.joiningDate || parts[0]),
        endingDate: stillWorking ? null : toIsoDate(exp.endingDate || parts[1]),
        stillWorking,
        workDescription: exp.description || '',
      });
      setExperience((prev) =>
        prev.map((x) =>
          (x.expId ?? x.id) === expId
            ? {
              id: updatedDto.expId,
              expId: updatedDto.expId,
              role: updatedDto.role,
              company: updatedDto.companyName,
              period: formatYearRange(updatedDto.joiningDate, updatedDto.endingDate, updatedDto.stillWorking),
              description: updatedDto.workDescription,
              joiningDate: updatedDto.joiningDate,
              endingDate: updatedDto.endingDate,
              stillWorking: !!updatedDto.stillWorking,
            }
            : x
        )
      );
    } catch (err) {
      handleAuthError(err);
    }
  };

  const addCertificateItem = async (cert) => {
    try {
      const id = await ensureAdminExists(profile);
      const list = await portfolioApi.addCertificate(id, {
        name: cert.name,
        url: cert.url || '',
        issuedBy: cert.issuedBy || '',
        startingDate: toIsoDate(cert.startingDate),
        endingDate: toIsoDate(cert.endingDate),
      });
      setCertificates(
        list.map((c) => ({
          id: c.certificateId,
          certificateId: c.certificateId,
          name: c.name || '',
          url: c.url || '',
          issuedBy: c.issuedBy || '',
          startingDate: c.startingDate || '',
          endingDate: c.endingDate || '',
        }))
      );
    } catch (err) {
      handleAuthError(err);
    }
  };

  const updateCertificateItem = async (certificateId, cert) => {
    try {
      const id = await ensureAdminExists(profile);
      const updatedDto = await portfolioApi.updateCertificate(id, certificateId, {
        name: cert.name,
        url: cert.url || '',
        issuedBy: cert.issuedBy || '',
        startingDate: toIsoDate(cert.startingDate),
        endingDate: toIsoDate(cert.endingDate),
      });
      setCertificates((prev) =>
        prev.map((c) =>
          (c.certificateId ?? c.id) === certificateId
            ? {
              id: updatedDto.certificateId,
              certificateId: updatedDto.certificateId,
              name: updatedDto.name || '',
              url: updatedDto.url || '',
              issuedBy: updatedDto.issuedBy || '',
              startingDate: updatedDto.startingDate || '',
              endingDate: updatedDto.endingDate || '',
            }
            : c
        )
      );
    } catch (err) {
      handleAuthError(err);
    }
  };

  const removeCertificateItem = async (cert) => {
    try {
      if (adminId && (cert.certificateId ?? cert.id) != null) {
        await portfolioApi.deleteCertificate(adminId, cert.certificateId ?? cert.id);
      }
      setCertificates((prev) => prev.filter((c) => c.id !== cert.id));
    } catch (err) {
      handleAuthError(err);
    }
  };

  const updateTechStack = (data) => {
    setTechStack(data);
  };

  const addProject = async (project) => {
    try {
      const id = await ensureAdminExists(profile);
      const parts = (project.duration || '').split(/[–-]/).map((s) => s.trim());
      const list = await portfolioApi.addProject(id, {
        title: project.title,
        role: project.role || '',
        description: project.description || '',
        liveUrl: project.link || '',
        sourceCodeUrl: project.sourceCodeUrl || '',
        image: project.imageUrl || '',
        technologies: project.tech || [],
        startingDate: toIsoDate(project.startingDate || parts[0]),
        endingDate: toIsoDate(project.endingDate || parts[1]),
      });
      const mapped = list.map((p, idx) => ({
        id: p.projectId,
        projectId: p.projectId,
        title: p.title,
        role: p.role,
        duration: formatYearRange(p.startingDate, p.endingDate),
        description: p.description,
        color: project.color || PROJECT_COLORS[idx % PROJECT_COLORS.length],
        metrics: (p.technologies || []).slice(0, 3),
        tech: p.technologies || [],
        link: p.liveUrl || '#',
        sourceCodeUrl: p.sourceCodeUrl || '',
        imageUrl: p.image || null,
        featured: idx < 2,
      }));
      setProjects(mapped);
    } catch (err) {
      handleAuthError(err);
    }
  };

  const updateProject = async (id, data) => {
    const existing = projects.find((p) => p.id === id);
    try {
      const parts = (data.duration || '').split(/[–-]/).map((s) => s.trim());
      const updatedDto = await portfolioApi.updateProject(adminId, existing?.projectId ?? id, {
        title: data.title,
        role: data.role || '',
        description: data.description || '',
        liveUrl: data.link || '',
        sourceCodeUrl: data.sourceCodeUrl || '',
        image: data.imageUrl || '',
        technologies: data.tech || [],
        startingDate: toIsoDate(data.startingDate || parts[0]),
        endingDate: toIsoDate(data.endingDate || parts[1]),
      });
      setProjects((prev) =>
        prev.map((p) =>
          p.id === id
            ? {
              ...p,
              ...data,
              id: updatedDto.projectId,
              projectId: updatedDto.projectId,
              title: updatedDto.title,
              role: updatedDto.role,
              description: updatedDto.description,
              tech: updatedDto.technologies || data.tech,
              link: updatedDto.liveUrl || data.link,
              imageUrl: updatedDto.image || data.imageUrl,
            }
            : p
        )
      );
    } catch (err) {
      handleAuthError(err);
    }
  };

  const deleteProject = async (id) => {
    const existing = projects.find((p) => p.id === id);
    try {
      if (adminId && existing?.projectId != null) {
        await portfolioApi.deleteProject(adminId, existing.projectId);
      }
      setProjects((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      handleAuthError(err);
    }
  };

  return (
    <PortfolioContext.Provider value={{
      adminId,
      isAuthenticated,
      authUsername,
      loading,
      backendSynced,
      backendError,
      login,
      updatePassword,
      logout,
      fetchFromBackend,
      profile, updateProfile,
      skills, addSkillItem, updateSkillItem, removeSkillItem,
      education, addEducationItem, updateEducationItem, removeEducationItem,
      experience, addExperienceItem, updateExperienceItem, removeExperienceItem,
      certificates, addCertificateItem, updateCertificateItem, removeCertificateItem,
      techStack, updateTechStack,
      projects, addProject, updateProject, deleteProject,
    }}>
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) throw new Error('usePortfolio must be used inside PortfolioProvider');
  return ctx;
}
