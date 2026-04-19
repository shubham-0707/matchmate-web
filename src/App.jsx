import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import SplashScreen from './screens/SplashScreen';
import LoginScreen, { SignUpScreen } from './screens/LoginScreen';
import TeamSelectionScreen from './screens/TeamSelectionScreen';
import HomeScreen from './screens/HomeScreen';
import MatchDetailScreen from './screens/MatchDetailScreen';
import TimelineScreen from './screens/TimelineScreen';
import LeaderboardScreen from './screens/LeaderboardScreen';
import PredictionScreen from './screens/PredictionScreen';
import HeadToHeadScreen from './screens/HeadToHeadScreen';
import { PostMatchThreadsScreen, ThreadDetailScreen } from './screens/ThreadScreens';
import ProfileScreen from './screens/ProfileScreen';
import SettingsScreen from './screens/SettingsScreen';

function AppRoutes() {
  const { user } = useApp();
  return (
    <Routes>
      <Route path="/" element={<SplashScreen />} />
      <Route path="/login" element={<LoginScreen />} />
      <Route path="/signup" element={<SignUpScreen />} />
      <Route path="/team-select" element={<TeamSelectionScreen />} />
      <Route path="/home" element={user ? <HomeScreen /> : <Navigate to="/login" />} />
      <Route path="/match/:id" element={user ? <MatchDetailScreen /> : <Navigate to="/login" />} />
      <Route path="/match/:id/timeline" element={<TimelineScreen />} />
      <Route path="/match/:id/predict" element={<PredictionScreen />} />
      <Route path="/match/:id/h2h" element={<HeadToHeadScreen />} />
      <Route path="/leaderboard" element={<LeaderboardScreen />} />
      <Route path="/threads/:matchId" element={<PostMatchThreadsScreen />} />
      <Route path="/thread/:threadId" element={<ThreadDetailScreen />} />
      <Route path="/profile" element={<ProfileScreen />} />
      <Route path="/settings" element={<SettingsScreen />} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <AppRoutes />
      </AppProvider>
    </BrowserRouter>
  );
}
