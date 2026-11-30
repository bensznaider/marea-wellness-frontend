import type { ReactNode } from 'react'
import Navbar from '../components/Navbar'
import { businessConfig } from '../config/businessConfig'
import { siteConfig } from '../config/siteConfig'

export default function MainLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <footer className="footer">
        <p>
          © {new Date().getFullYear()} {businessConfig.name} — {siteConfig.footer.text}
        </p>
      </footer>
    </>
  )
}
