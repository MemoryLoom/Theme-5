import { motion } from 'framer-motion'
import { useState } from 'react'
import type { Person } from '../config/types'
import { Lightbox } from '../components/ui/Lightbox'
import { MediaImg } from '../components/ui/MediaImg'
import { Reveal, SectionHeading, Seam } from '../components/ui/Reveal'
import { IHome } from '../components/ui/Icons'
import { MuralCorner, Nilavilakku } from '../components/decor/Kerala'
import { useCouple, useSite } from '../context/SiteContext'
import floralCorner from '../assets/photos/floral-corner.webp'
import templeBorder from '../assets/photos/temple-zari-border.webp'

function ProfileCard({ p, onPhoto, from }: { p: Person; onPhoto: () => void; from: 'left' | 'right' }) {
  return (
    <motion.article className="card hoverable relative flex h-full flex-col items-center overflow-hidden px-6 pb-9 pt-10 text-center sm:px-10"
      initial={{ opacity: 0, x: from === 'left' ? -36 : 36, y: 20 }} whileInView={{ opacity: 1, x: 0, y: 0 }} viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.85, ease: [0.22, 0.8, 0.24, 1] }}>
      <div className="kasavu-band absolute inset-x-0 top-0 !h-[8px] opacity-85" aria-hidden="true" />
      <MuralCorner className="absolute left-2.5 top-3 h-14 w-14" />
      <MuralCorner className="absolute right-2.5 top-3 h-14 w-14 scale-x-[-1]" />
      <div className="kasavu-band absolute inset-x-0 bottom-0 !h-[10px] opacity-85" aria-hidden="true" />

      {/* Ornate Guruvayoor Temple Arch Portrait Frame */}
      <button
        type="button"
        onClick={p.photo ? onPhoto : undefined}
        tabIndex={p.photo ? 0 : -1}
        aria-label={p.photo ? `View portrait of ${p.fullName || p.name}` : undefined}
        style={{ cursor: p.photo ? 'zoom-in' : 'default' }}
        className="group relative mx-auto aspect-[3/4] w-[210px] overflow-hidden rounded-[999px_999px_18px_18px] border-2 border-kasavu bg-bg3 p-1.5 shadow-[0_22px_44px_-18px_rgba(43,27,18,0.55)] transition duration-500 hover:scale-[1.02] sm:w-[236px]"
      >
        <div className="h-full w-full overflow-hidden rounded-[999px_999px_13px_13px] border border-gold/45">
          {p.photo ? (
            <MediaImg src={p.photo} alt={p.fullName || p.name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
          ) : (
            <span className="serif grid h-full w-full place-items-center text-[64px] font-light italic text-maroon">{p.name[0]}</span>
          )}
        </div>
      </button>

      <div className="label mt-6">{p.role}</div>
      <h3 className="serif mt-1.5 text-[clamp(32px,4.2vw,42px)] font-normal leading-tight text-maroon">{p.fullName || p.name}</h3>
      {p.nameMl && <p className="ml mt-0.5 text-[17px] text-gold">{p.nameMl}</p>}
      <p className="serif mt-2 text-[18.5px] italic text-ink">{p.parents}</p>
      {p.about && <p className="mx-auto mt-4 max-w-[38ch] text-[15px] leading-[1.85] text-muted">{p.about}</p>}
      <div className="mx-auto my-5 h-px w-16 bg-gold/40" aria-hidden="true" />
      <address className="mx-auto mt-auto flex max-w-[34ch] items-start justify-center gap-2 text-[13.5px] not-italic leading-relaxed text-muted/90">
        <IHome className="mt-[3px] h-[14px] w-[14px] shrink-0 text-gold" />{p.address}
      </address>
      {p.siblings && <p className="mt-2.5 text-[13.5px] text-muted/90"><span className="text-gold">{p.siblingsLabel || 'With love from'}</span> · {p.siblings}</p>}
    </motion.article>
  )
}

export function Families() {
  const { config } = useSite()
  const { first, second } = useCouple()
  const [lb, setLb] = useState<number | null>(null)
  const people = [first, second]
  const imgs = people.filter((p) => p.photo).map((p) => ({ src: p.photo!, alt: p.fullName || p.name, caption: `${p.fullName || p.name} — ${p.role}` }))
  return (
    <section className="section tone-light weave overflow-hidden" id="couple" aria-label="The Bride and The Groom">
      <img src={templeBorder} alt="" className="temple-zari-border temple-zari-border--top" />
      <Seam />

      <div className="sticky-frame-layer" aria-hidden="true">
        <div className="sticky-frame-box">
          <span className="sway-corner sway-corner--tl"><img src={floralCorner} alt="" decoding="async" /></span>
          <span className="sway-corner sway-corner--tr"><img src={floralCorner} alt="" decoding="async" style={{ animationDelay: '-1.4s' }} /></span>
        </div>
      </div>

      <div className="section-inner relative z-10">
        <SectionHeading eyebrow={config.families.eyebrow} title={config.families.title} lede={config.families.lede} />
        <div className="relative mx-auto grid max-w-[500px] grid-cols-1 gap-6 md:max-w-[1000px] md:grid-cols-2 md:gap-10">
          <ProfileCard p={first} from="left" onPhoto={() => setLb(0)} />
          <div className="flex items-center justify-center gap-4 py-1 md:hidden" aria-hidden="true">
            <span className="h-px w-16 bg-gold/45" />
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-kasavu bg-bg text-maroon shadow-md">
              <Nilavilakku className="h-7 w-5 text-gold" flames={3} />
            </span>
            <span className="h-px w-16 bg-gold/45" />
          </div>
          <Reveal className="serif pointer-events-none absolute left-1/2 top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 md:block" scale={0.7} dir="none" delay={0.25}>
            <span className="flex h-16 w-16 flex-col items-center justify-center rounded-full border-2 border-kasavu bg-bg text-maroon shadow-lg">
              <Nilavilakku className="h-9 w-6 text-gold" flames={3} />
            </span>
          </Reveal>
          <ProfileCard p={second} from="right" onPhoto={() => setLb(imgs.length > 1 ? 1 : 0)} />
        </div>
      </div>
      <Lightbox images={imgs} index={lb} onClose={() => setLb(null)} onIndex={setLb} />
      <img src={templeBorder} alt="" className="temple-zari-border temple-zari-border--bottom" />
    </section>
  )
}
