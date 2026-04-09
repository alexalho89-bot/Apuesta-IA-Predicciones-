import { motion, AnimatePresence } from 'motion/react';
import { Zap, Plus, Trash2, Calculator } from 'lucide-react';
import { Button } from './ui/Button';
import { Match } from '../types';
import { useState } from 'react';

interface ParleyBuilderProps {
  picks: Match[];
  onRemovePick: (id: string) => void;
  onGenerate: () => void;
}

export const ParleyBuilder = ({ picks, onRemovePick, onGenerate }: ParleyBuilderProps) => {
  const [risk, setRisk] = useState<'LOW' | 'MEDIUM' | 'HIGH'>('MEDIUM');

  const totalOdds = picks.reduce((acc, pick) => acc * pick.odds.home, 1);
  const avgConfidence = picks.length > 0 
    ? picks.reduce((acc, pick) => acc + pick.prediction.confidence, 0) / picks.length 
    : 0;

  return (
    <div className="glass-panel rounded-2xl p-6 h-fit sticky top-6">
      <div className="flex items-center gap-2 mb-6">
        <Calculator size={20} className="text-electric-blue" />
        <h2 className="text-lg font-bold">Parley Builder AI</h2>
      </div>

      <div className="flex gap-2 mb-8">
        {(['LOW', 'MEDIUM', 'HIGH'] as const).map((r) => (
          <button
            key={r}
            onClick={() => setRisk(r)}
            className={`flex-1 py-2 rounded-lg text-[10px] font-bold transition-all border ${
              risk === r 
                ? 'bg-electric-blue/10 border-electric-blue text-electric-blue' 
                : 'bg-white/5 border-white/10 text-white/40 hover:border-white/20'
            }`}
          >
            RIESGO {r === 'LOW' ? 'BAJO' : r === 'MEDIUM' ? 'MEDIO' : 'ALTO'}
          </button>
        ))}
      </div>

      <div className="space-y-4 mb-8">
        <div className="text-[10px] font-mono text-white/30 uppercase tracking-widest">Selecciones ({picks.length})</div>
        
        <div className="space-y-3">
          <AnimatePresence initial={false}>
            {picks.length === 0 ? (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="border-2 border-dashed border-white/5 rounded-xl p-8 flex flex-col items-center justify-center text-center"
              >
                <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center mb-3">
                  <Plus size={20} className="text-white/20" />
                </div>
                <p className="text-xs text-white/30">Selecciona partidos para crear tu parley con IA</p>
              </motion.div>
            ) : (
              picks.map((match) => (
                <motion.div
                  key={match.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="bg-white/5 border border-white/5 rounded-xl p-3 group relative"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-2 shrink-0">
                      <img 
                        src={match.homeTeam.logo} 
                        alt={match.homeTeam.name} 
                        className="w-6 h-6 rounded-full border border-dark-bg bg-surface-light" 
                        referrerPolicy="no-referrer"
                      />
                      <img 
                        src={match.awayTeam.logo} 
                        alt={match.awayTeam.name} 
                        className="w-6 h-6 rounded-full border border-dark-bg bg-surface-light" 
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start">
                        <span className="text-[10px] font-bold truncate pr-2">
                          {match.homeTeam.shortName} vs {match.awayTeam.shortName}
                        </span>
                        <span className="text-[10px] font-mono text-neon-green">@{match.odds.home.toFixed(2)}</span>
                      </div>
                      <div className="text-[9px] text-white/40 uppercase font-mono">
                        {match.sport} • Pick IA: {match.homeTeam.shortName}
                      </div>
                    </div>
                    <button 
                      onClick={() => onRemovePick(match.id)}
                      className="text-white/20 hover:text-red-400 transition-colors"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="bg-surface-light/50 rounded-xl p-4 space-y-3 mb-6">
        <div className="flex justify-between text-xs">
          <span className="text-white/40">Cuota Total</span>
          <span className="font-mono font-bold">{picks.length > 0 ? totalOdds.toFixed(2) : '0.00'}</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-white/40">Confianza IA</span>
          <span className="text-neon-green font-bold">{picks.length > 0 ? Math.round(avgConfidence) : '--'}%</span>
        </div>
        <div className="pt-3 border-t border-white/10 flex justify-between items-end">
          <span className="text-sm font-bold">Ganancia Potencial</span>
          <span className="text-xl font-black text-neon-green">
            ${picks.length > 0 ? (totalOdds * 10).toFixed(2) : '0.00'}
          </span>
        </div>
      </div>

      <Button 
        variant="neon" 
        className="w-full py-4 flex items-center justify-center gap-2"
        onClick={onGenerate}
        disabled={picks.length === 0}
      >
        <Zap size={18} className="fill-dark-bg" />
        GENERAR CON IA
      </Button>
      
      <p className="text-[9px] text-center text-white/20 mt-4 leading-relaxed uppercase tracking-tighter">
        La IA ofrece probabilidades estadísticas, no garantías. Juega con responsabilidad.
      </p>
    </div>
  );
};
