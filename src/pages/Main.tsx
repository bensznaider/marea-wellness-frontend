import Hero from '../components/Hero'
import SplitSection from '../components/SplitSection'
import DefaultSection from '../components/DefaultSection'
import Contact from '../components/Contact'
import { siteConfig } from '../config/siteConfig'

export default function Main() {
  return (
    <>
      <Hero />
      {siteConfig.sections.map((section) =>
        section.type === 'split' ? (
          <SplitSection key={section.id} {...section} />
        ) : (
          <DefaultSection key={section.id} {...section} />
        ),
      )}
      <Contact />
    </>
  )
}
