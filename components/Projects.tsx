import ExternalLink from '@/components/ExternalLink'
import Section from '@/components/Section'
import { links, projects } from '@/lib/content'

export default function Projects() {
  return (
    <Section id="projects" title="Selected projects">
      <ul className="space-y-10">
        {projects.map((project) => (
          <li key={project.name}>
            <article>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-[1.0625rem] font-medium">
                  <ExternalLink href={project.demo ?? project.github}>{project.name}</ExternalLink>
                </h3>
                {project.note && <span className="text-sm text-faint">{project.note}</span>}
              </div>

              <p className="mt-2 max-w-[38rem] leading-relaxed text-muted">{project.description}</p>

              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                <span className="text-faint">{project.stack.join(' · ')}</span>
                <span className="flex gap-4">
                  <ExternalLink
                    href={project.github}
                    className="link-muted"
                    aria-label={`${project.name} source code on GitHub`}
                  >
                    Code<span aria-hidden="true"> ↗</span>
                  </ExternalLink>
                  {project.demo && (
                    <ExternalLink
                      href={project.demo}
                      className="link-muted"
                      aria-label={`${project.name} live demo`}
                    >
                      Live<span aria-hidden="true"> ↗</span>
                    </ExternalLink>
                  )}
                </span>
              </div>
            </article>
          </li>
        ))}
      </ul>

      <p className="mt-12 text-[15px] text-muted">
        More experiments and coursework are on <ExternalLink href={links.github}>GitHub</ExternalLink>.
      </p>
    </Section>
  )
}
