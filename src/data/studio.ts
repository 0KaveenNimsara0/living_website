export interface ServiceItem {
  number: string
  title: string
  description: string
  deliverables: string[]
}

export const studioServices: ServiceItem[] = [
  {
    number: '01',
    title: 'Architectural Design & Masterplanning',
    description: 'From initial site analysis through concept design to construction documentation. We shape singular buildings characterized by spatial restraint, structural honesty, and contextual resonance.',
    deliverables: ['Concept Masterplans', 'Bespoke Residential Architecture', 'Cultural & Public Pavilions', 'Statutory Approvals & BIM']
  },
  {
    number: '02',
    title: 'Interior Architecture & Material Systems',
    description: 'We treat interior volume and architectural shell as an indivisible continuum. Specifying rare stones, custom millwork, tactile textiles, and integrated lighting strategies.',
    deliverables: ['Custom Joinery & Millwork Detailing', 'Material Palettes & Tactile Mockups', 'Architectural Lighting Design', 'Acoustic Integration']
  },
  {
    number: '03',
    title: 'Adaptive Reuse & Conservation',
    description: 'Sensitive interventions within existing structures, infusing industrial relics and historic volumes with contemporary functionality while honoring their structural memory.',
    deliverables: ['Heritage Assessment', 'Structural Retrofit Strategies', 'Thermal Envelope Upgrades', 'Adaptive Conversion']
  },
  {
    number: '04',
    title: 'Environmental Envelope & Sustainability',
    description: 'Designing buildings that consume minimal energy naturally through solar orientation, thermal mass, cross-ventilation, and durable regional materials.',
    deliverables: ['Passive House Design', 'Embodied Carbon Audits', 'Locally Sourced Material Strategies', 'Renewable Micro-Grids']
  }
]

export interface ProcessStep {
  step: string
  title: string
  subtitle: string
  summary: string
  duration: string
}

export const designProcess: ProcessStep[] = [
  {
    step: 'Phase 01',
    title: 'Dialogue & Site Archaeology',
    subtitle: 'Listening to client rituals and reading the landscape',
    summary: 'We commence not with drawings, but with in-depth listening and thorough topographical investigation: mapping sun angles, prevailing winds, local bedrock, and spatial rituals specific to your daily life.',
    duration: '4 – 6 Weeks'
  },
  {
    step: 'Phase 02',
    title: 'Spatial Concept & Physical Scale Models',
    subtitle: 'Exploring massing through physical plaster and timber casts',
    summary: 'We translate observations into volumetric massing studies. Using hand-cast plaster models, timber maquettes, and digital sun-path simulations, we evaluate how shadows fall across primary living spaces.',
    duration: '6 – 8 Weeks'
  },
  {
    step: 'Phase 03',
    title: 'Refinement & Material Anatomy',
    subtitle: 'Specifying exact stone quarries, timber grains, and joint tolerances',
    summary: 'Every junction is resolved. We source sample blocks from quarries, assemble 1:1 joinery details, and establish the technical specification documents required for pristine construction execution.',
    duration: '8 – 12 Weeks'
  },
  {
    step: 'Phase 04',
    title: 'Craft & Site Realization',
    subtitle: 'Rigorous architectural oversight on site until completion',
    summary: 'Our architects remain present throughout the build, working directly alongside master craftspeople and engineers to guarantee that spatial purity and precision tolerances are maintained in every detail.',
    duration: 'Construction Phase'
  }
]

export const studioPrinciples = [
  {
    number: 'I',
    title: 'Restraint as Luxury',
    description: 'True elegance lies in what is omitted. We eliminate superfluous ornament so that pure volume, natural light, and quiet materials can speak with profound resonance.'
  },
  {
    number: 'II',
    title: 'Material Honesty',
    description: 'We celebrate materials that age with grace: flamed travertine, board-formed concrete, untreated larch, hand-rubbed brass. Materials that record time rather than decay.'
  },
  {
    number: 'III',
    title: 'Topographical Harmony',
    description: 'A building should feel as though it was not placed upon the earth, but emerged from it. Every contour, rock face, and tree canopy informs our structural geometries.'
  },
  {
    number: 'IV',
    title: 'Atmospheric Durability',
    description: 'We design sanctuaries that transcend ephemeral trends. Spaces that will feel as calm, dignified, and relevant fifty years from today as they do at handover.'
  }
]
