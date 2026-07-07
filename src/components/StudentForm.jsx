import React from 'react';
import { FormField, RadioButtons, Checkbox, TextInput } from './FormFields';
import TradingCapitalDropdown from './TradingCapitalDropdown';

export default function StudentForm({ profile, onChange }) {
  return (
    <div className="space-y-6">
      {/* Account Size */}
      <FormField label="Account Size" required>
        <TradingCapitalDropdown
          value={profile.accountSize || ''}
          onChange={(val) => onChange({ accountSize: val })}
          customAmount={profile.customAccountSize || ''}
          onCustomAmountChange={(val) => onChange({ customAccountSize: val })}
        />
      </FormField>


      {/* Risk */}
      <FormField label="Risk Per Trade" required>
        <RadioButtons
          value={profile.riskPerTrade || '0.5'}
          onChange={(val) => onChange({ riskPerTrade: val })}
          options={[
            { label: '0.25%', value: '0.25' },
            { label: '0.5%', value: '0.5' },
            { label: '1%', value: '1' },
          ]}
        />
      </FormField>

      {/* Risk Reward Ratio */}
      <FormField label="Risk Reward Ratio" required>
        <RadioButtons
          value={profile.rrRatio || '1:2'}
          onChange={(val) => onChange({ rrRatio: val })}
          options={[
            { label: '1:2', value: '1:2' },
            { label: '1:3', value: '1:3' },
          ]}
        />
      </FormField>

      {/* Trading Style */}
      <FormField label="Trading Style" required>
        <RadioButtons
          value={profile.tradingStyle || 'intraday'}
          onChange={(val) => onChange({ tradingStyle: val })}
          options={[
            { label: 'Intraday', value: 'intraday' },
            { label: 'Swing', value: 'swing' },
          ]}
        />
      </FormField>

      {/* Markets */}
      <FormField label="Markets" required>
        <Checkbox
          value={profile.markets || []}
          onChange={(val) => onChange({ markets: val })}
          options={[
            { label: 'Gold', value: 'gold' },
            { label: 'Forex', value: 'forex' },
            { label: 'Crypto', value: 'crypto' },
          ]}
        />
      </FormField>

      {/* Learning Goal */}
      <FormField label="Learning Goal" required>
        <RadioButtons
          value={profile.learningGoal || 'consistency'}
          onChange={(val) => onChange({ learningGoal: val })}
          options={[
            { label: 'Consistency', value: 'consistency' },
            { label: 'Risk Management', value: 'risk-management' },
            { label: 'Execution', value: 'execution' },
            { label: 'Discipline', value: 'discipline' },
          ]}
        />
      </FormField>

      {/* Daily Practice */}
      <FormField label="Daily Practice Duration" required>
        <RadioButtons
          value={profile.dailyPractice || '30'}
          onChange={(val) => onChange({ dailyPractice: val })}
          options={[
            { label: '30 min', value: '30' },
            { label: '60 min', value: '60' },
            { label: '90 min', value: '90' },
          ]}
        />
      </FormField>

      {/* Info Card */}
      <div className="p-4 rounded-xl bg-white/5 border border-white/10">
        <p className="text-xs text-gray-300 leading-relaxed">
          <span className="text-cyan-400 font-bold">Quick Start:</span> You'll be done in under 1 minute. Focus on the fundamentals and build consistency first.
        </p>
      </div>
    </div>
  );
}
