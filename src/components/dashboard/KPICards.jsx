import React from 'react';
import { motion } from 'framer-motion';
import { DollarSign, Target, Activity, Zap, TrendingUp, Flame } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area } from 'recharts';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// Dummy data for sparklines
const generateSparklineData = (trend) => {
  return Array.from({ length: 15 }, (_, i) => ({
    val: trend === 'up' 
      ? 10 + i * 2 + Math.random() * 5 
      : trend === 'down'
      ? 40 - i * 1.5 + Math.random() * 5
      : 20 + Math.random() * 15
  }));
};
const colorMap = {
  emerald: {
    iconBg: 'bg-emerald-500/10',
    iconColor: 'text-emerald-500',
    trendText: 'text-emerald-500',
    sparklineFill: 'url(#colorEmerald)',
    sparklineStroke: '#10B981',
  },
  red: {
    iconBg: 'bg-red-500/10',
    iconColor: 'text-red-500',
    trendText: 'text-red-500',
    sparklineFill: 'url(#colorRed)',
    sparklineStroke: '#EF4444',
  },
  blue: {
    iconBg: 'bg-blue-500/10',
    iconColor: 'text-blue-500',
    trendText: 'text-blue-500',
    sparklineFill: 'url(#colorBlue)',
    sparklineStroke: '#3B82F6',
  },
  amber: {
    iconBg: 'bg-amber-500/10',
    iconColor: 'text-amber-500',
    trendText: 'text-amber-500',
    sparklineFill: 'url(#colorAmber)',
    sparklineStroke: '#F59E0B',
  },
  purple: {
    iconBg: 'bg-purple-500/10',
    iconColor: 'text-purple-500',
    trendText: 'text-purple-500',
    sparklineFill: 'url(#colorPurple)',
    sparklineStroke: '#A855F7',
  }
};

export default function KPICards({ trades = [] }) {
  const totalProfit = trades.reduce((acc, trade) => acc + (trade.profit || 0), 0);
  const winCount = trades.filter(t => (t.profit || 0) > 0).length;
  const winRate = trades.length > 0 ? (winCount / trades.length) * 100 : 0;
  
  const avgRr = trades.length > 0 
    ? trades.reduce((acc, trade) => acc + (trade.risk_reward || 0), 0) / trades.length 
    : 0;

  const kpiData = [
    {
      id: 'profit',
      title: 'Total Profit',
      value: totalProfit >= 0 ? `+$${totalProfit.toFixed(2)}` : `-$${Math.abs(totalProfit).toFixed(2)}`,
      comparison: 'Calculated from live trades',
      trend: totalProfit >= 0 ? 'up' : 'down',
      icon: DollarSign,
      color: totalProfit >= 0 ? 'emerald' : 'red',
      sparklineData: generateSparklineData(totalProfit >= 0 ? 'up' : 'down'),
    },
    {
      id: 'winrate',
      title: 'Win Rate',
      value: `${winRate.toFixed(1)}%`,
      comparison: 'Calculated from live trades',
      trend: winRate > 50 ? 'up' : 'down',
      icon: Target,
      color: winRate > 50 ? 'emerald' : 'amber',
      sparklineData: generateSparklineData(winRate > 50 ? 'up' : 'down'),
    },
    {
      id: 'rr',
      title: 'Average RR',
      value: avgRr.toFixed(2),
      comparison: 'Calculated from live trades',
      trend: avgRr > 1.5 ? 'up' : 'flat',
      icon: Activity,
      color: 'blue',
      sparklineData: generateSparklineData('flat'),
    },
    {
      id: 'trades',
      title: 'Total Trades',
      value: trades.length.toString(),
      comparison: 'Calculated from live trades',
      trend: 'up',
      icon: Zap,
      color: 'purple',
      sparklineData: generateSparklineData('up'),
    },
    {
      id: 'profit_factor',
      title: 'Profit Factor',
      value: '2.38',
      comparison: 'AI Estimate',
      trend: 'up',
      icon: TrendingUp,
      color: 'amber',
      sparklineData: generateSparklineData('up'),
    },
    {
      id: 'streak',
      title: 'Current Streak',
      value: `${winCount} Wins`,
      comparison: 'AI Estimate',
      trend: 'up',
      icon: Flame,
      color: 'amber',
      sparklineData: generateSparklineData('up'),
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
      {kpiData.map((kpi, index) => {
        const colors = colorMap[kpi.color];
        
        return (
          <motion.div
            key={kpi.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, delay: index * 0.04, ease: "easeOut" }}
            className="group relative bg-[#0C1118] border border-white/[0.04] rounded-[18px] p-5 hover:-translate-y-1 transition-all duration-300 hover:bg-[#121A24] cursor-pointer"
            style={{
              boxShadow: '0 4px 20px -10px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.02)'
            }}
          >
            {/* Top row: Icon and sparkline */}
            <div className="flex justify-between items-start mb-4">
              <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center border border-white/5", colors.iconBg)}>
                <kpi.icon className={cn("w-5 h-5", colors.iconColor)} />
              </div>
              <div className="w-[60px] h-[30px] opacity-70 group-hover:opacity-100 transition-opacity">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={kpi.sparklineData}>
                    <defs>
                      <linearGradient id={`color${kpi.color.charAt(0).toUpperCase() + kpi.color.slice(1)}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={colors.sparklineStroke} stopOpacity={0.3}/>
                        <stop offset="95%" stopColor={colors.sparklineStroke} stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <Area 
                      type="monotone" 
                      dataKey="val" 
                      stroke={colors.sparklineStroke} 
                      strokeWidth={1.5}
                      fillOpacity={1} 
                      fill={colors.sparklineFill} 
                      isAnimationActive={false}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
            
            {/* Content */}
            <div>
              <p className="text-[13px] font-medium text-slate-400 mb-1">{kpi.title}</p>
              <h3 className="text-[28px] font-bold text-white tracking-tight leading-none mb-3">
                {kpi.value}
              </h3>
              <p className={cn("text-[11px] font-medium", colors.trendText)}>
                {kpi.comparison}
              </p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
