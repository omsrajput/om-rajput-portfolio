import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

const easeOutExpo = [0.22, 1, 0.36, 1] as const
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FileText,
  Globe,
  Lightbulb,
  Menu,
  Moon,
  Printer,
  Sun,
  Wrench,
  X,
} from 'lucide-react'

const resumeUrl = `${import.meta.env.BASE_URL}om-rajput-resume.pdf`
const apmOfferUrl = `${import.meta.env.BASE_URL}lineark-apm-offer-letter.jpeg`
const bdeOfferUrl = `${import.meta.env.BASE_URL}lineark-bde-offer-letter.jpeg`

type ViewMode = 'home' | 'cv'
type NavSection = 'work' | 'experience' | 'cv' | 'documents' | 'contact'
type CaseStudyId = 'rozka' | 'vibedev'
type LaunchStage = 'brand' | 'product' | 'research' | 'channels' | 'operations'
type RoadmapStage = 'now' | 'next' | 'later'

interface ExperienceItem {
  id: string
  role: string
  organisation: string
  dates: string
  place: string
  summary: string
  highlights: string[]
}

interface EducationItem {
  id: string
  degree: string
  institution: string
  year: string
  place: string
  details: string
}

interface CaseNote {
  id: CaseStudyId
  year: string
  organisation: string
  role: string
  title: string
  summary: string
  problem: string
  did: string[]
  changed: string
  differently: string
}

const experienceItems: ExperienceItem[] = [
  {
    id: 'lineark-bde',
    role: 'Business Development Executive',
    organisation: 'Lineark Global',
    dates: 'Jan 2026 — Jul 2026',
    place: 'Gandhinagar, India',
    summary: 'Seeds and spices import-export business.',
    highlights: [
      'Researched prospective international buyers using Apollo.io and Volza for seeds and spices.',
      'Organized lead records and sales follow-up workflows in Zoho CRM and Zoho Bigin.',
      'Coordinated prospect outreach and export documentation workflows with Microsoft Teams.',
    ],
  },
  {
    id: 'rozka-apm',
    role: 'Associate Product Management Intern',
    organisation: 'Rozka (Lineark Global)',
    dates: 'Jan 2026 — Jul 2026',
    place: 'Gandhinagar, India',
    summary: 'Healthy seed FMCG brand by Lineark Global.',
    highlights: [
      'Supported chia and pumpkin seed launches across planning, manufacturing, branding, and pricing.',
      'Contributed to Rozka brand identity, including its name, “Your Daily Crunch” tagline, and packaging.',
      'Managed catalog onboarding on Amazon Seller Central, Flipkart Seller Hub, and Blinkit; tracked stock in Odoo Inventory.',
      'Ran daily operations and social channels with Canva, Buffer, Notion, and generative AI.',
    ],
  },
]

const educationItems: EducationItem[] = [
  {
    id: 'indrashil',
    degree: 'BTech, Computer Science',
    institution: 'Indrashil University',
    year: '2026',
    place: 'Rajpur, Gujarat',
    details: 'Bachelor of Technology in Computer Science · CGPA 7.0',
  },
  {
    id: 'bba-polytechnic',
    degree: 'Diploma, Civil Engineering',
    institution: 'Dr. BBA Polytechnic, Karad',
    year: '2023',
    place: 'Karad, Gujarat',
    details: 'Diploma in Civil Engineering · CGPA 6.63',
  },
]

const caseNotes: CaseNote[] = [
  {
    id: 'rozka',
    year: '2026',
    organisation: 'Rozka (Lineark Global)',
    role: 'Associate Product Management Intern',
    title: 'Launching Rozka: Your Daily Crunch',
    summary:
      'From brand naming and packaging to marketplace onboarding on Amazon, Flipkart, Blinkit, and Odoo.',
    problem:
      'Lineark Global needed to launch a new consumer healthy-seed FMCG line from scratch, moving from raw commodity supply to retail-ready SKUs across major Indian marketplaces.',
    did: [
      'Contributed to brand naming, the “Your Daily Crunch” tagline, product positioning, and packaging direction for chia and pumpkin seeds.',
      'Conducted market, competitor, and pricing research using generative AI workflows to guide SKU pricing and marketplace listings.',
      'Managed catalog onboarding and seller operations across Amazon Seller Central, Flipkart Seller Hub, and Blinkit Seller Portal.',
      'Tracked stock in Odoo Inventory and planned social content in Canva, Buffer, and Notion.',
    ],
    changed:
      'Rozka launched across multi-channel e-commerce and quick-commerce storefronts with structured inventory tracking, consistent brand messaging, and repeatable daily operations.',
    differently:
      'Standardize marketplace listing templates and image assets earlier so catalog approvals across Amazon, Flipkart, and Blinkit move in parallel.',
  },
  {
    id: 'vibedev',
    year: '2026',
    organisation: 'Selected Product Project',
    role: 'Product Strategy & GTM',
    title: 'VibeDev product strategy and GTM',
    summary:
      'Product roadmap, feature prioritization, user journeys, and go-to-market planning for an AI website and app builder.',
    problem:
      'VibeDev needed a clear product roadmap, target audience definition, and go-to-market plan in a crowded AI website and app builder category.',
    did: [
      'Conducted competitor research across AI website and app builders to identify positioning gaps.',
      'Defined target user segments and mapped core prompt-to-publish user journeys with engineering.',
      'Structured a Now, Next, and Later roadmap to sequence core builder features ahead of go-to-market launch.',
    ],
    changed:
      'Engineering and product aligned around prioritized user journeys, a clear feature scope, and a concrete go-to-market narrative.',
    differently:
      'Run structured prototype usability checks with five target builders before locking the Next phase scope.',
  },
]

const rozkaStages: Record<LaunchStage, { label: string; summary: string; artifacts: string[] }> = {
  brand: {
    label: 'Brand',
    summary: 'Defined the Rozka brand name, “Your Daily Crunch” tagline, positioning, and packaging direction.',
    artifacts: ['Brand identity', 'Tagline & positioning', 'Packaging direction'],
  },
  product: {
    label: 'Product',
    summary: 'Supported chia and pumpkin seed launches across product planning, manufacturing coordination, and SKU readiness.',
    artifacts: ['Chia & pumpkin SKUs', 'Manufacturing handoff', 'Pricing alignment'],
  },
  research: {
    label: 'Research',
    summary: 'Conducted market, competitor, and pricing research supported by generative AI workflows and documentation.',
    artifacts: ['Competitor matrix', 'Price benchmarking', 'Product documentation'],
  },
  channels: {
    label: 'Channels',
    summary: 'Managed catalog onboarding and seller operations across Amazon Seller Central, Flipkart Seller Hub, and Blinkit.',
    artifacts: ['Amazon Seller Central', 'Flipkart Seller Hub', 'Blinkit Seller Portal'],
  },
  operations: {
    label: 'Operations',
    summary: 'Tracked stock in Odoo Inventory and managed daily social scheduling with Canva, Buffer, and Notion.',
    artifacts: ['Odoo Inventory', 'Canva & Buffer', 'Notion content calendar'],
  },
}

const vibedevRoadmap: Record<RoadmapStage, { label: string; title: string; points: string[] }> = {
  now: {
    label: 'Now',
    title: 'Core user journey & audience focus',
    points: ['Prompt-to-preview builder flow', 'Primary target audience definition', 'Engineering alignment on scope'],
  },
  next: {
    label: 'Next',
    title: 'Feature prioritization & iteration',
    points: ['Competitor gap differentiation', 'Guided editing & template workflows', 'Early user feedback loops'],
  },
  later: {
    label: 'Later',
    title: 'Go-to-market rollout',
    points: ['Positioning narrative & launch assets', 'Self-serve onboarding polish', 'Community & creator distribution'],
  },
}

const offerLetters = [
  {
    id: 'apm',
    title: 'Associate Product Manager (Intern)',
    organisation: 'Lineark Global',
    term: 'January 6 – July 6, 2026',
    image: apmOfferUrl,
    alt: 'Lineark Global internship offer letter for Associate Product Manager Intern, addressed to Om Rajput',
  },
  {
    id: 'bde',
    title: 'Business Development Executive (Intern)',
    organisation: 'Lineark Global',
    term: 'January 6 – July 6, 2026',
    image: bdeOfferUrl,
    alt: 'Lineark Global internship offer letter for Business Development Executive Intern, addressed to Om Rajput',
  },
]

const skillsLine =
  'Product strategy · Discovery · Roadmaps · Requirements · Feature prioritization · Go-to-market · Prompt engineering · AI workflow design · B2B lead generation · Pricing · Marketplace operations'

const toolsLine =
  'Apollo.io · Volza · Zoho CRM · Zoho Bigin · Amazon Seller Central · Flipkart Seller Hub · Blinkit · Odoo Inventory · Canva · Buffer · Notion · Microsoft Teams · ChatGPT · Claude · Gemini · Cursor · GitHub Copilot · Higgsfield · Excel · Tableau'

const languagesLine = 'English'

const toolCategories = [
  {
    index: '01',
    title: 'B2B & CRM',
    tools: ['Apollo.io', 'Volza', 'Zoho CRM', 'Zoho Bigin', 'Microsoft Teams', 'Buffer', 'Notion'],
  },
  {
    index: '02',
    title: 'E-commerce & Ops',
    tools: ['Amazon Seller Central', 'Flipkart Seller Hub', 'Blinkit Seller Portal', 'Odoo Inventory', 'Canva'],
  },
  {
    index: '03',
    title: 'AI & Analytics',
    tools: ['ChatGPT', 'Claude', 'Gemini', 'Cursor', 'GitHub Copilot', 'Higgsfield', 'Excel', 'Google Workspace', 'Tableau'],
  },
]

function getGandhinagarTime(): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date())
  } catch {
    return '12:00'
  }
}

function CaseNoteDiagram({ id, compact = false }: { id: CaseStudyId; compact?: boolean }) {
  if (id === 'rozka') {
    return (
      <div
        aria-hidden="true"
        className={`flex aspect-[4/3] w-full flex-col justify-between overflow-hidden bg-background ${
          compact ? 'p-4 sm:p-5' : 'border border-border p-5 sm:p-6'
        }`}
      >
        <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.06em] text-muted-foreground">
          <span>01 · Rozka Launch Flow</span>
          <span className="rounded-sm border border-border bg-card px-1.5 py-0.5 text-[9px] text-foreground">
            FMCG
          </span>
        </div>

        <div className="my-auto space-y-2.5">
          <div className="grid grid-cols-2 gap-2">
            <div className="border border-border bg-card p-2.5 transition-colors group-hover:border-foreground/30">
              <p className="font-mono text-[9px] uppercase tracking-[0.05em] text-muted-foreground">Identity</p>
              <p className="mt-0.5 text-xs font-semibold text-foreground">“Your Daily Crunch”</p>
            </div>
            <div className="border border-border bg-card p-2.5 transition-colors group-hover:border-foreground/30">
              <p className="font-mono text-[9px] uppercase tracking-[0.05em] text-muted-foreground">Product SKUs</p>
              <p className="mt-0.5 text-xs font-semibold text-foreground">Chia &amp; Pumpkin Seeds</p>
            </div>
          </div>

          <div className="flex items-center justify-center font-mono text-[10px] text-muted-foreground">
            <span className="h-px flex-1 bg-border" />
            <span className="px-2">Marketplace Onboarding</span>
            <span className="h-px flex-1 bg-border" />
          </div>

          <div className="grid grid-cols-3 gap-2">
            {['Amazon', 'Flipkart', 'Blinkit'].map((channel) => (
              <div
                key={channel}
                className="border border-border bg-card px-2 py-2 text-center font-mono text-[10px] font-medium text-foreground transition-colors group-hover:border-foreground/30"
              >
                {channel}
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-border pt-2.5 font-mono text-[10px] text-muted-foreground">
          <span>Odoo Inventory</span>
          <span>Canva · Buffer · Notion</span>
        </div>
      </div>
    )
  }

  return (
    <div
      aria-hidden="true"
      className={`flex aspect-[4/3] w-full flex-col justify-between overflow-hidden bg-background ${
        compact ? 'p-4 sm:p-5' : 'border border-border p-5 sm:p-6'
      }`}
    >
      <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.06em] text-muted-foreground">
        <span>02 · VibeDev Roadmap</span>
        <span className="rounded-sm border border-border bg-card px-1.5 py-0.5 text-[9px] text-foreground">
          AI Builder
        </span>
      </div>

      <div className="my-auto space-y-3">
        <div className="flex items-center justify-between gap-1.5 border border-border bg-card px-3 py-2 font-mono text-[10px] text-foreground">
          <span>Prompt</span>
          <ArrowRight className="h-3 w-3 text-muted-foreground" />
          <span>Preview</span>
          <ArrowRight className="h-3 w-3 text-muted-foreground" />
          <span className="font-semibold">Ship</span>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {[
            { horizon: 'Now', title: 'User Journeys', active: true },
            { horizon: 'Next', title: 'Feature Scope', active: false },
            { horizon: 'Later', title: 'GTM Launch', active: false },
          ].map((col) => (
            <div
              key={col.horizon}
              className={`border p-2.5 transition-colors ${
                col.active
                  ? 'border-foreground/50 bg-card'
                  : 'border-border bg-card/70 group-hover:border-foreground/30'
              }`}
            >
              <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.05em] text-muted-foreground">
                <span>{col.horizon}</span>
                {col.active && <span className="h-1.5 w-1.5 rounded-full bg-status-open" />}
              </div>
              <p className="mt-1.5 text-[11px] font-semibold leading-snug text-foreground">{col.title}</p>
              <div className="mt-2 space-y-1">
                <span className="block h-1 w-full bg-border" />
                <span className="block h-1 w-2/3 bg-border" />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-border pt-2.5 font-mono text-[10px] text-muted-foreground">
        <span>Competitor Research</span>
        <span>Engineering Alignment</span>
      </div>
    </div>
  )
}

function CvSheetContent({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? 'space-y-4 text-[10px] leading-[1.45] sm:text-[11px]' : 'space-y-6 text-[13px] leading-[1.5]'}>
      <div className="border-b border-border pb-4">
        <h2
          className={
            compact
              ? 'font-display text-lg font-bold tracking-[-0.03em] text-foreground sm:text-xl'
              : 'font-display text-3xl font-bold tracking-[-0.03em] text-foreground'
          }
        >
          Om Rajput
        </h2>
        <p className={compact ? 'mt-0.5 text-[11px] text-secondary-ink' : 'mt-1 text-sm text-secondary-ink'}>
          Product &amp; Business Development
        </p>
        <p
          className={
            compact
              ? 'mt-1.5 flex flex-wrap gap-x-2 font-mono text-[9px] text-muted-foreground'
              : 'mt-2 flex flex-wrap gap-x-2.5 font-mono text-[11px] text-muted-foreground'
          }
        >
          <span>Gandhinagar, India</span>
          <span>·</span>
          <span>omrajput8079@gmail.com</span>
          <span>·</span>
          <span>linkedin.com/in/om-rajput</span>
          <span>·</span>
          <span>omsrajput.github.io/om-rajput-portfolio</span>
        </p>
        <p className={compact ? 'mt-2 text-[10px] text-secondary-ink' : 'mt-3 text-[13px] text-secondary-ink'}>
          Product and business development professional with experience in FMCG launches, e-commerce operations, B2B lead generation, and AI product strategy.
        </p>
      </div>

      <div>
        <h3 className={compact ? 'mb-2 font-mono text-[9px] uppercase tracking-[0.08em] text-muted-foreground' : 'mb-3 font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground'}>
          Experience
        </h3>
        <div className={compact ? 'space-y-2.5' : 'space-y-4'}>
          {experienceItems.map((item) => (
            <div key={item.id} className="cv-row">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-semibold text-foreground">
                  {item.role}, {item.organisation}
                </p>
                <p className={compact ? 'font-mono text-[9px] text-muted-foreground' : 'font-mono text-[11px] text-muted-foreground'}>
                  {item.dates} · {item.place}
                </p>
              </div>
              <ul className={compact ? 'mt-1 list-disc space-y-0.5 pl-4 text-secondary-ink' : 'mt-1.5 list-disc space-y-1 pl-4 text-secondary-ink'}>
                {item.highlights.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className={compact ? 'mb-2 font-mono text-[9px] uppercase tracking-[0.08em] text-muted-foreground' : 'mb-3 font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground'}>
          Selected Work
        </h3>
        <div className={compact ? 'space-y-1.5' : 'space-y-2.5'}>
          {caseNotes.map((note) => (
            <div key={note.id} className="cv-row flex flex-wrap items-baseline justify-between gap-2">
              <p className="font-semibold text-foreground">{note.title}</p>
              <p className={compact ? 'font-mono text-[9px] text-muted-foreground' : 'font-mono text-[11px] text-muted-foreground'}>
                {note.organisation} · {note.year}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className={compact ? 'mb-2 font-mono text-[9px] uppercase tracking-[0.08em] text-muted-foreground' : 'mb-3 font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground'}>
          Education
        </h3>
        <div className={compact ? 'space-y-1.5' : 'space-y-2'}>
          {educationItems.map((edu) => (
            <div key={edu.id} className="cv-row flex flex-wrap items-baseline justify-between gap-2">
              <p className="font-semibold text-foreground">
                {edu.degree}, {edu.institution}
              </p>
              <p className={compact ? 'font-mono text-[9px] text-muted-foreground' : 'font-mono text-[11px] text-muted-foreground'}>
                {edu.year} · {edu.place}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="cv-row space-y-1.5">
        <h3 className={compact ? 'mb-1.5 font-mono text-[9px] uppercase tracking-[0.08em] text-muted-foreground' : 'mb-2 font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground'}>
          Skills
        </h3>
        <p className="text-secondary-ink">
          <span className="font-semibold text-foreground">Skills: </span>
          {skillsLine}
        </p>
        <p className="text-secondary-ink">
          <span className="font-semibold text-foreground">Tools: </span>
          {toolsLine}
        </p>
      </div>

      <p className={compact ? 'border-t border-border pt-2 font-mono text-[9px] text-muted-foreground' : 'border-t border-border pt-3 font-mono text-[11px] text-muted-foreground'}>
        The current version of this CV is at omsrajput.github.io/om-rajput-portfolio
      </p>
    </div>
  )
}

export function PersonalPortfolio() {
  const [view, setView] = useState<ViewMode>('home')
  const [activeSection, setActiveSection] = useState<NavSection | null>(null)
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false
    return window.localStorage.getItem('present-theme') === 'dark'
  })
  const [localTime, setLocalTime] = useState<string>(() => getGandhinagarTime())
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeCaseId, setActiveCaseId] = useState<CaseStudyId | null>(null)
  const [launchStage, setLaunchStage] = useState<LaunchStage>('brand')
  const [roadmapStage, setRoadmapStage] = useState<RoadmapStage>('now')
  const [activeOfferId, setActiveOfferId] = useState<string | null>(null)
  const [messageOpen, setMessageOpen] = useState(false)
  const [privacyOpen, setPrivacyOpen] = useState(false)
  const [emailCopied, setEmailCopied] = useState(false)
  const [linkCopied, setLinkCopied] = useState(false)
  const [msgName, setMsgName] = useState('')
  const [msgEmail, setMsgEmail] = useState('')
  const [msgCompany, setMsgCompany] = useState('')
  const [msgBody, setMsgBody] = useState('')

  const prefersReducedMotion = useReducedMotion()
  const sheetSectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress: sheetProgress } = useScroll({
    target: sheetSectionRef,
    offset: ['start end', 'center center'],
  })
  const sheetScale = useTransform(sheetProgress, [0, 1], [0.88, 1])
  const sheetY = useTransform(sheetProgress, [0, 1], [48, 0])
  const sheetOpacity = useTransform(sheetProgress, [0, 0.45, 1], [0.65, 0.95, 1])
  const cropScale = useTransform(sheetProgress, [0, 1], [1.08, 1])

  const activeCase = useMemo(
    () => caseNotes.find((note) => note.id === activeCaseId) ?? null,
    [activeCaseId]
  )
  const activeOffer = useMemo(
    () => offerLetters.find((offer) => offer.id === activeOfferId) ?? null,
    [activeOfferId]
  )

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
    window.localStorage.setItem('present-theme', isDark ? 'dark' : 'light')
  }, [isDark])

  useEffect(() => {
    const timer = window.setInterval(() => {
      setLocalTime(getGandhinagarTime())
    }, 30000)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    if (view !== 'home') {
      setActiveSection('cv')
      return
    }

    const sectionMapping: Array<[string, NavSection]> = [
      ['cv-preview', 'cv'],
      ['work', 'work'],
      ['experience', 'experience'],
      ['education', 'experience'],
      ['documents', 'documents'],
      ['skills', 'contact'],
      ['contact', 'contact'],
    ]

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible.length > 0) {
          const match = sectionMapping.find(([id]) => id === visible[0].target.id)
          if (match) setActiveSection(match[1])
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.05, 0.25, 0.5] }
    )

    for (const [id] of sectionMapping) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }

    const handleTopReset = () => {
      if (window.scrollY < 180) setActiveSection(null)
    }
    window.addEventListener('scroll', handleTopReset, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', handleTopReset)
    }
  }, [view])

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace(/^#/, '')
      if (hash === 'cv') {
        setView('cv')
        setActiveCaseId(null)
        return
      }
      if (hash === 'work/rozka') {
        setView('home')
        setActiveCaseId('rozka')
        return
      }
      if (hash === 'work/vibedev') {
        setView('home')
        setActiveCaseId('vibedev')
        return
      }
      setView('home')
      setActiveCaseId(null)
      if (hash) {
        window.setTimeout(() => {
          const target = document.getElementById(hash)
          if (target) target.scrollIntoView({ behavior: 'smooth' })
        }, 60)
      }
    }

    syncFromHash()
    window.addEventListener('hashchange', syncFromHash)
    return () => window.removeEventListener('hashchange', syncFromHash)
  }, [])

  useEffect(() => {
    const hasOverlay = Boolean(activeCase || activeOffer || messageOpen || privacyOpen)
    if (!hasOverlay) return
    const previousOverflow = document.body.style.overflow
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (activeCase) {
          setActiveCaseId(null)
          if (window.location.hash.startsWith('#work/')) {
            window.history.replaceState(null, '', '#work')
          }
        }
        setActiveOfferId(null)
        setMessageOpen(false)
        setPrivacyOpen(false)
      }
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [activeCase, activeOffer, messageOpen, privacyOpen])

  const openCvView = () => {
    setActiveCaseId(null)
    setView('cv')
    setMobileMenuOpen(false)
    if (window.location.hash !== '#cv') {
      window.history.pushState(null, '', '#cv')
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const openCaseNote = (id: CaseStudyId) => {
    setView('home')
    setActiveCaseId(id)
    const nextHash = `#work/${id}`
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash)
    }
  }

  const closeCaseNote = () => {
    setActiveCaseId(null)
    if (window.location.hash.startsWith('#work/')) {
      window.history.replaceState(null, '', '#work')
    }
  }

  const copyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setLinkCopied(true)
      window.setTimeout(() => setLinkCopied(false), 1800)
    } catch {
      // Clipboard API unavailable
    }
  }

  const navigateHomeSection = (hash: string) => {
    setActiveCaseId(null)
    setView('home')
    setMobileMenuOpen(false)
    const nextHash = hash === 'top' ? '' : `#${hash}`
    if (nextHash) {
      window.history.pushState(null, '', nextHash)
    } else if (window.location.hash) {
      window.history.pushState(null, '', window.location.pathname + window.location.search)
    }
    window.setTimeout(() => {
      if (hash === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' })
        return
      }
      const target = document.getElementById(hash)
      if (target) target.scrollIntoView({ behavior: 'smooth' })
    }, 40)
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('omrajput8079@gmail.com')
      setEmailCopied(true)
      window.setTimeout(() => setEmailCopied(false), 1800)
    } catch {
      window.location.href = 'mailto:omrajput8079@gmail.com'
    }
  }

  const handlePrintCv = () => {
    if (view !== 'cv') {
      setView('cv')
      window.setTimeout(() => window.print(), 150)
    } else {
      window.print()
    }
  }

  const handleMessageSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    const subject = encodeURIComponent(
      `Portfolio message from ${msgName || 'Visitor'}${msgCompany ? ` (${msgCompany})` : ''}`
    )
    const body = encodeURIComponent(
      `Name: ${msgName}\nEmail: ${msgEmail}${msgCompany ? `\nCompany: ${msgCompany}` : ''}\n\n${msgBody}`
    )
    window.location.href = `mailto:omrajput8079@gmail.com?subject=${subject}&body=${body}`
    setMessageOpen(false)
  }

  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen bg-background text-foreground">
      <header className="no-print sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-4 px-5 sm:px-8 md:px-12">
          <button
            type="button"
            onClick={() => navigateHomeSection('top')}
            className="font-display text-base font-semibold tracking-[-0.01em] text-foreground transition-opacity hover:opacity-75"
          >
            Om Rajput
          </button>

          <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">
            {[
              { id: 'work' as const, label: 'Work', action: () => navigateHomeSection('work') },
              { id: 'experience' as const, label: 'Experience', action: () => navigateHomeSection('experience') },
              { id: 'cv' as const, label: 'CV', action: openCvView },
              { id: 'documents' as const, label: 'Proof', action: () => navigateHomeSection('documents') },
              { id: 'contact' as const, label: 'Contact', action: () => navigateHomeSection('contact') },
            ].map((item) => {
              const isActive = view === 'cv' ? item.id === 'cv' : activeSection === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={item.action}
                  className={`text-sm transition-colors hover:text-foreground ${
                    isActive
                      ? 'font-semibold text-foreground underline underline-offset-4'
                      : 'text-secondary-ink'
                  }`}
                >
                  {item.label}
                </button>
              )
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <span className="hidden items-center gap-2 rounded-full border border-border bg-card px-3 py-1 font-mono text-xs text-foreground sm:inline-flex">
              <span className="h-2 w-2 animate-pulse rounded-full bg-status-open" />
              Available now
            </span>
            <button
              type="button"
              onClick={() => setIsDark((prev) => !prev)}
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-secondary"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-card text-foreground md:hidden"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: easeOutExpo }}
            className="overflow-hidden border-t border-border bg-background px-5 md:hidden"
          >
            <div className="flex flex-col gap-3 py-4">
              <button type="button" onClick={() => navigateHomeSection('work')} className="text-left text-base text-foreground">
                Work
              </button>
              <button type="button" onClick={() => navigateHomeSection('experience')} className="text-left text-base text-foreground">
                Experience
              </button>
              <button type="button" onClick={openCvView} className="text-left text-base text-foreground">
                CV
              </button>
              <button type="button" onClick={() => navigateHomeSection('documents')} className="text-left text-base text-foreground">
                Proof
              </button>
              <button type="button" onClick={() => navigateHomeSection('contact')} className="text-left text-base text-foreground">
                Contact
              </button>
              <div className="mt-2 flex items-center justify-between border-t border-border pt-3">
                <span className="inline-flex items-center gap-2 font-mono text-xs text-foreground">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-status-open" />
                  Available now
                </span>
                <a href="mailto:omrajput8079@gmail.com" className="font-mono text-xs underline underline-offset-4">
                  omrajput8079@gmail.com
                </a>
              </div>
            </div>
          </motion.div>
        )}
        </AnimatePresence>
      </header>

      <AnimatePresence mode="wait">
      {view === 'cv' ? (
        <motion.main
          key="cv-view"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3, ease: easeOutExpo }}
          className="mx-auto max-w-[1280px] px-5 py-12 sm:px-8 md:px-12 md:py-16"
        >
          <div className="no-print mb-10 grid gap-6 md:grid-cols-[280px_1fr] md:gap-10">
            <div className="font-mono text-xs uppercase tracking-[0.06em] text-muted-foreground">CV</div>
            <div className="space-y-5">
              <p className="max-w-xl text-base leading-relaxed text-secondary-ink">
                This is my CV, built from the same data as the rest of the site, so it’s always the current version. Save it as a PDF or download the copy below.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handlePrintCv}
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                >
                  <Printer className="h-4 w-4" />
                  Save as PDF
                </button>
                <a
                  href={resumeUrl}
                  download="Om-Rajput-Resume.pdf"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
                >
                  <Download className="h-4 w-4" />
                  Download original PDF
                </a>
                <button
                  type="button"
                  onClick={copyShareLink}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
                >
                  {linkCopied ? <Check className="h-4 w-4 text-status-open" /> : <Copy className="h-4 w-4" />}
                  {linkCopied ? 'Copied CV link' : 'Copy link'}
                </button>
                <button
                  type="button"
                  onClick={() => navigateHomeSection('top')}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-sm text-secondary-ink transition-colors hover:text-foreground"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back to the site
                </button>
              </div>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-[280px_1fr] md:gap-10">
            <div className="no-print hidden md:block" />
            <article id="cv" className="print-sheet max-w-[760px] rounded-sm border border-border bg-card p-6 shadow-sm sm:p-10">
              <CvSheetContent />
            </article>
          </div>
        </motion.main>
      ) : (
        <motion.main
          key="home-view"
          id="top"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          {/* Hero */}
          <section className="border-b border-border">
            <div className="mx-auto max-w-[1280px] px-5 pb-16 pt-12 sm:px-8 md:px-12 md:pb-24 md:pt-16">
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.04, ease: easeOutExpo }}
                className="font-mono text-xs uppercase tracking-[0.06em] text-muted-foreground"
              >
                PRODUCT &amp; BUSINESS DEVELOPMENT · GANDHINAGAR, INDIA
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1, ease: easeOutExpo }}
                className="mt-4 font-display text-[clamp(3.75rem,14vw,12rem)] font-bold leading-[0.88] tracking-[-0.045em] text-foreground"
              >
                Om Rajput
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.18, ease: easeOutExpo }}
                className="mt-7 flex flex-wrap items-center gap-2 font-mono text-xs text-secondary-ink"
              >
                <span className="inline-flex items-center gap-2 font-medium text-foreground">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-status-open" />
                  Available now
                </span>
                <span>·</span>
                <span>{localTime} in Gandhinagar</span>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.24, ease: easeOutExpo }}
                className="mt-6 max-w-[760px] text-xl leading-[1.38] tracking-[-0.01em] text-foreground sm:text-2xl md:text-[26px]"
              >
                I’m a product and business development professional in Gandhinagar. I work across FMCG launches, e-commerce operations, B2B lead generation, and AI product strategy—helping bring Rozka’s healthy seed products to market and supporting Lineark Global’s export pipeline.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.3, ease: easeOutExpo }}
                className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-secondary-ink"
              >
                <a
                  href="mailto:omrajput8079@gmail.com"
                  className="underline decoration-border underline-offset-4 transition-colors hover:text-foreground hover:decoration-foreground"
                >
                  omrajput8079@gmail.com
                </a>
                <a
                  href="https://www.linkedin.com/in/om-rajput"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 underline decoration-border underline-offset-4 transition-colors hover:text-foreground hover:decoration-foreground"
                >
                  LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
                >
                  {emailCopied ? <Check className="h-3.5 w-3.5 text-status-open" /> : <Copy className="h-3.5 w-3.5" />}
                  {emailCopied ? 'Copied email' : 'Copy email'}
                </button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.36, ease: easeOutExpo }}
                className="mt-8 flex flex-wrap items-center gap-3"
              >
                <motion.button
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  onClick={openCvView}
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                >
                  Save my CV as PDF
                </motion.button>
                <motion.a
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  href={resumeUrl}
                  download="Om-Rajput-Resume.pdf"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
                >
                  <Download className="h-4 w-4" />
                  Download PDF
                </motion.a>
                <motion.a
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  href="mailto:omrajput8079@gmail.com"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-transparent px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
                >
                  Email me
                </motion.a>
              </motion.div>
            </div>
          </section>

          {/* The Sheet Section (signature Present A4 CV stage with scroll-linked crop marks) */}
          <section id="cv-preview" ref={sheetSectionRef} className="border-b border-border py-16 md:py-24">
            <div className="mx-auto grid max-w-[1280px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[320px_1fr] lg:px-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, ease: easeOutExpo }}
              >
                <p className="font-mono text-xs uppercase tracking-[0.06em] text-muted-foreground">CV</p>
                <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.1] tracking-[-0.02em] text-foreground">
                  Your CV, from the same data
                </h2>
                <p className="mt-3 text-base leading-relaxed text-secondary-ink">
                  Everything above and below prints cleanly on A4. Open the printable sheet or download the PDF directly.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <motion.button
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    type="button"
                    onClick={handlePrintCv}
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                  >
                    Save as PDF
                  </motion.button>
                  <span className="font-mono text-xs text-muted-foreground">A4 · print or PDF</span>
                </div>
              </motion.div>

              <div className="flex justify-center">
                <motion.div
                  style={prefersReducedMotion ? undefined : { scale: sheetScale, y: sheetY, opacity: sheetOpacity }}
                  whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                  transition={{ duration: 0.25, ease: easeOutExpo }}
                  onClick={openCvView}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') openCvView()
                  }}
                  aria-label="Open full CV sheet"
                  className="group relative w-full max-w-[540px] cursor-pointer p-5 sm:p-8"
                >
                  {/* Architectural crop marks */}
                  <motion.div
                    style={prefersReducedMotion ? undefined : { scale: cropScale }}
                    className="pointer-events-none absolute inset-0"
                  >
                    <span className="absolute left-0 top-0 h-5 w-5 border-l border-t border-muted-foreground/60 transition-colors group-hover:border-foreground" />
                    <span className="absolute right-0 top-0 h-5 w-5 border-r border-t border-muted-foreground/60 transition-colors group-hover:border-foreground" />
                    <span className="absolute bottom-0 left-0 h-5 w-5 border-b border-l border-muted-foreground/60 transition-colors group-hover:border-foreground" />
                    <span className="absolute bottom-0 right-0 h-5 w-5 border-b border-r border-muted-foreground/60 transition-colors group-hover:border-foreground" />
                  </motion.div>

                  <div className="relative border border-border bg-card p-6 shadow-sm transition-shadow group-hover:shadow-md sm:p-8">
                    <CvSheetContent compact />
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Selected Work */}
          <section id="work" className="border-b border-border py-16 md:py-24">
            <div className="mx-auto max-w-[1280px] px-5 sm:px-8 md:px-12">
              <div className="grid gap-4 md:grid-cols-[280px_1fr] md:gap-10">
                <p className="font-mono text-xs uppercase tracking-[0.06em] text-muted-foreground">
                  Selected work
                </p>
                <div>
                  <h2 className="font-display text-3xl font-semibold leading-[1.1] tracking-[-0.02em] text-foreground">
                    Case notes
                  </h2>
                  <p className="mt-2.5 text-base text-secondary-ink">
                    What the problem was, what I did, and what changed.
                  </p>

                  <div className="mt-10 grid gap-6 md:grid-cols-2">
                    {caseNotes.map((note, idx) => (
                      <motion.button
                        key={note.id}
                        type="button"
                        initial={{ opacity: 0, y: 22 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.45, delay: idx * 0.08, ease: easeOutExpo }}
                        whileHover={{ y: -4 }}
                        whileTap={{ scale: 0.99 }}
                        onClick={() => openCaseNote(note.id)}
                        className="group flex flex-col justify-between overflow-hidden border border-border bg-card text-left transition-colors hover:border-foreground/40"
                      >
                        <div className="w-full">
                          <div className="overflow-hidden">
                            <div className="transition-transform duration-500 group-hover:scale-[1.02]">
                              <CaseNoteDiagram id={note.id} compact />
                            </div>
                          </div>
                          <div className="p-6 pb-4">
                            <p className="font-mono text-xs text-muted-foreground">
                              {note.year} · {note.organisation}
                            </p>
                            <h3 className="mt-2.5 font-display text-xl font-semibold leading-[1.3] tracking-[-0.01em] text-foreground group-hover:underline group-hover:underline-offset-4">
                              {note.title}
                            </h3>
                            <p className="mt-2 text-sm leading-relaxed text-secondary-ink">
                              {note.summary}
                            </p>
                          </div>
                        </div>
                        <div className="mx-6 mb-6 flex items-center justify-between border-t border-border pt-4 font-mono text-xs text-muted-foreground">
                          <span>{note.role}</span>
                          <span className="inline-flex items-center gap-1 text-foreground">
                            Read case note
                            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                          </span>
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Experience */}
          <section id="experience" className="border-b border-border py-16 md:py-24">
            <div className="mx-auto max-w-[1280px] px-5 sm:px-8 md:px-12">
              <div className="grid gap-4 md:grid-cols-[280px_1fr] md:gap-10">
                <p className="font-mono text-xs uppercase tracking-[0.06em] text-muted-foreground">
                  Experience
                </p>
                <h2 className="font-display text-3xl font-semibold leading-[1.1] tracking-[-0.02em] text-foreground">
                  Where I’ve worked
                </h2>
              </div>

              <div className="mt-10 divide-y divide-border border-t border-border">
                {experienceItems.map((item, idx) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.08, ease: easeOutExpo }}
                    className="grid gap-4 py-8 md:grid-cols-[280px_1fr] md:gap-10"
                  >
                    <div className="space-y-1 font-mono text-xs text-muted-foreground">
                      <p className="text-foreground">{item.dates}</p>
                      <p>{item.place}</p>
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-semibold tracking-[-0.01em] text-foreground">
                        {item.role}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-secondary-ink">
                        {item.organisation} · {item.summary}
                      </p>
                      <ul className="mt-4 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-secondary-ink">
                        {item.highlights.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Education */}
          <section id="education" className="border-b border-border py-16 md:py-24">
            <div className="mx-auto max-w-[1280px] px-5 sm:px-8 md:px-12">
              <div className="grid gap-4 md:grid-cols-[280px_1fr] md:gap-10">
                <p className="font-mono text-xs uppercase tracking-[0.06em] text-muted-foreground">
                  Education
                </p>
                <h2 className="font-display text-3xl font-semibold leading-[1.1] tracking-[-0.02em] text-foreground">
                  Education
                </h2>
              </div>

              <div className="mt-10 divide-y divide-border border-t border-border">
                {educationItems.map((edu, idx) => (
                  <motion.div
                    key={edu.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.08, ease: easeOutExpo }}
                    className="grid gap-4 py-7 md:grid-cols-[280px_1fr] md:gap-10"
                  >
                    <div className="space-y-1 font-mono text-xs text-muted-foreground">
                      <p className="text-foreground">{edu.year}</p>
                      <p>{edu.place}</p>
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-semibold tracking-[-0.01em] text-foreground">
                        {edu.degree}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-secondary-ink">{edu.institution}</p>
                      <p className="mt-2 text-[15px] text-secondary-ink">{edu.details}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Documents / Offer Letters */}
          <section id="documents" className="border-b border-border py-16 md:py-24">
            <div className="mx-auto max-w-[1280px] px-5 sm:px-8 md:px-12">
              <div className="grid gap-4 md:grid-cols-[280px_1fr] md:gap-10">
                <p className="font-mono text-xs uppercase tracking-[0.06em] text-muted-foreground">
                  Documents
                </p>
                <div>
                  <h2 className="font-display text-3xl font-semibold leading-[1.1] tracking-[-0.02em] text-foreground">
                    Lineark Global internship offer letters
                  </h2>
                  <p className="mt-2.5 text-base text-secondary-ink">
                    Open a letter for a full preview, or download the original scan.
                  </p>
                </div>
              </div>

              <div className="mt-10 divide-y divide-border border-t border-border">
                {offerLetters.map((offer, idx) => (
                  <motion.div
                    key={offer.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.08, ease: easeOutExpo }}
                    className="grid items-center gap-4 py-7 md:grid-cols-[280px_1fr] md:gap-10"
                  >
                    <div className="space-y-1 font-mono text-xs text-muted-foreground">
                      <p className="text-foreground">{offer.term}</p>
                      <p>{offer.organisation}</p>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <FileText className="h-5 w-5 text-muted-foreground" />
                        <h3 className="font-display text-lg font-semibold text-foreground">{offer.title}</h3>
                      </div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => setActiveOfferId(offer.id)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-semibold text-foreground transition-colors hover:bg-secondary"
                        >
                          View letter
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                        <a
                          href={offer.image}
                          download={`${offer.id}-internship-offer-letter.jpeg`}
                          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-transparent px-4 py-1.5 text-xs font-semibold text-secondary-ink transition-colors hover:bg-secondary hover:text-foreground"
                        >
                          <Download className="h-3.5 w-3.5" />
                          Download
                        </a>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Skills */}
          <section id="skills" className="border-b border-border py-16 md:py-24">
            <div className="mx-auto max-w-[1280px] px-5 sm:px-8 md:px-12">
              <div className="grid gap-4 md:grid-cols-[280px_1fr] md:gap-10">
                <p className="font-mono text-xs uppercase tracking-[0.06em] text-muted-foreground">
                  Skills
                </p>
                <h2 className="font-display text-3xl font-semibold leading-[1.1] tracking-[-0.02em] text-foreground">
                  What I bring
                </h2>
              </div>

              <div className="mt-10 divide-y divide-border border-t border-border">
                <div className="grid gap-4 py-7 md:grid-cols-[280px_1fr] md:gap-10">
                  <div className="flex items-center gap-2.5 text-sm font-semibold text-foreground">
                    <Lightbulb className="h-4 w-4 text-muted-foreground" />
                    Skills
                  </div>
                  <p className="text-[15px] leading-relaxed text-secondary-ink">{skillsLine}</p>
                </div>

                <div className="grid gap-4 py-7 md:grid-cols-[280px_1fr] md:gap-10">
                  <div className="flex items-center gap-2.5 text-sm font-semibold text-foreground">
                    <Wrench className="h-4 w-4 text-muted-foreground" />
                    Tools
                  </div>
                  <div className="grid gap-4 md:grid-cols-3">
                    {toolCategories.map((category, idx) => (
                      <motion.div
                        key={category.title}
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.45, delay: idx * 0.08, ease: easeOutExpo }}
                        whileHover={{ y: -3 }}
                        className="border border-border bg-card p-4 transition-colors hover:border-foreground/30"
                      >
                        <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-muted-foreground">
                          {category.index} · {category.title}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {category.tools.map((tool) => (
                            <span
                              key={tool}
                              className="rounded-sm border border-border bg-background px-2 py-0.5 font-mono text-[11px] text-secondary-ink"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div className="grid gap-4 py-7 md:grid-cols-[280px_1fr] md:gap-10">
                  <div className="flex items-center gap-2.5 text-sm font-semibold text-foreground">
                    <Globe className="h-4 w-4 text-muted-foreground" />
                    Languages
                  </div>
                  <p className="text-[15px] leading-relaxed text-secondary-ink">{languagesLine}</p>
                </div>
              </div>
            </div>
          </section>

          {/* Contact */}
          <section id="contact" className="border-b border-border py-16 md:py-24">
            <div className="mx-auto max-w-[1280px] px-5 sm:px-8 md:px-12">
              <div className="grid gap-4 md:grid-cols-[280px_1fr] md:gap-10">
                <p className="font-mono text-xs uppercase tracking-[0.06em] text-muted-foreground">
                  Contact
                </p>
                <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                  <div>
                    <h2 className="font-display text-3xl font-semibold leading-[1.1] tracking-[-0.02em] text-foreground">
                      Say hello
                    </h2>
                    <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-base">
                      <a
                        href="mailto:omrajput8079@gmail.com"
                        className="font-semibold text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground"
                      >
                        omrajput8079@gmail.com
                      </a>
                      <a
                        href="https://www.linkedin.com/in/om-rajput"
                        target="_blank"
                        rel="noreferrer"
                        className="text-secondary-ink underline decoration-border underline-offset-4 hover:text-foreground"
                      >
                        LinkedIn
                      </a>
                      <a
                        href="tel:+917778052092"
                        className="font-mono text-sm text-secondary-ink hover:text-foreground"
                      >
                        +91 77780 52092
                      </a>
                    </div>
                    <p className="mt-2 font-mono text-xs text-muted-foreground">
                      Gandhinagar · replies in two working days
                    </p>
                  </div>

                  <motion.button
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    type="button"
                    onClick={() => setMessageOpen(true)}
                    className="inline-flex shrink-0 items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                  >
                    Write a message
                  </motion.button>
                </div>
              </div>
            </div>
          </section>
        </motion.main>
      )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="no-print py-12">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 md:px-12">
          <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-start">
            <div>
              <p className="font-display text-lg font-semibold text-foreground">Om Rajput</p>
              <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-secondary-ink">
                <a href="mailto:omrajput8079@gmail.com" className="underline underline-offset-4 hover:text-foreground">
                  omrajput8079@gmail.com
                </a>
                <a
                  href="https://www.linkedin.com/in/om-rajput"
                  target="_blank"
                  rel="noreferrer"
                  className="underline underline-offset-4 hover:text-foreground"
                >
                  LinkedIn
                </a>
              </div>
            </div>

            <div className="flex flex-col items-start gap-2 sm:items-end">
              <button
                type="button"
                onClick={openCvView}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground hover:opacity-75"
              >
                Save my CV as PDF
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setPrivacyOpen(true)}
                className="text-sm text-secondary-ink underline underline-offset-4 hover:text-foreground"
              >
                Privacy
              </button>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6 font-mono text-xs text-muted-foreground">
            <span>© 2026 Om Rajput</span>
            <span>{localTime} in Gandhinagar</span>
          </div>
        </div>
      </footer>

      {/* Case Note Modal */}
      <AnimatePresence>
      {activeCase && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onClick={closeCaseNote}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.25, ease: easeOutExpo }}
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-border bg-card p-6 text-foreground shadow-xl sm:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-border pb-5">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.06em] text-muted-foreground">
                  Case Note · {activeCase.organisation} · {activeCase.year}
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold leading-tight tracking-[-0.02em] sm:text-3xl">
                  {activeCase.title}
                </h2>
                <p className="mt-2 text-base text-secondary-ink">{activeCase.summary}</p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={copyShareLink}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 font-mono text-xs text-foreground transition-colors hover:bg-secondary"
                >
                  {linkCopied ? <Check className="h-3.5 w-3.5 text-status-open" /> : <Copy className="h-3.5 w-3.5" />}
                  {linkCopied ? 'Copied' : 'Copy link'}
                </button>
                <button
                  type="button"
                  onClick={closeCaseNote}
                  aria-label="Close case note"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border hover:bg-secondary"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="mt-6 space-y-6 text-[15px] leading-relaxed">
              <CaseNoteDiagram id={activeCase.id} />

              <div>
                <h3 className="font-display text-lg font-semibold text-foreground">The problem</h3>
                <p className="mt-1.5 text-secondary-ink">{activeCase.problem}</p>
              </div>

              <div>
                <h3 className="font-display text-lg font-semibold text-foreground">What I did</h3>
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-secondary-ink">
                  {activeCase.did.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              {activeCase.id === 'rozka' && (
                <div className="border border-border bg-background p-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-muted-foreground">
                    Launch stages
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {(Object.keys(rozkaStages) as LaunchStage[]).map((stageKey) => (
                      <button
                        key={stageKey}
                        type="button"
                        onClick={() => setLaunchStage(stageKey)}
                        className={`rounded-full px-3 py-1 font-mono text-xs transition-colors ${
                          launchStage === stageKey
                            ? 'bg-primary text-primary-foreground'
                            : 'border border-border bg-card text-secondary-ink hover:text-foreground'
                        }`}
                      >
                        {rozkaStages[stageKey].label}
                      </button>
                    ))}
                  </div>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={launchStage}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.2, ease: easeOutExpo }}
                    >
                      <p className="mt-3 text-sm text-foreground">{rozkaStages[launchStage].summary}</p>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {rozkaStages[launchStage].artifacts.map((artifact) => (
                          <span key={artifact} className="rounded-sm border border-border bg-card px-2 py-0.5 font-mono text-[11px] text-secondary-ink">
                            {artifact}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              )}

              {activeCase.id === 'vibedev' && (
                <div className="border border-border bg-background p-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-muted-foreground">
                    Strategy roadmap
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {(Object.keys(vibedevRoadmap) as RoadmapStage[]).map((stageKey) => (
                      <button
                        key={stageKey}
                        type="button"
                        onClick={() => setRoadmapStage(stageKey)}
                        className={`rounded-full px-3 py-1 font-mono text-xs transition-colors ${
                          roadmapStage === stageKey
                            ? 'bg-primary text-primary-foreground'
                            : 'border border-border bg-card text-secondary-ink hover:text-foreground'
                        }`}
                      >
                        {vibedevRoadmap[stageKey].label}
                      </button>
                    ))}
                  </div>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={roadmapStage}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.2, ease: easeOutExpo }}
                    >
                      <p className="mt-3 text-sm font-semibold text-foreground">{vibedevRoadmap[roadmapStage].title}</p>
                      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-secondary-ink">
                        {vibedevRoadmap[roadmapStage].points.map((pt) => (
                          <li key={pt}>{pt}</li>
                        ))}
                      </ul>
                    </motion.div>
                  </AnimatePresence>
                </div>
              )}

              <div>
                <h3 className="font-display text-lg font-semibold text-foreground">What changed</h3>
                <p className="mt-1.5 text-secondary-ink">{activeCase.changed}</p>
              </div>

              <div>
                <h3 className="font-display text-lg font-semibold text-foreground">What I’d do differently</h3>
                <p className="mt-1.5 text-secondary-ink">{activeCase.differently}</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
      </AnimatePresence>

      {/* Offer Letter Modal */}
      <AnimatePresence>
      {activeOffer && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => setActiveOfferId(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.25, ease: easeOutExpo }}
            className="max-h-[92vh] w-full max-w-2xl overflow-y-auto border border-border bg-card p-5 text-foreground shadow-xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
              <div>
                <p className="font-mono text-xs text-muted-foreground">
                  {activeOffer.organisation} · {activeOffer.term}
                </p>
                <h2 className="mt-1 font-display text-lg font-semibold">{activeOffer.title}</h2>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={activeOffer.image}
                  download={`${activeOffer.id}-internship-offer-letter.jpeg`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1 text-xs font-semibold hover:bg-secondary"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download
                </a>
                <button
                  type="button"
                  onClick={() => setActiveOfferId(null)}
                  aria-label="Close offer letter"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border hover:bg-secondary"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="mt-4 flex justify-center bg-background p-2">
              <img
                src={activeOffer.image}
                alt={activeOffer.alt}
                className="max-h-[72vh] w-auto object-contain"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
      </AnimatePresence>

      {/* Write a Message Modal */}
      <AnimatePresence>
      {messageOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onClick={() => setMessageOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.25, ease: easeOutExpo }}
            className="w-full max-w-lg border border-border bg-card p-6 text-foreground shadow-xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-border pb-4">
              <h2 className="font-display text-xl font-semibold">Write a message</h2>
              <button
                type="button"
                onClick={() => setMessageOpen(false)}
                aria-label="Close message dialog"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border hover:bg-secondary"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-3 text-sm text-secondary-ink">
              I reply within two working days. If it’s about a role, a link to the job ad helps.
            </p>
            <form onSubmit={handleMessageSubmit} className="mt-5 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block space-y-1.5 text-xs font-medium text-secondary-ink">
                  <span>Name</span>
                  <input
                    type="text"
                    required
                    value={msgName}
                    onChange={(e) => setMsgName(e.target.value)}
                    placeholder="Your name"
                    className="w-full border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-foreground focus:outline-none"
                  />
                </label>
                <label className="block space-y-1.5 text-xs font-medium text-secondary-ink">
                  <span>Email</span>
                  <input
                    type="email"
                    required
                    value={msgEmail}
                    onChange={(e) => setMsgEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-foreground focus:outline-none"
                  />
                </label>
              </div>
              <label className="block space-y-1.5 text-xs font-medium text-secondary-ink">
                <span>Company (optional)</span>
                <input
                  type="text"
                  value={msgCompany}
                  onChange={(e) => setMsgCompany(e.target.value)}
                  placeholder="Company name"
                  className="w-full border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-foreground focus:outline-none"
                />
              </label>
              <label className="block space-y-1.5 text-xs font-medium text-secondary-ink">
                <span>Message</span>
                <textarea
                  required
                  rows={4}
                  value={msgBody}
                  onChange={(e) => setMsgBody(e.target.value)}
                  placeholder="Tell me about the role or project..."
                  className="w-full border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-foreground focus:outline-none"
                />
              </label>
              <p className="font-mono text-[11px] text-muted-foreground">
                Opens your email client addressed to omrajput8079@gmail.com.
              </p>
              <button
                type="submit"
                className="w-full rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                Send message
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
      </AnimatePresence>

      {/* Privacy Modal */}
      <AnimatePresence>
      {privacyOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onClick={() => setPrivacyOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.25, ease: easeOutExpo }}
            className="w-full max-w-lg border border-border bg-card p-6 text-foreground shadow-xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-border pb-4">
              <h2 className="font-display text-xl font-semibold">Privacy</h2>
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                aria-label="Close privacy notice"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border hover:bg-secondary"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-secondary-ink">
              <div>
                <h3 className="font-semibold text-foreground">Who I am</h3>
                <p>This is the personal website of Om Rajput, Gandhinagar, India. Email: omrajput8079@gmail.com.</p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground">What I collect</h3>
                <p>This static portfolio uses no analytics or advertising cookies. If you email me, I use your details only to reply to you.</p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Your rights</h3>
                <p>You can email omrajput8079@gmail.com at any time to request correction or deletion of correspondence.</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
      </AnimatePresence>
    </div>
    </MotionConfig>
  )
}
