export interface Project {
  slug: string
  title: string
  subtitle: string
  category: 'Residential' | 'Cultural' | 'Interior' | 'Pavilion'
  location: string
  year: number
  area: string
  status: string
  leadArchitect: string
  clientType: string
  featured: boolean
  heroImage: string
  coverImage: string
  gallery: {
    url: string
    caption: string
    aspect: 'portrait' | 'landscape' | 'wide'
  }[]
  overview: string
  designNarrative: {
    heading: string
    paragraphs: string[]
  }[]
  specifications: {
    label: string
    value: string
  }[]
}

export const projects: Project[] = [
  {
    slug: 'solarium-residence',
    title: 'Solarium Residence',
    subtitle: 'A monolithic sanctuary carved from raw limestone and softened by alpine light.',
    category: 'Residential',
    location: 'Engadin Valley, Switzerland',
    year: 2024,
    area: '480 m²',
    status: 'Completed',
    leadArchitect: 'Elena Vance & Marc Keller',
    clientType: 'Private Residence',
    featured: true,
    heroImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      {
        url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
        caption: 'Central atrium framing the morning light across raw concrete finishes.',
        aspect: 'landscape',
      },
      {
        url: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=900&q=80',
        caption: 'Bespoke timber joinery intersecting brushed brass thresholds.',
        aspect: 'portrait',
      },
      {
        url: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=80',
        caption: 'Open cantilevered terrace capturing the sweeping mountain ridges.',
        aspect: 'wide',
      },
      {
        url: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1000&q=80',
        caption: 'Reflective water court mediating interior silence and alpine elements.',
        aspect: 'landscape',
      }
    ],
    overview: 'The Solarium Residence rests quietly along an exposed sub-alpine slope. Conceived as a stone monolith punctured by deep loggias, the house acts as a sensory filter between high-altitude weather and domestic intimacy.',
    designNarrative: [
      {
        heading: 'Topography and Grounding',
        paragraphs: [
          'Rather than imposing an alien volume upon the gradient, the building embeds itself two storeys into the shale bedrock. This thermal mass stabilizes temperature swings while creating sheltered courtyards protected from seasonal föhn winds.',
          'Local Valser quartzite and flamed travertine establish tactile consistency from exterior facade down to the sunken library floor.'
        ]
      },
      {
        heading: 'Choreography of Daylight',
        paragraphs: [
          'Slender south-facing fenestrations cast long, meditative shadow lines throughout winter months. As the sun ascends, motorized louvers concealed within concrete soffits modulate glare, casting ambient luminescence across hand-plastered chalk walls.'
        ]
      }
    ],
    specifications: [
      { label: 'Site Area', value: '1,420 m²' },
      { label: 'Primary Structure', value: 'In-situ pigmented concrete & steel' },
      { label: 'Facade Cladding', value: 'Thermal-treated Swiss Larch & Valser Stone' },
      { label: 'Energy Standard', value: 'Minergie-P Net-Zero Geothermal' }
    ]
  },
  {
    slug: 'atelier-linz',
    title: 'Atelier Linz',
    subtitle: 'A contemporary sculpture workshop and gallery celebrating light as material.',
    category: 'Cultural',
    location: 'Linz, Austria',
    year: 2023,
    area: '620 m²',
    status: 'Completed',
    leadArchitect: 'Stefan Weidmann',
    clientType: 'Linz Contemporary Arts Trust',
    featured: true,
    heroImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      {
        url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=80',
        caption: 'Facade geometric rhythms echoing the industrial docks.',
        aspect: 'landscape',
      },
      {
        url: 'https://images.unsplash.com/photo-1541888946425-d0fbb186f5f7?auto=format&fit=crop&w=900&q=80',
        caption: 'Monolithic concrete columns defining the main exhibition nave.',
        aspect: 'portrait',
      },
      {
        url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
        caption: 'North-light clerestory illuminating delicate bronze sculptures.',
        aspect: 'wide',
      }
    ],
    overview: 'Commissioned for a community of stone carvers and ceramic artists, Atelier Linz reinterprets traditional industrial monitor roofs to produce glare-free north light across a vast 12-meter column-free span.',
    designNarrative: [
      {
        heading: 'Industrial Memory',
        paragraphs: [
          'Occupying a brownfield parcel along the Danube waterfront, the atelier honors the port’s utilitarian dignity through precast concrete ribs and sandblasted glass planks.',
          'Dust extraction and structural crane tracks are seamlessly integrated into the structural coffered ceiling.'
        ]
      }
    ],
    specifications: [
      { label: 'Exhibition Span', value: '38 m continuous' },
      { label: 'Materials', value: 'Precast white aggregate concrete, glass planks' },
      { label: 'Heating & Cooling', value: 'Danube river-source heat pump' }
    ]
  },
  {
    slug: 'casa-vela',
    title: 'Casa Vela',
    subtitle: 'A minimal coastal pavilion floating above maritime pine and tidal stone.',
    category: 'Residential',
    location: 'Comporta, Portugal',
    year: 2024,
    area: '340 m²',
    status: 'Completed',
    leadArchitect: 'Elena Vance & Rodrigo Dias',
    clientType: 'Private Residence',
    featured: true,
    heroImage: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      {
        url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
        caption: 'Continuous sand-washed floor plane bridging inside and out.',
        aspect: 'landscape',
      },
      {
        url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
        caption: 'Ultra-thin roof canopy creating an uninterrupted shade perimeter.',
        aspect: 'wide',
      }
    ],
    overview: 'Casa Vela is an exercise in horizontal lightness. Raised lightly on pilotis over the sandy dunes of Comporta, it preserves indigenous dune vegetation while orienting living spaces toward Atlantic breezes.',
    designNarrative: [
      {
        heading: 'Dissolving Boundaries',
        paragraphs: [
          'Floor-to-ceiling glass panels slide entirely into cavity walls, transforming the primary salon into an open-air shaded pavilion.',
          'Bleached cedar louvers offer privacy and filter midday sun into golden geometric patterns.'
        ]
      }
    ],
    specifications: [
      { label: 'Building Footprint', value: '340 m²' },
      { label: 'Structure', value: 'Engineered glulam timber & pilotis' },
      { label: 'Glazing', value: 'Triple-track motorized sliding acoustic glass' }
    ]
  },
  {
    slug: 'nordic-pavilion',
    title: 'Nordic Pavilion',
    subtitle: 'A tranquil glass and charred-timber sanctuary nestled within birch forest.',
    category: 'Pavilion',
    location: 'Turku Archipelago, Finland',
    year: 2022,
    area: '185 m²',
    status: 'Completed',
    leadArchitect: 'Marc Keller',
    clientType: 'Foundation for Nordic Arts',
    featured: false,
    heroImage: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      {
        url: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
        caption: 'Charred pine exterior weathered against sea fog.',
        aspect: 'landscape',
      }
    ],
    overview: 'A modest retreat for writers and researchers, designed with a single central granite hearth and deep window benches overlooking Baltic tides.',
    designNarrative: [
      {
        heading: 'Simplicity and Silence',
        paragraphs: [
          'Built without heavy machinery to avoid disturbing root systems, materials were transported by boat during the brief northern summer.'
        ]
      }
    ],
    specifications: [
      { label: 'Energy Footprint', value: 'Passive Solar with Wood Core' },
      { label: 'Interior Timber', value: 'Untreated Finnish Birch plywood' }
    ]
  },
  {
    slug: 'kyoto-residence',
    title: 'Kyoto Courtyard Villa',
    subtitle: 'Reimagining the Machiya archetype with steel, cedar, and quiet water mirrors.',
    category: 'Residential',
    location: 'Kyoto, Japan',
    year: 2023,
    area: '290 m²',
    status: 'Completed',
    leadArchitect: 'Elena Vance & Kenji Sato',
    clientType: 'Private Residence',
    featured: false,
    heroImage: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      {
        url: 'https://images.unsplash.com/photo-1502005229762-ee1b2b81b238?auto=format&fit=crop&w=1200&q=80',
        caption: 'Minimalist tea pavilion overlooking black volcanic stones.',
        aspect: 'landscape',
      }
    ],
    overview: 'A discrete urban residence situated on an elongated lot in central Kyoto, centering all daily domestic life around three successive internal open-air gardens (tsuboniwa).',
    designNarrative: [
      {
        heading: 'Sequential Privacy',
        paragraphs: [
          'Moving inward from the street, sound levels drop drastically as layered timber lattice screens buffer ambient traffic noise.'
        ]
      }
    ],
    specifications: [
      { label: 'Structure', value: 'Traditional mortise & tenon joinery reinforced with dark steel' },
      { label: 'Finishes', value: 'Washi screens, Hinoki cypress, black basalt' }
    ]
  },
  {
    slug: 'brutalist-loft-interior',
    title: 'Basel Silo Interior',
    subtitle: 'Adaptive reuse of a historic grain elevator into a serene residential interior.',
    category: 'Interior',
    location: 'Basel, Switzerland',
    year: 2024,
    area: '210 m²',
    status: 'Completed',
    leadArchitect: 'Marc Keller',
    clientType: 'Private Collector',
    featured: false,
    heroImage: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      {
        url: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80',
        caption: 'Monolithic granite kitchen island cast in place.',
        aspect: 'landscape',
      }
    ],
    overview: 'Carving domestic order inside a raw hexagonal grain cylinder. By preserving original board-marked concrete and inserting brushed stainless steel cabinetry, the interior strikes a poise between raw heritage and refined comfort.',
    designNarrative: [
      {
        heading: 'Contrasting Textures',
        paragraphs: [
          'Every added intervention is clearly articulated as an insert: smoked oak panels, leather details, and floating acoustic plaster ceilings that absorb reverberation.'
        ]
      }
    ],
    specifications: [
      { label: 'Ceiling Height', value: '4.8 m uninterrupted' },
      { label: 'Acoustics', value: 'Seamless Baswaphon acoustic micro-perforated plaster' }
    ]
  }
]
