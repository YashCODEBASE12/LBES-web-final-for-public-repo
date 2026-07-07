import React, { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { Info, Maximize2 } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// Generate realistic looking equity curve data
const generateEquityData = () => {
  let balance = 10000;
  const data = [];
  const now = new Date();
  
  for (let i = 90; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    
    // Random walk with upward drift
    const change = (Math.random() - 0.42) * 300;
    balance += change;
    
    data.push({
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      balance: balance,
      drawdown: balance < 11000 && balance > 10500 ? true : false // Just for visual example
    });
  }
  
  return data;
};

const data = generateEquityData();

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#0C1118]/90 border border-white/10 p-3 rounded-xl backdrop-blur-xl shadow-2xl">
        <p className="text-slate-400 text-xs font-medium mb-1">{label}</p>
        <p className="text-emerald-400 text-lg font-bold">
          ${payload[0].value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </p>
      </div>
    );
  }
  return null;
};

const timeframes = ['1W', '1M', '3M', '6M', '1Y', 'ALL'];

export default function EquityCurve({ trades = [] }) {
  const [activeTimeframe, setActiveTimeframe] = useState('1M');

  const chartData = trades.length > 0 
    ? trades.slice().reverse().reduce((acc, trade) => {
        const prevBalance = acc.length > 0 ? acc[acc.length - 1].balance : 10000;
        acc.push({
          date: new Date(trade.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
          balance: prevBalance + (trade.profit || 0),
          drawdown: false
        });
        return acc;
      }, [{ date: 'Start', balance: 10000 }])
    : data;

  return (
    <div className="w-full bg-[#0C1118] border border-white/[0.04] rounded-[18px] p-6 pb-8 flex flex-col"
      style={{
        boxShadow: '0 4px 20px -10px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.02)'
      }}
    >
      <div className="flex justify-between items-start mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h2 className="text-[15px] font-semibold text-slate-300">Equity Curve</h2>
            <Info className="w-3.5 h-3.5 text-slate-500 cursor-help" />
          </div>
          <div className="flex items-end gap-3">
            <div className="text-[32px] font-bold text-white leading-none tracking-tight">
              $12,845.60
            </div>
            <div className="text-emerald-500 text-sm font-medium mb-1 flex items-center gap-1">
              <span>+18.6%</span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex bg-[#05060B] border border-white/5 rounded-lg p-1">
            {timeframes.map((tf) => (
              <button
                key={tf}
                onClick={() => setActiveTimeframe(tf)}
                className={cn(
                  "px-3 py-1 text-xs font-medium rounded-md transition-all",
                  activeTimeframe === tf 
                    ? "bg-[#1A2235] text-white shadow-sm border border-white/5" 
                    : "text-slate-500 hover:text-slate-300"
                )}
              >
                {tf}
              </button>
            ))}
          </div>
          <button className="p-1.5 text-slate-500 hover:text-white transition-colors bg-[#05060B] border border-white/5 rounded-lg">
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="flex-1 w-full min-h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={chartData}
            margin={{ top: 10, right: 0, left: -20, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10B981" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
            <XAxis 
              dataKey="date" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#64748B', fontSize: 11 }}
              dy={10}
              minTickGap={30}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#64748B', fontSize: 11 }}
              tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
              domain={['dataMin - 1000', 'dataMax + 1000']}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'rgba(255,255,255,0.1)', strokeWidth: 1, strokeDasharray: '3 3' }} />
            <Area 
              type="monotone" 
              dataKey="balance" 
              stroke="#10B981" 
              strokeWidth={2}
              fillOpacity={1} 
              fill="url(#colorBalance)" 
              animationDuration={1500}
            />
            <ReferenceLine y={10000} stroke="rgba(255,255,255,0.1)" strokeDasharray="3 3" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
