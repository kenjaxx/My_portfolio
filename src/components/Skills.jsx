import { motion } from 'framer-motion'
import { FaCode, FaReact, FaServer, FaDatabase, FaTools, FaCloud } from 'react-icons/fa'
import { useInView } from '../hooks/useInView'
import { SKILL_CATEGORIES } from '../data'
import { SKILL_ICONS } from '../skillIcons'
import styles from './Skills.module.css'

// Same heading entrance as About, Certifications and Projects.
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: 'easeOut' },
  }),
}

// One icon per category, keyed by the `key` field in SKILL_CATEGORIES (data.js).
const CATEGORY_ICONS = {
  languages: FaCode,
  frontend: FaReact,
  backend: FaServer,
  database: FaDatabase,
  tools: FaTools,
  cloud: FaCloud,
}

export default function Skills() {
  const [ref, inView] = useInView()
  const state = inView ? 'visible' : 'hidden'

  return (
    <section id="skills" className={styles.section} ref={ref} aria-labelledby="skills-heading">
      <div className={styles.inner}>
        <motion.p
          className={styles.label}
          variants={fadeUp}
          initial="hidden"
          animate={state}
          custom={0}
          aria-hidden="true"
        >
          &gt; skills
        </motion.p>
        <motion.h2
          id="skills-heading"
          className={styles.title}
          variants={fadeUp}
          initial="hidden"
          animate={state}
          custom={1}
        >
          Technical Skills
        </motion.h2>

        <ul className={styles.grid}>
          {SKILL_CATEGORIES.map((category, index) => {
            const CategoryIcon = CATEGORY_ICONS[category.key] ?? FaCode
            return (
              <motion.li
                key={category.key}
                className={styles.card}
                style={{ '--accent': category.accent }}
                variants={fadeUp}
                initial="hidden"
                animate={state}
                custom={index * 0.5 + 2}
              >
                <div className={styles.cardHead}>
                  <span className={styles.cardIcon} aria-hidden="true">
                    <CategoryIcon />
                  </span>
                  <h3 className={styles.cardTitle}>{category.label}</h3>
                </div>

                <ul className={styles.badges}>
                  {category.skills.map((name) => {
                    const Icon = SKILL_ICONS[name]
                    return (
                      <li key={name} className={styles.badge}>
                        {Icon && <Icon className={styles.badgeIcon} aria-hidden="true" />}
                        {name}
                      </li>
                    )
                  })}
                </ul>
              </motion.li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}