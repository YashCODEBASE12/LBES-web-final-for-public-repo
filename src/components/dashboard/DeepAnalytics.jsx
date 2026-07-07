import React from 'react';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// Dummy data for charts
const winRateData = [
  { date: 'May 29', rate: 65 }, { date: 'Jun 6', rate: 68 }, 
  { date: 'Jun 14', rate: 71 }, { date: 'Jun 22', rate: 69 }, 
  { date: 'Jun 30', rate: 72.7 }
];

const rrDistributionData = [
  { name: '0-0.5R', count: 12 }, { name: '0.5-1R', count: 28 },
  { name: '1-1.5R', count: 45 }, { name: '1.5-2R', count: 32 },
  { name: '2R+', count: 18 }
];

const sessionData = [
  { name: 'London', pnl: 1450.00, max: 2000 },
  { name: 'New York', pnl: 1120.00, max: 2000 },
  { name: 'Tokyo', pnl: 275.00, max: 2000 },
  { name: 'Sydney', pnl: -125.00, max: 2000 }
];

// Heatmap generating dummy data
const generateHeatmap = () => {
  const days = [];
  for (let i = 0; i < 35; i++) {
    // 0: empty, 1: loss, 2: small win, 3: big win
    let status = Math.floor(Math.random() * 4);
    if (i % 7 === 0 || i % 7 === 6) status = 0; // Weekends mostly empty
    days.push(status);
  }
  return days;
};

const heatmapData = generateHeatmap();

export default function DeepAnalytics({ trades = [] }) {
  // If trades exist, we would map them to these data structures.
  // For now, we fallback to the UI dummy data until real trade analysis is hooked up in the backend.
  const chartWinRateData = trades.length > 0 ? winRateData : winRateData;
  const chartRrData = trades.length > 0 ? rrDistributionData : rrDistributionData;
  const chartSessionData = trades.length > 0 ? sessionData : sessionData;
  const chartHeatmapData = trades.length > 0 ? heatmapData : heatmapData;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      
      {/* PnL Calendar Heatmap */}
      <div className="bg-[#0C1118] border border-white/[0.04] rounded-[18px] p-5 h-[220px] flex flex-col hover:-translate-y-1 transition-transform duration-300"
        style={{ boxShadow: '0 4px 20px -10px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.02)' }}
      >
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-[13px] font-semibold text-slate-300">PnL Calendar</h3>
          <select className="bg-transparent text-[11px] text-slate-400 border-none outline-none cursor-pointer hover:text-white">
            <option>Jun 2025</option>
          </select>
        </div>
        
        <div className="flex-1 flex gap-4">
          <div className="flex-1">
            <div className="grid grid-cols-7 gap-1 mb-1 text-[9px] text-slate-500 text-center font-medium">
              <div>M</div><div>T</div><div>W</div><div>T</div><div>F</div><div>S</div><div>S</div>
            </div>
            <div className="grid grid-cols-7 gap-1">
              {heatmapData.map((status, i) => (
                <div 
                  key={i} 
                  title={status === 0 ? "No Trades" : status === 1 ? "Loss" : status === 2 ? "Small Win" : "Big Win"}
                  className={cn(
                    "aspect-square rounded-[3px] transition-all cursor-pointer hover:ring-2 hover:ring-white/40 hover:scale-110 relative z-0 hover:z-10",
                    status === 0 ? "bg-white/[0.03]" :
                    status === 1 ? "bg-red-500/80" :
                    status === 2 ? "bg-emerald-500/40" :
                    "bg-emerald-500"
                  )}
                />
              ))}
            </div>
          </div>
          <div className="w-[80px] flex flex-col justify-center gap-3">
            <div>
              <p className="text-[10px] text-slate-500 font-medium">Best Day</p>
              <p className="text-emerald-400 text-[13px] font-bold">+$1,250.00</p>
              <p className="text-[9px] text-slate-600">Jun 24, 2025</p>
            </div>
            <div>
              <p className="text-[10px] text-slate-500 font-medium">Worst Day</p>
              <p className="text-red-400 text-[13px] font-bold">-$850.00</p>
              <p className="text-[9px] text-slate-600">Jun 18, 2025</p>
            </div>
          </div>
        </div>
      </div>

      {/* Win Rate Over Time */}
      <div className="bg-[#0C1118] border border-white/[0.04] rounded-[18px] p-5 h-[220px] flex flex-col hover:-translate-y-1 transition-transform duration-300"
        style={{ boxShadow: '0 4px 20px -10px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.02)' }}
      >
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-[13px] font-semibold text-slate-300">Win Rate Over Time</h3>
          <span className="text-[11px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">72.7%</span>
        </div>
        <div className="flex-1 -ml-4 -mr-2 mt-2">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={winRateData}>
              <defs>
                <linearGradient id="colorWinRate" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="date" hide />
              <YAxis domain={['auto', 'auto']} hide />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0C1118', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }}
                itemStyle={{ color: '#10B981', fontWeight: 'bold' }}
                labelStyle={{ color: '#64748B', fontSize: '11px', marginBottom: '4px' }}
              />
              <Area type="monotone" dataKey="rate" stroke="#10B981" strokeWidth={2} fillOpacity={1} fill="url(#colorWinRate)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Risk/Reward Distribution */}
      <div className="bg-[#0C1118] border border-white/[0.04] rounded-[18px] p-5 h-[220px] flex flex-col hover:-translate-y-1 transition-transform duration-300"
        style={{ boxShadow: '0 4px 20px -10px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.02)' }}
      >
        <h3 className="text-[13px] font-semibold text-slate-300 mb-4">Risk/Reward Distribution</h3>
        <div className="flex-1 -ml-4 -mr-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={rrDistributionData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 9 }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 9 }} />
              <Tooltip cursor={{ fill: 'rgba(255,255,255,0.04)' }} contentStyle={{ backgroundColor: '#0C1118', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }} />
              <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                {rrDistributionData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={index > 1 ? '#3B82F6' : '#64748B'} opacity={index === 2 ? 1 : 0.6} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Trading Sessions */}
      <div className="bg-[#0C1118] border border-white/[0.04] rounded-[18px] p-5 h-[220px] flex flex-col hover:-translate-y-1 transition-transform duration-300"
        style={{ boxShadow: '0 4px 20px -10px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.02)' }}
      >
        <h3 className="text-[13px] font-semibold text-slate-300 mb-4">Trading Sessions (PnL)</h3>
        <div className="flex-1 flex flex-col justify-center gap-3">
          {sessionData.map((session) => {
            const isPositive = session.pnl > 0;
            const percentage = Math.abs(session.pnl / session.max) * 100;
            
            return (
              <div key={session.name} className="flex items-center gap-3 group">
                <div className="w-[60px] text-[11px] font-medium text-slate-400 group-hover:text-white transition-colors">
                  {session.name}
                </div>
                <div className="flex-1 h-1.5 bg-white/[0.04] rounded-full overflow-hidden relative">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage / 2}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className={cn("absolute top-0 bottom-0 rounded-full", isPositive ? "bg-emerald-500 left-1/2" : "bg-red-500 right-1/2")}
                  />
                  {/* Center line */}
                  <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-white/20" />
                </div>
                <div className={cn("w-[65px] text-right text-[11px] font-mono font-medium", isPositive ? "text-emerald-400" : "text-red-400")}>
                  {isPositive ? '+' : ''}${Math.abs(session.pnl).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
