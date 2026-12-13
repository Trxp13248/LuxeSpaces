export const IMAGES = {
  hero: '/images/hero.png',
  palm: '/images/palm.png',
  kensington: '/images/kensington.png',
  kyoto: '/images/kyoto.jpg',
  tribeca: '/images/tribeca.png',
  mallorca: '/images/mallorca.png',
  paris: '/images/paris.png',
  before: '/images/before.png',
  after: '/images/after.png',
  material: '/images/material.png',
  palmVilla: '/images/palmVilla.jpg',
  glassSanctuary: '/images/glassSanctuary.jpg',
  emiratesMansion: '/images/emiratesMansion.jpg',
  seaviewPenthouse: '/images/seaviewPenthouse.jpg',
  operaResidence: '/images/operaResidence.jpg',
  gateVillage: '/images/gateVillage.jpg',
};

export const NAV_LINKS = [
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Expertise', href: '#services' },
  { label: 'Methodology', href: '#methodology' },
  { label: 'Estimator', href: '#estimator' },
  { label: 'Contact', href: '#concierge' },
];

export const PROJECTS = [
  {
    id: 'botanical-bedroom',
    title: 'Botanical Bedroom',
    category: 'Bedroom',
    image: '/images/commissions/studio-1.png',
    alt: 'Sunlit bedroom with botanical wallpaper, cream seating and a balcony',
    summary: 'Botanical wallpaper and soft ivory upholstery frame a light-filled bedroom with a city view.',
  },
  {
    id: 'chandelier-living-dining',
    title: 'Chandelier Living & Dining',
    category: 'Living & Dining',
    image: '/images/commissions/studio-2.png',
    alt: 'Neutral living and dining room with crystal chandeliers and brass accents',
    summary: 'Crystal chandeliers, warm ceiling lighting and layered neutral upholstery connect the lounge and dining areas.',
  },
  {
    id: 'contemporary-living',
    title: 'Contemporary Living & Dining',
    category: 'Living & Dining',
    image: '/images/commissions/contemporary-living.jpg',
    alt: 'Living and dining room with a pale sectional, abstract prints and pendant lights',
    summary: 'A pale sectional and monochrome artwork anchor the lounge, while warm timber and pendant lighting define the dining area.',
  },
  {
    id: 'gold-chandelier-lounge',
    title: 'Gold Chandelier Lounge',
    category: 'Living & Dining',
    image: '/images/commissions/gold-chandelier-lounge.jpg',
    alt: 'Cream lounge with a gold chandelier, stone coffee table and arched windows',
    summary: 'A sculptural gold chandelier and veined stone coffee table frame a cream seating area beside arched windows.',
  },
  {
    id: 'panelled-lounge',
    title: 'Marble & Brass Lounge',
    category: 'Living & Dining',
    image: '/images/commissions/panelled.jpg',
    alt: 'Living room with teal seating, a marble-look wall and gold-toned trim',
    summary: 'Teal upholstery adds contrast to marble-look surfaces, pale panelling and gold-toned trim.',
    credit: 'Home Makers Interior',
    source: 'https://unsplash.com/photos/9mSYc-zKdWA',
  },
  {
    id: 'blue-bedroom',
    title: 'Blue Accent Bedroom',
    category: 'Bedroom',
    image: '/images/commissions/blue-bedroom.jpg',
    alt: 'Bedroom with blue accents, a ring pendant and a wide window overlooking greenery',
    summary: 'Deep blue textiles and a layered ring pendant sit against a neutral palette and a wide view of the greenery.',
  },
];

export const CATEGORIES = ['All', ...new Set(PROJECTS.map(project => project.category))];


export const FEATURED_TRANSFORMATION = {
  before: '/images/room-before.png',
  after: '/images/room-after.jpg',
  label: 'Shell to Sanctuary',
};

export const STATS = [
  { value: '160+', label: 'Private residences delivered' },
  { value: '14', label: 'International design accolades' },
  { value: '100%', label: 'Turnkey white-glove handover' },
];

export const METHODOLOGY = [
  {
    step: '01',
    title: 'Spatial Programming',
    subtitle: 'Discovery & Orientation',
    body: 'Site orientation analysis, light-vector mapping, and planning tailored to the client’s daily routine before a single line is drawn.',
  },
  {
    step: '02',
    title: 'Material Selection',
    subtitle: 'Lighting & Tactility',
    body: 'Hand-selected vein-matched marble, brushed unlacquered brass, architectural acoustics, and human-centric luminaire schedules.',
  },
  {
    step: '03',
    title: 'Hyper-Real Prototyping',
    subtitle: 'Digital Certainty',
    body: 'BIM alignment, millimetre-precise mockups, and ray-traced spatial previews reviewed with you before stone or timber is cut.',
  },
  {
    step: '04',
    title: 'Artisanal Execution',
    subtitle: 'Supervision & Handover',
    body: 'A dedicated site director, master-guild millwork installation, scent profiling, and museum-grade art placement at key handover.',
  },
];

export const EXPERTISE = [
  {
    index: 'I',
    title: 'Residential Interior Architecture',
    body: 'Full-scope architectural remodelling and turnkey delivery of penthouses, townhouses and estates — from structural intervention to the last linen cover.',
    points: ['Party-wall & structural coordination', 'Acoustic and thermal calibration', 'Lighting design & scene programming'],
  },
  {
    index: 'II',
    title: 'Custom Furniture & Joinery',
    body: 'A dedicated team of cabinetmakers, metalworkers and upholsterers producing one-off pieces drawn precisely for the room they inhabit.',
    points: ['Guild-made millwork', 'Prototype review in person', 'Provenance-documented materials'],
  },
  {
    index: 'III',
    title: 'Art, Object & Scent Curation',
    body: 'Acquisition advisory, framing, conservation and installation for private collections, alongside a custom ambient fragrance composed for the residence.',
    points: ['Collection advisory & acquisition', 'Museum-grade framing & glazing', 'Signature olfactory composition'],
  },
  {
    index: 'IV',
    title: 'Heritage Restoration',
    body: 'Listed and protected buildings rehabilitated with archival rigour, matched craft techniques and discreet contemporary servicing.',
    points: ['Historic fabric survey', 'Conservation-grade craft', 'Invisible services integration'],
  },
];

export const STUDIOS = [
  {
    city: 'Dubai Studio',
    lines: ['Dubai, United Arab Emirates', 'Full address shared upon appointment'],
    hours: 'By appointment · Mon–Sat · 09:00–20:00 GST',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'They listened for a month before drawing a single line. The house now feels as though it has always existed — and that is the highest compliment one can pay an architect.',
    name: 'A. R. Vane',
    role: 'Private Patron, Kensington',
  },
  {
    quote:
      'The precision of the digital previews meant there was not one surprise on site. For a project of eleven thousand square feet, that is close to miraculous.',
    name: 'S. Al-Mansoori',
    role: 'Family Office Principal, DIFC',
  },
  {
    quote:
      'Every surface invites touch. Every room sounds different. The studio understood that silence is the most expensive material in the world.',
    name: 'H. Lindqvist',
    role: 'Collector, Tribeca',
  },
];

export const AESTHETICS = [
  { id: 'japandi', label: 'Japandi', note: 'Restraint · timber · soft light' },
  { id: 'classic', label: 'Classic European', note: 'Cornice · marble · symmetry' },
  { id: 'neo-minimal', label: 'Neo-Minimalist', note: 'Monolith · shadow gaps' },
  { id: 'mediterranean', label: 'Mediterranean', note: 'Limewash · travertine' },
  { id: 'deco', label: 'Art Deco Revival', note: 'Fluted glass · brass' },
  { id: 'organic', label: 'Modern Organic', note: 'Plaster · bouclé · stone' },
];

export const SCOPES = [
  {
    id: 'turnkey',
    label: 'Full Service · Design to Handover',
    note: 'Have the studio manage the entire interior, from design and fitted cabinetry to furniture and final installation.',
    costFactor: 3,
    durationFactor: 1.2,
  },
  {
    id: 'remodel',
    label: 'Renovation · Change the Layout',
    note: 'Reconfigure an existing home or room. Choose this if you want to move walls, change room layouts or update built-in features.',
    costFactor: 2,
    durationFactor: 1.0,
  },
  {
    id: 'ffe',
    label: 'Furnishing · Keep the Layout',
    note: 'Refresh your existing rooms with furniture, lighting, fabrics and artwork while keeping the walls and layout as they are.',
    costFactor: 1,
    durationFactor: 0.6,
  },
];

export const ESTIMATE_BASELINE = { area: 440, costAed: 30000, weeks: 1 };

export const GRADES = [
  { id: 'signature', label: 'Signature Luxury', note: 'Studio director oversight and materials sourced internationally.', multiplier: 1, durationFactor: 0.9 },
  { id: 'artisanal', label: 'Custom Craftsmanship', note: 'Made-to-measure woodwork and hand-finished surfaces.', multiplier: 1.35, durationFactor: 1.1 },
  { id: 'couture', label: 'Master Craftsmanship', note: 'Specialist finishes and museum-grade climate control.', multiplier: 1.85, durationFactor: 1.35 },
];

export const TIMELINES = [
  'Immediately — within 30 days',
  '3–6 months',
  '6–12 months',
  'Exploration & feasibility',
];

export const AURA_PROMPTS = [
  'Estimate my project investment',
  'Browse residential penthouses',
  'Our procurement & materiality process',
];

export const AURA_ANSWERS = {
  'Estimate my project investment':
    'For a 440 sq ft space at the Custom Craftsmanship finish level, furnishing with the existing layout is estimated at AED 30,000 and about one week. A layout renovation of the same size and finish is estimated at AED 60,000. Use the cost estimator to explore a budget based on your project type, floor area and finishes. The studio can confirm pricing after a walkthrough.',
  'Browse residential penthouses':
    'Selected Commissions features interior photography alongside credited design references. Open a card for a closer look, or explore the Shell to Sanctuary slider to compare an empty room with the finished interior.',
  'Our procurement & materiality process':
    'Procurement is directed by our architectural team, never outsourced. Every stone is selected at the quarry or slab gallery in your presence or via signed video review, and every metal finish is sampled in the room where it will live.\n\nMateriality follows a four-part discipline: provenance (documented origin), tolerance (millimetre review of joints and shadow gaps), acoustics (each surface specified for its sound), and patina (how the material ages in ten years, not on day one).\n\nDocumentation, warranties and care schedules are bound into the project monograph at handover.',
};

export const AURA_FALLBACK =
  'I can help with project budgets, materials, our residential portfolio and consultation requests. For advice specific to your space, email the studio or send a WhatsApp message. You can also attach a floorplan here and share its reference when you enquire.';


