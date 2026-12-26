import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { schools } from '../data/schools'
import { searchIdeas, SUGGESTED_CHIPS } from '../lib/ideas'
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

// Fully audited schools only — capture-only records are listed in the
// index but are not audits yet, so they don't count here.
const AUDITED_COUNT = schools.filter((s) => !s.captureOnly).length

const STATS = [
  { num: String(schools.length), label: 'Schools Listed' },
  { num: String(AUDITED_COUNT), label: 'Fully Audited' },
  { num: '2026', label: 'Capture Year' },
  { num: '3', label: 'Free Examples Below' },
]

// A few real examples, free — pulled live from the same idea search
// members use, so every phrase traces to a named school in the index.
const FREE_EXAMPLE_QUERIES = [
  'I need ideas on student ticket sales',
  'Give me feature story ideas for track and field',
  'NIL marketplace ideas',
]
const FREE_EXAMPLES = FREE_EXAMPLE_QUERIES
  .map((q) => searchIdeas(q, { list: schools }).find((i) => i.evidence && i.evidence.length <= 160))
  .filter(Boolean)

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

      {/* HERO — idea search first */}
      <section className={styles.hero}>
        <div className={styles.heroImg}>
          <img src="/hero.png" alt="Varsity Content — Collegiate Athletics UX" />
          <div className={styles.heroOverlay} />
        </div>
        <div className={styles.heroContent}>
          <div className={styles.heroEyebrow}>Varsity Content · Est. 2026</div>
          <h1 className={styles.heroTitle}>
            See how other<br /><span>programs say it</span>
          </h1>
          <p className={styles.heroSub}>
            You need the phrase, the theme, the angle — by Friday.
            Search what you're working on, and see how {schools.length} college
            programs already say it, in their own words.
          </p>
          <form className={styles.ideaBox} onSubmit={goIdeas}>
            <input
              type="text"
              className={styles.ideaInput}
              placeholder="What are you working on?"
              value={ideaQuery}
              onChange={(e) => setIdeaQuery(e.target.value)}
              aria-label="What are you working on?"
            />
            <button type="submit" className={styles.heroPrimary}>Get ideas →</button>
          </form>
          <div className={styles.chips}>
            {SUGGESTED_CHIPS.map((c) => (
              <Link
                key={c.label}
                to={`/ideas?q=${encodeURIComponent(c.query)}`}
                className={styles.chip}
              >
                {c.label}
              </Link>
            ))}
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

        {/* FREE EXAMPLES */}
        <section className={styles.section}>
          <div className={styles.sectionHead}>
            <div className={styles.eyebrow}>Free Examples</div>
            <h2 className={styles.h2}>Real phrases, from real homepages</h2>
          </div>
          <p className={styles.lede}>
            No mock-ups and no invented copy. Each example below is the exact
            wording on a school's homepage, captured in June 2026 — the same
            material a search returns.
          </p>
          <div className={styles.exampleGrid}>
            {FREE_EXAMPLES.map((idea) => (
              <article key={idea.id} className={styles.exampleCard}>
                <div className={styles.exampleAngle}>{idea.angle}</div>
                <blockquote className={styles.exampleQuote}>“{idea.evidence}”</blockquote>
                <div className={styles.exampleSchool}>
                  <Link to={`/school/${idea.schoolId}`}>{idea.name}</Link>
                  <span> · {idea.division} · {idea.conference}</span>
                </div>
                {idea.stealIt && <p className={styles.exampleNote}>{idea.stealIt}</p>}
              </article>
            ))}
          </div>
          <div className={styles.moreCta}>
            <Link to="/ideas" className={styles.moreBtn}>Search for your theme</Link>
          </div>
        </section>

        {/* WHAT YOU CAN FIND */}
        <section className={styles.section}>
          <div className={styles.sectionHead}>
            <div className={styles.eyebrow}>What You Can Find</div>
            <h2 className={styles.h2}>Built for the working week</h2>
          </div>
          <div className={styles.aboutGrid}>
            <div className={styles.aboutText}>
              <p>
                Varsity Content is an independent index of collegiate athletics
                websites, read the way a practitioner reads them: what each
                homepage emphasizes, and how it says it.
              </p>
              <p style={{ marginTop: 16 }}>
                Bring the assignment — a ticket push, a feature story, a
                recruiting page — and leave with language other programs have
                already put in front of their fans.
              </p>
            </div>
            <ul className={styles.bulletList}>
              <li><strong>Phrases that carry a campaign</strong> — hero copy and headlines, quoted verbatim</li>
              <li><strong>Narrative themes</strong> — the story each homepage leads with, and why</li>
              <li><strong>Gameday and ticket ideas</strong> — how programs sell the next game</li>
              <li><strong>Recruiting, NIL, and streaming</strong> — placement and wording, school by school</li>
              <li><strong>Editorial notes on every audit</strong> — what we love, and where the opportunity sits</li>
            </ul>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className={styles.section}>
          <div className={styles.sectionHead}>
            <div className={styles.eyebrow}>How It Works</div>
            <h2 className={styles.h2}>Search. See it. Save it.</h2>
          </div>
          <div className={styles.stepGrid}>
            {[
              ['1 · Search a theme', 'Ask in plain words — “student ticket sales,” “track and field feature stories.” No filters to learn first.'],
              ['2 · See real examples', 'Every result names the school and quotes its homepage, so you can judge the phrasing in context.'],
              ['3 · Save what fits', 'Keep the ideas worth adapting in My Ideas, then work them off your checklist.'],
            ].map(([title, desc]) => (
              <div key={title} className={styles.step}>
                <div className={styles.featureTitle}>{title}</div>
                <p className={styles.featureDesc}>{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* COVERAGE */}
        <section className={styles.section}>
          <div className={styles.sectionHead}>
            <div className={styles.eyebrow}>Coverage</div>
            <h2 className={styles.h2}>The index behind the ideas</h2>
            <Link to="/index" className={styles.sectionLink}>See all {schools.length} schools →</Link>
          </div>
          <p className={styles.lede}>
            {schools.length} schools are listed today, {AUDITED_COUNT} of them with a full
            editorial audit — hero narrative, tickets, streaming, NIL, and the
            words on the page. Every school page stands on its own; compare
            programs side by side when you're ready.
          </p>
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
            <h2 className={styles.h2}>How the leagues say it</h2>
            <Link to="/leagues" className={styles.sectionLink}>See all {leagues.length} leagues →</Link>
          </div>
          <p className={styles.lede}>
            The same editorial eye, turned on the homepages of pro leagues,
            international bodies, emerging sports, and college conferences —
            {LEAGUE_CAPTURED_COUNT} of {leagues.length} captured so far. Borrow the
            phrasing and the themes; every example names its source.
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
            <div className={styles.eyebrow} style={{ color: 'rgba(255,255,255,0.5)' }}>Pricing</div>
            <h2 className={styles.pricingTeaserTitle}>Start free.<br />Go deeper with Scout.</h2>
            <p className={styles.pricingTeaserSub}>
              The directory and a first look are free. Scout ($39/month) and
              Agency ($129/month) open the full audits, comparisons, and export.
            </p>
            <div className={styles.pricingTeaserBtns}>
              <Link to="/pricing" className={styles.pricingTeaserPrimary}>See Pricing</Link>
              <Link to="/ideas" className={styles.pricingTeaserSecondary}>Try a Search First</Link>
            </div>
          </div>
        </section>

      </div>
    </div>
  )
}
