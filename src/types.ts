export type Sport = 'MLB' | 'NBA' | 'SOCCER';

export interface Team {
  id: string;
  name: string;
  shortName: string;
  logo: string;
}

export interface KeyFactor {
  factor: string;
  impact: 'POSITIVE' | 'NEGATIVE' | 'NEUTRAL';
  confidence: number;
}

export interface Prediction {
  homeWinProb: number;
  awayWinProb: number;
  confidence: number;
  reasoning: string;
  keyFactors?: KeyFactor[];
  potentialRisks?: string[];
  predictedScore?: {
    home: number;
    away: number;
  };
  marketPicks: {
    market: string;
    pick: string;
    odds: number;
  }[];
}

export interface MatchEvent {
  id: string;
  time: string;
  type: 'GOAL' | 'TOUCHDOWN' | 'RUN' | 'BASKET' | 'FOUL' | 'SUBSTITUTION' | 'PERIOD_START' | 'PERIOD_END' | 'COMMENTARY';
  description: string;
  teamId?: string;
  score?: {
    home: number;
    away: number;
  };
}

export interface Match {
  id: string;
  sport: Sport;
  homeTeam: Team;
  awayTeam: Team;
  startTime: string;
  status: 'SCHEDULED' | 'LIVE' | 'FINISHED';
  prediction: Prediction;
  score: {
    home: number;
    away: number;
  };
  events: MatchEvent[];
  odds: {
    home: number;
    draw?: number;
    away: number;
  };
}

export interface UserNotification {
  id: string;
  matchId: string;
  title: string;
  message: string;
  timestamp: string;
  type: 'SCORE' | 'EVENT' | 'CONFIDENCE' | 'ODDS' | 'START';
  read: boolean;
}

export interface NotificationSettings {
  gameStart: boolean;
  scoreChanges: boolean;
  confidenceShifts: boolean;
  oddsAlerts: boolean;
  preferredSports: Sport[];
}

export interface Parley {
  id: string;
  matches: Match[];
  totalOdds: number;
  risk: 'LOW' | 'MEDIUM' | 'HIGH';
  confidence: number;
}
