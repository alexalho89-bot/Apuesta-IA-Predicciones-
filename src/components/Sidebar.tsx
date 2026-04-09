import { LayoutDashboard, Trophy, Zap, History, Settings, LogOut, BarChart3, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';
import { Logo } from './ui/Logo';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean) => void;
}

export const Sidebar = ({ activeTab, setActiveTab, isCollapsed, setIsCollapsed }: SidebarProps) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'mlb', label: 'MLB Béisbol', icon: Trophy },
    { id: 'nba', label: 'NBA Básquet', icon: Zap },
    { id: 'soccer', label: 'Fútbol', icon: BarChart3 },
    { id: 'history', label: 'Historial', icon: History },
  ];

  return (
    <motion.aside 
      initial={false}
      animate={{ width: isCollapsed ? 80 : 256 }}
      className="border-r border-white/10 h-screen sticky top-0 flex flex-col bg-dark-bg z-[60] overflow-hidden"
    >
      <div className="p-6 flex flex-col h-full">
        <div className="flex items-center justify-between mb-12 px-2">
          <Logo isCollapsed={isCollapsed} />
          <button 
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/40 hover:text-white transition-colors"
          >
            {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>
        </div>

        <nav className="flex-1 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group relative",
                activeTab === item.id 
                  ? "bg-electric-blue/10 text-electric-blue border border-electric-blue/20" 
                  : "text-white/40 hover:text-white hover:bg-white/5"
              )}
              title={isCollapsed ? item.label : undefined}
            >
              <item.icon size={18} className={cn(
                "transition-colors shrink-0",
                activeTab === item.id ? "text-electric-blue" : "text-white/20 group-hover:text-white/60"
              )} />
              {!isCollapsed && (
                <motion.span 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-sm font-medium whitespace-nowrap"
                >
                  {item.label}
                </motion.span>
              )}
            </button>
          ))}
        </nav>

        <div className="pt-6 border-t border-white/10 space-y-2">
          <button 
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-white/40 hover:text-white hover:bg-white/5 transition-all"
            title={isCollapsed ? "Ajustes" : undefined}
          >
            <Settings size={18} className="shrink-0" />
            {!isCollapsed && <span className="text-sm font-medium">Ajustes</span>}
          </button>
          <button 
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-400/60 hover:text-red-400 hover:bg-red-400/5 transition-all"
            title={isCollapsed ? "Cerrar Sesión" : undefined}
          >
            <LogOut size={18} className="shrink-0" />
            {!isCollapsed && <span className="text-sm font-medium">Cerrar Sesión</span>}
          </button>
        </div>
      </div>
    </motion.aside>
  );
};
