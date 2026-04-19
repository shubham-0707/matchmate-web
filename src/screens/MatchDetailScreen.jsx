import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MATCHES, TEAMS, CHAT_MESSAGES, POLLS, TIMELINE_EVENTS, PREDICTIONS, HEAD_TO_HEAD } from '../data/mockData';
import { LiveScoreCard, TeamLogo, MatchStatusBadge } from '../components/MatchComponents';

function ChatTab({ matchId }) {
  const messages = CHAT_MESSAGES[matchId] || [];
  const [input, setInput] = useState('');
  const [msgs, setMsgs] = useState(messages);
  const [floatingEmojis, setFloatingEmojis] = useState([]);
  const quickEmojis = ['🔥', '🎉', '😢', '👏', '💀', '🏏'];

  const sendMessage = () => {
    if (!input.trim()) return;
    setMsgs([...msgs, { id: `new-${Date.now()}`, userId: 'current', userName: 'You', userTeamId: 'mi', message: input, timestamp: new Date().toISOString(), reactions: {} }]);
    setInput('');
  };

  const addFloatingEmoji = (emoji) => {
    const id = Date.now();
    const left = 20 + Math.random() * 60;
    setFloatingEmojis(prev => [...prev, { id, emoji, left }]);
    setTimeout(() => setFloatingEmojis(prev => prev.filter(e => e.id !== id)), 2000);
  };

  return (
    <div className="section">
      {floatingEmojis.map(e => (
        <div key={e.id} className="floating-emoji" style={{ left: `${e.left}%`, bottom: '80px' }}>{e.emoji}</div>
      ))}
      <div className="chat-container">
        {msgs.map(msg => (
          <div key={msg.id} className={`chat-bubble ${msg.userId === 'current' ? 'self' : ''}`}>
            {msg.userId !== 'current' && <TeamLogo teamId={msg.userTeamId} size="sm" />}
            <div className="bubble-content">
              {msg.userId !== 'current' && (
                <div className="bubble-name" style={{ color: TEAMS[msg.userTeamId]?.color }}>{msg.userName}</div>
              )}
              <div>{msg.message}</div>
              {Object.keys(msg.reactions).length > 0 && (
                <div className="bubble-reactions">
                  {Object.entries(msg.reactions).map(([emoji, count]) => (
                    <span key={emoji} className="reaction">{emoji} {count}</span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="quick-reactions">
        {quickEmojis.map(e => <button key={e} onClick={() => addFloatingEmoji(e)}>{e}</button>)}
      </div>
      <div className="chat-input-bar">
        <input className="input" placeholder="Send a message..." value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && sendMessage()} />
        <button className="btn btn-primary btn-sm" onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}

function PollsTab({ matchId }) {
  const polls = POLLS[matchId] || [];
  const [votedPolls, setVotedPolls] = useState({});

  const vote = (pollId, optionId) => {
    if (votedPolls[pollId]) return;
    setVotedPolls({ ...votedPolls, [pollId]: optionId });
  };

  return (
    <div className="section gap-16">
      {polls.map(poll => (
        <div key={poll.id} className="card">
          <div className="fw-600 mb-8">{poll.question}</div>
          <div className="text-xs text-muted mb-8">{poll.totalVotes.toLocaleString()} votes</div>
          {poll.options.map(opt => {
            const voted = votedPolls[poll.id];
            const pct = Math.round((opt.votes / poll.totalVotes) * 100);
            return (
              <div key={opt.id} className={`poll-option ${voted ? 'voted' : ''}`} onClick={() => vote(poll.id, opt.id)}>
                {voted && <div className="poll-bar" style={{ width: `${pct}%` }} />}
                <div className="poll-text">
                  <span>{voted === opt.id ? '✅ ' : ''}{opt.text}</span>
                  {voted && <span className="poll-pct">{pct}%</span>}
                </div>
              </div>
            );
          })}
        </div>
      ))}
      {polls.length === 0 && (
        <div className="empty-state"><div className="empty-icon">📊</div><div className="empty-text">No polls yet</div></div>
      )}
    </div>
  );
}

function InfoTab({ match }) {
  return (
    <div className="section gap-12">
      <div className="card">
        <div className="fw-600 mb-8">Match Info</div>
        <div className="gap-8">
          <div className="flex-between"><span className="text-muted text-sm">Venue</span><span className="text-sm fw-600">{match.venue}</span></div>
          <div className="flex-between"><span className="text-muted text-sm">Date</span><span className="text-sm fw-600">{new Date(match.startTime).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</span></div>
          <div className="flex-between"><span className="text-muted text-sm">Time</span><span className="text-sm fw-600">{new Date(match.startTime).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}</span></div>
          {match.tossWinner && (
            <div className="flex-between"><span className="text-muted text-sm">Toss</span><span className="text-sm fw-600">{TEAMS[match.tossWinner]?.shortName} won, chose to {match.tossDecision}</span></div>
          )}
          {match.result && (
            <div className="flex-between"><span className="text-muted text-sm">Result</span><span className="text-sm fw-600" style={{ color: 'var(--primary)' }}>{match.result}</span></div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function MatchDetailScreen() {
  const { id } = useParams();
  const navigate = useNavigate();
  const match = MATCHES.find(m => m.id === id);
  const [subTab, setSubTab] = useState('chat');

  if (!match) return <div className="app-container section">Match not found</div>;

  const t1 = TEAMS[match.team1];
  const t2 = TEAMS[match.team2];

  return (
    <div className="app-container">
      <div className="topbar">
        <button className="back-btn" onClick={() => navigate(-1)}>← {t1.shortName} vs {t2.shortName}</button>
      </div>

      <div className="section">
        <LiveScoreCard match={match} onClick={() => {}} />
      </div>

      {/* Quick Action Chips */}
      <div className="section" style={{ paddingTop: 0, paddingBottom: 8 }}>
        <div style={{ display: 'flex', gap: 8, overflowX: 'auto' }}>
          <button className="chip" onClick={() => navigate(`/match/${id}/timeline`)}>📋 Timeline</button>
          <button className="chip" onClick={() => navigate('/leaderboard')}>🏆 Ranks</button>
          <button className="chip" onClick={() => navigate(`/match/${id}/predict`)}>🎯 Predict</button>
          <button className="chip" onClick={() => navigate(`/match/${id}/h2h`)}>⚔️ H2H</button>
        </div>
      </div>

      {/* Current Batting / Bowling */}
      {match.currentBatsmen && (
        <div className="section" style={{ paddingTop: 0 }}>
          <div className="card">
            <div className="fw-600 text-sm mb-8">Batting</div>
            <table className="score-table">
              <thead><tr><th>Batter</th><th>R</th><th>B</th><th>4s</th><th>6s</th></tr></thead>
              <tbody>
                {match.currentBatsmen.map(b => (
                  <tr key={b.playerName} className={b.isOnStrike ? 'strike' : ''}>
                    <td>{b.playerName}{b.isOnStrike ? ' *' : ''}</td>
                    <td>{b.runs}</td><td>{b.balls}</td><td>{b.fours}</td><td>{b.sixes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {match.currentBowler && (
              <>
                <div className="fw-600 text-sm mb-8 mt-8">Bowling</div>
                <table className="score-table">
                  <thead><tr><th>Bowler</th><th>O</th><th>M</th><th>R</th><th>W</th></tr></thead>
                  <tbody>
                    <tr>
                      <td>{match.currentBowler.playerName}</td>
                      <td>{match.currentBowler.overs}</td><td>{match.currentBowler.maidens}</td>
                      <td>{match.currentBowler.runs}</td><td>{match.currentBowler.wickets}</td>
                    </tr>
                  </tbody>
                </table>
              </>
            )}
          </div>
        </div>
      )}

      {/* Sub Tabs */}
      <div className="tabs">
        <button className={`tab ${subTab === 'chat' ? 'active' : ''}`} onClick={() => setSubTab('chat')}>💬 Chat</button>
        <button className={`tab ${subTab === 'polls' ? 'active' : ''}`} onClick={() => setSubTab('polls')}>📊 Polls</button>
        <button className={`tab ${subTab === 'info' ? 'active' : ''}`} onClick={() => setSubTab('info')}>ℹ️ Info</button>
      </div>

      {subTab === 'chat' && <ChatTab matchId={id} />}
      {subTab === 'polls' && <PollsTab matchId={id} />}
      {subTab === 'info' && <InfoTab match={match} />}
    </div>
  );
}
