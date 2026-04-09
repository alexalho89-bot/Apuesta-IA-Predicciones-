import { motion, AnimatePresence } from 'motion/react';
import { Bell, X, Check, Info, AlertCircle } from 'lucide-react';
import { UserNotification } from '../types';
import { cn } from '../lib/utils';

interface NotificationCenterProps {
  notifications: UserNotification[];
  onClose: () => void;
  onMarkRead: (id: string) => void;
}

export const NotificationCenter = ({ notifications, onClose, onMarkRead }: NotificationCenterProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="absolute top-20 right-10 w-80 glass-panel rounded-2xl shadow-2xl z-[100] overflow-hidden"
    >
      <div className="p-4 border-b border-white/10 flex justify-between items-center bg-surface">
        <div className="flex items-center gap-2">
          <Bell size={16} className="text-electric-blue" />
          <h3 className="text-sm font-bold">Notificaciones</h3>
        </div>
        <button onClick={onClose} className="text-white/40 hover:text-white">
          <X size={16} />
        </button>
      </div>

      <div className="max-h-[400px] overflow-y-auto">
        <AnimatePresence initial={false}>
          {notifications.length === 0 ? (
            <div className="p-8 text-center text-white/20 text-xs italic">
              No hay notificaciones nuevas
            </div>
          ) : (
            notifications.map((n) => (
              <motion.div
                key={n.id}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className={cn(
                  "p-4 border-b border-white/5 hover:bg-white/5 transition-colors relative group",
                  !n.read && "bg-electric-blue/5"
                )}
              >
                <div className="flex gap-3">
                  <div className={cn(
                    "p-1.5 rounded-lg shrink-0",
                    n.type === 'SCORE' ? "bg-neon-green/10 text-neon-green" : "bg-electric-blue/10 text-electric-blue"
                  )}>
                    {n.type === 'SCORE' ? <AlertCircle size={14} /> : <Info size={14} />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="text-xs font-bold truncate pr-4">{n.title}</h4>
                      <span className="text-[9px] text-white/20 font-mono">
                        {new Date(n.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    <p className="text-[10px] text-white/60 leading-relaxed">
                      {n.message}
                    </p>
                  </div>
                </div>
                {!n.read && (
                  <button 
                    onClick={() => onMarkRead(n.id)}
                    className="absolute right-2 bottom-2 p-1 text-white/20 hover:text-neon-green opacity-0 group-hover:opacity-100 transition-all"
                  >
                    <Check size={12} />
                  </button>
                )}
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>

      <div className="p-3 bg-surface-light/50 text-center">
        <button className="text-[10px] font-bold text-electric-blue hover:underline">
          Ver todo el historial
        </button>
      </div>
    </motion.div>
  );
};
