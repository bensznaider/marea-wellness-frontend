import type { ReactNode } from 'react'
import { useEffect } from 'react'
import { useLocation } from 'react-router'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function MainLayout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()

  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      document.documentElement.classList.remove('has-scroll-reveal')
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -32px 0px' },
    )

    document
      .querySelectorAll('main .hero, main .section, main .card')
      .forEach((element) => observer.observe(element))

    return () => observer.disconnect()
  }, [pathname])

  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  )
}
