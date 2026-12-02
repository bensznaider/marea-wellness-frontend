import { useState } from 'react'
import { businessConfig } from '../config/businessConfig'
import { siteConfig } from '../config/siteConfig'
import { asset } from '../utils/assets'

const { hero, sections, contact } = siteConfig
const items: { id: string; navLabel?: string }[] = [hero, ...sections, contact]
const navigation = items.flatMap((s) =>
  s.navLabel ? [{ label: s.navLabel, href: `#${s.id}` }] : [],
)

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const logo = asset(businessConfig.logo)

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <a className="navbar__brand" href={`#${hero.id}`} onClick={() => setOpen(false)}>
          {logo && <img src={logo} alt="" />}
          <span>{businessConfig.name}</span>
        </a>

        <button
          type="button"
          className={`navbar__toggle ${open ? 'is-open' : ''}`}
          aria-label="Menú"
          aria-expanded={open}
          aria-controls="navbar-links"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav id="navbar-links" className={`navbar__links ${open ? 'is-open' : ''}`}>
          {navigation.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
