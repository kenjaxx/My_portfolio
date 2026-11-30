import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaGraduationCap, FaBriefcase } from 'react-icons/fa'
import { useInView } from '../hooks/useInView'
import { PROFILE, ABOUT } from '../data'
import styles from './About.module.css'

// Same heading entrance as the other sections, so the page feels consistent.
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: 'easeOut' },
  }),
}

// The content below the heading fades in once, as a single block.
const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { delay: 0.2, duration: 0.6, ease: 'easeOut' } },
}

/* ---------- Photo ---------- */

function Photo() {
  const [errored, setErrored] = useState(false)

  return (
    <div className={styles.photoWrap}>
      <div className={styles.photoFrame}>
        {errored || !PROFILE.aboutPhoto ? (
          <div className={styles.photoFallback} role="img" aria-label="Kenji Ermita">
            KE
          </div>
        ) : (
          <img
            src={PROFILE.aboutPhoto}
            alt="Kenji Ermita"
            className={styles.photo}
            width={800}
            height={800}
            loading="lazy"
            decoding="async"
            onError={() => setErrored(true)}
          />
        )}
      </div>
    </div>
  )
}

/* ---------- School / company logo ----------
   The logo is decorative (the name is written next to it). If the image is
   missing, an icon takes its place so the layout never shifts. */

function LogoBadge({ src, Icon }) {
  const [errored, setErrored] = useState(false)

  if (!src || errored) {
    return (
      <span className={styles.logoFallback} aria-hidden="true">
        <Icon />
      </span>
    )
  }

  return (
    <img
      src={src}
      alt=""
      className={styles.logo}
      width={44}
      height={44}
      loading="lazy"
      decoding="async"
      onError={() => setErrored(true)}
    />
  )
}

/* ---------- Section ---------- */

export default function About() {
  const [ref, inView] = useInView()
  const { education, experience } = ABOUT
  const state = inView ? 'visible' : 'hidden'

  return (
    <section id="about" className={styles.section} ref={ref} aria-labelledby="about-heading">
      <div className={styles.inner}>
        <motion.p
          className={styles.label}
          variants={fadeUp}
          initial="hidden"
          animate={state}
          custom={0}
          aria-hidden="true"
        >
          &gt; about
        </motion.p>
        <motion.h2
          id="about-heading"
          className={styles.title}
          variants={fadeUp}
          initial="hidden"
          animate={state}
          custom={1}
        >
          {ABOUT.heading}
        </motion.h2>

        <motion.div className={styles.grid} variants={fadeIn} initial="hidden" animate={state}>
          <div className={styles.photoCol}>
            <Photo />
          </div>

          <div className={styles.textCol}>
            <p className={styles.intro}>{ABOUT.intro}</p>

            <div className={styles.rows}>
              {/* Education */}
              <div className={styles.row}>
                <h3 className={styles.rowTitle}>Education</h3>
                <div className={styles.rowBody}>
                  <LogoBadge src={PROFILE.schoolLogo} Icon={FaGraduationCap} />
                  <div className={styles.detail}>
                    <h4 className={styles.itemTitle}>{education.degree}</h4>
                    <p className={styles.itemSub}>{education.school}</p>
                    <p className={styles.itemMeta}>Graduated {education.graduated}</p>
                  </div>
                </div>
              </div>

              {/* Professional background: the internship is finished, and the
                  badge says so. */}
              <div className={styles.row}>
                <h3 className={styles.rowTitle}>Professional background</h3>
                <div className={styles.rowBody}>
                  <LogoBadge src={PROFILE.experienceLogo} Icon={FaBriefcase} />
                  <div className={styles.detail}>
                    <div className={styles.itemHead}>
                      <h4 className={styles.itemTitle}>{experience.role}</h4>
                      <span className={styles.status}>{experience.status}</span>
                    </div>
                    <p className={styles.itemSub}>{experience.company}</p>
                    <p className={styles.itemMeta}>{experience.location}</p>

                    <p className={styles.listLabel}>Responsibilities included</p>
                    <ul className={styles.list}>
                      {experience.responsibilities.map((task) => (
                        <li key={task}>{task}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}