import { Instagram } from 'lucide-react';
import { site } from '@/data/site';

export function TopBar() {
  return (
    <div className="relative z-[60] bg-site-surface font-site text-site-body">
      <div className="mx-auto flex max-w-[1380px] items-center justify-between px-6 py-2.5 text-[15px] lg:px-8">
        <div className="flex items-center gap-6">
          <a
            href={`tel:+${site.whatsapp}`}
            className="inline-flex items-center gap-2 py-1 text-site-body transition-colors hover:text-site-heading focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-site-accent"
            aria-label={`Ligar para ${site.phone}`}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-4 w-4 shrink-0 text-icon-gold"
            >
              <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2Z" />
            </svg>
            <span>+55 {site.phone}</span>
          </a>
          <span className="hidden items-center gap-2 sm:flex">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-4 w-4 shrink-0 text-icon-gold"
            >
              <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm.75 10.44 3.47 2.08a.75.75 0 1 1-.77 1.29l-3.84-2.3A.75.75 0 0 1 11.25 13V7a.75.75 0 0 1 1.5 0v5.44Z" />
            </svg>
            <span>Seg - Sex 9:00 - 18:00</span>
          </span>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={`mailto:${site.email}`}
            className="p-1.5 text-site-heading transition-colors hover:text-site-link"
            aria-label="Enviar email"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-[18px] w-[18px]"
            >
              <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4.24-8 5-8-5V6l8 5 8-5v2.24Z" />
            </svg>
          </a>
          <a
            href={site.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="p-1.5 text-site-heading transition-colors hover:text-site-link"
            aria-label="Instagram"
          >
            <Instagram className="h-[17px] w-[17px]" />
          </a>
        </div>
      </div>
    </div>
  );
}
