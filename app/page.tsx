import { getPortfolioData } from '@/lib/store'
import { Navbar } from '@/components/sections/navbar'
import { Hero } from '@/components/sections/hero'
import { About } from '@/components/sections/about'
import { Services } from '@/components/sections/services'
import { Portfolio } from '@/components/sections/portfolio'
import { Skills } from '@/components/sections/skills'
import { Process } from '@/components/sections/process'
import { Testimonials } from '@/components/sections/testimonials'
import { Contact } from '@/components/sections/contact'
import { Footer } from '@/components/sections/footer'
import { FloatingActions } from '@/components/sections/floating-actions'

export default async function HomePage() {
  const data = await getPortfolioData()
  const projects = data.projects.filter((p) => p.published !== false)
  const testimonials = data.testimonials.filter((t) => t.published !== false)

  return (
    <main className="bg-[#0a0a0f]">
      <Navbar available={data.settings.available} name={data.settings.name} />
      <Hero available={data.settings.available} tagline={data.settings.tagline} />
      <About settings={data.settings} />
      <Services services={data.services} />
      <Portfolio projects={projects} />
      <Skills
        skillCategories={data.skillCategories}
        methodologies={data.methodologies}
        radarData={data.radarData}
      />
      <Process steps={data.processSteps} />
      <Testimonials testimonials={testimonials} />
      <Contact available={data.settings.available} socials={data.settings.socials} />
      <Footer name={data.settings.name} socials={data.settings.socials} />
      <FloatingActions />
    </main>
  )
}
