import { useParams, useNavigate } from 'react-router-dom';
import { HEAD_TO_HEAD, TEAMS } from '../data/mockData';
import { TeamLogo } from '../components/MatchComponents';

export default function HeadToHeadScreen() {
  const { id } = useParams();
  const navigate = useNavigate();
  const h2h = HEAD_TO_HEAD[id];

  if (!h2h) return (
    <div className="app-container">
      <div className="topbar"><button className="back-btn" onClick={() => navigate(-1)}>← Head to Head</button></div>
      <div className="empty-state"><div className="empty-icon">⚔️</div><div className="empty-text">No H2H data available</div></div>
    </div>
  );

  const t1 = TEAMS[h2h.team1Id];
  const t2 = TEAMS[h2h.team2Id];
  const t1Pct = Math.round((h2h.team1Wins / h2h.totalMatches) * 100);
  const t2Pct = Math.round((h2h.team2Wins / h2h.totalMatches) * 100);
  const nrPct = 100 - t1Pct - t2Pct;

  return (
    <div className="app-container">
      <div className="topbar">
        <button className="back-btn" onClick={() => navigate(-1)}>← Head to Head</button>
      </div>
      <div className="section gap-16">
        <div className="card card-elevated">
          {/* Team logos & total */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around', marginBottom: 16 }}>
            <div style={{ textAlign: 'center' }}>
              <TeamLogo teamId={h2h.team1Id} size="lg" />
              <div className="fw-700 mt-8">{t1.shortName}</div>
              <div className="text-sm" style={{ color: 'var(--primary)' }}>{h2h.team1Wins} wins</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div className="text-xs text-muted">Total</div>
              <div style={{ fontSize: 28, fontWeight: 700 }}>{h2h.totalMatches}</div>
              <div className="text-xs text-muted">matches</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <TeamLogo teamId={h2h.team2Id} size="lg" />
              <div className="fw-700 mt-8">{t2.shortName}</div>
              <div className="text-sm" style={{ color: 'var(--primary)' }}>{h2h.team2Wins} wins</div>
            </div>
          </div>

          {/* Win bar */}
          <div className="h2h-bar">
            <div style={{ width: `${t1Pct}%`, background: t1.color }}>{h2h.team1Wins}</div>
            {nrPct > 0 && <div style={{ width: `${nrPct}%`, background: '#666' }}>{h2h.noResults}</div>}
            <div style={{ width: `${t2Pct}%`, background: t2.color }}>{h2h.team2Wins}</div>
          </div>

          {/* Stats grid */}
          <div className="h2h-stats-grid mt-16">
            <div className="h2h-stat-card">
              <div className="stat-value">{h2h.avgScoreTeam1}</div>
              <div className="stat-label">{t1.shortName} Avg Score</div>
            </div>
            <div className="h2h-stat-card">
              <div className="stat-value">{h2h.avgScoreTeam2}</div>
              <div className="stat-label">{t2.shortName} Avg Score</div>
            </div>
            <div className="h2h-stat-card">
              <div className="stat-value">{h2h.highestScoreTeam1}</div>
              <div className="stat-label">{t1.shortName} Highest</div>
            </div>
            <div className="h2h-stat-card">
              <div className="stat-value">{h2h.highestScoreTeam2}</div>
              <div className="stat-label">{t2.shortName} Highest</div>
            </div>
          </div>

          {/* Biggest wins */}
          <div className="mt-16">
            <div className="fw-600 text-sm mb-8">Biggest Wins</div>
            <div className="text-sm text-muted mb-8">• {h2h.biggestWinTeam1}</div>
            <div className="text-sm text-muted">• {h2h.biggestWinTeam2}</div>
          </div>

          {/* Last 5 */}
          <div className="mt-16">
            <div className="fw-600 text-sm mb-8">Last 5 Results</div>
            <div className="last-five">
              {h2h.lastFive.map((teamId, i) => (
                <div key={i} className="result-dot" style={{ background: TEAMS[teamId]?.color }}>
                  {TEAMS[teamId]?.shortName?.slice(0, 2)}
                </div>
              ))}
            </div>
          </div>

          {/* Top performers */}
          <div className="mt-16">
            <div className="fw-600 text-sm mb-8">Top Performers</div>
            {h2h.topPerformers.map((p, i) => (
              <div key={i} className="text-sm text-muted mb-8">• {p}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
