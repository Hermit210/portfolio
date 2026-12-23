import ExternalLink from '@/components/ExternalLink'
import Section from '@/components/Section'
import { projects } from '@/lib/content'

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <ul className="space-y-2">
        {projects.map((project) => (
          <li key={project.name} className="flex flex-wrap items-baseline justify-between gap-x-6 leading-relaxed sm:flex-nowrap">
            <span>
            <ExternalLink href={project.demo ?? project.github} className="link font-medium">
              {project.name}
            </ExternalLink>
            <span className="text-muted"> — {project.description}</span>
            </span>
            <span className="inline-flex gap-3 whitespace-nowrap text-[15px]">
              <ExternalLink
                href={project.github}
                className="link-muted"
                aria-label={`${project.name} source code on GitHub`}
              >
                Code<span aria-hidden="true"> ↗</span>
              </ExternalLink>
              {project.demo && (
                <ExternalLink href={project.demo} className="link-muted" aria-label={`${project.name} live demo`}>
                  Live<span aria-hidden="true"> ↗</span>
                </ExternalLink>
              )}
            </span>
          </li>
        ))}
      </ul>
    </Section>
  )
}
