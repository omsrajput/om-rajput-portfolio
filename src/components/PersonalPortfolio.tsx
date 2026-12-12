import { useEffect, useState } from 'react'
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Phone,
  ShoppingBag,
  Sparkles,
  X,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import resumeAsset from '@/assets/om-rajput-resume.pdf.asset.json'
import apmOfferAsset from '@/assets/lineark-apm-offer-letter.jpeg.asset.json'
import bdeOfferAsset from '@/assets/lineark-bde-offer-letter.jpeg.asset.json'

type RoleLens = 'product' | 'commerce' | 'growth'
type LaunchStage = 'brand' | 'product' | 'research' | 'channels' | 'operations'
type RoadmapStage = 'now' | 'next' | 'later'

const lensInfo: Record<RoleLens, { label: string; title: string; summary: string; target: string; action: string }> = {
  product: {
    label: 'Product',
    title: 'Product strategy & AI',
    summary: 'Roadmaps, feature choices, and user journeys with engineering.',
    target: '#vibedev',
    action: 'Explore VibeDev',
  },
  commerce: {
    label: 'E-commerce',
    title: 'Brand & marketplace operations',
    summary: 'Rozka launch planning, marketplace setup, and inventory.',
    target: '#rozka',
    action: 'Explore the Rozka launch',
  },
  growth: {
    label: 'B2B / Growth',
    title: 'Research-led business development',
    summary: 'Buyer research and CRM follow-through for Lineark Global.',
    target: '#lineark',
    action: 'See Lineark experience',
  },
}

const lensOrder: RoleLens[] = ['product', 'commerce', 'growth']

const launchStages: Record<LaunchStage, { number: string; label: string; title: string; description: string; proof: string[] }> = {
  brand: {
    number: '01',
    label: 'Brand',
    title: 'Give the product a point of view',
    description: 'Contributed to Rozka’s identity: the name, “Your Daily Crunch” tagline, product positioning, packaging direction, and marketplace content.',
    proof: ['Brand identity', 'Product positioning', 'Packaging direction'],
  },
  product: {
    number: '02',
    label: 'Product',
    title: 'Prepare chia and pumpkin seed products',
    description: 'Supported product planning, manufacturing, packaging, pricing research, and go-to-market preparation for the launch.',
    proof: ['Chia seeds', 'Pumpkin seeds', 'Launch preparation'],
  },
  research: {
    number: '03',
    label: 'Research',
    title: 'Use market context to shape decisions',
    description: 'Conducted market, competitor, and pricing research, with generative AI tools supporting research and product documentation.',
    proof: ['Market research', 'Competitor review', 'Pricing research'],
  },
  channels: {
    number: '04',
    label: 'Channels',
    title: 'Bring the catalog to marketplaces',
    description: 'Managed catalog onboarding and seller operations across Amazon Seller Central, Flipkart Seller Hub, and Blinkit.',
    proof: ['Amazon Seller Central', 'Flipkart Seller Hub', 'Blinkit'],
  },
  operations: {
    number: '05',
    label: 'Operations',
    title: 'Keep the day-to-day moving',
    description: 'Tracked stock in Odoo Inventory, managed social channels, created visuals in Canva, and planned posts with Buffer and Notion.',
    proof: ['Odoo Inventory', 'Canva', 'Buffer & Notion'],
  },
}

const launchOrder: LaunchStage[] = ['brand', 'product', 'research', 'channels', 'operations']

const roadmapStages: Record<RoadmapStage, { label: string; title: string; description: string; work: string[] }> = {
  now: {
    label: 'Now',
    title: 'Set product direction',
    description: 'Co-led product strategy and go-to-market for an AI website and app builder, defining its roadmap and feature priorities.',
    work: ['Roadmap definition', 'Feature prioritization'],
  },
  next: {
    label: 'Next',
    title: 'Connect audience to journeys',
    description: 'Worked with engineering on target audiences and user journeys so product decisions connected to how people build.',
    work: ['Target audience', 'User journeys with engineering'],
  },
  later: {
    label: 'Later',
    title: 'Carry insight into go-to-market',
    description: 'Used competitor research to support product strategy and go-to-market planning.',
    work: ['Competitor research', 'GTM planning'],
  },
}

const roadmapOrder: RoadmapStage[] = ['now', 'next', 'later']

const offerLetters = [
  {
    id: 'apm',
    title: 'Associate Product Manager (Intern)',
    term: 'January 6 – July 6, 2026',
    image: apmOfferAsset.url,
    alt: 'Lineark Global internship offer letter for Associate Product Manager Intern, addressed to Om Rajput',
  },
  {
    id: 'bde',
    title: 'Business Development Executive (Intern)',
    term: 'January 6 – July 6, 2026',
    image: bdeOfferAsset.url,
    alt: 'Lineark Global internship offer letter for Business Development Executive Intern, addressed to Om Rajput',
  },
]

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Work', href: '#work' },
  { label: 'Toolkit', href: '#toolkit' },
  { label: 'Proof', href: '#documents' },
  { label: 'Contact', href: '#contact' },
]

const skillGroups = [
  {
    title: 'Product & AI',
    skills: ['Product strategy', 'Discovery', 'Roadmaps', 'Requirements', 'Feature prioritization', 'Product lifecycle', 'Launch & GTM', 'Prompt engineering', 'LLM fundamentals', 'AI workflow design'],
  },
  {
    title: 'Business & operations',
    skills: ['B2B lead generation', 'Prospect research', 'Market & competitor analysis', 'Pricing', 'CRM workflows', 'Marketplace onboarding', 'Catalog management', 'Inventory coordination', 'Content planning'],
  },
  {
    title: 'Tools',
    skills: ['Apollo.io', 'Volza', 'Zoho CRM', 'Zoho Bigin', 'Amazon Seller Central', 'Flipkart Seller Hub', 'Blinkit', 'Odoo', 'Canva', 'Buffer', 'Notion', 'ChatGPT', 'Claude', 'Gemini', 'Cursor', 'GitHub Copilot', 'Higgsfield', 'Excel', 'Tableau'],
  },
]

function SectionHeading({
  number,
  eyebrow,
  title,
  description,
}: {
  number: string
  eyebrow: string
  title: string
  description?: string
}) {
  return (
    <div className="mb-10 grid gap-4 md:grid-cols-[minmax(8rem,0.35fr)_minmax(0,0.65fr)] md:gap-8">
      <div className="flex items-center gap-3 font-mono text-xs text-muted-foreground">
        <span className="text-portfolio-coral">{number}</span>
        <span>{eyebrow}</span>
      </div>
      <div>
        <h2 className="font-display text-3xl font-semibold leading-tight sm:text-4xl">{title}</h2>
        {description && <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">{description}</p>}
      </div>
    </div>
  )
}

export function PersonalPortfolio() {
  const [lens, setLens] = useState<RoleLens>('product')
  const [launchStage, setLaunchStage] = useState<LaunchStage>('brand')
  const [roadmapStage, setRoadmapStage] = useState<RoadmapStage>('now')
  const [openOfferId, setOpenOfferId] = useState<string | null>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [emailCopied, setEmailCopied] = useState(false)
  const activeOffer = offerLetters.find((offer) => offer.id === openOfferId) ?? null
  const activeLens = lensInfo[lens]
  const activeLaunch = launchStages[launchStage]
  const activeRoadmap = roadmapStages[roadmapStage]

  useEffect(() => {
    if (!activeOffer) return

    const previousOverflow = document.body.style.overflow
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenOfferId(null)
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', closeOnEscape)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [activeOffer])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('omrajput8079@gmail.com')
      setEmailCopied(true)
      window.setTimeout(() => setEmailCopied(false), 1800)
    } catch {
      window.location.href = 'mailto:omrajput8079@gmail.com'
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-background focus:px-4 focus:py-3 focus:text-foreground">
        Skip to content
      </a>

      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-8">
          <a href="#top" className="flex shrink-0 items-center gap-2" aria-label="Om Rajput, back to top">
            <img src={`${import.meta.env.BASE_URL}favicon.png`} alt="" className="h-8 w-8 object-contain" />
            <span className="font-display text-sm font-bold">OM RAJPUT</span>
          </a>

          <nav aria-label="Main navigation" className="hidden items-center gap-5 lg:flex">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button asChild variant="outline" className="hidden rounded-sm sm:inline-flex">
              <a href={resumeAsset.url} download="Om-Rajput-Resume.pdf" aria-label="Download Om Rajput's résumé">
                <Download aria-hidden="true" />
                <span>Résumé</span>
              </a>
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="rounded-sm lg:hidden"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((isOpen) => !isOpen)}
            >
              {mobileMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </Button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav aria-label="Mobile navigation" className="grid gap-1 border-t border-border px-4 py-3 lg:hidden">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="py-2 text-sm text-muted-foreground hover:text-foreground"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a href={resumeAsset.url} download="Om-Rajput-Resume.pdf" className="py-2 text-sm font-semibold text-foreground" onClick={() => setMobileMenuOpen(false)}>
              Download résumé
            </a>
          </nav>
        )}
      </header>

      <main id="main-content" className="pb-24">
        <section id="top" className="portfolio-hero border-b border-border">
          <div className="portfolio-hero-inner mx-auto grid max-w-7xl items-center gap-5 px-4 py-5 sm:px-8 md:grid-cols-[minmax(0,1.2fr)_minmax(17rem,0.8fr)] md:gap-10 md:py-7">
            <div className="flex flex-col justify-center">
              <p className="mb-4 flex items-center gap-2 font-mono text-xs text-muted-foreground">
                <span className="h-2 w-2 rounded-full bg-portfolio-teal" />
                PRODUCT · OPERATIONS · GO-TO-MARKET
              </p>
              <h1 className="font-display text-5xl font-bold leading-none sm:text-6xl xl:text-7xl">
                Om Rajput<span className="text-portfolio-coral">.</span>
              </h1>
              <p className="mt-4 max-w-xl font-display text-xl font-medium leading-snug sm:text-2xl">
                Product &amp; business development.
              </p>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                Work across FMCG launches, e-commerce operations, AI product work, and B2B growth.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4 text-portfolio-teal" aria-hidden="true" />Gandhinagar, Gujarat, India</span>
                <a className="inline-flex items-center gap-2 transition-colors hover:text-foreground" href="https://www.linkedin.com/in/om-rajput" target="_blank" rel="noreferrer">
                  <Linkedin className="h-4 w-4 text-portfolio-violet" aria-hidden="true" />LinkedIn<ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild className="rounded-sm bg-portfolio-coral text-foreground hover:bg-portfolio-coral/90">
                  <a href="#work">Selected work<ArrowDownRight aria-hidden="true" /></a>
                </Button>
                <Button asChild variant="outline" className="rounded-sm">
                  <a href={resumeAsset.url} download="Om-Rajput-Resume.pdf"><Download aria-hidden="true" />Résumé</a>
                </Button>
              </div>
            </div>

            <aside className="flex flex-col justify-center border-t border-border pt-4 md:border-l md:border-t-0 md:py-4 md:pl-8">
              <div className="mb-4 flex items-center justify-between">
                <p className="font-mono text-xs text-muted-foreground">CHOOSE A ROLE LENS</p>
                <img src={`${import.meta.env.BASE_URL}favicon.png`} alt="" className="hidden h-12 w-12 object-contain sm:block" />
              </div>
              <div role="group" aria-label="View portfolio by role" className="flex gap-1.5">
                {lensOrder.map((key) => (
                  <Button
                    key={key}
                    type="button"
                    variant={lens === key ? 'default' : 'outline'}
                    aria-pressed={lens === key}
                    className={`h-9 flex-1 rounded-sm px-2 text-xs ${lens === key ? 'bg-foreground text-background hover:bg-foreground/90' : ''}`}
                    onClick={() => setLens(key)}
                  >
                    {lensInfo[key].label}
                  </Button>
                ))}
              </div>
              <div className="mt-3 min-h-0 border-l-2 border-portfolio-coral pl-4 md:min-h-28">
                <p className="font-mono text-xs text-muted-foreground">CURRENT FOCUS</p>
                <h2 className="mt-1 font-display text-lg font-semibold">{activeLens.title}</h2>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{activeLens.summary}</p>
                <a href={activeLens.target} className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-portfolio-violet">
                  {activeLens.action}<ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </aside>
          </div>
        </section>

        <section aria-label="Portfolio focus areas" className="border-b border-border">
          <div className="mx-auto grid max-w-7xl grid-cols-3 gap-2 px-4 py-6 sm:gap-5 sm:px-8">
            {[
              { number: '01', label: 'Product direction', value: 'Roadmaps · discovery · GTM', color: 'text-portfolio-coral' },
              { number: '02', label: 'FMCG & e-commerce', value: 'Launch · marketplace · operations', color: 'text-portfolio-violet' },
              { number: '03', label: 'B2B development', value: 'Buyer research · CRM workflows', color: 'text-portfolio-teal' },
            ].map((item) => (
              <div key={item.number} className="flex items-start gap-3">
                <span className={`font-mono text-xs ${item.color}`}>{item.number}</span>
                <div>
                  <p className="text-sm font-semibold">{item.label}</p>
                  <p className="mt-1 hidden text-xs text-muted-foreground sm:block">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="about" className="scroll-mt-24 border-b border-border py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <SectionHeading
              number="01"
              eyebrow="ABOUT"
              title="Product thinking, close to the work."
              description="I work across product strategy, launches, marketplace operations, and business development. My experience ranges from supporting Rozka’s chia and pumpkin seed launch to building research and follow-up workflows for Lineark Global."
            />
            <div className="grid gap-6 border-t border-border pt-6 sm:grid-cols-3">
              <p className="text-sm leading-relaxed text-muted-foreground">Computer Science foundation with a practical interest in how products get planned, positioned, launched, and operated.</p>
              <p className="text-sm leading-relaxed text-muted-foreground">Comfortable connecting product, operations, marketing, and engineering through clear research and organized execution.</p>
              <p className="text-sm leading-relaxed text-muted-foreground">Based in Gandhinagar, India; open to product, growth, and business development opportunities.</p>
            </div>
          </div>
        </section>

        <section id="experience" className="scroll-mt-24 border-b border-border py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <SectionHeading
              number="02"
              eyebrow="EXPERIENCE"
              title="Where the work happened."
              description="Hands-on contributions across early product work, launch preparation, marketplace operations, and international B2B prospecting."
            />

            <article id="lineark" className="scroll-mt-24 grid gap-5 border-t border-border py-7 md:grid-cols-[minmax(12rem,0.36fr)_minmax(0,0.64fr)] md:gap-10">
              <div>
                <p className="font-mono text-xs text-portfolio-teal">JAN – JUL 2026 · INTERNSHIP</p>
                <h3 className="mt-2 font-display text-xl font-semibold">Business Development Executive</h3>
                <p className="mt-1 text-sm text-muted-foreground">LINEARK GLOBAL</p>
                <p className="mt-3 text-xs text-muted-foreground">Seeds &amp; spices import–export</p>
              </div>
              <div>
                <ul className="space-y-3 text-sm leading-relaxed text-muted-foreground">
                  <li className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-portfolio-teal" />Researched prospective buyers with Apollo.io and Volza to support the seeds and spices business.</li>
                  <li className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-portfolio-teal" />Organized lead records and sales follow-up workflows in Zoho CRM and Zoho Bigin, coordinating prospect activity with Microsoft Teams.</li>
                </ul>
                <div className="mt-4 flex flex-wrap gap-2">
                  {['Apollo.io', 'Volza', 'Zoho CRM', 'Zoho Bigin', 'Microsoft Teams'].map((tool) => <span key={tool} className="border border-border px-2 py-1 text-xs text-muted-foreground">{tool}</span>)}
                </div>
              </div>
            </article>

            <article className="grid gap-5 border-t border-border py-7 md:grid-cols-[minmax(12rem,0.36fr)_minmax(0,0.64fr)] md:gap-10">
              <div>
                <p className="font-mono text-xs text-portfolio-violet">PRODUCT LAUNCH &amp; OPERATIONS</p>
                <h3 className="mt-2 font-display text-xl font-semibold">Associate Product Management Intern</h3>
                <p className="mt-1 text-sm text-muted-foreground">ROZKA · HEALTHY SEED BRAND</p>
              </div>
              <div>
                <ul className="space-y-3 text-sm leading-relaxed text-muted-foreground">
                  <li className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-portfolio-violet" />Supported product planning, manufacturing, branding, packaging, pricing, and go-to-market preparation for chia and pumpkin seed products.</li>
                  <li className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-portfolio-violet" />Managed marketplace catalog onboarding and seller operations across Amazon, Flipkart, and Blinkit; tracked stock in Odoo Inventory.</li>
                  <li className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-portfolio-violet" />Supported daily operations and social media with Canva, Buffer, and Notion.</li>
                </ul>
              </div>
            </article>
          </div>
        </section>

        <section id="work" className="scroll-mt-24 border-b border-border py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <SectionHeading
              number="03"
              eyebrow="SELECTED WORK"
              title="A launch, and a product strategy."
              description="Two different kinds of product work: supporting a consumer brand launch from the inside, and shaping strategy for an AI product."
            />

            <article id="rozka" className="scroll-mt-24 border-y border-border py-8 sm:py-10">
              <div className="mb-7 grid gap-4 md:grid-cols-[minmax(12rem,0.36fr)_minmax(0,0.64fr)] md:gap-10">
                <div>
                  <p className="font-mono text-xs text-portfolio-violet">CASE STUDY 01 · FMCG</p>
                  <h3 className="mt-2 font-display text-3xl font-semibold">Rozka</h3>
                  <p className="mt-1 text-sm text-muted-foreground">“Your Daily Crunch”</p>
                </div>
                <div>
                  <p className="text-base leading-relaxed text-muted-foreground">A launch playbook for chia and pumpkin seed products. My role supported work from product planning and brand identity through marketplace onboarding and day-to-day operations.</p>
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-[minmax(12rem,0.32fr)_minmax(0,0.68fr)] sm:gap-10">
                <div role="group" aria-label="Rozka launch stages" className="grid grid-cols-2 gap-2 sm:flex sm:flex-col">
                  {launchOrder.map((stageId) => {
                    const stage = launchStages[stageId]
                    const selected = stageId === launchStage
                    return (
                      <Button
                        key={stageId}
                        type="button"
                        variant={selected ? 'default' : 'outline'}
                        aria-pressed={selected}
                        className={`justify-start rounded-sm px-3 text-left ${selected ? 'bg-foreground text-background hover:bg-foreground/90' : ''} ${stageId === 'operations' ? 'col-span-2 sm:col-span-1' : ''}`}
                        onClick={() => setLaunchStage(stageId)}
                      >
                        <span className="font-mono text-xs opacity-70">{stage.number}</span>
                        <span>{stage.label}</span>
                      </Button>
                    )
                  })}
                </div>
                <div className="min-h-56 border-l-2 border-portfolio-violet pl-5 sm:pl-7" aria-live="polite">
                  <p className="font-mono text-xs text-muted-foreground">{activeLaunch.number} / 05 · {activeLaunch.label.toUpperCase()}</p>
                  <h4 className="mt-3 font-display text-2xl font-semibold">{activeLaunch.title}</h4>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">{activeLaunch.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {activeLaunch.proof.map((item) => <span key={item} className="border border-border px-2.5 py-1 text-xs text-foreground">{item}</span>)}
                  </div>
                </div>
              </div>
            </article>

            <article id="vibedev" className="scroll-mt-24 grid gap-8 border-b border-border py-9 sm:py-10 md:grid-cols-[minmax(12rem,0.36fr)_minmax(0,0.64fr)] md:gap-10">
              <div>
                <p className="font-mono text-xs text-portfolio-coral">CASE STUDY 02 · AI PRODUCT</p>
                <h3 className="mt-2 font-display text-3xl font-semibold">VibeDev</h3>
                <p className="mt-2 text-sm text-muted-foreground">AI website &amp; app builder</p>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">Co-led product strategy and go-to-market. Defined the roadmap, feature priorities, target audience, and user journeys with engineering; conducted competitor research.</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {['Product strategy', 'Feature prioritization', 'GTM'].map((item) => <span key={item} className="border border-border px-2 py-1 text-xs text-muted-foreground">{item}</span>)}
                </div>
              </div>

              <div>
                <div className="mb-3 flex items-center justify-between gap-4">
                  <p className="font-mono text-xs text-muted-foreground">STRATEGY MAP</p>
                  <p className="text-xs text-muted-foreground">Portfolio framing, not a release schedule</p>
                </div>
                <div role="group" aria-label="VibeDev strategy stages" className="grid grid-cols-3 gap-2">
                  {roadmapOrder.map((stageId) => (
                    <Button
                      key={stageId}
                      type="button"
                      variant={roadmapStage === stageId ? 'default' : 'outline'}
                      aria-pressed={roadmapStage === stageId}
                      className={`rounded-sm ${roadmapStage === stageId ? 'bg-portfolio-coral text-foreground hover:bg-portfolio-coral/90' : ''}`}
                      onClick={() => setRoadmapStage(stageId)}
                    >
                      {roadmapStages[stageId].label}
                    </Button>
                  ))}
                </div>
                <div className="mt-3 border border-border p-5 sm:p-6" aria-live="polite">
                  <p className="font-mono text-xs text-portfolio-coral">{roadmapStages[roadmapStage].label.toUpperCase()}</p>
                  <h4 className="mt-2 font-display text-xl font-semibold">{activeRoadmap.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{activeRoadmap.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {activeRoadmap.work.map((item) => <span key={item} className="bg-secondary px-2.5 py-1 text-xs text-secondary-foreground">{item}</span>)}
                  </div>
                </div>
                <div className="mt-5 border-t border-border pt-4">
                  <p className="font-mono text-xs text-muted-foreground">AUDIENCE QUESTIONS TO EXPLORE</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {['Creators', 'Solopreneurs', 'Developers'].map((audience) => <span key={audience} className="border border-portfolio-teal px-2.5 py-1 text-xs">{audience}</span>)}
                  </div>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section id="toolkit" className="scroll-mt-24 border-b border-border py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <SectionHeading
              number="04"
              eyebrow="AI & TOOLKIT"
              title="Tools are useful when they move the work forward."
              description="Generative AI has supported research and product documentation; the rest of the toolkit spans product work, commerce operations, content, and analysis."
            />

            <div className="grid gap-5 border-y border-border py-6 md:grid-cols-3 md:gap-8">
              <article>
                <p className="font-mono text-xs text-portfolio-coral">01 · RESEARCH &amp; DOCS</p>
                <h3 className="mt-2 font-display text-lg font-semibold">Faster first drafts</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Used generative AI tools to support market, competitor, and pricing research, plus product documentation.</p>
                <p className="mt-3 text-xs text-foreground">ChatGPT · Claude · Gemini</p>
              </article>
              <article className="border-t border-border pt-5 md:border-l md:border-t-0 md:pt-0 md:pl-7">
                <p className="font-mono text-xs text-portfolio-violet">02 · VISUAL CONCEPTS</p>
                <h3 className="mt-2 font-display text-lg font-semibold">AI video generation</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Higgsfield is part of my toolkit for AI-generated video concepts and visual exploration.</p>
                <p className="mt-3 text-xs text-foreground">Higgsfield · Canva</p>
              </article>
              <article className="border-t border-border pt-5 md:border-l md:border-t-0 md:pt-0 md:pl-7">
                <p className="font-mono text-xs text-portfolio-teal">03 · PRODUCT &amp; ANALYSIS</p>
                <h3 className="mt-2 font-display text-lg font-semibold">Build-aware collaboration</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">A Computer Science background pairs with product collaboration, documentation, and analytical tools.</p>
                <p className="mt-3 text-xs text-foreground">Cursor · GitHub Copilot · Excel · Tableau</p>
              </article>
            </div>

            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {skillGroups.map((group, index) => (
                <div key={group.title} className={index > 0 ? 'border-t border-border pt-5 md:border-l md:border-t-0 md:pt-0 md:pl-7' : ''}>
                  <h3 className="font-display text-lg font-semibold">{group.title}</h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.skills.map((skill) => <span key={skill} className="border border-border px-2.5 py-1 text-xs text-muted-foreground">{skill}</span>)}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-border pt-5 text-sm text-muted-foreground">
              <Sparkles className="h-4 w-4 text-portfolio-violet" aria-hidden="true" />
              <span>Collaboration strengths:</span>
              <span className="text-foreground">communication</span>
              <span>·</span><span className="text-foreground">ownership</span>
              <span>·</span><span className="text-foreground">adaptability</span>
              <span>·</span><span className="text-foreground">problem-solving</span>
            </div>
          </div>
        </section>

        <section id="education" className="scroll-mt-24 border-b border-border py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <SectionHeading number="05" eyebrow="EDUCATION" title="A technical foundation, a practical path." />
            <div className="grid gap-0 border-y border-border md:grid-cols-2">
              <article className="py-6 md:pr-8">
                <p className="font-mono text-xs text-portfolio-coral">JUNE 2026</p>
                <h3 className="mt-2 font-display text-xl font-semibold">Bachelor of Technology</h3>
                <p className="mt-1 text-sm text-muted-foreground">Computer Science · Indrashil University</p>
                <p className="mt-3 text-sm">CGPA 7.0</p>
              </article>
              <article className="border-t border-border py-6 md:border-l md:border-t-0 md:pl-8">
                <p className="font-mono text-xs text-portfolio-violet">2023</p>
                <h3 className="mt-2 font-display text-xl font-semibold">Diploma</h3>
                <p className="mt-1 text-sm text-muted-foreground">Civil Engineering · Dr. BBA Polytechnic, Karad</p>
                <p className="mt-3 text-sm">CGPA 6.63</p>
              </article>
            </div>
          </div>
        </section>

        <section id="documents" className="scroll-mt-24 border-b border-border py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <SectionHeading
              number="06"
              eyebrow="DOCUMENTS"
              title="Lineark Global internship offer letters."
              description="Open a letter for a readable preview, or download the original image."
            />
            <div className="grid gap-0 border-y border-border md:grid-cols-2">
              {offerLetters.map((offer, index) => (
                <article key={offer.id} className={index === 1 ? 'border-t border-border py-6 md:border-l md:border-t-0 md:pl-8' : 'py-6 md:pr-8'}>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-mono text-xs text-portfolio-teal">LINEARK GLOBAL · OFFER LETTER</p>
                      <h3 className="mt-2 font-display text-xl font-semibold">{offer.title}</h3>
                      <p className="mt-2 text-sm text-muted-foreground">{offer.term}</p>
                    </div>
                    <FileText className="mt-1 h-5 w-5 shrink-0 text-portfolio-violet" aria-hidden="true" />
                  </div>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <Button type="button" variant="outline" className="rounded-sm" onClick={() => setOpenOfferId(offer.id)}>
                      View offer letter<ArrowUpRight aria-hidden="true" />
                    </Button>
                    <Button asChild variant="ghost" className="rounded-sm">
                      <a href={offer.image} download={`${offer.id}-internship-offer-letter.jpeg`}><Download aria-hidden="true" />Download</a>
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 py-16 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-8 md:grid-cols-[minmax(0,0.8fr)_minmax(18rem,0.6fr)] md:items-end">
            <div>
              <p className="mb-4 font-mono text-xs text-portfolio-coral">07 · CONTACT</p>
              <h2 className="font-display text-4xl font-semibold leading-tight sm:text-5xl">Let’s make useful work happen.</h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">For product, e-commerce, and business development opportunities, reach out directly.</p>
            </div>
            <div className="grid gap-3">
              <a className="flex items-center justify-between border-y border-border py-4 text-sm font-medium hover:text-portfolio-violet" href="mailto:omrajput8079@gmail.com">
                <span className="flex items-center gap-3"><Mail className="h-4 w-4 text-portfolio-coral" aria-hidden="true" />omrajput8079@gmail.com</span><ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a className="flex items-center justify-between border-b border-border py-4 text-sm font-medium hover:text-portfolio-violet" href="tel:+917778052092">
                <span className="flex items-center gap-3"><Phone className="h-4 w-4 text-portfolio-teal" aria-hidden="true" />+91 77780 52092</span><ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a className="flex items-center justify-between border-b border-border py-4 text-sm font-medium hover:text-portfolio-violet" href="https://www.linkedin.com/in/om-rajput" target="_blank" rel="noreferrer">
                <span className="flex items-center gap-3"><Linkedin className="h-4 w-4 text-portfolio-violet" aria-hidden="true" />LinkedIn</span><ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border px-4 py-5 text-sm text-muted-foreground sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
          <span>Om Rajput · Gandhinagar, Gujarat, India</span>
          <span className="font-mono text-xs">PRODUCT · OPERATIONS · GTM</span>
        </div>
      </footer>

      <aside aria-label="Recruiter shortcuts" className="fixed inset-x-0 bottom-0 z-50 px-3 pb-3">
        <div className="mx-auto flex w-fit max-w-full items-center gap-1 rounded-sm border border-border bg-background p-1.5 shadow-lg">
          <Button asChild variant="ghost" className="h-10 w-10 rounded-sm p-0 sm:w-auto sm:px-3" aria-label="Download résumé" title="Download résumé">
            <a href={resumeAsset.url} download="Om-Rajput-Resume.pdf"><Download aria-hidden="true" /><span className="sr-only sm:not-sr-only">Résumé</span></a>
          </Button>
          <Button type="button" variant="ghost" className="h-10 w-10 rounded-sm p-0 sm:w-auto sm:px-3" aria-label={emailCopied ? 'Email copied' : 'Copy email address'} title={emailCopied ? 'Email copied' : 'Copy email address'} onClick={copyEmail}>
            {emailCopied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}<span className="sr-only sm:not-sr-only">{emailCopied ? 'Copied' : 'Email'}</span>
          </Button>
          <Button type="button" variant="ghost" className="h-10 w-10 rounded-sm p-0 sm:w-auto sm:px-3" aria-label="View Lineark offer letters" title="View offer letters" onClick={() => setOpenOfferId('apm')}>
            <FileText aria-hidden="true" /><span className="sr-only sm:not-sr-only">Letters</span>
          </Button>
          <Button asChild variant="ghost" className="h-10 w-10 rounded-sm p-0 sm:w-auto sm:px-3" aria-label="Message Om on WhatsApp" title="WhatsApp">
            <a href="https://wa.me/917778052092" target="_blank" rel="noreferrer"><Phone aria-hidden="true" /><span className="sr-only sm:not-sr-only">WhatsApp</span></a>
          </Button>
          <span className="sr-only" aria-live="polite">{emailCopied ? 'Email address copied' : ''}</span>
        </div>
      </aside>

      {activeOffer && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-foreground/70 px-3 py-5 sm:px-6"
          role="presentation"
          onClick={() => setOpenOfferId(null)}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="offer-dialog-title"
            className="flex max-h-full w-full max-w-4xl flex-col overflow-hidden border border-border bg-background shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-border px-4 py-3 sm:px-6">
              <div>
                <p className="font-mono text-xs text-muted-foreground">LINEARK GLOBAL · OFFER LETTER</p>
                <h2 id="offer-dialog-title" className="mt-1 font-display text-lg font-semibold">{activeOffer.title}</h2>
              </div>
              <Button type="button" variant="outline" size="icon" className="shrink-0 rounded-sm" aria-label="Close offer letter preview" onClick={() => setOpenOfferId(null)}>
                <X aria-hidden="true" />
              </Button>
            </div>
            <div className="flex min-h-0 justify-center overflow-auto bg-secondary p-3 sm:p-5">
              <img src={activeOffer.image} alt={activeOffer.alt} className="h-auto max-h-[68vh] w-auto max-w-full object-contain" />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-4 py-3 sm:px-6">
              <span className="text-sm text-muted-foreground">{activeOffer.term}</span>
              <div className="flex gap-2">
                <Button asChild variant="outline" className="rounded-sm">
                  <a href={activeOffer.image} target="_blank" rel="noreferrer"><ExternalLink aria-hidden="true" />Open original</a>
                </Button>
                <Button asChild className="rounded-sm">
                  <a href={activeOffer.image} download={`${activeOffer.id}-internship-offer-letter.jpeg`}><Download aria-hidden="true" />Download</a>
                </Button>
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  )
}