import { motion, AnimatePresence } from 'motion/react';
import { X, Trophy, Clock, TrendingUp, Zap, BarChart3 } from 'lucide-react';
import { Match, MatchEvent } from '../types';
import { Badge } from './ui/Badge';
import { cn } from '../lib/utils';

interface MatchDetailProps {
  match: Match;
  onClose: () => void;
}

export const MatchDetail = ({ match, onClose }: MatchDetailProps) => {
  const { homeTeam, awayTeam, score, events, sport, prediction } = match;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-dark-bg/90 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="w-full max-w-4xl glass-panel rounded-3xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with Score */}
        <div className="relative h-64 bg-gradient-to-b from-electric-blue/20 to-transparent p-8 flex flex-col items-center justify-center">
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 p-2 bg-white/5 hover:bg-white/10 rounded-full transition-colors"
          >
            <X size={20} />
          </button>

          <div className="flex items-center gap-12 w-full max-w-2xl">
            <div className="flex flex-col items-center flex-1">
              <img src={homeTeam.logo} alt={homeTeam.name} className="w-24 h-24 rounded-full mb-4 bg-surface-light p-2 shadow-xl" referrerPolicy="no-referrer" />
              <h2 className="text-xl font-black italic">{homeTeam.name}</h2>
              <span className="text-sm text-white/40 font-mono mt-1">{homeTeam.shortName}</span>
            </div>

            <div className="flex flex-col items-center gap-4">
              <Badge variant="neon" className="px-4 py-1 text-xs">EN VIVO - {sport}</Badge>
              <div className="flex items-center gap-6">
                <span className="text-6xl font-black italic tabular-nums">{score.home}</span>
                <span className="text-2xl font-black text-white/10 italic">VS</span>
                <span className="text-6xl font-black italic tabular-nums">{score.away}</span>
              </div>
              <div className="flex items-center gap-2 text-white/40 text-xs font-mono">
                <Clock size={14} />
                <span>En Juego - 08:42</span>
              </div>
            </div>

            <div className="flex flex-col items-center flex-1">
              <img src={awayTeam.logo} alt={awayTeam.name} className="w-24 h-24 rounded-full mb-4 bg-surface-light p-2 shadow-xl" referrerPolicy="no-referrer" />
              <h2 className="text-xl font-black italic">{awayTeam.name}</h2>
              <span className="text-sm text-white/40 font-mono mt-1">{awayTeam.shortName}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-8 bg-surface/50">
          {/* Left Column: AI Insights */}
          <div className="space-y-6">
            <h3 className="text-xs font-bold text-white/40 uppercase tracking-widest flex items-center gap-2">
              <Zap size={14} className="text-electric-blue" />
              ANÁLISIS IA
            </h3>
            
            <div className="bg-white/5 rounded-2xl p-5 border border-white/5">
              <div className="flex justify-between items-center mb-4">
                <span className="text-xs font-bold">Confianza</span>
                <span className="text-neon-green text-xs font-mono">{prediction.confidence}%</span>
              </div>
              <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden mb-6">
                <div className="h-full bg-neon-green" style={{ width: `${prediction.confidence}%` }} />
              </div>
              
              <div className="space-y-4">
                <div className="flex gap-3 items-start">
                  <div className="p-1.5 bg-electric-blue/10 rounded-lg text-electric-blue shrink-0">
                    <TrendingUp size={14} />
                  </div>
                  <p className="text-xs text-white/70 leading-relaxed italic">
                    "{prediction.reasoning}"
                  </p>
                </div>

                {prediction.keyFactors && prediction.keyFactors.length > 0 && (
                  <div className="space-y-3 pt-4 border-t border-white/5">
                    <h4 className="text-[9px] font-bold text-white/30 uppercase tracking-tighter">Factores Clave</h4>
                    <div className="grid gap-2">
                      {prediction.keyFactors.map((factor, idx) => (
                        <div key={idx} className="flex items-center justify-between text-[10px] bg-white/5 p-2 rounded-lg">
                          <div className="flex items-center gap-2">
                            <div className={cn(
                              "w-1.5 h-1.5 rounded-full",
                              factor.impact === 'POSITIVE' ? "bg-neon-green" : factor.impact === 'NEGATIVE' ? "bg-red-500" : "bg-white/20"
                            )} />
                            <span className="text-white/80">{factor.factor}</span>
                          </div>
                          <span className="font-mono text-white/40">{factor.confidence}%</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {prediction.potentialRisks && prediction.potentialRisks.length > 0 && (
                  <div className="space-y-2 pt-4 border-t border-white/5">
                    <h4 className="text-[9px] font-bold text-white/30 uppercase tracking-tighter">Riesgos Potenciales</h4>
                    <ul className="space-y-1">
                      {prediction.potentialRisks.map((risk, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-[10px] text-white/50">
                          <span className="text-red-500/50 mt-1">•</span>
                          <span>{risk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-white/5 rounded-2xl p-5 border border-white/5">
              <h4 className="text-[10px] font-bold text-white/30 uppercase mb-4">Predicciones de Mercado</h4>
              <div className="space-y-2">
                {prediction.marketPicks.map((pick, idx) => (
                  <div key={idx} className="flex justify-between items-center p-2 rounded-lg bg-surface-light/50">
                    <span className="text-xs text-white/60">{pick.market}</span>
                    <span className="text-xs font-bold text-neon-green">{pick.pick}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Middle/Right Column: Live Events */}
          <div className="lg:col-span-2 space-y-6">
            <h3 className="text-xs font-bold text-white/40 uppercase tracking-widest flex items-center gap-2">
              <BarChart3 size={14} className="text-electric-blue" />
              EVENTOS EN VIVO
            </h3>

            <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
              {events.slice().reverse().map((event, idx) => (
                <div key={event.id} className="relative pl-8 pb-6 border-l border-white/10 last:pb-0">
                  <div className={cn(
                    "absolute left-[-5px] top-0 w-2.5 h-2.5 rounded-full border-2 border-dark-bg",
                    idx === 0 ? "bg-neon-green neon-glow-green" : "bg-white/20"
                  )} />
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-[10px] font-mono text-white/30">{event.time}</span>
                    {event.score && (
                      <span className="text-[10px] font-mono font-bold text-electric-blue">
                        {event.score.home} - {event.score.away}
                      </span>
                    )}
                  </div>
                  <div className="bg-white/5 rounded-xl p-3 border border-white/5">
                    <p className="text-xs font-medium text-white/80">{event.description}</p>
                    <div className="mt-2 flex gap-2">
                      <Badge variant="outline" className="text-[8px]">{event.type}</Badge>
                      {event.teamId && <Badge variant="default" className="text-[8px]">{event.teamId.toUpperCase()}</Badge>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};
