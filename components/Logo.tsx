"use client";

export function Logo({ size = 36, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Rounded square background */}
      <rect width="48" height="48" rx="14" fill="currentColor" className="text-teal" />

      {/* Stylized "E" made of 3 horizontal bars with a calendar dot accent */}
      <rect x="12" y="11" width="24" height="4.5" rx="2.25" fill="#0B1220" />
      <rect x="12" y="21.5" width="18" height="4.5" rx="2.25" fill="#0B1220" />
      <rect x="12" y="32" width="24" height="4.5" rx="2.25" fill="#0B1220" />

      {/* Accent dot — like a calendar pin / event marker */}
      <circle cx="36" cy="23.75" r="3.5" fill="#FCD34D" />
    </svg>
  );
}

export function LogoMark({ size = 28, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <rect width="48" height="48" rx="14" fill="currentColor" className="text-teal" />
      <rect x="12" y="11" width="24" height="4.5" rx="2.25" fill="white" />
      <rect x="12" y="21.5" width="18" height="4.5" rx="2.25" fill="white" />
      <rect x="12" y="32" width="24" height="4.5" rx="2.25" fill="white" />
      <circle cx="36" cy="23.75" r="3.5" fill="#FCD34D" />
    </svg>
  );
}
