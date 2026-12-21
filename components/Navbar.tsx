import { links, navItems, site } from '@/lib/content'

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-[var(--bg)]/90 backdrop-blur supports-[backdrop-filter]:bg-[var(--bg)]/80">
      <div className="mx-auto flex max-w-[760px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-4 sm:px-8">
        <a href="#top" className="text-[15px] font-medium tracking-tight text-[var(--fg)]">
          {site.name}
        </a>

        <nav aria-label="Primary" className="w-full sm:w-auto">
          <ul className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm sm:gap-x-5">
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="link-muted inline-block py-1">
                  {item.label}
                </a>
              </li>
            ))}
            <li className="sm:ml-1 sm:border-l sm:border-rule sm:pl-5">
              <a
                href={links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="link-muted inline-block py-1"
              >
                GitHub<span aria-hidden="true"> ↗</span>
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
