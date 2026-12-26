import { useState } from 'react'
import { Link } from 'react-router'
import { businessConfig } from '../config/businessConfig'
import { siteConfig } from '../config/siteConfig'
import { asset } from '../utils/assets'
import { sectionTo } from '../utils/routes'

const { hero, sections, contact } = siteConfig
const items: { id: string; navLabel?: string; path?: string }[] = [hero, ...sections, contact]
const navigation = items.flatMap((s) =>
  s.navLabel ? [{ label: s.navLabel, to: sectionTo(s) }] : [],
)

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const logo = asset(businessConfig.logo)

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <Link className="navbar__brand" to={sectionTo(hero)} onClick={() => setOpen(false)}>
          {logo && <img src={logo} alt="" />}
          <span>{businessConfig.name}</span>
        </Link>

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
            <Link key={item.to} to={item.to} onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
