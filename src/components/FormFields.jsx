import React, { useEffect, useMemo, useRef, useState } from 'react';

export const FormField = React.memo(function FormField({
  label,
  hint,
  error,
  children,
  required = false,
  layout = 'vertical',
}) {
  return (
    <div className={`${layout === 'horizontal' ? 'flex items-center gap-4' : 'flex flex-col gap-2'}`}>
      <label className="text-sm font-semibold text-white flex items-center gap-1">
        {label}
        {required && <span className="text-cyan-400">*</span>}
      </label>
      {hint && <p className="text-xs text-gray-400">{hint}</p>}
      {children}
      {error && <p className="text-xs text-red-400 mt-1">{error}</p>}
    </div>
  );
});

export const Dropdown = React.memo(function Dropdown({
  value,
  onChange,
  options,
  placeholder = 'Select option...',
  disabled = false,
  selectedLabel,
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const listboxId = useMemo(() => `lbes-dropdown-${Math.random().toString(36).slice(2)}`, []);

  const displayLabel = useMemo(() => {
    if (selectedLabel) return selectedLabel;
    if (!value) return placeholder;
    return options.find((opt) => opt.value === value)?.label ?? placeholder;
  }, [options, placeholder, selectedLabel, value]);

  useEffect(() => {
    if (!open) return undefined;

    const onDocMouseDown = (event) => {
      const root = rootRef.current;
      if (!root || root.contains(event.target)) return;
      setOpen(false);
    };

    document.addEventListener('mousedown', onDocMouseDown, { passive: true });
    return () => document.removeEventListener('mousedown', onDocMouseDown);
  }, [open]);

  const handleSelect = (nextValue) => {
    onChange(nextValue);
    setOpen(false);
  };

  const handleKeyDown = (event) => {
    if (disabled) return;

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setOpen((nextOpen) => !nextOpen);
    }

    if (event.key === 'Escape') {
      setOpen(false);
    }
  };

  return (
    <div ref={rootRef} className="relative w-full">
      <button
        type="button"
        disabled={disabled}
        onClick={() => setOpen((nextOpen) => !nextOpen)}
        onKeyDown={handleKeyDown}
        className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white transition-all duration-200
          hover:border-white/20 focus:border-cyan-400/50 focus:bg-white/10 focus:outline-none focus:ring-1 focus:ring-cyan-400/50
          disabled:opacity-50 disabled:cursor-not-allowed"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listboxId : undefined}
      >
        <span className="flex items-center justify-between gap-4">
          <span className={`block truncate text-left ${value ? 'text-white' : 'text-gray-500'}`}>
            {displayLabel}
          </span>
          <span className="flex-shrink-0 text-cyan-300/80">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </span>
      </button>

      {open && !disabled && (
        <div id={listboxId} className="lbes-dropdown-panel absolute left-0 right-0 z-50 mt-2" role="listbox">
          {options.map((opt, index) => {
            const isSelected = value === opt.value;

            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => handleSelect(opt.value)}
                className={`lbes-dropdown-option ${isSelected ? 'is-selected' : ''}`}
                style={{ animationDelay: `${index * 8}ms` }}
              >
                <span className="truncate">{opt.label}</span>
                {isSelected && (
                  <svg className="lbes-dropdown-check" width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <path d="M20 6 9 17l-5-5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
});

export const TextInput = React.memo(function TextInput({ value, onChange, placeholder = '', type = 'text', suffix = '', ...inputProps }) {
  const [localValue, setLocalValue] = useState(value || '');
  const debounceRef = useRef(null);

  useEffect(() => {
    setLocalValue(value || '');
  }, [value]);

  const handleChange = (e) => {
    const val = e.target.value;
    setLocalValue(val);
    
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }
    
    debounceRef.current = setTimeout(() => {
      onChange(val);
    }, 200);
  };

  useEffect(() => {
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, []);

  return (
    <div className="flex items-center gap-2">
      <input
        type={type}
        placeholder={placeholder}
        value={localValue}
        onChange={handleChange}
        className="flex-1 px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-500 transition-all duration-150
          hover:border-white/20 focus:border-cyan-400/50 focus:bg-white/10 focus:outline-none focus:ring-1 focus:ring-cyan-400/50"
        {...inputProps}
      />
      {suffix && <span className="text-white font-medium text-sm whitespace-nowrap">{suffix}</span>}
    </div>
  );
});

export const Slider = React.memo(function Slider({ value, onChange, min = 0, max = 100, step = 1, label, marks = [] }) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-300">{label}</span>
        <span className="text-sm font-semibold text-cyan-400">{value}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer slider
          [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 
          [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-gradient-to-b 
          [&::-webkit-slider-thumb]:from-purple-400 [&::-webkit-slider-thumb]:to-cyan-400
          [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:border border-white/10
          [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:rounded-full
          [&::-moz-range-thumb]:bg-gradient-to-b [&::-moz-range-thumb]:from-purple-400 [&::-moz-range-thumb]:to-cyan-400
          [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-thumb]:border [&::-moz-range-thumb]:border-white/10"
      />
      {marks.length > 0 && (
        <div className="flex justify-between text-xs text-gray-500">
          {marks.map((mark, idx) => (
            <span key={idx}>{mark}</span>
          ))}
        </div>
      )}
    </div>
  );
});

export const RadioButtons = React.memo(function RadioButtons({ value, onChange, options }) {
  return (
    <div className="flex flex-wrap gap-3">
      {options.map((opt) => (
        <button
          key={opt.value}
          onClick={() => onChange(opt.value)}
          className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 text-sm
            ${value === opt.value
              ? 'bg-gradient-to-r from-purple-500 to-cyan-500 text-white shadow-lg shadow-blue-500/30'
              : 'bg-white/5 border border-white/10 text-gray-300 hover:border-white/20 hover:bg-white/10'
            }
          `}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
});

export const Checkbox = React.memo(function Checkbox({ value, onChange, options }) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {options.map((opt) => (
        <label
          key={opt.value}
          className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/10 cursor-pointer hover:bg-white/10 hover:border-white/20 transition-all duration-200"
        >
          <input
            type="checkbox"
            checked={value.includes(opt.value)}
            onChange={(e) => {
              if (e.target.checked) {
                onChange([...value, opt.value]);
              } else {
                onChange(value.filter(v => v !== opt.value));
              }
            }}
            className="w-5 h-5 rounded border border-white/20 bg-white/5 cursor-pointer accent-cyan-400"
          />
          <span className="text-sm font-medium text-gray-300">{opt.label}</span>
        </label>
      ))}
    </div>
  );
});

export const Tags = React.memo(function Tags({ value, onChange, options }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => (
        <button
          key={opt.value}
          onClick={() => {
            if (value.includes(opt.value)) {
              onChange(value.filter(v => v !== opt.value));
            } else {
              onChange([...value, opt.value]);
            }
          }}
          className={`px-3 py-1 rounded-full text-sm font-medium transition-all duration-200
            ${value.includes(opt.value)
              ? 'bg-gradient-to-r from-purple-500 to-cyan-500 text-white'
              : 'bg-white/5 border border-white/10 text-gray-300 hover:border-white/20 hover:bg-white/10'
            }
          `}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
});
