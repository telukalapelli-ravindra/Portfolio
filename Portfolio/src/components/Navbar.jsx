import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { usePortfolio } from '../context/PortfolioContext';
import styles from './Navbar.module.css';

const navLinks = [
  { label: 'Work', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const { profile, isAuthenticated } = usePortfolio();
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('');
  const lastScrollY = useRef(0);

  useEffect(() => {
    lastScrollY.current = window.scrollY || 0;
    const onScroll = () => {
      const currentY = window.scrollY || 0;
      setScrolled(currentY > 40);

      if (currentY <= 40) {
        setVisible(true);
      } else if (currentY > lastScrollY.current + 6 && currentY > 80) {
        setVisible(false);
        setMenuOpen(false);
      } else if (currentY < lastScrollY.current - 4) {
        setVisible(true);
      }
      lastScrollY.current = currentY;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (href) => {
    setActive(href);
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* Desktop Floating Dock */}
      <motion.nav
        className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: visible || menuOpen ? 0 : -110, opacity: visible || menuOpen ? 1 : 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        style={{ pointerEvents: visible || menuOpen ? 'auto' : 'none' }}
      >
        {/* Logo */}
        <a className={styles.logo} href="#hero" onClick={() => setActive('')}>
          <span className={styles.logoDot} />
          <span>{profile.name || profile.fullName || 'Portfolio'}</span>
        </a>

        {/* Desktop Links */}
        <ul className={styles.links}>
          {navLinks.map((link) => (
            <li key={link.href}>
              <button
                className={`${styles.link} ${active === link.href ? styles.active : ''}`}
                onClick={() => handleNav(link.href)}
              >
                {link.label}
                {active === link.href && (
                  <motion.span
                    className={styles.activeIndicator}
                    layoutId="nav-indicator"
                  />
                )}
              </button>
            </li>
          ))}
          <li>
            {isAuthenticated ? (
              <Link to="/admin" className={styles.link} style={{ opacity: 0.85 }}>
                ⚙ Admin
              </Link>
            ) : (
              <Link to="/login" className={styles.link} style={{ opacity: 0.85 }}>
                Login
              </Link>
            )}
          </li>
        </ul>

        {/* Mobile Hamburger */}
        <button
          className={styles.hamburger}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={menuOpen ? styles.barOpen1 : styles.bar} />
          <span className={menuOpen ? styles.barOpen2 : styles.bar} />
          <span className={menuOpen ? styles.barOpen3 : styles.bar} />
        </button>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className={styles.mobileMenu}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {navLinks.map((link, i) => (
              <motion.button
                key={link.href}
                className={styles.mobileLink}
                onClick={() => handleNav(link.href)}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.07 }}
              >
                {link.label}
              </motion.button>
            ))}
            {isAuthenticated ? (
              <Link
                to="/admin"
                className={styles.mobileLink}
                onClick={() => setMenuOpen(false)}
              >
                ⚙ Admin Panel
              </Link>
            ) : (
              <Link
                to="/login"
                className={styles.mobileLink}
                onClick={() => setMenuOpen(false)}
              >
                Login
              </Link>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
