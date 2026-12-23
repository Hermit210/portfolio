import { site } from '@/lib/content'

export default function Footer() {
  return (
    <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-rule py-6 text-sm text-faint">
      <p>
        © {new Date().getFullYear()} {site.name}
      </p>
      <a href="#top" className="link-muted">
        Back to top <span aria-hidden="true">↑</span>
      </a>
    </footer>
  )
}
