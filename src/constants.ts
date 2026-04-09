import { Match } from './types';

export const MOCK_MATCHES: Match[] = [
  {
    id: 'nba-1',
    sport: 'NBA',
    homeTeam: {
      id: 'lal',
      name: 'LA Lakers',
      shortName: 'LAL',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/3/3c/Los_Angeles_Lakers_logo.svg'
    },
    awayTeam: {
      id: 'gsw',
      name: 'Golden State Warriors',
      shortName: 'GSW',
      logo: 'https://upload.wikimedia.org/wikipedia/en/0/01/Golden_State_Warriors_logo.svg'
    },
    startTime: '2026-04-09T19:00:00Z',
    status: 'LIVE',
    odds: { home: 1.85, away: 2.05 },
    score: { home: 88, away: 82 },
    events: [
      { id: 'e1', time: '1er Cuarto', type: 'PERIOD_START', description: 'Inicio del Partido' },
      { id: 'e2', time: '3er Cuarto', type: 'BASKET', description: 'LeBron James anota un triple', teamId: 'lal', score: { home: 88, away: 82 } }
    ],
    prediction: {
      homeWinProb: 62,
      awayWinProb: 38,
      confidence: 85,
      reasoning: 'Los Lakers tienen un fuerte récord en casa y los Warriors no cuentan con un jugador defensivo clave. El ritmo favorece la eficiencia ofensiva de los Lakers.',
      keyFactors: [
        { factor: 'Ventaja de Localía', impact: 'POSITIVE', confidence: 92 },
        { factor: 'Lesiones (GSW)', impact: 'POSITIVE', confidence: 88 },
        { factor: 'Eficiencia Ofensiva', impact: 'POSITIVE', confidence: 84 }
      ],
      potentialRisks: [
        'Racha de Stephen Curry',
        'Tasa de pérdidas de los Lakers'
      ],
      predictedScore: { home: 118, away: 112 },
      marketPicks: [
        { market: 'Gana Partido', pick: 'Lakers', odds: 1.85 },
        { market: 'Más/Menos', pick: 'Más 225.5', odds: 1.90 }
      ]
    }
  },
  {
    id: 'mlb-1',
    sport: 'MLB',
    homeTeam: {
      id: 'nyy',
      name: 'NY Yankees',
      shortName: 'NYY',
      logo: 'https://upload.wikimedia.org/wikipedia/en/2/25/New_York_Yankees_logo.svg'
    },
    awayTeam: {
      id: 'bos',
      name: 'Boston Red Sox',
      shortName: 'BOS',
      logo: 'https://upload.wikimedia.org/wikipedia/en/6/6d/Red_Sox_logo_primary.svg'
    },
    startTime: '2026-04-09T18:00:00Z',
    status: 'SCHEDULED',
    odds: { home: 1.70, away: 2.20 },
    score: { home: 0, away: 0 },
    events: [],
    prediction: {
      homeWinProb: 58,
      awayWinProb: 42,
      confidence: 72,
      reasoning: 'Gerrit Cole abre por los Yankees. El viento sopla hacia afuera, lo que favorece a los bateadores de poder de los Yankees.',
      keyFactors: [
        { factor: 'Duelo de Pitcheo (Cole)', impact: 'POSITIVE', confidence: 85 },
        { factor: 'Clima (Viento a favor)', impact: 'POSITIVE', confidence: 78 }
      ],
      potentialRisks: [
        'Dificultades tempranas de Cole',
        'Profundidad del bullpen de los Red Sox'
      ],
      predictedScore: { home: 6, away: 4 },
      marketPicks: [
        { market: 'Línea de Carreras', pick: 'Yankees -1.5', odds: 2.10 }
      ]
    }
  },
  {
    id: 'soccer-1',
    sport: 'SOCCER',
    homeTeam: {
      id: 'rma',
      name: 'Real Madrid',
      shortName: 'RMA',
      logo: 'https://upload.wikimedia.org/wikipedia/en/5/56/Real_Madrid_CF.svg'
    },
    awayTeam: {
      id: 'mci',
      name: 'Manchester City',
      shortName: 'MCI',
      logo: 'https://upload.wikimedia.org/wikipedia/en/e/eb/Manchester_City_FC_badge.svg'
    },
    startTime: '2026-04-09T20:00:00Z',
    status: 'SCHEDULED',
    odds: { home: 2.50, draw: 3.40, away: 2.70 },
    score: { home: 0, away: 0 },
    events: [],
    prediction: {
      homeWinProb: 40,
      awayWinProb: 35,
      confidence: 65,
      reasoning: 'Se espera un alto xG para ambos equipos. El Real Madrid tiene una fuerte historia en la Champions League jugando en casa.',
      keyFactors: [
        { factor: 'Pedigrí en Champions', impact: 'POSITIVE', confidence: 95 },
        { factor: 'Posesión del Man City', impact: 'NEGATIVE', confidence: 82 }
      ],
      potentialRisks: [
        'Brillantez individual de Haaland',
        'Batalla por el control del mediocampo'
      ],
      predictedScore: { home: 2, away: 1 },
      marketPicks: [
        { market: 'Ambos Equipos Anotan', pick: 'Sí', odds: 1.65 },
        { market: 'Doble Oportunidad', pick: '1X', odds: 1.45 }
      ]
    }
  }
];
