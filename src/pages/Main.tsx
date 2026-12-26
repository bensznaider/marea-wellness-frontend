import Hero from '../components/Hero'
import Section from '../components/Section'
import Contact from '../components/Contact'
import { homeSections } from '../utils/routes'

export default function Main() {
  return (
    <>
      <Hero />
      {homeSections.map((section) => (
        <Section key={section.id} config={section} />
      ))}
      <Contact />
    </>
  )
}
