"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { ArrowRight, Clock3, Menu, Star, X } from "lucide-react"
import { useSiteContent } from "@/hooks/use-site-content"
import type { MenuItem, MenuSectionData, SiteContent } from "@/lib/site-content"

interface HomeContentProps {
  initialContent: SiteContent
}

const gallery = [
  ["/images/al-pastor.webp", "Al pastor tacos topped with pineapple"],
  ["/images/fish.webp", "Crispy fish tacos with cabbage slaw"],
  ["/images/cheeseburger.webp", "Cheeseburger tacos sizzling on the griddle"],
  ["/images/patio.webp", "The Taco Shop patio"],
] as const

const reviews = [
  [
    "Emily Sue",
    "I’m a taco snob and this is my absolute favorite place. The pastor is incredible and the fish taco is unlike anything I’ve ever had.",
  ],
  [
    "Jesse Hedrick",
    "Small place with outdoor seating. The fish tacos were hand-dipped and amazing. Food, service and atmosphere were all top notch.",
  ],
  [
    "Steve Keegan",
    "A hidden gem in an alley. The al pastor and carne asada were excellent, with flavorful green salsa. Worth searching out.",
  ],
] as const

const sectionThemes = [
  "border-transparent bg-coral",
  "border-dark/10 bg-[#fff8f7]",
  "border-green/25 bg-green/10",
  "border-blue bg-blue text-white",
] as const

function MenuRow({ item }: { item: MenuItem }) {
  return (
    <li className="border-b border-current/15 py-4 last:border-b-0">
      <div className="flex items-baseline justify-between gap-5">
        <strong className="text-[17px] sm:text-lg">{item.name}</strong>
        {item.price && <span className="shrink-0 font-extrabold">{item.price}</span>}
      </div>
      {item.description && <p className="mt-1 text-sm leading-6 opacity-70">{item.description}</p>}
    </li>
  )
}

function MenuCard({ section, index }: { section: MenuSectionData; index: number }) {
  return (
    <article
      className={`rounded-[18px] border p-7 transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_48px_rgba(29,32,31,0.12)] sm:p-9 lg:p-12 ${
        sectionThemes[index % sectionThemes.length]
      }`}
    >
      <div className="flex items-baseline justify-between gap-5 border-b-2 border-current pb-5">
        <h3 className="font-display text-4xl font-bold tracking-[-0.04em] sm:text-5xl">
          {section.title.toLowerCase().replace(/\b\w/g, (letter) => letter.toUpperCase())}
        </h3>
        {section.pricing && <span className="text-right text-sm font-extrabold">{section.pricing}</span>}
      </div>
      {section.description && (
        <p className="mt-3 text-sm font-bold uppercase tracking-[0.06em] opacity-75">{section.description}</p>
      )}
      <ul className="mt-4 list-none p-0">
        {section.items.map((item) => (
          <MenuRow item={item} key={item.name} />
        ))}
      </ul>
    </article>
  )
}

export default function HomeContent({ initialContent }: HomeContentProps) {
  const { content } = useSiteContent(initialContent)
  const { about, contact, hero, menu, socialLinks } = content
  const [menuOpen, setMenuOpen] = useState(false)
  const directionsUrl = `https://maps.google.com/?q=${encodeURIComponent(contact.addressLines.join(" "))}`
  const hoursSummary = contact.hours[0]
  const instagram = socialLinks.find((link) => link.label.toLowerCase().includes("instagram"))
  const facebook = socialLinks.find((link) => link.label.toLowerCase().includes("facebook"))

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false)
        return
      }

      if (event.key !== "Tab" || !menuOpen) return

      const focusable = Array.from(
        document.querySelectorAll<HTMLElement>(
          '[aria-controls="mobile-menu"], #mobile-menu a[href], #mobile-menu button:not([disabled])'
        )
      ).filter((element) => !element.hasAttribute("disabled"))
      const first = focusable[0]
      const last = focusable.at(-1)

      if (!first || !last) return

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      } else if (!focusable.includes(document.activeElement as HTMLElement)) {
        event.preventDefault()
        first.focus()
      }
    }

    document.body.classList.toggle("site-menu-open", menuOpen)
    document.addEventListener("keydown", handleKeyDown)

    return () => {
      document.body.classList.remove("site-menu-open")
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <main className="overflow-x-clip bg-white text-dark">
      <header className="relative z-50 grid min-h-[104px] grid-cols-[220px_1fr_220px] items-center gap-6 border-b border-dark/10 bg-white/95 px-[4vw] max-[900px]:sticky max-[900px]:top-0 max-[900px]:min-h-[76px] max-[900px]:grid-cols-[auto_1fr] max-[900px]:px-[18px]">
        <a className="group w-fit" href="#top" aria-label="Taco Shop home" onClick={closeMenu}>
          <Image
            src="/images/logo.png"
            alt="Taco Shop"
            width={132}
            height={82}
            priority
            className="h-[82px] w-[132px] object-contain transition duration-300 group-hover:-rotate-2 group-hover:scale-[1.035] max-[900px]:h-[60px] max-[900px]:w-[90px]"
          />
        </a>

        <nav className="flex justify-center gap-[clamp(28px,4vw,64px)] font-semibold max-[900px]:hidden" aria-label="Primary navigation">
          {[
            ["Menu", "#menu"],
            ["About", "#about"],
            ["Visit", "#visit"],
          ].map(([label, href]) => (
            <a className="nav-underline py-2 transition hover:-translate-y-px hover:text-coral" href={href} key={href}>
              {label}
            </a>
          ))}
        </nav>

        <a className="text-right font-extrabold text-blue transition hover:-translate-y-px hover:text-coral max-[900px]:hidden" href="tel:+17755077515">
          {contact.phone}
        </a>

        <button
          className="ml-auto hidden size-11 place-items-center rounded-md text-coral outline-none transition hover:bg-coral/10 focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2 max-[900px]:grid"
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X aria-hidden="true" size={30} /> : <Menu aria-hidden="true" size={30} />}
        </button>
      </header>

      {menuOpen && (
        <div
          className="fixed inset-x-0 bottom-0 top-[76px] z-40 flex flex-col overflow-y-auto bg-white px-[18px] pb-[max(18px,env(safe-area-inset-bottom))] pt-7 min-[901px]:hidden"
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
        >
          <nav className="flex flex-col border-t border-dark/20" aria-label="Mobile navigation">
            {[
              ["Home", "#top"],
              ["Menu", "#menu"],
              ["Our story", "#about"],
              ["Visit", "#visit"],
            ].map(([label, href]) => (
              <a className="border-b border-dark/15 py-3 font-display text-[clamp(34px,10vw,52px)] font-bold tracking-[-0.04em]" href={href} key={href} onClick={closeMenu}>
                {label}
              </a>
            ))}
          </nav>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <a className="site-button bg-coral text-white" href="tel:+17755077515">Call to order</a>
            <a className="site-button border-2 border-green text-green" href={directionsUrl} target="_blank" rel="noreferrer">Get directions</a>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-5 border-t border-dark/20 pt-5 text-sm">
            <div><span className="eyebrow !mb-2 block">Hours</span><strong>{hoursSummary?.label}<br />{hoursSummary?.value}</strong></div>
            <div><span className="eyebrow !mb-2 block">Find us</span><strong>{contact.addressLines.join(" · ")}</strong></div>
          </div>
          <a className="mt-auto pt-8 text-xl font-extrabold text-blue" href="tel:+17755077515">{contact.phone}</a>
        </div>
      )}

      <section className="grid min-h-[calc(100vh-104px)] grid-cols-[minmax(480px,48%)_1fr] overflow-hidden max-[900px]:min-h-0 max-[900px]:grid-cols-1" id="top">
        <div className="relative z-10 flex flex-col justify-center py-[72px] pl-[4vw] pr-[7vw] max-[900px]:px-[5vw] max-[900px]:py-16">
          <p className="eyebrow">Fresh in downtown Reno</p>
          <h1 className="font-display max-w-[690px] text-[clamp(64px,6.4vw,112px)] font-extrabold leading-[0.9] tracking-[-0.06em] max-[640px]:text-[clamp(54px,16vw,76px)]">
            Fresh tacos.<br />Hidden gem.
          </h1>
          <p className="mt-8 max-w-[540px] text-[clamp(19px,1.65vw,25px)] leading-[1.45] text-dark/75">
            Family-run street tacos tucked into Cheney Street Alley in downtown Reno.
          </p>
          <div className="mt-10 flex flex-wrap gap-[18px] max-[480px]:grid">
            <a className="site-button bg-coral text-white shadow-[0_10px_28px_rgba(240,147,161,0.22)]" href={hero.primaryCta.href}>{hero.primaryCta.label}</a>
            <a className="site-button border-2 border-green text-green" href={hero.secondaryCta.href}>{hero.secondaryCta.label}</a>
          </div>
          {hoursSummary && (
            <div className="mt-12 flex items-center gap-3.5 text-lg font-bold text-blue" aria-label={`${hoursSummary.label}, ${hoursSummary.value}`}>
              <span className="grid size-[46px] shrink-0 place-items-center rounded-full border-[3px] border-green text-green"><Clock3 aria-hidden="true" size={23} /></span>
              <span>{hoursSummary.label} · {hoursSummary.value}</span>
            </div>
          )}
        </div>
        <div className="hero-image-frame relative my-[22px] -ml-[4vw] min-h-[660px] overflow-hidden border-[14px] border-r-0 border-coral max-[900px]:order-first max-[900px]:m-0 max-[900px]:min-h-[58vh] max-[900px]:border-x-0 max-[900px]:border-t-0 max-[900px]:border-b-[10px]">
          <Image
            className="hero-image-motion object-cover"
            src="/images/al-pastor.webp"
            alt="Al pastor tacos with pineapple, onion, and cilantro"
            fill
            priority
            sizes="(max-width: 900px) 100vw, 58vw"
          />
        </div>
      </section>

      <section className="bg-[#fff8f7] px-[5vw] py-24 sm:py-28" id="about">
        <p className="eyebrow">Hidden down the alley</p>
        <div className="grid grid-cols-2 items-start gap-[9vw] max-[800px]:grid-cols-1 max-[800px]:gap-9">
          <h2 className="font-display text-[clamp(54px,6vw,96px)] font-bold leading-[0.95] tracking-[-0.055em]">
            Small shop.<br /><em className="not-italic text-coral">Big flavor.</em>
          </h2>
          <div className="max-w-[660px] pt-2.5">
            {about.paragraphs.map((paragraph) => <p className="mb-6 text-[clamp(18px,1.65vw,24px)] leading-[1.55] text-dark/75" key={paragraph}>{paragraph}</p>)}
            <a className="text-link" href="#visit">How to find us <ArrowRight aria-hidden="true" size={19} /></a>
          </div>
        </div>
      </section>

      <section className="gallery-grid bg-dark p-3" aria-label="Taco Shop gallery">
        {gallery.map(([src, alt], index) => (
          <figure className={`gallery-item gallery-item-${index + 1} relative m-0 overflow-hidden`} key={src}>
            <Image className="object-cover transition duration-700 hover:scale-[1.065]" src={src} alt={alt} fill sizes="(max-width: 700px) 50vw, 40vw" />
          </figure>
        ))}
      </section>

      <section className="px-[5vw] py-24 sm:py-28" id="menu">
        <div className="mb-16 flex items-end justify-between gap-10 max-[760px]:items-start max-[760px]:flex-col max-[760px]:gap-6">
          <div><p className="eyebrow !mb-3">Made fresh</p><h2 className="font-display text-[clamp(54px,6vw,96px)] font-bold leading-[0.95] tracking-[-0.055em]">The menu</h2></div>
          <p className="max-w-[460px] text-lg leading-[1.55] text-dark/70">Choose your favorites, then call ahead and we’ll have them ready. Menu and prices are kept current by the shop.</p>
        </div>
        <div className="grid grid-cols-2 gap-[22px] max-[760px]:grid-cols-1">
          {menu.sections.map((section, index) => <MenuCard section={section} index={index} key={section.title} />)}
        </div>
      </section>

      <section className="bg-dark px-[5vw] py-24 text-white sm:py-28" aria-labelledby="reviews-title">
        <div className="mb-16 flex items-end justify-between gap-10 max-[760px]:items-start max-[760px]:flex-col max-[760px]:gap-6">
          <div><p className="eyebrow !mb-3">Word on the street</p><h2 className="font-display text-[clamp(54px,6vw,96px)] font-bold leading-[0.95] tracking-[-0.055em]" id="reviews-title">Worth the find.</h2></div>
          <div className="flex items-center gap-1 text-coral" aria-label="Local favorites, 5 out of 5 stars">
            {[0, 1, 2, 3, 4].map((star) => <Star aria-hidden="true" fill="currentColor" key={star} size={19} />)}
            <span className="ml-2 text-sm text-white/65">Local favorites</span>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-[18px] max-[800px]:grid-cols-1">
          {reviews.map(([name, quote]) => (
            <blockquote className="flex min-h-[300px] flex-col rounded-[14px] border border-white/15 bg-white/[0.04] p-8 transition duration-300 hover:-translate-y-1.5 hover:border-coral/50 hover:bg-white/[0.07]" key={name}>
              <div className="flex gap-1 text-coral" aria-label="5 out of 5 stars">{[0, 1, 2, 3, 4].map((star) => <Star aria-hidden="true" fill="currentColor" key={star} size={16} />)}</div>
              <p className="my-7 font-display text-[clamp(19px,1.7vw,25px)] leading-[1.42]">“{quote}”</p>
              <cite className="mt-auto font-bold not-italic text-white/60">{name}</cite>
            </blockquote>
          ))}
        </div>
      </section>

      <section className="grid min-h-[720px] grid-cols-2 bg-coral max-[800px]:min-h-0 max-[800px]:grid-cols-1" id="visit">
        <div className="relative min-h-[480px] overflow-hidden max-[520px]:min-h-[360px]">
          <Image className="object-cover transition duration-700 hover:scale-[1.045]" src="/images/feature.png.webp" alt="Entrance to Taco Shop in Cheney Street Alley" fill sizes="(max-width: 800px) 100vw, 50vw" />
        </div>
        <div className="flex flex-col justify-center px-[6vw] py-[72px]">
          <p className="eyebrow !text-dark/65">Find the hidden gem</p>
          <h2 className="font-display text-[clamp(54px,6vw,96px)] font-bold leading-[0.95] tracking-[-0.055em]">Come hungry.</h2>
          <div className="mt-14 grid grid-cols-2 gap-8 border-t-2 border-dark pt-7 max-[480px]:grid-cols-1">
            <div><span className="detail-label">Address</span><strong className="text-[17px] leading-[1.55]">{contact.addressLines.map((line) => <span className="block" key={line}>{line}</span>)}</strong></div>
            <div><span className="detail-label">Hours</span><strong className="text-[17px] leading-[1.55]">{contact.hours.map((entry) => <span className="block" key={entry.label}>{entry.label}: {entry.value}</span>)}</strong></div>
          </div>
          <div className="mt-11 flex flex-wrap items-center gap-8">
            <a className="site-button bg-dark text-white" href={directionsUrl} target="_blank" rel="noreferrer">Get directions</a>
            <a className="text-link" href="tel:+17755077515">{contact.phone} <ArrowRight aria-hidden="true" size={19} /></a>
          </div>
        </div>
      </section>

      <footer className="grid grid-cols-[auto_1fr_auto] items-center gap-7 bg-white px-[5vw] py-9 max-[760px]:grid-cols-1 max-[760px]:justify-items-start">
        <Image className="h-[72px] w-[82px] object-contain" src="/images/logo.png" alt="Taco Shop" width={82} height={72} />
        <p className="text-dark/60">Fresh street tacos in downtown Reno.</p>
        <div className="flex flex-wrap gap-6 font-bold">
          {instagram && <a className="hover:text-coral" href={instagram.url} target="_blank" rel="noreferrer">Instagram</a>}
          {facebook && <a className="hover:text-coral" href={facebook.url} target="_blank" rel="noreferrer">Facebook</a>}
          <a className="hover:text-coral" href="https://snoball.media" target="_blank" rel="noreferrer">Site by Snoball</a>
        </div>
        <small className="col-start-2 text-dark/60 max-[760px]:col-start-1">© {new Date().getFullYear()} Taco Shop</small>
      </footer>
    </main>
  )
}
