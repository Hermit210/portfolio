import { site } from '@/lib/content'

export default function Footer() {
  return (
    <footer className="border-t border-rule py-10 text-sm text-faint">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <a href="#top" className="link-muted">
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  )
}
