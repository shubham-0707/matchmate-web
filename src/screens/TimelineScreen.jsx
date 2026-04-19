import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { TIMELINE_EVENTS } from '../data/mockData';

const EVENT_CONFIG = {
  SIX: { dot: '#FFC107', emoji: '🟡', cls: 'six' },
  FOUR: { dot: '#4CAF50', emoji: '🟢', cls: 'four' },
  WICKET: { dot: '#D32F2F', emoji: '🔴', cls: 'wicket' },
  FIFTY: { dot: '#FFC107', emoji: '⭐', cls: 'fifty' },
  CENTURY: { dot: '#FFC107', emoji: '💯', cls: 'century' },
  FREE_HIT: { dot: '#0288D1', emoji: '🆓', cls: 'free_hit' },
};

export default function TimelineScreen() {
  const { id } = useParams();
  const navigate = useNavigate();
  const events = TIMELINE_EVENTS[id] || [];
  const [highlightsOnly, setHighlightsOnly] = useState(false);

  const highlights = ['SIX', 'FOUR', 'WICKET', 'FIFTY', 'CENTURY'];
  const filtered = highlightsOnly ? events.filter(e => highlights.includes(e.type)) : events;

  return (
    <div className="app-container">
      <div className="topbar">
        <button className="back-btn" onClick={() => navigate(-1)}>← Timeline</button>
        <span className="text-sm text-muted">{filtered.length} events</span>
      </div>
      <div className="section" style={{ paddingBottom: 8 }}>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className={`chip ${!highlightsOnly ? 'active' : ''}`} onClick={() => setHighlightsOnly(false)}>All Events</button>
          <button className={`chip ${highlightsOnly ? 'active' : ''}`} onClick={() => setHighlightsOnly(true)}>🔥 Highlights</button>
        </div>
      </div>
      <div className="section timeline">
        {filtered.map((event, i) => {
          const config = EVENT_CONFIG[event.type] || { dot: '#666', emoji: '⚪', cls: '' };
          return (
            <div key={event.id} className="timeline-item">
              <div className="timeline-line">
                <div className="timeline-dot" style={{ background: config.dot }} />
                {i < filtered.length - 1 && <div className="timeline-connector" />}
              </div>
              <div className={`timeline-card ${config.cls}`}>
                <div className="flex-between mb-8">
                  <span className="fw-600 text-sm">{event.title}</span>
                  {event.runs > 0 && (
                    <span className="prediction-points">+{event.runs}</span>
                  )}
                </div>
                <div className="text-sm text-muted">{event.description}</div>
                <div className="text-xs text-muted mt-8">Over {event.over}.{event.ball} • {event.playerName}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
