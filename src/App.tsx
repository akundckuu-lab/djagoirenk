import { Fragment, useEffect, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { ArrowDown, Coffee, Instagram, MapPin, Music, Smile, Users } from './icons'
import { BACKSTAGE, FEATURED, IMG, LINKS, MERCH, MORE, NAV, ROAD, VALUES } from './data'
import type { MenuItem } from './data'

const MARQUEE = 'DJAGOIRENK • COFFE • MUSIC • MERCHANDISE • '.repeat(8)
const ICONS = { coffee: Coffee, music: Music, users: Users, smile: Smile }

const Lines = ({ text }: { text: string }) => (
  <>
    {text.split('\n').map((l, n) => (
      <Fragment key={n}>
        {n > 0 && <br />}
        {l}
      </Fragment>
    ))}
  </>
)

function Panel({ open, id, children }: { open: boolean; id: string; children: ReactNode }) {
  return (
    <div id={id} className={`panel${open ? ' open' : ''}`} aria-hidden={!open}>
      <div className="panel-in">{children}</div>
    </div>
  )
}

function Nav() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const els = NAV.map((n) => document.getElementById(n.id)).filter((e): e is HTMLElement => e !== null)
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-40% 0px -55% 0px' },
    )
    els.forEach((e) => io.observe(e))
    return () => io.disconnect()
  }, [])

  return (
    <header className="nav">
      <div className="nav-in">
        <a href="#home" className="logo" aria-label="Djagoirenk — kembali ke atas" onClick={() => setOpen(false)}>
          DJAGOIRENK
        </a>
        <button
          className="burger"
          aria-label="Buka menu navigasi"
          aria-expanded={open}
          aria-controls="nav-links"
          onClick={() => setOpen((v) => !v)}
        >
          <span /><span /><span />
        </button>
        <nav id="nav-links" className={`links${open ? ' open' : ''}`} aria-label="Navigasi utama">
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className={active === n.id ? 'on' : ''}
              aria-current={active === n.id ? 'true' : undefined}
              onClick={() => setOpen(false)}
            >
              {n.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section id="home">
      <div className="hero">
        <img className="hero-bg" src={IMG.homeBg} alt="" />
        <h1 className="d">
          TAKE A BREAK<br />FOR THE BREW.
        </h1>
        <p>Nikmati kopimu, atur ulang ritmemu, lalu kembali bergerak lebih kencang.</p>
      </div>
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          <span>{MARQUEE}</span>
          <span>{MARQUEE}</span>
        </div>
      </div>
    </section>
  )
}

function Featured({ item }: { item: MenuItem }) {
  return (
    <article className="feat">
      <div className="feat-img"><img src={item.src} alt={item.name} /></div>
      <div className={`feat-info ${item.tone}`}>
        <h3 className="d fname">{item.name}</h3>
        <p className="mdesc">{item.desc}</p>
        <p className="price">{item.price}</p>
      </div>
    </article>
  )
}

function Menu() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <section className="intro">
        <h2 className="d">DJAGOIRENK<br />COFFE</h2>
        <div className="intro-side">
          <p className="tag">01 / FROM JUNREJO, WITH FEELING</p>
          <p className="lead">
            More than a coffee shop, Djagoirenk is a place to press play, catch up, and slow down over a proper cup.
            Local stories, loud records, and good people—served daily in Batu.
          </p>
        </div>
      </section>

      <section className="setlist" aria-labelledby="setlist-title">
        <div className="sl-head">
          <h2 className="d" id="setlist-title">THE SETLIST</h2>
          <p className="tag">THE HOUSE FAVOURITES / VOL. 01</p>
        </div>
        <div className="feat-grid">
          {FEATURED.map((m) => <Featured key={m.name} item={m} />)}
        </div>
        <div className="more-row">
          <button className="more" aria-expanded={open} aria-controls="more-menu" onClick={() => setOpen((v) => !v)}>
            MENU LAINNYA
            <ArrowDown className={open ? 'up' : ''} size="max(10px, calc(var(--u) * 12))" />
          </button>
        </div>
        <Panel open={open} id="more-menu">
          <div className="more-in">
            <div className="mgrid">
              {MORE.map((m) => (
                <article key={m.name} className={`mcard ${m.tone}`}>
                  <div className="mimg"><img src={m.src} alt={m.name.replace('\n', ' ')} loading="lazy" /></div>
                  <div className="minfo">
                    <h3 className="d mname"><Lines text={m.name} /></h3>
                    <p className="mdesc">{m.desc}</p>
                    <p className="price">{m.price}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Panel>
      </section>

      <section className="act" id="main-act">
        <div className="act-text">
          <p className="lbl">DJAGOIRENK / READY TO DRINK SERIES</p>
          <h2 className="d">OUR<br />MAIN ACT</h2>
          <p className="lead">
            Djagoirenk Bottled Coffee delivers smooth, bold, and refreshing coffee in every bottle. Ready to enjoy
            anytime, anywhere.
          </p>
        </div>
        <div className="act-img"><img src={IMG.mainAct} alt="Botol kopi Djagoirenk di atas es batu" loading="lazy" /></div>
      </section>
    </>
  )
}

function About() {
  return (
    <>
      <section className="story">
        <div className="story-head">
          <p className="lbl">THE STORY</p>
          <h2 className="d">BORN TO BREW.<br />MADE TO ROCK.</h2>
        </div>
        <div className="story-img">
          <img src={IMG.story} alt="Meja bar dengan mesin espresso dan grinder di Djagoirenk" loading="lazy" />
        </div>
        <div className="story-text">
          <p className="lbl">FIELD NOTES / JUNREJO, BATU</p>
          <p className="lead">
            Rooted in Junrejo, Batu, DJAGOIRENK brings together the love of coffee, music, and good company. A place
            where every cup tells a story and every moment feels like a good time.
          </p>
        </div>
      </section>

      <section className="back">
        <h2 className="d">BAKSTAGE AT DJAGOIRENK</h2>
        <div className="back-grid">
          {BACKSTAGE.map((b) => (
            <div key={b.src} className="back-img"><img src={b.src} alt={b.alt} loading="lazy" /></div>
          ))}
        </div>
      </section>
    </>
  )
}

function Merch() {
  const [open, setOpen] = useState(false)
  return (
    <section id="merch">
      <div className="vals">
        {VALUES.map((v) => {
          const Icon = ICONS[v.icon]
          return (
            <div className="val" key={v.title}>
              <Icon size="max(32px, calc(var(--u) * 48))" />
              <h3 className="d">{v.title}</h3>
              <p>{v.sub}</p>
            </div>
          )
        })}
      </div>

      <div className="merch">
        <div className="mh">
          <div className="mh-img">
            <img src={IMG.merchHeader} alt="Kedai Djagoirenk dengan tulisan IRNK" loading="lazy" />
          </div>
          <div className="mh-text">
            <p className="lbl">THE EVERYDAY ESCAPE.</p>
            <h2 className="d">DJAGOIRENK<br />MERCH</h2>
            <p className="lead">
              From signature T-shirts to freshly packed coffee beans, bring a little piece of djagoirenk into your
              everyday life.
            </p>
            <button className="explore" aria-expanded={open} aria-controls="collab" onClick={() => setOpen((v) => !v)}>
              EXPLORE MERCH →
            </button>
          </div>
        </div>

        <Panel open={open} id="collab">
          <div className="collab">
            <div className="rule" />
            <div className="series">
              {MERCH.map((s) => (
                <Fragment key={s.title}>
                  <div
                    className="grow"
                    style={{ '--cols': s.cols, '--h': s.h, '--ar': s.ar } as CSSProperties}
                  >
                    {s.imgs.map((im) => (
                      <div key={im.src}><img src={im.src} alt={im.alt} loading="lazy" /></div>
                    ))}
                  </div>
                  <div className="minfo2" style={{ '--tt': s.textTop, '--tw': s.textWidth } as CSSProperties}>
                    <h3 className="d"><Lines text={s.title} /></h3>
                    <div className="mtext">
                      {s.text.map((t, n) => <p key={n}>{t || '\u00a0'}</p>)}
                    </div>
                  </div>
                </Fragment>
              ))}
            </div>
          </div>
        </Panel>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer id="contact">
      <div className="road">
        <h2 className="d">FROM THE ROAD</h2>
        <div className="road-grid">
          {ROAD.map((c) => (
            <a
              key={c.label}
              href={c.href}
              className={`rcard ${c.tone}`}
              {...(c.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
            >
              <span className="rl">{c.label}</span>
              <span className="d rt"><Lines text={c.title} /></span>
            </a>
          ))}
        </div>
      </div>
      <div className="bye">
        <img src={IMG.footerBg} alt="" loading="lazy" />
        <div className="bye-text">
          <h2 className="d">SEE YOU AT DJAGOIRENK</h2>
          <p>Junrejo , Batu — Jawa Timur</p>
        </div>
        <div className="social">
          <a href={LINKS.instagram} target="_blank" rel="noreferrer" aria-label="Instagram Djagoirenk">
            <Instagram size="max(26px, calc(var(--u) * 33))" />
          </a>
          <a href={LINKS.spotify} target="_blank" rel="noreferrer" aria-label="Playlist Spotify Djagoirenk">
            <Music size="max(26px, calc(var(--u) * 33))" />
          </a>
          <a href={LINKS.maps} target="_blank" rel="noreferrer" aria-label="Lokasi Djagoirenk di Google Maps">
            <MapPin size="max(26px, calc(var(--u) * 33))" />
          </a>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <div id="menu"><Menu /></div>
        <div id="about"><About /></div>
        <Merch />
      </main>
      <Footer />
    </>
  )
}
