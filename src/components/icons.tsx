// Authored SVGs so every heart and bow on the page shares one hand.
type IconProps = { className?: string; title?: string };

function a11y(title?: string) {
  return title ? { role: "img", "aria-label": title } : { "aria-hidden": true as const };
}

export function Heart({ className, title }: IconProps) {
  return (
    <svg viewBox="0 0 24 22" className={className} fill="currentColor" {...a11y(title)}>
      <path d="M12 21.2c-.4 0-.8-.1-1.1-.4C5.6 16.5 1 12.6 1 7.4 1 3.9 3.6 1.2 7 1.2c2 0 3.8 1 5 2.6 1.2-1.6 3-2.6 5-2.6 3.4 0 6 2.7 6 6.2 0 5.2-4.6 9.1-9.9 13.4-.3.3-.7.4-1.1.4Z" />
    </svg>
  );
}

export function HeartOutline({ className, title }: IconProps) {
  return (
    <svg viewBox="0 0 24 22" className={className} fill="none" stroke="currentColor" strokeWidth="2" {...a11y(title)}>
      <path d="M12 20.2C6.4 15.7 2 12.1 2 7.4 2 4.5 4.1 2.2 7 2.2c2 0 3.8 1.2 5 3 1.2-1.8 3-3 5-3 2.9 0 5 2.3 5 5.2 0 4.7-4.4 8.3-10 12.8Z" strokeLinejoin="round" />
    </svg>
  );
}

export function Bow({ className, title }: IconProps) {
  return (
    <svg viewBox="0 0 64 48" className={className} fill="currentColor" {...a11y(title)}>
      <path d="M30 20c-6-9-17-16-24-13S1 22 6 27s15 1 24-3Z" />
      <path d="M34 20c6-9 17-16 24-13s5 15 0 20-15 1-24-3Z" />
      <path d="M29 24c-4 6-9 14-13 21l7-1 3 4c3-8 5-15 6-22Zm6 0c4 6 9 14 13 21l-7-1-3 4c-3-8-5-15-6-22Z" />
      <rect x="27" y="16" width="10" height="11" rx="4.5" />
    </svg>
  );
}

export function Sparkle({ className, title }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" {...a11y(title)}>
      <path d="M12 0c.7 6.4 5.6 11.3 12 12-6.4.7-11.3 5.6-12 12-.7-6.4-5.6-11.3-12-12C6.4 11.3 11.3 6.4 12 0Z" />
    </svg>
  );
}

export function Instagram({ className, title }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" {...a11y(title)}>
      <rect x="3" y="3" width="18" height="18" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Plus({ className }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" className={className} width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden>
      <path d="M8 2v12M2 8h12" />
    </svg>
  );
}

export function Arrows({ className }: IconProps) {
  return (
    <svg viewBox="0 0 28 16" className={className} width="26" height="16" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M8 2 2 8l6 6M20 2l6 6-6 6" />
    </svg>
  );
}

/* Little icons for the things Lexus loves */
export function Horse({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M7 22v-5c-2-1-3-3-3-5 0-4 3-7 7-8l2-2 1 3c3 1 6 4 6 7l-2 1-3-2-1 3 2 8" />
      <path d="M9 9h.01" />
    </svg>
  );
}
export function Mountain({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="m2 20 7-12 4 6 3-4 6 10Z" />
    </svg>
  );
}
export function Wave({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
      <path d="M2 9c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2M2 16c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2" />
    </svg>
  );
}
export function Whisk({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="m14 10 8-8M13 11c-3-3-8-5-10-3s0 7 3 10 8 5 10 3-0-7-3-10Z" />
      <path d="M7 12c2 2 4 3 5 2M6 15c2 2 5 3 6 2" />
    </svg>
  );
}
export function Ranch({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M2 10h20M2 16h20M5 6v14M12 6v14M19 6v14" />
    </svg>
  );
}
