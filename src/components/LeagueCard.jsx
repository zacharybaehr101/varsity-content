import styles from './LeagueCard.module.css'

const GROUP_LABELS = {
  us: 'US Pro',
  intl: 'International',
  emerging: 'Emerging',
  college: 'College',
}

const SUBGROUP_LABELS = {
  association: 'Association',
  'D-I': 'Division I',
  'D-II': 'Division II',
  'D-III': 'Division III',
  NAIA: 'NAIA',
}

export function groupLabel(league) {
  if (league.group === 'college') return SUBGROUP_LABELS[league.subgroup] || 'College'
  return GROUP_LABELS[league.group] || league.group
}

// A league row/card. Full detail on the Leagues page; compact on Home.
export default function LeagueCard({ league, compact = false }) {
  const captured = league.status === 'captured'
  const blocked = league.status === 'blocked'

  return (
    <article className={`${styles.card} ${compact ? styles.compact : ''}`}>
      <div className={styles.top}>
        <div>
          <h3 className={styles.name}>{league.name}</h3>
          <div className={styles.meta}>
            <span>{groupLabel(league)}</span>
            {captured && league.domain && (
              <span className={styles.domain}>{league.domain}</span>
            )}
          </div>
        </div>
        <span className={`${styles.status} ${captured ? styles.statusCaptured : blocked ? styles.statusBlocked : styles.statusComing}`}>
          {captured ? 'Captured' : blocked ? 'Blocked' : 'Capture coming'}
        </span>
      </div>

      {captured && (
        <>
          <div className={styles.hero}>
            <span className={styles.heroVerdict}>{league.heroVerdict}</span>
            <span className={styles.heroCopy}>&ldquo;{league.heroCopy}&rdquo;</span>
          </div>

          {!compact && (
            <>
              <dl className={styles.facts}>
                <div><dt>Tickets</dt><dd>{league.tickets}</dd></div>
                <div><dt>Streaming</dt><dd>{league.streaming}</dd></div>
                <div><dt>Shop</dt><dd>{league.shop}</dd></div>
                <div><dt>Fantasy</dt><dd>{league.fantasy}</dd></div>
                <div><dt>Social</dt><dd>{league.social}</dd></div>
                {league.cms && <div><dt>CMS</dt><dd>{league.cms}</dd></div>}
              </dl>

              {league.breakage && (
                <p className={styles.breakage}>
                  <strong>Breakage:</strong> {league.breakage}
                </p>
              )}

              {league.steals && league.steals.length > 0 && (
                <div className={styles.steals}>
                  <div className={styles.stealsHead}>Stealable ideas</div>
                  <ul>
                    {league.steals.map((s, i) => (
                      <li key={i}>
                        <span className={styles.stealTag}>{s.tag}</span> {s.text}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className={styles.capturedOn}>Captured {league.captureDate} · Wave {league.wave}</div>
            </>
          )}

          {compact && league.steals && league.steals.length > 0 && (
            <p className={styles.stealOne}>
              <span className={styles.stealTag}>{league.steals[0].tag}</span> {league.steals[0].text}
            </p>
          )}
        </>
      )}

      {blocked && (
        <p className={styles.blockedNote}>{league.blockedNote}</p>
      )}

      {!captured && !blocked && (
        <p className={styles.comingNote}>
          Homepage + up to 5 pillar pages, captured with the same method as the school audits. Capture coming.
        </p>
      )}
    </article>
  )
}
