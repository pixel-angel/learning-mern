export default function BackgroundShapes() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Top-right circles */}
      <svg
        className="absolute -top-32 -right-32 h-[460px] w-[460px]"
        viewBox="0 0 400 400"
        fill="none"
      >
        <circle cx="220" cy="180" r="150" fill="var(--circle-bg)" />
        <circle
          cx="145"
          cy="245"
          r="76"
          stroke="var(--circle-stroke)"
          strokeWidth="1.5"
        />
        <circle cx="255" cy="135" r="26" fill="var(--circle-bg)" />
      </svg>

      {/* Bottom-left rounded shape & circle */}
      <svg
        className="absolute -bottom-24 -left-24 h-[340px] w-[340px]"
        viewBox="0 0 340 340"
        fill="none"
      >
        <rect
          x="48"
          y="96"
          width="160"
          height="160"
          rx="32"
          transform="rotate(-12 128 176)"
          fill="var(--circle-bg)"
          stroke="var(--circle-stroke)"
          strokeWidth="1.5"
        />
        <circle cx="224" cy="132" r="28" fill="var(--circle-bg)" />
      </svg>
    </div>
  );
}
