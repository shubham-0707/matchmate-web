// ============ TEAMS ============
export const TEAMS = {
  mi: { id: 'mi', name: 'Mumbai Indians', shortName: 'MI', color: '#004BA0', venue: 'Wankhede Stadium, Mumbai' },
  csk: { id: 'csk', name: 'Chennai Super Kings', shortName: 'CSK', color: '#FFC107', venue: 'MA Chidambaram Stadium, Chennai' },
  rcb: { id: 'rcb', name: 'Royal Challengers Bengaluru', shortName: 'RCB', color: '#D4213D', venue: 'M Chinnaswamy Stadium, Bengaluru' },
  kkr: { id: 'kkr', name: 'Kolkata Knight Riders', shortName: 'KKR', color: '#3A225D', venue: 'Eden Gardens, Kolkata' },
  dc: { id: 'dc', name: 'Delhi Capitals', shortName: 'DC', color: '#004C93', venue: 'Arun Jaitley Stadium, Delhi' },
  srh: { id: 'srh', name: 'Sunrisers Hyderabad', shortName: 'SRH', color: '#FF822A', venue: 'Rajiv Gandhi Intl Stadium, Hyderabad' },
  pbks: { id: 'pbks', name: 'Punjab Kings', shortName: 'PBKS', color: '#ED1B24', venue: 'IS Bindra Stadium, Mohali' },
  rr: { id: 'rr', name: 'Rajasthan Royals', shortName: 'RR', color: '#EA1A85', venue: 'Sawai Mansingh Stadium, Jaipur' },
  gt: { id: 'gt', name: 'Gujarat Titans', shortName: 'GT', color: '#1C1C2B', venue: 'Narendra Modi Stadium, Ahmedabad' },
  lsg: { id: 'lsg', name: 'Lucknow Super Giants', shortName: 'LSG', color: '#00A3E0', venue: 'BRSABV Ekana Stadium, Lucknow' },
};

// ============ MATCHES ============
export const MATCHES = [
  {
    id: '1',
    team1: 'mi',
    team2: 'csk',
    venue: 'Wankhede Stadium, Mumbai',
    startTime: '2026-04-19T19:30:00',
    status: 'LIVE',
    scoreTeam1: { runs: 187, wickets: 4, overs: 18.2 },
    scoreTeam2: { runs: 152, wickets: 6, overs: 16.0 },
    tossWinner: 'mi',
    tossDecision: 'bat',
    result: null,
    currentBatsmen: [
      { playerName: 'Rohit Sharma', runs: 72, balls: 48, fours: 8, sixes: 3, isOnStrike: true },
      { playerName: 'Suryakumar Yadav', runs: 45, balls: 28, fours: 4, sixes: 2, isOnStrike: false },
    ],
    currentBowler: { playerName: 'Ravindra Jadeja', overs: 3.2, maidens: 0, runs: 28, wickets: 1 },
  },
  {
    id: '2',
    team1: 'rcb',
    team2: 'kkr',
    venue: 'M Chinnaswamy Stadium, Bengaluru',
    startTime: '2026-04-19T15:30:00',
    status: 'LIVE',
    scoreTeam1: { runs: 95, wickets: 2, overs: 11.4 },
    scoreTeam2: null,
    tossWinner: 'rcb',
    tossDecision: 'bat',
    result: null,
    currentBatsmen: [
      { playerName: 'Virat Kohli', runs: 58, balls: 36, fours: 6, sixes: 2, isOnStrike: true },
      { playerName: 'Rajat Patidar', runs: 22, balls: 18, fours: 3, sixes: 0, isOnStrike: false },
    ],
    currentBowler: { playerName: 'Sunil Narine', overs: 2.4, maidens: 0, runs: 18, wickets: 1 },
  },
  {
    id: '3',
    team1: 'gt',
    team2: 'lsg',
    venue: 'Narendra Modi Stadium, Ahmedabad',
    startTime: '2026-04-18T19:30:00',
    status: 'COMPLETED',
    scoreTeam1: { runs: 198, wickets: 5, overs: 20.0 },
    scoreTeam2: { runs: 175, wickets: 8, overs: 20.0 },
    tossWinner: 'gt',
    tossDecision: 'bat',
    result: 'GT won by 23 runs',
  },
  {
    id: '4',
    team1: 'csk',
    team2: 'rcb',
    venue: 'MA Chidambaram Stadium, Chennai',
    startTime: '2026-04-17T19:30:00',
    status: 'COMPLETED',
    scoreTeam1: { runs: 212, wickets: 3, overs: 20.0 },
    scoreTeam2: { runs: 195, wickets: 7, overs: 20.0 },
    tossWinner: 'csk',
    tossDecision: 'bat',
    result: 'CSK won by 17 runs',
  },
  {
    id: '5',
    team1: 'dc',
    team2: 'srh',
    venue: 'Arun Jaitley Stadium, Delhi',
    startTime: '2026-04-20T19:30:00',
    status: 'UPCOMING',
  },
  {
    id: '6',
    team1: 'pbks',
    team2: 'rr',
    venue: 'IS Bindra Stadium, Mohali',
    startTime: '2026-04-21T15:30:00',
    status: 'UPCOMING',
  },
  {
    id: '7',
    team1: 'mi',
    team2: 'kkr',
    venue: 'Wankhede Stadium, Mumbai',
    startTime: '2026-04-22T19:30:00',
    status: 'UPCOMING',
  },
  {
    id: '8',
    team1: 'csk',
    team2: 'dc',
    venue: 'MA Chidambaram Stadium, Chennai',
    startTime: '2026-04-23T19:30:00',
    status: 'UPCOMING',
  },
  {
    id: '9',
    team1: 'rcb',
    team2: 'gt',
    venue: 'M Chinnaswamy Stadium, Bengaluru',
    startTime: '2026-04-24T15:30:00',
    status: 'UPCOMING',
  },
];

// ============ CHAT MESSAGES ============
export const CHAT_MESSAGES = {
  '1': [
    { id: 'c1', matchId: '1', userId: 'u1', userName: 'CricketFan42', userTeamId: 'mi', message: 'Rohit is on fire today! 🔥', timestamp: '2026-04-19T20:15:00', reactions: { '🔥': 12, '👏': 5 } },
    { id: 'c2', matchId: '1', userId: 'u2', userName: 'ChennaiLion', userTeamId: 'csk', message: 'Jadeja will turn this around, wait and watch', timestamp: '2026-04-19T20:16:00', reactions: { '💪': 8 } },
    { id: 'c3', matchId: '1', userId: 'u3', userName: 'MumbaiKar', userTeamId: 'mi', message: 'SKY playing beautifully as always ⭐', timestamp: '2026-04-19T20:17:00', reactions: { '🎉': 6, '👏': 3 } },
    { id: 'c4', matchId: '1', userId: 'u4', userName: 'WhistlePodu', userTeamId: 'csk', message: 'We need wickets NOW! Come on Jaddu! 🦁', timestamp: '2026-04-19T20:18:00', reactions: { '🏏': 4 } },
    { id: 'c5', matchId: '1', userId: 'u5', userName: 'CricNerd', userTeamId: 'mi', message: 'MI run rate is 10.2, CSK need to pull this back', timestamp: '2026-04-19T20:19:00', reactions: {} },
    { id: 'c6', matchId: '1', userId: 'current', userName: 'You', userTeamId: 'mi', message: 'What a shot by Rohit! 💥', timestamp: '2026-04-19T20:20:00', reactions: { '🔥': 15, '🎉': 8 } },
    { id: 'c7', matchId: '1', userId: 'u6', userName: 'DhoniForever', userTeamId: 'csk', message: 'Still believe in Thala 🙏 we can chase anything', timestamp: '2026-04-19T20:21:00', reactions: { '💛': 20 } },
  ],
  '2': [
    { id: 'c8', matchId: '2', userId: 'u7', userName: 'KohliArmy', userTeamId: 'rcb', message: 'King Kohli approaching another fifty! 👑', timestamp: '2026-04-19T16:00:00', reactions: { '🔥': 18 } },
    { id: 'c9', matchId: '2', userId: 'u8', userName: 'KKRFanatic', userTeamId: 'kkr', message: 'Narine needs to bowl tight here', timestamp: '2026-04-19T16:01:00', reactions: { '🏏': 5 } },
    { id: 'c10', matchId: '2', userId: 'u9', userName: 'BangaloreBoy', userTeamId: 'rcb', message: 'Patidar looking solid at the other end 💪', timestamp: '2026-04-19T16:02:00', reactions: { '👏': 7 } },
  ],
};

// ============ POLLS ============
export const POLLS = {
  '1': [
    { id: 'p1', matchId: '1', question: 'Who will win this match?', options: [
      { id: 'o1', text: 'Mumbai Indians', votes: 1245 },
      { id: 'o2', text: 'Chennai Super Kings', votes: 1180 },
    ], totalVotes: 2425, expiresAt: '2026-04-19T23:00:00' },
    { id: 'p2', matchId: '1', question: 'Will MI cross 200?', options: [
      { id: 'o3', text: 'Yes, easily!', votes: 890 },
      { id: 'o4', text: 'No, CSK bowlers will restrict', votes: 650 },
      { id: 'o5', text: 'Just about 200', votes: 420 },
    ], totalVotes: 1960, expiresAt: '2026-04-19T22:00:00' },
    { id: 'p3', matchId: '1', question: 'Player of the match?', options: [
      { id: 'o6', text: 'Rohit Sharma', votes: 780 },
      { id: 'o7', text: 'Ravindra Jadeja', votes: 340 },
      { id: 'o8', text: 'Suryakumar Yadav', votes: 520 },
      { id: 'o9', text: 'Someone else', votes: 210 },
    ], totalVotes: 1850, expiresAt: '2026-04-19T23:30:00' },
  ],
  '2': [
    { id: 'p4', matchId: '2', question: 'Will Kohli score a century?', options: [
      { id: 'o10', text: 'Yes! 💯', votes: 1520 },
      { id: 'o11', text: 'No, but 50+ for sure', votes: 980 },
    ], totalVotes: 2500, expiresAt: '2026-04-19T20:00:00' },
  ],
};

// ============ TIMELINE EVENTS ============
export const TIMELINE_EVENTS = {
  '1': [
    { id: 'e1', over: 18, ball: 2, type: 'SIX', title: 'MAXIMUM! 🔥', description: 'Rohit smashes Jadeja over long-on for a massive six!', playerName: 'Rohit Sharma', runs: 6 },
    { id: 'e2', over: 17, ball: 5, type: 'FOUR', title: 'Boundary!', description: 'Suryakumar drives through covers beautifully', playerName: 'Suryakumar Yadav', runs: 4 },
    { id: 'e3', over: 17, ball: 3, type: 'WICKET', title: 'OUT! Caught! 😱', description: 'Ishan Kishan caught at deep midwicket off Jadeja', playerName: 'Ishan Kishan', runs: 0 },
    { id: 'e4', over: 16, ball: 1, type: 'FIFTY', title: '50 for Rohit! ⭐', description: 'Rohit Sharma reaches his half-century off 32 balls', playerName: 'Rohit Sharma', runs: 1 },
    { id: 'e5', over: 15, ball: 4, type: 'SIX', title: 'HUGE SIX! 💥', description: 'SKY scoops it over fine leg for a stunning six', playerName: 'Suryakumar Yadav', runs: 6 },
    { id: 'e6', over: 14, ball: 2, type: 'FREE_HIT', title: 'Free Hit! 🆓', description: 'No ball by Deepak Chahar, free hit coming up', playerName: 'Rohit Sharma', runs: 0 },
    { id: 'e7', over: 13, ball: 6, type: 'FOUR', title: 'Boundary!', description: 'Exquisite late cut by Rohit past the keeper', playerName: 'Rohit Sharma', runs: 4 },
    { id: 'e8', over: 12, ball: 1, type: 'WICKET', title: 'Bowled! 💔', description: 'Tilak Varma clean bowled by Matheesha Pathirana', playerName: 'Tilak Varma', runs: 0 },
    { id: 'e9', over: 10, ball: 3, type: 'SIX', title: 'SIX! 🚀', description: 'Rohit pulls Moeen Ali for a flat six over midwicket', playerName: 'Rohit Sharma', runs: 6 },
    { id: 'e10', over: 8, ball: 5, type: 'FOUR', title: 'Beautiful shot!', description: 'Cover drive by Suryakumar, pure class', playerName: 'Suryakumar Yadav', runs: 4 },
  ],
  '2': [
    { id: 'e11', over: 11, ball: 4, type: 'FIFTY', title: '50 for Kohli! 👑', description: 'Virat Kohli reaches his fifty off 34 balls with a flick through midwicket', playerName: 'Virat Kohli', runs: 1 },
    { id: 'e12', over: 11, ball: 1, type: 'SIX', title: 'MASSIVE! 🔥', description: 'Kohli launches Narine over long-off for a stunning six', playerName: 'Virat Kohli', runs: 6 },
    { id: 'e13', over: 10, ball: 3, type: 'FOUR', title: 'Boundary!', description: 'Patidar cuts hard past point for four', playerName: 'Rajat Patidar', runs: 4 },
    { id: 'e14', over: 9, ball: 2, type: 'WICKET', title: 'Gone! LBW! 🎯', description: 'Faf du Plessis trapped LBW by Varun Chakravarthy', playerName: 'Faf du Plessis', runs: 0 },
    { id: 'e15', over: 7, ball: 6, type: 'SIX', title: 'Into the stands! 💥', description: 'Kohli goes down the track and smashes it over mid-on', playerName: 'Virat Kohli', runs: 6 },
    { id: 'e16', over: 5, ball: 4, type: 'FOUR', title: 'Timed perfectly!', description: 'Kohli drives through extra cover, racing to the boundary', playerName: 'Virat Kohli', runs: 4 },
    { id: 'e17', over: 3, ball: 1, type: 'WICKET', title: 'Caught behind! 😢', description: 'Will Jacks edges Harshit Rana to the keeper', playerName: 'Will Jacks', runs: 0 },
  ],
};

// ============ PREDICTIONS ============
export const PREDICTIONS = {
  '1': [
    { id: 'pr1', type: 'MATCH_WINNER', question: '🏆 Who will win this match?', points: 10, options: ['Mumbai Indians', 'Chennai Super Kings'], breakdown: { 'Mumbai Indians': 58, 'Chennai Super Kings': 42 } },
    { id: 'pr2', type: 'TOP_SCORER', question: '⭐ Who will be the top scorer?', points: 25, options: ['Rohit Sharma', 'Suryakumar Yadav', 'Ruturaj Gaikwad', 'MS Dhoni'], breakdown: { 'Rohit Sharma': 35, 'Suryakumar Yadav': 28, 'Ruturaj Gaikwad': 22, 'MS Dhoni': 15 } },
    { id: 'pr3', type: 'TOTAL_RUNS', question: '🏏 Total runs in this match?', points: 15, options: ['Under 320', '320-350', '350-380', 'Over 380'], breakdown: { 'Under 320': 15, '320-350': 30, '350-380': 35, 'Over 380': 20 } },
    { id: 'pr4', type: 'FIRST_WICKET', question: '🎯 First wicket in which over?', points: 20, options: ['Powerplay (1-6)', 'Overs 7-10', 'Overs 11-15', 'After over 15'], breakdown: { 'Powerplay (1-6)': 45, 'Overs 7-10': 30, 'Overs 11-15': 18, 'After over 15': 7 } },
  ],
  '2': [
    { id: 'pr5', type: 'MATCH_WINNER', question: '🏆 Who will win this match?', points: 10, options: ['Royal Challengers Bengaluru', 'Kolkata Knight Riders'], breakdown: { 'Royal Challengers Bengaluru': 52, 'Kolkata Knight Riders': 48 } },
    { id: 'pr6', type: 'TOP_SCORER', question: '⭐ Who will be the top scorer?', points: 25, options: ['Virat Kohli', 'Rajat Patidar', 'Sunil Narine', 'Andre Russell'], breakdown: { 'Virat Kohli': 40, 'Rajat Patidar': 20, 'Sunil Narine': 22, 'Andre Russell': 18 } },
    { id: 'pr7', type: 'TOTAL_RUNS', question: '🏏 Total runs in this match?', points: 15, options: ['Under 320', '320-350', '350-380', 'Over 380'], breakdown: { 'Under 320': 20, '320-350': 25, '350-380': 30, 'Over 380': 25 } },
    { id: 'pr8', type: 'FIRST_WICKET', question: '🎯 First wicket in which over?', points: 20, options: ['Powerplay (1-6)', 'Overs 7-10', 'Overs 11-15', 'After over 15'], breakdown: { 'Powerplay (1-6)': 50, 'Overs 7-10': 25, 'Overs 11-15': 17, 'After over 15': 8 } },
  ],
};

// ============ HEAD TO HEAD ============
export const HEAD_TO_HEAD = {
  '1': {
    team1Id: 'mi', team2Id: 'csk', totalMatches: 35, team1Wins: 16, team2Wins: 17, noResults: 2,
    avgScoreTeam1: 168, avgScoreTeam2: 172, highestScoreTeam1: 218, highestScoreTeam2: 220,
    biggestWinTeam1: 'MI won by 8 wickets (2023)', biggestWinTeam2: 'CSK won by 5 wickets (2024)',
    lastFive: ['mi', 'csk', 'csk', 'mi', 'csk'],
    topPerformers: ['Rohit Sharma - 892 runs in MI vs CSK', 'MS Dhoni - 14 wins as CSK captain vs MI', 'Jasprit Bumrah - 18 wickets vs CSK'],
  },
  '2': {
    team1Id: 'rcb', team2Id: 'kkr', totalMatches: 30, team1Wins: 12, team2Wins: 16, noResults: 2,
    avgScoreTeam1: 162, avgScoreTeam2: 158, highestScoreTeam1: 205, highestScoreTeam2: 210,
    biggestWinTeam1: 'RCB won by 9 wickets (2023)', biggestWinTeam2: 'KKR won by 7 wickets (2024)',
    lastFive: ['kkr', 'rcb', 'kkr', 'kkr', 'rcb'],
    topPerformers: ['Virat Kohli - 756 runs vs KKR', 'Sunil Narine - 22 wickets vs RCB', 'Andre Russell - 485 runs vs RCB'],
  },
};

// ============ LEADERBOARD ============
export const LEADERBOARD = [
  { rank: 1, userId: 'u10', userName: 'CricketKing', teamId: 'csk', xp: 5200, level: 'LEGEND', matchesFollowed: 45, correctPredictions: 38 },
  { rank: 2, userId: 'u11', userName: 'SixerMachine', teamId: 'mi', xp: 4800, level: 'ULTRA_FAN', matchesFollowed: 42, correctPredictions: 35 },
  { rank: 3, userId: 'u12', userName: 'BoundaryHunter', teamId: 'rcb', xp: 4500, level: 'ULTRA_FAN', matchesFollowed: 40, correctPredictions: 33 },
  { rank: 4, userId: 'u13', userName: 'StumpedYa', teamId: 'kkr', xp: 3200, level: 'ULTRA_FAN', matchesFollowed: 38, correctPredictions: 28 },
  { rank: 5, userId: 'u14', userName: 'GullyBoy', teamId: 'rr', xp: 2800, level: 'ULTRA_FAN', matchesFollowed: 35, correctPredictions: 26 },
  { rank: 6, userId: 'current', userName: 'You', teamId: 'mi', xp: 2450, level: 'SUPER_FAN', matchesFollowed: 30, correctPredictions: 22, isCurrentUser: true },
  { rank: 7, userId: 'u15', userName: 'PitchPerfect', teamId: 'dc', xp: 2100, level: 'SUPER_FAN', matchesFollowed: 28, correctPredictions: 20 },
  { rank: 8, userId: 'u16', userName: 'YorkerKing', teamId: 'srh', xp: 1800, level: 'SUPER_FAN', matchesFollowed: 25, correctPredictions: 18 },
  { rank: 9, userId: 'u17', userName: 'SpinWizard', teamId: 'pbks', xp: 1200, level: 'FAN', matchesFollowed: 20, correctPredictions: 14 },
  { rank: 10, userId: 'u18', userName: 'CoverDrive', teamId: 'gt', xp: 900, level: 'FAN', matchesFollowed: 18, correctPredictions: 12 },
  { rank: 11, userId: 'u19', userName: 'NightWatchman', teamId: 'lsg', xp: 650, level: 'FAN', matchesFollowed: 15, correctPredictions: 10 },
  { rank: 12, userId: 'u20', userName: 'SlipCordon', teamId: 'csk', xp: 400, level: 'FAN', matchesFollowed: 12, correctPredictions: 8 },
];

// ============ POST MATCH THREADS ============
export const POST_MATCH_THREADS = {
  '3': [
    { id: 't1', matchId: '3', title: 'GT dominate at home — are they the team to beat?', body: 'What a performance by Gujarat Titans! Their batting lineup looks unstoppable at the Narendra Modi Stadium. Shubman Gill was brilliant, and the bowling unit was clinical in defending 198. LSG never really got going after losing early wickets.', authorId: 'u10', authorName: 'CricketKing', authorTeamId: 'gt', createdAt: '2026-04-18T23:00:00', upvotes: 142, commentCount: 3 },
    { id: 't2', matchId: '3', title: 'LSG need to fix their middle order', body: 'Another collapse in the middle overs for LSG. KL Rahul played well for his 45 but got no support. The middle order crumbled under pressure and they were never in the chase. Need to bring in someone who can accelerate in overs 10-15.', authorId: 'u19', authorName: 'NightWatchman', authorTeamId: 'lsg', createdAt: '2026-04-18T23:30:00', upvotes: 89, commentCount: 2 },
  ],
  '4': [
    { id: 't3', matchId: '4', title: 'CSK batting masterclass at Chepauk 🦁', body: 'Ruturaj Gaikwad 87(52) and a quickfire 42(18) from Dhoni at the end — CSK posted 212 and RCB never looked like chasing it. The Chepauk pitch offered turn in the second innings and Jadeja was unplayable.', authorId: 'u6', authorName: 'DhoniForever', authorTeamId: 'csk', createdAt: '2026-04-17T23:15:00', upvotes: 215, commentCount: 4 },
  ],
};

export const THREAD_COMMENTS = {
  't1': [
    { id: 'tc1', threadId: 't1', userId: 'u11', userName: 'SixerMachine', userTeamId: 'mi', body: 'GT are definitely strong at home but let\'s see how they perform away. MI will be ready for them!', timestamp: '2026-04-18T23:15:00', upvotes: 23 },
    { id: 'tc2', threadId: 't1', userId: 'u19', userName: 'NightWatchman', userTeamId: 'lsg', body: 'Painful to watch as an LSG fan but credit to GT. Their bowling in the death overs was exceptional.', timestamp: '2026-04-18T23:20:00', upvotes: 18 },
    { id: 'tc3', threadId: 't1', userId: 'u14', userName: 'GullyBoy', userTeamId: 'rr', body: 'Narendra Modi Stadium is becoming a fortress. Going to be very hard for visiting teams.', timestamp: '2026-04-18T23:45:00', upvotes: 12 },
  ],
  't2': [
    { id: 'tc4', threadId: 't2', userId: 'u15', userName: 'PitchPerfect', userTeamId: 'dc', body: 'Agreed. LSG need a proper finisher. They keep losing momentum in the middle.', timestamp: '2026-04-18T23:40:00', upvotes: 15 },
    { id: 'tc5', threadId: 't2', userId: 'u10', userName: 'CricketKing', userTeamId: 'csk', body: 'Maybe they should try promoting Pooran up the order? He can be destructive.', timestamp: '2026-04-19T00:00:00', upvotes: 9 },
  ],
  't3': [
    { id: 'tc6', threadId: 't3', userId: 'u12', userName: 'BoundaryHunter', userTeamId: 'rcb', body: 'Tough day for RCB 😢 Jadeja was literally unplayable. 4 overs, 2 maidens, 12 runs, 3 wickets.', timestamp: '2026-04-17T23:20:00', upvotes: 34 },
    { id: 'tc7', threadId: 't3', userId: 'u11', userName: 'SixerMachine', userTeamId: 'mi', body: 'Dhoni is just a different beast in pressure situations. That cameo was insane.', timestamp: '2026-04-17T23:30:00', upvotes: 45 },
    { id: 'tc8', threadId: 't3', userId: 'u20', userName: 'SlipCordon', userTeamId: 'csk', body: 'Whistle Podu! 🦁💛 Chepauk under lights with Dhoni finishing — nothing beats this!', timestamp: '2026-04-17T23:45:00', upvotes: 52 },
    { id: 'tc9', threadId: 't3', userId: 'u14', userName: 'GullyBoy', userTeamId: 'rr', body: 'RCB really need to figure out how to play spin. This has been their weakness for years.', timestamp: '2026-04-18T00:05:00', upvotes: 19 },
  ],
};

// ============ BADGES ============
export const BADGES = [
  { id: 'b1', name: 'Super Fan', icon: '⭐', description: 'Followed 25+ matches' },
  { id: 'b2', name: 'Chat Champion', icon: '💬', description: 'Sent 100+ messages' },
  { id: 'b3', name: 'Poll Master', icon: '📊', description: 'Voted in 50+ polls' },
  { id: 'b4', name: 'Early Bird', icon: '⏰', description: 'Joined before IPL started' },
  { id: 'b5', name: 'Team Loyalist', icon: '🛡️', description: 'Never missed a home game' },
];

// ============ FAN LEVELS ============
export const FAN_LEVELS = {
  NEWCOMER: { name: 'Newcomer', icon: '🌱', minXp: 0 },
  FAN: { name: 'Fan', icon: '⭐', minXp: 100 },
  SUPER_FAN: { name: 'Super Fan', icon: '🔥', minXp: 500 },
  ULTRA_FAN: { name: 'Ultra Fan', icon: '💎', minXp: 1500 },
  LEGEND: { name: 'Legend', icon: '👑', minXp: 5000 },
};

export const CURRENT_USER = {
  uid: 'current',
  displayName: 'CricketFan',
  favoriteTeamId: 'mi',
  badges: BADGES,
  matchesFollowed: 30,
  messagesSent: 156,
  pollsVoted: 42,
  joinedAt: '2026-03-01',
  xp: 2450,
  level: 'SUPER_FAN',
};
