import { Link, Navigate, useParams } from 'react-router-dom'
import { leagues } from '../data/leagues'
import { groupLabel, leagueById, peerGroupFor, similarLeagues } from '../lib/leagues'
import LeagueCompare from '../components/LeagueCompare'
import styles from './LeagueDetail.module.css'

export default function LeagueDetail() {
  const { id } = useParams()
  const league = leagueById(id)

  if (!league) return <Navigate to="/leagues" />

  const captured = league.status === 'captured'
  const blocked = league.status === 'blocked'
  const peerGroup = peerGroupFor(league)
  const peers = similarLeagues(league)
  const shownPeers = peers.slice(0, 12)
  const prev = leagues.find((l) => l.id === league.id - 1)
  const next = leagues.find((l) => l.id === league.id + 1)

  const doors = captured
    ? [
        ['Tickets / watch', league.tickets],
        ['Streaming', league.streaming],
        ['Shop', league.shop],
        ['Fantasy', league.fantasy],
        ['Social', league.social],
        ...(league.cms ? [['CMS', league.cms]] : []),
      ]
    : []

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={styles.headerInner}>
          <div className={styles.eyebrow}>
            <Link to="/leagues">Leagues &amp; Conferences</Link> · {groupLabel(league)}
          </div>
          <h1 className={styles.title}>{league.name}</h1>
          <div className={styles.meta}>
            <span
              className={`${styles.status} ${captured ? styles.statusCaptured : blocked ? styles.statusBlocked : styles.statusComing}`}
            >
              {captured ? 'Captured' : blocked ? 'Capture blocked' : 'Capture coming'}
            </span>
            {captured && league.domain && (
              <span className={styles.domain}>{league.domain}</span>
            )}
            {captured && (
              <span className={styles.capturedOn}>
                Captured {league.captureDate} · Wave {league.wave}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className={styles.container}>
        {captured && (
          <>
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>What the homepage leads with</h2>
              <p className={styles.lede}>
                The hero emphasis is <strong>{league.heroVerdict}</strong> — the
                first thing a fan meets, in the league&rsquo;s own words:
              </p>
              <blockquote className={styles.heroCopy}>
                &ldquo;{league.heroCopy}&rdquo;
              </blockquote>
            </section>

            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>The doors</h2>
              <p className={styles.lede}>
                How this homepage routes a fan to tickets, streams, shop, and
                everything after the hero.
              </p>
              <dl className={styles.facts}>
                {doors.map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
              {league.breakage && (
                <p className={styles.breakage}>
                  <strong>Breakage:</strong> {league.breakage}
                </p>
              )}
            </section>

            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>Stealable ideas</h2>
              <p className={styles.lede}>
                Traced to the {league.captureDate} capture of {league.domain}.
                Borrow the phrasing, keep the receipt.
              </p>
              <ul className={styles.steals}>
                {league.steals.map((s, i) => (
                  <li key={i}>
                    <span className={styles.stealTag}>{s.tag}</span> {s.text}
                  </li>
                ))}
              </ul>
            </section>
          </>
        )}

        {blocked && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Capture blocked</h2>
            <p className={styles.lede}>
              We couldn&rsquo;t capture this league&rsquo;s homepage, so this
              page records only what was verified — nothing is invented to
              fill the gap.
            </p>
            <p className={styles.blockedNote}>{league.blockedNote}</p>
          </section>
        )}

        {!captured && !blocked && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Capture coming</h2>
            <p className={styles.lede}>
              Homepage + up to 5 pillar pages, captured with the same method
              as the school audits.
            </p>
          </section>
        )}

        {peerGroup && peers.length > 0 && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Similar leagues</h2>
            <p className={styles.lede}>
              {league.name} is one of {peers.length + 1} in its group —{' '}
              {peerGroup.label}. Same world, same jobs: see how the
              neighbors say it.
            </p>
            <ul className={styles.peerList}>
              {shownPeers.map((peer) => (
                <li key={peer.id}>
                  <Link to={`/league/${peer.id}`} className={styles.peerRow}>
                    <span className={styles.peerName}>{peer.name}</span>
                    <span className={styles.peerMeta}>{groupLabel(peer)}</span>
                    <span className={styles.peerStatus}>
                      {peer.status === 'captured'
                        ? 'Captured'
                        : peer.status === 'blocked'
                          ? 'Capture blocked'
                          : 'Capture coming'}
                    </span>
                    <span className={styles.peerArrow} aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
            {peers.length > shownPeers.length && (
              <Link to={`/leagues?group=${peerGroup.id}`} className={styles.peerSeeAll}>
                See all {peers.length + 1} in {peerGroup.label} →
              </Link>
            )}
          </section>
        )}

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Compare {league.name}</h2>
          <p className={styles.lede}>
            Put this league next to others — same fields, side by side, no
            verdict and no ranking. 2 leagues free · up to 4 with Scout · up
            to 8 with Agency.
          </p>
          <LeagueCompare key={league.id} initialLeague={league} />
        </section>

        <nav className={styles.leagueNav}>
          {prev ? (
            <Link to={`/league/${prev.id}`} className={styles.leagueNavBtn}>
              ← {prev.name}
            </Link>
          ) : (
            <span />
          )}
          <Link to="/leagues" className={styles.leagueNavBtn}>
            All leagues
          </Link>
          {next ? (
            <Link to={`/league/${next.id}`} className={styles.leagueNavBtn}>
              {next.name} →
            </Link>
          ) : (
            <span />
          )}
        </nav>
      </div>
    </div>
  )
}
