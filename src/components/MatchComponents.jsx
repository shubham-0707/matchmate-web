import { TEAMS } from '../data/mockData';

export function TeamLogo({ teamId, size = 'md' }) {
  const team = TEAMS[teamId];
  if (!team) return null;
  return (
    <div className={`team-logo team-logo-${size}`} style={{ background: team.color }}>
      {team.shortName}
    </div>
  );
}

export function MatchStatusBadge({ status }) {
  const cls = status.toLowerCase();
  return (
    <span className={`status-badge ${cls}`}>
      {status === 'LIVE' && <span className="pulse" />}
      {status}
    </span>
  );
}

export function LiveScoreCard({ match, onClick }) {
  const t1 = TEAMS[match.team1];
  const t2 = TEAMS[match.team2];
  return (
    <div className="card card-elevated card-clickable score-card" onClick={onClick}>
      <div className="flex-between">
        <MatchStatusBadge status={match.status} />
        {match.status === 'UPCOMING' && (
          <span className="text-xs text-muted">
            {new Date(match.startTime).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}
          </span>
        )}
      </div>
      <div className="teams-row">
        <div className="team-side">
          <TeamLogo teamId={match.team1} size="md" />
          <div>
            <div className="team-name">{t1.shortName}</div>
            {match.scoreTeam1 && (
              <>
                <div className="team-score">{match.scoreTeam1.runs}/{match.scoreTeam1.wickets}</div>
                <div className="team-overs">({match.scoreTeam1.overs} ov)</div>
              </>
            )}
          </div>
        </div>
        <div className="vs">VS</div>
        <div className="team-side right">
          <TeamLogo teamId={match.team2} size="md" />
          <div>
            <div className="team-name">{t2.shortName}</div>
            {match.scoreTeam2 && (
              <>
                <div className="team-score">{match.scoreTeam2.runs}/{match.scoreTeam2.wickets}</div>
                <div className="team-overs">({match.scoreTeam2.overs} ov)</div>
              </>
            )}
          </div>
        </div>
      </div>
      <div className="venue">{match.venue}</div>
      {match.result && <div className="result">{match.result}</div>}
    </div>
  );
}
