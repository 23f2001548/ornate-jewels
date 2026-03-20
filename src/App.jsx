import { Routes, Route, Link, useLocation, useParams, useSearchParams } from 'react-router-dom';
import { useState, useEffect, useMemo, useCallback } from 'react';
import { Search, Heart, Menu, X, ChevronLeft, ChevronRight, MapPin, Phone, Mail, Clock, Gem, Shield, Sparkles, Palette, Instagram, Facebook, Twitter } from 'lucide-react';
import { CATEGORIES, PRODUCTS, TESTIMONIALS, NAV_ITEMS, formatPrice, HERO_IMAGES } from './data';
import { cn } from './lib/utils';

/* ═══════════════════════════════════════════
   WHATSAPP NUMBER
   ═══════════════════════════════════════════ */
const WA = '918107606000';

/* ═══════════════════════════════════════════
   BUTTON COMPONENT
   ═══════════════════════════════════════════ */
function Btn({ children, className, variant='default', size='default', ...props }) {
  const base = 'inline-flex items-center justify-center font-medium transition-all duration-300 rounded-md focus:outline-none disabled:opacity-50 disabled:pointer-events-none cursor-pointer';
  const variants = {
    default: 'bg-[#0B3D2C] text-white hover:bg-[#094A34]',
    outline: 'border border-[#0B3D2C] text-[#0B3D2C] hover:bg-[#0B3D2C] hover:text-white',
    ghost: 'hover:bg-gray-100',
  };
  const sizes = { default:'h-10 px-4 text-sm', sm:'h-8 px-3 text-xs', lg:'h-12 px-8 text-sm', icon:'h-10 w-10' };
  return <button className={cn(base, variants[variant], sizes[size], className)} {...props}>{children}</button>;
}

/* ═══════════════════════════════════════════
   PRODUCT CARD
   ═══════════════════════════════════════════ */
function ProductCard({ product }) {
  return (
    <div className="group">
      <Link to={`/product/${product.id}`} className="block">
        <div className="relative aspect-square overflow-hidden rounded-lg bg-[hsl(var(--card))]">
          <img src={product.image} alt={product.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
        </div>
        <div className="mt-4 space-y-1">
          <p className="text-xs font-medium uppercase tracking-wider text-[hsl(var(--muted-foreground))]">{product.material}</p>
          <h3 className="font-serif text-lg font-medium text-[hsl(var(--foreground))]">{product.name}</h3>
          <p className="text-sm font-semibold text-[hsl(var(--foreground))]">{formatPrice(product.price)}</p>
        </div>
      </Link>
      <Btn className="mt-3 w-full bg-[#0B3D2C] hover:bg-[#094A34] text-white flex items-center justify-center gap-2" size="sm"
        onClick={(e) => { e.preventDefault(); const msg = `Hi! I'm interested in this product from Ornate Jewellers:%0A%0A*${product.name}*%0APrice: ${formatPrice(product.price)}`; window.open(`https://wa.me/${WA}?text=${msg}`, '_blank'); }}>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>
        Inquire Now
      </Btn>
    </div>
  );
}

/* ═══════════════════════════════════════════
   HEADER
   ═══════════════════════════════════════════ */
function Header() {
  const loc = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm w-full flex flex-col">
      <div className="container flex h-20 items-center justify-between gap-4 md:gap-8">
        {/* Mobile menu toggle */}
        <button className="lg:hidden" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
        {/* Logo */}
        <Link to="/" className="flex-shrink-0 flex flex-col items-center group">
          <span className="font-serif text-2xl md:text-3xl font-bold tracking-wide text-[#0B3D2C] transition-transform duration-300 group-hover:scale-105">Ornate Jewellers</span>
        </Link>
        {/* Search */}
        <div className="hidden md:flex flex-1 max-w-2xl items-center relative group">
          <div className="absolute left-4"><Search className="h-5 w-5 text-black group-hover:text-[#C9A84C] transition-all duration-300" /></div>
          <input type="text" placeholder="Search for diamond rings, necklaces..." className="h-12 w-full rounded-full border border-gray-200 bg-gray-50/50 pl-12 pr-20 text-sm outline-none transition-all focus:border-[#C9A84C] focus:bg-white focus:ring-1 focus:ring-[#C9A84C]" />
          <div className="absolute right-4 flex items-center gap-3 text-black">
            <button className="hover:text-[#C9A84C] transition-all duration-300 hover:scale-110"><Heart className="h-5 w-5" /></button>
          </div>
        </div>
        {/* Nav links */}
        <div className="flex items-center gap-6 flex-shrink-0 text-black font-medium text-sm">
          <Link to="/about" className="hover:text-[#C9A84C] transition-colors duration-300 hidden sm:inline">About Us</Link>
          <Link to="/contact" className="hover:text-[#C9A84C] transition-colors duration-300 hidden sm:inline">Contact</Link>
        </div>
      </div>
      {/* Desktop sub-nav */}
      <div className="hidden lg:flex border-t border-gray-100 bg-white relative">
        <div className="container flex h-14 items-center justify-between">
          <nav className="flex w-full items-stretch h-full justify-between gap-2 overflow-x-auto no-scrollbar">
            {NAV_ITEMS.map((item) => {
              const active = loc.pathname + loc.search === item.path;
              return (
                <Link key={`${item.name}-${item.path}`} to={item.path}
                  className={cn('group relative flex flex-row items-center gap-2 px-2 text-sm whitespace-nowrap transition-all duration-300', active ? 'text-[#C9A84C]' : 'text-black hover:text-[#C9A84C]')}>
                  <span className="font-medium tracking-wide">{item.name}</span>
                  <span className={cn('absolute bottom-0 left-0 w-full h-[3px] bg-[#C9A84C] transition-all duration-300 transform origin-left', active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100')} />
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden fixed inset-0 top-20 bg-white z-40 p-6 overflow-y-auto">
          <div className="flex flex-col gap-4">
            {NAV_ITEMS.map(item => (
              <Link key={item.name} to={item.path} onClick={() => setMenuOpen(false)}
                className="text-base font-medium py-2 border-b border-gray-100 hover:text-[#C9A84C] transition-colors">{item.name}</Link>
            ))}
            <Link to="/about" onClick={() => setMenuOpen(false)} className="text-base font-medium py-2 border-b border-gray-100">About Us</Link>
            <Link to="/contact" onClick={() => setMenuOpen(false)} className="text-base font-medium py-2 border-b border-gray-100">Contact</Link>
          </div>
        </div>
      )}
    </header>
  );
}

/* ═══════════════════════════════════════════
   FOOTER
   ═══════════════════════════════════════════ */
function Footer() {
  return (
    <footer className="bg-[#0B3D2C] text-white">
      <div className="container py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="space-y-4">
            <h3 className="font-serif text-2xl font-semibold">Ornate Jewellers</h3>
            <p className="text-sm leading-relaxed opacity-80">Crafting timeless pieces of elegance. Every jewel tells a story of heritage, artistry, and love.</p>
            <div className="flex gap-4 pt-2">
              <a href="https://www.instagram.com/ornatejewels.kota/" target="_blank" rel="noopener noreferrer" className="opacity-70 hover:opacity-100 transition-opacity"><Instagram className="h-5 w-5" /></a>
              <a href="https://www.facebook.com/ornate.j" target="_blank" rel="noopener noreferrer" className="opacity-70 hover:opacity-100 transition-opacity"><Facebook className="h-5 w-5" /></a>
            </div>
          </div>
          <div className="space-y-4">
            <h4 className="font-serif text-lg font-medium">Quick Links</h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm opacity-80">
              <Link to="/collections" className="hover:opacity-100 transition-opacity">All Jewellery</Link>
              <Link to="/collections?category=gold" className="hover:opacity-100 transition-opacity">Gold</Link>
              <Link to="/collections?category=diamond" className="hover:opacity-100 transition-opacity">Diamond</Link>
              <Link to="/collections?category=earrings" className="hover:opacity-100 transition-opacity">Earrings</Link>
              <Link to="/collections?category=rings" className="hover:opacity-100 transition-opacity">Rings</Link>
              <Link to="/collections?category=daily-wear" className="hover:opacity-100 transition-opacity">Daily Wear</Link>
              <Link to="/collections?category=wedding" className="hover:opacity-100 transition-opacity">Wedding</Link>
              <Link to="/collections?category=gifting" className="hover:opacity-100 transition-opacity">Gifting</Link>
            </div>
          </div>
          <div className="space-y-4">
            <h4 className="font-serif text-lg font-medium">Contact Us</h4>
            <div className="flex flex-col gap-3 text-sm opacity-80">
              <span className="flex items-center gap-2"><MapPin className="h-4 w-4 shrink-0" />7, Aerodrome Circle, Gumanpura, Kota 324007</span>
              <span className="flex items-center gap-2"><Phone className="h-4 w-4 shrink-0" /><span><a href="tel:+918107606000" className="hover:text-white hover:underline">+91 81076 06000</a> / <a href="tel:+919887066000" className="hover:text-white hover:underline">+91 98870 66000</a></span></span>
              <span className="flex items-center gap-2"><Mail className="h-4 w-4 shrink-0" /><a href="mailto:ornatejewel@gmail.com" className="hover:text-white hover:underline">ornatejewel@gmail.com</a></span>
            </div>
          </div>
          <div className="space-y-4">
            <h4 className="font-serif text-lg font-medium">Store Hours</h4>
            <div className="flex flex-col gap-2 text-sm opacity-80">
              <span>Monday – Sunday</span>
              <span>10:00 AM – 8:30 PM</span>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-white/20 pt-6 text-center text-xs opacity-60">
          © {new Date().getFullYear()} Ornate Jewellers. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

/* ═══════════════════════════════════════════
   HOME PAGE
   ═══════════════════════════════════════════ */
function HomePage() {
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [heroIdx, setHeroIdx] = useState(0);
  const featured = PRODUCTS.filter(p => p.featured);
  const slides = [HERO_IMAGES[2], HERO_IMAGES[0], HERO_IMAGES[1], HERO_IMAGES[2], HERO_IMAGES[0]];
  const [slidePos, setSlidePos] = useState(1);
  const [animate, setAnimate] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => { setAnimate(true); setSlidePos(p => p + 1); }, 3000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (slidePos === 4) {
      const t = setTimeout(() => { setAnimate(false); setSlidePos(1); }, 700);
      return () => clearTimeout(t);
    }
  }, [slidePos]);

  const visibleIdx = slidePos === 4 ? 0 : slidePos - 1;
  const values = [
    { icon: Gem, title:'Handcrafted', desc:'Every piece is meticulously crafted by master artisans with decades of experience.' },
    { icon: Shield, title:'Certified', desc:'All gemstones come with authenticity certificates from trusted laboratories.' },
    { icon: Sparkles, title:'Free Consultation', desc:'Book a personal consultation to find the perfect piece for your occasion.' },
    { icon: Palette, title:'Custom Designs', desc:'Bring your vision to life with our bespoke jewellery design service.' },
  ];

  return (
    <div>
      {/* Hero Carousel */}
      <section className="relative w-full overflow-hidden bg-white pt-6 pb-12">
        <div className="w-full flex overflow-hidden relative">
          <div className="flex min-w-max items-center" style={{ transform:`translateX(calc(7.5vw - ${slidePos * 87}vw))`, transition: animate ? 'transform 700ms cubic-bezier(0.4,0,0.2,1)' : 'none', gap:'2vw' }}>
            {slides.map((img, i) => (
              <div key={i} className="w-[85vw] aspect-[927/349] flex-shrink-0 rounded-2xl overflow-hidden shadow-xl relative">
                <img src={img} alt={`Slide ${i}`} className="h-full w-full object-cover object-center" />
                <div className="absolute inset-0 bg-black/20 flex flex-col items-center justify-between p-6 md:p-12">
                  <div className="w-full flex justify-between items-start">
                    <span className="text-white text-xs font-bold tracking-widest uppercase bg-black/40 px-3 py-1 rounded backdrop-blur-sm">BIS HALLMARKED</span>
                  </div>
                  <div className="flex-1 flex w-full items-center justify-between mt-10">
                    <div className="text-left max-w-sm">
                      <h2 className="font-serif text-4xl md:text-5xl lg:text-7xl text-white font-medium leading-[1.1] drop-shadow-2xl">
                        TIMELESS<br/>ELEGANCE<br/>CRAFTED<br/>FOR YOU
                      </h2>
                    </div>
                    <div className="hidden md:flex flex-col items-center justify-center bg-black/20 p-8 py-10 rounded-xl backdrop-blur-md border border-white/10">
                      <h3 className="font-serif text-4xl text-white mb-2 tracking-wider">Ornate</h3>
                      <p className="text-white/80 text-sm tracking-widest uppercase mb-4">Jewellers</p>
                      <p className="text-white italic text-xl">✦</p>
                      <p className="text-white font-semibold text-lg tracking-widest mt-2 uppercase">Kota, Rajasthan</p>
                    </div>
                  </div>
                  <div className="mt-8">
                    <Link to="/collections">
                      <Btn className="bg-white text-black hover:bg-[#C9A84C] hover:text-white rounded-none px-10 py-6 text-sm font-bold tracking-widest uppercase transition-all duration-300">
                        Explore Collections
                      </Btn>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-center gap-3 mt-8">
          {HERO_IMAGES.map((_, i) => (
            <button key={i} className={cn('w-2.5 h-2.5 rounded-full rotate-45 transition-all duration-300', i === visibleIdx ? 'bg-[#C9A84C] scale-125 shadow-md' : 'bg-gray-300')} />
          ))}
        </div>
        <div className="text-center mt-12 mb-8">
          <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl text-[#0B3D2C] font-medium leading-tight">Modern Interpretations in Diamond</h1>
          <p className="text-gray-500 text-lg mt-3 font-serif italic">Curated for the Discerning Connoisseur</p>
        </div>
      </section>

      {/* Categories */}
      <section className="bg-white py-20">
        <div className="container">
          <div className="mb-12 text-center">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#C9A84C]">Our Collections</p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0B3D2C] md:text-4xl">Explore by Category</h2>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORIES.map(cat => (
              <Link key={cat.id} to={`/collections?category=${cat.id}`} className="group relative overflow-hidden rounded-lg">
                <div className="aspect-[3/4] overflow-hidden">
                  <img src={cat.image} alt={cat.name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B3D2C]/80 via-[#0B3D2C]/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="font-serif text-xl font-semibold text-white">{cat.name}</h3>
                  <p className="mt-1 text-sm text-white/70">{cat.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="bg-[hsl(var(--section-bg))] py-20">
        <div className="container">
          <div className="mb-12 text-center">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#C9A84C]">Handpicked</p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0B3D2C] md:text-4xl">Featured Pieces</h2>
          </div>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {featured.slice(0, 8).map(p => <ProductCard key={p.id} product={p} />)}
          </div>
          <div className="mt-12 text-center">
            <Link to="/collections"><Btn variant="outline" size="lg" className="px-10 uppercase tracking-wider">View All Collections</Btn></Link>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-20">
        <div className="container">
          <div className="mb-12 text-center">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#C9A84C]">Why Ornate Jewellers</p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0B3D2C] md:text-4xl">The Ornate Difference</h2>
          </div>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(v => (
              <div key={v.title} className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[hsl(var(--hero-bg))]">
                  <v.icon className="h-7 w-7 text-[#C9A84C]" />
                </div>
                <h3 className="mt-4 font-serif text-lg font-semibold text-[#0B3D2C]">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-[hsl(var(--hero-bg))] py-20">
        <div className="container max-w-3xl text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#C9A84C]">Testimonials</p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0B3D2C] md:text-4xl">What Our Clients Say</h2>
          <div className="mt-10 relative">
            <blockquote className="text-lg italic leading-relaxed text-[hsl(var(--muted-foreground))] md:text-xl">
              "{TESTIMONIALS[testimonialIdx].text}"
            </blockquote>
            <p className="mt-6 font-serif text-base font-semibold text-[#0B3D2C]">{TESTIMONIALS[testimonialIdx].name}</p>
            <p className="text-sm text-[hsl(var(--muted-foreground))]">{TESTIMONIALS[testimonialIdx].location}</p>
            <div className="mt-8 flex items-center justify-center gap-3">
              <Btn variant="ghost" size="icon" className="h-8 w-8" onClick={() => setTestimonialIdx(i => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}><ChevronLeft className="h-4 w-4" /></Btn>
              {TESTIMONIALS.map((_, i) => <button key={i} onClick={() => setTestimonialIdx(i)} className={cn('h-2.5 w-2.5 rounded-full transition-colors', i === testimonialIdx ? 'bg-[#C9A84C]' : 'bg-[hsl(var(--border))]')} />)}
              <Btn variant="ghost" size="icon" className="h-8 w-8" onClick={() => setTestimonialIdx(i => (i + 1) % TESTIMONIALS.length)}><ChevronRight className="h-4 w-4" /></Btn>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ═══════════════════════════════════════════
   COLLECTIONS PAGE
   ═══════════════════════════════════════════ */
function CollectionsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get('category') || 'all';
  const [material, setMaterial] = useState('All');
  const [sortBy, setSortBy] = useState('default');
  const materials = ['All','Gold','Silver','Platinum','Diamond'];

  const filtered = useMemo(() => {
    let items = [...PRODUCTS];
    if (category !== 'all') items = items.filter(p => p.category === category);
    if (material !== 'All') items = items.filter(p => p.material.toLowerCase().includes(material.toLowerCase()));
    if (sortBy === 'price-asc') items.sort((a,b) => a.price - b.price);
    if (sortBy === 'price-desc') items.sort((a,b) => b.price - a.price);
    if (sortBy === 'name') items.sort((a,b) => a.name.localeCompare(b.name));
    return items;
  }, [category, material, sortBy]);

  return (
    <div className="bg-white py-12">
      <div className="container">
        <div className="mb-10 text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#C9A84C]">Our Collections</p>
          <h1 className="mt-2 font-serif text-3xl font-bold text-[#0B3D2C] md:text-5xl">
            {category === 'all' ? 'All Collections' : CATEGORIES.find(c => c.id === category)?.name || 'Collections'}
          </h1>
        </div>
        <div className="mb-8 flex flex-wrap items-center gap-3">
          <div className="flex flex-wrap gap-2">
            <Btn variant={category === 'all' ? 'default' : 'outline'} size="sm" onClick={() => setSearchParams({})}>All</Btn>
            {CATEGORIES.map(c => <Btn key={c.id} variant={category === c.id ? 'default' : 'outline'} size="sm" onClick={() => setSearchParams({ category: c.id })}>{c.name}</Btn>)}
          </div>
          <div className="ml-auto flex gap-3">
            <select value={material} onChange={e => setMaterial(e.target.value)} className="h-10 rounded-md border border-gray-200 px-3 text-sm bg-white">
              {materials.map(m => <option key={m} value={m}>{m}</option>)}
            </select>
            <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="h-10 rounded-md border border-gray-200 px-3 text-sm bg-white">
              <option value="default">Default</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name">Name</option>
            </select>
          </div>
        </div>
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        ) : (
          <div className="py-20 text-center text-[hsl(var(--muted-foreground))]">
            <p className="font-serif text-xl">No pieces found matching your criteria.</p>
            <Btn variant="outline" className="mt-4" onClick={() => { setSearchParams({}); setMaterial('All'); }}>Clear Filters</Btn>
          </div>
        )}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   PRODUCT DETAIL PAGE
   ═══════════════════════════════════════════ */
function ProductDetailPage() {
  const { id } = useParams();
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return <div className="container py-20 text-center"><h1 className="font-serif text-3xl">Product not found</h1><Link to="/collections" className="mt-4 inline-block text-[#C9A84C] hover:underline">Back to Collections</Link></div>;
  const related = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="bg-white py-8">
      <div className="container">
        <Link to="/collections" className="mb-8 inline-flex items-center gap-1 text-sm text-[hsl(var(--muted-foreground))] hover:text-[#0B3D2C] transition-colors">
          <ChevronLeft className="h-4 w-4" /> Back to Collections
        </Link>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div className="aspect-square overflow-hidden rounded-lg bg-[hsl(var(--card))]">
            <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
          </div>
          <div className="flex flex-col justify-center">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#C9A84C]">{product.material}</p>
            <h1 className="mt-2 font-serif text-3xl font-bold text-[#0B3D2C] md:text-4xl">{product.name}</h1>
            <p className="mt-4 text-2xl font-semibold text-[#0B3D2C]">{formatPrice(product.price)}</p>
            <div className="mt-1 text-xs text-[hsl(var(--muted-foreground))]">Price inclusive of all taxes</div>
            <p className="mt-6 leading-relaxed text-[hsl(var(--muted-foreground))]">{product.description}</p>
            <div className="mt-8 space-y-3 border-t border-[hsl(var(--border))] pt-6 text-sm">
              <div className="flex justify-between"><span className="text-[hsl(var(--muted-foreground))]">Category</span><span className="font-medium capitalize text-[#0B3D2C]">{product.category}</span></div>
              <div className="flex justify-between"><span className="text-[hsl(var(--muted-foreground))]">Material</span><span className="font-medium text-[#0B3D2C]">{product.material}</span></div>
            </div>
            <Btn size="lg" className="mt-8 text-sm tracking-wider bg-[#0B3D2C] hover:bg-[#094A34] text-white flex items-center justify-center gap-2"
              onClick={() => { const msg = `Hi! I'm interested in: *${product.name}* (${formatPrice(product.price)})`; window.open(`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`, '_blank'); }}>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>
              Inquire on WhatsApp
            </Btn>
            <p className="mt-3 text-center text-xs text-[hsl(var(--muted-foreground))]">Click to securely chat with us about pricing and availability.</p>
          </div>
        </div>
        {related.length > 0 && (
          <section className="mt-20">
            <h2 className="mb-8 font-serif text-2xl font-semibold text-[#0B3D2C]">You May Also Like</h2>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">{related.map(p => <ProductCard key={p.id} product={p} />)}</div>
          </section>
        )}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   ABOUT PAGE
   ═══════════════════════════════════════════ */
function AboutPage() {
  const vals = [
    { icon: Gem, title:'Artisan Craftsmanship', desc:'Every piece passes through the hands of master jewellers who bring decades of expertise.' },
    { icon: Heart, title:'Passion for Perfection', desc:'We source only the finest gems and metals, ensuring each creation meets the highest standards.' },
    { icon: Shield, title:'Legacy of Trust', desc:'Families have trusted Ornate Jewellers for life\'s most meaningful milestones.' },
  ];
  return (
    <div>
      <section className="bg-[hsl(var(--hero-bg))] py-20">
        <div className="container max-w-3xl text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#C9A84C]">Our Story</p>
          <h1 className="mt-2 font-serif text-4xl font-bold text-[#0B3D2C] md:text-5xl">About Ornate Jewellers</h1>
          <p className="mt-6 leading-relaxed text-[hsl(var(--muted-foreground))]">Located at the prestigious Aerodrome Circle in Kota, Ornate Jewellers has been a beacon of fine craftsmanship and timeless design, serving the jewellery needs of Kota and Rajasthan.</p>
        </div>
      </section>
      <section className="bg-white py-20">
        <div className="container grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div className="aspect-[4/5] overflow-hidden rounded-lg">
            <img src="https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=800&h=1000&fit=crop" alt="Jewellery craftsmanship" className="h-full w-full object-cover" loading="lazy" />
          </div>
          <div className="flex flex-col justify-center">
            <h2 className="font-serif text-3xl font-semibold text-[#0B3D2C]">A Heritage of Brilliance</h2>
            <p className="mt-6 leading-relaxed text-[hsl(var(--muted-foreground))]">Ornate Jewellers believes that jewellery is more than adornment—it's an expression of identity, love, and celebration.</p>
            <p className="mt-4 leading-relaxed text-[hsl(var(--muted-foreground))]">We blend time-honoured techniques with contemporary design sensibilities. Every piece that leaves our atelier carries the weight of our legacy and the spark of innovation.</p>
            <p className="mt-4 leading-relaxed text-[hsl(var(--muted-foreground))]">We personally select every diamond, gemstone, and precious metal. Our relationships with ethical sourcing partners ensure that beauty never comes at the cost of responsibility.</p>
          </div>
        </div>
      </section>
      <section className="bg-[hsl(var(--section-bg))] py-20">
        <div className="container">
          <div className="mb-12 text-center"><h2 className="font-serif text-3xl font-semibold text-[#0B3D2C]">Our Values</h2></div>
          <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
            {vals.map(v => (
              <div key={v.title} className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[hsl(var(--hero-bg))]"><v.icon className="h-7 w-7 text-[#C9A84C]" /></div>
                <h3 className="mt-4 font-serif text-lg font-semibold text-[#0B3D2C]">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/* ═══════════════════════════════════════════
   CONTACT PAGE
   ═══════════════════════════════════════════ */
function ContactPage() {
  const [sending, setSending] = useState(false);
  const info = [
    { icon: MapPin, label:'Visit Us', value:'7, Aerodrome Circle, Kota Airport Area, Gumanpura, Kota, Rajasthan 324007' },
    { icon: Phone, label:'Call Us', value:'+91 81076 06000 / +91 98870 66000' },
    { icon: Mail, label:'Email Us', value:'ornatejewel@gmail.com' },
    { icon: Clock, label:'Store Hours', value:'Mon–Sun: 10:00 AM – 8:30 PM' },
  ];
  return (
    <div>
      <section className="bg-[hsl(var(--hero-bg))] py-20">
        <div className="container max-w-3xl text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#C9A84C]">Get in Touch</p>
          <h1 className="mt-2 font-serif text-4xl font-bold text-[#0B3D2C] md:text-5xl">Contact Us</h1>
          <p className="mt-6 text-[hsl(var(--muted-foreground))]">Whether you have a question about a piece, want to schedule a consultation, or need help with a custom design—we're here for you.</p>
        </div>
      </section>
      <section className="bg-white py-20">
        <div className="container grid grid-cols-1 gap-16 lg:grid-cols-2">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-[#0B3D2C]">Send a Message</h2>
            <form onSubmit={e => { e.preventDefault(); setSending(true); setTimeout(() => { setSending(false); alert('Message sent! We will respond within 24 hours.'); e.target.reset(); }, 1000); }} className="mt-6 space-y-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input placeholder="Your Name" required className="h-10 w-full rounded-md border border-gray-200 px-3 text-sm" />
                <input type="email" placeholder="Email Address" required className="h-10 w-full rounded-md border border-gray-200 px-3 text-sm" />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input type="tel" placeholder="Phone Number" className="h-10 w-full rounded-md border border-gray-200 px-3 text-sm" />
                <input placeholder="Subject" className="h-10 w-full rounded-md border border-gray-200 px-3 text-sm" />
              </div>
              <textarea placeholder="Your message..." rows={5} required className="w-full rounded-md border border-gray-200 px-3 py-2 text-sm" />
              <Btn type="submit" size="lg" className="w-full uppercase tracking-wider sm:w-auto sm:px-12" disabled={sending}>{sending ? 'Sending...' : 'Send Message'}</Btn>
            </form>
          </div>
          <div className="space-y-8">
            <h2 className="font-serif text-2xl font-semibold text-[#0B3D2C]">Store Information</h2>
            {info.map(item => (
              <div key={item.label} className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[hsl(var(--hero-bg))]"><item.icon className="h-5 w-5 text-[#C9A84C]" /></div>
                <div>
                  <p className="font-medium text-[#0B3D2C]">{item.label}</p>
                  <p className="mt-1 text-sm text-[hsl(var(--muted-foreground))]">{item.value}</p>
                </div>
              </div>
            ))}
            <div className="mt-8 aspect-video overflow-hidden rounded-lg bg-[hsl(var(--card))] border border-gray-200">
              <iframe src="https://maps.google.com/maps?q=Ornates+Jewels,+Aerodrome+Circle,+Kota,+Rajasthan&t=&z=17&ie=UTF8&iwloc=B&output=embed"
                width="100%" height="100%" style={{border:0}} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Ornate Jewellers Location" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ═══════════════════════════════════════════
   404 PAGE
   ═══════════════════════════════════════════ */
function NotFoundPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[hsl(var(--muted))]">
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-bold">404</h1>
        <p className="mb-4 text-xl text-[hsl(var(--muted-foreground))]">Oops! Page not found</p>
        <a href="/" className="text-[#C9A84C] underline hover:text-[#0B3D2C]">Return to Home</a>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   APP
   ═══════════════════════════════════════════ */
export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/collections" element={<CollectionsPage />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
