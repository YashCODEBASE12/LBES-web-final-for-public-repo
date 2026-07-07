import React, { useEffect, useMemo, useState } from 'react';
import { Dropdown } from './FormFields';

const PRESET_VALUES = [
  { label: '$10', value: '10' },
  { label: '$25', value: '25' },
  { label: '$50', value: '50' },
  { label: '$100', value: '100' },
  { label: '$250', value: '250' },
  { label: '$500', value: '500' },
  { label: '$1,000', value: '1000' },
  { label: '$2,500', value: '2500' },
  { label: '$5,000', value: '5000' },
  { label: '$10,000', value: '10000' },
  { label: '$25,000', value: '25000' },
  { label: '$50,000', value: '50000' },
  { label: '$100,000', value: '100000' },
  { label: '✏ Custom...', value: 'custom' },
];

const CUSTOM_SENTINEL = 'custom';

export default function TradingCapitalDropdown({
  value,
  onChange,
  disabled = false,
  // Optional hooks so forms can keep their field naming.
  // Expected values:
  // - preset: numeric string
  // - custom: 'custom' sentinel
  // - custom amount stored separately (forms: customTradingCapital/customAccountSize)
  customAmount,
  onCustomAmountChange,
}) {
  const [draftCustom, setDraftCustom] = useState(customAmount ?? '');

  useEffect(() => {
    setDraftCustom(customAmount ?? '');
  }, [customAmount]);

  const selectedLabel = useMemo(() => {
    if (!value) return 'Select Trading Capital';
    if (value === CUSTOM_SENTINEL) return 'Custom Amount';
    const preset = PRESET_VALUES.find((p) => p.value === value);
    return preset?.label ?? 'Custom Amount';
  }, [value]);

  const handleSelect = (nextValue) => {
    if (disabled) return;
    onChange(nextValue);
  };

  const handleCustomInputChange = (next) => {
    // Allow realistic values: no limits; keep as string.
    setDraftCustom(next);
    onCustomAmountChange(next);
  };

  const showCustomInput = value === CUSTOM_SENTINEL;

  return (
    <div className="w-full">
      <Dropdown
        value={value}
        onChange={handleSelect}
        options={PRESET_VALUES}
        placeholder="Select Trading Capital"
        disabled={disabled}
        selectedLabel={selectedLabel}
      />

      {/* Custom input */}
      {showCustomInput && (
        <div className="mt-3">
          <div className="flex items-center gap-2">
            <span className="text-white font-medium text-sm whitespace-nowrap">$</span>
            <input
              type="text"
              inputMode="numeric"
              placeholder="Enter Trading Capital"
              value={draftCustom}
              onChange={(e) => handleCustomInputChange(e.target.value)}
              className="flex-1 px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-500 transition-all duration-200
                hover:border-white/20 focus:border-cyan-400/50 focus:bg-white/10 focus:outline-none focus:ring-1 focus:ring-cyan-400/50"
            />
          </div>
        </div>
      )}
    </div>
  );
}
