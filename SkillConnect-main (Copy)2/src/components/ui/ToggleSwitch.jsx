const ToggleSwitch = ({ id, enabled, checked, onChange, disabled = false }) => {
  const isEnabled = enabled !== undefined ? enabled : checked;
  
  return (
    <button
      type="button"
      role="switch"
      aria-checked={isEnabled}
      aria-labelledby={id}
      disabled={disabled}
      onClick={() => onChange(!isEnabled)}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-brand-blue focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
        isEnabled ? 'bg-brand-blue' : 'bg-gray-300'
      }`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-lg transition-transform ${
          isEnabled ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </button>
  );
};

export default ToggleSwitch;
