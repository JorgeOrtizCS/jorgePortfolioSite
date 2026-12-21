import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Download } from 'lucide-react'
import { CopyEmailButton } from '@/components/copy-email'
import { StatusPanel } from '@/components/status-panel'
import { competitions, current, hero, numbers, projects, site, story } from '@/lib/content'
import { formatDate, getPublishedPosts } from '@/lib/posts'

export default function HomePage() {
  const posts = getPublishedPosts()
  const latest = posts[0]
  const lastOp = competitions[0]
  const featured = projects.slice(0, 2)

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <span className="label">{hero.label}</span>

          <h1 className="hero-name">{hero.name}</h1>
          <p className="tagline">{hero.tagline}</p>

          <p>{hero.lede}</p>
          <p className="hero-ask">{hero.ask}</p>

          <div className="hero-actions">
            <Link className="btn btn-primary" href="/projects">
              See my work <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <a className="btn btn-secondary" href={site.resume} download>
              <Download size={18} aria-hidden="true" /> Resume
            </a>
            <CopyEmailButton />
          </div>
        </div>

        <figure className="hero-feature">
          <Link href={hero.feature.href}>
            <Image
              src={hero.feature.src}
              alt={hero.feature.alt}
              width={1600}
              height={1000}
              priority
              sizes="(max-width: 900px) 100vw, 480px"
            />
          </Link>
          <figcaption>{hero.feature.caption}</figcaption>
        </figure>
      </section>

      <p className="current">
        <span>Right now</span>
        {current}
      </p>

      <section className="section dash" aria-label="Status and track record">
        <StatusPanel
          latestPost={latest ? { title: latest.title, href: `/blog/${latest.slug}` } : null}
          lastOp={
            lastOp ? { name: lastOp.name, result: lastOp.result, href: lastOp.href } : null
          }
        />

        <div className="record">
          <span className="label">Track record</span>
          <div className="numbers">
            {numbers.map(({ value, label }) => (
              <div className="number" key={label}>
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="work">
        <div className="section-head section-head-row">
          <div>
            <span className="label">Featured work</span>
            <h2>What I&apos;ve built</h2>
          </div>
          <Link className="link" href="/projects">
            All projects <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid-2 featured">
          {featured.map((project) => (
            <article className="project has-cover" key={project.title}>
              {project.cover ? (
                <figure className="shot shot-inline">
                  <Image
                    src={project.cover.src}
                    alt={project.cover.alt}
                    width={1600}
                    height={1000}
                    sizes="(max-width: 900px) 100vw, 520px"
                  />
                </figure>
              ) : null}

              <div className="project-body">
                <div className="project-top">
                  <h3>{project.title}</h3>
                  <span className="pill is-live">{project.status}</span>
                </div>
                <p className="project-copy">{project.description}</p>
                <ul className="chips">
                  {project.stack.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
                {project.href ? (
                  <a className="link" href={project.href} {...(project.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer noopener' } : {})}>
                    {project.hrefLabel ?? 'View'} <ArrowUpRight size={17} aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="competitions">
        <div className="section-head">
          <span className="label">In the arena</span>
          <h2>Competitions</h2>
        </div>

        <ol className="ops">
          {competitions.map((op) => {
            const body = (
              <>
                <div className="op-meta">
                  <span className={`op-side is-${op.side.toLowerCase()}`}>{op.side}</span>
                  <span>{op.when}</span>
                </div>
                <div className="op-main">
                  <h3>
                    {op.name}
                    {op.href ? <ArrowUpRight size={18} aria-hidden="true" /> : null}
                  </h3>
                  <p>{op.detail}</p>
                </div>
                <strong className="op-result">{op.result}</strong>
              </>
            )

            return (
              <li key={op.name}>
                {op.href ? (
                  <Link className="op" href={op.href}>
                    {body}
                  </Link>
                ) : (
                  <div className="op">{body}</div>
                )}
              </li>
            )
          })}
        </ol>
      </section>

      <section className="section" id="story">
        <div className="section-head">
          <span className="label">The short version</span>
          <h2>{story.heading}</h2>
        </div>

        <blockquote className="story">
          {story.body.map((paragraph) => (
            <p key={paragraph.slice(0, 30)}>{paragraph}</p>
          ))}
        </blockquote>
      </section>

      {posts.length ? (
        <section className="section" id="writing">
          <div className="section-head section-head-row">
            <div>
              <span className="label">Writing</span>
              <h2>Latest from the blog</h2>
            </div>
            <Link className="link" href="/blog">
              All posts <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>

          <div className="post-list">
            {posts.slice(0, 3).map((post) => (
              <Link className="post-row" href={`/blog/${post.slug}`} key={post.slug}>
                <div className="post-top">
                  <span>{formatDate(post.date)}</span>
                  <span>{post.readingTime} read</span>
                </div>
                <h3>{post.title}</h3>
                <p>{post.summary}</p>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <section className="section">
        <div className="grid-2">
          <Link className="next-card" href="/about">
            <h3>
              Experience & skills <ArrowUpRight size={22} aria-hidden="true" />
            </h3>
            <p>Where I&apos;ve worked, what I use, certs, and school.</p>
          </Link>

          <Link className="next-card" href="/contact">
            <h3>
              Get in touch <ArrowUpRight size={22} aria-hidden="true" />
            </h3>
            <p>Hiring for security, or want to team up for a competition? Reach out.</p>
          </Link>
        </div>
      </section>
    </>
  )
}
