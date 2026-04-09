import { useState, useMemo, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { MatchCard } from './components/MatchCard';
import { ParleyBuilder } from './components/ParleyBuilder';
import { StatsOverview } from './components/StatsOverview';
import { NotificationCenter } from './components/NotificationCenter';
import { MatchDetail } from './components/MatchDetail';
import { NotificationSettings } from './components/NotificationSettings';
import { MOCK_MATCHES } from './constants';
import { Search, Bell, User, Settings, LayoutDashboard } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useSocket } from './hooks/useSocket';
import { Logo } from './components/ui/Logo';
import { Match, NotificationSettings as SettingsType } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [matches, setMatches] = useState<Match[]>(MOCK_MATCHES);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [parleyPicks, setParleyPicks] = useState<Match[]>([]);
  const [settings, setSettings] = useState<SettingsType>({
    gameStart: true,
    scoreChanges: true,
    confidenceShifts: true,
    oddsAlerts: true,
    preferredSports: ['MLB', 'NBA', 'SOCCER']
  });

  const { notifications, lastMatchUpdate, markAsRead } = useSocket();

  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, []);

  // Update matches when socket event arrives
  useEffect(() => {
    if (lastMatchUpdate) {
      setMatches(prev => prev.map(m => {
        if (m.id === lastMatchUpdate.matchId) {
          return {
            ...m,
            score: lastMatchUpdate.score,
            events: [...m.events, lastMatchUpdate.event]
          };
        }
        return m;
      }));
      
      // Update selected match if it's the one being updated
      if (selectedMatch?.id === lastMatchUpdate.matchId) {
        setSelectedMatch(prev => prev ? {
          ...prev,
          score: lastMatchUpdate.score,
          events: [...prev.events, lastMatchUpdate.event]
        } : null);
      }
    }
  }, [lastMatchUpdate]);

  const filteredMatches = useMemo(() => {
    let filtered = matches;
    
    if (activeTab !== 'dashboard' && activeTab !== 'history') {
      filtered = filtered.filter(m => m.sport.toLowerCase() === activeTab);
    }
    
    if (searchQuery) {
      filtered = filtered.filter(m => 
        m.homeTeam.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.awayTeam.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    return filtered;
  }, [activeTab, searchQuery, matches]);

  const handleAddToParley = (match: Match) => {
    if (!parleyPicks.find(p => p.id === match.id)) {
      setParleyPicks([...parleyPicks, match]);
    }
  };

  const handleRemoveFromParley = (id: string) => {
    setParleyPicks(parleyPicks.filter(p => p.id !== id));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="flex min-h-screen bg-dark-bg text-white">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isCollapsed={isSidebarCollapsed}
        setIsCollapsed={setIsSidebarCollapsed}
      />
      
      <main className="flex-1 overflow-y-auto">
        {/* Mobile Header */}
        <div className="lg:hidden flex items-center justify-between p-4 border-b border-white/5 bg-dark-bg/50 backdrop-blur-md sticky top-0 z-50">
          <Logo size="sm" />
          <button 
            onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
            className="p-2 bg-white/5 rounded-lg text-white/40"
          >
            <LayoutDashboard size={20} />
          </button>
        </div>

        {/* Desktop Header */}
        <header className="hidden lg:flex h-20 border-b border-white/5 items-center justify-between px-10 sticky top-0 bg-dark-bg/80 backdrop-blur-xl z-50">
          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20" size={18} />
            <input 
              type="text" 
              placeholder="Buscar equipos, ligas o partidos..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:border-electric-blue/50 transition-all"
            />
          </div>

          <div className="flex items-center gap-6">
            <button 
              onClick={() => setShowSettings(true)}
              className="p-2 text-white/40 hover:text-white transition-colors"
              title="Ajustes de Notificaciones"
            >
              <Settings size={20} />
            </button>
            <button 
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2 text-white/40 hover:text-white transition-colors"
            >
              <Bell size={20} />
              {unreadCount > 0 && (
                <span className="absolute top-2 right-2 w-2 h-2 bg-neon-green rounded-full neon-glow-green"></span>
              )}
            </button>
            <div className="flex items-center gap-3 pl-6 border-l border-white/10">
              <div className="text-right">
                <div className="text-xs font-bold">Jesus Kratos</div>
                <div className="text-[10px] text-neon-green font-mono uppercase">Plan Premium</div>
              </div>
              <div className="w-10 h-10 rounded-full bg-surface-light border border-white/10 flex items-center justify-center overflow-hidden">
                <User size={20} className="text-white/40" />
              </div>
            </div>
          </div>

          <AnimatePresence>
            {showNotifications && (
              <NotificationCenter 
                notifications={notifications} 
                onClose={() => setShowNotifications(false)}
                onMarkRead={markAsRead}
              />
            )}
          </AnimatePresence>
        </header>

        <div className="p-10 max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-10">
            <div className="flex-1">
              {activeTab === 'dashboard' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="mb-8">
                    <h2 className="text-3xl font-black italic tracking-tighter mb-2">
                      DASHBOARD <span className="text-electric-blue">AI</span>
                    </h2>
                    <p className="text-white/40 text-sm">Resumen de rendimiento y predicciones destacadas del día.</p>
                  </div>
                  
                  <StatsOverview />
                </motion.div>
              )}

              <div className="flex justify-between items-end mb-8">
                <div>
                  <h2 className="text-2xl font-black italic tracking-tighter uppercase">
                    {activeTab === 'dashboard' ? 'Picks del Día' : `Predicciones de ${activeTab.toUpperCase()}`}
                  </h2>
                  <div className="h-1 w-12 bg-electric-blue mt-1"></div>
                </div>
                <div className="flex gap-2">
                  <button className="px-4 py-1.5 rounded-lg bg-white/5 border border-white/10 text-[10px] font-bold hover:bg-white/10 transition-all uppercase">Todos</button>
                  <button className="px-4 py-1.5 rounded-lg bg-white/5 border border-white/10 text-[10px] font-bold hover:bg-white/10 transition-all uppercase text-neon-green border-neon-green/20">En Vivo</button>
                </div>
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                <AnimatePresence mode="popLayout">
                  {filteredMatches.map((match) => (
                    <motion.div
                      key={match.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                    >
                      <MatchCard 
                        match={match} 
                        onClick={() => setSelectedMatch(match)}
                        onAddToParley={handleAddToParley}
                        isInParley={!!parleyPicks.find(p => p.id === match.id)}
                      />
                    </motion.div>
                  ))}
                </AnimatePresence>
                
                {filteredMatches.length === 0 && (
                  <div className="col-span-full py-20 text-center glass-panel rounded-2xl border-dashed">
                    <p className="text-white/20 font-mono italic">No se encontraron partidos para esta categoría.</p>
                  </div>
                )}
              </div>
            </div>

            <div className="w-full lg:w-80 shrink-0">
              <ParleyBuilder 
                picks={parleyPicks}
                onRemovePick={handleRemoveFromParley}
                onGenerate={() => alert('Generando Parley con IA...')}
              />
            </div>
          </div>
        </div>
      </main>

      <AnimatePresence>
        {selectedMatch && (
          <MatchDetail 
            match={selectedMatch} 
            onClose={() => setSelectedMatch(null)} 
          />
        )}
        {showSettings && (
          <NotificationSettings 
            settings={settings}
            onUpdate={setSettings}
            onClose={() => setShowSettings(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
