/**
 * Sosyal ağ ikonları.
 *
 * lucide-react 1.x marka ikonlarını (Instagram, YouTube, X…) kaldırdı,
 * bu yüzden basit geometrik karşılıklarını burada tutuyoruz.
 * Tamamı currentColor kullanır, tema tokenlarıyla uyumludur.
 */
type Props = { className?: string };

export function InstagramIcon({ className }: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" />
    </svg>
  );
}

export function YoutubeIcon({ className }: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="2" y="5" width="20" height="14" rx="4.5" stroke="currentColor" strokeWidth="2" />
      <path d="M10.2 9.3v5.4l4.6-2.7-4.6-2.7Z" fill="currentColor" />
    </svg>
  );
}

export function XIcon({ className }: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M4.5 4.5 19.5 19.5M19.5 4.5 4.5 19.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function DiscordIcon({ className }: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M8.2 5.6A13.6 13.6 0 0 1 12 5.2c1.3 0 2.6.14 3.8.4 2.4 1 4.2 3.9 4.2 8.7a11 11 0 0 1-3.4 2.5l-1-1.6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.4 15.2l-1 1.6A11 11 0 0 1 4 14.3c0-4.8 1.8-7.7 4.2-8.7"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="9.4" cy="12.2" r="1.4" fill="currentColor" />
      <circle cx="14.6" cy="12.2" r="1.4" fill="currentColor" />
    </svg>
  );
}

export function WhatsappIcon({ className }: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M20 11.8a8 8 0 0 1-11.9 7L4 20l1.2-4A8 8 0 1 1 20 11.8Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M9.3 9c.3 1.6 2.1 3.4 3.7 3.7l.8-1 1.5.8-.3 1.2c-1.9.5-5.9-2.1-6.4-5l1.2-.5.8 1.5-.9.8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
