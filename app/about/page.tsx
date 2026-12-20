import type { Metadata } from 'next'
import { Download } from 'lucide-react'
import {
  about,
  certifications,
  education,
  experience,
  leadership,
  site,
  skills,
} from '@/lib/content'

export const metadata: Metadata = {
  title: 'About',
  description:
    'Background, experience, skills, certifications, and education for Jorge Ortiz, a cybersecurity-focused CS student at FAU.',
}

export default function AboutPage() {
  return (
    <>
      <header className="page-head">
        <span className="label">About</span>
        <h1>A bit of background</h1>
        <div className="prose-block">
          {about.map((paragraph) => (
            <p key={paragraph.slice(0, 30)}>{paragraph}</p>
          ))}
        </div>
        <div className="hero-actions">
          <a className="btn btn-secondary" href={site.resume} download>
            <Download size={18} aria-hidden="true" /> Download resume
          </a>
        </div>
      </header>

      <section className="section" id="experience">
        <div className="section-head">
          <span className="label">Experience</span>
          <h2>Where I&apos;ve worked</h2>
        </div>

        <div className="roles">
          {experience.map((role) => (
            <article className="role" key={`${role.org}-${role.start}`}>
              <div className="role-when">
                {role.start} &ndash; {role.end}
              </div>

              <div>
                <h3>{role.title}</h3>
                <p className="role-org">
                  {role.org} · {role.place}
                </p>
                <ul>
                  {role.bullets.map((bullet) => (
                    <li key={bullet.slice(0, 40)}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="skills">
        <div className="section-head">
          <span className="label">Skills</span>
          <h2>What I work with</h2>
        </div>

        <div className="grid-2">
          {skills.map(({ title, items }) => (
            <div className="card skill-group" key={title}>
              <h3>{title}</h3>
              <ul className="chips">
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="card skill-group certs">
          <h3>Certifications</h3>
          <ul className="cert-list">
            {certifications.map(({ name, status }) => (
              <li key={name}>
                <strong>{name}</strong>
                <span>{status}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" id="education">
        <div className="section-head">
          <span className="label">Education</span>
          <h2>School</h2>
        </div>

        <div className="grid-2">
          {education.map((entry) => (
            <div className="card edu" key={entry.school}>
              <h3>{entry.school}</h3>
              <p className="edu-meta">
                {entry.place} · {entry.date}
              </p>
              <p className="edu-degree">{entry.degree}</p>
              <p className="edu-detail">{entry.detail}</p>
            </div>
          ))}
        </div>

        <div className="card leadership">
          <span className="label">Leadership</span>

          {leadership.map((entry) => (
            <div className="leadership-entry" key={entry.org}>
              <h3>{entry.org}</h3>
              <p>
                {entry.role} <span className="dot">·</span> {entry.when}
              </p>
              <ul>
                {entry.bullets.map((bullet) => (
                  <li key={bullet.slice(0, 40)}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
