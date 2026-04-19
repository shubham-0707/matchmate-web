import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MATCHES } from '../data/mockData';
import { LiveScoreCard } from '../components/MatchComponents';
import { TeamLogo } from '../components/MatchComponents';
import { useApp } from '../context/AppContext';

export default function HomeScreen() {
  const [tab, setTab] = useState('LIVE');
  const navigate = useNavigate();
  const { user } = useApp();

  const live = MATCHES.filter(m => m.status === 'LIVE');
  const upcoming = MATCHES.filter(m => m.status === 'UPCOMING');
  const completed = MATCHES.filter(m => m.status === 'COMPLETED');

  const filtered = tab === 'LIVE' ? live : tab === 'UPCOMING' ? upcoming : completed;

  const handleMatchClick = (match) => {
    if (match.status === 'COMPLETED') {
      navigate(`/threads/${match.id}`);
    } else {
      navigate(`/match/${match.id}`);
    }
  };

  return (
    <div className="app-container">
      <div className="topbar">
        <h1>MatchMate 🏏</h1>
        <div className="topbar-actions">
          <div className="btn-icon" onClick={() => navigate('/profile')}>
            {user ? <TeamLogo teamId={user.favoriteTeamId} size="sm" /> : '👤'}
          </div>
        </div>
      </div>
      <div className="tabs">
        <button className={`tab ${tab === 'LIVE' ? 'active' : ''}`} onClick={() => setTab('LIVE')}>
          Live {live.length > 0 && <span className="badge">{live.length}</span>}
        </button>
        <button className={`tab ${tab === 'UPCOMING' ? 'active' : ''}`} onClick={() => setTab('UPCOMING')}>Upcoming</button>
        <button className={`tab ${tab === 'COMPLETED' ? 'active' : ''}`} onClick={() => setTab('COMPLETED')}>Results</button>
      </div>
      <div className="section gap-12">
        {filtered.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">{tab === 'LIVE' ? '📺' : tab === 'UPCOMING' ? '📅' : '🏆'}</div>
            <div className="empty-text">No {tab.toLowerCase()} matches right now</div>
          </div>
        ) : (
          filtered.map(match => (
            <LiveScoreCard key={match.id} match={match} onClick={() => handleMatchClick(match)} />
          ))
        )}
      </div>
    </div>
  );
}
