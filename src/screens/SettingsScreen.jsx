import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function SettingsScreen() {
  const navigate = useNavigate();
  const { isDark, toggleTheme } = useApp();
  const [matchStart, setMatchStart] = useState(true);
  const [wickets, setWickets] = useState(true);
  const [matchEnd, setMatchEnd] = useState(false);

  return (
    <div className="app-container">
      <div className="topbar">
        <button className="back-btn" onClick={() => navigate(-1)}>← Settings</button>
      </div>
      <div className="section">
        <div className="section-title">Appearance</div>
        <div className="setting-row">
          <span className="setting-label">🌙 Dark Theme</span>
          <button className={`toggle ${isDark ? 'on' : ''}`} onClick={toggleTheme} />
        </div>
      </div>
      <div className="section">
        <div className="section-title">Notifications</div>
        <div className="setting-row">
          <span className="setting-label">🏏 Match Start</span>
          <button className={`toggle ${matchStart ? 'on' : ''}`} onClick={() => setMatchStart(!matchStart)} />
        </div>
        <div className="setting-row">
          <span className="setting-label">🎯 Wickets</span>
          <button className={`toggle ${wickets ? 'on' : ''}`} onClick={() => setWickets(!wickets)} />
        </div>
        <div className="setting-row">
          <span className="setting-label">🏆 Match End</span>
          <button className={`toggle ${matchEnd ? 'on' : ''}`} onClick={() => setMatchEnd(!matchEnd)} />
        </div>
      </div>
      <div className="section">
        <div className="section-title">About</div>
        <div className="card">
          <div className="text-sm text-muted">MatchMate v1.0</div>
          <div className="text-sm text-muted mt-8">A cricket fan connection platform for the IPL 2026 season.</div>
        </div>
      </div>
    </div>
  );
}
