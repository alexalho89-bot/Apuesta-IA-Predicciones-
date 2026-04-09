import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Match } from '../types';
import { Badge } from './ui/Badge';
import { TrendingUp, Clock, RefreshCw, Zap, Plus } from 'lucide-react';
import { cn } from '../lib/utils';
import { getAIInsight } from '../services/geminiService';

interface MatchCardProps {
  match: Match;
  onClick?: () => void;
  onAddToParley?: (match: Match) => void;
  isInParley?: boolean;
}

export const MatchCard = ({ match, onClick, onAddToParley, isInParley }: MatchCardProps) => {
  const { homeTeam, awayTeam, prediction, odds, sport, score, status } = match;
  const [aiData, setAiData] = useState({
    reasoning: prediction.reasoning,
    keyFactors: prediction.keyFactors || [],
    potentialRisks: prediction.potentialRisks || []
  });
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefreshAI = async (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsRefreshing(true);
    const newInsight = await getAIInsight(sport, homeTeam.name, awayTeam.name);
    if (newInsight) {
      setAiData({
        reasoning: newInsight.reasoning || aiData.reasoning,
        keyFactors: newInsight.keyFactors || [],
        potentialRisks: newInsight.potentialRisks || []
      });
    }
    setIsRefreshing(false);
  };

  const handleAddToParley = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToParley?.(match);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      onClick={onClick}
      className={cn(
        "glass-panel p-5 rounded-2xl group hover:border-electric-blue/30 transition-all duration-300 cursor-pointer relative",
        status === 'LIVE' && "border-neon-green/30"
      )}
    >
      <button 
        onClick={handleAddToParley}
        disabled={isInParley}
        className={cn(
          "absolute -top-2 -right-2 w-8 h-8 rounded-full flex items-center justify-center transition-all z-10 shadow-lg",
          isInParley 
            ? "bg-neon-green text-dark-bg" 
            : "bg-electric-blue text-dark-bg hover:scale-110 active:scale-95"
        )}
        title={isInParley ? "En el Parley" : "Añadir al Parley"}
      >
        {isInParley ? <Zap size={14} className="fill-current" /> : <Plus size={16} />}
      </button>

      <div className="flex justify-between items-start mb-6">
        <div className="flex gap-2">
          <Badge variant="outline">{sport}</Badge>
          {status === 'LIVE' && (
            <Badge variant="neon" className="animate-pulse">EN VIVO</Badge>
          )}
        </div>
        <div className="flex items-center gap-2 text-white/40 text-xs font-mono">
          <Clock size={12} />
          {status === 'LIVE' ? 'En Juego' : new Date(match.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 mb-8">
        <div className="flex flex-col items-center flex-1 text-center">
          <img src={homeTeam.logo} alt={homeTeam.name} className="w-12 h-12 rounded-full mb-3 bg-surface-light p-1" referrerPolicy="no-referrer" />
          <span className="font-bold text-sm">{homeTeam.name}</span>
          <span className="text-xs text-white/40 font-mono mt-1">{odds.home.toFixed(2)}</span>
        </div>

        <div className="flex flex-col items-center gap-2">
          {status === 'LIVE' ? (
            <div className="flex items-center gap-4">
              <span className="text-3xl font-black italic tabular-nums">{score.home}</span>
              <span className="text-lg font-black text-white/10 italic">-</span>
              <span className="text-3xl font-black italic tabular-nums">{score.away}</span>
            </div>
          ) : (
            <>
              <div className="text-2xl font-black italic text-white/10 select-none">VS</div>
              <div className="bg-surface-light px-3 py-1 rounded-full text-[10px] font-bold text-white/60">
                PRE-PARTIDO
              </div>
            </>
          )}
        </div>

        <div className="flex flex-col items-center flex-1 text-center">
          <img src={awayTeam.logo} alt={awayTeam.name} className="w-12 h-12 rounded-full mb-3 bg-surface-light p-1" referrerPolicy="no-referrer" />
          <span className="font-bold text-sm">{awayTeam.name}</span>
          <span className="text-xs text-white/40 font-mono mt-1">{odds.away.toFixed(2)}</span>
        </div>
      </div>

      {/* AI Probability Bar */}
      <div className="space-y-2 mb-6">
        <div className="flex justify-between text-[10px] font-mono text-white/40 uppercase tracking-widest">
          <span>PROBABILIDAD DE VICTORIA IA</span>
          <span className="text-neon-green">{prediction.confidence}% CONFIANZA</span>
        </div>
        <div className="h-2 w-full bg-surface-light rounded-full overflow-hidden flex">
          <div 
            className="h-full bg-electric-blue transition-all duration-1000 ease-out"
            style={{ width: `${prediction.homeWinProb}%` }}
          />
          <div 
            className="h-full bg-white/10 transition-all duration-1000 ease-out"
            style={{ width: `${100 - prediction.homeWinProb}%` }}
          />
        </div>
        <div className="flex justify-between text-xs font-bold font-mono">
          <span className="text-electric-blue">{prediction.homeWinProb}%</span>
          <span className="text-white/40">{prediction.awayWinProb}%</span>
        </div>
      </div>

      {/* AI Reasoning Expanded */}
      <div className="bg-white/5 rounded-xl p-4 mb-6 border border-white/5 relative group/ai">
        <div className="flex justify-between items-start mb-3">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-electric-blue/10 rounded-lg text-electric-blue">
              <TrendingUp size={14} />
            </div>
            <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Análisis IA</span>
          </div>
          <button 
            onClick={handleRefreshAI}
            disabled={isRefreshing}
            className="p-1 text-white/20 hover:text-electric-blue transition-colors disabled:opacity-50"
            title="Actualizar análisis con IA"
          >
            <RefreshCw size={12} className={cn(isRefreshing && "animate-spin")} />
          </button>
        </div>

        <p className="text-[11px] text-white/70 leading-relaxed italic mb-4">
          "{aiData.reasoning}"
        </p>

        {aiData.keyFactors.length > 0 && (
          <div className="space-y-3 mb-4">
            <h4 className="text-[9px] font-bold text-white/30 uppercase tracking-tighter">Factores Clave</h4>
            <div className="grid gap-2">
              {aiData.keyFactors.map((factor, idx) => (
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

        {aiData.potentialRisks.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-[9px] font-bold text-white/30 uppercase tracking-tighter">Riesgos Potenciales</h4>
            <ul className="space-y-1">
              {aiData.potentialRisks.map((risk, idx) => (
                <li key={idx} className="flex items-start gap-2 text-[10px] text-white/50">
                  <span className="text-red-500/50 mt-1">•</span>
                  <span>{risk}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Market Picks */}
      <div className="grid grid-cols-2 gap-2">
        {prediction.marketPicks.map((pick, idx) => (
          <div key={idx} className="bg-surface-light/50 border border-white/5 rounded-lg p-2 flex justify-between items-center">
            <div className="flex flex-col">
              <span className="text-[9px] text-white/30 uppercase font-mono">{pick.market}</span>
              <span className="text-xs font-bold text-neon-green">{pick.pick}</span>
            </div>
            <span className="text-[10px] font-mono text-white/60">{pick.odds.toFixed(2)}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
};
