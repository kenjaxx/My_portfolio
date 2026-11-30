import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import {
  FaArrowRight,
  FaDownload,
  FaGithub,
  FaLinkedinIn,
  FaMapMarkerAlt,
} from 'react-icons/fa'
import RetroGrid from './RetroGrid'
import { ABOUT, CONTACT, TIMELINE_SKILLS } from '../data'
import { SKILL_ICONS } from '../skillIcons'
import { getDeviceTier } from '../utils/deviceTier'
import styles from './Hero.module.css'

/* ---------- Content ----------
   Location, resume and social links come from data.js so they stay in one place. */
const NAME = 'Kenji Ermita'
const ROLES = ['Software Developer']
const TAGLINE =
  'Building practical web applications and solving technical problems through modern technologies.'
const AVAILABILITY = 'Open to Opportunities'

// Read once at module load.
const tier = getDeviceTier()

/* ---------- Entrance animation ----------
   One calm, staggered fade-up. MotionConfig reducedMotion="user" in App.jsx
   removes the movement for visitors who prefer reduced motion. */
const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
}

const item = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
}

export default function Hero() {
  const sectionRef = useRef(null)
  const reduceMotion = useReducedMotion()

  // The WebGL grid only runs while the hero is on (or near) the screen.
  const [gridOn, setGridOn] = useState(true)

  // The grid fades out as the hero scrolls away. Only opacity is animated.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const gridOpacity = useTransform(scrollYProgress, [0.4, 0.95], [1, 0])

  useEffect(() => {
    const section = sectionRef.current
    if (!section || typeof IntersectionObserver === 'undefined') return undefined

    const observer = new IntersectionObserver(([entry]) => setGridOn(entry.isIntersecting), {
      rootMargin: '300px 0px',
    })
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  // A real anchor (works without JavaScript), but scrolled smoothly and
  // without putting "#projects" in the address bar.
  const scrollToProjects = (event) => {
    event.preventDefault()
    document
      .querySelector('#projects')
      ?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' })
  }

  return (
    <section ref={sectionRef} className={styles.hero}>
      {/* Background: soft glows, a faint grid floor, and a dark scrim that
          keeps the text readable on top of the grid. */}
      <div className={styles.orb1} aria-hidden="true" />
      <div className={styles.orb2} aria-hidden="true" />

      {!tier.lowPower && (
        <motion.div
          className={styles.gridLayer}
          style={reduceMotion ? undefined : { opacity: gridOpacity }}
          aria-hidden="true"
        >
          {gridOn && (
            <RetroGrid
              angle={65}
              cellSize={60}
              opacity={0.28}
              lineColor="rgba(0, 212, 255, 0.55)"
              maxPixelRatio={0.75}
              maxFps={24}
            />
          )}
        </motion.div>
      )}
      <div className={styles.scrim} aria-hidden="true" />

      <motion.div
        className={styles.inner}
        variants={container}
        initial="hidden"
        animate="visible"
      >
        {/* Availability */}
        <motion.div className={styles.status} variants={item}>
          <span className={styles.statusDot} aria-hidden="true" />
          {AVAILABILITY}
        </motion.div>

        {/* Name + role + tagline */}
        <motion.h1 className={styles.name} variants={item}>
          {NAME}
        </motion.h1>

        <motion.p className={styles.role} variants={item}>
          {ROLES.map((role, i) => (
            <span key={role} className={styles.roleItem}>
              {i > 0 && (
                <span className={styles.roleSep} aria-hidden="true">
                  |
                </span>
              )}
              {role}
            </span>
          ))}
        </motion.p>

        <motion.p className={styles.tagline} variants={item}>
          {TAGLINE}
        </motion.p>

        {ABOUT.location && (
          <motion.p className={styles.location} variants={item}>
            <FaMapMarkerAlt aria-hidden="true" />
            <span>{ABOUT.location}</span>
          </motion.p>
        )}

        {/* Actions */}
        <motion.div className={styles.actions} variants={item}>
          <div className={styles.ctaRow}>
            <a
              href="#projects"
              className="glass-btn glass-btn--accent"
              onClick={scrollToProjects}
            >
              View Projects
              <FaArrowRight size={14} aria-hidden="true" />
            </a>

            {CONTACT.resume && (
              <a href={CONTACT.resume} download className="glass-btn">
                <FaDownload size={14} aria-hidden="true" />
                Download Resume
              </a>
            )}
          </div>

          <span className={styles.actionsDivider} aria-hidden="true" />

          <div className={styles.socials}>
            {CONTACT.github && (
              <a
                href={CONTACT.github}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-btn glass-btn--icon"
                aria-label="GitHub profile (opens in a new tab)"
              >
                <FaGithub size={18} aria-hidden="true" />
              </a>
            )}
            {CONTACT.linkedin && (
              <a
                href={CONTACT.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-btn glass-btn--icon"
                aria-label="LinkedIn profile (opens in a new tab)"
              >
                <FaLinkedinIn size={18} aria-hidden="true" />
              </a>
            )}
          </div>
        </motion.div>

        {/* Static tech stack, from the same list the old timeline used */}
        <motion.div className={styles.tech} variants={item}>
          <p className={styles.techLabel}>Tech I work with</p>
          <ul className={styles.techList}>
            {TIMELINE_SKILLS.map((skill) => {
              const Icon = SKILL_ICONS[skill.name]
              return (
                <li key={skill.name} className={styles.chip}>
                  {Icon && (
                    <Icon
                      className={styles.chipIcon}
                      style={{ color: skill.color }}
                      aria-hidden="true"
                    />
                  )}
                  {skill.name}
                </li>
              )
            })}
          </ul>
        </motion.div>
      </motion.div>
    </section>
  )
}