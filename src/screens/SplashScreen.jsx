import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function SplashScreen() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setStep(1), 400),
      setTimeout(() => setStep(2), 800),
      setTimeout(() => setStep(3), 1200),
      setTimeout(() => setStep(4), 1600),
      setTimeout(() => navigate('/login', { replace: true }), 3000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [navigate]);

  return (
    <div className="splash-screen">
      <div className="splash-glow" />
      <div className="splash-glow" />
      <div className="splash-glow" />
      {step >= 1 && (
        <motion.div className="splash-ball" initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 200 }} />
      )}
      {step >= 2 && (
        <motion.div className="splash-title" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          MatchMate 🏏
        </motion.div>
      )}
      {step >= 3 && (
        <motion.div className="splash-subtitle" initial={{ opacity: 0 }} animate={{ opacity: 0.8 }}>
          Connect • Cheer • Celebrate
        </motion.div>
      )}
      {step >= 4 && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
          <div className="loading-dots"><span /><span /><span /></div>
          <div className="splash-badge">🏏 IPL 2026 Season</div>
        </motion.div>
      )}
    </div>
  );
}
