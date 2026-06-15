import {
  Bot,
  Image as ImageIcon,
  Megaphone,
  PenTool,
  Share2,
  Sparkles,
  Wand2,
} from 'lucide-react'
import { Reveal } from '@/components/reveal'

const skills = [
  {
    icon: PenTool,
    title: 'Graphic Design',
    text: 'Layout, composition, and visual storytelling.',
  },
  {
    icon: Wand2,
    title: 'Canva',
    text: 'Rapid, polished designs for any platform.',
  },
  {
    icon: ImageIcon,
    title: 'Adobe Photoshop',
    text: 'Photo editing, retouching, and compositing.',
  },
  {
    icon: Sparkles,
    title: 'Branding',
    text: 'Logos, identity systems, and brand guidelines.',
  },
  {
    icon: Share2,
    title: 'Social Media Design',
    text: 'Scroll-stopping posts, stories, and campaigns.',
  },
  {
    icon: Bot,
    title: 'AI Tools',
    text: 'Generative design and intelligent workflows.',
  },
  {
    icon: Megaphone,
    title: 'Research Writing',
    text: 'Clear scientific communication and reports.',
  },
]

export function Skills() {
  return (
    <section id="skills" className="bg-secondary/40 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Skills
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-foreground text-balance md:text-4xl">
            A toolkit across design &amp; science
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill, i) => (
            <Reveal key={skill.title} delay={(i % 3) * 100}>
              <div className="group h-full rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/10">
                <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <skill.icon className="size-6" />
                </div>
                <h3 className="mt-5 font-heading text-lg font-semibold text-foreground">
                  {skill.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {skill.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
