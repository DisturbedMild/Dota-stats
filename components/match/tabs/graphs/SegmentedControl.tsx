interface SegmentedControlProps<T extends string> {
  label: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}

const SegmentedControl = <T extends string>({ label, options, value, onChange }: SegmentedControlProps<T>) => (
  <div role="radiogroup" aria-label={label} className="inline-flex rounded border border-white/20 overflow-hidden text-xs">
    {options.map((option) => (
      <button
        key={option.value}
        type="button"
        role="radio"
        aria-checked={value === option.value}
        onClick={() => onChange(option.value)}
        className={`px-3 py-1.5 uppercase transition-colors ${
          value === option.value ? "bg-secondary text-white" : "text-neutral-300 hover:bg-white/10"
        }`}
      >
        {option.label}
      </button>
    ))}
  </div>
);

export default SegmentedControl;
