const variants = {
  primary:
    'bg-gradient-to-r from-accent-sky to-accent text-navy-bg font-semibold hover:shadow-lg hover:shadow-accent/20',
  secondary:
    'bg-transparent border border-white/15 text-white hover:bg-white/5 hover:border-white/25',
  danger: 'bg-red-500/90 text-white hover:bg-red-500',
  success: 'bg-emerald-500/90 text-white hover:bg-emerald-500',
  warning: 'bg-orange-500/90 text-white hover:bg-orange-500',
  ghost: 'text-gray-400 hover:text-white hover:bg-white/5',
};

const sizes = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-4 py-2 text-sm',
  lg: 'px-5 py-2.5 text-sm',
  icon: 'p-2',
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-lg transition-all duration-200 active:scale-[0.97] disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
