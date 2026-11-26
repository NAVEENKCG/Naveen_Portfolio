'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import Image from 'next/image'
import { EASE_CINEMATIC, SPRING_SMOOTH } from '@/lib/animations'
import { cn } from '@/lib/utils'

interface SlideItem {
  src: string
  type: 'image' | 'video'
  label: string
}

const internshipData = {
  role: 'Biomedical Project Intern',
  company: 'Welcare Health Systems Pvt. Ltd',
  initiative: 'Ophthall.in',
  duration: '03 Sep 2026 – 31 Oct 2026',
  period: '2 Months',
  description:
    'Completed an on-site biomedical project internship with Ophthall and Medskool.in initiatives under Welcare Health Systems. Worked across healthcare technology projects, surgical equipment demonstrations, exhibition stalls including India Med Expo 2026, and digital platform operations.',
  highlights: [
    'Healthcare technology & biomedical hardware projects',
    'Ophthalmic OT & surgical microscope camera system exposure',
    'Trade stalls, exhibitions & live product demonstrations',
    'Digital platform management & cross-functional execution',
  ],
  documents: [
    { label: 'Offer Letter · Page 1', slideIndex: 0 },
    { label: 'Offer Letter · Page 2', slideIndex: 1 },
    { label: 'Completion Photo', href: '/internship/internship-photo.jpg' },
  ],
}

const internshipSlides: SlideItem[] = [
  { src: '/internship/slides/slide-1.jpeg', type: 'image', label: 'Internship Offer Letter — Page 1' },
  { src: '/internship/slides/slide-2.jpeg', type: 'image', label: 'Internship Offer Letter — Page 2' },
  { src: '/internship/slides/slide-3.jpeg', type: 'image', label: 'Project Showcase & Lab Work' },
  { src: '/internship/slides/slide-4.jpeg', type: 'image', label: 'India Med Expo 2026 — BIEC Bengaluru' },
  { src: '/internship/slides/slide-5.jpeg', type: 'image', label: 'PCB Layout & Hardware Design' },
  { src: '/internship/slides/slide-6.jpeg', type: 'image', label: 'Oscilloscope Signal Testing' },
  { src: '/internship/slides/slide-7.jpeg', type: 'image', label: 'RF Direction Detection Prototype' },
  { src: '/internship/slides/slide-8.jpeg', type: 'image', label: 'Development & Engineering Session' },
  { src: '/internship/slides/slide-9.jpeg', type: 'image', label: 'Technical Presentation' },
  { src: '/internship/slides/slide-10.jpeg', type: 'image', label: 'Hardware Prototype & Documentation' },
  { src: '/internship/slides/slide-11.jpeg', type: 'image', label: 'Embedded Innovation Lab' },
  { src: '/internship/slides/slide-12.jpeg', type: 'image', label: 'Embedded Firmware & Breadboard Testing' },
  { src: '/internship/slides/slide-13.jpeg', type: 'image', label: 'Ophthalmic Operating Theatre Exposure' },
  { src: '/internship/slides/slide-14.jpeg', type: 'image', label: 'Ophthall Surgical Microscope System' },
  { src: '/internship/slides/slide-15.jpeg', type: 'image', label: 'Leica M822 Ophthall Setup in OT' },
  { src: '/internship/slides/slide-16.jpeg', type: 'image', label: 'Welcare Health Systems Team & Certificate' },
  { src: '/internship/slides/slide-17.jpeg', type: 'image', label: 'Internship Completion Certificate Handover' },
  { src: '/internship/slides/slide-18.mp4', type: 'video', label: 'Internship Video Highlight 01' },
  { src: '/internship/slides/slide-19.mp4', type: 'video', label: 'Internship Video Highlight 02' },
]

export function InternshipSection() {
  const prefersReducedMotion = useReducedMotion()
  const [isPaused, setIsPaused] = useState(false)
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null)
  const stripRef = useRef<HTMLDivElement>(null)

  const openLightbox = useCallback((index: number) => {
    setActiveLightboxIndex(index)
  }, [])

  const closeLightbox = useCallback(() => {
    setActiveLightboxIndex(null)
  }, [])

  const nextLightbox = useCallback(() => {
    setActiveLightboxIndex((prev) =>
      prev === null ? 0 : (prev + 1) % internshipSlides.length
    )
  }, [])

  const prevLightbox = useCallback(() => {
    setActiveLightboxIndex((prev) =>
      prev === null ? 0 : (prev - 1 + internshipSlides.length) % internshipSlides.length
    )
  }, [])

  useEffect(() => {
    if (activeLightboxIndex === null) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox()
      else if (e.key === 'ArrowRight') nextLightbox()
      else if (e.key === 'ArrowLeft') prevLightbox()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeLightboxIndex, closeLightbox, nextLightbox, prevLightbox])

  const scrollStripBy = useCallback((direction: 'left' | 'right') => {
    const el = stripRef.current
    if (!el) return
    const amount = direction === 'left' ? -360 : 360
    el.scrollBy({ left: amount, behavior: 'smooth' })
  }, [])

  const activeSlide =
    activeLightboxIndex !== null ? internshipSlides[activeLightboxIndex] : null

  return (
    <section id="internship" className="scroll-container py-24 md:py-32 px-6 md:px-10 bg-surface">
      <div className="max-w-[1400px] mx-auto">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 40 }}
          whileInView={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={EASE_CINEMATIC}
          className="mb-12"
        >
          <span className="text-xs text-accent/70 uppercase tracking-widest block mb-4">
            Internship
          </span>
          <h2
            className="text-4xl md:text-6xl font-light tracking-[-0.03em]"
            style={{ fontFamily: 'var(--font-clash-display)' }}
          >
            Industry Experience
          </h2>
        </motion.div>

        {/* Top Row: Left Photo + Right Internship Content (matches wireframe) */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 40 }}
          whileInView={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={EASE_CINEMATIC}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8 items-stretch"
        >
          {/* Left: Internship Photo */}
          <motion.div
            whileHover={prefersReducedMotion ? undefined : { y: -8 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => openLightbox(16)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                openLightbox(16)
              }
            }}
            aria-label="View internship completion photo in full size"
            className="lg:col-span-4 relative min-h-[380px] lg:min-h-full aspect-[3/4] rounded-3xl overflow-hidden glass-card group cursor-none"
            data-cursor="interactive"
            data-cursor-label="VIEW"
          >
            <Image
              src="/internship/internship-photo.jpg"
              alt="Naveenraj S.S. receiving Internship Completion Certificate at Welcare Health Systems"
              fill
              className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-2">
              <span className="text-[11px] font-mono px-3 py-1.5 border border-white/15 rounded-full text-text-primary/90 backdrop-blur-xl bg-black/40">
                ✦ Completion Certificate
              </span>
            </div>
          </motion.div>

          {/* Right: Internship Content */}
          <div className="lg:col-span-8 glass-card rounded-3xl p-8 md:p-10 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-3">
                  <span className="text-2xl" aria-hidden="true">🏥</span>
                  <span
                    className="text-xs text-accent/80 uppercase tracking-widest font-bold"
                    style={{ fontFamily: 'var(--font-syne)' }}
                  >
                    Biomedical Internship
                  </span>
                </div>
                <span className="text-xs font-mono px-3 py-1 rounded-full border border-white/10 text-text-primary/70 bg-white/[0.03]">
                  {internshipData.duration} · {internshipData.period}
                </span>
              </div>

              <div className="timeline-card mb-8">
                <h3
                  className="text-2xl md:text-3xl font-bold mb-2"
                  style={{ fontFamily: 'var(--font-clash-display)' }}
                >
                  {internshipData.role}
                </h3>
                <p className="text-base text-text-primary/80 mb-1">
                  {internshipData.company}
                </p>
                <p className="text-xs text-accent/80 font-mono mb-4">
                  {internshipData.initiative}
                </p>
                <p className="text-sm text-text-primary/70 leading-relaxed max-w-3xl">
                  {internshipData.description}
                </p>
              </div>

              {/* Key Contributions */}
              <div>
                <span className="text-xs text-text-primary/60 uppercase tracking-wider block mb-3 font-mono">
                  Highlights
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {internshipData.highlights.map((item, i) => (
                    <motion.div
                      key={item}
                      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: -16 }}
                      whileInView={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ ...EASE_CINEMATIC, delay: i * 0.06 }}
                      className="flex items-start gap-2.5 p-3 rounded-2xl bg-white/[0.02] border border-white/[0.06]"
                    >
                      <span className="text-accent text-xs mt-0.5" aria-hidden="true">✦</span>
                      <span className="text-xs text-text-primary/75 leading-relaxed">
                        {item}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Documents Row */}
            <div className="mt-8 pt-6 border-t border-white/[0.06] flex flex-wrap items-center gap-3">
              {internshipData.documents.map((doc) =>
                'slideIndex' in doc && doc.slideIndex !== undefined ? (
                  <motion.button
                    key={doc.label}
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={() => openLightbox(doc.slideIndex!)}
                    className="text-xs font-mono px-4 py-2 border border-white/10 rounded-full text-text-primary/70 hover:text-accent hover:border-accent/40 transition-colors duration-300"
                    data-cursor="interactive"
                    data-cursor-label="VIEW"
                  >
                    {doc.label} ↗
                  </motion.button>
                ) : (
                  <motion.a
                    key={doc.label}
                    href={doc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileTap={{ scale: 0.96 }}
                    className="text-xs font-mono px-4 py-2 border border-white/10 rounded-full text-text-primary/70 hover:text-accent hover:border-accent/40 transition-colors duration-300"
                    data-cursor="interactive"
                    data-cursor-label="OPEN"
                  >
                    {doc.label} ↗
                  </motion.a>
                )
              )}
            </div>
          </div>
        </motion.div>

        {/* Bottom Row: Full-width Sliding Motion Photos & Videos Strip */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 40 }}
          whileInView={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ ...EASE_CINEMATIC, delay: 0.12 }}
          className="glass-card rounded-3xl overflow-hidden"
        >
          {/* Strip Header Controls */}
          <div className="flex flex-wrap items-center justify-between gap-4 px-6 md:px-8 py-4 border-b border-white/[0.06]">
            <div className="flex items-center gap-3">
              <span className="text-xs text-text-primary/70 uppercase tracking-wider font-mono">
                Highlights · 17 Photos &amp; 2 Videos
              </span>
              <span className="hidden sm:inline-block text-[11px] text-text-primary/60 font-mono">
                (Hover to pause · Click any item to expand)
              </span>
            </div>

            <div className="flex items-center gap-2">
              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => scrollStripBy('left')}
                aria-label="Scroll slides left"
                className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-text-primary/75 hover:text-accent hover:border-accent/40 transition-colors duration-300"
                data-cursor="interactive"
              >
                ←
              </motion.button>
              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => scrollStripBy('right')}
                aria-label="Scroll slides right"
                className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-text-primary/75 hover:text-accent hover:border-accent/40 transition-colors duration-300"
                data-cursor="interactive"
              >
                →
              </motion.button>
              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => openLightbox(0)}
                className="text-xs font-mono px-3 py-1.5 rounded-full border border-accent/30 text-accent hover:bg-accent hover:text-black transition-colors duration-300"
                data-cursor="interactive"
                data-cursor-label="GALLERY"
              >
                Gallery ↗
              </motion.button>
            </div>
          </div>

          {/* Continuous Sliding Motion Strip */}
          <div
            ref={stripRef}
            className={cn(
              'relative overflow-x-auto py-6 px-4 pause-on-hover',
              !isPaused && !prefersReducedMotion && 'overflow-hidden'
            )}
          >
            <div
              className={cn(
                'flex gap-5 w-max',
                !prefersReducedMotion && 'animate-marquee-left will-change-transform'
              )}
              style={{
                animationDuration: '65s',
                animationPlayState: isPaused || prefersReducedMotion ? 'paused' : 'running',
              }}
            >
              {[...internshipSlides, ...internshipSlides].map((slide, idx) => {
                const originalIndex = idx % internshipSlides.length
                const isDuplicate = idx >= internshipSlides.length
                return (
                  <motion.div
                    key={`${slide.src}-${idx}`}
                    whileHover={prefersReducedMotion ? undefined : { y: -8 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => openLightbox(originalIndex)}
                    role="button"
                    tabIndex={isDuplicate ? -1 : 0}
                    aria-hidden={isDuplicate || undefined}
                    onKeyDown={(e) => {
                      if (!isDuplicate && (e.key === 'Enter' || e.key === ' ')) {
                        e.preventDefault()
                        openLightbox(originalIndex)
                      }
                    }}
                    aria-label={isDuplicate ? undefined : `View ${slide.label}`}
                    className="relative w-[240px] sm:w-[280px] md:w-[320px] aspect-[4/3] rounded-2xl overflow-hidden shrink-0 border border-white/[0.08] bg-base/80 group cursor-none"
                    data-cursor="interactive"
                    data-cursor-label={slide.type === 'video' ? 'PLAY' : 'VIEW'}
                  >
                    {slide.type === 'image' ? (
                      <Image
                        src={slide.src}
                        alt={slide.label}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="320px"
                        loading="lazy"
                        decoding="async"
                      />
                    ) : (
                      <video
                        src={slide.src}
                        className="w-full h-full object-cover"
                        muted
                        playsInline
                        preload="metadata"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-75 group-hover:opacity-90 transition-opacity duration-300" />
                    <div className="absolute top-3 right-3">
                      <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-black/75 border border-white/15 text-text-primary/90 uppercase">
                        {slide.type === 'video' ? '▶ Video' : `${String(originalIndex + 1).padStart(2, '0')}`}
                      </span>
                    </div>
                    {slide.type === 'video' && (
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <span className="w-11 h-11 rounded-full bg-black/70 border border-accent/60 text-accent flex items-center justify-center text-sm shadow-lg group-hover:scale-110 transition-transform duration-300">
                          ▶
                        </span>
                      </div>
                    )}
                    <div className="absolute bottom-3 left-3 right-3">
                      <p className="text-xs text-text-primary/90 font-medium truncate">
                        {slide.label}
                      </p>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Lightbox Modal for full-size photo & video playback */}
      <AnimatePresence>
        {activeSlide && activeLightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-2xl flex items-center justify-center p-4 md:p-8"
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label={activeSlide.label}
          >
            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 16 }}
              animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 16 }}
              transition={SPRING_SMOOTH}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl glass-card rounded-3xl overflow-hidden bg-surface/95"
            >
              {/* Modal Top Bar */}
              <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-white/[0.08]">
                <div className="min-w-0">
                  <span className="text-xs font-mono text-accent block">
                    {activeLightboxIndex + 1} / {internshipSlides.length}
                  </span>
                  <h4 className="text-sm md:text-base font-bold text-text-primary truncate">
                    {activeSlide.label}
                  </h4>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={prevLightbox}
                    aria-label="Previous media"
                    className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-text-primary/80 hover:text-accent hover:border-accent/40 transition-colors duration-200"
                  >
                    ←
                  </motion.button>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={nextLightbox}
                    aria-label="Next media"
                    className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-text-primary/80 hover:text-accent hover:border-accent/40 transition-colors duration-200"
                  >
                    →
                  </motion.button>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={closeLightbox}
                    aria-label="Close gallery"
                    className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-text-primary/80 hover:text-accent hover:border-accent/40 transition-colors duration-200 font-mono text-sm"
                  >
                    ✕
                  </motion.button>
                </div>
              </div>

              {/* Modal Media Stage */}
              <div className="relative w-full h-[65vh] max-h-[680px] bg-black/50 flex items-center justify-center">
                {activeSlide.type === 'image' ? (
                  <Image
                    src={activeSlide.src}
                    alt={activeSlide.label}
                    fill
                    className="object-contain p-2 md:p-4"
                    sizes="(max-width: 1024px) 100vw, 1024px"
                    priority
                  />
                ) : (
                  <video
                    key={activeSlide.src}
                    src={activeSlide.src}
                    className="w-full h-full object-contain"
                    controls
                    autoPlay
                    playsInline
                  />
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default InternshipSection
