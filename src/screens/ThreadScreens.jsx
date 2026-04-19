import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MATCHES, TEAMS, POST_MATCH_THREADS, THREAD_COMMENTS } from '../data/mockData';
import { TeamLogo } from '../components/MatchComponents';

export function PostMatchThreadsScreen() {
  const { matchId } = useParams();
  const navigate = useNavigate();
  const match = MATCHES.find(m => m.id === matchId);
  const threads = POST_MATCH_THREADS[matchId] || [];

  return (
    <div className="app-container">
      <div className="topbar">
        <button className="back-btn" onClick={() => navigate(-1)}>← Post Match Discussion</button>
      </div>
      {match && (
        <div className="section" style={{ paddingBottom: 0 }}>
          <div className="text-sm text-muted mb-8">{match.result}</div>
        </div>
      )}
      <div className="section gap-12">
        {threads.map(thread => (
          <div key={thread.id} className="card card-clickable thread-card" onClick={() => navigate(`/thread/${thread.id}`)}>
            <div className="fw-600">{thread.title}</div>
            <div className="text-sm text-muted mt-8" style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
              {thread.body}
            </div>
            <div className="thread-meta">
              <span><TeamLogo teamId={thread.authorTeamId} size="sm" /> {thread.authorName}</span>
              <span>⬆️ {thread.upvotes}</span>
              <span>💬 {thread.commentCount}</span>
            </div>
          </div>
        ))}
        {threads.length === 0 && (
          <div className="empty-state"><div className="empty-icon">💬</div><div className="empty-text">No discussions yet</div></div>
        )}
      </div>
    </div>
  );
}

export function ThreadDetailScreen() {
  const { threadId } = useParams();
  const navigate = useNavigate();
  const [commentInput, setCommentInput] = useState('');
  const [comments, setComments] = useState(THREAD_COMMENTS[threadId] || []);

  // Find thread across all matches
  let thread = null;
  for (const threads of Object.values(POST_MATCH_THREADS)) {
    thread = threads.find(t => t.id === threadId);
    if (thread) break;
  }

  if (!thread) return <div className="app-container section">Thread not found</div>;

  const postComment = () => {
    if (!commentInput.trim()) return;
    setComments([...comments, {
      id: `new-${Date.now()}`, threadId, userId: 'current', userName: 'You', userTeamId: 'mi',
      body: commentInput, timestamp: new Date().toISOString(), upvotes: 0,
    }]);
    setCommentInput('');
  };

  return (
    <div className="app-container">
      <div className="topbar">
        <button className="back-btn" onClick={() => navigate(-1)}>← Thread</button>
      </div>
      <div className="section">
        <div className="card card-elevated">
          <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>{thread.title}</div>
          <div className="text-sm" style={{ lineHeight: 1.6 }}>{thread.body}</div>
          <div className="thread-meta mt-8">
            <span>{thread.authorName}</span>
            <span>⬆️ {thread.upvotes}</span>
            <span>{new Date(thread.createdAt).toLocaleDateString()}</span>
          </div>
        </div>
      </div>

      <div className="section">
        <div className="fw-600 mb-8">Comments ({comments.length})</div>
        {comments.map(c => (
          <div key={c.id} className="comment-item">
            <TeamLogo teamId={c.userTeamId} size="sm" />
            <div className="comment-body">
              <div className="comment-header">
                <span className="comment-name" style={{ color: TEAMS[c.userTeamId]?.color }}>{c.userName}</span>
                <span className="comment-time">{new Date(c.timestamp).toLocaleDateString()}</span>
              </div>
              <div className="comment-text">{c.body}</div>
              <div className="comment-upvotes">⬆️ {c.upvotes}</div>
            </div>
          </div>
        ))}
        <div className="chat-input-bar mt-8">
          <input className="input" placeholder="Write a comment..." value={commentInput} onChange={e => setCommentInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && postComment()} />
          <button className="btn btn-primary btn-sm" onClick={postComment}>Post</button>
        </div>
      </div>
    </div>
  );
}
