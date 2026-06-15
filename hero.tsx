import Image from 'next/image'
import { ArrowRight, MouseIcon, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { StoryPlayer } from '@/components/story-player'

const stats = [
  { value: '50+', label: 'Design Projects' },
  { value: '7+', label: 'Creative Tools' },
  { value: '4', label: 'Research Areas' },
]

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16 md:pt-32 md:pb-20"
    >
      {/* background image */}
      <Image
        src="/hero-studio.png"
        alt="Janet Mary working in her creative design studio"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      {/* dark purple overlay for text readability */}
      <div className="absolute inset-0 bg-[oklch(0.22_0.09_295)]/85" />
      <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.16_0.08_295)]/96 via-[oklch(0.2_0.08_295)]/75 to-[oklch(0.2_0.08_295)]/35" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-5 md:grid-cols-2 lg:gap-16">
        <div className="reveal is-visible order-2 md:order-1">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-sm font-medium text-white backdrop-blur-sm">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-[oklch(0.8_0.13_300)] opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-[oklch(0.8_0.13_300)]" />
            </span>
            Available for freelance &amp; collaborations
          </span>

          <h1 className="mt-6 font-heading text-5xl font-extrabold leading-[1.03] tracking-tight text-white text-balance sm:text-6xl md:text-7xl">
            Janet <span className="text-[oklch(0.8_0.13_300)]">Mary</span>
          </h1>

          <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-lg font-medium text-white/85 md:text-xl">
            <span>Graphic Designer</span>
            <span className="text-[oklch(0.8_0.13_300)]" aria-hidden="true">
              ·
            </span>
            <span>Biochemistry Student</span>
            <span className="text-[oklch(0.8_0.13_300)]" aria-hidden="true">
              ·
            </span>
            <span>AI Enthusiast</span>
          </p>

          <p className="mt-5 max-w-md leading-relaxed text-white/70 text-pretty">
            I blend the precision of science with the creativity of design,
            crafting visuals that communicate complex ideas with clarity and
            beauty.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="rounded-full">
              <a href="#portfolio">
                View My Work
                <ArrowRight className="size-4" />
              </a>
            </Button>
            <StoryPlayer />
          </div>

          <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-white/15 pt-6">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="block font-heading text-2xl font-bold text-white md:text-3xl">
                    {stat.value}
                  </span>
                  <span className="mt-1 block text-xs font-medium uppercase tracking-wide text-white/60">
                    {stat.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="reveal is-visible order-1 flex justify-center md:order-2">
          <div className="relative">
            <div className="absolute inset-x-4 bottom-6 top-10 rounded-[2.5rem] bg-gradient-to-tr from-primary/30 to-chart-3/30 blur-2xl" />
            <Sparkles className="absolute -left-2 top-6 size-6 text-[oklch(0.8_0.13_300)] drop-shadow" />
            <div className="relative flex items-end justify-center rounded-[2.5rem] border border-white/15 bg-white/10 px-6 pt-6 shadow-2xl shadow-primary/30 backdrop-blur-md">
              <Image
                src="/janet-portrait.png"
                alt="Portrait of Janet Mary"
                width={460}
                height={560}
                priority
                className="animate-float-slow h-auto w-full max-w-[15rem] object-contain drop-shadow-xl sm:max-w-xs"
              />
            </div>
          </div>
        </div>
      </div>

      {/* scroll cue */}
      <a
        href="#about"
        aria-label="Scroll to about section"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/60 transition-colors hover:text-white md:flex"
      >
        <MouseIcon className="size-6 animate-float-slow" />
        <span className="text-xs font-medium uppercase tracking-widest">
          Scroll
        </span>
      </a>
    </section>
  )
}
