export const company = {
  name: 'Koteswari Engineering Works',
  shortName: 'Koteswari Engineering',
  tagline: 'Precision turned components for critical industries',
  location: 'Hyderabad, Telangana, India',
  phones: ['+91 XXXXX XXXXX', '+91 XXXXX XXXXX'],
  emails: ['info@koteswariengg.com', 'sales@koteswariengg.com'],
  hours: 'Mon - Sat | 9:00 AM - 6:00 PM',
  whatsappUrl:
    "https://api.whatsapp.com/send?phone=+91XXXXXXXXXX&text=Hello, I'd like to enquire about your precision components.",
};

export const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/products', label: 'Products' },
  { path: '/manufacturing-capabilities', label: 'Capabilities' },
  { path: '/quality-assurance', label: 'Quality' },
  { path: '/certifications', label: 'Standards' },
  { path: '/contact', label: 'Contact' },
];

export const heroStats = [
  { count: 25, suffix: '+', label: 'Years in precision manufacturing' },
  { count: 9, suffix: '', label: 'PMT Traub automatic lathes' },
  { count: 10, suffix: '+', label: 'Industries supported' },
];

export const homeStats = [
  { icon: 'fa-calendar-days', count: 25, suffix: '+', label: 'Years of operating experience' },
  { icon: 'fa-gears', count: 9, suffix: '', label: 'Dedicated PMT Traub machines' },
  { icon: 'fa-building-shield', count: 10, suffix: '+', label: 'Critical industrial sectors served' },
  { icon: 'fa-stopwatch', count: 24, suffix: 'h', label: 'Typical quote turnaround target' },
];

export const homeHighlights = [
  {
    icon: 'fa-crosshairs',
    title: 'Repeatable precision',
    text: 'Built for turned components where tolerance discipline and consistent batches matter.',
  },
  {
    icon: 'fa-layer-group',
    title: 'Material flexibility',
    text: 'From stainless steels and brass to aluminum, carbon steels, and special alloys.',
  },
  {
    icon: 'fa-clipboard-check',
    title: 'Inspection-first workflow',
    text: 'In-process checks, final verification, and traceable documentation for critical parts.',
  },
  {
    icon: 'fa-handshake-angle',
    title: 'Responsive partnership',
    text: 'A practical team for repeat orders, custom drawings, and production-ready discussions.',
  },
];

export const homeProducts = [
  {
    title: 'Instrumentation Components',
    image: '/images/product_instrumentation.png',
    description: 'Tube fittings, ferrules, adaptors, and compression hardware for process control systems.',
    items: ['Ferrules', 'Adaptors', 'Reducers', 'Connectors'],
  },
  {
    title: 'Valve Components',
    image: '/images/product_valve.png',
    description: 'Precision internals and turned parts for critical flow-control assemblies.',
    items: ['Valve stems', 'Bonnets', 'Seats', 'Gland nuts'],
  },
  {
    title: 'Sensor Components',
    image: '/images/product_sensor.png',
    description: 'Robust housings and adaptor components for temperature and pressure instrumentation.',
    items: ['Sensor housings', 'RTD adaptors', 'Probe parts'],
  },
  {
    title: 'Industrial Hardware',
    image: '/images/product_hardware.png',
    description: 'Custom and repeat hardware components for OEMs, automation systems, and assemblies.',
    items: ['Bushes', 'Sleeves', 'Pins', 'Spacers'],
  },
  {
    title: 'Railway Components',
    image: '/images/product_railway.png',
    description: 'Turned and special components for railway and metro infrastructure requirements.',
    items: ['Brake fittings', 'Cable parts', 'Electrical hardware'],
  },
  {
    title: 'Nuclear Components',
    image: '/images/product_nuclear.png',
    description: 'High-grade SS316L components manufactured with stringent attention to traceability.',
    items: ['SS316L parts', 'Adaptors', 'Sleeves', 'Bushes'],
  },
];

export const homeIndustries = [
  { icon: 'fa-gauge-high', title: 'Instrumentation', subtitle: 'Process fittings and control hardware' },
  { icon: 'fa-oil-well', title: 'Oil and Gas', subtitle: 'Components for demanding operating environments' },
  { icon: 'fa-flask-vial', title: 'Chemical and Pharma', subtitle: 'Corrosion-resistant turned parts' },
  { icon: 'fa-bolt', title: 'Power Generation', subtitle: 'Precision components for plant equipment' },
  { icon: 'fa-train', title: 'Railways and Metro', subtitle: 'Infrastructure and rolling stock parts' },
  { icon: 'fa-atom', title: 'Nuclear', subtitle: 'Traceable precision parts in SS316L' },
];

export const materials = [
  'SS304',
  'SS316',
  'SS316L',
  'Brass',
  'Aluminum',
  'Mild Steel',
  'EN Series Steels',
  'Special Alloys',
];

export const aboutValues = [
  {
    icon: 'fa-gears',
    title: 'Manufacturing depth',
    text: 'Built around PMT Traub turning expertise and the discipline required for repeat production.',
  },
  {
    icon: 'fa-microscope',
    title: 'Quality confidence',
    text: 'Inspection and documentation are treated as part of delivery, not as an afterthought.',
  },
  {
    icon: 'fa-compass-drafting',
    title: 'Drawing-led execution',
    text: 'We work from customer drawings, application constraints, and real production expectations.',
  },
];

export const whyChooseUs = [
  {
    icon: 'fa-cogs',
    title: 'PMT Traub expertise',
    text: 'Our shop is built around PMT Traub automatic lathes for repeatability, throughput, and dimensional control.',
  },
  {
    icon: 'fa-award',
    title: 'Long-term credibility',
    text: 'A proven track record across industries where part reliability, tolerance control, and delivery consistency matter.',
  },
  {
    icon: 'fa-ruler-combined',
    title: 'Tight tolerance mindset',
    text: 'Each production run is approached with a process discipline designed to reduce variation and rework.',
  },
  {
    icon: 'fa-file-shield',
    title: 'Traceable quality practices',
    text: 'Inspection planning, calibrated instruments, and record keeping support dependable component delivery.',
  },
  {
    icon: 'fa-swatchbook',
    title: 'Broad material coverage',
    text: 'We machine stainless grades, brass, aluminum, mild steel, EN steels, and application-specific alloys.',
  },
  {
    icon: 'fa-truck-fast',
    title: 'Responsive execution',
    text: 'From quote stage to dispatch, the process is shaped to keep communication crisp and delivery dependable.',
  },
];

export const productCategories = [
  {
    id: 'instrumentation',
    icon: 'fa-gauge-high',
    title: 'Instrumentation Components',
    image: '/images/product_instrumentation.png',
    imageFirst: true,
    description:
      'High-precision tube fittings and turned parts used in process instrumentation, analyzers, and control loops.',
    items: [
      { icon: 'fa-circle-dot', title: 'Ferrules', text: 'Front and back ferrules for compression fitting assemblies.' },
      { icon: 'fa-link', title: 'Tube Connectors', text: 'Reliable turned connectors for process lines and panel assemblies.' },
      { icon: 'fa-plug-circle-bolt', title: 'Adaptors and Reducers', text: 'Transition components for size conversion and interface matching.' },
      { icon: 'fa-ring', title: 'Compression Nuts', text: 'Precision nuts for consistent fit and assembly retention.' },
    ],
  },
  {
    id: 'valve',
    icon: 'fa-sliders',
    title: 'Valve Components',
    image: '/images/product_valve.png',
    imageFirst: false,
    description:
      'Critical turned parts for valves, flow-control units, and related industrial assemblies.',
    items: [
      { icon: 'fa-arrows-up-down', title: 'Valve Stems', text: 'Precision-turned stems for repeatable motion and sealing performance.' },
      { icon: 'fa-circle', title: 'Seats', text: 'Turned sealing interfaces for dependable valve closure.' },
      { icon: 'fa-screwdriver-wrench', title: 'Bonnets and Gland Nuts', text: 'Assembly-critical hardware for valve body integration.' },
      { icon: 'fa-bolt', title: 'Retainers and Specials', text: 'Custom turned internals built to the required geometry and finish.' },
    ],
  },
  {
    id: 'sensor',
    icon: 'fa-wave-square',
    title: 'Sensor Components',
    image: '/images/product_sensor.png',
    imageFirst: true,
    description:
      'Protective housings, adaptors, and mounting parts for pressure, temperature, and instrumentation sensors.',
    items: [
      { icon: 'fa-house', title: 'Sensor Housings', text: 'Machined housings for dependable fit and field durability.' },
      { icon: 'fa-temperature-high', title: 'Thermowell Adaptors', text: 'Adaptors for temperature-probe integration and secure mounting.' },
      { icon: 'fa-crosshairs', title: 'Probe Holders', text: 'Precision supports and holders for stable installation.' },
      { icon: 'fa-circle-nodes', title: 'RTD and Pressure Adaptors', text: 'Turned interface parts for instrumentation sensor assemblies.' },
    ],
  },
  {
    id: 'hardware',
    icon: 'fa-screwdriver-wrench',
    title: 'Industrial Hardware',
    image: '/images/product_hardware.png',
    imageFirst: false,
    description:
      'Repeat hardware and custom specials for OEMs, automation systems, and engineered assemblies.',
    items: [
      { icon: 'fa-circle', title: 'Bushes', text: 'Guide, support, and wear components machined for consistent fit.' },
      { icon: 'fa-grip-lines-vertical', title: 'Sleeves', text: 'Turned sleeves and liners for shaft, housing, and interface needs.' },
      { icon: 'fa-thumbtack', title: 'Pins and Collars', text: 'Precision turned fastening and locating components.' },
      { icon: 'fa-minus', title: 'Spacers', text: 'Simple or special spacers built for repeat assembly accuracy.' },
    ],
  },
  {
    id: 'railway',
    icon: 'fa-train',
    title: 'Railway Components',
    image: '/images/product_railway.png',
    imageFirst: true,
    description:
      'Special turned parts, fittings, and hardware aligned to railway and metro equipment requirements.',
    items: [
      { icon: 'fa-cog', title: 'Special Turned Parts', text: 'Custom parts built to application-specific railway drawings.' },
      { icon: 'fa-wind', title: 'Pneumatic Fittings', text: 'Brake and pneumatic system fittings for transport applications.' },
      { icon: 'fa-ethernet', title: 'Cable Accessories', text: 'Turned cable hardware and connector-related accessories.' },
      { icon: 'fa-bolt', title: 'Electrical Hardware', text: 'Turned metal hardware for installation and system support.' },
    ],
  },
  {
    id: 'nuclear',
    icon: 'fa-atom',
    title: 'Nuclear Components',
    image: '/images/product_nuclear.png',
    imageFirst: false,
    description:
      'High-grade SS316L precision turned components produced with strong emphasis on traceability and dimensional discipline.',
    items: [
      { icon: 'fa-shield-halved', title: 'SS316L Turned Parts', text: 'Precision components for high-integrity application environments.' },
      { icon: 'fa-file-lines', title: 'Traceability Support', text: 'Production aligned with documentation and batch identification needs.' },
      { icon: 'fa-circle', title: 'Bushes and Sleeves', text: 'Critical turned supports and interface parts in nuclear-grade materials.' },
      { icon: 'fa-compass-drafting', title: 'Drawing-Based Specials', text: 'Custom turned parts developed exactly to customer requirements.' },
    ],
  },
];

export const manufacturingCapabilities = [
  {
    icon: 'fa-gears',
    title: '9 PMT Traub lathes',
    text: 'A machine base focused on efficient, repeatable turning for batch and repeat-order production.',
  },
  {
    icon: 'fa-toolbox',
    title: 'Tooling discipline',
    text: 'Tool condition, setup accuracy, and process control are treated as part of production quality.',
  },
  {
    icon: 'fa-microscope',
    title: 'Inspection support',
    text: 'Calibrated instruments and in-process verification help maintain consistency throughout the batch.',
  },
  {
    icon: 'fa-boxes-stacked',
    title: 'Production flexibility',
    text: 'Capable of supporting both smaller requirement lots and repeat industrial volumes.',
  },
  {
    icon: 'fa-users-gear',
    title: 'Experienced operators',
    text: 'Production is backed by shop-floor familiarity with precision turned component workflows.',
  },
  {
    icon: 'fa-arrow-rotate-right',
    title: 'Repeat-order readiness',
    text: 'Built for customers who need dependable reruns, consistent documentation, and dependable delivery.',
  },
];

export const productionCaps = [
  { icon: 'fa-ruler-combined', title: 'Tolerance focus', subtitle: 'Built for close-control component dimensions' },
  { icon: 'fa-arrows-left-right', title: 'Diameter range', subtitle: 'From small turned parts to larger industrial hardware' },
  { icon: 'fa-layer-group', title: 'Material breadth', subtitle: 'Stainless, brass, aluminum, steel, and special alloys' },
  { icon: 'fa-chart-line', title: 'Production modes', subtitle: 'Prototype support, batch jobs, and repeat manufacturing' },
];

export const qualitySteps = [
  {
    number: '01',
    title: 'Raw material check',
    text: 'Incoming material is verified against order requirements and available certificates before production starts.',
  },
  {
    number: '02',
    title: 'In-process inspection',
    text: 'Operators and inspection checkpoints monitor dimensions during production to reduce variation early.',
  },
  {
    number: '03',
    title: 'Final verification',
    text: 'Critical dimensions and finish expectations are reviewed before lot approval and dispatch preparation.',
  },
  {
    number: '04',
    title: 'Documented dispatch',
    text: 'Packing, traceability, and reporting are aligned to the needs of the customer and application.',
  },
];

export const inspectionTools = [
  { icon: 'fa-ruler-combined', title: 'Vernier calipers', subtitle: 'Digital and dial measurement checks' },
  { icon: 'fa-ruler', title: 'Micrometers', subtitle: 'External and internal dimensional control' },
  { icon: 'fa-bullseye', title: 'Dial bore gauges', subtitle: 'Bore verification for precision internal sizes' },
  { icon: 'fa-sitemap', title: 'Thread gauges', subtitle: 'Go and no-go verification for threaded features' },
  { icon: 'fa-arrows-up-down', title: 'Height gauges', subtitle: 'Dimensional inspection for setup and verification' },
  { icon: 'fa-hard-drive', title: 'Hardness testing', subtitle: 'Material property checks where required' },
  { icon: 'fa-layer-group', title: 'Slip gauges', subtitle: 'Reference standards for inspection confidence' },
  { icon: 'fa-wave-square', title: 'Surface finish checks', subtitle: 'Verification aligned to application requirements' },
];

export const qualityCommitments = [
  {
    icon: 'fa-file-shield',
    title: 'Material traceability',
    text: 'Batch-linked identification and supporting records for customers who require documented confidence.',
  },
  {
    icon: 'fa-shield-halved',
    title: 'Zero-defect mindset',
    text: 'The process is designed to prevent drift and avoid defects instead of only reacting at final inspection.',
  },
  {
    icon: 'fa-chart-column',
    title: 'Continuous improvement',
    text: 'Learnings from production, inspection, and repeat orders are used to sharpen process consistency.',
  },
];

export const certifications = [
  {
    icon: 'fa-certificate',
    title: 'ISO 9001:2015',
    text: 'A quality-management foundation focused on consistent process execution and continual improvement.',
  },
  {
    icon: 'fa-file-lines',
    title: 'Inspection reports',
    text: 'Lot-wise inspection support can be aligned to customer requirements for critical turned parts.',
  },
  {
    icon: 'fa-shield',
    title: 'Material compliance support',
    text: 'Material documentation and traceability practices are available where application requirements demand them.',
  },
  {
    icon: 'fa-clipboard-list',
    title: 'Customer documentation',
    text: 'Quality and manufacturing records can be structured around the expectations of the end application.',
  },
];

export const contactCards = [
  {
    icon: 'fa-location-dot',
    title: 'Manufacturing base',
    lines: ['Hyderabad, Telangana', 'India'],
  },
  {
    icon: 'fa-phone-volume',
    title: 'Talk to our team',
    lines: company.phones,
  },
  {
    icon: 'fa-envelope-open-text',
    title: 'Email us',
    lines: company.emails,
  },
  {
    icon: 'fa-clock',
    title: 'Working hours',
    lines: ['Monday to Saturday', '9:00 AM to 6:00 PM'],
  },
];

export const quoteChecklist = [
  'Component drawing or reference sketch',
  'Material grade and special notes',
  'Tolerance and finish expectations',
  'Batch quantity or annual volume',
  'Required timeline or dispatch schedule',
];

export const footerLinks = {
  company: [
    { to: '/about', label: 'About us' },
    { to: '/manufacturing-capabilities', label: 'Manufacturing capabilities' },
    { to: '/quality-assurance', label: 'Quality assurance' },
    { to: '/certifications', label: 'Standards and certifications' },
  ],
  products: [
    { to: '/products#instrumentation', label: 'Instrumentation components' },
    { to: '/products#valve', label: 'Valve components' },
    { to: '/products#sensor', label: 'Sensor components' },
    { to: '/products#hardware', label: 'Industrial hardware' },
    { to: '/products#railway', label: 'Railway components' },
    { to: '/products#nuclear', label: 'Nuclear components' },
  ],
};

export const WHATSAPP_URL = company.whatsappUrl;
