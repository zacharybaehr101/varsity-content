import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { schools } from '../data/schools'
import { leagues } from '../data/leagues'
import SchoolCard from '../components/SchoolCard'
import LeagueCard from '../components/LeagueCard'
import styles from './Home.module.css'

const FEATURED = schools.slice(0, 3)

// Featured captured leagues — strong, distinct steals across the four
// groups: the NFL (gameday-live), Premier League (fan vote),
// PPA Tour (countdown + tickets), Big Ten (conference model).
const FEATURED_LEAGUE_NAMES = ['NFL', 'Premier League', 'PPA Tour', 'Big Ten']
const FEATURED_LEAGUES = FEATURED_LEAGUE_NAMES.map(
  (name) => leagues.find((l) => l.name === name)
).filter(Boolean)

const LEAGUE_CAPTURED_COUNT = leagues.filter((l) => l.status === 'captured').length

// Fully audited schools only — capture-only records (ASUN proof) are listed
// in the index but are not audits yet, so they don't count here.
const AUDITED_COUNT = schools.filter((s) => !s.captureOnly).length

const STATS = [
  { num: String(AUDITED_COUNT), label: 'Schools Audited' },
  { num: '10', label: 'Conferences' },
  { num: '26', label: 'Data Fields' },
  { num: '2026', label: 'Index Year' },
]

export default function Home() {
  const navigate = useNavigate()
  const [ideaQuery, setIdeaQuery] = useState('')

  const goIdeas = (e) => {
    e.preventDefault()
    const q = ideaQuery.trim()
    navigate(q ? `/ideas?q=${encodeURIComponent(q)}` : '/ideas')
  }

  return (
    <div className={styles.page}>

      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroImg}>
          <img src="/hero.png" alt="Varsity Content — Collegiate Athletics UX" />
          <div className={styles.heroOverlay} />
        </div>
        <div className={styles.heroContent}>
          <div className={styles.heroEyebrow}>The Definitive Resource · Est. 2026</div>
          <h1 className={styles.heroTitle}>
            Varsity<br /><span>Content</span>
          </h1>
          <p className={styles.heroSub}>
            Independent UX audits of {AUDITED_COUNT} collegiate athletics websites.<br />
            From Power 4 to NAIA — every school, honestly graded.
          </p>
          <form className={styles.ideaBox} onSubmit={goIdeas}>
            <input
              type="text"
              className={styles.ideaInput}
              placeholder="What do you need ideas for?"
              value={ideaQuery}
              onChange={(e) => setIdeaQuery(e.target.value)}
              aria-label="What do you need ideas for?"
            />
            <button type="submit" className={styles.heroPrimary}>Get ideas →</button>
          </form>
          <div className={styles.heroCtas}>
            <Link to="/index" className={styles.heroSecondary}>Explore the Index</Link>
            <Link to="/ideas" className={styles.heroSecondary}>Try: student ticket sales</Link>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <div className={styles.statsBar}>
        {STATS.map(s => (
          <div key={s.label} className={styles.stat}>
            <span className={styles.statNum}>{s.num}</span>
            <span className={styles.statLabel}>{s.label}</span>
          </div>
        ))}
      </div>

      <div className={styles.container}>

        {/* WHAT IS THIS */}
        <section className={styles.section}>
          <div className={styles.sectionHead}>
            <div className={styles.eyebrow}>About the Index</div>
            <h2 className={styles.h2}>What is Varsity Content?</h2>
          </div>
          <div className={styles.aboutGrid}>
            <div className={styles.aboutText}>
              <p>Varsity Content is the only independent, data-driven audit of collegiate athletics websites across all divisions and associations. We analyze every major element — CMS platform, navigation architecture, NIL integration, streaming discoverability, hero content strategy, and UX discipline — and distill it into actionable intelligence.</p>
              <p style={{marginTop: 16}}>Whether you're a digital agency pitching an athletic department, a solo consultant tracking conference rivals, or an AD benchmarking your own site, Varsity Content gives you the competitive intelligence you need — without hiring a research team.</p>
            </div>
            <div className={styles.aboutFeatures}>
              {[
                ['CMS Provider Data', 'Know exactly who powers every site — Sidearm, WMT, PrestoSports and beyond.'],
                ['26 Tracked Fields', 'From hero narrative type to NIL link placement and streaming platform.'],
                ['Editorial Analysis', 'UX critique written by practitioners, not algorithms.'],
                ['Data Export', 'CSV and tab-delimited export for agencies and research teams.'],
              ].map(([title, desc]) => (
                <div key={title} className={styles.feature}>
                  <span className={styles.featureIcon} aria-hidden="true" />
                  <div>
                    <div className={styles.featureTitle}>{title}</div>
                    <div className={styles.featureDesc}>{desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FEATURED SCHOOLS */}
        <section className={styles.section}>
          <div className={styles.sectionHead}>
            <div className={styles.eyebrow}>Featured Audits</div>
            <h2 className={styles.h2}>From the Index</h2>
            <Link to="/index" className={styles.sectionLink}>See all {schools.length} schools →</Link>
          </div>
          <div className={styles.cardList}>
            {FEATURED.map(school => (
              <SchoolCard key={school.id} school={school} locked={false} compact />
            ))}
          </div>
          <div className={styles.moreCta}>
            <Link to="/index" className={styles.moreBtn}>Browse All Schools</Link>
          </div>
        </section>

        {/* LEAGUES & CONFERENCES */}
        <section className={styles.section}>
          <div className={styles.sectionHead}>
            <div className={styles.eyebrow}>Leagues &amp; Conferences</div>
            <h2 className={styles.h2}>From the Leagues</h2>
            <Link to="/leagues" className={styles.sectionLink}>See all {leagues.length} leagues →</Link>
          </div>
          <p className={styles.leaguesIntro}>
            The same audit method, applied to the homepages of pro leagues, international
            bodies, emerging sports, and college conferences — {LEAGUE_CAPTURED_COUNT} captured
            so far, every finding a stealable idea.
          </p>
          <div className={styles.leagueList}>
            {FEATURED_LEAGUES.map((league) => (
              <LeagueCard key={league.id} league={league} compact />
            ))}
          </div>
          <div className={styles.moreCta}>
            <Link to="/leagues" className={styles.moreBtn}>Browse All Leagues</Link>
          </div>
        </section>

        {/* PRICING TEASER */}
        <section className={styles.pricingTeaser}>
          <div className={styles.pricingTeaserInner}>
            <div className={styles.eyebrow} style={{color: 'rgba(255,255,255,0.5)'}}>Unlock the Full Index</div>
            <h2 className={styles.pricingTeaserTitle}>Built for Agencies,<br />Consultants & Athletic Departments</h2>
            <p className={styles.pricingTeaserSub}>Free access gives you the directory. Scout and Agency unlock the full editorial analysis, comparison tools, and data export.</p>
            <div className={styles.pricingTeaserBtns}>
              <Link to="/pricing" className={styles.pricingTeaserPrimary}>See Pricing</Link>
              <Link to="/index" className={styles.pricingTeaserSecondary}>Browse Free First</Link>
            </div>
          </div>
        </section>

      </div>
    </div>
  )
}
