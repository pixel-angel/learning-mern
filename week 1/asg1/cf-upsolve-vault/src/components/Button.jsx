export default function Button({
  children,
  onClick,
  type = "button",
  variant = "primary",
  size = "md",
  disabled = false,
  ...rest
}) {
  const variants = {
    primary: "bg-orange-600 text-white hover:bg-orange-700",
    success: "bg-emerald-700 text-white hover:bg-emerald-800",
    secondary: "bg-stone-200 text-stone-800 hover:bg-stone-300",
    danger: "bg-red-600 text-white hover:bg-red-700",
    ghost: "bg-transparent text-stone-600 hover:bg-stone-100",
  };

  const sizes = {
    sm: "px-2.5 py-1 text-xs",
    md: "px-4 py-2 text-sm",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`rounded-lg font-medium transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
        variants[variant] || variants.primary
      } ${sizes[size] || sizes.md}`}
      {...rest}
    >
      {children}
    </button>
  );
}
