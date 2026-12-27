import { Phone, Clock, Mail, Instagram } from 'lucide-react';
import { Link } from 'react-router-dom';
import { site } from '@/data/site';

export function TopBar() {
  return (
    <div className="relative z-[60] bg-site-topbar text-site-heading">
      <div className="mx-auto flex max-w-[1130px] items-center justify-between px-6 py-3 text-xs sm:text-sm lg:px-12">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5">
            <a
              href={`tel:${site.phone}`}
              className="p-2 inline-flex items-center gap-1.5 text-site-heading hover:text-site-link transition-colors"
              aria-label="Ligar para ${site.phone}"
            >
              <Phone className="h-3 w-3 text-icon-gold" />
              <span>+55 {site.phone}</span>
            </a>
          </span>
          <span className="hidden sm:flex items-center gap-1.5">
            <Clock className="h-3 w-3 text-icon-gold" />
            <span>Seg - Sex 9:00 - 18:00</span>
          </span>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/login"
            className="p-2 text-xs font-semibold uppercase tracking-wide text-site-heading transition-colors hover:text-site-link sm:text-sm"
          >
            Área do Cliente
          </Link>
          <a
            href={`mailto:${site.email}`}
            className="text-site-link hover:text-site-heading transition-colors"
            aria-label="Enviar email"
          >
            <Mail className="h-4 w-4 p-2" />
          </a>
          <a
            href={site.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="text-site-link hover:text-site-heading transition-colors"
            aria-label="Instagram"
          >
            <Instagram className="h-4 w-4 p-2" />
          </a>
        </div>
      </div>
    </div>
  );
}
