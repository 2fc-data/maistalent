import { Phone, Clock, Mail, Instagram } from 'lucide-react';
import { site } from '@/data/site';

export function TopBar() {
  return (
    <div className="relative z-[60] bg-secondary text-muted-foreground">
      <div className="mx-auto flex max-w-[1130px] items-center justify-between px-6 py-2 text-xs sm:text-sm lg:px-12">
        <div className="flex items-center gap-4">
          <a
            href={`https://wa.me/${site.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:opacity-80 transition-opacity"
          >
            <Phone className="h-3.5 w-3.5 text-icon-gold" />
            <span>+55 {site.phone}</span>
          </a>
          <span className="hidden sm:flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-icon-gold" />
            <span>Seg - Sex 9:00 - 18:00</span>
          </span>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={`mailto:${site.email}`}
            className="text-gray-500 hover:text-gray-700 transition-colors"
            aria-label="Enviar email"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href={site.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-gray-700 transition-colors"
            aria-label="Instagram"
          >
            <Instagram className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
