import type { AnchorHTMLAttributes, ReactNode } from 'react';

type ExternalLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'children' | 'target' | 'rel'> & { href?: string; children: ReactNode };

export function ExternalLink({ href, children, className, ...props }: ExternalLinkProps) {
  if (!href) return null;
  return <a {...props} className={className} href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
}
