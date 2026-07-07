import React from 'react';
import { FormField, Dropdown, RadioButtons, Checkbox, TextInput } from './FormFields';
import TradingCapitalDropdown from './TradingCapitalDropdown';

export default function FounderForm({ profile, onChange }) {
  return (
    <div className="space-y-6">
      {/* Trading Capital */}
      <FormField label="Trading Capital" required>
        <TradingCapitalDropdown
          value={profile.tradingCapital || ''}
          onChange={(val) => onChange({ tradingCapital: val })}
          customAmount={profile.customTradingCapital || ''}
          onCustomAmountChange={(val) => onChange({ customTradingCapital: val })}
        />
      </FormField>

      {/* Monthly Income Target */}
      <FormField label="Monthly Income Target" required>
        <Dropdown
          value={profile.monthlyIncomeTarget || ''}
          onChange={(val) => onChange({ monthlyIncomeTarget: val })}
          options={[
            { label: '$500', value: '500' },
            { label: '$1,000', value: '1000' },
            { label: '$2,500', value: '2500' },
            { label: '$5,000', value: '5000' },
            { label: '$10,000', value: '10000' },
            { label: '✏ Custom...', value: 'custom' },
          ]}
          placeholder="Select income target"
        />
        {profile.monthlyIncomeTarget === 'custom' && (
          <TextInput
            type="number"
            placeholder="Enter custom amount"
            value={profile.customIncomeTarget || ''}
            onChange={(val) => onChange({ customIncomeTarget: val })}
            suffix="$"
          />
        )}
      </FormField>


      {/* Risk Percentage */}
      <FormField label="Risk Per Trade %" hint="Percentage of account per trade" required>
        <TextInput
          type="number"
          placeholder="0.5"
          value={profile.riskPercentage || ''}
          onChange={(val) => onChange({ riskPercentage: val })}
          suffix="%"
        />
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

      {/* Business Stage */}
      <FormField label="Business Stage" required>
        <RadioButtons
          value={profile.businessStage || 'pre-revenue'}
          onChange={(val) => onChange({ businessStage: val })}
          options={[
            { label: 'Pre Revenue', value: 'pre-revenue' },
            { label: 'Revenue', value: 'revenue' },
            { label: 'Scaling', value: 'scaling' },
          ]}
        />
      </FormField>

      {/* Priority */}
      <FormField label="Priority" required>
        <RadioButtons
          value={profile.priority || 'protect-capital'}
          onChange={(val) => onChange({ priority: val })}
          options={[
            { label: 'Generate Cash Flow', value: 'cash-flow' },
            { label: 'Protect Capital', value: 'protect-capital' },
            { label: 'Compound Slowly', value: 'compound' },
          ]}
        />
      </FormField>

      {/* Weekly Trading Days */}
      <FormField label="Weekly Trading Days" required>
        <RadioButtons
          value={profile.weeklyTradingDays || '3'}
          onChange={(val) => onChange({ weeklyTradingDays: val })}
          options={[
            { label: '2 Days', value: '2' },
            { label: '3 Days', value: '3' },
            { label: '4 Days', value: '4' },
            { label: '5 Days', value: '5' },
          ]}
        />
      </FormField>
    </div>
  );
}
