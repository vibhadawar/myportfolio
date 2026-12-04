import { AboutBento } from '../components/sections/AboutBento'
import { ContactSection } from '../components/sections/ContactSection'
import { ExperienceSection } from '../components/sections/ExperienceSection'
import { Hero } from '../components/sections/Hero'
import { ProjectsSection } from '../components/sections/ProjectsSection'
import { SkillsSection } from '../components/sections/SkillsSection'

export function HomePage() {
  return (
    <>
      <Hero />
      <AboutBento />
      <SkillsSection />
      <ProjectsSection />
      <ExperienceSection />
      <ContactSection />
    </>
  )
}
