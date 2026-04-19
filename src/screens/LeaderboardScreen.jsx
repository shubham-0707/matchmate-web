import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LEADERBOARD, FAN_LEVELS, TEAMS, CURRENT_USER } from '../data/mockData';
import { TeamLogo } from '../components/MatchComponents';

export default function LeaderboardScreen() {
  const navigate = useNavigate();
  const [tab, setTab] = useState('season');
  const user = CURRENT_USER;

  const currentLevel = FAN_LEVELS[user.level];
  const levels = Object.values(FAN_LEVELS);
  const currentIdx = levels.findIndex(l => l.name === currentLevel.name);
  const nextLevel = levels[currentIdx + 1];
  const progress = nextLevel ? ((user.xp - currentLevel.minXp) / (nextLevel.minXp - currentLevel.minXp)) * 100 : 100;

  return (
    <div className="app-container">
      <div className="topbar">
        <button className="back-btn" onClick={() => navigate(-1)}>← Leaderboard</button>
      </div>

      {/* User's rank card */}
      <div className="section">
        <div className="card card-elevated" style={{ background: 'var(--primary-dim)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
            <TeamLogo teamId={user.favoriteTeamId} size="lg" />
            <div style={{ flex: 1 }}>
              <div className="fw-700">{user.displayName}</div>
              <div className="text-sm">{currentLevel.icon} {currentLevel.name} • #{LEADERBOARD.find(l => l.isCurrentUser)?.rank || '?'}</div>
              <div className="text-sm" style={{ color: 'var(--secondary)' }}>{user.xp} XP</div>
            </div>
          </div>
          <div className="xp-bar-container">
            <div className="xp-bar-bg">
              <div className="xp-bar-fill" style={{ width: `${progress}%` }} />
            </div>
            <div className="xp-bar-labels">
              <span>{currentLevel.icon} {currentLevel.name}</span>
              {nextLevel && <span>Next: {nextLevel.icon} {nextLevel.name}</span>}
            </div>
          </div>
        </div>
      </div>

      <div className="tabs">
        <button className={`tab ${tab === 'season' ? 'active' : ''}`} onClick={() => setTab('season')}>Season</button>
        <button className={`tab ${tab === 'match' ? 'active' : ''}`} onClick={() => setTab('match')}>This Match</button>
      </div>

      <div className="section gap-8">
        {LEADERBOARD.map(entry => {
          const level = FAN_LEVELS[entry.level];
          const rankDisplay = entry.rank === 1 ? '🥇' : entry.rank === 2 ? '🥈' : entry.rank === 3 ? '🥉' : `#${entry.rank}`;
          return (
            <div key={entry.userId} className={`lb-row ${entry.isCurrentUser ? 'current-user' : ''}`}>
              <div className="lb-rank">{rankDisplay}</div>
              <TeamLogo teamId={entry.teamId} size="sm" />
              <div className="lb-info">
                <div className="lb-name">{entry.userName} {entry.isCurrentUser && <span style={{ color: 'var(--primary)' }}>(You)</span>}</div>
                <div className="lb-level">{level.icon} {level.name}</div>
              </div>
              <div className="lb-xp">{entry.xp.toLocaleString()} XP</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
