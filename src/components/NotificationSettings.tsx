import React from 'react';
import { motion } from 'motion/react';
import { X, Bell, Zap, TrendingUp, BarChart3, Settings } from 'lucide-react';
import { NotificationSettings as SettingsType, Sport } from '../types';
import { Button } from './ui/Button';
import { cn } from '../lib/utils';

interface NotificationSettingsProps {
  settings: SettingsType;
  onUpdate: (settings: SettingsType) => void;
  onClose: () => void;
}

export const NotificationSettings = ({ settings, onUpdate, onClose }: NotificationSettingsProps) => {
  const toggleSetting = (key: keyof Omit<SettingsType, 'preferredSports'>) => {
    onUpdate({ ...settings, [key]: !settings[key] });
  };

  const toggleSport = (sport: Sport) => {
    const newSports = settings.preferredSports.includes(sport)
      ? settings.preferredSports.filter(s => s !== sport)
      : [...settings.preferredSports, sport];
    onUpdate({ ...settings, preferredSports: newSports });
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="fixed inset-0 z-[250] flex items-center justify-center p-4 bg-dark-bg/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div 
        className="w-full max-w-md glass-panel rounded-3xl p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-electric-blue/10 rounded-xl text-electric-blue">
              <Settings size={20} />
            </div>
            <h2 className="text-xl font-black italic">Ajustes de Alertas</h2>
          </div>
          <button onClick={onClose} className="text-white/40 hover:text-white">
            <X size={20} />
          </button>
        </div>

        <div className="space-y-6">
          <div className="space-y-4">
            <h3 className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Tipos de Notificación</h3>
            
            <ToggleItem 
              label="Inicio de Partido" 
              description="Recibe una alerta cuando tus partidos favoritos comiencen."
              active={settings.gameStart}
              onClick={() => toggleSetting('gameStart')}
              icon={<Bell size={16} />}
            />
            
            <ToggleItem 
              label="Cambios en el Marcador" 
              description="Actualizaciones en tiempo real de goles, canastas y carreras."
              active={settings.scoreChanges}
              onClick={() => toggleSetting('scoreChanges')}
              icon={<BarChart3 size={16} />}
            />

            <ToggleItem 
              label="Cambios en Confianza IA" 
              description="Alertas cuando la IA ajusta drásticamente sus probabilidades."
              active={settings.confidenceShifts}
              onClick={() => toggleSetting('confidenceShifts')}
              icon={<Zap size={16} />}
            />

            <ToggleItem 
              label="Alertas de Cuotas" 
              description="Notifica cuando las cuotas alcancen tus criterios."
              active={settings.oddsAlerts}
              onClick={() => toggleSetting('oddsAlerts')}
              icon={<TrendingUp size={16} />}
            />
          </div>

          <div className="space-y-4 pt-4 border-t border-white/10">
            <h3 className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Deportes Preferidos</h3>
            <div className="flex gap-2">
              {(['MLB', 'NBA', 'SOCCER'] as Sport[]).map((sport) => (
                <button
                  key={sport}
                  onClick={() => toggleSport(sport)}
                  className={cn(
                    "flex-1 py-3 rounded-xl text-xs font-bold border transition-all",
                    settings.preferredSports.includes(sport)
                      ? "bg-electric-blue/10 border-electric-blue text-electric-blue"
                      : "bg-white/5 border-white/10 text-white/40 hover:border-white/20"
                  )}
                >
                  {sport}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10">
          <Button onClick={onClose} className="w-full py-4 font-bold">
            GUARDAR PREFERENCIAS
          </Button>
        </div>
      </div>
    </motion.div>
  );
};

const ToggleItem = ({ label, description, active, onClick, icon }: any) => (
  <button 
    onClick={onClick}
    className="w-full flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-all text-left"
  >
    <div className={cn(
      "p-2 rounded-xl shrink-0 transition-colors",
      active ? "bg-electric-blue/20 text-electric-blue" : "bg-white/5 text-white/20"
    )}>
      {icon}
    </div>
    <div className="flex-1">
      <div className="flex justify-between items-center mb-0.5">
        <span className="text-sm font-bold">{label}</span>
        <div className={cn(
          "w-10 h-5 rounded-full relative transition-colors",
          active ? "bg-electric-blue" : "bg-white/10"
        )}>
          <div className={cn(
            "absolute top-1 w-3 h-3 rounded-full bg-white transition-all",
            active ? "right-1" : "left-1"
          )} />
        </div>
      </div>
      <p className="text-[10px] text-white/40 leading-relaxed">{description}</p>
    </div>
  </button>
);
