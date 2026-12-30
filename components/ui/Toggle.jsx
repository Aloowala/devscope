// One switch between views. The black part slides to the chosen side. `options` holds [key, name, count].
export default function Toggle({ label, options, value, onChange, className = "" }) {
  const at = options.findIndex(([key]) => key === value);
  return (
    <div role="group" aria-label={label} className={`relative grid auto-cols-fr grid-flow-col border-2 border-ink bg-white p-1 ${className}`}>
      <span
        aria-hidden="true"
        className="absolute inset-y-1 left-1 bg-ink transition-transform duration-300 ease-out-strong"
        style={{ width: `calc((100% - 0.5rem) / ${options.length})`, transform: `translateX(${at * 100}%)` }}
      />
      {options.map(([key, name, count]) => (
        <button
          key={key}
          type="button"
          aria-pressed={key === value}
          onClick={() => onChange(key)}
          className="t-label relative min-h-11 px-2 transition-colors duration-300 aria-pressed:text-white"
        >
          {name}
          {count !== undefined && <span className="ml-2 font-medium opacity-70">{count}</span>}
        </button>
      ))}
    </div>
  );
}
