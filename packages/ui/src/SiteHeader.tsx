export interface SiteHeaderProps {
  homeHref: string;
  links: { label: string; href: string; current?: boolean }[];
}

/**
 * The top of every page: the name of the library and the way to the main pages.
 *
 * **When to use:** on every page, once.
 *
 * **When not to use:** inside a page, or for links that only count on one page.
 *
 * **Usage rules:** four links at most, one or two words each.
 *
 * **Accessibility:** the first Tab goes to "Skip to the content".
 */
export function SiteHeader({ homeHref, links }: SiteHeaderProps) {
  return (
    <header className="kl-header">
      <a
        className="kl-skip"
        href="#content"
        onClick={(event) => {
          event.preventDefault();
          document.getElementById('content')?.focus();
        }}
      >
        Skip to the content
      </a>
      <a className="kl-name" href={homeHref}>
        Kettle Lane
      </a>
      <nav aria-label="Main">
        {links.map((link) => (
          <a key={link.href} href={link.href} aria-current={link.current ? 'page' : undefined}>
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
