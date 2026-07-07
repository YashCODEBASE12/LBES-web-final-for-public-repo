import React from 'react';

export default function ProfileSummaryPanel({ profile, traderType }) {
  const traderTypeNames = {
    'personal': 'Personal Trader',
    'funded': 'Funded Trader',
    'founder': 'Founder',
    'student': 'Student',
  };

  const getDisplayValue = (key, value) => {
    if (Array.isArray(value)) {
      return value.map(v => v.charAt(0).toUpperCase() + v.slice(1)).join(', ');
    }
    if (typeof value === 'string') {
      return value.charAt(0).toUpperCase() + value.slice(1).replace(/-/g, ' ');
    }
    return value;
  };

  const renderSummaryItems = () => {
    const items = [];

    // Trader Type
    if (traderType) {
      items.push({
        label: 'Trader',
        value: traderTypeNames[traderType] || traderType,
      });
    }

    // Common fields across all trader types
    if (profile.accountSize || profile.tradingCapital) {
      items.push({
        label: 'Capital',
        value: `$${profile.customAccountSize || profile.customTradingCapital || profile.accountSize || profile.tradingCapital}`,
      });
    }

    if (profile.riskPerTrade || profile.maxRiskPerTrade || profile.riskPercentage) {
      const risk = profile.riskPerTrade || profile.maxRiskPerTrade || profile.riskPercentage;
      items.push({
        label: 'Risk',
        value: `${risk}%`,
      });
    }

    if (profile.preferredRR || profile.rrRatio) {
      items.push({
        label: 'RR',
        value: profile.preferredRR || profile.rrRatio,
      });
    }

    if (profile.tradingStyle) {
      items.push({
        label: 'Style',
        value: getDisplayValue('tradingStyle', profile.tradingStyle),
      });
    }

    if (profile.markets && profile.markets.length > 0) {
      items.push({
        label: 'Markets',
        value: getDisplayValue('markets', profile.markets),
      });
    }

    // Funded Trader specific
    if (profile.dailyLossLimit) {
      items.push({
        label: 'Daily Loss',
        value: `${profile.dailyLossLimit}%`,
      });
    }

    if (profile.maxDrawdown) {
      items.push({
        label: 'Max Drawdown',
        value: `${profile.maxDrawdown}%`,
      });
    }

    // Founder specific
    if (profile.monthlyIncomeTarget) {
      items.push({
        label: 'Income Target',
        value: `$${profile.customIncomeTarget || profile.monthlyIncomeTarget}`,
      });
    }

    if (profile.weeklyTradingDays) {
      items.push({
        label: 'Trading Days',
        value: `${profile.weeklyTradingDays}/week`,
      });
    }

    // Student specific
    if (profile.learningGoal) {
      items.push({
        label: 'Goal',
        value: getDisplayValue('learningGoal', profile.learningGoal),
      });
    }

    if (profile.dailyPractice) {
      items.push({
        label: 'Practice',
        value: `${profile.dailyPractice} min/day`,
      });
    }

    return items;
  };

  const items = renderSummaryItems();

  return (
    <div className="hidden lg:flex lg:w-80 flex-col gap-4">
      {/* Header */}
      <div className="px-6 pt-8">
        <h3 className="text-lg font-bold text-white tracking-wide">Profile Summary</h3>
        <p className="text-xs text-gray-400 mt-1">Updates in real-time</p>
      </div>

      {/* Summary Items */}
      <div className="flex-1 overflow-y-auto px-6 space-y-4">
        {items.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-3">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-gray-500">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm0-13c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5z" fill="currentColor"/>
              </svg>
            </div>
            <p className="text-sm text-gray-400">Fill out your profile to see it here</p>
          </div>
        ) : (
          items.map((item, idx) => (
            <div key={idx} className="p-4 rounded-lg bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-200">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">{item.label}</p>
              <p className="text-base font-bold text-white mt-1.5 line-clamp-2">{item.value}</p>
            </div>
          ))
        )}
      </div>

      {/* Footer Info */}
      <div className="px-6 pb-8">
        <div className="p-4 rounded-lg bg-gradient-to-br from-purple-500/10 to-cyan-500/10 border border-white/5">
          <div className="flex items-start gap-2">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-cyan-400 mt-0.5 flex-shrink-0">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z" fill="currentColor"/>
            </svg>
            <p className="text-xs text-gray-300 leading-relaxed">
              Your settings will be saved and used to personalize LBES analysis.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
