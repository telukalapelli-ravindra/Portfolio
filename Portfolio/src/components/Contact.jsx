import { Suspense, useState, useEffect, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { Float, Torus, Sphere, MeshDistortMaterial, OrbitControls } from '@react-three/drei';
import { motion } from 'framer-motion';
import { usePortfolio } from '../context/PortfolioContext';
import styles from './Contact.module.css';

const FALLBACK_RECIPIENT_EMAIL = 'telukalapelliravindra@gmail.com';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const EMAIL_PROVIDERS = [
  {
    id: 'gmail',
    label: 'Gmail',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
        <path fill="#EA4335" d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"/>
      </svg>
    ),
  },
  {
    id: 'outlook',
    label: 'Microsoft Outlook',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
        <path fill="#0078D4" d="M2 5.5A1.5 1.5 0 0 1 3.5 4h17A1.5 1.5 0 0 1 22 5.5v13a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 18.5v-13zm2.2 1.4v10.2l7.8-5.1-7.8-5.1zm15.6 0-7.8 5.1 7.8 5.1V6.9z"/>
      </svg>
    ),
  },
  {
    id: 'yahoo',
    label: 'Yahoo Mail',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
        <circle cx="12" cy="12" r="10" fill="#6001D2"/>
        <path fill="#fff" d="M7.5 7.5h2.2l2.3 4.3 2.3-4.3h2.2l-3.4 6.2V17h-2.2v-3.3L7.5 7.5z"/>
      </svg>
    ),
  },
  {
    id: 'default',
    label: 'Default Email App',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="2" y="4" width="20" height="16" rx="2"/>
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
      </svg>
    ),
  },
];

function resolveRecipientEmail(rawEmail) {
  const trimmed = (rawEmail || '').trim();
  if (EMAIL_REGEX.test(trimmed)) return trimmed;
  if (trimmed && !trimmed.includes('@') && trimmed.endsWith('.gmail.com')) {
    const fixed = trimmed.replace(/\.gmail\.com$/i, '@gmail.com');
    if (EMAIL_REGEX.test(fixed)) return fixed;
  }
  return FALLBACK_RECIPIENT_EMAIL;
}

function getDevicePlatform() {
  if (typeof navigator === 'undefined') {
    return { isMobile: false, isAndroid: false, isIOS: false };
  }
  const ua = navigator.userAgent || '';
  const isAndroid = /Android/i.test(ua);
  const isIOS = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isMobile = isAndroid || isIOS || /webOS|BlackBerry|IEMobile|Opera Mini/i.test(ua);
  return { isMobile, isAndroid, isIOS };
}

function ContactScene() {
  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[0,3,2]} intensity={2} color="#7c3aed" />
      <pointLight position={[0,-3,-2]} intensity={1.5} color="#f43f5e" />
      <hemisphereLight args={['#ffffff', '#222233', 0.8]} />
      <Float speed={1.5} floatIntensity={0.4}>
        <Sphere args={[0.8, 128, 128]}>
          <MeshDistortMaterial color="#7c3aed" distort={0.5} speed={2} roughness={0} metalness={0.2} transparent opacity={0.8} />
        </Sphere>
      </Float>
      <Float speed={2.5} floatIntensity={0.3}>
        <Torus args={[1.4, 0.03, 16, 100]} rotation={[Math.PI/4, 0, 0]}>
          <meshStandardMaterial color="#f43f5e" roughness={0} metalness={0.6} transparent opacity={0.7} />
        </Torus>
      </Float>
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={1.5} maxPolarAngle={Math.PI/1.8} minPolarAngle={Math.PI/2.5} />
    </>
  );
}

export default function Contact() {
  const { profile } = usePortfolio();
  const [form, setForm] = useState({ name: '', email: '', message: '', provider: '' });
  const [fieldErrors, setFieldErrors] = useState({});
  const [feedback, setFeedback] = useState(null); // { type: 'success'|'error', text: string, fallbackUrl?: string }
  const [sendStatus, setSendStatus] = useState(null); // { status: 'success'|'error', title: string, message: string, fallbackUrl?: string }
  const [isSubmitting, setIsSubmitting] = useState(false);
  const composeWindowRef = useRef(null);

  const recipientEmail = resolveRecipientEmail(profile.email);

  useEffect(() => {
    if (feedback?.type !== 'success') return undefined;
    const timer = setTimeout(() => {
      setFeedback(null);
    }, 6000);
    return () => clearTimeout(timer);
  }, [feedback]);

  useEffect(() => {
    if (!sendStatus?.awaitingClose || !composeWindowRef.current) return undefined;

    const checkComposeClosed = () => {
      try {
        if (composeWindowRef.current?.closed) {
          composeWindowRef.current = null;
          setSendStatus((prev) =>
            prev
              ? {
                  ...prev,
                  awaitingClose: false,
                  title: 'Thank you for reaching out!',
                  message:
                    'Your email compose tab has closed. If you clicked Send in your email application, your message has been delivered.',
                }
              : null
          );
          try {
            window.focus();
          } catch {
            // Ignore browser focus restriction
          }
        }
      } catch {
        // Ignore cross-origin window access errors
      }
    };

    const interval = setInterval(checkComposeClosed, 700);
    window.addEventListener('focus', checkComposeClosed);
    document.addEventListener('visibilitychange', checkComposeClosed);

    return () => {
      clearInterval(interval);
      window.removeEventListener('focus', checkComposeClosed);
      document.removeEventListener('visibilitychange', checkComposeClosed);
    };
  }, [sendStatus?.awaitingClose]);

  const buildEmailContent = () => {
    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();
    const subject = `Portfolio Contact - ${name}`;
    const body = message;
    return { name, email, message, subject, body };
  };

  const buildProviderUrls = (providerId, subject, body, senderEmail) => {
    const to = encodeURIComponent(recipientEmail);
    const su = encodeURIComponent(subject);
    const bd = encodeURIComponent(body);
    const sender = encodeURIComponent(senderEmail);

    switch (providerId) {
      case 'gmail': {
        const gmailWebComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&tf=cm&authuser=${sender}&to=${to}&su=${su}&body=${bd}`;
        const verifyLoginUrl = `https://accounts.google.com/AccountChooser?Email=${sender}&continue=${encodeURIComponent(gmailWebComposeUrl)}`;
        const androidAppUrl = `intent:${recipientEmail}?subject=${su}&body=${bd}#Intent;scheme=mailto;action=android.intent.action.SENDTO;package=com.google.android.gm;S.browser_fallback_url=${encodeURIComponent(verifyLoginUrl)};end`;
        const iosAppUrl = `googlegmail:///co?to=${to}&subject=${su}&body=${bd}`;
        return {
          webUrl: gmailWebComposeUrl,
          verifyLoginUrl,
          androidAppUrl,
          iosAppUrl,
        };
      }
      case 'outlook':
        return {
          webUrl: `https://outlook.office.com/mail/deeplink/compose?to=${to}&subject=${su}&body=${bd}&login_hint=${sender}`,
        };
      case 'yahoo':
        return {
          webUrl: `https://compose.mail.yahoo.com/?to=${to}&subject=${su}&body=${bd}`,
        };
      case 'default':
        return {
          webUrl: `mailto:${to}?subject=${su}&body=${bd}`,
        };
      default:
        return null;
    }
  };

  const getValidationErrors = ({ requireProvider = true } = {}) => {
    const errors = {};
    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();

    if (!name) {
      errors.name = 'Please enter your name.';
    }
    if (!email) {
      errors.email = 'Please enter your email address.';
    } else if (!EMAIL_REGEX.test(email)) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!message) {
      errors.message = 'Please enter a message.';
    }
    if (requireProvider && !form.provider) {
      errors.provider = 'Please select your preferred email provider.';
    }
    return errors;
  };

  const validateFields = ({ requireProvider = true } = {}) => {
    const errors = getValidationErrors({ requireProvider });
    setFieldErrors(errors);
    return { valid: Object.keys(errors).length === 0, errors };
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setFieldErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
  };

  const handleCopyMessage = async () => {
    setFeedback(null);
    const { valid } = validateFields({ requireProvider: false });
    if (!valid) {
      setFeedback({ type: 'error', text: 'Please fix the highlighted fields before copying your message.' });
      return;
    }

    const { body } = buildEmailContent();
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(body);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = body;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'absolute';
        textarea.style.left = '-9999px';
        document.body.appendChild(textarea);
        textarea.select();
        const copied = document.execCommand('copy');
        document.body.removeChild(textarea);
        if (!copied) throw new Error('Clipboard copy failed');
      }
      setFeedback({ type: 'success', text: 'Message copied successfully!' });
    } catch {
      setFeedback({ type: 'error', text: 'Unable to copy message to clipboard. Please copy it manually.' });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const errors = getValidationErrors({ requireProvider: true });
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setFeedback({ type: 'error', text: 'Please fix the highlighted fields before sending.' });
      return;
    }

    const { email, subject, body } = buildEmailContent();
    const urls = buildProviderUrls(form.provider, subject, body, email);
    if (!urls?.webUrl) {
      setSendStatus({
        status: 'error',
        title: 'Failed to send',
        message: 'Unsupported email provider selected.',
      });
      return;
    }

    const platform = getDevicePlatform();

    if (form.provider === 'default') {
      setFieldErrors({});
      setFeedback(null);
      setIsSubmitting(true);
      try {
        window.location.href = urls.webUrl;
        setSendStatus({
          status: 'success',
          title: 'Email draft opened!',
          message: 'Your default email application has been opened. Please review and click Send in your email application.',
        });
      } finally {
        setIsSubmitting(false);
      }
      return;
    }

    if (platform.isMobile && form.provider === 'gmail') {
      setFieldErrors({});
      setFeedback(null);
      setIsSubmitting(true);
      try {
        const appUrl = platform.isAndroid ? urls.androidAppUrl : urls.iosAppUrl;
        window.location.href = appUrl;

        // If iOS Gmail app isn't installed or didn't take focus, fall back to Google AccountChooser login/verify
        if (platform.isIOS) {
          setTimeout(() => {
            if (!document.hidden) {
              window.location.href = urls.verifyLoginUrl;
            }
          }, 1400);
        }

        setSendStatus({
          status: 'success',
          title: 'Redirected to Gmail App',
          message: `Opened Gmail to send your message. If "${email}" is not logged into your Gmail app, verify and sign in with Google below before sending.`,
          verifyLoginUrl: urls.verifyLoginUrl,
          appFallbackUrl: appUrl,
          enteredEmail: email,
        });
      } finally {
        setIsSubmitting(false);
      }
      return;
    }

    if (platform.isMobile) {
      setFieldErrors({});
      setFeedback(null);
      setIsSubmitting(true);
      try {
        window.location.href = urls.webUrl;
        setSendStatus({
          status: 'success',
          title: 'Email draft opened!',
          message: 'Your email provider has been opened. Please review and click Send in your email application.',
          fallbackUrl: urls.webUrl,
        });
      } finally {
        setIsSubmitting(false);
      }
      return;
    }

    // Desktop: open synchronously in a new tab before any React state mutations
    const popup = window.open(urls.webUrl, '_blank');
    setFieldErrors({});
    setFeedback(null);
    setIsSubmitting(true);
    try {
      if (popup) {
        composeWindowRef.current = popup;
        setSendStatus({
          status: 'success',
          awaitingClose: true,
          title: 'Email draft opened!',
          message: 'Your email draft has been opened in a new tab. Please review and click Send in your email application.',
          verifyLoginUrl: urls.verifyLoginUrl,
          enteredEmail: email,
          fallbackUrl: urls.webUrl,
        });
      } else {
        setSendStatus({
          status: 'error',
          title: 'Failed to open email tab',
          message: 'Your browser blocked opening a new tab. Please allow popups or click the button below to open your email compose page.',
          fallbackUrl: urls.webUrl,
          verifyLoginUrl: urls.verifyLoginUrl,
          enteredEmail: email,
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className={styles.section}>
      <div className={styles.inner}>
        <motion.div className={styles.content} initial={{ opacity:0, x:-40 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }} transition={{ duration:0.7 }}>
          <span className="section-label">Get In Touch</span>
          <h2 className={styles.title}>Let's build something <span className="gradient-text">remarkable</span></h2>
          <p className={styles.subtitle}>Whether you have a project in mind, a role to fill, or just want to say hello — my inbox is always open.</p>
          <div className={styles.contactLinks}>
            <a href={`mailto:${recipientEmail}`} className={styles.contactLink}>
              <div className={styles.linkIcon}>✉</div>
              <div><p className={styles.linkLabel}>Email</p><p className={styles.linkValue}>{recipientEmail}</p></div>
            </a>
            {profile.github && (
              <a
                href={profile.github.startsWith('http') ? profile.github : `https://github.com/${profile.github.replace(/^\/+/, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.contactLink}
              >
                <div className={styles.linkIcon}>⌨</div>
                <div><p className={styles.linkLabel}>GitHub</p><p className={styles.linkValue}>View my code</p></div>
              </a>
            )}
            <a
              href={
                profile.linkedin
                  ? profile.linkedin.startsWith('http')
                    ? profile.linkedin
                    : profile.linkedin.includes('linkedin.com')
                      ? `https://${profile.linkedin.replace(/^\/+/, '')}`
                      : `https://www.linkedin.com/in/${profile.linkedin.replace(/^\/+/, '')}`
                  : 'https://www.linkedin.com'
              }
              target="_blank"
              rel="noopener noreferrer"
              className={styles.contactLink}
            >
              <div className={styles.linkIcon}>💼</div>
              <div>
                <p className={styles.linkLabel}>LinkedIn</p>
                <p className={styles.linkValue}>{profile.linkedin ? 'Connect with me' : 'Add LinkedIn URL in Admin'}</p>
              </div>
            </a>
          </div>
          <div className={styles.canvas}>
            <Canvas camera={{ position:[0,0,4], fov:55 }} gl={{ antialias:true, alpha:true }} dpr={[1,2]}>
              <Suspense fallback={null}><ContactScene /></Suspense>
            </Canvas>
          </div>
        </motion.div>

        <motion.div className={styles.formWrapper} initial={{ opacity:0, x:40 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }} transition={{ duration:0.7, delay:0.1 }}>
          {sendStatus ? (
            <div className={styles.successState} role="status" aria-live="polite">
              <div className={sendStatus.status === 'success' ? styles.successIcon : styles.errorIcon}>
                {sendStatus.status === 'success' ? '✓' : '✕'}
              </div>
              <h3>{sendStatus.title}</h3>
              <p>{sendStatus.message}</p>
              {sendStatus.verifyLoginUrl && (
                <a
                  href={sendStatus.verifyLoginUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.submitBtn}
                  style={{ textDecoration: 'none' }}
                >
                  Verify / Sign in as {sendStatus.enteredEmail} →
                </a>
              )}
              {sendStatus.appFallbackUrl && (
                <a
                  href={sendStatus.appFallbackUrl}
                  style={{ fontWeight: 600, color: 'var(--primary)' }}
                >
                  Open Gmail App Again →
                </a>
              )}
              {sendStatus.fallbackUrl && (
                <a
                  href={sendStatus.fallbackUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontWeight: 600, color: 'var(--primary)' }}
                >
                  Open Email Compose Page →
                </a>
              )}
              <button
                type="button"
                className={styles.resetBtn}
                onClick={() => {
                  if (sendStatus.status === 'success') {
                    setForm({ name: '', email: '', message: '', provider: '' });
                  }
                  setSendStatus(null);
                  setFeedback(null);
                }}
              >
                {sendStatus.status === 'success' ? 'Send another message' : 'Try again'}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className={styles.form} noValidate>
            <h3 className={styles.formTitle}>Send me a message</h3>
            <div className={styles.field}>
              <label className={styles.label}>Your Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Jane Smith"
                required
                className={`${styles.input} ${fieldErrors.name ? styles.inputError : ''}`}
              />
              {fieldErrors.name && <span className={styles.fieldError}>{fieldErrors.name}</span>}
            </div>
            <div className={styles.field}>
              <label className={styles.label}>Email Address</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="jane@company.com"
                required
                className={`${styles.input} ${fieldErrors.email ? styles.inputError : ''}`}
              />
              {fieldErrors.email && <span className={styles.fieldError}>{fieldErrors.email}</span>}
            </div>
            <div className={styles.field}>
              <label className={styles.label}>Message</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about your project..."
                required
                rows={5}
                className={`${styles.textarea} ${fieldErrors.message ? styles.inputError : ''}`}
              />
              {fieldErrors.message && <span className={styles.fieldError}>{fieldErrors.message}</span>}
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Preferred Email Provider *</label>
              <div className={styles.providerGrid} role="radiogroup" aria-label="Email provider">
                {EMAIL_PROVIDERS.map((p) => {
                  const selected = form.provider === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      className={`${styles.providerCard} ${selected ? styles.providerCardActive : ''}`}
                      onClick={() => {
                        setForm((prev) => ({ ...prev, provider: p.id }));
                        if (fieldErrors.provider) {
                          setFieldErrors((prev) => ({ ...prev, provider: '' }));
                        }
                        if (feedback?.type === 'error') setFeedback(null);
                      }}
                    >
                      <span className={styles.providerIcon}>{p.icon}</span>
                      <span>{p.label}</span>
                    </button>
                  );
                })}
              </div>
              {fieldErrors.provider && <span className={styles.fieldError}>{fieldErrors.provider}</span>}
            </div>

            {feedback && (
              <div
                className={feedback.type === 'error' ? styles.feedbackError : styles.feedbackSuccess}
                role="status"
                aria-live="polite"
              >
                <span className={styles.feedbackIcon} aria-hidden="true">
                  {feedback.type === 'error' ? (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" y1="8" x2="12" y2="12" />
                      <line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                  ) : (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                  )}
                </span>
                <div className={styles.feedbackBody}>
                  <p style={{ margin: 0 }}>{feedback.text}</p>
                  {feedback.fallbackUrl && (
                    <a
                      href={feedback.fallbackUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ display: 'inline-block', marginTop: '6px', fontWeight: 600, color: 'inherit' }}
                    >
                      Open Email Compose Page →
                    </a>
                  )}
                </div>
                {feedback.type === 'error' && (
                  <button
                    type="button"
                    className={styles.feedbackDismiss}
                    onClick={() => setFeedback(null)}
                    aria-label="Dismiss error"
                  >
                    ×
                  </button>
                )}
              </div>
            )}

            <div className={styles.actionsRow}>
              <button type="submit" className={styles.submitBtn} disabled={isSubmitting}>
                {isSubmitting ? 'Opening...' : 'Send Message'}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>
              </button>
              <button type="button" className={styles.copyBtn} onClick={handleCopyMessage}>
                Copy Message
              </button>
            </div>
          </form>
          )}
        </motion.div>
      </div>

      <div className={styles.footer}>
        <p>© {new Date().getFullYear()} {profile.name}. Built with React &amp; Three.js</p>
        <div className={styles.footerDot} />
        <p>Designed with ♥ using the Lumina Design System</p>
      </div>
    </section>
  );
}
