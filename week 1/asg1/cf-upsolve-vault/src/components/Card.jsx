export default function Card({
  title,
  badge,
  tag,
  isCompleted = false,
  actions,
  children,
}) {
  return (
    <article
      className={`flex flex-col justify-between p-5 rounded-xl border transition-all ${
        isCompleted
          ? "bg-stone-100/80 border-stone-200 opacity-80"
          : "bg-white border-stone-200 shadow-xs hover:border-orange-300"
      }`}
    >
      <div>
        {/* Top Metadata Row */}
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3
            className={`text-base font-bold leading-snug ${
              isCompleted ? "line-through text-stone-500" : "text-stone-900"
            }`}
          >
            {title}
          </h3>

          {badge && (
            <span className="shrink-0 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-orange-100 text-orange-800">
              {badge}
            </span>
          )}
        </div>

        {/* Mistake / Category Tag */}
        {tag && (
          <span className="inline-block mb-3 px-2 py-0.5 rounded-md text-xs font-medium bg-stone-200/80 text-stone-700">
            #{tag}
          </span>
        )}

        {/* Flexible Body Content via children */}
        <div className="text-sm text-stone-600 leading-relaxed">{children}</div>
      </div>

      {/* Bottom Action Bar */}
      {actions && (
        <div className="flex items-center justify-end gap-2 mt-4 pt-3 border-t border-stone-100">
          {actions}
        </div>
      )}
    </article>
  );
}
