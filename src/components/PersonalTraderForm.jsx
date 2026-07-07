import React from 'react';
import { FormField, Dropdown, Slider, RadioButtons, Checkbox, TextInput } from './FormFields';
import TradingCapitalDropdown from './TradingCapitalDropdown';

export default function PersonalTraderForm({ profile, onChange }) {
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

      {/* Risk Per Trade */}
      <FormField label="Risk Per Trade" hint="Percentage of account risked per trade" required>
        <div className="space-y-3">
          <Slider
            value={profile.riskPerTrade || 0.5}
            onChange={(val) => onChange({ riskPerTrade: val })}
            min={0.25}
            max={2}
            step={0.25}
            label="Risk %"
            marks={['0.25%', '0.5%', '1%', '1.5%', '2%']}
          />
          <div className="text-xs text-gray-400 pt-1">Or enter custom value:</div>
          <TextInput
            type="number"
            placeholder="0.5"
            step="0.01"
            value={profile.riskPerTrade || ''}
            onChange={(val) => onChange({ riskPerTrade: val ? parseFloat(val) : 0.5 })}
            suffix="%"
          />
        </div>
      </FormField>

      {/* Preferred Risk Reward */}
      <FormField label="Preferred Risk Reward" required>
        <div className="space-y-3">
          <RadioButtons
            value={profile.preferredRR || '1:2'}
            onChange={(val) => onChange({ preferredRR: val })}
            options={[
              { label: '1:2', value: '1:2' },
              { label: '1:3', value: '1:3' },
              { label: '1:4', value: '1:4' },
              { label: 'Custom', value: 'custom-rr' },
            ]}
          />
          {profile.preferredRR === 'custom-rr' && (
            <TextInput
              type="text"
              placeholder="e.g. 1:2.5"
              value={profile.customRR || ''}
              onChange={(val) => onChange({ customRR: val })}
            />
          )}
        </div>
      </FormField>

      {/* Trading Style */}
      <FormField label="Trading Style" required>
        <Dropdown
          value={profile.tradingStyle || ''}
          onChange={(val) => onChange({ tradingStyle: val })}
          options={[
            { label: 'Scalping', value: 'scalping' },
            { label: 'Intraday', value: 'intraday' },
            { label: 'Swing', value: 'swing' },
            { label: 'Position', value: 'position' },
          ]}
          placeholder="Select trading style"
        />
      </FormField>

      {/* Markets */}
      <FormField label="Markets" required>
        <Checkbox
          value={profile.markets || []}
          onChange={(val) => onChange({ markets: val })}
          options={[
            { label: 'Forex', value: 'forex' },
            { label: 'Gold', value: 'gold' },
            { label: 'Crypto', value: 'crypto' },
            { label: 'Indices', value: 'indices' },
            { label: 'Stocks', value: 'stocks' },
          ]}
        />
      </FormField>

      {/* Experience */}
      <FormField label="Experience Level" required>
        <RadioButtons
          value={profile.experience || 'intermediate'}
          onChange={(val) => onChange({ experience: val })}
          options={[
            { label: 'Beginner', value: 'beginner' },
            { label: 'Intermediate', value: 'intermediate' },
            { label: 'Advanced', value: 'advanced' },
          ]}
        />
      </FormField>

      {/* Goal */}
      <FormField label="Trading Goal" required>
        <RadioButtons
          value={profile.goal || 'steady-growth'}
          onChange={(val) => onChange({ goal: val })}
          options={[
            { label: 'Protect Capital', value: 'protect-capital' },
            { label: 'Steady Growth', value: 'steady-growth' },
            { label: 'Aggressive Growth', value: 'aggressive-growth' },
          ]}
        />
      </FormField>
    </div>
  );
}

