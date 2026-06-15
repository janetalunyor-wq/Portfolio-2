import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const projects = [
  {
    title: 'Brand Identity System',
    category: 'Branding',
    image: '/portfolio/brand-identity.png',
  },
  {
    title: 'Social Media Campaign',
    category: 'Social Design',
    image: '/portfolio/social-media.png',
  },
  {
    title: 'Event Poster Series',
    category: 'Print Design',
    image: '/portfolio/poster-design.png',
  },
  {
    title: 'Product Packaging',
    category: 'Packaging',
    image: '/portfolio/packaging.png',
  },
  {
    title: 'Gene Editing Infographic',
    category: 'Sci-Comm',
    image: '/portfolio/science-infographic.png',
  },
  {
    title: 'Landing Page Concept',
    category: 'Web Design',
    image: '/portfolio/web-design.png',
  },
]

export function Portfolio() {
  return (
    <section id="portfolio" className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Portfolio
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-foreground text-balance md:text-4xl">
            Selected design projects
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={(i % 3) * 100}>
              <article className="group relative overflow-hidden rounded-2xl border border-border bg-card">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={project.image || '/placeholder.svg'}
                    alt={project.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-primary/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <span className="absolute right-4 top-4 flex size-10 translate-y-2 items-center justify-center rounded-full bg-background text-primary opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <ArrowUpRight className="size-5" />
                  </span>
                </div>
                <div className="p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                    {project.category}
                  </p>
                  <h3 className="mt-1.5 font-heading text-lg font-semibold text-foreground">
                    {project.title}
                  </h3>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
