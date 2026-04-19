import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { TEAMS } from '../data/mockData';
import { TeamLogo } from '../components/MatchComponents';

export default function TeamSelectionScreen() {
  const [selected, setSelected] = useState(null);
  const { selectTeam, login } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const name = location.state?.name || 'CricketFan';

  const handleContinue = () => {
    if (!selected) return;
    selectTeam(selected);
    login(name);
    navigate('/home', { replace: true });
  };

  return (
    <div className="app-container">
      <div className="section">
        <h2 style={{ textAlign: 'center', marginBottom: 4 }}>Pick Your Team 🏏</h2>
        <p className="text-center text-muted text-sm mb-16">Choose your favorite IPL team</p>
        <div className="team-grid">
          {Object.values(TEAMS).map(team => (
            <div
              key={team.id}
              className={`team-select-card ${selected === team.id ? 'selected' : ''}`}
              style={selected === team.id ? { borderColor: team.color, background: team.color + '15' } : {}}
              onClick={() => setSelected(team.id)}
            >
              <TeamLogo teamId={team.id} size="lg" />
              <div className="team-short">{team.shortName}</div>
              <div className="team-full">{team.name}</div>
            </div>
          ))}
        </div>
        {selected && (
          <button className="btn btn-primary btn-full mt-16" onClick={handleContinue}>
            Continue →
          </button>
        )}
      </div>
    </div>
  );
}
