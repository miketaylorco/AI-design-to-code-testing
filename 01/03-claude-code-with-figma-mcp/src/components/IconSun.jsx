import './IconSun.css';

export default function IconSun({ className = '' }) {
  return (
    <svg
      className={`icon-sun ${className}`}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="12" cy="12" r="5.33" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 1v2.33" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M12 20.67V23" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M23 12h-2.33" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M3.33 12H1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M19.78 4.22l-1.65 1.65" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M5.87 18.13l-1.65 1.65" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M19.78 19.78l-1.65-1.65" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M5.87 5.87L4.22 4.22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
