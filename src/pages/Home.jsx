import StudioContactLinks, { FloatingWhatsApp } from '@/components/luxe/StudioContactLinks';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Menu, Paperclip, X } from 'lucide-react';
import { CATEGORIES, PROJECTS, IMAGES, FEATURED_TRANSFORMATION } from '@/lib/luxeData';
import { CURRENCIES } from '@/lib/currency';
import { useLuxe } from '@/lib/LuxeContext';
import ProjectDrawer from '@/components/luxe/ProjectDrawer';
import BookingDrawer from '@/components/luxe/BookingDrawer';
import BeforeAfter from '@/components/luxe/BeforeAfter';
import AuraChat from '@/components/luxe/AuraChat';
import StudioCrest from '@/components/luxe/StudioCrest';
import './studio.css';

const FEATURED = [
  { image: 'skyline', title: 'Interiors above the city' },
  { image: 'woodland', title: 'Living with the landscape' },
  { image: 'city-view', title: 'A lounge above the skyline' },
];
const ROTATION_DELAY = 6800;
const Estimator = lazy(() => import('@/components/luxe/Estimator'));

const nav = [['Work', '#work'], ['Studio', '#studio'], ['Project costs', '#costs']];
const disciplines = [
  ['Space planning', 'We start with the plan. Where does the morning light fall? Which rooms need privacy? Those answers guide the layout before we draw the details.'],
  ['Materials & joinery', 'Timber, stone and metal meet at the scale of a hand. We develop finishes, built-in furniture and lighting together, testing samples in the light of the room.'],
  ['Site supervision', 'We coordinate drawings and specialist trades through installation, checking the work on site through to handover.'],
];
function Wordmark() {
  return (
    <a className="wordmark" href="#top" aria-label="LuxeSpaces home">
      <StudioCrest />
      <span>LuxeSpaces</span>
    </a>
  );
}

export default function Home() {
  const { openBooking, bookingOpen, currency, setCurrency } = useLuxe();
  const [slide, setSlide] = useState(0);
  const [menu, setMenu] = useState(false);
  const [auraOpen, setAuraOpen] = useState(false);
  const [project, setProject] = useState(null);
  const [filter, setFilter] = useState('All');
  const [estimatorLoaded, setEstimatorLoaded] = useState(false);
  const hero = useRef(null);
  const [heroVisible, setHeroVisible] = useState(true);
  const [pageVisible, setPageVisible] = useState(!document.hidden);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setHeroVisible(entry.isIntersecting));
    observer.observe(hero.current);
    const onVisibility = () => setPageVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);
  const [autoPlay] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [photoHovered, setPhotoHovered] = useState(false);
  const [photoFocused, setPhotoFocused] = useState(false);
  const isRotating = autoPlay && heroVisible && pageVisible && !photoHovered && !photoFocused && !project && !bookingOpen && !menu && !auraOpen;

  useEffect(() => {
    if (!isRotating) return;
    const timer = window.setTimeout(() => {
      setSlide(index => (index + 1) % FEATURED.length);
    }, ROTATION_DELAY);
    return () => window.clearTimeout(timer);
  }, [slide, isRotating]);
  const current = FEATURED[slide];
  const turn = direction => setSlide(i => (i + direction + FEATURED.length) % FEATURED.length);
  return <div className="studio-page" id="top">
    <svg aria-hidden="true" width="0" height="0" className="absolute">
      <defs>
        <filter id="crest-gold" colorInterpolationFilters="sRGB">
          {/* Extract the gold artwork from the dark source background. */}
          <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1.5 0 0 0 -.2" result="crest-mask" />
          <feFlood floodColor="var(--accent)" />
          <feComposite in2="crest-mask" operator="in" />
        </filter>
      </defs>
    </svg>
    <a className="skip" href="#main">Skip to content</a>
    <header className="studio-masthead">
      <div className="studio-header wrap">
        <Wordmark />
        <nav id="studio-menu" className={menu ? 'site-nav is-open' : 'site-nav'} aria-label="Main navigation">
          {nav.map(([name, href]) => <a key={href} href={href} onClick={() => setMenu(false)}>{name}</a>)}
        </nav>
        <button className="studio-btn" onClick={() => openBooking()}>Enquire</button>
        <button className="menu-toggle" aria-controls="studio-menu" aria-expanded={menu} aria-label={menu ? 'Close menu' : 'Open menu'} onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button>
      </div>
    </header>
    <main id="main">
      <section className="studio-hero" ref={hero}>
        <div className="hero-copy">
          <p className="studio-label">Interior architecture · Dubai</p>
          <h1>Private<br /><em>residences.</em></h1>
          <p className="hero-intro">From waterfront villas to city apartments, we design each home around the people who live there.</p>
          <a className="text-link" href="#work">Explore our work</a>
        </div>
        <figure className="hero-figure">
          <a className="photo-button" href="#work"
            onMouseEnter={() => setPhotoHovered(true)}
            onMouseLeave={() => setPhotoHovered(false)}
            onFocus={() => setPhotoFocused(true)}
            onBlur={() => setPhotoFocused(false)}
            aria-label={current.title + '. Explore selected commissions'}
          >
            {FEATURED.map((item, index) => (
              <img
                key={item.image}
                className={slide === index ? 'is-current' : undefined}
                src={`/images/hero/${item.image}-1280.webp`}
                srcSet={`/images/hero/${item.image}-1280.webp 1280w, /images/hero/${item.image}-2560.webp 2560w, /images/hero/${item.image}-3840.webp 3840w`}
                sizes="(max-width: 700px) max(100vw, 64svh), 100vw"
                width="3840"
                height="2160"
                fetchPriority={index === 0 ? 'high' : 'low'}
                alt=""
              />
            ))}
          </a>
          <figcaption><div aria-live={autoPlay ? "off" : "polite"}><b>{current.title}</b><span>Design inspiration</span></div>
            <div className="slide-tools">
              <button aria-label="Previous featured project" onClick={() => turn(-1)}><ChevronLeft /></button><button aria-label="Next featured project" onClick={() => turn(1)}><ChevronRight /></button></div>
          </figcaption>
        </figure>
      </section>
      <section id="work" className="work-band"><div className="wrap section-pad">
        <div className="section-title"><h2>Selected commissions</h2></div>
        <div className="filters" aria-label="Filter projects">{CATEGORIES.map(c => <button key={c} aria-pressed={filter === c} onClick={() => setFilter(c)}>{c}</button>)}</div>
        <div className="work-grid">{PROJECTS.filter(p => filter === 'All' || filter === p.category).map(p => <button className="work-card" key={p.id} onClick={() => setProject(p)}>
          <img loading="lazy" src={p.image} alt={p.alt} />
          <span className="card-meta">{p.category}{p.source && <span>Design reference</span>}</span><strong>{p.title}</strong>
        </button>)}</div>
      </div></section>
      <section id="studio" className="wrap section-pad studio-story"><div>
        <p className="studio-label studio-label-with-crest"><StudioCrest />The studio</p><h2>From plan<br />to finish.</h2>
        <p className="story-intro">A walkthrough tells us how a home is used. We carry that understanding through the drawings, the workshop and onto site.</p>
        <div className="disciplines">{disciplines.map(([title, body], i) => <details key={title} open={i === 0}><summary>{title}</summary><p>{body}</p></details>)}</div>
      </div><figure><BeforeAfter {...FEATURED_TRANSFORMATION} /><figcaption>Drag to compare the shell and finished room.</figcaption></figure></section>
      <section id="costs" className="cost-band"><div className="wrap cost-layout">
        <img src={IMAGES.material} loading="lazy" alt="Stone, metal and timber samples from the studio" />
        <div><p className="studio-label">Project planning</p><h2>Plan your project budget</h2><p>Get an estimated budget range based on your project type, floor area and preferred finishes.</p>
        <details className="cost-details" onToggle={event => { if (event.currentTarget.open) setEstimatorLoaded(true); }}><summary>Open the cost estimator</summary><div className="estimate-tool">
          <label>Currency <select value={currency} onChange={e => setCurrency(e.target.value)}>{CURRENCIES.map(c => <option key={c.code}>{c.code}</option>)}</select></label>
          {estimatorLoaded && <Suspense fallback={<p role="status">Loading estimator…</p>}><Estimator /></Suspense>}
        </div></details>
          <button className="floorplan-button floorplan-entry" type="button" aria-controls="aura-conversation" aria-expanded={auraOpen} onClick={() => setAuraOpen(true)}>
            <Paperclip size={16} aria-hidden="true" />
            Share a floorplan for studio review
          </button>
        </div>
      </div></section>
      <section id="contact" className="wrap section-pad contact"><div><p className="studio-label">Enquiries</p><h2>Tell us about<br />your space.</h2><button className="studio-btn" onClick={() => openBooking()}>Book a consultation</button></div>
        <div className="contact-info"><strong>Dubai studio</strong><p>By appointment<br />Monday–Saturday, 09:00–20:00 GST</p><StudioContactLinks /><AuraChat open={auraOpen} setOpen={setAuraOpen} hidden={bookingOpen || Boolean(project)} /></div>
      </section>
    </main>
    {!bookingOpen && !project && <FloatingWhatsApp />}
    <footer className="wrap studio-footer"><Wordmark /><a href="#top">Back to top</a></footer>
    {project && <ProjectDrawer project={project} onClose={() => setProject(null)} />}<BookingDrawer />
  </div>;
}









