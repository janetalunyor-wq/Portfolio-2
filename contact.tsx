import type { SVGProps } from 'react'
import { Mail, MessageCircle, Phone } from 'lucide-react'
import { Reveal } from '@/components/reveal'

function Linkedin(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.22.79 24 1.77 24h20.45c.98 0 1.78-.78 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  )
}

const contacts = [
  {
    icon: Mail,
    label: 'Email',
    value: 'alunyorjanet2020@gmail.com',
    href: 'mailto:alunyorjanet2020@gmail.com',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '0907 278 0024',
    href: 'tel:+2349072780024',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: '/in/graphicseffex',
    href: 'https://www.linkedin.com/in/graphicseffex',
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: 'Chat with me',
    href: 'https://wa.me/2349072780024',
  },
]

export function Contact() {
  return (
    <section id="contact" className="bg-secondary/40 py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-5 text-center">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Contact
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-foreground text-balance md:text-4xl">
            Let&apos;s create something together
          </h2>
          <p className="mx-auto mt-4 max-w-md leading-relaxed text-muted-foreground">
            Whether it&apos;s a design project, research collaboration, or just a
            conversation about AI — I&apos;d love to hear from you.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {contacts.map((item, i) => (
            <Reveal key={item.label} delay={(i % 2) * 100}>
              <a
                href={item.href}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel={
                  item.href.startsWith('http')
                    ? 'noopener noreferrer'
                    : undefined
                }
                className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md hover:shadow-primary/10"
              >
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <item.icon className="size-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {item.label}
                  </p>
                  <p className="truncate font-medium text-foreground">
                    {item.value}
                  </p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
