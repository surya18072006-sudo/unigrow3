export type ItemType = 'service' | 'product';

export type PageRoute =
  | 'home'
  | 'about'
  | 'detail'
  | 'exports'
  | 'contact';

export interface Benefit {
  title: string;
  description: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface CatalogItem {
  id: string;
  slug: string;
  name: string;
  type: ItemType;
  category: string;
  shortDesc: string;
  overview: string;
  image: string;
  iconName: string;
  leadTime: string;
  highlights: string[];
  benefits: Benefit[];
  specs: { label: string; value: string }[];
  faqs: FAQItem[];
  relatedIds: string[];
}

export type ProjectCategory =
  | 'All'
  | 'Landscaping'
  | 'Gardening'
  | 'Fountains'
  | 'Irrigation'
  | 'Maintenance';

export interface ProjectItem {
  id: string;
  title: string;
  location: string;
  category: Exclude<ProjectCategory, 'All'>;
  area: string;
  year: string;
  image: string;
  summary: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: 'Leadership' | 'Architecture' | 'Horticulture' | 'Operations';
  experience: string;
  bio: string;
  initials: string;
  accentBg: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  title: string;
  organization: string;
  projectType: string;
  initials: string;
}

export interface BlogArticle {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  excerpt: string;
  image: string;
  content: string[];
}

export interface BranchLocation {
  id: string;
  label: string;
  name: string;
  address: string;
  hours: string;
  phone: string;
  whatsapp: string;
  email: string;
  notes: string;
}

export interface ExportDestination {
  region: string;
  countries: string[];
  primaryProducts: string;
  transitWindow: string;
}

export const BRAND = {
  name: 'UNIGROW',
  parent: 'UNIGROW',
  tagline: 'Landscapes & Agri Exports',
  established: '2014',
  logo: '/assets/aistudio/WhatsApp_Image_2026-12-28_at_10.02.59_AM_b766772e.jpeg',
  heroImage: '/assets/aistudio/hero-page_d0e2b37c.jpg',
  aboutImage: '/assets/aistudio/WhatsApp_Image_2026-12-25_at_3.50.50_PM_7f2f8ed0.jpeg',
  phone: '+91 98422 41890',
  phoneHref: '+919842241890',
  whatsappHref: 'https://wa.me/919842241890',
  email: 'hello@unigrowgardendesign.com',
  exportEmail: 'exports@unigrowgardendesign.com',
  headCity: 'Coimbatore, Tamil Nadu, India',
};

export const KEY_STATS = [
  { value: '10+', unit: 'Years', label: 'Operating across residential, commercial, and agricultural sites since 2014.' },
  { value: '1,200+', unit: 'Clients', label: 'Private villas, hospitality campuses, institutions, and growers served.' },
  { value: '1,350+', unit: 'Projects', label: 'Completed landscapes, water features, irrigation setups, and AMC sites.' },
  { value: '12+', unit: 'Countries', label: 'Global export supply of cocopeat, grow bags, and organic inputs.' },
];

export const CATALOG_ITEMS: CatalogItem[] = [
  // ================= SERVICES (5) =================
  {
    id: 'srv-gardening',
    slug: 'gardening-services',
    name: 'Gardening Services',
    type: 'service',
    category: 'Landscaping & Care',
    shortDesc: 'Seasonal bed preparation, turf installation, hedge sculpting, and residential or corporate garden refreshes.',
    overview:
      'Our horticultural crews turn underused yards, terraces, and courtyard strips into thriving planted rooms. Every engagement starts with soil aeration, sunlight mapping, and climate-matched species selection so your garden establishes quickly without excessive water demand.',
    image: '/assets/aistudio/flower_garden__1__f9abac98.jpg',
    iconName: 'Sprout',
    leadTime: '1 to 3 weeks',
    highlights: ['Soil testing & pH amendment', 'Native & ornamental planting', 'Instant lawn turf laying'],
    benefits: [
      { title: 'Climate-Resilient Plant Selection', description: 'Species paired to local sun exposure, wind corridors, and drainage conditions for year-round vigor.' },
      { title: 'Root-Ready Soil Engineering', description: 'We amend existing topsoil with aged compost, cocopeat, and beneficial microbes before planting.' },
      { title: 'Clean Single-Team Execution', description: 'Uniformed horticulturists handle site prep, debris removal, mulching, and initial watering schedules.' },
      { title: 'Transparent Seasonal Upkeep', description: 'Every completed installation includes a 30-day care sheet and optional handover to our AMC crew.' },
    ],
    specs: [
      { label: 'Ideal Properties', value: 'Villas, Rooftops, Courtyards, Offices' },
      { label: 'Typical Duration', value: '5 to 18 working days' },
      { label: 'Establishment Support', value: '30-day post-planting checkup' },
      { label: 'Turf Options', value: 'Mexican, Bermuda, Selection No. 1' },
    ],
    faqs: [
      {
        question: 'What happens during the initial site consultation?',
        answer: 'A senior horticulturist inspects soil drainage, sunlight hours, existing trees, and water access points, then prepares an itemized plant schedule and budget estimate within 72 hours.',
      },
      {
        question: 'Can you revive an overgrown or patchy existing garden?',
        answer: 'Yes. We offer rejuvenation packages that clear invasive weeds, top-dress worn turf, prune legacy shrubs, and introduce structured seasonal borders.',
      },
      {
        question: 'How do I care for newly laid turf and beds?',
        answer: 'We provide a day-by-day watering calendar for the first four weeks, covering deep morning irrigation, first mowing height, and initial organic top-dressing.',
      },
    ],
    relatedIds: ['srv-landscape-design', 'prd-live-plants', 'prd-organic-manures'],
  },
  {
    id: 'srv-landscape-design',
    slug: 'landscape-design',
    name: 'Landscape Design',
    type: 'service',
    category: 'Master Planning',
    shortDesc: 'End-to-end 2D/3D site master planning, hardscape architecture, lighting layouts, and turnkey execution.',
    overview:
      'From formal estate parterres to contemporary minimalist courtyards, our landscape architects align stone pathways, shade pergolas, grading, stormwater management, and multi-layered planting into a single cohesive blueprint built to mature gracefully over decades.',
    image: '/assets/aistudio/landscape_garden_76e0e603.jpg',
    iconName: 'Compass',
    leadTime: '3 to 10 weeks',
    highlights: ['3D walkthrough & CAD drawings', 'Hardscape & pathway engineering', 'Architectural outdoor lighting'],
    benefits: [
      { title: 'Integrated Softscape & Hardscape', description: 'Stone decks, retaining walls, timber seating, and plant palettes drafted together with zero contractor gaps.' },
      { title: '3D Pre-Construction Clarity', description: 'Review sun shadows, sightlines from indoor rooms, and mature canopy height before excavation starts.' },
      { title: 'Smart Drainage & Grading', description: 'Sub-surface contours and permeable paving prevent waterlogging and protect building foundations.' },
      { title: 'Phased Execution Options', description: 'Master plans can be constructed in clear stages aligned to your construction or budget timeline.' },
    ],
    specs: [
      { label: 'Deliverables', value: 'Concept Board, 2D CAD, 3D Renders, BOQ' },
      { label: 'Project Scale', value: '800 sq ft to 25+ acres' },
      { label: 'Sectors Served', value: 'Residences, Resorts, Campuses, Factories' },
      { label: 'Warranty', value: '12-month workmanship guarantee' },
    ],
    faqs: [
      {
        question: 'When should I bring a landscape architect into my build?',
        answer: 'Ideally during late structural framing—before boundary walls, outdoor electrical conduits, and rainwater lines are sealed—so utilities align cleanly with planting beds and lights.',
      },
      {
        question: 'Do you handle both design and on-site construction?',
        answer: 'Yes. You can commission standalone design drawings or engage our turnkey build team for procurement, civil hardscaping, irrigation, and planting.',
      },
      {
        question: 'How is aftercare structured after handover?',
        answer: 'We walk you through every lighting timer, valve zone, and pruning cycle on handover day, with an optional transition into our quarterly or monthly AMC program.',
      },
    ],
    relatedIds: ['srv-fountains', 'srv-irrigation', 'srv-maintenance'],
  },
  {
    id: 'srv-fountains',
    slug: 'fountain-water-features',
    name: 'Fountain & Water Feature Installations',
    type: 'service',
    category: 'Architectural Features',
    shortDesc: 'Tiered stone fountains, reflecting pools, rain curtains, and biological koi ponds with silent filtration.',
    overview:
      'Water adds acoustic calm, visual reflection, and evaporative cooling to outdoor sanctuaries. We engineer leak-proof basins, energy-efficient recirculating pumps, concealed plumbing, and warm underwater LEDs tailored to classic courtyards and modern lobbies.',
    image: '/assets/aistudio/garden_fountain_30cb9d18.jpg',
    iconName: 'Droplets',
    leadTime: '2 to 6 weeks',
    highlights: ['Multi-layer waterproofing', 'Low-wattage recirculating pumps', 'Natural stone & brass nozzles'],
    benefits: [
      { title: 'Acoustic Balance & Microclimate', description: 'Tuned nozzle profiles soften street noise and lower courtyard ambient temperature naturally.' },
      { title: 'Three-Stage Filtration Clarity', description: 'Mechanical skimmers, biological media, and optional UV clarifiers keep water crisp with minimal dosing.' },
      { title: 'Low Evaporation Engineering', description: 'Auto-level float valves and shaded rim placement drastically cut weekly top-up water loss.' },
      { title: 'Serviceable Pump Access', description: 'Dry chambers and union valves allow routine cleaning and impeller checks without draining the basin.' },
    ],
    specs: [
      { label: 'Feature Types', value: 'Tiered, Cascade Wall, Reflecting Pool, Koi Pond' },
      { label: 'Waterproofing', value: 'Elastomeric membrane + pond liner' },
      { label: 'Lighting', value: 'IP68 warm-white submersible LED' },
      { label: 'Maintenance Cadence', value: 'Monthly filter rinse & quarterly tune' },
    ],
    faqs: [
      {
        question: 'How often does a garden fountain need cleaning?',
        answer: 'With proper circulation and UV clarification, rinsing skimmer baskets bi-weekly and performing a full basin brush once every 6 to 8 weeks keeps water crystal clear.',
      },
      {
        question: 'Can you retrofit a fountain into an already paved courtyard?',
        answer: 'Yes. Self-contained granite urns, wall spouts, and raised basalt basins can be installed with minimal civil cutting and discreet power routing.',
      },
      {
        question: 'What is the typical power consumption?',
        answer: 'Most residential fountains operate efficiently on 40W to 120W submersible pumps—less than a standard ceiling fan—and can be placed on automated dusk timers.',
      },
    ],
    relatedIds: ['srv-landscape-design', 'srv-irrigation', 'prd-pots-planters'],
  },
  {
    id: 'srv-irrigation',
    slug: 'irrigation-system-setup',
    name: 'Irrigation System Setup',
    type: 'service',
    category: 'Smart Water Systems',
    shortDesc: 'Automated drip lines, pop-up lawn sprinklers, moisture sensors, and pressure-regulated farm networks.',
    overview:
      'Consistent hydration separates stressed landscapes from lush, self-sustaining estates. Our hydraulic engineers design zoned drip and sprinkler layouts calibrated to soil infiltration rates, cutting water waste by up to 45% while eliminating manual hose labor.',
    image: '/assets/aistudio/garden_irrigation_60d5e10f.jpg',
    iconName: 'Waves',
    leadTime: '3 to 14 days',
    highlights: ['Automated smart timers', 'Pressure-compensating drip lines', 'Rain-cutoff & moisture sensors'],
    benefits: [
      { title: 'Up to 45% Water Savings', description: 'Root-zone emitters eliminate runoff and mid-day evaporation compared to manual overhead watering.' },
      { title: 'Zero-Guesswork Automation', description: 'App- or dial-controlled valves adjust durations by season and pause automatically after rainfall.' },
      { title: 'Hidden Clean Aesthetics', description: 'Sub-surface mainlines and flush pop-up heads keep lawns uninterrupted for play and mowing.' },
      { title: 'Balanced Zone Hydraulics', description: 'Calculated pipe sizing delivers equal pressure to the farthest terrace planter and front lawn alike.' },
    ],
    specs: [
      { label: 'Control Options', value: 'Battery Tap Timer, Wi-Fi Multi-Zone' },
      { label: 'Filtration', value: '120-mesh disc/screen filter assembly' },
      { label: 'Coverage', value: 'Balconies, Lawns, Estates, Polyhouses' },
      { label: 'Average Water Savings', value: '35% – 45% vs manual hosing' },
    ],
    faqs: [
      {
        question: 'Will drip tubing clog from hard borewell water?',
        answer: 'We install dedicated disc filters and pressure regulators at the source, paired with pressure-compensating self-flushing emitters to minimize calcium buildup.',
      },
      {
        question: 'Can you automate potted terrace and balcony gardens?',
        answer: 'Yes. Discrete micro-drip headers routed cleanly along parapet walls feed each planter individually via a weatherproof timer.',
      },
      {
        question: 'What aftercare keeps the system running year after year?',
        answer: 'Quarterly disc-filter cleaning, seasonal runtime adjustments, and checking pop-up spray arcs during AMC visits keep coverage exact.',
      },
    ],
    relatedIds: ['srv-maintenance', 'prd-grow-bags', 'prd-cocopeat'],
  },
  {
    id: 'srv-maintenance',
    slug: 'garden-maintenance-amc',
    name: 'Garden Maintenance (AMC)',
    type: 'service',
    category: 'Annual Care Contracts',
    shortDesc: 'Scheduled mowing, organic nutrition, pest monitoring, pruning, and irrigation checks under flexible plans.',
    overview:
      'Landscapes are living investments that reward consistent stewardship. Under our Annual Maintenance Contracts (AMC), trained teams visit on fixed calendars to mow, edge, top-dress, prune, calibrate irrigation valves, and protect foliage organically.',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-25_at_3.11.33_PM_01975c18.jpeg',
    iconName: 'CalendarCheck',
    leadTime: 'Starts within 5 days',
    highlights: ['Fixed-day crew scheduling', 'Organic pest & fungal defense', 'Seasonal flower rotation'],
    benefits: [
      { title: 'Consistent Site Supervision', description: 'Dedicated field supervisors inspect plant vigor, drainage, and tool sanitation on every visit.' },
      { title: 'Preventive Organic Health Care', description: 'Neem extracts, Trichoderma drenches, and balanced bio-fertilizers stop issues before chemical intervention.' },
      { title: 'Seasonal Replacement Support', description: 'Proactive replanting of seasonal annuals keeps commercial entrances and hotel lawns vibrant all year.' },
      { title: 'Single Predictable Contract', description: 'All skilled labor, pruning gear, organic nutrition schedules, and green-waste handling bundled cleanly.' },
    ],
    specs: [
      { label: 'Visit Frequencies', value: 'Bi-weekly, Weekly, or Full-Time Gardener' },
      { label: 'Contract Terms', value: '6-month, Annual, or Multi-Year' },
      { label: 'Reporting', value: 'Digital visit checklist & photo log' },
      { label: 'Response Window', value: '24–48 hrs for storm or irrigation callouts' },
    ],
    faqs: [
      {
        question: 'Are fertilizers and pest treatments included in the AMC?',
        answer: 'We offer both labor-only and comprehensive material-inclusive AMC tiers covering organic manures, bio-fertilizers, and seasonal top-dressing.',
      },
      {
        question: 'Can you take over a garden installed by another contractor?',
        answer: 'Absolutely. We start with a one-time baseline audit covering soil health, irrigation pressure, and overgrown canopy pruning before starting regular visits.',
      },
      {
        question: 'How do emergency storm or pest callouts work?',
        answer: 'Active AMC clients receive priority scheduling within 24 to 48 hours for fallen limbs, valve leaks, or sudden foliar stress.',
      },
    ],
    relatedIds: ['srv-gardening', 'srv-irrigation', 'prd-bio-fertilizers'],
  },

  // ================= PRODUCTS (9) =================
  {
    id: 'prd-live-plants',
    slug: 'live-plants',
    name: 'Live Plants',
    type: 'product',
    category: 'Nursery Stock',
    shortDesc: 'Hardened ornamental shrubs, shade trees, flowering perennials, indoor air purifiers, and hedging stock.',
    overview:
      'Grown and climate-acclimatized inside our shade-net nurseries, our live plants arrive with dense white root balls and disease-free canopies. We supply single architectural specimens for private villas as well as graded wholesale lots for developers and landscapers.',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-25_at_2.41.32_PM_703375a5.jpeg',
    iconName: 'Flower2',
    leadTime: '2 to 7 days dispatch',
    highlights: ['Indoor, outdoor & avenue trees', 'Pest-free acclimatized roots', 'Retail & wholesale grading'],
    benefits: [
      { title: 'Field-Hardened Survival Rates', description: 'Plants are progressively sun-hardened prior to dispatch, sharply reducing transplant shock.' },
      { title: 'True-to-Type Botanical Grading', description: 'Uniform caliper, pot size, and height specs ensure clean symmetry across avenues and formal hedges.' },
      { title: 'Cocopeat-Rich Root Media', description: 'Light, aerated potting media retains balanced moisture through transit and speeds root spread.' },
      { title: 'Custom Contract Growing', description: 'Developers can reserve bulk volumes 3 to 6 months ahead of project handover.' },
    ],
    specs: [
      { label: 'Range', value: '350+ Native & Exotic Species' },
      { label: 'Container Sizes', value: '4" Plugs to 24" Specimen Bags' },
      { label: 'MOQ', value: 'Flexible retail to full truckloads' },
      { label: 'Inspection', value: 'Root & foliage check before loading' },
    ],
    faqs: [
      {
        question: 'Can you help shortlist plants that survive low-light offices?',
        answer: 'Yes. Share your room orientation and AC hours and our horticulturists will pair low-maintenance indoor species with matching planters.',
      },
      {
        question: 'How should I acclimatize newly delivered plants?',
        answer: 'Keep newly delivered shrubs lightly shaded for 48 hours, water thoroughly until drainage appears, and avoid high-nitrogen fertilizer for the first two weeks.',
      },
      {
        question: 'Do you deliver bulk nursery stock for large projects?',
        answer: 'Yes. We operate ventilated transport vehicles for safe multi-layer pallet and root-ball deliveries across India.',
      },
    ],
    relatedIds: ['prd-plant-gifts', 'prd-pots-planters', 'srv-gardening'],
  },
  {
    id: 'prd-plant-gifts',
    slug: 'plant-gifts',
    name: 'Plant Gifts',
    type: 'product',
    category: 'Corporate & Event Gifting',
    shortDesc: 'Curated ceramic-potted indoor gifts, festive hampers, and branded corporate event favors with care cards.',
    overview:
      'Replace disposable promotional merchandise with living gifts that stay on desks for years. Each Unigrow plant gift is hand-potted in ceramic or matte terracotta, finished with decorative river pebbles, kraft gift boxing, and printed custom branding sleeves.',
    image: '/src/assets/images/product_plant_gifts_1798338742132.jpg',
    iconName: 'Gift',
    leadTime: '5 to 10 days for bulk',
    highlights: ['Custom logo sleeves & tags', 'Break-resistant transit packing', 'Care guide inside every box'],
    benefits: [
      { title: 'Memorable Eco-Friendly Branding', description: 'Subtle wood tags, laser-etched planters, or printed ribbon sleeves present your brand tastefully.' },
      { title: 'Low-Maintenance Species', description: 'We curate hardy desk plants such as Snake Plant, Jade, Zamioculcas, and Syngonium.' },
      { title: 'Ready-to-Gift Presentation', description: 'Moisture-locked root sleeves and die-cut corrugated carriers ensure clean, spill-free unboxing.' },
      { title: 'Event & Multi-Address Fulfillment', description: 'Drop-ship individual welcome kits to remote employees or bulk-deliver to conference venues.' },
    ],
    specs: [
      { label: 'Popular Varieties', value: 'Succulents, Jade, Peace Lily, Bonsai' },
      { label: 'Planter Finishes', value: 'Matte Ceramic, Terracotta, Jute Wrap' },
      { label: 'Corporate MOQ', value: '25 units (Custom branding 50+)' },
      { label: 'Lead Time', value: '5–10 business days after artwork' },
    ],
    faqs: [
      {
        question: 'Can we customize the pot or sleeve with our company logo?',
        answer: 'Yes. We support printed outer sleeves, wooden plant stakes, and ceramic pad printing for orders above 50 units.',
      },
      {
        question: 'How long do plants stay fresh inside gift boxes?',
        answer: 'Packed with breathable vents and pre-hydrated cocopeat, most succulent and foliage gifts remain vibrant for up to 5–7 days in transit.',
      },
      {
        question: 'Do recipients get care instructions?',
        answer: 'Every box includes a concise printed care card covering watering intervals, light needs, and repotting tips.',
      },
    ],
    relatedIds: ['prd-live-plants', 'prd-pots-planters', 'prd-organic-manures'],
  },
  {
    id: 'prd-pots-planters',
    slug: 'designer-pots-planters',
    name: 'Designer Pots & Planters',
    type: 'product',
    category: 'Architectural Planters',
    shortDesc: 'FRP, terracotta, glazed ceramic, and GFRC planters engineered with balanced drainage for interiors and patios.',
    overview:
      'Architectural containers frame greenery and define thresholds, lobbies, and rooftop lounges. Our curated catalog spans lightweight fiberglass (FRP) planters for high-rises, breathable kiln-fired terracotta, and sculptural concrete vessels built to endure UV and monsoon cycles.',
    image: '/src/assets/images/product_designer_pots_1798338741999.jpg',
    iconName: 'Box',
    leadTime: '3 to 12 days',
    highlights: ['UV-stabilized FRP & ceramic', 'Precision drainage & saucers', 'Custom RAL color finishing'],
    benefits: [
      { title: 'Rooftop-Safe Weight Profiles', description: 'Reinforced FRP and composite planters reduce structural slab load by up to 70% versus stone.' },
      { title: 'All-Weather Durability', description: 'Automotive-grade UV coatings resist fading, hairline cracking, and salt air in coastal zones.' },
      { title: 'Root-Healthy Drainage', description: 'Pre-fitted drainage ports and optional matching catch trays prevent soggy roots and floor stains.' },
      { title: 'Bespoke Sizes & Finishes', description: 'Order custom trough lengths and matte charcoal, sandstone, or sage finishes for hospitality projects.' },
    ],
    specs: [
      { label: 'Materials', value: 'FRP, Terracotta, Glazed Ceramic, GFRC' },
      { label: 'Size Range', value: '6" Desk Cups to 48" Statement Urns' },
      { label: 'Custom Colors', value: 'Matte, Metallic & Stone Textures' },
      { label: 'Applications', value: 'Lobbies, Balconies, Pool Decks, Entryways' },
    ],
    faqs: [
      {
        question: 'Which planter material is best for exposed terraces?',
        answer: 'UV-stabilized FRP and GFRC handle intense sun and monsoon storms best without chipping, while unglazed terracotta suits drought-tolerant Mediterranean herbs.',
      },
      {
        question: 'Do planters come with drainage holes?',
        answer: 'Yes—outdoor planters ship pre-drilled; indoor decorative sleeves can be left sealed or paired with removable nursery liners on request.',
      },
      {
        question: 'How do I keep light-colored planters clean?',
        answer: 'Wipe exterior surfaces quarterly with mild soap and a soft cloth; avoid abrasive wire pads on matte ceramic or painted FRP.',
      },
    ],
    relatedIds: ['prd-live-plants', 'prd-cocopeat', 'srv-landscape-design'],
  },
  {
    id: 'prd-organic-manures',
    slug: 'organic-manures-fertilizers',
    name: 'Organic Manures & Fertilizers',
    type: 'product',
    category: 'Soil Nutrition',
    shortDesc: 'Lab-tested vermicompost, neem cake, bone meal, and slow-release humic blends for vibrant soil biology.',
    overview:
      'Healthy soil creates resilient plants. Our organic manures rebuild humus, improve water retention, and unlock slow-release macro- and micronutrients without salt buildup or synthetic runoff—trusted by home kitchen gardeners, estates, and organic farms.',
    image: '/src/assets/images/product_organic_manure_1798338743468.jpg',
    iconName: 'Leaf',
    leadTime: '2 to 5 days',
    highlights: ['Weed-seed & pathogen free', 'High organic carbon content', 'Slow-release root safety'],
    benefits: [
      { title: 'Non-Burning Balanced Nutrition', description: 'Gentle microbial mineralization feeds roots steadily without scorching tender seedlings or lawns.' },
      { title: 'Improved Moisture Retention', description: 'Humic-rich compost acts like a sponge inside sandy soils, reducing summer watering frequency.' },
      { title: 'Natural Soil Pest Suppression', description: 'Pure cold-pressed neem cake enriches nitrogen while deterring nematodes and soil grubs.' },
      { title: 'Retail to Bulk Farm Packaging', description: 'Available in clean 1 kg home pouches, 5 kg buckets, 25 kg woven sacks, and jumbo pallet totes.' },
    ],
    specs: [
      { label: 'Core Lines', value: 'Vermicompost, Neem Cake, FYM, Bone Meal' },
      { label: 'Pack Sizes', value: '1 kg, 5 kg, 25 kg, 50 kg, 1 MT' },
      { label: 'Moisture Control', value: 'Stabilized 20–25% for easy spreading' },
      { label: 'Compliance', value: 'Heavy-metal tested, odor-free' },
    ],
    faqs: [
      {
        question: 'How often should I apply vermicompost to potted plants?',
        answer: 'Top-dress 50 to 100 grams per medium pot once every 4 to 6 weeks, gently working it into the top inch of soil before watering.',
      },
      {
        question: 'Is neem cake safe for indoor plants and pets?',
        answer: 'Neem cake is plant-derived and biodegradable. We recommend mixing it below the top layer of soil and keeping bags sealed away from curious pets.',
      },
      {
        question: 'Do you offer bulk tonnage pricing for farms?',
        answer: 'Yes. Contact our sales or export desk with your monthly tonnage requirement for direct mill pricing and lab analysis sheets.',
      },
    ],
    relatedIds: ['prd-bio-fertilizers', 'prd-cocopeat', 'srv-gardening'],
  },
  {
    id: 'prd-bio-fertilizers',
    slug: 'bio-fertilizers',
    name: 'Bio Fertilizers',
    type: 'product',
    category: 'Microbial Inputs',
    shortDesc: 'Live Rhizobium, Azospirillum, PSB, KMB, and Trichoderma viride formulations in liquid and carrier bases.',
    overview:
      'Formulated in controlled fermentation units, Unigrow bio fertilizers harness beneficial soil microbes to fix atmospheric nitrogen, solubilize locked phosphorus and potassium, and shield roots from damping-off and wilt pathogens naturally.',
    image: '/src/assets/images/product_bio_fertilizer_1798338743084.jpg',
    iconName: 'FlaskConical',
    leadTime: '3 to 7 days',
    highlights: ['High verified CFU counts', 'Drip-friendly liquid options', 'Long ambient shelf stability'],
    benefits: [
      { title: 'Lower Synthetic Input Costs', description: 'Microbial nutrient mobilization helps commercial growers reduce chemical NPK loads responsibly.' },
      { title: 'Stronger Root Architecture', description: 'Active rhizosphere colonization promotes deeper fibrous roots for improved drought tolerance.' },
      { title: 'Drip & Drench Compatibility', description: 'Ultra-filtered liquid strains flow cleanly through 120-mesh irrigation emitters with zero residue.' },
      { title: 'Batch-Tested Purity', description: 'Every lot undergoes colony-forming unit (CFU) verification and contamination screening.' },
    ],
    specs: [
      { label: 'Strains Available', value: 'Azospirillum, PSB, KMB, Trichoderma, Pseudomonas' },
      { label: 'Carriers', value: 'Liquid (Drip) & Lignite/Talc Powder' },
      { label: 'Shelf Life', value: '12 months sealed in cool shade' },
      { label: 'Pack Sizes', value: '250 ml, 1 L, 5 L, 20 L Drums, 1 kg Packs' },
    ],
    faqs: [
      {
        question: 'Can bio fertilizers be mixed with chemical pesticides?',
        answer: 'No. Avoid tank-mixing live microbes with chemical fungicides or copper sprays; maintain at least a 7-day gap between applications.',
      },
      {
        question: 'What is the best time of day to apply liquid bio inputs?',
        answer: 'Apply during early morning or late evening hours into moist soil so beneficial cultures establish rapidly away from direct UV rays.',
      },
      {
        question: 'Are export documentation and COA sheets available?',
        answer: 'Yes. Certificates of Analysis (COA), MSDS, and phytosanitary clearance support are provided for international B2B shipments.',
      },
    ],
    relatedIds: ['prd-organic-manures', 'prd-cocopeat', 'prd-greenhouse'],
  },
  {
    id: 'prd-cocopeat',
    slug: 'cocopeat',
    name: 'Cocopeat',
    type: 'product',
    category: 'Hydroponics & Export',
    shortDesc: 'Low-EC washed and buffered 5 kg blocks, 650 g bricks, and bulk jumbo bales for nurseries and global farms.',
    overview:
      'Sourced directly from South Indian coconut processing belts, Unigrow cocopeat is triple-washed, sun-dried on concrete yards, sieved, and hydraulically compressed into uniform 5:1 expansion blocks. Ideal for commercial hydroponics, propagation trays, and soil conditioning worldwide.',
    image: '/src/assets/images/product_cocopeat_1798338744627.jpg',
    iconName: 'Layers',
    leadTime: '1 to 3 weeks (Exports)',
    highlights: ['Low EC (< 0.5 mS/cm) washed', 'Balanced 5.5–6.5 pH', 'FCL & LCL export packing'],
    benefits: [
      { title: 'Consistent Low-EC Quality', description: 'Triple-washed and optional calcium-buffered grades protect sensitive berries, tomatoes, and orchids.' },
      { title: 'High Water & Air Porosity', description: 'Retains 8–9x its dry weight in moisture while preventing root compaction and hypoxia.' },
      { title: 'Renewable Peat-Moss Alternative', description: '100% biodegradable coconut husk byproduct supporting sustainable global horticulture.' },
      { title: 'Container-Optimized Compression', description: 'Up to 26 MT loaded cleanly into a single 40-ft High Cube container on heat-treated ISPM-15 pallets.' },
    ],
    specs: [
      { label: 'EC Grade', value: 'Low EC (< 0.5) / High EC (> 1.0)' },
      { label: 'Block Formats', value: '650 g Brick, 5 kg Block, 25 kg Bale, Jumbo' },
      { label: 'Expansion Ratio', value: '70–75 L per 5 kg block' },
      { label: '40ft HC Capacity', value: '22–26 MT palletized / floor-loaded' },
    ],
    faqs: [
      {
        question: 'What is the difference between washed and buffered cocopeat?',
        answer: 'Washed cocopeat removes excess sodium and potassium salts, while buffered cocopeat is additionally treated with calcium nitrate to stabilize cation exchange sites for high-value hydroponics.',
      },
      {
        question: 'Do you provide custom branding for retail bricks?',
        answer: 'Yes. We shrink-wrap 650 g retail bricks and 5 kg blocks with custom private-label inserts for international garden centers.',
      },
      {
        question: 'How is export moisture controlled before container stuffing?',
        answer: 'Blocks are dried below 15% moisture on paved yards, moisture-checked before compression, and loaded with container desiccant packs.',
      },
    ],
    relatedIds: ['prd-grow-bags', 'prd-greenhouse', 'prd-organic-manures'],
  },
  {
    id: 'prd-grow-bags',
    slug: 'grow-bags',
    name: 'Grow Bags',
    type: 'product',
    category: 'Protected Cultivation',
    shortDesc: 'UV-stabilized HDPE terrace grow bags and coir hydroponic slab bags with pre-punched drain holes.',
    overview:
      'Built for urban kitchen gardens and commercial polyhouses alike, Unigrow grow bags offer superior air-pruning, thermal root protection, and effortless drainage. Available in classic green/orange dual-layer HDPE and white-on-black reflective greenhouse slabs.',
    image: '/src/assets/images/product_grow_bags_1798338744661.jpg',
    iconName: 'Package',
    leadTime: '3 to 10 days',
    highlights: ['3–5 year UV-treated HDPE', 'Dual-color heat reflection', 'Custom sizes & slab punching'],
    benefits: [
      { title: 'Root Temperature Regulation', description: 'Reflective outer layers deflect harsh afternoon heat while dark inner walls keep roots sheltered.' },
      { title: 'Clean Rooftop Flexibility', description: 'Zero permanent beds needed—reconfigure vegetable layouts seasonally with neat floor drainage.' },
      { title: 'Reinforced Seam Stitching', description: 'Thick virgin-grade 200–300 GSM film resists tearing under saturated potting mixes and monsoon rains.' },
      { title: 'Pre-Punched Export Coir Slabs', description: 'Ready-to-plant 100×15×12 cm cocopeat grow bags punched to custom dripper and plant-hole layouts.' },
    ],
    specs: [
      { label: 'HDPE Thickness', value: '220 – 300 GSM UV-stabilized' },
      { label: 'Standard Sizes', value: '9×9" to 24×24", plus Rectangular Beds' },
      { label: 'Hydroponic Slabs', value: '100×15×10 / 12 / 15 cm custom mixes' },
      { label: 'Lifespan', value: '3–5 years outdoor exposure' },
    ],
    faqs: [
      {
        question: 'Which grow bag size suits tomatoes, chilies, and greens?',
        answer: 'Leafy greens thrive in shallow 18×6" or 24×9" rectangular bags, while fruiting tomatoes, brinjal, and capsicum perform best in 12×12" or 15×15" bags.',
      },
      {
        question: 'What potting mix should I fill them with?',
        answer: 'We recommend a lightweight 40% cocopeat, 30% aged vermicompost, 25% red earth or perlite, and 5% neem cake blend for optimal drainage.',
      },
      {
        question: 'Can you customize dripper holes on export coir slabs?',
        answer: 'Yes. Plant holes, dripper slits, and drain slots are laser- or die-cut per your greenhouse crop spacing diagram prior to compression.',
      },
    ],
    relatedIds: ['prd-cocopeat', 'prd-greenhouse', 'srv-irrigation'],
  },
  {
    id: 'prd-greenhouse',
    slug: 'greenhouse-materials',
    name: 'Greenhouse Materials',
    type: 'product',
    category: 'Agri Infrastructure',
    shortDesc: 'UV polyfilms, agro shade nets, insect meshes, weed mats, mulching film, and trellising accessories.',
    overview:
      'Protect crop yields against extreme heat, monsoon washouts, and airborne pests with commercial-grade greenhouse consumables. Every film, net, and ground cover is tested for tensile strength, light diffusion, and multi-season UV resistance.',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-25_at_2.41.18_PM_a57c96d9.jpeg',
    iconName: 'Sun',
    leadTime: '3 to 10 days',
    highlights: ['50% / 75% / 90% shade nets', '200-micron anti-drip polyfilm', '40–50 mesh insect netting'],
    benefits: [
      { title: 'Controlled Microclimate', description: 'Diffuse light evenly across polyhouse canopies to prevent leaf scorch and raise marketable yields.' },
      { title: 'Reliable Pest Barrier', description: 'Tight mono-filament insect mesh dramatically cuts thrips, whitefly, and aphid pressure without heavy spraying.' },
      { title: 'Superior Weed & Water Control', description: 'Permeable woven ground-cover mats suppress weeds while keeping aisles dry and mud-free.' },
      { title: 'Full Hardware Ecosystem', description: 'Aluminum locking profiles, zig-zag spring wires, clips, and plant-support hooks supplied alongside rolls.' },
    ],
    specs: [
      { label: 'Shade Net Factors', value: '35%, 50%, 75%, 90% (Green/White/Black)' },
      { label: 'Polyfilm Gauge', value: '200 Micron UV-diffused anti-drip' },
      { label: 'Weed Mat GSM', value: '100 – 120 GSM permeable PP' },
      { label: 'Roll Widths', value: '1 m to 9 m standard & cut lengths' },
    ],
    faqs: [
      {
        question: 'Which shade net percentage works best for home terrace gardens?',
        answer: 'A 50% green or white agro shade net softens harsh afternoon sun for vegetables and flowering plants while preserving airflow.',
      },
      {
        question: 'How long does 200-micron UV polyfilm typically last?',
        answer: 'Properly tensioned with spring-lock profiles and away from sharp edges, commercial UV polyfilm delivers 3 to 5 years of reliable service.',
      },
      {
        question: 'Can you supply complete polyhouse material kits?',
        answer: 'Yes. Share your structure length, width, and gutter height and we will issue a complete bill of materials for films, nets, mats, and clips.',
      },
    ],
    relatedIds: ['prd-grow-bags', 'srv-irrigation', 'prd-cocopeat'],
  },
  {
    id: 'prd-garden-tools',
    slug: 'garden-tools',
    name: 'Garden Tools',
    type: 'product',
    category: 'Hand & Power Equipment',
    shortDesc: 'Hardened-steel secateurs, pruning saws, hedge shears, soil augers, watering cans, and ergonomic tool kits.',
    overview:
      'Precision tools turn routine upkeep into effortless craft. Used daily by our own AMC crews, Unigrow’s curated range of forged carbon-steel pruners, balanced spades, brass sprayers, and telescopic pole saws delivers clean cuts that heal fast.',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-25_at_3.11.39_PM_36c9a949.jpeg',
    iconName: 'Wrench',
    leadTime: '2 to 4 days',
    highlights: ['Forged high-carbon steel blades', 'Non-slip ergonomic grips', 'Spare blades & springs stocked'],
    benefits: [
      { title: 'Cleaner Botanical Cuts', description: 'Sharp bypass blades slice living stems cleanly without crushing tissue, preventing fungal entry.' },
      { title: 'Crew-Tested Durability', description: 'Every model is field-vetted by our full-time maintenance teams before entering the retail catalog.' },
      { title: 'Comfortable All-Day Balance', description: 'Lightweight alloy handles and shock-absorbing bumpers reduce wrist strain on large estates.' },
      { title: 'Starter & Pro Kits', description: 'Choose curated 5-piece balcony pouches or full commercial contractor sets with replacement parts.' },
    ],
    specs: [
      { label: 'Core Range', value: 'Secateurs, Loppers, Shears, Trowels, Sprayers' },
      { label: 'Blade Alloy', value: 'SK-5 / Forged High-Carbon Steel' },
      { label: 'Handle Options', value: 'Anodized Aluminum, Ash Wood, TPR Grip' },
      { label: 'Support', value: 'Sharpening guidance & spare springs' },
    ],
    faqs: [
      {
        question: 'What is the difference between bypass and anvil pruners?',
        answer: 'Use bypass secateurs for crisp cuts on live green stems and roses; reserve anvil pruners for thicker deadwood and dry branches.',
      },
      {
        question: 'How should I maintain steel pruning blades?',
        answer: 'Wipe sap away with rubbing alcohol after each session, dry thoroughly, and apply a thin drop of mineral oil to the pivot bolt and cutting edge.',
      },
      {
        question: 'Do you offer wholesale rates for nurseries and landscapers?',
        answer: 'Yes. Commercial landscape teams can order mixed carton packs with institutional trade pricing.',
      },
    ],
    relatedIds: ['srv-maintenance', 'srv-gardening', 'prd-pots-planters'],
  },
];

export const SERVICES = CATALOG_ITEMS.filter((i) => i.type === 'service');
export const PRODUCTS = CATALOG_ITEMS.filter((i) => i.type === 'product');

export const PROJECTS: ProjectItem[] = [
  {
    id: 'prj-1',
    title: 'Heritage Parterre Courtyard',
    location: 'Coimbatore, TN',
    category: 'Landscaping',
    area: '18,500 sq ft',
    year: '2026',
    image: '/assets/aistudio/image_1d657ee1.jpg',
    summary: 'Symmetrical boxwood knot beds, crushed gravel walks, and perennial pollinator pockets framing a stone bench.',
  },
  {
    id: 'prj-2',
    title: 'Cypress Reflecting Canal',
    location: 'Kochi, KL',
    category: 'Fountains',
    area: '34,000 sq ft',
    year: '2025',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-25_at_3.11.40_PM_5c020ce9.jpeg',
    summary: 'Architectural reflecting waterway edged with clipped cypress towers and wildflower bank plantings.',
  },
  {
    id: 'prj-3',
    title: 'Formal Campus Axis',
    location: 'Chennai, TN',
    category: 'Irrigation',
    area: '1.8 Acres',
    year: '2025',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-25_at_3.50.47_PM_2b769588.jpeg',
    summary: 'Precision curved lawn and central floral parterre irrigated via automated subsurface moisture zones.',
  },
  {
    id: 'prj-4',
    title: 'Hydrangea Woodland Walk',
    location: 'Bengaluru, KA',
    category: 'Gardening',
    area: '6,800 sq ft',
    year: '2025',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-25_at_2.41.33_PM_b3b50c64.jpeg',
    summary: 'Layered shade beds bursting with blue, violet, and pink hydrangeas bordered by mature canopy trees.',
  },
  {
    id: 'prj-5',
    title: 'Perennial Estate Lawn',
    location: 'Pollachi, TN',
    category: 'Maintenance',
    area: '2.2 Acres',
    year: '2024',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-25_at_3.50.48_PM_3afbbd32.jpeg',
    summary: 'Weekly edging, organic top-dressing, and seasonal border rotation keeping lawns immaculate year-round.',
  },
  {
    id: 'prj-6',
    title: 'Poolside Tropical Deck',
    location: 'Ooty, TN',
    category: 'Landscaping',
    area: '9,200 sq ft',
    year: '2026',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-25_at_2.42.10_PM_262ec0aa.jpeg',
    summary: 'Relaxed gravel-mulch garden bed uniting ornamental grasses, palms, and flowering shrubs beside a plunge pool.',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'tm-1',
    name: 'Arvind Subramanian',
    role: 'Founder & Managing Director',
    department: 'Leadership',
    experience: '14 yrs experience',
    bio: 'Leads Unigrow’s landscape architecture division and oversees international agricultural export partnerships across 12+ markets.',
    initials: 'AS',
    accentBg: 'bg-[#163B2A] text-white',
  },
  {
    id: 'tm-2',
    name: 'Meera Krishnan',
    role: 'Principal Landscape Architect',
    department: 'Architecture',
    experience: '11 yrs experience',
    bio: 'Specializes in climate-responsive master planning, natural stone hardscaping, and resort courtyard compositions.',
    initials: 'MK',
    accentBg: 'bg-[#D95A22] text-white',
  },
  {
    id: 'tm-3',
    name: 'Karthik Rajendran',
    role: 'Head of Horticulture & Soil Science',
    department: 'Horticulture',
    experience: '12 yrs experience',
    bio: 'Directs nursery propagation, organic manure formulations, bio-fertilizer trials, and client AMC health protocols.',
    initials: 'KR',
    accentBg: 'bg-[#2E5341] text-white',
  },
  {
    id: 'tm-4',
    name: 'Deepa Narayanan',
    role: 'Operations & Export Logistics Lead',
    department: 'Operations',
    experience: '9 yrs experience',
    bio: 'Manages container stuffing, ISPM-15 palletization, phytosanitary documentation, and on-time global freight coordination.',
    initials: 'DN',
    accentBg: 'bg-[#3D4C44] text-white',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'tst-1',
    quote: 'UNIGROW transformed two acres of bare red earth into a layered resort courtyard with an automated drip system. Our water usage dropped sharply while guest reviews consistently highlight the gardens.',
    name: 'Raghavan Menon',
    title: 'General Manager',
    organization: 'Windfern Retreat, Coonoor',
    projectType: 'Turnkey Landscape & Irrigation',
    initials: 'RM',
  },
  {
    id: 'tst-2',
    quote: 'We import six 40-ft HC containers of low-EC cocopeat blocks and grow slabs from Unigrow every quarter. Moisture readings, EC reports, and pallet packaging arrive consistent to spec every single shipment.',
    name: 'Henrik Lindholm',
    title: 'Procurement Director',
    organization: 'NordGrow Horticulture AB, Sweden',
    projectType: 'Global Cocopeat Exports',
    initials: 'HL',
  },
  {
    id: 'tst-3',
    quote: 'Their AMC team has maintained our corporate campus for four straight years. Lawns stay dense through peak summer, seasonal beds rotate on schedule, and every pest concern is handled organically.',
    name: 'Ananya Deshmukh',
    title: 'Head of Facilities',
    organization: 'Kovai Tech Park, Coimbatore',
    projectType: 'Garden Maintenance (AMC)',
    initials: 'AD',
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'blg-1',
    title: 'Choosing Low-EC Cocopeat for Commercial Hydroponics',
    category: 'Exports & Growing Media',
    date: '14 Dec 2026',
    readTime: '5 min read',
    author: 'Karthik Rajendran',
    excerpt: 'Understand electrical conductivity thresholds, calcium buffering, and block expansion testing before placing your next container order.',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-25_at_2.41.36_PM_e5e913ee.jpeg',
    content: [
      'Raw coconut husk pith naturally contains elevated levels of sodium and potassium ions. For ornamental landscaping or tough avenue trees, high-EC material can be blended into field soil. For commercial hydroponics—especially berries, bell peppers, and orchids—excess salts restrict root water uptake and stunt early vigor.',
      'Triple-washed cocopeat reduces EC below 0.5 mS/cm using soft, low-TDS rinse water. For high-precision Dutch bucket and grow-slab crops, calcium-nitrate buffering goes a step further by displacing remaining monovalent sodium ions from the coir exchange complex so plants absorb balanced calcium and magnesium from day one.',
      'Before clearing a full 40-ft container shipment, always review the batch lab sheet covering EC, pH (ideally 5.5–6.5), moisture content below 15%, sand percentage, and verified expansion volume per 5 kg block.',
    ],
  },
  {
    id: 'blg-2',
    title: 'Designing Low-Water Shaded Courtyard Gardens',
    category: 'Landscape Design',
    date: '02 Dec 2026',
    readTime: '4 min read',
    author: 'Meera Krishnan',
    excerpt: 'Stone paving, layered ferns, and passive evaporative cooling transform compact patios into calm all-season retreats.',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-25_at_2.41.35_PM_dce9fafe.jpeg',
    content: [
      'Compact courtyards thrive when paving permeability, overhead shade, and container drainage work together. Setting irregular natural stone flagstones over compacted gravel lets rainwater recharge root zones instead of pooling against walls.',
      'Group shade-tolerant ferns, philodendrons, and dwarf palms in breathable terracotta troughs under mature canopies, pairing them with warm low-voltage perimeter lights for evening usability.',
      'Pair hydro-zoning with morning-only automated micro-drip cycles regulated by a simple rain cutoff sensor so shaded beds stay lush with minimal water demand.',
    ],
  },
  {
    id: 'blg-3',
    title: 'Sculpting Evergreen Topiaries for Year-Round Structure',
    category: 'Horticulture',
    date: '19 Nov 2026',
    readTime: '6 min read',
    author: 'Meera Krishnan',
    excerpt: 'Clean geometric cones and silver foliage borders bring architectural discipline and lasting winter interest to lawns.',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-25_at_2.41.31_PM_88049d1c.jpeg',
    content: [
      'Formal evergreens act as the permanent bones of a garden long after seasonal annuals finish blooming. Positioning conical topiaries in odd-numbered rhythms guides the eye smoothly toward benches, entrances, or distant focal trees.',
      'Always prune slightly wider at the base than at the tip so sunlight reaches lower skirts evenly, preventing bare brown hollows near ground level.',
      'Contrast deep clipped greens against dusty silver dusty-miller or vibrant pink bedding borders for effortless photographic balance in both overcast and bright midday light.',
    ],
  },
  {
    id: 'blg-4',
    title: 'Seasonal Checklist for Terrace Kitchen Gardens in Grow Bags',
    category: 'Urban Gardening',
    date: '05 Nov 2026',
    readTime: '4 min read',
    author: 'Karthik Rajendran',
    excerpt: 'How to blend lightweight cocopeat, vermicompost, and neem cake to maximize rooftop vegetable yields in UV-stabilized bags.',
    image: '',
    content: [
      'Rooftop vegetables face stronger wind, harsher reflected slab heat, and faster drying than in-ground beds. Choosing thick UV-stabilized HDPE grow bags lined with a light outer face keeps root zones noticeably cooler through peak afternoon sun.',
      'Skip heavy clay soil that compacts inside containers and strains roof slabs. Blend 40% rinsed cocopeat, 30% mature vermicompost, 25% airy loam or perlite, and 5% neem cake to deliver balanced aeration, slow-release nutrition, and built-in root protection.',
      'Every four weeks, scratch a generous handful of vermicompost into the top layer, inspect the undersides of leaves early in the morning, and rotate heavy feeders like tomatoes and chilies out of exhausted pots after each harvest.',
    ],
  },
  {
    id: 'blg-5',
    title: 'How Bio Fertilizers Rebuild Tired Commercial Soils',
    category: 'Soil Health',
    date: '22 Oct 2026',
    readTime: '5 min read',
    author: 'Karthik Rajendran',
    excerpt: 'Practical application timings for Azospirillum, PSB, and Trichoderma viride across orchards, nurseries, and turf lawns.',
    image: '',
    content: [
      'Years of heavy synthetic fertilizer use can leave agricultural and estate soils compacted with locked-up phosphorus and declining microbial life. Introducing targeted bio fertilizers restores natural nutrient cycling so plants extract more value from every watering.',
      'Liquid drip-grade strains such as Azospirillum and Phosphate Solubilizing Bacteria (PSB) work cleanly through standard 120-mesh irrigation filters when applied at dusk into moist root zones. Meanwhile, Trichoderma viride drenches help guard tender seedlings against damping-off and root rot.',
      'Store all live microbial formulations in shaded cool spaces below 30°C, verify manufacturing batch dates, and separate applications by at least one week from chemical fungicides for reliable colony establishment.',
    ],
  },
  {
    id: 'blg-6',
    title: 'Preparing Export Shipments: Palletization & Phytosanitary Specs',
    category: 'Exports & Logistics',
    date: '08 Oct 2026',
    readTime: '5 min read',
    author: 'Deepa Narayanan',
    excerpt: 'Inside Unigrow’s Pollachi processing park: heat-treated pallets, moisture logs, and port-to-port documentation standards.',
    image: '',
    content: [
      'Reliable agricultural exporting is won inside the warehouse long before a vessel leaves Tuticorin or Cochin port. Each cocopeat block and grow slab lot at Unigrow undergoes dual digital moisture checks, compression uniformity weighing, and stretch-wrapped corner-board reinforcement.',
      'Shipments to Europe, North America, Australia, and Japan ride on stamped ISPM-15 heat-treated wooden pallets, secured with tensioned PET strapping and container desiccant strips to protect cargo against ocean condensation.',
      'Our export desk coordinates Certificates of Origin, Phytosanitary Certificates, Fumigation Certificates where mandated, EC/pH lab reports, and real-time bill-of-lading tracking so importers experience smooth customs clearance on arrival.',
    ],
  },
];

export const BRANCH_LOCATIONS: BranchLocation[] = [
  {
    id: 'loc-hq',
    label: 'Corporate Office & Design Studio',
    name: 'UNIGROW — Race Course Studio',
    address: '48 Race Course Road, Near Thomas Park, Coimbatore, Tamil Nadu 641018, India',
    hours: 'Mon – Sat · 9:30 AM – 6:30 PM',
    phone: '+91 98422 41890',
    whatsapp: 'https://wa.me/919842241890?text=Hello%20UNIGROW%2C%20I%20would%20like%20to%20book%20a%20landscape%20consultation.',
    email: 'hello@unigrowgardendesign.com',
    notes: 'Architectural consultations, 3D plan presentations, commercial RFPs, and AMC contract desks.',
  },
  {
    id: 'loc-showroom',
    label: 'Showroom & Retail Nursery',
    name: 'Unigrow Garden Center — Peelamedu',
    address: '112 Avinashi Road, Peelamedu, Coimbatore, Tamil Nadu 641004, India',
    hours: 'Daily · 8:30 AM – 7:30 PM',
    phone: '+91 98422 41891',
    whatsapp: 'https://wa.me/919842241891?text=Hello%20Unigrow%20Showroom%2C%20I%20have%20a%20product%20enquiry.',
    email: 'showroom@unigrowgardendesign.com',
    notes: 'Walk-in live plants, designer pots, organic fertilizers, grow bags, garden tools, and corporate plant gifting.',
  },
  {
    id: 'loc-warehouse',
    label: 'Warehouse & Export Factory',
    name: 'Unigrow Agro Processing Park — Pollachi Road',
    address: 'Plot 14, SIDCO Agricultural Park, Pollachi Main Road, Coimbatore, Tamil Nadu 642001, India',
    hours: 'Mon – Sat · 8:00 AM – 6:00 PM',
    phone: '+91 98422 41892',
    whatsapp: 'https://wa.me/919842241892?text=Hello%20Unigrow%20Exports%2C%20I%20would%20like%20a%20bulk%20export%20quote.',
    email: 'exports@unigrowgardendesign.com',
    notes: 'Cocopeat washing & compression yard, bio-fertilizer formulation unit, ISPM-15 pallet packing, and 40-ft HC container loading.',
  },
];

export const EXPORT_DESTINATIONS: ExportDestination[] = [
  {
    region: 'Europe',
    countries: ['Netherlands', 'Sweden', 'Germany', 'United Kingdom', 'Spain'],
    primaryProducts: 'Low-EC Buffered Cocopeat Blocks, Coir Grow Slabs',
    transitWindow: '22 – 28 days (Tuticorin / Cochin to Rotterdam)',
  },
  {
    region: 'Middle East',
    countries: ['United Arab Emirates', 'Saudi Arabia', 'Oman', 'Qatar'],
    primaryProducts: 'Landscaping Cocopeat, Bio Fertilizers, Shade Nets, Pots',
    transitWindow: '7 – 12 days (To Jebel Ali / Dammam)',
  },
  {
    region: 'North America',
    countries: ['United States', 'Canada'],
    primaryProducts: 'Retail 650 g Coir Bricks, 5 kg Blocks, Organic Inputs',
    transitWindow: '30 – 38 days (East & West Coast Ports)',
  },
  {
    region: 'Asia-Pacific',
    countries: ['Australia', 'Singapore', 'Malaysia', 'Japan'],
    primaryProducts: 'Double-Washed Hydroponic Substrates, Husk Chips',
    transitWindow: '14 – 24 days (Fremantle / Singapore / Yokohama)',
  },
];

export const EXPORT_SPECS = [
  { product: '5 kg Cocopeat Block (Low EC)', format: '30 × 30 × 12 cm', ec: '< 0.5 mS/cm', load40hc: '24 – 26 MT (Palletized)' },
  { product: '650 g Retail Coir Brick', format: '20 × 10 × 5 cm', ec: '< 0.5 mS/cm', load40hc: '36,000 – 40,000 units' },
  { product: 'Hydroponic Coir Grow Slab', format: '100 × 15 × 12 cm', ec: 'Washed / Buffered', load40hc: '6,800 – 7,600 slabs' },
  { product: 'Organic Vermicompost / Neem Cake', format: '25 kg / 50 kg PP Bag', ec: 'Lab Verified', load40hc: '24 – 25 MT' },
  { product: 'Bio Fertilizer Liquid Range', format: '1 L / 5 L / 20 L HDPE', ec: 'High CFU Count', load40hc: 'Custom LCL / 20ft FCL' },
];
