export default function Button({
  children,
  onClick,
  type = "button",
  variant = "primary",
  size = "md",
  disabled = false,
  className = "",
  ...rest
}) {
  const variants = {
    primary:
      "bg-[var(--form-submit)] text-[var(--footer-text)] hover:bg-[var(--button-hover)]",
    success:
      "bg-[var(--solved-button)] text-[var(--footer-text)] hover:bg-[#4E6555]",
    secondary:
      "bg-[var(--form-bg)] text-[var(--primary-text)] border border-[var(--border)] hover:bg-[var(--highlights)]/45",
    danger:
      "bg-transparent text-[var(--delete-button)] border border-[var(--delete-button)]/35 hover:bg-[var(--delete-button)] hover:text-[var(--footer-text)] hover:border-[var(--delete-button)]",
    ghost:
      "bg-transparent text-[var(--primary-text)] hover:bg-[var(--form-bg)]",
    "ghost-inverse":
      "bg-[var(--footer-text)]/15 text-[var(--footer-text)] border border-[var(--footer-text)]/30 hover:bg-[var(--footer-text)] hover:text-[var(--footer-bg)]",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-xs rounded-lg",
    md: "px-4 py-2 text-sm rounded-lg",
    lg: "px-4 py-2.5 text-sm rounded-lg",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        inline-flex items-center justify-center gap-1.5
        font-medium cursor-pointer transition-colors duration-150
        focus-visible:outline-none focus-visible:ring-2
        focus-visible:ring-[var(--primary-text)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]
        disabled:pointer-events-none disabled:opacity-50
        ${variants[variant] || variants.primary}
        ${sizes[size] || sizes.md}
        ${className}
      `}
      {...rest}
    >
      {children}
    </button>
  );
}
