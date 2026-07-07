import React, { useState } from 'react';
import {
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
} from '@tanstack/react-table';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpDown, ChevronDown, ChevronRight, Search, Filter, PlayCircle, Cpu } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// Dummy data
const data = [
  { id: '1', date: 'Jun 30, 2025', time: '10:24 AM', pair: 'BTCUSDT', type: 'Crypto', direction: 'BUY', entry: '67,245.30', exit: '68,745.30', rr: '+2.00R', pnl: '+$500.00', status: 'Win', session: 'NY' },
  { id: '2', date: 'Jun 30, 2025', time: '09:15 AM', pair: 'XAUUSD', type: 'Commodity', direction: 'SELL', entry: '2,332.10', exit: '2,307.10', rr: '+1.67R', pnl: '+$417.50', status: 'Win', session: 'London' },
  { id: '3', date: 'Jun 29, 2025', time: '03:40 PM', pair: 'EURUSD', type: 'Forex', direction: 'BUY', entry: '1.08540', exit: '1.08040', rr: '-1.00R', pnl: '-$250.00', status: 'Loss', session: 'NY' },
  { id: '4', date: 'Jun 29, 2025', time: '11:05 AM', pair: 'BTCUSDT', type: 'Crypto', direction: 'BUY', entry: '66,120.50', exit: '67,620.50', rr: '+2.00R', pnl: '+$500.00', status: 'Win', session: 'London' },
  { id: '5', date: 'Jun 28, 2025', time: '02:30 PM', pair: 'ETHUSDT', type: 'Crypto', direction: 'SELL', entry: '3,512.20', exit: '3,337.20', rr: '+1.50R', pnl: '+$375.00', status: 'Win', session: 'NY' },
  { id: '6', date: 'Jun 28, 2025', time: '10:10 AM', pair: 'GBPUSD', type: 'Forex', direction: 'BUY', entry: '1.27230', exit: '1.26830', rr: '-0.80R', pnl: '-$200.00', status: 'Loss', session: 'London' },
];

const columns = [
  {
    accessorKey: 'date',
    header: ({ column }) => (
      <button onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')} className="flex items-center gap-1 hover:text-white transition-colors">
        Date / Time <ArrowUpDown className="w-3 h-3" />
      </button>
    ),
    cell: ({ row }) => (
      <div>
        <div className="text-slate-300 font-medium">{row.original.date}</div>
        <div className="text-slate-500 text-[11px]">{row.original.time}</div>
      </div>
    ),
  },
  {
    accessorKey: 'pair',
    header: 'Pair',
    cell: ({ row }) => {
      const typeColors = {
        Crypto: 'bg-amber-500/20 text-amber-500',
        Commodity: 'bg-yellow-500/20 text-yellow-500',
        Forex: 'bg-blue-500/20 text-blue-500'
      };
      
      return (
        <div className="flex items-center gap-2">
          <div className={cn("w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold", typeColors[row.original.type])}>
            {row.original.pair.charAt(0)}
          </div>
          <span className="font-semibold text-white">{row.original.pair}</span>
        </div>
      );
    }
  },
  {
    accessorKey: 'direction',
    header: 'Direction',
    cell: ({ row }) => {
      const isBuy = row.original.direction === 'BUY';
      return (
        <span className={cn(
          "px-2 py-1 rounded text-xs font-bold",
          isBuy ? "text-emerald-400 bg-emerald-500/10" : "text-red-400 bg-red-500/10"
        )}>
          {row.original.direction}
        </span>
      );
    }
  },
  {
    accessorKey: 'entry',
    header: 'Entry',
    cell: ({ row }) => <span className="font-mono text-slate-300">{row.original.entry}</span>
  },
  {
    accessorKey: 'exit',
    header: 'Exit',
    cell: ({ row }) => <span className="font-mono text-slate-300">{row.original.exit}</span>
  },
  {
    accessorKey: 'rr',
    header: 'RR',
    cell: ({ row }) => {
      const isPositive = row.original.rr.startsWith('+');
      return (
        <span className={cn("font-mono font-medium", isPositive ? "text-emerald-400" : "text-red-400")}>
          {row.original.rr}
        </span>
      );
    }
  },
  {
    accessorKey: 'pnl',
    header: 'PnL',
    cell: ({ row }) => {
      const isPositive = row.original.pnl.startsWith('+');
      return (
        <span className={cn("font-mono font-medium", isPositive ? "text-emerald-400" : "text-red-400")}>
          {row.original.pnl}
        </span>
      );
    }
  },
  {
    accessorKey: 'status',
    header: 'Result',
    cell: ({ row }) => {
      const isWin = row.original.status === 'Win';
      return (
        <span className={cn("text-sm font-semibold", isWin ? "text-emerald-400" : "text-red-400")}>
          {row.original.status}
        </span>
      );
    }
  }
];

export default function TradingActivityTable({ trades = [] }) {
  const [sorting, setSorting] = useState([]);
  const [expandedRowId, setExpandedRowId] = useState(null);

  const formattedTrades = trades.length > 0 ? trades.map(t => ({
    id: t.id,
    date: new Date(t.created_at).toLocaleDateString(),
    time: new Date(t.created_at).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}),
    pair: t.symbol || 'UNKNOWN',
    type: t.asset_class || 'Crypto',
    direction: t.direction || 'BUY',
    entry: t.entry_price?.toString() || '0',
    exit: t.exit_price?.toString() || '0',
    rr: t.risk_reward ? `${t.risk_reward > 0 ? '+' : ''}${t.risk_reward}R` : '0R',
    pnl: t.profit >= 0 ? `+$${t.profit}` : `-$${Math.abs(t.profit)}`,
    status: (t.profit || 0) > 0 ? 'Win' : 'Loss',
    session: 'NY' // mock
  })) : data; // fallback to dummy data for preview if no trades

  const table = useReactTable({
    data: formattedTrades,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  const toggleRow = (id) => {
    setExpandedRowId(expandedRowId === id ? null : id);
  };

  return (
    <div className="bg-[#0C1118] border border-white/[0.04] rounded-[18px] p-6"
      style={{
        boxShadow: '0 4px 20px -10px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.02)'
      }}
    >
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
          <h2 className="text-[18px] font-bold text-white mb-1">Trades History</h2>
          <p className="text-xs text-slate-500">Your recent trading activity and AI analysis.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input 
              type="text" 
              placeholder="Search trades..." 
              className="pl-9 pr-4 py-2 bg-[#05060B] border border-white/5 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/50 w-full sm:w-64 transition-colors"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-[#05060B] border border-white/5 rounded-xl text-sm font-medium text-slate-300 hover:text-white transition-colors hover:border-white/10">
            <Filter className="w-4 h-4" />
            Filters
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="sticky top-0 z-10 bg-[#0C1118] text-[11px] uppercase tracking-wider text-slate-500 font-semibold border-b border-white/[0.04]">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                <th className="px-4 py-3 font-semibold"></th>
                {headerGroup.headers.map((header) => (
                  <th key={header.id} className="px-4 py-3 font-semibold">
                    {flexRender(header.column.columnDef.header, header.getContext())}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody className="divide-y divide-white/[0.02]">
            {table.getRowModel().rows.map((row) => {
              const isExpanded = expandedRowId === row.id;
              
              return (
                <React.Fragment key={row.id}>
                  <tr 
                    onClick={() => toggleRow(row.id)}
                    className={cn(
                      "group transition-colors cursor-pointer border-b border-white/[0.02]",
                      isExpanded ? "bg-white/[0.03]" : "hover:bg-white/[0.02]"
                    )}
                  >
                    <td className="px-4 py-4 w-10">
                      <ChevronRight className={cn(
                        "w-4 h-4 text-slate-500 transition-transform duration-200",
                        isExpanded ? "rotate-90 text-white" : "group-hover:text-white"
                      )} />
                    </td>
                    {row.getVisibleCells().map((cell) => (
                      <td key={cell.id} className="px-4 py-4">
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </td>
                    ))}
                  </tr>
                  
                  {/* Expandable Row Context Panel */}
                  <AnimatePresence>
                    {isExpanded && (
                      <tr>
                        <td colSpan={columns.length + 1} className="p-0 border-b border-white/[0.04]">
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: 'easeInOut' }}
                            className="overflow-hidden bg-[#05060B]/50"
                          >
                            <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
                              {/* Left: Chart Preview */}
                              <div className="col-span-1 rounded-xl bg-[#0C1118] border border-white/5 overflow-hidden flex flex-col relative group/chart">
                                <div className="h-40 bg-gradient-to-br from-slate-800 to-[#0C1118] relative flex items-center justify-center">
                                  {/* Dummy chart graphic */}
                                  <svg className="w-full h-full opacity-30" viewBox="0 0 200 100" preserveAspectRatio="none">
                                    <path d="M0,80 L20,60 L40,70 L60,30 L80,40 L100,10 L120,20 L140,50 L160,40 L180,80 L200,60" fill="none" stroke={row.original.status === 'Win' ? '#10B981' : '#EF4444'} strokeWidth="2" />
                                  </svg>
                                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover/chart:opacity-100 transition-opacity backdrop-blur-sm">
                                    <button className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-lg text-white font-medium hover:bg-white/20 transition-colors">
                                      <PlayCircle className="w-5 h-5" /> View Replay
                                    </button>
                                  </div>
                                </div>
                                <div className="p-3 text-xs flex justify-between text-slate-400">
                                  <span>15m Timeframe</span>
                                  <span>London Session</span>
                                </div>
                              </div>
                              
                              {/* Middle: Execution Timeline & Notes */}
                              <div className="col-span-1 flex flex-col gap-6">
                                <div>
                                  <h4 className="text-sm font-semibold text-white mb-4">Execution Timeline</h4>
                                  <div className="relative border-l border-white/10 ml-2 pl-4 pb-4 space-y-4">
                                    <div className="relative">
                                      <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-blue-500 border-2 border-[#05060B]" />
                                      <p className="text-xs font-medium text-white">Alert Triggered</p>
                                      <p className="text-[11px] text-slate-500">Liquidity sweep on 15m structural low</p>
                                    </div>
                                    <div className="relative">
                                      <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-[#05060B]" />
                                      <p className="text-xs font-medium text-white">Entered Position</p>
                                      <p className="text-[11px] text-slate-500">Perfect entry within 2 pips of POI</p>
                                    </div>
                                    <div className="relative">
                                      <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-amber-500 border-2 border-[#05060B]" />
                                      <p className="text-xs font-medium text-white">Moved Stop to BE</p>
                                      <p className="text-[11px] text-slate-500">Price hit +1R target</p>
                                    </div>
                                  </div>
                                </div>
                                <div className="p-3 bg-white/[0.02] rounded-lg border border-white/[0.04]">
                                  <p className="text-[10px] uppercase font-semibold text-slate-500 mb-1">Journal Notes</p>
                                  <p className="text-xs text-slate-300">"Felt confident taking this setup. Waited for the 15m candle to close before executing."</p>
                                </div>
                              </div>

                              {/* Right: AI Breakdown & Tags */}
                              <div className="col-span-1 flex flex-col gap-4">
                                <div className="bg-emerald-500/5 rounded-xl border border-emerald-500/10 p-4">
                                  <div className="flex items-center gap-2 mb-3">
                                    <Cpu className="w-4 h-4 text-emerald-500" />
                                    <h4 className="text-sm font-semibold text-emerald-400">AI Breakdown</h4>
                                  </div>
                                  <div className="space-y-3">
                                    <div>
                                      <p className="text-xs font-medium text-emerald-500 mb-1">What went right</p>
                                      <p className="text-xs text-slate-300 leading-relaxed">Perfectly followed the plan. Waited for the close above the EMA before entering.</p>
                                    </div>
                                    <div>
                                      <p className="text-xs font-medium text-amber-500 mb-1">Mistakes / To improve</p>
                                      <p className="text-xs text-slate-300 leading-relaxed">Consider taking partials at the prior swing high instead of full volume.</p>
                                    </div>
                                  </div>
                                </div>
                                
                                <div className="flex flex-wrap gap-2">
                                  <span className="px-2 py-1 bg-white/5 border border-white/10 rounded-md text-[10px] font-medium text-slate-300">Emotion: Calm</span>
                                  <span className="px-2 py-1 bg-white/5 border border-white/10 rounded-md text-[10px] font-medium text-slate-300">Tag: A+ Setup</span>
                                  <span className="px-2 py-1 bg-white/5 border border-white/10 rounded-md text-[10px] font-medium text-slate-300">Risk: 1%</span>
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        </td>
                      </tr>
                    )}
                  </AnimatePresence>
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
      
      <div className="mt-4 pt-4 border-t border-white/[0.04] flex items-center justify-between text-xs text-slate-500">
        <span>Showing 1 to 6 of 128 trades</span>
        <div className="flex items-center gap-1">
          <button className="w-7 h-7 rounded flex items-center justify-center hover:bg-white/5 transition-colors">&lt;</button>
          <button className="w-7 h-7 rounded flex items-center justify-center bg-emerald-500/20 text-emerald-400 font-bold border border-emerald-500/30">1</button>
          <button className="w-7 h-7 rounded flex items-center justify-center hover:bg-white/5 transition-colors hover:text-white">2</button>
          <button className="w-7 h-7 rounded flex items-center justify-center hover:bg-white/5 transition-colors hover:text-white">3</button>
          <span className="px-1">...</span>
          <button className="w-7 h-7 rounded flex items-center justify-center hover:bg-white/5 transition-colors">&gt;</button>
        </div>
      </div>
    </div>
  );
}
