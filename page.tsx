import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/sections/hero'
import { About } from '@/components/sections/about'
import { Skills } from '@/components/sections/skills'
import { Portfolio } from '@/components/sections/portfolio'
import { Research } from '@/components/sections/research'
import { Contact } from '@/components/sections/contact'
import { Footer } from '@/components/sections/footer'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <About />
        <Skills />
        <Portfolio />
        <Research />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
