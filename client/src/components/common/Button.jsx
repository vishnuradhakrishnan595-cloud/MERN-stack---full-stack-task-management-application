function Button({ children, type = "button", variant = "primary", className = "", disabled = false, onClick, icon: Icon }) {
  const variants = {
    primary: "bg-primary text-white shadow-sm shadow-primary/20 hover:bg-[#6748df]",
    secondary: "border border-slate-200 bg-white text-dark hover:bg-slate-50",
    danger: "bg-rose-50 text-rose-600 hover:bg-rose-100",
    ghost: "text-slate-600 hover:bg-slate-100",
  };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${className}`}
    >
      {Icon && <Icon size={18} />}
      {children}
    </button>
  );
}

export default Button;
