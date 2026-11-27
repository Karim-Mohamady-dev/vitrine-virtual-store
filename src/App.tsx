import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, MagnifyingGlass, Minus, PaintRoller, Plus, ShoppingBag, Trash, X } from '@phosphor-icons/react'
import { detectLang, useDict, type Lang } from './i18n.ts'

type Kind = 'hoodie' | 'cap' | 'beanie' | 'bucket' | 'brim' | 'sneaker' | 'tote' | 'crossbody' | 'backpack'
type Colour = { key: string; hex: string }
type Product = { id: string; kind: Kind; price: number; colours: Colour[]; sizes: string[]; isNew?: boolean }
type CartItem = { id: string; colour: string; size: string; qty: number }

const HOODIE_SIZES = ['XS', 'S', 'M', 'L', 'XL']
const SHOE_SIZES = ['40', '41', '42', '43', '44', '45']
const ONE_SIZE = ['oneSize']

const PRODUCTS: Product[] = [
  { id: 'heavyweightHoodie', kind: 'hoodie', price: 105, isNew: true, sizes: HOODIE_SIZES, colours: [
    { key: 'orange', hex: '#E8632B' }, { key: 'lilac', hex: '#C9A7D9' }, { key: 'sage', hex: '#A8B5A0' }, { key: 'slate', hex: '#26342E' },
  ] },
  { id: 'oversizedHoodie', kind: 'hoodie', price: 98, sizes: HOODIE_SIZES, colours: [
    { key: 'cream', hex: '#F3EDE3' }, { key: 'black', hex: '#1C1917' }, { key: 'dustyBlue', hex: '#8FA3B8' },
  ] },
  { id: 'zipHoodie', kind: 'hoodie', price: 92, sizes: HOODIE_SIZES, colours: [
    { key: 'charcoal', hex: '#3A3A3A' }, { key: 'sand', hex: '#D9C7A7' },
  ] },
  { id: 'croppedHoodie', kind: 'hoodie', price: 88, sizes: HOODIE_SIZES, colours: [
    { key: 'blush', hex: '#E8CFC8' }, { key: 'lilac', hex: '#C9A7D9' },
  ] },
  { id: 'graphicHoodie', kind: 'hoodie', price: 95, sizes: HOODIE_SIZES, colours: [
    { key: 'white', hex: '#FFFFFF' }, { key: 'navy', hex: '#1E3A5F' },
  ] },
  { id: 'baseballCap', kind: 'cap', price: 42, sizes: ONE_SIZE, colours: [
    { key: 'black', hex: '#1C1917' }, { key: 'orange', hex: '#E8632B' }, { key: 'cream', hex: '#F3EDE3' },
  ] },
  { id: 'beanie', kind: 'beanie', price: 38, sizes: ONE_SIZE, colours: [
    { key: 'slate', hex: '#26342E' }, { key: 'sage', hex: '#A8B5A0' }, { key: 'blush', hex: '#E8CFC8' },
  ] },
  { id: 'bucketHat', kind: 'bucket', price: 45, sizes: ONE_SIZE, colours: [
    { key: 'sand', hex: '#D9C7A7' }, { key: 'navy', hex: '#1E3A5F' },
  ] },
  { id: 'wideBrimHat', kind: 'brim', price: 58, sizes: ONE_SIZE, colours: [
    { key: 'tan', hex: '#B08968' }, { key: 'black', hex: '#1C1917' },
  ] },
  { id: 'chunkySneakers', kind: 'sneaker', price: 128, sizes: SHOE_SIZES, colours: [
    { key: 'white', hex: '#FFFFFF' }, { key: 'orange', hex: '#E8632B' },
  ] },
  { id: 'runnerSneakers', kind: 'sneaker', price: 115, sizes: SHOE_SIZES, colours: [
    { key: 'lilac', hex: '#C9A7D9' }, { key: 'slate', hex: '#26342E' },
  ] },
  { id: 'highTopSneakers', kind: 'sneaker', price: 138, sizes: SHOE_SIZES, colours: [
    { key: 'black', hex: '#1C1917' }, { key: 'cream', hex: '#F3EDE3' },
  ] },
  { id: 'slipOnShoes', kind: 'sneaker', price: 98, sizes: SHOE_SIZES, colours: [
    { key: 'sand', hex: '#D9C7A7' }, { key: 'navy', hex: '#1E3A5F' },
  ] },
  { id: 'canvasTote', kind: 'tote', price: 68, sizes: ONE_SIZE, colours: [
    { key: 'cream', hex: '#F3EDE3' }, { key: 'sage', hex: '#A8B5A0' },
  ] },
  { id: 'crossbodyBag', kind: 'crossbody', price: 84, sizes: ONE_SIZE, colours: [
    { key: 'tan', hex: '#B08968' }, { key: 'black', hex: '#1C1917' },
  ] },
  { id: 'backpack', kind: 'backpack', price: 118, sizes: ONE_SIZE, colours: [
    { key: 'slate', hex: '#26342E' }, { key: 'orange', hex: '#E8632B' },
  ] },
  { id: 'miniBag', kind: 'crossbody', price: 56, sizes: ONE_SIZE, colours: [
    { key: 'blush', hex: '#E8CFC8' }, { key: 'lilac', hex: '#C9A7D9' },
  ] },
]

const WALLS: { key: 'hoodies' | 'hats' | 'shoes' | 'bags'; descKey: string; ids: string[] }[] = [
  { key: 'hoodies', descKey: 'hoodiesDesc', ids: ['heavyweightHoodie', 'oversizedHoodie', 'zipHoodie', 'croppedHoodie', 'graphicHoodie'] },
  { key: 'hats', descKey: 'hatsDesc', ids: ['baseballCap', 'beanie', 'bucketHat', 'wideBrimHat'] },
  { key: 'shoes', descKey: 'shoesDesc', ids: ['chunkySneakers', 'runnerSneakers', 'highTopSneakers', 'slipOnShoes'] },
  { key: 'bags', descKey: 'bagsDesc', ids: ['canvasTote', 'crossbodyBag', 'backpack', 'miniBag'] },
]

const WALL_COLOURS: { key: string; hex: string; dark: boolean }[] = [
  { key: 'slate', hex: '#26342E', dark: true },
  { key: 'cream', hex: '#F3EDE3', dark: false },
  { key: 'sage', hex: '#A8B5A0', dark: false },
  { key: 'terracotta', hex: '#C67B5C', dark: false },
  { key: 'dustyBlue', hex: '#8FA3B8', dark: false },
  { key: 'blush', hex: '#E8CFC8', dark: false },
]

const LOOKS: { key: 'l1' | 'l2' | 'l3' | 'l4'; productId: string; wallIdx: number; bg: string; art: Kind; fill: string }[] = [
  { key: 'l1', productId: 'heavyweightHoodie', wallIdx: 0, bg: '#E8632B', art: 'hoodie', fill: '#E8632B' },
  { key: 'l2', productId: 'runnerSneakers', wallIdx: 2, bg: '#C9A7D9', art: 'sneaker', fill: '#C9A7D9' },
  { key: 'l3', productId: 'crossbodyBag', wallIdx: 3, bg: '#26342E', art: 'crossbody', fill: '#B08968' },
  { key: 'l4', productId: 'oversizedHoodie', wallIdx: 0, bg: '#F3EDE3', art: 'hoodie', fill: '#F3EDE3' },
]

const WALL_KEY = 'vitrine-wall'
const CART_KEY = 'vitrine-cart'
const LANG_KEY = 'vitrine-lang'

function loadCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as CartItem[]
    return Array.isArray(parsed)
      ? parsed.filter((i) => PRODUCTS.some((p) => p.id === i.id) && i.qty > 0 && typeof i.colour === 'string' && typeof i.size === 'string')
      : []
  } catch {
    return []
  }
}

function loadWall(): string {
  try {
    const saved = localStorage.getItem(WALL_KEY)
    if (saved && WALL_COLOURS.some((w) => w.key === saved)) return saved
  } catch { /* ignore */ }
  return 'slate'
}

function money(n: number): string {
  return `$${n.toFixed(2)}`
}

function shade(hex: string, amt: number): string {
  const n = parseInt(hex.slice(1), 16)
  const r = Math.min(255, Math.max(0, (n >> 16) + amt))
  const g = Math.min(255, Math.max(0, ((n >> 8) & 0xff) + amt))
  const b = Math.min(255, Math.max(0, (n & 0xff) + amt))
  return `rgb(${r},${g},${b})`
}

function ProductArt({ kind, fill = '#E8632B', size = 96 }: { kind: Kind; fill?: string; size?: number }) {
  const common = { width: size, height: size, viewBox: '0 0 100 100', 'aria-hidden': true } as const
  const dark = shade(fill, -28)
  const light = shade(fill, 28)
  switch (kind) {
    case 'hoodie':
      return (<svg {...common}>
        <path d="M50 14c-9 0-15 6-15 14 0 3 1 5 2 7l-9 5c-3 1-4 4-3 7l4 12c1 2 3 3 5 2l3-1v22c0 3 2 5 5 5h16c3 0 5-2 5-5V60l3 1c2 1 4 0 5-2l4-12c1-3 0-6-3-7l-9-5c1-2 2-4 2-7 0-8-6-14-15-14z" fill={fill} stroke={dark} strokeWidth="2" />
        <path d="M40 20c2 6 5 9 10 9s8-3 10-9" fill="none" stroke={dark} strokeWidth="2.5" strokeLinecap="round" />
        <path d="M44 34v10M56 34v10" stroke={dark} strokeWidth="2.5" strokeLinecap="round" />
        <rect x="38" y="58" width="24" height="18" rx="4" fill={light} stroke={dark} strokeWidth="2" />
        <ellipse cx="50" cy="90" rx="20" ry="4" fill="#00000018" />
      </svg>)
    case 'cap':
      return (<svg {...common}>
        <path d="M22 56c0-18 12-30 28-30s28 12 28 30z" fill={fill} stroke={dark} strokeWidth="2" />
        <path d="M20 56h60c0 6-6 9-12 9H32c-6 0-12-3-12-9z" fill={dark} />
        <circle cx="50" cy="26" r="3" fill={light} />
        <path d="M50 26v30" stroke={dark} strokeWidth="2" />
        <ellipse cx="50" cy="90" rx="20" ry="4" fill="#00000018" />
      </svg>)
    case 'beanie':
      return (<svg {...common}>
        <path d="M24 62c0-20 11-34 26-34s26 14 26 34z" fill={fill} stroke={dark} strokeWidth="2" />
        <rect x="22" y="58" width="56" height="14" rx="5" fill={dark} />
        <path d="M32 60v10M42 60v10M52 60v10M62 60v10M72 60v10" stroke={light} strokeWidth="2" />
        <circle cx="50" cy="26" r="5" fill={light} stroke={dark} strokeWidth="2" />
        <ellipse cx="50" cy="90" rx="18" ry="4" fill="#00000018" />
      </svg>)
    case 'bucket':
      return (<svg {...common}>
        <path d="M32 30h36l6 26H26z" fill={fill} stroke={dark} strokeWidth="2" />
        <ellipse cx="50" cy="58" rx="34" ry="10" fill={fill} stroke={dark} strokeWidth="2" />
        <path d="M32 44h36" stroke={dark} strokeWidth="2" />
        <ellipse cx="50" cy="90" rx="20" ry="4" fill="#00000018" />
      </svg>)
    case 'brim':
      return (<svg {...common}>
        <path d="M34 26h32l4 22H30z" fill={fill} stroke={dark} strokeWidth="2" />
        <ellipse cx="50" cy="50" rx="38" ry="9" fill={fill} stroke={dark} strokeWidth="2" />
        <rect x="30" y="40" width="40" height="6" fill={dark} />
        <ellipse cx="50" cy="90" rx="20" ry="4" fill="#00000018" />
      </svg>)
    case 'sneaker':
      return (<svg {...common}>
        <path d="M14 66c0-2 2-3 4-3l10-2 8-14c1-2 3-3 5-2l6 3 12 8c8 2 18 4 22 6 3 1 5 4 5 7v6H14z" fill={fill} stroke={dark} strokeWidth="2" />
        <path d="M14 72h72v6c0 3-2 5-5 5H19c-3 0-5-2-5-5z" fill={light} stroke={dark} strokeWidth="2" />
        <path d="M40 52l6 8M52 54l6 8" stroke={dark} strokeWidth="2.5" strokeLinecap="round" />
        <ellipse cx="50" cy="90" rx="26" ry="4" fill="#00000018" />
      </svg>)
    case 'tote':
      return (<svg {...common}>
        <path d="M26 34h48l6 48c0 3-2 5-5 5H25c-3 0-5-2-5-5z" fill={fill} stroke={dark} strokeWidth="2" />
        <path d="M38 34V24c0-7 5-12 12-12s12 5 12 12v10" fill="none" stroke={dark} strokeWidth="4" strokeLinecap="round" />
        <path d="M32 52h36" stroke={dark} strokeWidth="2" strokeDasharray="5 4" />
        <ellipse cx="50" cy="90" rx="20" ry="4" fill="#00000018" />
      </svg>)
    case 'crossbody':
      return (<svg {...common}>
        <path d="M28 44c0-8 4-14 10-16-4-4-8-10-8-16" fill="none" stroke={dark} strokeWidth="3" strokeLinecap="round" />
        <path d="M62 44c0-8-4-14-10-16 4-4 8-10 8-16" fill="none" stroke={dark} strokeWidth="3" strokeLinecap="round" />
        <rect x="26" y="42" width="48" height="34" rx="8" fill={fill} stroke={dark} strokeWidth="2" />
        <rect x="40" y="52" width="20" height="12" rx="3" fill={light} stroke={dark} strokeWidth="2" />
        <ellipse cx="50" cy="90" rx="18" ry="4" fill="#00000018" />
      </svg>)
    case 'backpack':
      return (<svg {...common}>
        <rect x="28" y="24" width="44" height="58" rx="14" fill={fill} stroke={dark} strokeWidth="2" />
        <path d="M38 24V18c0-5 4-8 8-8h8c5 0 8 3 8 8v6" fill="none" stroke={dark} strokeWidth="3" strokeLinecap="round" />
        <rect x="36" y="52" width="28" height="20" rx="5" fill={light} stroke={dark} strokeWidth="2" />
        <path d="M28 40h-4M72 40h4" stroke={dark} strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="50" cy="90" rx="20" ry="4" fill="#00000018" />
      </svg>)
  }
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => detectLang())
  const { t } = useDict(lang)
  const [wallColourKey, setWallColourKey] = useState<string>(() => loadWall())
  const [wallIdx, setWallIdx] = useState(0)
  const [search, setSearch] = useState('')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [modalColour, setModalColour] = useState('')
  const [modalSize, setModalSize] = useState('')
  const [modalQty, setModalQty] = useState(1)
  const [cart, setCart] = useState<CartItem[]>(() => loadCart())
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [step, setStep] = useState<'cart' | 'form' | 'done'>('cart')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [address, setAddress] = useState('')
  const [errors, setErrors] = useState<{ name?: string; email?: string; address?: string }>({})
  const [orderNo, setOrderNo] = useState('')
  const [toast, setToast] = useState('')
  const [nlEmail, setNlEmail] = useState('')
  const [nlMsg, setNlMsg] = useState('')
  const [nlOk, setNlOk] = useState(false)
  const searchRef = useRef<HTMLInputElement>(null)
  const cartListRef = useRef<HTMLDivElement>(null)

  const wallColour = WALL_COLOURS.find((w) => w.key === wallColourKey) ?? WALL_COLOURS[0]
  const wall = WALLS[wallIdx]
  const isRtl = lang === 'ar'
  const cartCount = cart.reduce((s, i) => s + i.qty, 0)
  const subtotal = cart.reduce((s, i) => {
    const p = PRODUCTS.find((x) => x.id === i.id)
    return s + (p ? p.price * i.qty : 0)
  }, 0)

  const wallProducts = useMemo(() => {
    const list = wall.ids.map((id) => PRODUCTS.find((p) => p.id === id)!).filter(Boolean)
    const q = search.trim().toLowerCase()
    if (!q) return list
    return list.filter((p) => {
      const nm = t(`products.${p.id}.name`).toLowerCase()
      return nm.includes(q) || p.id.toLowerCase().includes(q)
    })
  }, [wall, search, t])

  const selected = selectedId ? PRODUCTS.find((p) => p.id === selectedId) ?? null : null
  const selectedColourHex = selected ? (selected.colours.find((c) => c.key === modalColour)?.hex ?? selected.colours[0].hex) : '#E8632B'

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr'
    try { localStorage.setItem(LANG_KEY, lang) } catch { /* ignore */ }
  }, [lang, isRtl])

  useEffect(() => {
    try { localStorage.setItem(WALL_KEY, wallColourKey) } catch { /* ignore */ }
  }, [wallColourKey])

  useEffect(() => {
    try { localStorage.setItem(CART_KEY, JSON.stringify(cart)) } catch { /* ignore */ }
  }, [cart])

  useEffect(() => {
    if (!toast) return
    const id = setTimeout(() => setToast(''), 2200)
    return () => clearTimeout(id)
  }, [toast])

  function toggleLang() {
    setLang((l) => (l === 'en' ? 'ar' : 'en'))
  }

  function addToCart(id: string, colour: string, size: string, qty: number) {
    setCart((c) => {
      const found = c.find((i) => i.id === id && i.colour === colour && i.size === size)
      if (found) return c.map((i) => (i === found ? { ...i, qty: i.qty + qty } : i))
      return [...c, { id, colour, size, qty }]
    })
    setToast(t('product.added'))
  }

  function setQty(id: string, colour: string, size: string, qty: number) {
    if (qty <= 0) setCart((c) => c.filter((i) => !(i.id === id && i.colour === colour && i.size === size)))
    else setCart((c) => c.map((i) => (i.id === id && i.colour === colour && i.size === size ? { ...i, qty } : i)))
  }

  function openProduct(id: string) {
    const p = PRODUCTS.find((x) => x.id === id)
    if (!p) return
    setSelectedId(id)
    setModalColour(p.colours[0].key)
    setModalSize(p.sizes[0])
    setModalQty(1)
  }

  function openLook(look: (typeof LOOKS)[number]) {
    setWallIdx(look.wallIdx)
    setSearch('')
    openProduct(look.productId)
  }

  function goWall(i: number) {
    setWallIdx(((i % WALLS.length) + WALLS.length) % WALLS.length)
    setSearch('')
  }

  function placeOrder() {
    const errs: typeof errors = {}
    if (!name.trim()) errs.name = t('checkout.nameError')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errs.email = t('checkout.emailError')
    if (!address.trim()) errs.address = t('checkout.addressError')
    setErrors(errs)
    if (Object.keys(errs).length > 0) return
    setOrderNo(`VT-${Math.floor(10000 + Math.random() * 90000)}`)
    setCart([])
    setStep('done')
  }

  function subscribe() {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(nlEmail.trim())) {
      setNlOk(false)
      setNlMsg(t('newsletter.bad'))
      return
    }
    setNlOk(true)
    setNlMsg(t('newsletter.ok'))
    setNlEmail('')
  }

  function focusSearch() {
    document.getElementById('walls')?.scrollIntoView({ behavior: 'smooth' })
    setTimeout(() => searchRef.current?.focus(), 400)
  }

  const wallText = wallColour.dark ? 'text-stone-100' : 'text-stone-800'
  const wallSub = wallColour.dark ? 'text-stone-300' : 'text-stone-600'

  return (
    <div className="min-h-screen bg-[#FBF8F2] text-stone-800">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-stone-200 bg-[#FBF8F2]/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <a href="#top" className="flex items-baseline gap-2">
            <span className="font-display text-2xl font-bold tracking-[0.18em] text-stone-900">VITRINE</span>
          </a>
          <nav className="hidden items-center gap-6 text-sm font-semibold md:flex">
            <a href="#top" className="hover:text-stone-950">{t('nav.home')}</a>
            <a href="#walls" className="hover:text-stone-950">{t('nav.catalog')}</a>
            <a href="#contact" className="hover:text-stone-950">{t('nav.contact')}</a>
          </nav>
          <div className="flex items-center gap-2">
            <button onClick={focusSearch} className="rounded-full border border-stone-300 p-2 hover:bg-stone-100" aria-label={t('walls.search')}>
              <MagnifyingGlass size={18} />
            </button>
            <button onClick={toggleLang} className="rounded-full border border-stone-300 px-3 py-1.5 text-sm font-bold hover:bg-stone-100" aria-label="Change language">
              {t('nav.lang')}
            </button>
            <button
              onClick={() => { setStep('cart'); setDrawerOpen(true) }}
              className="relative flex items-center gap-2 rounded-full bg-stone-900 px-4 py-2 text-sm font-bold text-white hover:bg-stone-700"
              aria-label={t('nav.cart')}
            >
              <ShoppingBag size={18} weight="bold" />
              <span className="hidden sm:inline">{t('nav.cart')}</span>
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -end-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#E8632B] px-1 text-xs font-bold text-white">{cartCount}</span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="relative overflow-hidden bg-[#26342E] text-stone-100">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 md:grid-cols-2 md:items-center md:py-20">
          <div>
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-[#E8632B] px-3 py-1 text-xs font-bold uppercase tracking-widest text-white">{t('hero.eyebrow')}</span>
              <span className="rounded-full border border-white/40 px-3 py-1 text-xs font-bold uppercase tracking-widest text-white/90">{t('hero.badge3d')}</span>
            </div>
            <h1 className="mt-5 font-display text-6xl font-black leading-none tracking-tight text-white md:text-8xl">VITRINE</h1>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-stone-300 md:text-lg">{t('hero.tagline')}</p>
            <p className="mt-3 text-sm font-semibold text-[#E8CFC8]">{t('hero.badgeEra')}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#walls" className="rounded-full bg-[#E8632B] px-6 py-3 text-sm font-bold text-white hover:bg-[#D0551F]">{t('hero.ctaDrop')}</a>
              <a href="#lookbook" className="rounded-full border border-white/50 px-6 py-3 text-sm font-bold text-white hover:bg-white/10">{t('hero.ctaLookbook')}</a>
            </div>
            <p className="mt-4 text-xs text-stone-400">{t('hero.note')}</p>
          </div>
          <div className="relative flex flex-col items-center">
            <div className="fly-in rounded-3xl bg-white/10 p-6 backdrop-blur">
              <ProductArt kind="hoodie" fill="#E8632B" size={260} />
              <p className="mt-2 text-center text-sm font-bold text-white">{t('hero.hoodieCaption')}</p>
            </div>
            <button onClick={() => openProduct('heavyweightHoodie')} className="mt-4 rounded-full bg-white px-6 py-2.5 text-sm font-bold text-stone-900 hover:bg-stone-200">{t('hero.badgeShop')} →</button>
          </div>
        </div>
      </section>

      {/* Walls / catalog */}
      <section id="walls" className="mx-auto max-w-6xl scroll-mt-20 px-4 pb-14 pt-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-3xl font-bold text-stone-900">{t('walls.title')}</h2>
            <p className="mt-1 text-sm text-stone-600">{t('walls.hint')}</p>
          </div>
          <label className="flex items-center gap-2 rounded-full border border-stone-300 bg-white px-3 py-2">
            <MagnifyingGlass size={18} className="text-stone-500" />
            <input
              ref={searchRef}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t('walls.search')}
              className="w-44 bg-transparent text-sm outline-none sm:w-56"
              aria-label={t('walls.search')}
            />
          </label>
        </div>

        {/* Wall colour changer */}
        <div className="mt-6 rounded-2xl border border-stone-200 bg-white p-4">
          <div className="flex items-center gap-2">
            <PaintRoller size={20} className="text-[#B0714F]" weight="bold" />
            <h3 className="font-bold text-stone-900">{t('wallColours.title')}</h3>
          </div>
          <p className="mt-1 text-sm text-stone-600">{t('wallColours.hint')}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {WALL_COLOURS.map((w) => (
              <button
                key={w.key}
                onClick={() => setWallColourKey(w.key)}
                className={`flex items-center gap-2 rounded-full border px-3 py-2 text-sm font-semibold transition ${wallColourKey === w.key ? 'border-stone-900 bg-stone-900 text-white' : 'border-stone-300 bg-white hover:border-stone-500'}`}
                aria-pressed={wallColourKey === w.key}
              >
                <span className="h-5 w-5 rounded-full border border-black/10" style={{ backgroundColor: w.hex }} />
                {t(`wallColours.${w.key}`)}
                {wallColourKey === w.key && <Check size={15} weight="bold" />}
              </button>
            ))}
          </div>
        </div>

        {/* Wall scene */}
        <div className="relative mt-4 overflow-hidden rounded-3xl border border-stone-200 shadow-sm">
          <div key={wallIdx} className="wall-enter relative min-h-[480px] transition-colors duration-500 md:min-h-[520px]" style={{ backgroundColor: wallColour.hex }}>
            {/* floor */}
            <div className="absolute inset-x-0 bottom-0 h-24 bg-[#C9A876]" />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-black/5" />
            {/* clothing rack */}
            <div className="absolute inset-x-0 top-16 md:top-20" aria-hidden>
              <div className="mx-auto h-1.5 w-3/4 max-w-2xl rounded-full bg-stone-900/70" />
              <div className="mx-auto flex w-3/4 max-w-2xl justify-between px-2">
                <div className="h-10 w-1 rounded-full bg-stone-900/70" />
                <div className="h-10 w-1 rounded-full bg-stone-900/70" />
              </div>
              <div className="mx-auto flex w-3/4 max-w-2xl justify-around">
                {wallProducts.slice(0, 4).map((p) => (
                  <span key={p.id} className="-mt-1 inline-block"><ProductArt kind={p.kind} fill={p.colours[0].hex} size={64} /></span>
                ))}
              </div>
            </div>
            {/* potted tree */}
            <div className="absolute bottom-24 end-6 hidden md:block" aria-hidden>
              <svg width="90" height="130" viewBox="0 0 90 130"><path d="M45 70c-2-26-22-32-18-56 14 4 20 20 20 32 4-14 14-20 24-20 4 18-10 32-20 40" fill="#5B8C5A" /><path d="M28 72h34l-5 44H33z" fill="#C67B5C" /></svg>
            </div>
            {/* wall label */}
            <div className={`absolute start-5 top-5 ${wallText}`}>
              <p className="text-xs font-bold uppercase tracking-[0.2em] opacity-70">VITRINE</p>
              <h3 className="font-display text-3xl font-bold">{t(`walls.${wall.key}`)}</h3>
              <p className={`mt-1 max-w-xs text-sm ${wallSub}`}>{t(`walls.${wall.descKey}`)}</p>
              <p className="mt-2 text-xs font-semibold opacity-70">{wallProducts.length} {t('walls.productsInWall')}</p>
            </div>
            {/* products flying out from the rack */}
            <div className="relative mx-auto grid max-w-3xl grid-cols-2 gap-3 px-4 pb-28 pt-52 sm:grid-cols-3 md:grid-cols-5 md:pt-56">
              {wallProducts.map((p) => (
                <button
                  key={p.id}
                  onClick={() => openProduct(p.id)}
                  className="group rounded-2xl bg-white/95 p-3 text-start shadow-sm transition hover:-translate-y-1 hover:shadow-md active:scale-95"
                >
                  <span className="relative flex justify-center rounded-xl bg-[#F6F1E8] py-2">
                    <ProductArt kind={p.kind} fill={p.colours[0].hex} size={84} />
                    {p.isNew && <span className="absolute start-2 top-2 rounded-full bg-[#E8632B] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">{t('product.newDrop')}</span>}
                  </span>
                  <span className="mt-2 block text-sm font-bold leading-snug text-stone-900">{t(`products.${p.id}.name`)}</span>
                  <span className="mt-1 flex items-center gap-1.5">
                    {p.colours.map((c) => (
                      <span key={c.key} className="h-3.5 w-3.5 rounded-full border border-black/15" style={{ backgroundColor: c.hex }} title={t(`colours.${c.key}`)} />
                    ))}
                  </span>
                  <span className="mt-1 block text-sm font-semibold text-[#B0714F]">{money(p.price)}</span>
                  <span className="mt-2 block text-xs font-bold text-stone-500 group-hover:text-stone-900">{t('product.details')} →</span>
                </button>
              ))}
            </div>
            {wallProducts.length === 0 && (
              <p className={`relative px-6 pb-32 pt-56 text-center text-sm ${wallText}`}>{t('walls.noMatch')}</p>
            )}
            {/* nav arrows */}
            <button onClick={() => goWall(wallIdx - 1)} aria-label={t('walls.prev')} className="absolute start-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-md hover:bg-stone-100">
              {isRtl ? <ArrowRight size={20} weight="bold" /> : <ArrowLeft size={20} weight="bold" />}
            </button>
            <button onClick={() => goWall(wallIdx + 1)} aria-label={t('walls.next')} className="absolute end-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-md hover:bg-stone-100">
              {isRtl ? <ArrowLeft size={20} weight="bold" /> : <ArrowRight size={20} weight="bold" />}
            </button>
          </div>
          {/* dots */}
          <div className="flex items-center justify-center gap-2 bg-white py-3">
            {WALLS.map((w, i) => (
              <button
                key={w.key}
                onClick={() => goWall(i)}
                aria-label={t(`walls.${w.key}`)}
                className={`h-2.5 rounded-full transition-all ${i === wallIdx ? 'w-8 bg-stone-900' : 'w-2.5 bg-stone-300 hover:bg-stone-400'}`}
              />
            ))}
            <span className="ms-3 text-xs font-semibold text-stone-500">{t(`walls.${wall.key}`)}</span>
          </div>
        </div>
      </section>

      {/* Lookbook */}
      <section id="lookbook" className="mx-auto max-w-6xl scroll-mt-20 px-4 pb-16">
        <h2 className="font-display text-3xl font-bold text-stone-900">{t('lookbook.title')}</h2>
        <p className="mt-1 text-sm text-stone-600">{t('lookbook.subtitle')}</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {LOOKS.map((look) => (
            <article key={look.key} className="overflow-hidden rounded-3xl border border-stone-200 shadow-sm" style={{ backgroundColor: look.bg }}>
              <div className="flex justify-center px-4 pt-6">
                <ProductArt kind={look.art} fill={look.fill} size={150} />
              </div>
              <div className="bg-white/95 p-4">
                <h3 className="font-bold text-stone-900">{t(`lookbook.${look.key}t`)}</h3>
                <p className="mt-1 text-sm leading-relaxed text-stone-600">{t(`lookbook.${look.key}d`)}</p>
                <button onClick={() => openLook(look)} className="mt-3 rounded-full bg-stone-900 px-4 py-2 text-sm font-bold text-white hover:bg-stone-700">{t('lookbook.cta')} →</button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Footer + newsletter + contact */}
      <footer id="contact" className="scroll-mt-20 border-t border-stone-200 bg-stone-900 text-stone-200">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <div className="flex flex-col gap-8 md:flex-row md:justify-between">
            <div className="max-w-md">
              <p className="font-display text-2xl font-bold tracking-[0.18em] text-white">VITRINE</p>
              <p className="mt-2 text-sm leading-relaxed text-stone-400">{t('footer.about')}</p>
              <p className="mt-3 text-xs text-stone-500">{t('footer.demo')}</p>
              <p className="mt-1 text-xs text-stone-500">© 2026 VITRINE — {t('footer.rights')}</p>
            </div>
            <div>
              <h3 className="font-bold text-white">{t('footer.contactTitle')}</h3>
              <p className="mt-2 text-sm text-stone-300">{t('footer.contactEmail')}</p>
              <p className="mt-1 text-xs text-stone-500">{t('footer.contactNote')}</p>
            </div>
            <div className="max-w-sm">
              <h3 className="font-bold text-white">{t('newsletter.title')}</h3>
              <p className="mt-1 text-sm text-stone-400">{t('newsletter.hint')}</p>
              <div className="mt-3 flex gap-2">
                <input
                  value={nlEmail}
                  onChange={(e) => { setNlEmail(e.target.value); setNlMsg('') }}
                  placeholder={t('newsletter.placeholder')}
                  type="email"
                  className="min-w-0 flex-1 rounded-full bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-stone-400 outline-none focus:ring-2 focus:ring-white/40"
                  aria-label={t('newsletter.placeholder')}
                />
                <button onClick={subscribe} className="rounded-full bg-white px-5 py-2.5 text-sm font-bold text-stone-900 hover:bg-stone-200">{t('newsletter.subscribe')}</button>
              </div>
              {nlMsg && <p className={`mt-2 text-sm ${nlOk ? 'text-green-400' : 'text-red-400'}`}>{nlMsg}</p>}
            </div>
          </div>
        </div>
      </footer>

      {/* Product modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-4 sm:items-center" onClick={() => setSelectedId(null)} role="dialog" aria-modal="true" aria-label={t(`products.${selected.id}.name`)}>
          <div className="max-h-[92vh] w-full max-w-md overflow-y-auto rounded-3xl bg-white p-5 shadow-xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-stone-500">{t('product.inWall')} {t(`walls.${wall.key}`)}</p>
                <h3 className="mt-1 font-display text-2xl font-bold text-stone-900">{t(`products.${selected.id}.name`)}</h3>
                {selected.isNew && <span className="mt-1 inline-block rounded-full bg-[#E8632B] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">{t('product.newDrop')}</span>}
              </div>
              <button onClick={() => setSelectedId(null)} aria-label={t('product.close')} className="rounded-full bg-stone-100 p-2 hover:bg-stone-200"><X size={18} weight="bold" /></button>
            </div>
            <div className="fly-in mt-4 flex justify-center rounded-2xl bg-[#F6F1E8] py-4"><ProductArt kind={selected.kind} fill={selectedColourHex} size={150} /></div>
            <p className="mt-4 text-sm leading-relaxed text-stone-600">{t(`products.${selected.id}.desc`)}</p>
            <p className="mt-3 font-display text-2xl font-bold text-stone-900">{money(selected.price)}</p>

            {/* colour selector */}
            <p className="mt-4 text-sm font-bold text-stone-900">{t('product.chooseColour')}: <span className="font-semibold text-stone-600">{t(`colours.${modalColour}`)}</span></p>
            <div className="mt-2 flex flex-wrap gap-2">
              {selected.colours.map((c) => (
                <button
                  key={c.key}
                  onClick={() => setModalColour(c.key)}
                  className={`flex items-center gap-2 rounded-full border px-3 py-2 text-sm font-semibold ${modalColour === c.key ? 'border-stone-900 bg-stone-900 text-white' : 'border-stone-300 hover:border-stone-500'}`}
                  aria-pressed={modalColour === c.key}
                >
                  <span className="h-5 w-5 rounded-full border border-black/15" style={{ backgroundColor: c.hex }} />
                  {t(`colours.${c.key}`)}
                </button>
              ))}
            </div>

            {/* size selector */}
            <p className="mt-4 text-sm font-bold text-stone-900">{t('product.chooseSize')}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {selected.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setModalSize(s)}
                  className={`min-w-11 rounded-full border px-3 py-2 text-sm font-bold ${modalSize === s ? 'border-stone-900 bg-stone-900 text-white' : 'border-stone-300 hover:border-stone-500'}`}
                  aria-pressed={modalSize === s}
                >
                  {s === 'oneSize' ? t('sizes.oneSize') : s}
                </button>
              ))}
            </div>

            <div className="mt-4 flex items-center gap-3">
              <div className="flex items-center gap-1 rounded-full border border-stone-300 px-1 py-1">
                <button onClick={() => setModalQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity" className="rounded-full p-1.5 hover:bg-stone-100"><Minus size={16} weight="bold" /></button>
                <span className="w-8 text-center text-sm font-bold">{modalQty}</span>
                <button onClick={() => setModalQty((q) => Math.min(9, q + 1))} aria-label="Increase quantity" className="rounded-full p-1.5 hover:bg-stone-100"><Plus size={16} weight="bold" /></button>
              </div>
              <button
                onClick={() => { addToCart(selected.id, modalColour, modalSize, modalQty); setSelectedId(null); setDrawerOpen(true); setStep('cart') }}
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-stone-900 px-4 py-3 text-sm font-bold text-white hover:bg-stone-700"
              >
                <ShoppingBag size={18} weight="bold" /> {t('product.add')} · {money(selected.price * modalQty)}
              </button>
            </div>
            <button
              onClick={() => { addToCart(selected.id, modalColour, modalSize, modalQty); setSelectedId(null); setDrawerOpen(true); setStep('form') }}
              className="mt-2 w-full rounded-full bg-[#E8632B] py-3 text-sm font-bold text-white hover:bg-[#D0551F]"
            >
              {t('product.buyNow')} · {money(selected.price * modalQty)}
            </button>
          </div>
        </div>
      )}

      {/* Cart drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 bg-black/50" onClick={() => setDrawerOpen(false)}>
          <aside className="absolute inset-y-0 end-0 flex w-full max-w-md flex-col bg-white shadow-xl" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label={t('cart.title')}>
            <div className="flex items-center justify-between border-b border-stone-200 px-5 py-4">
              <h3 className="font-display text-xl font-bold text-stone-900">{step === 'form' ? t('checkout.title') : step === 'done' ? t('checkout.success') : `${t('cart.title')} (${cartCount})`}</h3>
              <button onClick={() => setDrawerOpen(false)} aria-label={t('product.close')} className="rounded-full bg-stone-100 p-2 hover:bg-stone-200"><X size={18} weight="bold" /></button>
            </div>

            {step === 'done' ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-green-700"><Check size={28} weight="bold" /></span>
                <p className="font-display text-2xl font-bold text-stone-900">{t('checkout.success')}</p>
                <p className="text-sm leading-relaxed text-stone-600">{t('checkout.successMsg')}</p>
                <p className="text-sm font-bold text-stone-900">{t('checkout.orderNo')}: {orderNo}</p>
                <button onClick={() => { setDrawerOpen(false); setStep('cart') }} className="mt-2 rounded-full bg-stone-900 px-6 py-3 text-sm font-bold text-white hover:bg-stone-700">{t('checkout.continue')}</button>
              </div>
            ) : step === 'form' ? (
              <div className="flex-1 overflow-y-auto px-5 py-4">
                <label className="block text-sm font-bold text-stone-900">{t('checkout.name')}</label>
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder={t('checkout.namePh')} className="mt-1 w-full rounded-xl border border-stone-300 px-3 py-2.5 text-sm outline-none focus:border-stone-900" />
                {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
                <label className="mt-4 block text-sm font-bold text-stone-900">{t('checkout.email')}</label>
                <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t('checkout.emailPh')} type="email" className="mt-1 w-full rounded-xl border border-stone-300 px-3 py-2.5 text-sm outline-none focus:border-stone-900" />
                {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                <label className="mt-4 block text-sm font-bold text-stone-900">{t('checkout.address')}</label>
                <textarea value={address} onChange={(e) => setAddress(e.target.value)} placeholder={t('checkout.addressPh')} rows={3} className="mt-1 w-full rounded-xl border border-stone-300 px-3 py-2.5 text-sm outline-none focus:border-stone-900" />
                {errors.address && <p className="mt-1 text-xs text-red-600">{errors.address}</p>}
                <p className="mt-4 text-sm font-bold text-stone-900">{t('cart.subtotal')}: {money(subtotal)}</p>
                <p className="mt-1 text-xs text-stone-500">{t('cart.shippingNote')}</p>
              </div>
            ) : (
              <div ref={cartListRef} className="flex-1 overflow-y-auto px-5 py-4">
                {cart.length === 0 ? (
                  <div className="flex h-full flex-col items-center justify-center gap-2 text-center">
                    <ShoppingBag size={40} className="text-stone-300" />
                    <p className="font-bold text-stone-900">{t('cart.empty')}</p>
                    <p className="text-sm text-stone-500">{t('cart.emptyHint')}</p>
                  </div>
                ) : (
                  <ul className="space-y-3">
                    {cart.map((item) => {
                      const p = PRODUCTS.find((x) => x.id === item.id)!
                      const hex = p.colours.find((c) => c.key === item.colour)?.hex ?? '#E8632B'
                      return (
                        <li key={`${item.id}|${item.colour}|${item.size}`} className="flex items-center gap-3 rounded-2xl border border-stone-200 p-3">
                          <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-[#F6F1E8]"><ProductArt kind={p.kind} fill={hex} size={52} /></span>
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-bold text-stone-900">{t(`products.${p.id}.name`)}</p>
                            <p className="text-xs text-stone-500">{t(`colours.${item.colour}`)} · {item.size === 'oneSize' ? t('sizes.oneSize') : item.size}</p>
                            <p className="text-sm font-semibold text-[#B0714F]">{money(p.price)}</p>
                            <div className="mt-1 flex items-center gap-1">
                              <button onClick={() => setQty(item.id, item.colour, item.size, item.qty - 1)} aria-label="Decrease quantity" className="rounded-full bg-stone-100 p-1 hover:bg-stone-200"><Minus size={14} weight="bold" /></button>
                              <span className="w-6 text-center text-sm font-bold">{item.qty}</span>
                              <button onClick={() => setQty(item.id, item.colour, item.size, item.qty + 1)} aria-label="Increase quantity" className="rounded-full bg-stone-100 p-1 hover:bg-stone-200"><Plus size={14} weight="bold" /></button>
                            </div>
                          </div>
                          <div className="text-end">
                            <p className="text-sm font-bold text-stone-900">{money(p.price * item.qty)}</p>
                            <button onClick={() => setQty(item.id, item.colour, item.size, 0)} aria-label={t('cart.remove')} className="mt-2 rounded-full bg-stone-100 p-1.5 text-stone-500 hover:bg-red-100 hover:text-red-600"><Trash size={16} /></button>
                          </div>
                        </li>
                      )
                    })}
                  </ul>
                )}
              </div>
            )}

            {step === 'cart' && cart.length > 0 && (
              <div className="border-t border-stone-200 px-5 py-4">
                <div className="flex justify-between text-sm font-bold text-stone-900"><span>{t('cart.subtotal')}</span><span>{money(subtotal)}</span></div>
                <p className="mt-1 text-xs text-stone-500">{t('cart.shippingNote')}</p>
                <button onClick={() => setStep('form')} className="mt-3 w-full rounded-full bg-stone-900 py-3 text-sm font-bold text-white hover:bg-stone-700">{t('cart.checkout')}</button>
                <div className="mt-3 flex items-center justify-between text-sm">
                  <button onClick={() => setDrawerOpen(false)} className="font-bold text-stone-600 hover:text-stone-900">{t('cart.continueShopping')}</button>
                  <button onClick={() => cartListRef.current?.scrollTo({ top: 0, behavior: 'smooth' })} className="font-bold text-stone-600 hover:text-stone-900">{t('cart.viewCart')}</button>
                </div>
                <button onClick={() => setCart([])} className="mt-3 w-full rounded-full border border-stone-300 py-2.5 text-sm font-bold hover:bg-stone-100">{t('cart.clear')}</button>
              </div>
            )}
            {step === 'form' && (
              <div className="flex gap-2 border-t border-stone-200 px-5 py-4">
                <button onClick={() => setStep('cart')} className="rounded-full border border-stone-300 px-5 py-3 text-sm font-bold hover:bg-stone-100">{t('checkout.back')}</button>
                <button onClick={placeOrder} className="flex-1 rounded-full bg-stone-900 py-3 text-sm font-bold text-white hover:bg-stone-700">{t('checkout.place')}</button>
              </div>
            )}
          </aside>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-5 left-1/2 z-[60] -translate-x-1/2 rounded-full bg-stone-900 px-5 py-2.5 text-sm font-bold text-white shadow-lg">{toast}</div>
      )}
    </div>
  )
}
