import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { TEAMS, FAN_LEVELS, BADGES, CURRENT_USER } from '../data/mockData';
import { TeamLogo } from '../components/MatchComponents';

export default function ProfileScreen() {
  const navigate = useNavigate();
  const { user, logout } = useApp();
  const u = user || CURRENT_USER;
  const level = FAN_LEVELS[u.level];

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <div className="app-container">
      <div className="topbar">
        <button className="back-btn" onClick={() => navigate(-1)}>← Profile</button>
        <button className="btn btn-ghost btn-sm" onClick={() => navigate('/settings')}>⚙️</button>
      </div>
      <div className="section" style={{ textAlign: 'center' }}>
        <div className="flex-center mb-8">
          <TeamLogo teamId={u.favoriteTeamId} size="xl" />
        </div>
        <div style={{ fontSize: 20, fontWeight: 700 }}>{u.displayName}</div>
        <div className="text-sm text-muted mt-8">{level?.icon} {level?.name} • {u.xp} XP</div>
        <div className="text-xs text-muted mt-8">Member since {new Date(u.joinedAt).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}</div>
      </div>

      <div className="section">
        <div className="card">
          <div className="profile-stats">
            <div className="profile-stat">
              <div className="stat-num">{u.matchesFollowed}</div>
              <div className="stat-label">Matches</div>
            </div>
            <div className="profile-stat">
              <div className="stat-num">{u.messagesSent}</div>
              <div className="stat-label">Messages</div>
            </div>
            <div className="profile-stat">
              <div className="stat-num">{u.pollsVoted}</div>
              <div className="stat-label">Polls</div>
            </div>
          </div>
        </div>
      </div>

      <div className="section">
        <div className="section-title">Badges</div>
        <div className="badges-row">
          {BADGES.map(b => (
            <div key={b.id} className="badge-chip">{b.icon} {b.name}</div>
          ))}
        </div>
      </div>

      <div className="section">
        <button className="btn btn-danger btn-full" onClick={handleLogout}>Logout</button>
      </div>
    </div>
  );
}
