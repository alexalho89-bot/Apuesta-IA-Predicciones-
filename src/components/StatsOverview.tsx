import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Lun', accuracy: 72 },
  { name: 'Mar', accuracy: 68 },
  { name: 'Mie', accuracy: 85 },
  { name: 'Jue', accuracy: 78 },
  { name: 'Vie', accuracy: 92 },
  { name: 'Sab', accuracy: 88 },
  { name: 'Dom', accuracy: 84 },
];

export const StatsOverview = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
      <div className="lg:col-span-2 glass-panel rounded-2xl p-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h3 className="text-sm font-bold text-white/60 uppercase tracking-wider">Acierto Global IA</h3>
            <div className="text-3xl font-black text-neon-green mt-1">84.2%</div>
          </div>
          <div className="text-right">
            <span className="text-[10px] font-mono text-white/30 uppercase">Últimos 7 días</span>
          </div>
        </div>
        <div className="h-[200px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorAcc" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#39FF14" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#39FF14" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#ffffff30', fontSize: 10 }} 
                dy={10}
              />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1A1A1A', border: '1px solid #ffffff10', borderRadius: '8px' }}
                itemStyle={{ color: '#39FF14' }}
              />
              <Area 
                type="monotone" 
                dataKey="accuracy" 
                stroke="#39FF14" 
                fillOpacity={1} 
                fill="url(#colorAcc)" 
                strokeWidth={3}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="space-y-6">
        <div className="glass-panel rounded-2xl p-6 flex flex-col justify-between h-[calc(50%-12px)]">
          <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">Picks Ganados</span>
          <div className="flex items-end justify-between">
            <div className="text-4xl font-black italic text-electric-blue">1,284</div>
            <div className="text-xs text-neon-green font-bold">+12% hoy</div>
          </div>
        </div>
        <div className="glass-panel rounded-2xl p-6 flex flex-col justify-between h-[calc(50%-12px)]">
          <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">ROI Promedio</span>
          <div className="flex items-end justify-between">
            <div className="text-4xl font-black italic text-white">24.5%</div>
            <div className="text-xs text-white/20 font-mono">Mes actual</div>
          </div>
        </div>
      </div>
    </div>
  );
};
