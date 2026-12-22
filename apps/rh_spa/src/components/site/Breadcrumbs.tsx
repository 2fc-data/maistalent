import { Link } from 'react-router-dom';

interface BreadcrumbsProps {
  current: string;
}

/** Breadcrumbs Home / Artigos / título (JSON-LD BreadcrumbList é emitido pelo SEO da página). */
export function Breadcrumbs({ current }: BreadcrumbsProps) {
  return (
    <nav aria-label="breadcrumb" className="text-sm text-gray-500">
      <ol className="flex flex-wrap items-center gap-2">
        <li>
          <Link to="/" className="hover:text-primary">
            Home
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li>
          <Link to="/artigos" className="hover:text-primary">
            Artigos
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li aria-current="page" className="text-gray-900">
          {current}
        </li>
      </ol>
    </nav>
  );
}
