export function Logo({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Background circle with gradient */}
      <defs>
        <linearGradient id="logo-grad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="50%" stopColor="#8b5cf6" />
          <stop offset="100%" stopColor="#ec4899" />
        </linearGradient>
        <linearGradient id="inner-grad" x1="10" y1="8" x2="30" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="100%" stopColor="#e0e7ff" stopOpacity="0.9" />
        </linearGradient>
      </defs>

      {/* Outer rounded square */}
      <rect x="1" y="1" width="38" height="38" rx="10" fill="url(#logo-grad)" />

      {/* Viewfinder / content frame — represents "seeing" the best content */}
      {/* Top-left corner */}
      <path d="M11 14 L11 11 L14 11" stroke="url(#inner-grad)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      {/* Top-right corner */}
      <path d="M26 11 L29 11 L29 14" stroke="url(#inner-grad)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      {/* Bottom-left corner */}
      <path d="M11 26 L11 29 L14 29" stroke="url(#inner-grad)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      {/* Bottom-right corner */}
      <path d="M26 29 L29 29 L29 26" stroke="url(#inner-grad)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />

      {/* Sparkle / AI indicator — top right of frame */}
      <circle cx="27" cy="13" r="1.5" fill="white" opacity="0.9" />
      <circle cx="27" cy="13" r="3" fill="white" opacity="0.2" />

      {/* Checkmark — the "sorted/approved" concept */}
      <path d="M16 20 L19 23 L25 17" stroke="url(#inner-grad)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}
