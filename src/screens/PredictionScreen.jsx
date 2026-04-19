import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { PREDICTIONS } from '../data/mockData';

export default function PredictionScreen() {
  const { id } = useParams();
  const navigate = useNavigate();
  const questions = PREDICTIONS[id] || [];
  const [selections, setSelections] = useState({});

  const predicted = Object.keys(selections).length;

  const select = (qId, option) => {
    if (selections[qId]) return;
    setSelections({ ...selections, [qId]: option });
  };

  return (
    <div className="app-container">
      <div className="topbar">
        <button className="back-btn" onClick={() => navigate(-1)}>← Predict & Win 🎯</button>
        <span className="text-sm text-muted">{predicted}/{questions.length} predicted</span>
      </div>
      <div className="section gap-16">
        {questions.map(q => (
          <div key={q.id} className="card prediction-card">
            <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
              <span className="prediction-type-badge">{q.type.replace(/_/g, ' ')}</span>
              <span className="prediction-points">+{q.points} pts</span>
            </div>
            <div className="fw-600 mb-8">{q.question}</div>
            {q.options.map(opt => {
              const selected = selections[q.id];
              const pct = q.breakdown[opt];
              return (
                <div
                  key={opt}
                  className={`prediction-option ${selected === opt ? 'selected' : ''}`}
                  onClick={() => select(q.id, opt)}
                >
                  {selected && <div className="pred-bar" style={{ width: `${pct}%` }} />}
                  <div className="pred-text">
                    <span>{selected === opt ? '✅ ' : ''}{opt}</span>
                    {selected && <span className="poll-pct">{pct}%</span>}
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
