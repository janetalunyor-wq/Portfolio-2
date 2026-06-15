import { Dna, Fingerprint, Microscope, Radio } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const interests = [
  {
    icon: Dna,
    title: 'Gene Editing',
    text: 'Exploring CRISPR-based tools and their potential to reshape medicine and agriculture.',
  },
  {
    icon: Microscope,
    title: 'Proteomics',
    text: 'Studying the structure, function, and interactions of proteins at scale.',
  },
  {
    icon: Fingerprint,
    title: 'Forensic Biochemistry',
    text: 'Applying biochemical analysis to evidence, identity, and investigation.',
  },
  {
    icon: Radio,
    title: 'Scientific Communication',
    text: 'Making research accessible through visual storytelling and clear writing.',
  },
]

export function Research() {
  return (
    <section
      id="research"
      className="relative overflow-hidden bg-primary py-20 text-primary-foreground md:py-28"
    >
      <div className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-primary-foreground/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-16 size-72 rounded-full bg-primary-foreground/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-5">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary-foreground/80">
            Research Interests
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-balance md:text-4xl">
            The science that drives me
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {interests.map((item, i) => (
            <Reveal key={item.title} delay={(i % 4) * 100}>
              <div className="h-full rounded-2xl border border-primary-foreground/15 bg-primary-foreground/5 p-6 backdrop-blur-sm transition-colors hover:bg-primary-foreground/10">
                <div className="flex size-12 items-center justify-center rounded-xl bg-primary-foreground/15">
                  <item.icon className="size-6" />
                </div>
                <h3 className="mt-5 font-heading text-lg font-semibold">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-primary-foreground/80">
                  {item.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
