import { Dna, FlaskConical, Palette } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

const focus = [
  {
    icon: Dna,
    title: 'Gene Editing',
    text: 'Fascinated by CRISPR and the future of precision medicine.',
  },
  {
    icon: FlaskConical,
    title: 'Research',
    text: 'Driven by curiosity and rigorous scientific inquiry.',
  },
  {
    icon: Palette,
    title: 'Graphic Design',
    text: 'Turning ideas into clean, memorable visual stories.',
  },
]

export function About() {
  return (
    <section id="about" className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            About Me
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-foreground text-balance md:text-4xl">
            Where science meets creativity
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-12 md:grid-cols-5 md:items-center">
          <Reveal className="md:col-span-3">
            <div className="space-y-5 leading-relaxed text-muted-foreground">
              <p>
                I&apos;m Janet Mary, a graphic designer and biochemistry student
                with a deep passion for the intersection of art and science. By
                day I study the molecular machinery of life; by night I design
                brands, posters, and digital experiences that make ideas
                unforgettable.
              </p>
              <p>
                My work is shaped by a love for{' '}
                <span className="font-semibold text-foreground">
                  gene editing
                </span>
                ,{' '}
                <span className="font-semibold text-foreground">research</span>,
                and{' '}
                <span className="font-semibold text-foreground">
                  graphic design
                </span>
                . I believe the most powerful science is the science people can
                actually understand — so I use design and AI tools to translate
                complex discoveries into clear, beautiful communication.
              </p>
              <p>
                As an AI enthusiast, I&apos;m constantly exploring how emerging
                tools can accelerate both creative workflows and scientific
                breakthroughs.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-4 md:col-span-2">
            {focus.map((item, i) => (
              <Reveal key={item.title} delay={i * 120}>
                <div className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5 transition-shadow hover:shadow-md hover:shadow-primary/5">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <item.icon className="size-5" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {item.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
