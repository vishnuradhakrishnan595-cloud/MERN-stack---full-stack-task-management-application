function Input({ label, error, textarea = false, className = "", id, ...props }) {
  const inputId = id || props.name;
  const shared = `mt-2 w-full rounded-xl border bg-white px-4 py-3 text-sm text-dark outline-none transition placeholder:text-slate-400 focus:border-primary focus:ring-4 focus:ring-primary/10 ${error ? "border-rose-400" : "border-slate-200"} ${className}`;

  return (
    <label htmlFor={inputId} className="block">
      {label && <span className="text-sm font-semibold text-dark">{label}</span>}
      {textarea ? (
        <textarea id={inputId} className={`${shared} min-h-28 resize-none`} {...props} />
      ) : (
        <input id={inputId} className={shared} {...props} />
      )}
      {error && <span className="mt-1.5 block text-xs font-medium text-rose-600">{error}</span>}
    </label>
  );
}

export default Input;
