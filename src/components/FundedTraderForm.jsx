import React from 'react';
import { FormField, Dropdown, RadioButtons, Checkbox, TextInput } from './FormFields';
import TradingCapitalDropdown from './TradingCapitalDropdown';

export default function FundedTraderForm({ profile, onChange }) {
  return (
    <div className="space-y-6">
      {/* Funding Company */}
      <FormField label="Funding Company" required>
        <Dropdown
          value={profile.fundingCompany || ''}
          onChange={(val) => onChange({ fundingCompany: val })}
          options={[
            { label: 'SMB', value: 'smb' },
            { label: 'The Prop Trader', value: 'prop-trader' },
            { label: 'Topstep', value: 'topstep' },
            { label: 'Ftmo', value: 'ftmo' },
            { label: 'Other', value: 'other' },
            { label: '✏ Custom...', value: 'manual' },
          ]}
          placeholder="Select funding company"
        />
        {profile.fundingCompany === 'manual' && (
          <TextInput
            type="text"
            placeholder="Enter funding company name"
            value={profile.customFundingCompany || ''}
            onChange={(val) => onChange({ customFundingCompany: val })}
          />
        )}
      </FormField>

      {/* Account Size */}
      <FormField label="Account Size" required>
        <TradingCapitalDropdown
          value={profile.accountSize || ''}
          onChange={(val) => onChange({ accountSize: val })}
          customAmount={profile.customAccountSize || ''}
          onCustomAmountChange={(val) => onChange({ customAccountSize: val })}
        />
      </FormField>

      {/* Daily Loss Limit */}
      <FormField label="Daily Loss Limit" hint="% of account" required>
        <TextInput
          type="number"
          placeholder="5"
          value={profile.dailyLossLimit || ''}
          onChange={(val) => onChange({ dailyLossLimit: val })}
          suffix="%"
        />
      </FormField>

      {/* Maximum Drawdown */}
      <FormField label="Maximum Drawdown" hint="% of account" required>
        <TextInput
          type="number"
          placeholder="10"
          value={profile.maxDrawdown || ''}
          onChange={(val) => onChange({ maxDrawdown: val })}
          suffix="%"
        />
      </FormField>

      {/* Maximum Risk Per Trade */}
      <FormField label="Maximum Risk Per Trade" hint="% of account" required>
        <TextInput
          type="number"
          placeholder="1"
          value={profile.maxRiskPerTrade || ''}
          onChange={(val) => onChange({ maxRiskPerTrade: val })}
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

      {/* Challenge Phase */}
      <FormField label="Challenge Phase" required>
        <RadioButtons
          value={profile.challengePhase || 'evaluation'}
          onChange={(val) => onChange({ challengePhase: val })}
          options={[
            { label: 'Evaluation', value: 'evaluation' },
            { label: 'Verification', value: 'verification' },
            { label: 'Funded', value: 'funded' },
          ]}
        />
      </FormField>

      {/* Rules Reminder */}
      <div className="p-4 rounded-xl bg-white/5 border border-white/10">
        <h4 className="text-sm font-bold text-white mb-3">Your Account Rules</h4>
        <div className="space-y-2 text-xs text-gray-300">
          <p className="flex items-start gap-2">
            <span className="text-cyan-400 font-bold mt-1">•</span>
            <span>Maximum Daily Loss: {profile.dailyLossLimit || '5'}%</span>
          </p>
          <p className="flex items-start gap-2">
            <span className="text-cyan-400 font-bold mt-1">•</span>
            <span>Maximum Drawdown: {profile.maxDrawdown || '10'}%</span>
          </p>
          <p className="flex items-start gap-2">
            <span className="text-cyan-400 font-bold mt-1">•</span>
            <span>Maximum Risk Per Trade: {profile.maxRiskPerTrade || '1'}%</span>
          </p>
          <p className="flex items-start gap-2">
            <span className="text-cyan-400 font-bold mt-1">•</span>
            <span>No weekend holding (standard)</span>
          </p>
        </div>
      </div>
    </div>
  );
}
