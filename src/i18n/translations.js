// ========================================================
// UANDWE LABS - MULTI-LANGUAGE TRANSLATION DICTIONARY
// Supports: English ('en-in', 'en-us') & Kannada ('kn-in')
// ========================================================
import {
  auraExpresswayLpr,
  auraPerimeterMesh,
  auraSmartCityHero,
} from '../constants/auraImages'

export const TRANSLATIONS = {
  en: {
    // ----------------------------------------------------
    // HEADER & NAVIGATION
    // ----------------------------------------------------
    header: {
      products: 'Products',
      solutions: 'Solutions',
      blogs: 'Blogs',
      aboutUs: 'About Us',
      careers: 'Careers',
      searchPlaceholder: 'Search products...',
      selectRegionLang: 'Select Language',
      signIn: 'Sign In',
      signOut: 'Sign Out',
      signInToAccount: 'Sign In to Account',
      signInAnanda: 'Sign In to Ananda',
      emailGoogleSignIn: 'Email & Google sign-in',
      anandaCommercialResidency: 'Commercial & Residency',
      commercial: 'Commercial',
      commercialPlatform: 'Scale Platform',
      residency: 'Residency',
      residencyPlatform: 'Living Platform',
      enterCommercial: 'Enter Commercial',
      enterResidency: 'Enter Residency',
      commercialDesc: 'Large-scale environmental physics, solar ray-casting, and microclimate CFD simulation for commercial towers and urban masterplans.',
      residencyDesc: 'Passive cross-ventilation, natural daylight autonomy, and microclimate comfort tailored for private residences and luxury estates.',
      anandaCategoryLabel: 'Urban Physics & CFD',
      physicalAi: 'Physical AI',
      physicalAiLabel: 'Autonomous Edge Vision',
      healthcare: 'Healthcare',
      healthcareLabel: 'Elder Longevity & Fall Radar',
      auraTitle: 'Aura',
      auraSubtitle: 'Autonomous Edge Vision & 128-TOPS Silicon',
      auraDesc: 'Autonomous edge vision systems delivering real-time vehicle analytics, high-speed highway recognition, and 350m perimeter defense.',
      exploreAura: 'Explore Aura Hardware Node',
      daraTitle: 'Dara',
      daraSubtitle: 'Autonomous Senior Dignity & Fall Radar',
      daraDesc: 'Smart assistive healthcare hardware keeping seniors safe and independent with contactless 60 GHz fall radar and multi-language voice guidance.',
      exploreDara: 'Explore Dara Assistive Platform',
      solutionsEnterpriseHeading: 'ENTERPRISE & MUNICIPAL DEPLOYMENTS',
      exploreCapabilities: 'Explore All Capabilities',
      navigation: 'Navigation',
      regionLanguage: 'Region & Language',
      solutions: [
        {
          id: 'environmental-simulation',
          title: 'Environmental Physics',
          subtitle: 'Microclimate & Aerodynamics',
          description: 'Predictive solar radiation, aerodynamic CFD wind flow, and flood risk mapping.',
          tag: 'SIMULATION',
          pills: ['Solar Radiation', 'CFD Wind Flow'],
        },
        {
          id: 'healthcare-assistive-ai',
          title: 'Assistive Healthcare',
          subtitle: 'Autonomous Elder Safety',
          description: 'Sub-300ms contactless fall detection and optical prescription reading with zero wearables.',
          tag: 'CLINICAL',
          pills: ['Contactless Radar', 'Zero Wearables'],
        },
        {
          id: 'physical-ai-vision',
          title: 'Edge Computer Vision',
          subtitle: 'Tactical Defense & Highway LPR',
          description: 'Multilane highway LPR and 350m perimeter tracking with on-chip edge tensor cores.',
          tag: 'TACTICAL',
          pills: ['Edge Tensor Silicon', '350m Perimeter Mesh'],
        },
      ],
    },

    // ----------------------------------------------------
    // HERO CAROUSEL
    // ----------------------------------------------------
    hero: {
      slides: [
        {
          category: 'Urban Physics & CFD',
          headline: 'More Than Meets the Eye.',
          tagline: 'Precision and intelligent systems',
          subtitle: 'Behind every remarkable building lies a world of precision urban physics, microclimate aerodynamics, and environmental engineering that makes it work.',
          ctaText: 'EXPLORE ANANDA',
        },
        {
          category: 'Design & Engineering',
          headline: 'Ideas Deserve to Become Real.',
          tagline: 'Turn ambitious thinking into tangible products',
          subtitle: 'Turn ambitious thinking into tangible products through purposeful design and advanced engineering.',
          ctaText: 'DISCOVER OUR MISSION',
        },
        {
          category: 'Physical AI & Edge Vision',
          headline: 'Tomorrow Starts with What We Build Today.',
          tagline: 'Products with a clear purpose',
          subtitle: 'We create products with a clear purpose, designed to address real challenges and open new possibilities.',
          ctaText: 'VIEW LAB CAPABILITIES',
        },
      ],
    },

    // ----------------------------------------------------
    // WHAT WE BELIEVE IN
    // ----------------------------------------------------
    beliefs: {
      title1: 'What We',
      title2: 'Believe In',
      subtitle: 'Core Engineering Principles',
      intro: 'Great products begin with clear thinking, purposeful design, and an uncompromising commitment to getting the details right. At UANDWE LABS, we build technology that endures.',
      principles: [
        {
          title: 'Simplicity',
          statement: 'The best solutions make complex things easier to understand and use.',
          elaboration: 'We strip away the non-essential to reveal clarity. In deep-tech and complex hardware, restraint is the highest form of engineering sophistication.',
        },
        {
          title: 'Purposeful Design',
          statement: 'Every decision should serve a clear purpose, from the first concept to the final experience.',
          elaboration: 'Design is not decoration. Every millimeter of housing, every optical angle, and every line of code exists to solve a real human and physical problem.',
        },
        {
          title: 'Engineering Excellence',
          statement: 'We value thoughtful engineering, attention to detail, and dependable product development.',
          elaboration: 'From sub-micron tolerances in optics to zero-drift neural algorithms, we build with aerospace-grade precision and an uncompromising refusal to cut corners.',
        },
        {
          title: 'Built for the Long Term',
          statement: 'We believe products should be designed with reliability, maintainability, and future growth in mind.',
          elaboration: 'True sustainability means endurance. We engineer modular, upgradeable architectures that outlast disposable consumer cycles and thrive in harsh environments.',
        },
      ],
    },

    // ----------------------------------------------------
    // GEOSPATIAL (ANANDA) SHOWCASE
    // ----------------------------------------------------
    geospatial: {
      title: 'Ananda',
      subtitle: 'Geo Spatial',
      description: 'Planetary-scale solar ray-casting, aerodynamic CFD, and hydrological simulation modules calibrated for towers, campuses, and urban environments.',
      buttonText: 'EXPLORE ANANDA',
      slides: [
        {
          title: 'Urban Shadow Analysis',
          subtitle: 'Solar Ray-Casting & Diurnal Dynamics',
          meta: [
            { label: 'Compute Speed', value: '60 FPS Ray-Cast' },
            { label: 'Solar Accuracy', value: '99.4%' },
            { label: 'Resolution', value: 'Sub-meter Grid' },
          ],
        },
        {
          title: 'Flow Field Simulation',
          subtitle: 'Aerodynamic CFD & Micro-Climate',
          meta: [
            { label: 'CFD Method', value: 'LBM GPU Solver' },
            { label: 'Mesh Resolution', value: '2.8M Nodes' },
            { label: 'Vector Angle', value: '360° Multi-Vector' },
          ],
        },
        {
          title: 'Urban Flood Simulation',
          subtitle: 'Hydrological Resilience & Runoff',
          meta: [
            { label: 'Hydro Equation', value: '2D Saint-Venant' },
            { label: 'Storm Scenario', value: '100-Year Peak' },
            { label: 'Terrain Mesh', value: 'LiDAR DEM' },
          ],
        },
      ],
    },

    // ----------------------------------------------------
    // HEALTHCARE (DARA) SHOWCASE
    // ----------------------------------------------------
    healthcare: {
      title: 'Dara',
      subtitle: 'Healthcare',
      description: 'Smart assistive device for seniors—featuring a talking clock, reading magnifier, night torch, rise-to-wake display, and automatic fall emergency alerts.',
      buttonText: 'EXPLORE DARA',
      slides: [
        {
          title: 'Talking Clock & Magnifier',
          subtitle: 'Multi-Language Voice & Label Reading',
          meta: [
            { label: 'Time Announce', value: 'Multi-Language Voice' },
            { label: 'Magnifier', value: 'Medicine Label Reader' },
            { label: 'Audio Speaker', value: 'Tactile Push-to-Talk' },
          ],
        },
        {
          title: 'Fall Detection & SOS',
          subtitle: 'Automatic Impact Sensing & Rapid Alert',
          meta: [
            { label: 'Fall Detection', value: 'Automatic Sensor' },
            { label: 'Emergency Alert', value: 'Instant SOS Broadcast' },
            { label: 'Safety Link', value: 'Caregiver Notification' },
          ],
        },
        {
          title: 'Torch Light & Rise-to-Wake',
          subtitle: 'Night Guidance & Lift-Activated Clock',
          meta: [
            { label: 'Night Torch', value: 'Built-in Illumination' },
            { label: 'Rise-to-Wake', value: 'Motion-Activated Screen' },
            { label: 'Readability', value: 'High-Contrast OLED' },
          ],
        },
      ],
    },

    // ----------------------------------------------------
    // PHYSICAL AI (AURA) SHOWCASE
    // ----------------------------------------------------
    board: {
      title: 'Aura',
      subtitle: 'Physical AI',
      description: 'Smart cameras and vehicle analytics powered by edge AI—delivering real-time visibility, threat detection, and proactive security.',
      buttonText: 'EXPLORE AURA',
      slides: [
        {
          title: 'AURA LPR',
          subtitle: 'AI-powered license plate recognition and vehicle identification',
          meta: [
            { label: 'Recognition', value: 'Plate & Vehicle ID' },
            { label: 'Speed Capture', value: 'High-Speed Multilane' },
            { label: 'Edge Latency', value: '< 1.2 ms' },
          ],
        },
        {
          title: 'AURA VISION',
          subtitle: 'Intelligent cameras with real-time AI detection',
          meta: [
            { label: 'Neural Power', value: '128 TOPS NPU' },
            { label: 'Optical Sensor', value: '4K Multi-Spectral' },
            { label: 'Detection', value: 'Real-Time Edge AI' },
          ],
        },
        {
          title: 'AURA SENTINEL',
          subtitle: 'Multi-camera security and suspicious vehicle monitoring',
          meta: [
            { label: 'Monitoring', value: 'Multi-Camera Mesh' },
            { label: 'Suspicious Tracking', value: 'Vehicle & Threat Alerts' },
            { label: 'Perimeter Range', value: '350m Zero-Drift' },
          ],
        },
      ],
    },

    // ----------------------------------------------------
    // CAREERS (GROW WITH US)
    // ----------------------------------------------------
    careers: {
      headline: 'Grow With Us',
      statement: "Curious minds. Bold ideas. Meaningful work. Let's build what's next, together.",
      buttonText: 'Explore Opportunities',
    },

    // ----------------------------------------------------
    // CONTACT SECTION (HOME PRE-FOOTER)
    // ----------------------------------------------------
    contactSection: {
      badge: 'GET IN TOUCH',
      title: 'Start a Conversation.',
      subtitle:
        'Have a question, enterprise partnership proposal, or research inquiry? Connect directly with our engineering office in Bengaluru.',
      emailLabel: 'Direct Email (Outlook)',
      phoneLabel: 'Engineering Desk',
      officeLabel: 'Headquarters',
      copyPhoneAria: 'Copy phone number',
      phoneCopiedToast: 'Phone number copied to clipboard.',
      topicLabel: 'Select Topic',
      topics: ['General Inquiry', 'Partnership', 'Enterprise Pilot', 'Research Collaboration'],
      nameLabel: 'Your Name',
      namePlaceholder: 'e.g. Aarav Nair',
      inputEmailLabel: 'Your Email',
      emailPlaceholder: 'you@organization.com',
      messageLabel: 'How Can We Help?',
      messagePlaceholder: 'Tell us briefly about your project, timeline, or question...',
      helperNote: 'Opens directly in Outlook Web compose in your browser.',
      submitBtn: 'Connect With Us',
      sendingBtn: 'Sending...',
      validationToast: 'Please fill in your name, email, and message.',
      sentToast: 'Message sent directly to recruit@uandwelabs.com.',
      errorToast: 'Failed to send your message. Please try again.',
      successTitle: 'Message Sent',
      successDesc:
        'Your inquiry has been delivered directly to recruit@uandwelabs.com. Our team will get back to you soon.',
      sendAnother: 'New Inquiry',
    },

    // ----------------------------------------------------
    // FOOTER
    // ----------------------------------------------------
    footer: {
      description: 'We bridge generative intelligence, environmental physics, and precision engineering to design sustainable, future-ready realities.',
      companyCol: 'Company',
      aboutUsCol: 'Company',
      productsCol: 'Products',
      links: {
        aboutUs: 'About Us',
        careers: 'Careers',
        techBlog: 'Blogs',
        partners: 'Partners',
        ananda: 'Geo Spatial',
        dara: 'Dara (Healthcare)',
        aura: 'Aura (Physical AI)',
      },
      legal: {
        privacy: 'Privacy Policy',
        terms: 'Terms of Service',
        security: 'Security',
      },
      copyright: '© 2026 uandwelabs. All rights reserved.',
    },

    // ----------------------------------------------------
    // ANANDA PAGE (GEOSPATIAL & ARCHITECTURAL SIMULATION)
    // ----------------------------------------------------
    anandaPage: {
      heroSlides: [
        {
          id: 'riverside_skyline',
          title: 'Architecture Meets Physics.',
          desc: 'Modeling golden-hour solar glare, thermal heat islands, and lakeside wind corridors across high-rise glass towers and wooded avenues.',
        },
        {
          id: 'courtyard_windflow',
          title: 'Built for the Breeze.',
          desc: 'Simulating natural cross-ventilation, convective pressure drafts, and thermal comfort through tree-lined courtyards and shaded residential terraces.',
        },
        {
          id: 'waterway_masterplan',
          title: 'Water Meets Architecture.',
          desc: 'Predicting stormwater runoff, waterfront microclimates, and cooling airflow across tiered garden rooftops and green residential waterways.',
        },
      ],
      heroCommercialSlides: [
        {
          id: 'exoskeleton',
          title: 'Aerodynamic Monolith',
          desc: 'Monumental fluid structural exoskeleton and high-performance glass curtain wall',
        },
        {
          id: 'skybridge',
          title: 'Twin Commercial Towers & Skybridge',
          desc: 'Twin towers linked high above by an aerodynamic cantilevered glass skybridge',
        },
        {
          id: 'waterfront',
          title: 'Waterfront Commercial Spire',
          desc: 'LBM boundary layer airflow simulations and solar ray-casting across maritime city districts',
        },
        {
          id: 'cantilever',
          title: 'High-Density Structural Envelope',
          desc: 'Real-time urban morphology and microclimate CFD modeling for commercial masterplans',
        },
      ],
      heroResidentialSlides: [
        {
          id: 'residential_sunset_villa',
          title: 'Hillside Residential Villa',
          desc: 'Indoor-outdoor living with sunken fire pit lounge and cantilevered timber overhangs',
        },
        {
          id: 'residential_estate_pool',
          title: 'Luxury Residential Estate',
          desc: 'Floor-to-ceiling glass pavilions opening to infinity reflection pool and private courtyard',
        },
        {
          id: 'residential_zen_courtyard',
          title: 'Biophilic Courtyard Sanctuary',
          desc: 'Natural cross-ventilation sliding glass with reflecting pool and Japanese maple',
        },
      ],
      heroDefaultTitle: 'Where Architecture Meets Physics',
      heroCommercialFallbackDesc: 'Sub-meter solar ray-casting, Lattice Boltzmann aerodynamic wind fields, and 2D Saint-Venant flood hydrology for commercial scale masterplans.',
      heroResidentialFallbackDesc: 'Passive cross-ventilation, daylight autonomy, and microclimate comfort for private villas and estates in real time.',
      scheduleSimulation: 'Schedule Simulation',

      coreTitle: 'The Architecture of Innovation',
      features: [
        {
          title: 'Diurnal Solar Ray-Casting',
          desc: 'Sub-meter solar azimuth and altitude computation based on NOAA astronomical ephemeris tables and surrounding urban morphology at 60 FPS without render queues.',
        },
        {
          title: 'LBM Aerodynamic Wind Solver',
          desc: 'Lattice Boltzmann Method (LBM) fluid dynamics computing 3D airflow streamlines, corner vortex shedding, and pedestrian safety criteria in minutes.',
        },
        {
          title: '2D Saint-Venant Hydrology',
          desc: '2D shallow water differential equations solved across high-resolution LiDAR Digital Elevation Models (DEM) for critical 100-year storm climate resilience.',
        },
        {
          title: 'Passive Cross-Breeze Corridors',
          desc: 'Window-to-window cross-ventilation analysis and courtyard convective pressure differentials enabling zero-energy natural convective cooling.',
        },
        {
          title: 'Daylight Autonomy & Glare Shield',
          desc: 'Calculates spatial daylight autonomy (sDA) and annual sunlight exposure (ASE), optimizing exterior louvers without blocking panoramic views.',
        },
        {
          title: 'Native BIM & LiDAR Ingestion',
          desc: 'Instant geometry ingestion of Revit IFC files, Rhino geometries, and 3D GeoTIFF matrices with zero coordinate conversion friction.',
        },
      ],

      commercialScale: 'Commercial Scale',
      residentialLiving: 'Residential Living',
      toggleScaleAria: 'Toggle Commercial or Residential Scale',
      dualityCommercial: {
        card1: 'High-Density Envelope Solar Ray-Caster',
        card2: 'Urban Aerodynamic Wind Fields',
        card3: '2D Stormwater Hydrology Basin',
      },
      dualityResidential: {
        card1: 'Private Villa Daylighting & Courtyards',
        card2: 'Convective Cross-Breeze Corridors',
        card3: 'Tree Canopy Shading Corridors',
      },

      perspectivesTitle: 'Architect & Engineering Perspectives',
      testimonials: [
        {
          name: 'Sarah Chen',
          role: 'Principal Environmental Architect',
          studio: 'Studio Form & Light',
          quote: 'Ananda gives us instantaneous GPU ray-tracing on 50-story envelopes. We no longer wait three days for CFD renders; we test wind vortices live with our clients right in the design review room.',
        },
        {
          name: 'David Park',
          role: 'Director of Masterplanning',
          studio: 'Urban Matrix Labs',
          quote: 'The hydrological 2D Saint-Venant solver pinpointed flood detention zones right where our parking ingress was planned. It saved our development millions in mitigation and prevented costly redesigns.',
        },
        {
          name: 'Elena Rodriguez',
          role: 'Sustainable Residential Designer',
          studio: 'Biophilic Habitat',
          quote: 'Designing private villas with Ananda cross-ventilation lets us eliminate mechanical HVAC in living courtyards. The thermal comfort is completely natural and our clients love the energy independence.',
        },
      ],

      caseStudiesTitle: 'Built on Ananda',
      caseStudies: [
        {
          id: 1,
          title: 'Hydro-Morphology & Blue Corridors',
          desc: '2D Saint-Venant shallow water simulation across urban massing and waterway detention basins.',
        },
        {
          id: 2,
          title: 'Aerodynamic Complex Envelope',
          desc: 'LBM aerodynamic streamlines and vortex wake modeling around high-rise tower geometries.',
        },
        {
          id: 3,
          title: 'Mesoscale Cityscape Streamlines',
          desc: 'Atmospheric boundary layer CFD flow vectors and convective thermal streamlines across metropolitan sectors.',
        },
        {
          id: 4,
          title: 'Vortex Cross-Breeze Acceleration',
          desc: 'Corner vortex shedding and convective pressure differential corridors for natural passive ventilation.',
        },
        {
          id: 5,
          title: 'Building Blocks Micro-Airflow',
          desc: 'Pedestrian-level aerodynamic comfort and wake diversion across dense modular urban blocks.',
        },
        {
          id: 6,
          title: 'Grid Cavity Boundary Layer Flow',
          desc: 'High-resolution microclimate airflow streamlines and recirculating vortex simulation in urban cavities.',
        },
        {
          id: 7,
          title: 'Structural Wireframe CFD Grid',
          desc: 'Sub-meter wind velocity vectors and turbulence kinetic energy solved through structural wireframe matrices.',
        },
        {
          id: 8,
          title: 'Metropolitan Massing Masterplan',
          desc: 'Multi-acre urban physics convergence, solar diurnal ray-casting, and environmental massing analysis.',
        },
      ],

      ctaTitle: 'Ready to shape the future?',
      ctaDesc: 'Deploy GPU ray-casting, aerodynamic wind CFD, and flood hydrology on your next architectural development with our engineering team.',
      ctaButton: 'Schedule Simulation Consultation',

      modal: {
        formTitle: 'Schedule Simulation Consultation',
        close: 'Close',
        fullNameLabel: 'Full Name',
        fullNamePlaceholder: 'Your Full Name',
        emailLabel: 'Email',
        emailPlaceholder: 'your.email@domain.com',
        practiceLabel: 'Practice / Studio',
        practicePlaceholder: 'Agency Name',
        scaleLabel: 'Scale',
        commercialScale: 'Commercial Scale',
        residentialScale: 'Residential Scale',
        bothScale: 'Both / Municipal',
        siteCoordinatesLabel: 'Site Coordinates (Lat / Long)',
        gpsLocked: 'GPS Locked',
        acquiringFix: 'Acquiring Fix...',
        latPlaceholder: 'Latitude (e.g. 12.971599)',
        lngPlaceholder: 'Longitude (e.g. 77.594566)',
        detectLocation: 'Detect Current Location',
        acquiringSatellite: 'Acquiring Satellite Lock...',
        locationDenied: 'Location access was not granted by browser. You can enter latitude and longitude coordinates manually above.',
        submitForm: 'Submit Simulation Consultation',

        scheduleTitle: 'Schedule Consultation',
        scheduleSubtitle: 'Select your preferred date and time slot for the engineering review',
        backToForm: 'Back to Form',
        siteCoordsLabel: 'Site Coordinates:',
        scaleSuffix: 'Scale',
        selectSlot: 'Select Appointment Slot',
        selectDate: 'Select Date',
        dates: ['Today, Oct 28', 'Tomorrow, Oct 29', 'Friday, Oct 30'],
        selectTime: 'Select Time Slot',
        confirmSchedule: 'Confirm Scheduled Session',

        agentBridgeHeader: 'AGENT BRIDGE // SESSION #UWE-GEO-8492',
        agentBridgeSubtitle: 'WEBRTC ENCRYPTED AES-256 SIMULATION STREAM',
        closeRoom: 'Close Room',
        siteTelemetryHud: 'SITE TELEMETRY HUD //',
        telemetryStats: 'FPS: 60.0 BVH RAY-CASTER | LBM WIND D3Q19',
        engineerName: 'Dr. Aris Vance',
        engineerRole: 'Principal GeoSpatial Engineer',
        architectDefaultName: 'Architect',
        you: 'You',
        cameraOff: 'Camera Off',
        liveVideo: 'Live Video',
        unmute: 'Unmute',
        mute: 'Mute',
        startVideo: 'Start Video',
        stopVideo: 'Stop Video',
        shareModel: 'Share 3D Model',
        sharingBim: 'Sharing BIM',
        leaveRoom: 'Leave Room',
        engineerSpokenQuote: '"Site LiDAR terrain DEM ingested for {lat}° N, {lng}° E. Initializing 360-degree diurnal solar exposure and micro-climate wind acceleration vectors..."',

        confirmedTitle: 'Consultation Confirmed',
        bookingRef: 'BOOKING REFERENCE // #UWE-GEO-8492',
        assignedEngineerLabel: 'ASSIGNED ENGINEER:',
        dateTimeLabel: 'DATE & TIME:',
        at: 'at',
        siteCoordsConfirmedLabel: 'SITE COORDINATES:',
        clientLabel: 'CLIENT:',
        secureWebRtcLink: 'SECURE WEBRTC CONSULTATION LINK',
        copy: 'Copy',
        copied: 'Copied',
        connectNow: 'CONNECT TO AGENT ROOM NOW (EARLY ACCESS)',
        addToCalendar: 'ADD TO GOOGLE CALENDAR',
        doneClose: 'Done / Close',
      },
    },

    // ----------------------------------------------------
    // DARA PAGE (ASSISTIVE HEALTHCARE & SENIOR CARE)
    // ----------------------------------------------------
    daraPage: {
      heroTitle: {
        line1: 'Senior Care.',
        line2: 'Invisible by Design.',
      },
      heroDesc: 'A smart assistive device that keeps elderly loved ones safe and independent at home. Features a talking clock, night torch light, and automatic fall detection — with zero cameras or wearables.',
      heroButtonText: 'Request Demo',

      clockSectionTitle: 'Talking Clock & Built-In Speaker',
      clockSectionDesc: 'Displays the current time clearly on a high-contrast screen. Press the button to announce the exact time aloud via the built-in speaker in multiple regional languages.',
      liveClockLabel: 'LIVE CLOCK:',
      pressToAnnounce: 'PRESS TO ANNOUNCE CURRENT TIME',
      timeAnnouncementPrefix: 'The current time is ',
      stopVoice: 'Stop voice',
      playVoice: 'Play medicine reminder speech',

      gallery: [
        {
          title: '60 GHz Contactless Radar',
          desc: 'Continuous fall detection through drywall and shower curtains with zero cameras.',
        },
        {
          title: 'Built-in Torch & Rise-to-Wake',
          desc: 'Automatically activates clock and illuminates path the instant the device is raised.',
        },
      ],

      architectureTitle: 'The Architecture of Senior Autonomy',
      features: [
        {
          title: 'Talking Clock & Multi-Language Voice',
          desc: 'Displays the current time with high-contrast digits and announces the exact time aloud upon button press through the built-in acoustic speaker with multi-language voice support.',
        },
        {
          title: 'Built-in Torch Light',
          desc: 'Integrated downward-focused torch light engineered to help elderly users navigate safely in dark rooms, unlit hallways, and during nighttime without fumbling for wall switches.',
        },
        {
          title: 'Optical Magnifying Glass',
          desc: 'Integrated magnifying glass that helps elderly users effortlessly read small text, labels, medicine names, prescription dosages, and other small household objects.',
        },
        {
          title: 'Rise-to-Wake Display',
          desc: 'Solid-state motion sensors automatically activate and illuminate the clock and display the instant the user raises or lifts the device from the dock or table.',
        },
        {
          title: 'Fall Detection & Emergency Alert',
          desc: 'Detects when the user experiences a fall anywhere in the room and immediately dispatches an emergency alert without requiring any wearables or cameras.',
        },
        {
          title: '100% Optical Dignity & Autonomous Battery',
          desc: 'Engineered with zero cameras for complete personal privacy, supported by a magnetic Qi dock offering 30 days of autonomous battery backup.',
        },
      ],

      pillarsTitle: {
        line1: 'Designed Around',
        line2: 'Human Needs.',
      },
      pillars: [
        {
          title: 'Simplicity',
          tagline: 'Technology should feel effortless.',
          desc: 'Zero complex configuration, zero smartphones required, and zero multi-step menus. Every interaction is immediate, direct, and completely natural from the very first touch.',
        },
        {
          title: 'Accessibility',
          tagline: 'Designed with elderly users in mind.',
          desc: 'Crafted specifically for aging eyesight, reduced tactile dexterity, and diverse mother tongues. High-contrast numbers and crystal-clear voice clarity eliminate all barriers.',
        },
        {
          title: 'Comfort',
          tagline: 'Everyday interactions should feel natural.',
          desc: 'Soft, ambient night illumination that gently guides footsteps without glare, paired with soothing acoustic speech that reassures rather than startles in peaceful homes.',
        },
        {
          title: 'Independence',
          tagline: 'Supporting confidence in everyday living.',
          desc: 'Fostering the freedom to live safely and autonomously in one’s own space, knowing dependable emergency protection is always present without invasive oversight.',
        },
      ],

      darkCanvasTitle: {
        line1: 'Your Space. Your Privacy.',
        line2: 'Your Independence.',
      },
      darkCards: [
        {
          title: 'Personal spaces deserve privacy.',
          desc: 'Personal sanctuaries such as bedrooms and bathrooms must remain entirely sacred. Technology should safeguard well-being in the background without introducing surveillance or visual inspection into intimate living quarters.',
        },
        {
          title: 'Technology should support, not control.',
          desc: 'True assistive design empowers self-reliance rather than imposing restrictions. Dara acts as a supportive companion that stays silent until called upon, preserving personal autonomy and daily rhythm without clinical oversight.',
        },
        {
          title: 'Assistance should feel natural.',
          desc: 'Support should feel like a considerate human presence, never an alarming emergency siren or institutional monitor. From soothing acoustic cadence to gentle ambient illumination, every interaction is crafted to feel respectful, warm, and effortless.',
        },
      ],

      purpose: {
        line1: 'Built for Dignity.',
        line2: 'Designed for Independence.',
        description: 'Assistive technology crafted to keep seniors safe, comfortable, and self-reliant at home — with zero wearables, zero cameras, and complete peace of mind.',
      },

      cta: {
        title: 'Bring Dignity to Every Room',
        subtitle: 'Request a live hardware demonstration or schedule a consultation with our geriatric engineering team in Bengaluru.',
        buttonText: 'Request Demo',
      },

      modal: {
        title: 'Dara Demo Request',
        formTitle: 'Request Hardware Demo',
        formSubtitle: 'Specify patient and delivery details to schedule a live demonstration or evaluation.',
        nameLabel: 'Patient Name',
        emailLabel: 'Patient Email',
        facilityLabel: 'Care Home / Residence',
        notesLabel: 'Notes',
        notesPlaceholder: 'Add any specific requirements or notes...',
        submitButtonText: 'REQUEST DEMO',
        departmentTitle: 'Dara Geriatric Hardware Engineering Desk',
        departmentSubtitle: 'Clinical Consultation Team · Bengaluru',
      },
    },

    // ----------------------------------------------------
    // AURA PAGE (PHYSICAL AI & HARDENED EDGE SILICON)
    // ----------------------------------------------------
    auraPage: {
      heroTitle: {
        line1: 'Physical AI.',
        line2: 'Silicon at the Edge.',
      },
      heroDesc: 'Deterministic 128-TOPS neural inferencing directly inside hardened optical sensor nodes. Sub-millisecond vehicle tracking and perimeter defense with zero cloud egress.',
      heroButtonText: 'Request Pilot Demo',

      heroSlides: [
        {
          id: 'highway-lpr',
          category: 'Autonomous Highway Edge Vision',
          headline: 'Physical AI. Silicon at the Edge.',
          subtitle:
            'Deterministic 128-TOPS neural inferencing directly inside hardened optical sensor nodes. Sub-millisecond vehicle tracking across 6 expressway lanes with zero cloud egress.',
          ctaText: 'Request Pilot Demo',
        },
        {
          id: 'perimeter-mesh',
          category: 'Critical Infrastructure Defense',
          headline: 'Coordinated Perimeter Mesh.',
          subtitle:
            'Autonomous multi-node target handoff tracks human and vehicular vectors over 350 meters with zero blind spots, micro-lux night optics, and predictive intrusion alerts.',
          ctaText: 'Request Pilot Demo',
        },
        {
          id: 'campus-checkpoint',
          category: 'Mission-Critical Access Intelligence',
          headline: 'Air-Gapped Autonomous Vision.',
          subtitle:
            'Raw video never exits the camera node. FIPS 140-2 Level 3 armored cryptography and hardware root-of-trust ensure permanent physical security and absolute data sovereignty.',
          ctaText: 'Request Pilot Demo',
        },
      ],

      gallery: [
        {
          title: 'Multilane Highway LPR',
          desc: 'Real-time optical character and vehicle identification at speeds up to 180 km/h with sub-millisecond precision.',
        },
        {
          title: '350M Perimeter Mesh',
          desc: 'Multi-camera spatial target handoff detects and tracks perimeter vectors across 350 meters with zero blind spots.',
        },
      ],

      architectureTitle: 'The Architecture of Autonomous Edge Silicon',
      features: [
        {
          title: 'High-Speed LPR & Vehicle Analytics',
          desc: 'Identifies license plates, vehicle classifications, and velocities across multiple highway lanes in under 0.8 milliseconds with 99.8% precision.',
        },
        {
          title: '128-TOPS On-Chip NPU Core',
          desc: 'Executes INT8 quantized deep neural inferencing directly in hardware cache. Raw video frames never leave the sensor node, eliminating cloud roundtrips.',
        },
        {
          title: '350M Coordinated Perimeter Mesh',
          desc: 'Autonomous multi-node target handoff tracks human and vehicular vectors over 350 meters with zero blind spots and predictive intrusion alerting.',
        },
        {
          title: 'Sub-Millisecond Actuation Relay',
          desc: 'Direct dry-contact relays trigger barrier gates, optical strobes, and perimeter interlocks in under 1.2 milliseconds — faster than human nerve reaction.',
        },
        {
          title: 'FIPS 140-2 Level 3 Armored Cryptography',
          desc: 'Hardware root-of-trust, cryptographic secure boot, and anti-tamper zeroization circuitry protect critical defense credentials and classified metadata.',
        },
        {
          title: '100% Air-Gapped Network Autonomy',
          desc: 'Operates completely severed from external cloud networks. Zero recurring bandwidth fees, zero telemetry leaks, and zero downtime during fiber cuts.',
        },
      ],

      pillarsTitle: {
        line1: 'Designed Around',
        line2: 'Critical Missions.',
      },
      pillars: [
        {
          title: 'Speed',
          tagline: 'Sub-millisecond reaction time.',
          desc: 'From photon strike on CMOS glass to physical dry-contact barrier relay in 1.2 ms — executing deterministic edge perception faster than human optical reflex.',
        },
        {
          title: 'Precision',
          tagline: '99.8% deterministic accuracy.',
          desc: 'Deep tensor convolution eliminates false positives from shadows, weather, and headlight glare across all four lanes under low-lux lighting conditions.',
        },
        {
          title: 'Resilience',
          tagline: 'Hardened for harsh environments.',
          desc: 'IP68 ingress and IK10 vandal dome inside extruded 6061-T6 aluminum with passive convective cooling from -40°C to +75°C without moving mechanical fans.',
        },
        {
          title: 'Sovereignty',
          tagline: 'Complete data ownership.',
          desc: '100% on-premises execution. Video data stays completely local on the camera node with zero third-party cloud subscription fees or compliance exposure.',
        },
      ],

      darkCanvasTitle: {
        line1: 'Zero Cloud Reliance.',
        line2: 'Absolute Sovereignty.',
      },
      darkCards: [
        {
          title: 'Raw video never leaves the camera.',
          desc: 'Unlike conventional cloud CCTV systems that stream unencrypted private footage across third-party networks, Aura processes all frames directly on local silicon. Only verified metadata alerts exit the hardware.',
        },
        {
          title: 'Zero vulnerability to network outages.',
          desc: "Perimeter protection cannot depend on internet uptime. Severed fiber cables, jamming attacks, or external ISP down-times have zero impact on Aura's continuous, autonomous local defense.",
        },
        {
          title: 'Zero recurring compute or bandwidth fees.',
          desc: 'Eliminate perpetual AWS Kinesis and Azure GPU ingestion fees. Aura is a permanent silicon asset that executes uninterrupted, high-throughput machine vision with zero recurring monthly compute costs.',
        },
      ],

      purpose: {
        line1: 'Built for Reliability.',
        line2: 'Engineered for the Edge.',
        description: 'Critical physical infrastructure demands instant, deterministic perception. Aura executes deep intelligence directly where action happens — completely autonomous, completely private.',
      },

      cta: {
        title: 'Deploy Edge Silicon on Your Perimeter',
        subtitle: 'Reserve an evaluation kit or schedule a technical architecture review with our hardware engineers in Bengaluru.',
        buttonText: 'Request Technical Pilot',
      },

      modal: {
        title: 'Aura Technical Pilot Consultation',
        formTitle: 'Reserve Pilot Hardware',
        formSubtitle: 'Specify deployment criteria to evaluate Aura 128-TOPS edge nodes on your perimeter.',
        scopeLabel: 'Mission Profile',
        scopeOptions: [
          { value: 'highway', label: 'High-Speed Arterial Highway LPR' },
          { value: 'perimeter', label: '350m Critical Infrastructure Perimeter' },
          { value: 'logistics', label: 'Industrial Warehouse & Logistics Safety' },
          { value: 'campus', label: 'Enterprise High-Security Corporate Campus' },
        ],
        notesPlaceholder: 'e.g. 10 corridor nodes, ONVIF Profile S/T compatibility, dry-contact barrier relay activation...',
        departmentTitle: 'Aura Edge Silicon Operations',
        departmentSubtitle: 'Defense & Highway Architecture Team',
      },
    },

    // ----------------------------------------------------
    // SHARED PRODUCT CONSULT MODAL LABELS
    // ----------------------------------------------------
    productModal: {
      yourName: 'Your Name',
      emailAddress: 'Email Address',
      facilityPractice: 'Facility / Practice',
      deploymentNotes: 'Deployment Notes',
      proceedToSchedule: 'PROCEED TO ARCHITECT SCHEDULING',
      scheduleReviewTitle: 'Schedule Live Technical Review',
      scheduleReviewDesc: 'Direct 1-on-1 session with our engineering team in Bengaluru.',
      selectDate: 'Select Date',
      selectTime: 'Select Time (IST / UTC+5:30)',
      dates: ['Tomorrow, Nov 4', 'Wed, Nov 5', 'Thu, Nov 6'],
      back: 'Back',
      connectDesk: 'CONNECT TO CLINICAL ENGINEERING DESK',
      connectDeskTech: 'CONNECT TO TECHNICAL SILICON DESK',
      secureWebRtc: 'SECURE WEBRTC BRIDGE',
      endSession: 'END SESSION',
      copy: 'Copy',
      copied: 'Copied',
      confirmedTitle: 'Consultation Confirmed',
      confirmationMessage: 'Thank you, {name}. Your session for {date} at {time} has been registered. An invitation has been dispatched to {email}.',
      closeWindow: 'Close Window',
    },

    // ----------------------------------------------------
    // BLOGS & TECHNICAL PERSPECTIVES
    // ----------------------------------------------------
    blogsPage: {
      badge: 'UANDWE LABS · PERSPECTIVES & STORIES',
      volumeTag: 'VOL. 04 · 2026 EDITION',
      heroTitle: {
        line1: 'Stories & Breakthroughs.',
        line2: 'Where Ideas Become Real.',
      },
      heroSubtitle:
        'Notes, design thinking, and engineering breakdowns from our team — exploring environmental physics, autonomous edge silicon, and assistive human care.',
      heroButtonText: 'Explore Articles',
      flagshipTitle: 'The Architecture of Innovation',
      allArticlesTitle: 'Articles & Perspectives',
      featuredBadge: 'FEATURED DISPATCH',
      searchPlaceholder: 'Search articles, topics, or authors...',
      allFilter: 'All Dispatches',
      categories: {
        all: 'All Publications',
        geospatial: 'GeoSpatial Physics',
        healthcare: 'Assistive Healthcare',
        physicalAi: 'Edge Physical AI',
      },
      readTimeLabel: 'min read',
      readArticle: 'Read Technical Paper',
      readShort: 'Read Paper',
      filterCount: 'Showing {count} research publications',
      noResults: 'No technical dispatches found matching your query.',
      resetSearch: 'Reset search filter',
      featured: {
        category: 'GeoSpatial Physics',
        categoryTag: 'SIMULATION ENGINE',
        title: 'Real-Time Lattice Boltzmann Aerodynamics: Solving 3D Navier-Stokes in the Browser at 60 FPS',
        excerpt:
          'How our engineering team eliminated render queues by porting D3Q19 streaming distribution kernels directly into client-side WebGL compute shaders, enabling instantaneous wind aerodynamic feedback for commercial architectural towers.',
        author: 'Dr. Aris Vance',
        authorRole: 'Principal GeoSpatial Engineer · Bengaluru',
        date: 'November 02, 2026',
        readTime: '12 min read',
        image: 'https://res.cloudinary.com/fukpn05e/image/upload/v1795505914/uandwelabs/cms/ananda_hero_1795505913763.jpg',
        tags: ['CFD Fluid Dynamics', 'Lattice Boltzmann', 'GPU Ray-Casting', 'WebGL Shaders'],
        metrics: [
          { label: 'Compute Frame Rate', value: '60 FPS' },
          { label: 'LBM Grid Resolution', value: '2.8M Nodes' },
          { label: 'Latency to First Streamline', value: '< 16 ms' },
        ],
      },
      articles: [
        {
          id: 'realtime-lbm-aerodynamics',
          slug: 'lattice-boltzmann-realtime-aerodynamics',
          category: 'geospatial',
          categoryLabel: 'GeoSpatial Physics',
          title: 'Real-Time Lattice Boltzmann Aerodynamics: Solving 3D Navier-Stokes in the Browser at 60 FPS',
          excerpt:
            'How our engineering team eliminated render queues by porting D3Q19 streaming distribution kernels directly into client-side WebGL compute shaders, enabling instantaneous wind aerodynamic feedback for commercial architectural towers.',
          author: 'Dr. Aris Vance',
          authorRole: 'Principal GeoSpatial Engineer · Bengaluru',
          date: 'November 02, 2026',
          readTime: '12 min read',
          image: 'https://res.cloudinary.com/fukpn05e/image/upload/v1795505914/uandwelabs/cms/ananda_hero_1795505913763.jpg',
          tags: ['CFD Fluid Dynamics', 'Lattice Boltzmann', 'GPU Ray-Casting', 'WebGL Shaders'],
          metrics: [
            { label: 'Compute Frame Rate', value: '60 FPS' },
            { label: 'LBM Grid Resolution', value: '2.8M Nodes' },
            { label: 'Latency to First Streamline', value: '< 16 ms' },
          ],
        },
        {
          id: 'diurnal-solar-low-e',
          slug: 'diurnal-solar-ephemeris-ray-casting',
          category: 'geospatial',
          categoryLabel: 'GeoSpatial Physics',
          title: 'Sub-Meter Diurnal Solar Ray-Casting: Balancing Daylight Autonomy & Thermal Heat Gain',
          excerpt:
            'Astronomical ephemeris algorithms and low-E envelope modeling converge to eliminate artificial lighting in commercial towers without increasing active cooling loads.',
          author: 'Maya Lin',
          authorRole: 'Senior Computational Architect',
          date: 'October 28, 2026',
          readTime: '8 min read',
          image: 'https://res.cloudinary.com/fukpn05e/image/upload/v1795505967/uandwelabs/cms/site_vision_daylight_1795505966760.jpg',
          tags: ['Solar Ray-Casting', 'Daylight Autonomy', 'EPW Climate Data'],
          metrics: [
            { label: 'Solar Ephemeris Accuracy', value: '99.4%' },
            { label: 'HVAC Energy Reduction', value: '38%' },
          ],
        },
        {
          id: 'radar-vs-cameras-elderly',
          slug: '60ghz-millimeter-wave-fall-detection',
          category: 'healthcare',
          categoryLabel: 'Assistive Healthcare',
          title: 'Why We Chose 60 GHz Millimeter-Wave Radar Over Optical Cameras in Geriatric Spaces',
          excerpt:
            'The ethical imperative of privacy in elder assistive design: detecting biomechanical micro-velocity drops in intimate spaces like bathrooms without cameras or wearables.',
          author: 'Dr. Priya Sundaram',
          authorRole: 'Head of Assistive Hardware Systems',
          date: 'October 22, 2026',
          readTime: '7 min read',
          image: 'https://res.cloudinary.com/fukpn05e/image/upload/v1795424401/uandwelabs/cms/Hands_Cradling_a_Dynamic_Heart_1795424399358.jpg',
          tags: ['60 GHz Radar', 'Fall Detection', 'Zero Wearables', 'Privacy-First'],
          metrics: [
            { label: 'Detection Latency', value: '< 280 ms' },
            { label: 'Optical Cameras Used', value: 'Zero' },
          ],
        },
        {
          id: 'deterministic-highway-lpr',
          slug: '128-tops-multilane-highway-lpr',
          category: 'physicalAi',
          categoryLabel: 'Edge Physical AI',
          title: 'Sub-Millisecond Multilane LPR at 180 km/h: Zero Cloud Egress on Hardened Silicon',
          excerpt:
            'Running INT8 quantized deep neural inferencing directly in optical sensor hardware cache. License plate recognition and vehicle classification with sub-millisecond deterministic certainty.',
          author: 'Vikram Seth',
          authorRole: 'Edge Silicon Systems Lead',
          date: 'October 15, 2026',
          readTime: '10 min read',
          image: auraExpresswayLpr,
          tags: ['128-TOPS NPU', 'Highway LPR', 'Zero Cloud', 'INT8 Quantization'],
          metrics: [
            { label: 'Per-Frame Inference', value: '0.8 ms' },
            { label: 'Target Velocity Max', value: '180 km/h' },
          ],
        },
        {
          id: 'passive-cross-ventilation',
          slug: 'passive-venturi-wind-corridors',
          category: 'geospatial',
          categoryLabel: 'GeoSpatial Physics',
          title: 'Passive Venturi Wind Corridors: Cooling High-End Hillside Residences Without Active HVAC',
          excerpt:
            'Simulating courtyard convective pressure differentials and clerestory airflow streams during schematic design to cut active HVAC refrigeration equipment tonnage by 42%.',
          author: 'Kaelen Thorne',
          authorRole: 'Aerodynamics CFD Researcher',
          date: 'October 08, 2026',
          readTime: '9 min read',
          image: 'https://res.cloudinary.com/fukpn05e/image/upload/v1795433138/uandwelabs/cms/residential_breeze_1795433136193.jpg',
          tags: ['Venturi Corridors', 'Passive Cooling', 'Hillside Microclimate'],
          metrics: [
            { label: 'HVAC Tonnage Cut', value: '42%' },
            { label: 'Wind Velocity Boost', value: '2.4x' },
          ],
        },
        {
          id: 'assistive-audio-psychology',
          slug: 'psychology-of-elder-audio-companions',
          category: 'healthcare',
          categoryLabel: 'Assistive Healthcare',
          title: 'The Psychology of Assistive Audio: Designing Calming Cadence for Aging Ears',
          excerpt:
            'Why shrill digital alarm beeps trigger agitation in dementia care, and how warm analog acoustic frequency curves restore dignity, orientation, and daily calm.',
          author: 'Ananya Rao',
          authorRole: 'Acoustic Interaction Designer',
          date: 'September 29, 2026',
          readTime: '6 min read',
          image: 'https://res.cloudinary.com/fukpn05e/image/upload/v1795424401/uandwelabs/cms/Hands_Cradling_a_Dynamic_Heart_1795424399358.jpg',
          tags: ['Acoustic Speech', 'Tactile UX', 'Geriatric Care', 'Talking Clock'],
          metrics: [
            { label: 'Supported Languages', value: '6 Dialects' },
            { label: 'Acoustic Clarity Score', value: '98%' },
          ],
        },
        {
          id: 'air-gapped-350m-perimeter',
          slug: 'air-gapped-sovereign-perimeter-mesh',
          category: 'physicalAi',
          categoryLabel: 'Edge Physical AI',
          title: 'Air-Gapped Sovereign Defense: Multi-Camera Target Handoff Across 350 Meters',
          excerpt:
            'Coordinating autonomous edge nodes over a local optical mesh network. Detecting and handing off perimeter vectors with zero central server or internet vulnerability.',
          author: 'Devendra Patel',
          authorRole: 'Autonomous Edge Infrastructure Architect',
          date: 'September 19, 2026',
          readTime: '11 min read',
          image: auraPerimeterMesh,
          tags: ['350m Mesh', 'Air-Gapped', 'Perimeter Security', 'Zero Drift'],
          metrics: [
            { label: 'Mesh Coverage Radius', value: '350 Meters' },
            { label: 'Handoff Drift', value: '0.00%' },
          ],
        },
      ],
      newsletter: {
        badge: 'ENGINEERING DISPATCH',
        title: 'Receive Unreleased Whitepapers & Solvers in Your Inbox',
        subtitle:
          'Bi-weekly technical dispatches containing mathematical solvers, microclimate datasets, and edge silicon benchmarking logs. Zero marketing fluff.',
        placeholder: 'Enter your institutional or professional email...',
        buttonText: 'SUBSCRIBE TO DISPATCH',
        subscribedTitle: 'You are now subscribed to the UandWe Labs Dispatch.',
        subscribedDesc: 'A confirmation has been sent to your email. You will receive our next unreleased whitepaper.',
      },
      modal: {
        backToArticles: 'Back to all publications',
        shareArticle: 'Share Technical Paper',
        copiedUrl: 'Paper link copied to clipboard',
        keyTakeaways: 'Key Engineering Takeaways',
        authorBioLabel: 'About the Author',
        schedulePilot: 'Schedule Pilot with Engineering Author',
        publishedIn: 'Published in UandWe Labs Technical Journal',
      },
      cta: {
        title: 'Ready to shape the future?',
        subtitle:
          'Connect with our research and systems engineering desks to review raw simulation datasets, hardware schematics, or co-author technical publications.',
        buttonText: 'Connect with Our Research Desk',
      },
    },

    // ----------------------------------------------------
    // ABOUT US & LAB PHILOSOPHY (ENGLISH)
    // ----------------------------------------------------
    aboutPage: {
      badge: 'UANDWE RESEARCH LABS · OUR PURPOSE & CULTURE',
      heroTitle: {
        line1: 'About UANDWE LABS.',
        line2: 'Where Ideas Become Real.',
      },
      heroSubtitle:
        'We bridge generative intelligence, environmental physics, and precision engineering to design sustainable, future-ready realities that serve humanity with dignity.',
      heroCta: 'Discover Our Mission',
      originBadge: 'OUR STORY & PURPOSE',
      originTitle: 'Technology Made for Real Life',
      originParagraph1:
        'UANDWE LABS began in Bengaluru with a simple, refreshing idea: what if technology stopped demanding your constant attention and instead quietly made the real world a better place to live? In a world filled with endless notifications, fleeting apps, and digital noise, we fell in love with making things you can actually feel, touch, and trust in daily life.',
      originParagraph2:
        'Our studio brings together dreamers, architects, craftspeople, and thinkers who care deeply about everyday life. Whether we are designing comfortable spaces where cool breezes flow naturally, or creating gentle devices that keep grandparents safe at home without cameras watching over them, we believe good technology should feel like second nature—protecting your dignity, respecting your peace of mind, and bringing people closer together.',
      principlesTitle: 'What We Believe In',
      principlesSubtitle: 'Core Engineering Principles',
      principlesIntro:
        'Great products begin with clear thinking, purposeful design, and an uncompromising commitment to getting the details right. At UANDWE LABS, we build technology that endures.',
      principles: [
        {
          title: 'Simplicity',
          statement: 'The best solutions make complex things easier to understand and use.',
          elaboration:
            'We strip away the non-essential to reveal clarity. In deep-tech and complex hardware, restraint is the highest form of engineering sophistication.',
        },
        {
          title: 'Purposeful Design',
          statement: 'Every decision should serve a clear purpose, from the first concept to the final experience.',
          elaboration:
            'Design is not decoration. Every millimeter of housing, every optical angle, and every line of code exists to solve a real human and physical problem.',
        },
        {
          title: 'Engineering Excellence',
          statement: 'We value thoughtful engineering, attention to detail, and dependable product development.',
          elaboration:
            'From sub-micron tolerances in optics to zero-drift neural algorithms, we build with aerospace-grade precision and an uncompromising refusal to cut corners.',
        },
        {
          title: 'Built for the Long Term',
          statement: 'We believe products should be designed with reliability, maintainability, and future growth in mind.',
          elaboration:
            'True sustainability means endurance. We engineer modular, upgradeable architectures that outlast disposable consumer cycles and thrive in harsh environments.',
        },
      ],
      divisionsTitle: 'Three Frontiers of Physical Reality',
      divisionsSubtitle: 'Our Core R&D Divisions',
      divisions: [
        {
          tag: 'ENVIRONMENTAL SIMULATION',
          title: 'Ananda GeoSpatial',
          desc: 'Sub-meter solar ray-casting, Lattice Boltzmann fluid dynamics at 60 FPS, and 2D Saint-Venant flood hydrology for resilient masterplans.',
          linkText: 'Explore Ananda Platform',
          target: 'ananda',
          image: 'https://res.cloudinary.com/fukpn05e/image/upload/v1795505932/uandwelabs/cms/building-3_1795505931913.jpg',
        },
        {
          tag: 'ASSISTIVE HEALTHCARE',
          title: 'Dara Assistive Health',
          desc: 'Contactless 60 GHz fall radar, multi-language acoustic talking clock, and rise-to-wake torch engineered for elder independence with zero wearables.',
          linkText: 'Explore Dara Hardware',
          target: 'dara',
          image: 'https://res.cloudinary.com/fukpn05e/image/upload/v1795424401/uandwelabs/cms/Hands_Cradling_a_Dynamic_Heart_1795424399358.jpg',
        },
        {
          tag: 'PHYSICAL AI SILICON',
          title: 'Aura Autonomous Edge',
          desc: 'Deterministic 128-TOPS neural tensor cores executed in hardware cache. Sub-millisecond multilane highway LPR and 350m perimeter defense with zero cloud egress.',
          linkText: 'Explore Aura Node',
          target: 'aura',
          image: auraSmartCityHero,
        },
      ],
      lifecycleTitle: 'The Engineering Lifecycle',
      lifecycleSubtitle: 'How first-principles computation transforms into durable physical hardware.',
      lifecycleSteps: [
        {
          num: '01',
          title: 'First-Principles Physics',
          desc: 'Before fabrication begins, every dynamic is modeled with mathematical solvers — from Navier-Stokes fluid aerodynamics to astronomical ephemeris solar ray-casting.',
        },
        {
          num: '02',
          title: 'Sub-Micron Prototyping',
          desc: 'Precision optical benches, CNC-milled structural housings, and 60 GHz millimeter-wave radomes engineered to aerospace tolerances in our Bengaluru labs.',
        },
        {
          num: '03',
          title: 'Deterministic Edge Silicon',
          desc: 'INT8 quantized neural networks executed directly within hardware cache. Sub-millisecond compute without internet connectivity or centralized servers.',
        },
        {
          num: '04',
          title: 'Empirical Field Validation',
          desc: 'Rigorous real-world stress testing across geriatric elder-care living spaces, multilane transit corridors, and microclimate wind corridors.',
        },
      ],
      collectiveTitle: 'The Research Collective',
      collectiveSubtitle: 'Executive leadership, principal scientists, and hardware architects guiding our mission from Bengaluru.',
      collective: [
        {
          name: 'Karthik R. Narayan',
          role: 'Founder & Chief Executive Officer',
          specialty: 'First-Principles Research & Systems Strategy',
          bio: 'Leads UandWe Labs’ long-term research mission across sovereign edge silicon, privacy-first assistive hardware, and planetary-scale physical simulation.',
          image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&auto=format&fit=crop&q=80',
          tag: 'FOUNDER & CEO',
          initials: 'KN',
        },
        {
          name: 'Dr. Priya Sundaram',
          role: 'Co-Founder & Head of Assistive Systems',
          specialty: 'Contactless Sensors & Acoustic UX',
          bio: 'Pioneers contactless millimeter-wave micro-doppler radar and multi-language acoustic companions engineered for senior safety without cameras or wearables.',
          image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&auto=format&fit=crop&q=80',
          tag: 'CO-FOUNDER',
          initials: 'PS',
        },
        {
          name: 'Devendra Patel',
          role: 'Autonomous Edge Silicon Architect',
          specialty: '128-TOPS NPU & INT8 Cache Cores',
          bio: 'Designs sovereign edge vision nodes. Architect of sub-millisecond highway vehicle analytics and 350-meter air-gapped tactical perimeter mesh networks.',
          image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&auto=format&fit=crop&q=80',
          tag: 'SILICON LEAD',
          initials: 'DP',
        },
        {
          name: 'Maya Lin',
          role: 'Chief Scientific Officer & Principal Architect',
          specialty: 'Large-Scale Numerical Solvers & Ephemeris',
          bio: 'Bridges algorithmic generative geometry with NOAA astronomical climate ephemeris and 2D Saint-Venant flood resilience for masterplans.',
          image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&auto=format&fit=crop&q=80',
          tag: 'CHIEF SCIENTIST',
          initials: 'ML',
        },
      ],
      perspectivesTitle: 'Peer & Partner Perspectives',
      perspectivesSubtitle: 'Reflections from architects, clinical directors, and infrastructure engineers building with UandWe Labs.',
      perspectives: [
        {
          quote: 'Ananda fundamentally transformed our environmental masterplanning. Computing Lattice Boltzmann wind aerodynamics live in the design room eliminated three-day cloud queues completely.',
          name: 'Sarah Chen',
          role: 'Principal Environmental Architect',
          org: 'Studio Form & Light',
          image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&auto=format&fit=crop&q=80',
        },
        {
          quote: 'In elder care, the ethical line is absolute. Dara’s 60 GHz contactless radar delivers sub-300ms fall detection while preserving total human dignity. Zero cameras, zero wearable bracelets.',
          name: 'Dr. Rajesh Shenoy',
          role: 'Director of Geriatric Care',
          org: 'Manipal Health Network',
          image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&auto=format&fit=crop&q=80',
        },
        {
          quote: 'Deploying Aura’s 128-TOPS edge silicon on multi-lane transit corridors gave us sub-millisecond vehicle recognition at 180 km/h with zero external data egress. A masterclass in sovereign engineering.',
          name: 'Marcus Vance',
          role: 'Autonomous Mobility Architect',
          org: 'Apex Infrastructure Group',
          image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&auto=format&fit=crop&q=80',
        },
      ],
      ctaTitle: 'Ready to Build What Truly Matters?',
      ctaDesc:
        'We are continually expanding our research and engineering branch in Bengaluru. Work alongside fluid aerodynamicists, sensor architects, and computational designers.',
      ctaButton: 'Explore Open Careers',
    },

    // ----------------------------------------------------
    // CAREERS & TALENT BENCH (ENGLISH)
    // ----------------------------------------------------
    careersPage: {
      badge: 'UANDWE RESEARCH LABS · CAREERS & FELLOWSHIP',
      heroTitle: {
        line1: 'Build What Endures.',
        line2: 'Careers at UANDWE LABS.',
      },
      heroSubtitle:
        'We are expanding our research and engineering branch in Bengaluru. We bring together hardware craftsmen and computational engineers building deep technology that truly endures.',
      heroCta: 'Explore Open Positions',
      cultureTitle: 'How We Work',
      cultureSubtitle: 'Principles that shape our culture, our engineering standards, and the way we build together.',
      convictions: [
        {
          num: '01',
          title: 'Curiosity Over Consensus',
          desc: 'The biggest breakthroughs happen when you question established conventions. We encourage bold experiments, challenging assumptions, and following curiosity wherever the data leads.',
        },
        {
          num: '02',
          title: 'High-Trust Autonomy',
          desc: 'We don’t believe in micro-management or endless status meetings. We hire brilliant, driven individuals, give them the best tools, and trust them to make decisions and execute.',
        },
        {
          num: '03',
          title: 'Obsessive Craftsmanship',
          desc: 'Details make the product. From elegant algorithmic architecture to precision physical materials, we hold ourselves to the highest standards of quality and refinement.',
        },
        {
          num: '04',
          title: 'Meaningful Impact',
          desc: 'We dedicate our careers to solving problems that truly matter. Every system we ship is built to improve lives, respect privacy, and leave a positive, enduring mark on the world.',
        },
      ],
      benchesTitle: 'Life Inside UANDWE LABS',
      benchesSubtitle: 'Where curious minds, warm conversations, and bold experiments turn into technology that touches everyday lives.',
      lifeBenches: [
        {
          title: 'From Wild Ideas to Living Cities',
          desc: 'We explore how breezes flow through neighborhood courtyards, how sunlight naturally warms living rooms, and how future buildings can live in gentle harmony with nature.',
          tag: 'IMAGINING TOMORROW',
          image: 'https://res.cloudinary.com/fukpn05e/image/upload/v1795505914/uandwelabs/cms/ananda_hero_1795505913763.jpg',
        },
        {
          title: 'Whiteboards, Warm Chai & Making Things',
          desc: 'No corporate red tape or endless slide decks. A fresh spark sketched over lunch often turns into a real, working prototype you can hold and test in your hands by Friday afternoon.',
          tag: 'THE MAKER SPIRIT',
          image: 'https://res.cloudinary.com/fukpn05e/image/upload/v1795433148/uandwelabs/cms/about_team_brainstorm_1795433146739.jpg',
        },
        {
          title: 'Tech That Cares Without Getting in the Way',
          desc: 'From looking out for elders at home without intrusive cameras to creating calmer everyday spaces, we build thoughtful technology that puts human comfort, peace of mind, and dignity first.',
          tag: 'HUMAN-FIRST IMPACT',
          image: 'https://res.cloudinary.com/fukpn05e/image/upload/v1795433149/uandwelabs/cms/about_indian_team_1_1795433147917.jpg',
        },
      ],
      openingsTitle: 'Open Engineering Benches',
      openingsSubtitle: 'Current research and engineering openings across our branch in Bengaluru. Apply directly to our technical desk.',
      categories: {
        all: 'All Benches',
        geospatial: 'GeoSpatial Physics',
        healthcare: 'Assistive Healthcare',
        silicon: 'Edge Silicon & AI',
        systems: 'Systems & Hardware',
      },
      jobs: [
        {
          id: 'gis-urban-simulation-lead',
          title: 'Team Lead – Urban Flood & Flow Field Simulation (GIS)',
          division: 'GIS & Urban Physics',
          category: 'geospatial',
          location: 'Bangalore, India',
          type: 'Full-Time',
          exp: '7–15 Years',
          desc: 'We are looking for a hands-on Team Lead to lead an engineering team specializing in Urban Flood Simulation and Urban Flow field simulation.',
          skills: ['ArcGIS Pro / QGIS', 'HEC-RAS (2D)', 'EPA-SWMM / MIKE 21', 'OpenFOAM / ANSYS Fluent', 'DEM & LiDAR Processing'],
          responsibilities: [
            'Team Leadership: Manage workflow allocation, set milestones, and provide hands-on technical mentoring for a 2-member engineering team.',
            'Data Integration: Work with the team and coordinate with outside agencies related to data sets required for the work.',
            'Project Management: Provide support and track weekly activities and ensure work is completed in the assigned team.',
            'Quality Assurance: Utilise robust validation criteria for simulation outputs, ensuring models accurately reflect real-world hydraulic and atmospheric behavior.',
          ],
          requirements: [
            'GIS & Data: Advanced proficiency in ArcGIS Pro or QGIS, with extensive experience processing Digital Elevation Models (DEMs), LiDAR, and urban catchment geometry.',
            'Flood Simulation: Hands-on experience with 1D/2D hydraulic modeling software such as HEC-RAS (2D), EPA-SWMM, or MIKE 21/URBAN.',
            'OR CFD / Urban Flow Field: Proven track record running micro-scale wind, thermal, or flow-field simulations using OpenFOAM, ANSYS Fluent, or Star-CCM+.',
            'Qualification: Bachelor\'s or Master\'s degree in Civil Engineering, Environmental Engineering, Geoinformatics, or a related field.',
          ],
          qualification: 'Bachelor\'s or Master\'s degree in Civil Engineering, Environmental Engineering, Geoinformatics, or a related field.',
        },
        {
          id: 'mechanical-design-engineer',
          title: 'Mechanical Design Engineer (Enclosures & Thermal)',
          division: 'Mechanical & Hardware',
          category: 'systems',
          location: 'Bangalore, India',
          type: 'Full-Time',
          exp: '4–10 Years (Min 5+ yrs exp)',
          desc: 'Design and develop LRU chassis, electronic enclosures, and 19-inch rack-mounted systems (1U–42U) with thermal management and structural validation.',
          skills: ['Creo / SolidWorks / UG-NX', 'ANSYS Icepak & Mechanical', 'Electronic Enclosures (1U–42U)', 'MIL-STD-810G / IP67', 'HyperLynx Thermal'],
          responsibilities: [
            'Design and develop LRU chassis, electronic enclosures, and 19-inch rack-mounted systems (1U–42U).',
            'Create 3D models, 2D manufacturing drawings, assembly drawings, and BOMs.',
            'Design sheet metal, machined, and fabricated components.',
            'Perform material selection, GD&T, tolerance analysis, DFM and DFA.',
            'Design IP-rated enclosures (IP50/IP65/IP67), EMI/EMC shielding, sealing, and gasket arrangements.',
            'Perform system-level thermal simulation using ANSYS Icepak and PCB-level thermal analysis using HyperLynx.',
            'Perform heatsink design, fan selection, CFM calculations, and airflow optimization.',
            'Conduct structural analysis using ANSYS for stress, deformation, vibration, and mechanical strength.',
            'Support prototype development, manufacturing, assembly, and design validation.',
            'Coordinate with electrical, PCB, testing, manufacturing, and customer teams.',
          ],
          requirements: [
            'CAD: Creo, SolidWorks, UG/NX.',
            'Simulation: ANSYS Icepak, ANSYS Mechanical, HyperLynx.',
            'Standards: MIL-STD-810G, JSS 55555, IEC 60529, PCIe.',
            'Strong knowledge of mechanical design, thermal management, structural analysis, and manufacturing processes.',
            'BE/B.Tech in Mechanical Engineering with minimum 5+ years of relevant experience.',
            'Experience in electronic enclosure, aerospace, defence, or industrial product design preferred.',
            'Ability to independently handle mechanical design and development activities.',
          ],
          qualification: 'BE/B.Tech in Mechanical Engineering (Min 5+ years relevant experience)',
        },
      ],
      benefitsTitle: 'The Fellowship Experience',
      benefitsSubtitle: 'What we provide to support foundational research, intellectual sovereignty, and life.',
      benefits: [
        {
          title: 'Uncapped Research Benches',
          desc: 'Direct access to cutting-edge FPGA stations, precision CNC milling, dedicated GPU clusters, and specialized RF anechoic chambers.',
        },
        {
          title: 'Intellectual Sovereignty',
          desc: 'Full co-authorship on patent filings, peer-reviewed technical journal publications, and open-source mathematical solver releases.',
        },
        {
          title: 'Comprehensive Health & Care',
          desc: '100% premium health, dental, and vision insurance for you and your dependents, plus mental wellness and clinical emergency support.',
        },
        {
          title: 'Bengaluru Campus & Relocation',
          desc: 'Comprehensive relocation packages to Bengaluru, ergonomic Herman Miller benches, catered nutritious meals, and high-performance mobile hardware.',
        },
      ],
      spontaneousTitle: 'Don’t See Your Exact Bench?',
      spontaneousDesc: 'We are always looking for exceptional computational physicists, optical sensor designers, and low-level firmware hackers. Reach out directly to our founders.',
      spontaneousButton: 'Send General Technical Inquiry',
      modal: {
        applyTitle: 'Bench Application',
        roleLabel: 'APPLYING FOR:',
        fullName: 'Full Name',
        email: 'Email Address',
        phone: 'Phone / WhatsApp (Optional)',
        portfolio: 'LinkedIn URL',
        note: 'Tell us about a technical problem you solved from first principles...',
        submit: 'Submit Application to Engineering Bench',
        submitting: 'Dispatching to Bench...',
        successTitle: 'Application Received',
        successMsg: 'Your dossier has been routed directly to our engineering desk in Bengaluru. We review all technical submissions within 48 hours.',
        bookingRef: 'APPLICATION REF · ',
        close: 'Done / Close',
      },
    },
  },

  // ======================================================
  // KANNADA TRANSLATIONS (ಕನ್ನಡ · kn-in)
  // ======================================================
  'kn-in': {
    // ----------------------------------------------------
    // HEADER & NAVIGATION
    // ----------------------------------------------------
    header: {
      products: 'ಉತ್ಪನ್ನಗಳು',
      blogs: 'ಬ್ಲಾಗ್‌ಗಳು',
      aboutUs: 'ನಮ್ಮ ಬಗ್ಗೆ',
      careers: 'ಉದ್ಯೋಗಾವಕಾಶಗಳು',
      searchPlaceholder: 'ಉತ್ಪನ್ನಗಳನ್ನು ಹುಡುಕಿ...',
      selectRegionLang: 'ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',
      signIn: 'ಸೈನ್ ಇನ್',
      signOut: 'ಸೈನ್ ಔಟ್',
      signInToAccount: 'ಖಾತೆಗೆ ಸೈನ್ ಇನ್ ಮಾಡಿ',
      signInAnanda: 'ಆನಂದಗೆ ಸೈನ್ ಇನ್ ಮಾಡಿ',
      emailGoogleSignIn: 'ಇಮೇಲ್ ಮತ್ತು Google ಸೈನ್ ಇನ್',
      anandaCommercialResidency: 'ವಾಣಿಜ್ಯ ಮತ್ತು ವಸತಿ',
      commercial: 'ವಾಣಿಜ್ಯ (Commercial)',
      commercialPlatform: 'ಬೃಹತ್ ವೇದಿಕೆ',
      residency: 'ವಸತಿ (Residency)',
      residencyPlatform: 'ನಿವಾಸ ವೇದಿಕೆ',
      enterCommercial: 'ವಾಣಿಜ್ಯ ವಿಭಾಗಕ್ಕೆ ಪ್ರವೇಶಿಸಿ',
      enterResidency: 'ವಸತಿ ವಿಭಾಗಕ್ಕೆ ಪ್ರವೇಶಿಸಿ',
      commercialDesc: 'ವಾಣಿಜ್ಯ ಗಗನಚುಂಬಿ ಕಟ್ಟಡಗಳು ಮತ್ತು ನಗರ ಮಾಸ್ಟರ್‌ಪ್ಲಾನ್‌ಗಳಿಗಾಗಿ ಬೃಹತ್ ಪ್ರಮಾಣದ ಪರಿಸರ ಭೌತಶಾಸ್ತ್ರ, ಸೌರ ಕಿರಣ-ವಿಶ್ಲೇಷಣೆ ಮತ್ತು ಸೂಕ್ಷ್ಮಹವಾಮಾನ CFD ಸಿಮ್ಯುಲೇಶನ್.',
      residencyDesc: 'ಖಾಸಗಿ ಮನೆಗಳು ಮತ್ತು ವಿಲ್ಲಾಗಳಿಗಾಗಿ ನೈಸರ್ಗಿಕ ಗಾಳಿಯ ಸಂಚಾರ, ಹಗಲು ಬೆಳಕಿನ ಸ್ವಾಯತ್ತತೆ ಮತ್ತು ಆರಾಮದಾಯಕ ಸೂಕ್ಷ್ಮಹವಾಮಾನ ವಿನ್ಯಾಸ.',
      anandaTitle: 'ಆನಂದ',
      anandaCategoryLabel: 'ನಗರ ಭೌತಶಾಸ್ತ್ರ ಮತ್ತು CFD',
      physicalAi: 'ಭೌತಿಕ AI',
      physicalAiLabel: 'ಸ್ವಾಯತ್ತ ಎಡ್ಜ್ ದೃಷ್ಟಿ',
      healthcare: 'ಆರೋಗ್ಯ ಸೇವೆ',
      healthcareLabel: 'ಹಿರಿಯರ ಆರೈಕೆ ಮತ್ತು ಫಾಲ್ ರೇಡಾರ್',
      auraTitle: 'ಔರಾ (Aura)',
      auraSubtitle: 'ಸ್ವಾಯತ್ತ ಎಡ್ಜ್ ವಿಷನ್ ಮತ್ತು 128-TOPS ಸಿಲಿಕಾನ್',
      auraDesc: 'ರಿಯಲ್-ಟೈಮ್ ವಾಹನ ವಿಶ್ಲೇಷಣೆ, ಹೆದ್ದಾರಿ ನಂಬರ್ ಪ್ಲೇಟ್ ಗುರುತಿಸುವಿಕೆ ಮತ್ತು 350ಮೀ ಪರಿಧಿ ಭದ್ರತೆ ನೀಡುವ ಸ್ವಾಯತ್ತ ಎಡ್ಜ್ ವಿಷನ್ ವ್ಯವಸ್ಥೆ.',
      exploreAura: 'ಔರಾ ಹಾರ್ಡ್‌ವೇರ್ ನೋಡ್ ಅನ್ವೇಷಿಸಿ',
      daraTitle: 'ದಾರಾ (Dara)',
      daraSubtitle: 'ಹಿರಿಯರ ಗೌರವ ಮತ್ತು ಸ್ವಾಯತ್ತ ಫಾಲ್ ರೇಡಾರ್',
      daraDesc: 'ಸಂಪರ್ಕ ರಹಿತ 60 GHz ಫಾಲ್ ರೇಡಾರ್ ಮತ್ತು ಬಹುಭಾಷಾ ಧ್ವನಿ ಮಾರ್ಗದರ್ಶನದೊಂದಿಗೆ ಹಿರಿಯರನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಮತ್ತು ಸ್ವಾವಲಂಬಿಯಾಗಿ ಇಡುವ ಸ್ಮಾರ್ಟ್ ಸಹಾಯಕ ಸಾಧನ.',
      exploreDara: 'ದಾರಾ ಸಹಾಯಕ ವೇದಿಕೆಯನ್ನು ಅನ್ವೇಷಿಸಿ',
      solutionsEnterpriseHeading: 'ಉದ್ಯಮ ಮತ್ತು ನಗರ ನಿಯೋಜನೆಗಳು',
      exploreCapabilities: 'ಎಲ್ಲಾ ಸಾಮರ್ಥ್ಯಗಳನ್ನು ಅನ್ವೇಷಿಸಿ',
      navigation: 'ನ್ಯಾವಿಗೇಶನ್',
      regionLanguage: 'ಪ್ರದೇಶ ಮತ್ತು ಭಾಷೆ',
      loggedProducts: 'ಲಾಗಿನ್ ಆದ ಉತ್ಪನ್ನಗಳು',
      switchAccount: 'ಖಾತೆ ಬದಲಾಯಿಸಿ',
      switchDifferentAccount: 'ಬೇರೆ ಖಾತೆಯೊಂದಿಗೆ ಸೈನ್ ಇನ್ ಮಾಡಿ',
      addAnotherAccount: '+ ಇನ್ನೊಂದು ಖಾತೆ / ಕಾರ್ಯಕ್ಷೇತ್ರ ಸೇರಿಸಿ',
      signOutActiveAccount: 'ಸಕ್ರಿಯ ಖಾತೆಯಿಂದ ಸೈನ್ ಔಟ್ ಮಾಡಿ',
      daraMobileLabel: 'ದಾರಾ — ಹಿರಿಯರ ಸಹಾಯಕ ಹಾರ್ಡ್‌ವೇರ್',
      auraMobileLabel: 'ಔರಾ — ಸ್ವಾಯತ್ತ ಎಡ್ಜ್ ವಿಷನ್',
      solutions: [
        {
          id: 'environmental-simulation',
          title: 'ಪರಿಸರ ಭೌತಶಾಸ್ತ್ರ',
          subtitle: 'ಸೂಕ್ಷ್ಮಹವಾಮಾನ ಮತ್ತು ವಾಯುಬಲವಿಜ್ಞಾನ',
          description: 'ಮುನ್ಸೂಚಕ ಸೌರ ವಿಕಿರಣ, CFD ಗಾಳಿ ಹರಿವು ಮತ್ತು ಪ್ರವಾಹ ಅಪಾಯದ ನಕ್ಷೆ.',
          tag: 'ಸಿಮ್ಯುಲೇಶನ್',
          pills: ['ಸೌರ ವಿಕಿರಣ', 'CFD ಗಾಳಿ ಹರಿವು'],
        },
        {
          id: 'healthcare-assistive-ai',
          title: 'ಸಹಾಯಕ ಆರೋಗ್ಯ ಸೇವೆ',
          subtitle: 'ಸ್ವಾಯತ್ತ ಹಿರಿಯರ ಸುರಕ್ಷತೆ',
          description: 'ವೇರಬಲ್ಸ್ ಇಲ್ಲದೆಯೇ 300ms ಕ್ಕಿಂತ ಕಡಿಮೆ ಅವಧಿಯಲ್ಲಿ ಬೀಳುವಿಕೆ ಪತ್ತೆ ಮತ್ತು ಔಷಧಿ ಚೀಟಿ ಓದುವಿಕೆ.',
          tag: 'ಆರೋಗ್ಯ',
          pills: ['ಸಂಪರ್ಕ ರಹಿತ ರೇಡಾರ್', 'ವೇರಬಲ್ ರಹಿತ'],
        },
        {
          id: 'physical-ai-vision',
          title: 'ಎಡ್ಜ್ ಕಂಪ್ಯೂಟರ್ ವಿಷನ್',
          subtitle: 'ಭದ್ರತೆ ಮತ್ತು ಹೆದ್ದಾರಿ LPR',
          description: 'ಆನ್-ಚಿಪ್ ಎಡ್ಜ್ ಟೆನ್ಸರ್ ಕೋರ್‌ಗಳೊಂದಿಗೆ ಬಹುಪಥ ಹೆದ್ದಾರಿ LPR ಮತ್ತು 350ಮೀ ಪರಿಧಿ ಟ್ರ್ಯಾಕಿಂಗ್.',
          tag: 'ತಂತ್ರಜ್ಞಾನ',
          pills: ['ಎಡ್ಜ್ ಟೆನ್ಸರ್ ಸಿಲಿಕಾನ್', '350ಮೀ ಪರಿಧಿ ಜಾಲ'],
        },
      ],
    },

    // ----------------------------------------------------
    // HERO CAROUSEL
    // ----------------------------------------------------
    hero: {
      slides: [
        {
          category: 'ನಗರ ಭೌತಶಾಸ್ತ್ರ ಮತ್ತು CFD',
          headline: 'ಕಣ್ಣಿಗೆ ಕಾಣುವುದಕ್ಕಿಂತಲೂ ಮಿಗಿಲು.',
          tagline: 'ನಿಖರತೆ ಮತ್ತು ಬುದ್ಧಿವಂತ ವ್ಯವಸ್ಥೆಗಳು',
          subtitle: 'ಪ್ರತಿಯೊಂದು ಅತ್ಯುತ್ತಮ ಕಟ್ಟಡದ ಹಿಂದೆಯೂ ಅದನ್ನು ಸಮರ್ಥವಾಗಿ ಕಾರ್ಯನಿರ್ವಹಿಸುವಂತೆ ಮಾಡುವ ನಿಖರ ನಗರ ಭೌತಶಾಸ್ತ್ರ, ಸೂಕ್ಷ್ಮಹವಾಮಾನ ವಾಯುಬಲವಿಜ್ಞಾನ ಮತ್ತು ಪರಿಸರ ಎಂಜಿನಿಯರಿಂಗ್ ಜಗತ್ತಿದೆ.',
          ctaText: 'ಆನಂದ ಅನ್ವೇಷಿಸಿ',
        },
        {
          category: 'ವಿನ್ಯಾಸ ಮತ್ತು ಎಂಜಿನಿಯರಿಂಗ್',
          headline: 'ಆಲೋಚನೆಗಳು ನೈಜ ರೂಪ ಪಡೆಯಬೇಕು.',
          tagline: 'ಮಹತ್ವಾಕಾಂಕ್ಷೆಯ ಚಿಂತನೆಯನ್ನು ಸ್ಪಷ್ಟ ಉತ್ಪನ್ನಗಳನ್ನಾಗಿಸಿ',
          subtitle: 'ಉದ್ದೇಶಪೂರ್ವಕ ವಿನ್ಯಾಸ ಮತ್ತು ಅತ್ಯಾಧುನಿಕ ಎಂಜಿನಿಯರಿಂಗ್ ಮೂಲಕ ಮಹತ್ವಾಕಾಂಕ್ಷೆಯ ಆಲೋಚನೆಗಳನ್ನು ನೈಜ ಉತ್ಪನ್ನಗಳಾಗಿ ಪರಿವರ್ತಿಸಿ.',
          ctaText: 'ನಮ್ಮ ಧ್ಯೇಯವನ್ನು ತಿಳಿಯಿರಿ',
        },
        {
          category: 'ಭೌತಿಕ AI ಮತ್ತು ಎಡ್ಜ್ ದೃಷ್ಟಿ',
          headline: 'ಇಂದು ನಾವು ನಿರ್ಮಿಸುವುದರಿಂದಲೇ ನಾಳೆ ಆರಂಭವಾಗುತ್ತದೆ.',
          tagline: 'ಸ್ಪಷ್ಟ ಉದ್ದೇಶದ ಉತ್ಪನ್ನಗಳು',
          subtitle: 'ನೈಜ ಸವಾಲುಗಳನ್ನು ಪರಿಹರಿಸಲು ಮತ್ತು ಹೊಸ ಸಾಧ್ಯತೆಗಳನ್ನು ತೆರೆಯಲು ಸ್ಪಷ್ಟ ಉದ್ದೇಶದಿಂದ ವಿನ್ಯಾಸಗೊಳಿಸಿದ ಉತ್ಪನ್ನಗಳನ್ನು ನಾವು ನಿರ್ಮಿಸುತ್ತೇವೆ.',
          ctaText: 'ಲ್ಯಾಬ್ ಸಾಮರ್ಥ್ಯಗಳನ್ನು ನೋಡಿ',
        },
      ],
    },

    // ----------------------------------------------------
    // WHAT WE BELIEVE IN
    // ----------------------------------------------------
    beliefs: {
      title1: 'ನಾವು ನಂಬುವ',
      title2: 'ತತ್ವಗಳು',
      subtitle: 'ಮೂಲ ಎಂಜಿನಿಯರಿಂಗ್ ಸಿದ್ಧಾಂತಗಳು',
      intro: 'ಉತ್ತಮ ಉತ್ಪನ್ನಗಳು ಸ್ಪಷ್ಟ ಚಿಂತನೆ, ಉದ್ದೇಶಪೂರ್ವಕ ವಿನ್ಯಾಸ ಮತ್ತು ಪ್ರತಿಯೊಂದು ಸೂಕ್ಷ್ಮ ವಿವರವನ್ನೂ ಸರಿಯಾಗಿ ನಿರ್ಮಿಸುವ ಬದ್ಧತೆಯಿಂದ ಹುಟ್ಟುತ್ತವೆ. UANDWE LABS ನಲ್ಲಿ ನಾವು ದೀರ್ಘಕಾಲ ಬಾಳುವ ತಂತ್ರಜ್ಞಾನವನ್ನು ನಿರ್ಮಿಸುತ್ತೇವೆ.',
      principles: [
        {
          title: 'ಸರಳತೆ',
          statement: 'ಅತ್ಯುತ್ತಮ ಪರಿಹಾರಗಳು ಸಂಕೀರ್ಣ ವಿಷಯಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ಮತ್ತು ಬಳಸಲು ಸುಲಭವಾಗಿಸುತ್ತವೆ.',
          elaboration: 'ಸ್ಪಷ್ಟತೆಯನ್ನು ತರಲು ಅನಾವಶ್ಯಕ ಅಂಶಗಳನ್ನು ನಾವು ತೆಗೆದುಹಾಕುತ್ತೇವೆ. ಸಂಕೀರ್ಣ ಹಾರ್ಡ್‌ವೇರ್ ಮತ್ತು ಡೀಪ್-ಟೆಕ್‌ನಲ್ಲಿ ಸರಳತೆಯೇ ಅತ್ಯುನ್ನತ ಎಂಜಿನಿಯರಿಂಗ್ ಕೌಶಲ್ಯವಾಗಿದೆ.',
        },
        {
          title: 'ಉದ್ದೇಶಪೂರ್ವಕ ವಿನ್ಯಾಸ',
          statement: 'ಮೊದಲ ಕಲ್ಪನೆಯಿಂದ ಅಂತಿಮ ಅನುಭವದವರೆಗೆ ಪ್ರತಿಯೊಂದು ನಿರ್ಧಾರವೂ ಸ್ಪಷ್ಟ ಉದ್ದೇಶವನ್ನು ಪೂರೈಸಬೇಕು.',
          elaboration: 'ವಿನ್ಯಾಸ ಎಂದರೆ ಕೇವಲ ಅಲಂಕಾರವಲ್ಲ. ಪ್ರತಿಯೊಂದು ಮಿಲಿಮೀಟರ್ ರಚನೆ, ದೃಗ್ವಿಜ್ಞಾನದ ಕೋನ ಮತ್ತು ಕೋಡ್‌ನ ಪ್ರತಿಯೊಂದು ಸಾಲು ನೈಜ ಮಾನವ ಮತ್ತು ಭೌತಿಕ ಸಮಸ್ಯೆಯನ್ನು ಪರಿಹರಿಸಲು ಇದೆ.',
        },
        {
          title: 'ಎಂಜಿನಿಯರಿಂಗ್ ಶ್ರೇಷ್ಠತೆ',
          statement: 'ಚಿಂತನಶೀಲ ಎಂಜಿನಿಯರಿಂಗ್, ಸೂಕ್ಷ್ಮ ವಿವರಗಳ ಮೇಲಿನ ಗಮನ ಮತ್ತು ವಿಶ್ವಾಸಾರ್ಹ ಉತ್ಪನ್ನ ಅಭಿವೃದ್ಧಿಯನ್ನು ನಾವು ಗೌರವಿಸುತ್ತೇವೆ.',
          elaboration: 'ಆಪ್ಟಿಕ್ಸ್‌ನಲ್ಲಿನ ಸೂಕ್ಷ್ಮ ನಿಖರತೆಯಿಂದ ಹಿಡಿದು ದೋಷರಹಿತ ನ್ಯೂರಲ್ ಅಲ್ಗಾರಿದಮ್‌ಗಳವರೆಗೆ, ನಾವು ಏರೋಸ್ಪೇಸ್ ಮಟ್ಟದ ನಿಖರತೆಯೊಂದಿಗೆ ನಿರ್ಮಿಸುತ್ತೇವೆ.',
        },
        {
          title: 'ದೀರ್ಘಕಾಲದ ಬಾಳಿಕೆಗಾಗಿ ನಿರ್ಮಾಣ',
          statement: 'ಉತ್ಪನ್ನಗಳನ್ನು ವಿಶ್ವಾಸಾರ್ಹತೆ, ನಿರ್ವಹಣಾ ಸುಲಭತೆ ಮತ್ತು ಭವಿಷ್ಯದ ಬೆಳವಣಿಗೆಯನ್ನು ಗಮನದಲ್ಲಿಟ್ಟುಕೊಂಡು ವಿನ್ಯಾಸಗೊಳಿಸಬೇಕು ಎಂದು ನಾವು ನಂಬುತ್ತೇವೆ.',
          elaboration: 'ನಿಜವಾದ ಸುಸ್ಥಿರತೆ ಎಂದರೆ ದೀರ್ಘ ಬಾಳಿಕೆ. ಕಠಿಣ ಪರಿಸರದಲ್ಲೂ ದೀರ್ಘಕಾಲ ಕಾರ್ಯನಿರ್ವಹಿಸುವ ಮಾಡ್ಯುಲರ್ ಮತ್ತು ನವೀಕರಿಸಬಹುದಾದ ವ್ಯವಸ್ಥೆಗಳನ್ನು ನಾವು ನಿರ್ಮಿಸುತ್ತೇವೆ.',
        },
      ],
    },

    // ----------------------------------------------------
    // GEOSPATIAL (ANANDA) SHOWCASE
    // ----------------------------------------------------
    geospatial: {
      title: 'ಆನಂದ (Ananda)',
      subtitle: 'ಜಿಯೋ ಸ್ಪೇಷಿಯಲ್',
      description: 'ಗಗನಚುಂಬಿ ಕಟ್ಟಡಗಳು, ಕ್ಯಾಂಪಸ್‌ಗಳು ಮತ್ತು ನಗರ ಪರಿಸರಗಳಿಗಾಗಿ ರೂಪಿಸಲಾದ ಸೌರ ಕಿರಣ-ವಿಶ್ಲೇಷಣೆ, ವಾಯುಬಲವಿಜ್ಞಾನ CFD ಮತ್ತು ಜಲವಿಜ್ಞಾನ ಸಿಮ್ಯುಲೇಶನ್ ಮಾಡ್ಯೂಲ್‌ಗಳು.',
      buttonText: 'ಆನಂದ ಅನ್ವೇಷಿಸಿ',
      slides: [
        {
          title: 'ನಗರ ನೆರಳು ವಿಶ್ಲೇಷಣೆ',
          subtitle: 'ಸೌರ ಕಿರಣ-ವಿಶ್ಲೇಷಣೆ ಮತ್ತು ದೈನಂದಿನ ಚಲನಶೀಲತೆ',
          meta: [
            { label: 'ಗಣನಾ ವೇಗ', value: '60 FPS ರೇ-ಕ್ಯಾಸ್ಟ್' },
            { label: 'ಸೌರ ನಿಖರತೆ', value: '99.4%' },
            { label: 'ಸ್ಪಷ್ಟತೆ', value: 'ಸಬ್-ಮೀಟರ್ ಗ್ರಿಡ್' },
          ],
        },
        {
          title: 'ಗಾಳಿ ಹರಿವು ಸಿಮ್ಯುಲೇಶನ್',
          subtitle: 'ವಾಯುಬಲವಿಜ್ಞಾನ CFD ಮತ್ತು ಸೂಕ್ಷ್ಮಹವಾಮಾನ',
          meta: [
            { label: 'CFD ವಿಧಾನ', value: 'LBM GPU ಸಾಲ್ವರ್' },
            { label: 'ಮೆಶ್ ರೆಸಲ್ಯೂಶನ್', value: '2.8M ನೋಡ್‌ಗಳು' },
            { label: 'ದಿಕ್ಕು ಕೋನ', value: '360° ಬಹು-ದಿಕ್ಕು' },
          ],
        },
        {
          title: 'ನಗರ ಪ್ರವಾಹ ಸಿಮ್ಯುಲೇಶನ್',
          subtitle: 'ಜಲವಿಜ್ಞಾನ ಸ್ಥಿತಿಸ್ಥಾಪಕತ್ವ ಮತ್ತು ನೀರಿನ ಹರಿವು',
          meta: [
            { label: 'ಜಲ ಸಮೀಕರಣ', value: '2D ಸೇಂಟ್-ವೆನೆಂಟ್' },
            { label: 'ಮಳೆ ಸನ್ನಿವೇಶ', value: '100-ವರ್ಷದ ಗರಿಷ್ಠ' },
            { label: 'ಭೂಪ್ರದೇಶ ಮೆಶ್', value: 'LiDAR DEM' },
          ],
        },
      ],
    },

    // ----------------------------------------------------
    // HEALTHCARE (DARA) SHOWCASE
    // ----------------------------------------------------
    healthcare: {
      title: 'ದಾರಾ (Dara)',
      subtitle: 'ಆರೋಗ್ಯ ಸೇವೆ',
      description: 'ಹಿರಿಯರಿಗಾಗಿ ಸ್ಮಾರ್ಟ್ ಸಹಾಯಕ ಸಾಧನ — ಮಾತನಾಡುವ ಗಡಿಯಾರ, ಓದುವ ಭೂತಗನ್ನಡಿ, ರಾತ್ರಿ ಟಾರ್ಚ್, ಎತ್ತಿದ ತಕ್ಷಣ ಬೆಳಗುವ ಪರದೆ ಮತ್ತು ಸ್ವಯಂಚಾಲಿತ ಬೀಳುವಿಕೆ ತುರ್ತು ಎಚ್ಚರಿಕೆಗಳೊಂದಿಗೆ.',
      buttonText: 'ದಾರಾ ಅನ್ವೇಷಿಸಿ',
      slides: [
        {
          title: 'ಮಾತನಾಡುವ ಗಡಿಯಾರ ಮತ್ತು ಭೂತಗನ್ನಡಿ',
          subtitle: 'ಬಹುಭಾಷಾ ಧ್ವನಿ ಮತ್ತು ಲೇಬಲ್ ಓದುವಿಕೆ',
          meta: [
            { label: 'ಸಮಯ ಘೋಷಣೆ', value: 'ಬಹುಭಾಷಾ ಧ್ವನಿ' },
            { label: 'ಭೂತಗನ್ನಡಿ', value: 'ಔಷಧಿ ಲೇಬಲ್ ರೀಡರ್' },
            { label: 'ಆಡಿಯೋ ಸ್ಪೀಕರ್', value: 'ಪುಶ್-ಟು-ಟಾಕ್ ಬಟನ್' },
          ],
        },
        {
          title: 'ಬೀಳುವಿಕೆ ಪತ್ತೆ ಮತ್ತು SOS',
          subtitle: 'ಸ್ವಯಂಚಾಲಿತ ಆಘಾತ ಸಂವೇದನೆ ಮತ್ತು ತ್ವರಿತ ಎಚ್ಚರಿಕೆ',
          meta: [
            { label: 'ಬೀಳುವಿಕೆ ಪತ್ತೆ', value: 'ಸ್ವಯಂಚಾಲಿತ ಸೆನ್ಸರ್' },
            { label: 'ತುರ್ತು ಎಚ್ಚರಿಕೆ', value: 'ತಕ್ಷಣದ SOS ಸಂದೇಶ' },
            { label: 'ಸುರಕ್ಷತಾ ಸಂಪರ್ಕ', value: 'ಪೋಷಕರಿಗೆ ಸೂಚನೆ' },
          ],
        },
        {
          title: 'ಟಾರ್ಚ್ ಬೆಳಕು ಮತ್ತು ರೈಸ್-ಟು-ವೇಕ್',
          subtitle: 'ರಾತ್ರಿ ಮಾರ್ಗದರ್ಶನ ಮತ್ತು ಚಲನೆಯಿಂದ ಬೆಳಗುವ ಗಡಿಯಾರ',
          meta: [
            { label: 'ರಾತ್ರಿ ಟಾರ್ಚ್', value: 'ಅಂತರ್ನಿರ್ಮಿತ ಬೆಳಕು' },
            { label: 'ರೈಸ್-ಟು-ವೇಕ್', value: 'ಚಲನೆ-ಆಧಾರಿತ ಪರದೆ' },
            { label: 'ಓದುವಿಕೆ', value: 'ಹೈ-ಕಾಂಟ್ರಾಸ್ಟ್ OLED' },
          ],
        },
      ],
    },

    // ----------------------------------------------------
    // PHYSICAL AI (AURA) SHOWCASE
    // ----------------------------------------------------
    board: {
      title: 'ಔರಾ (Aura)',
      subtitle: 'ಭೌತಿಕ AI',
      description: 'ಎಡ್ಜ್ AI ನಿಂದ ಚಾಲಿತ ಸ್ಮಾರ್ಟ್ ಕ್ಯಾಮೆರಾಗಳು ಮತ್ತು ವಾಹನ ವಿಶ್ಲೇಷಣೆ — ರಿಯಲ್-ಟೈಮ್ ದೃಶ್ಯಾವಳಿ, ಅಪಾಯ ಪತ್ತೆ ಮತ್ತು ಮುನ್ನೆಚ್ಚರಿಕೆ ಭದ್ರತೆಯನ್ನು ನೀಡುತ್ತದೆ.',
      buttonText: 'ಔರಾ ಅನ್ವೇಷಿಸಿ',
      slides: [
        {
          title: 'ಔರಾ ಎಲ್‌ಪಿಆರ್',
          subtitle: 'AI ಆಧಾರಿತ ನಂಬರ್ ಪ್ಲೇಟ್ ಗುರುತಿಸುವಿಕೆ ಮತ್ತು ವಾಹನ ಪತ್ತೆ',
          meta: [
            { label: 'ಗುರುತಿಸುವಿಕೆ', value: 'ಪ್ಲೇಟ್ ಮತ್ತು ವಾಹನ ID' },
            { label: 'ವೇಗದ ಸೆರೆಹಿಡಿಯುವಿಕೆ', value: 'ಹೈ-ಸ್ಪೀಡ್ ಮಲ್ಟಿಲೇನ್' },
            { label: 'ಎಡ್ಜ್ ವಿಳಂಬ', value: '< 1.2 ms' },
          ],
        },
        {
          title: 'ಔರಾ ವಿಷನ್',
          subtitle: 'ರಿಯಲ್-ಟೈಮ್ AI ಪತ್ತೆಯೊಂದಿಗೆ ಬುದ್ಧಿವಂತ ಕ್ಯಾಮೆರಾಗಳು',
          meta: [
            { label: 'ನ್ಯೂರಲ್ ಶಕ್ತಿ', value: '128 TOPS NPU' },
            { label: 'ಆಪ್ಟಿಕಲ್ ಸೆನ್ಸರ್', value: '4K ಮಲ್ಟಿ-ಸ್ಪೆಕ್ಟ್ರಲ್' },
            { label: 'ಪತ್ತೆಹಚ್ಚುವಿಕೆ', value: 'ರಿಯಲ್-ಟೈಮ್ ಎಡ್ಜ್ AI' },
          ],
        },
        {
          title: 'ಔರಾ ಸೆಂಟಿನೆಲ್',
          subtitle: 'ಬಹು-ಕ್ಯಾಮೆರಾ ಭದ್ರತೆ ಮತ್ತು ಅನುಮಾನಾಸ್ಪದ ವಾಹನ ನಿಗಾ',
          meta: [
            { label: 'ನಿಗಾವಣೆ', value: 'ಮಲ್ಟಿ-ಕ್ಯಾಮೆರಾ ಮೆಶ್' },
            { label: 'ಅಪಾಯ ಟ್ರ್ಯಾಕಿಂಗ್', value: 'ವಾಹನ ಮತ್ತು ಬೆದರಿಕೆ ಎಚ್ಚರಿಕೆ' },
            { label: 'ಪರಿಧಿ ವ್ಯಾಪ್ತಿ', value: '350ಮೀ ನಿಖರತೆ' },
          ],
        },
      ],
    },

    // ----------------------------------------------------
    // CAREERS (GROW WITH US)
    // ----------------------------------------------------
    careers: {
      headline: 'ನಮ್ಮೊಂದಿಗೆ ಬೆಳೆಯಿರಿ',
      statement: 'ಕುತೂಹಲಭರಿತ ಮನಸ್ಸುಗಳು. ದಿಟ್ಟ ಆಲೋಚನೆಗಳು. ಅರ್ಥಪೂರ್ಣ ಕೆಲಸ. ಬನ್ನಿ, ಮುಂದಿನದನ್ನು ಒಟ್ಟಾಗಿ ನಿರ್ಮಿಸೋಣ.',
      buttonText: 'ಅವಕಾಶಗಳನ್ನು ಅನ್ವೇಷಿಸಿ',
    },

    // ----------------------------------------------------
    // CONTACT SECTION (HOME PRE-FOOTER)
    // ----------------------------------------------------
    contactSection: {
      badge: 'ಸಂಪರ್ಕಿಸಿ',
      title: 'ನಮ್ಮೊಂದಿಗೆ ಸಂವಹನ ಆರಂಭಿಸಿ.',
      subtitle:
        'ಯಾವುದೇ ಪ್ರಶ್ನೆ, ಪಾಲುದಾರಿಕೆ ಪ್ರಸ್ತಾಪ ಅಥವಾ ಸಂಶೋಧನಾ ವಿಚಾರಣೆ ಇದೆಯೇ? ಬೆಂಗಳೂರಿನಲ್ಲಿರುವ ನಮ್ಮ ಎಂಜಿನಿಯರಿಂಗ್ ಕಚೇರಿಯನ್ನು ನೇರವಾಗಿ ಸಂಪರ್ಕಿಸಿ.',
      emailLabel: 'ನೇರ ಇಮೇಲ್ (Outlook)',
      phoneLabel: 'ಎಂಜಿನಿಯರಿಂಗ್ ಡೆಸ್ಕ್',
      officeLabel: 'ಮುಖ್ಯ ಕಚೇರಿ',
      copyPhoneAria: 'ಫೋನ್ ಸಂಖ್ಯೆ ನಕಲಿಸಿ',
      phoneCopiedToast: 'ಫೋನ್ ಸಂಖ್ಯೆಯನ್ನು ಕ್ಲಿಪ್‌ಬೋರ್ಡ್‌ಗೆ ನಕಲಿಸಲಾಗಿದೆ.',
      topicLabel: 'ವಿಷಯವನ್ನು ಆಯ್ಕೆಮಾಡಿ',
      topics: ['ಸಾಮಾನ್ಯ ವಿಚಾರಣೆ', 'ಪಾಲುದಾರಿಕೆ', 'ಎಂಟರ್‌ಪ್ರೈಸ್ ಪೈಲಟ್', 'ಸಂಶೋಧನಾ ಸಹಯೋಗ'],
      nameLabel: 'ನಿಮ್ಮ ಹೆಸರು',
      namePlaceholder: 'ಉದಾ. ಆರವ್ ನಾಯರ್',
      inputEmailLabel: 'ನಿಮ್ಮ ಇಮೇಲ್',
      emailPlaceholder: 'you@organization.com',
      messageLabel: 'ನಾವು ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?',
      messagePlaceholder: 'ನಿಮ್ಮ ಯೋಜನೆ, ಕಾಲಮಿತಿ ಅಥವಾ ಪ್ರಶ್ನೆಯ ಕುರಿತು ಸಂಕ್ಷಿಪ್ತವಾಗಿ ತಿಳಿಸಿ...',
      helperNote: 'ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ನೇರವಾಗಿ Outlook Web ಕಂಪೋಸ್ ತೆರೆಯುತ್ತದೆ.',
      submitBtn: 'ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ',
      sendingBtn: 'ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ...',
      validationToast: 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಹೆಸರು, ಇಮೇಲ್ ಮತ್ತು ಸಂದೇಶವನ್ನು ನಮೂದಿಸಿ.',
      sentToast: 'ನಿಮ್ಮ ಸಂದೇಶವನ್ನು recruit@uandwelabs.com ಗೆ ನೇರವಾಗಿ ಕಳುಹಿಸಲಾಗಿದೆ.',
      errorToast: 'ಸಂದೇಶ ಕಳುಹಿಸಲು ವಿಫಲವಾಗಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
      successTitle: 'ಸಂದೇಶ ಕಳುಹಿಸಲಾಗಿದೆ',
      successDesc:
        'ನಿಮ್ಮ ವಿಚಾರಣೆಯನ್ನು ನೇರವಾಗಿ recruit@uandwelabs.com ಗೆ ತಲುಪಿಸಲಾಗಿದೆ. ನಮ್ಮ ತಂಡವು ಶೀಘ್ರದಲ್ಲೇ ನಿಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸುತ್ತದೆ.',
      sendAnother: 'ಹೊಸ ವಿಚಾರಣೆ',
    },

    // ----------------------------------------------------
    // FOOTER
    // ----------------------------------------------------
    footer: {
      description: 'ಸುಸ್ಥಿರ ಮತ್ತು ಭವಿಷ್ಯಕ್ಕೆ ಸಿದ್ಧವಾದ ನೈಜತೆಯನ್ನು ವಿನ್ಯಾಸಗೊಳಿಸಲು ನಾವು ಜನರೇಟಿವ್ ಬುದ್ಧಿಮತ್ತೆ, ಪರಿಸರ ಭೌತಶಾಸ್ತ್ರ ಮತ್ತು ನಿಖರ ಎಂಜಿನಿಯರಿಂಗ್ ಅನ್ನು ಬೆಸೆಯುತ್ತೇವೆ.',
      companyCol: 'ಕಂಪನಿ',
      aboutUsCol: 'ಕಂಪನಿ',
      productsCol: 'ಉತ್ಪನ್ನಗಳು',
      links: {
        aboutUs: 'ನಮ್ಮ ಬಗ್ಗೆ',
        careers: 'ಉದ್ಯೋಗಾವಕಾಶಗಳು',
        techBlog: 'ಬ್ಲಾಗ್‌ಗಳು',
        partners: 'ಪಾಲುದಾರರು',
        ananda: 'ಜಿಯೋ ಸ್ಪೇಷಿಯಲ್ (Ananda)',
        dara: 'ದಾರಾ (ಆರೋಗ್ಯ ಸೇವೆ)',
        aura: 'ಔರಾ (ಭೌತಿಕ AI)',
      },
      legal: {
        privacy: 'ಗೌಪ್ಯತಾ ನೀತಿ',
        terms: 'ಸೇವಾ ನಿಯಮಗಳು',
        security: 'ಭದ್ರತೆ',
      },
      copyright: '© 2026 uandwelabs. ಎಲ್ಲಾ ಹಕ್ಕುಗಳು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.',
    },

    // ----------------------------------------------------
    // ANANDA PAGE (GEOSPATIAL & ARCHITECTURAL SIMULATION)
    // ----------------------------------------------------
    anandaPage: {
      heroSlides: [
        {
          id: 'riverside_skyline',
          title: 'ವಾಸ್ತುಶಿಲ್ಪ ಮತ್ತು ಭೌತಶಾಸ್ತ್ರದ ಸಂಗಮ.',
          desc: 'ಸರೋವರದ ದಡದ ಗಾಜಿನ ಗೋಪುರಗಳು ಮತ್ತು ಹಸಿರು ಮರಗಳ ನಡುವೆ ಸೌರ ಪ್ರಖರತೆ, ಉಷ್ಣತೆ ಮತ್ತು ಗಾಳಿ ಮಾರ್ಗಗಳ ವಿಶ್ಲೇಷಣೆ.',
        },
        {
          id: 'courtyard_windflow',
          title: 'ತಂಗಾಳಿಗಾಗಿ ವಿನ್ಯಾಸ.',
          desc: 'ಹಸಿರು ಮರಗಳಿಂದ ಆವೃತವಾದ ಅಂಗಳಗಳು ಮತ್ತು ನೆರಳಿನ ವಾಸದ ಟೆರೇಸ್‌ಗಳ ಮೂಲಕ ಸ್ವಾಭಾವಿಕ ಅಡ್ಡ-ಗಾಳಿ ಸಂಚಾರ ಮತ್ತು ತಂಪಾದ ಹವಾಮಾನದ ಸಿಮ್ಯುಲೇಶನ್.',
        },
        {
          id: 'waterway_masterplan',
          title: 'ನೀರು ಮತ್ತು ವಾಸ್ತುಶಿಲ್ಪದ ಸಮ್ಮಿಲನ.',
          desc: 'ಹಸಿರು ಮೇಲ್ಛಾವಣಿ ಉದ್ಯಾನಗಳು ಮತ್ತು ಜಲಮಾರ್ಗದ ಪಕ್ಕದ ವಸತಿ ಸಮುಚ್ಚಯಗಳಲ್ಲಿ ಮಳೆನೀರು ಹರಿವು, ಸೂಕ್ಷ್ಮಹವಾಮಾನ ಮತ್ತು ತಂಪಾದ ಗಾಳಿ ಸಂಚಾರದ ಮಾದರಿ.',
        },
      ],
      heroDefaultTitle: 'ವಾಸ್ತುಶಿಲ್ಪವು ಭೌತಶಾಸ್ತ್ರವನ್ನು ಭೇಟಿಯಾಗುವ ತಾಣ',
      heroCommercialFallbackDesc: 'ವಾಣಿಜ್ಯ ಮಾಸ್ಟರ್‌ಪ್ಲಾನ್‌ಗಳಿಗಾಗಿ ಸಬ್-ಮೀಟರ್ ಸೌರ ಕಿರಣ-ವಿಶ್ಲೇಷಣೆ, LBM ವಾಯುಬಲವಿಜ್ಞಾನ ಗಾಳಿ ಕ್ಷೇತ್ರಗಳು ಮತ್ತು 2D ಸೇಂಟ್-ವೆನೆಂಟ್ ಪ್ರವಾಹ ಜಲವಿಜ್ಞಾನ.',
      heroResidentialFallbackDesc: 'ಖಾಸಗಿ ವಿಲ್ಲಾಗಳು ಮತ್ತು ನಿವಾಸಗಳಿಗಾಗಿ ರಿಯಲ್-ಟೈಮ್ ನೈಸರ್ಗಿಕ ಗಾಳಿ ಸಂಚಾರ, ಹಗಲು ಬೆಳಕು ಮತ್ತು ಸೂಕ್ಷ್ಮಹವಾಮಾನ ಆರಾಮ.',
      scheduleSimulation: 'ಸಿಮ್ಯುಲೇಶನ್ ನಿಗದಿಪಡಿಸಿ',

      coreTitle: 'ನಾವೀನ್ಯತೆಯ ವಾಸ್ತುಶಿಲ್ಪ',
      features: [
        {
          title: 'ದೈನಂದಿನ ಸೌರ ಕಿರಣ-ವಿಶ್ಲೇಷಣೆ',
          desc: 'NOAA ಖಗೋಳ ಕೋಷ್ಟಕಗಳು ಮತ್ತು ಸುತ್ತಮುತ್ತಲಿನ ನಗರ ರಚನೆಯ ಆಧಾರದ ಮೇಲೆ 60 FPS ವೇಗದಲ್ಲಿ ಸಬ್-ಮೀಟರ್ ಸೌರ ಸ್ಥಾನ ಮತ್ತು ನೆರಳು ಗಣನೆ.',
        },
        {
          title: 'LBM ವಾಯುಬಲವಿಜ್ಞಾನ ಗಾಳಿ ಸಾಲ್ವರ್',
          desc: 'ಲ್ಯಾಟಿಸ್ ಬೋಲ್ಟ್ಜ್‌ಮನ್ ವಿಧಾನದ ಮೂಲಕ ಕೆಲವೇ ನಿಮಿಷಗಳಲ್ಲಿ 3D ಗಾಳಿ ಹರಿವಿನ ರೇಖೆಗಳು, ಸುಳಿಗಳು ಮತ್ತು ಪಾದಚಾರಿ ಸುರಕ್ಷತೆಯ ಗಣನೆ.',
        },
        {
          title: '2D ಸೇಂಟ್-ವೆನೆಂಟ್ ಜಲವಿಜ್ಞಾನ',
          desc: '100-ವರ್ಷದ ಗರಿಷ್ಠ ಮಳೆ ಮತ್ತು ಪ್ರವಾಹ ಸ್ಥಿತಿಸ್ಥಾಪಕತ್ವಕ್ಕಾಗಿ ಹೈ-ರೆಸಲ್ಯೂಶನ್ LiDAR DEM ಮೇಲೆ 2D ನೀರಿನ ಹರಿವು ಸಮೀಕರಣಗಳ ಪರಿಹಾರ.',
        },
        {
          title: 'ನೈಸರ್ಗಿಕ ಅಡ್ಡ-ಗಾಳಿ ಮಾರ್ಗಗಳು',
          desc: 'ಕಿಟಕಿಯಿಂದ ಕಿಟಕಿಗೆ ಗಾಳಿ ಸಂಚಾರ ಮತ್ತು ಅಂಗಳದ ಒತ್ತಡ ವ್ಯತ್ಯಾಸಗಳ ವಿಶ್ಲೇಷಣೆಯ ಮೂಲಕ ಶೂನ್ಯ-ವಿದ್ಯುತ್ ನೈಸರ್ಗಿಕ ತಂಪಾಗಿಸುವಿಕೆ.',
        },
        {
          title: 'ಹಗಲು ಬೆಳಕು ಮತ್ತು ಪ್ರಜ್ವಲ ತಡೆ',
          desc: 'ವಿಹಂಗಮ ನೋಟಕ್ಕೆ ಅಡ್ಡಿಯಾಗದಂತೆ ಹೊರಗಿನ ಲೌವರ್‌ಗಳನ್ನು ಉತ್ತಮಗೊಳಿಸಲು ಸ್ಥಳೀಯ ಹಗಲು ಬೆಳಕಿನ ಸ್ವಾಯತ್ತತೆ (sDA) ಗಣನೆ.',
        },
        {
          title: 'ಸ್ಥಳೀಯ BIM ಮತ್ತು LiDAR ಸ್ವೀಕಾರ',
          desc: 'ಯಾವುದೇ ನಿರ್ದೇಶಾಂಕ ಪರಿವರ್ತನೆಯ ಅಡೆತಡೆಯಿಲ್ಲದೆ Revit IFC ಫೈಲ್‌ಗಳು, Rhino ಜ್ಯಾಮಿತಿ ಮತ್ತು 3D GeoTIFF ಡೇಟಾದ ತಕ್ಷಣದ ಸ್ವೀಕಾರ.',
        },
      ],

      commercialScale: 'ವಾಣಿಜ್ಯ ಪ್ರಮಾಣ',
      residentialLiving: 'ವಸತಿ ಜೀವನ',
      toggleScaleAria: 'ವಸತಿ ಅಥವಾ ವಾಣಿಜ್ಯ ಪ್ರಮಾಣವನ್ನು ಬದಲಾಯಿಸಿ',
      backAria: 'ಹಿಂದಿನ ಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ',
      signInRequiredTitle: 'ಸೈನ್ ಇನ್ ಅಗತ್ಯವಿದೆ',
      signInRequiredMsg: 'ಸಿಮ್ಯುಲೇಶನ್ ಸಮಾಲೋಚನೆಯನ್ನು ನಿಗದಿಪಡಿಸಲು ದಯವಿಟ್ಟು ನಿಮ್ಮ ಖಾತೆಯೊಂದಿಗೆ ಸೈನ್ ಇನ್ ಮಾಡಿ.',
      signInAction: 'ಸೈನ್ ಇನ್ / ನೋಂದಣಿ',
      toastConfirmed: 'ಸಿಮ್ಯುಲೇಶನ್ ಪರಿಶೀಲನೆ ಸಮಾಲೋಚನೆ ದೃಢೀಕರಿಸಲಾಗಿದೆ! ಕ್ಯಾಲೆಂಡರ್ ಆಹ್ವಾನವನ್ನು ರಚಿಸಲಾಗಿದೆ.',

      perspectivesTitle: 'ವಾಸ್ತುಶಿಲ್ಪಿಗಳು ಮತ್ತು ಎಂಜಿನಿಯರ್‌ಗಳ ದೃಷ್ಟಿಕೋನಗಳು',
      testimonials: [
        {
          name: 'ಸಾರಾ ಚೆನ್',
          role: 'ಪ್ರಧಾನ ಪರಿಸರ ವಾಸ್ತುಶಿಲ್ಪಿ',
          studio: 'ಸ್ಟುಡಿಯೋ ಫಾರ್ಮ್ ಆಂಡ್ ಲೈಟ್',
          quote: 'ಆನಂದ ನಮಗೆ 50-ಮಹಡಿ ಕಟ್ಟಡಗಳ ಮೇಲೆ ತಕ್ಷಣದ GPU ರೇ-ಟ್ರೇಸಿಂಗ್ ನೀಡುತ್ತದೆ. CFD ರೆಂಡರ್‌ಗಳಿಗಾಗಿ ಮೂರು ದಿನ ಕಾಯುವ ಬದಲು, ವಿನ್ಯಾಸ ಸಭೆಯಲ್ಲಿಯೇ ಗ್ರಾಹಕರೊಂದಿಗೆ ಗಾಳಿಯ ಸುಳಿಗಳನ್ನು ಪರೀಕ್ಷಿಸುತ್ತೇವೆ.',
        },
        {
          name: 'ಡೇವಿಡ್ ಪಾರ್ಕ್',
          role: 'ಮಾಸ್ಟರ್‌ಪ್ಲಾನಿಂಗ್ ನಿರ್ದೇಶಕ',
          studio: 'ಅರ್ಬನ್ ಮ್ಯಾಟ್ರಿಕ್ಸ್ ಲ್ಯಾಬ್ಸ್',
          quote: '2D ಸೇಂಟ್-ವೆನೆಂಟ್ ಜಲವಿಜ್ಞಾನ ಸಾಲ್ವರ್ ನಮ್ಮ ಪಾರ್ಕಿಂಗ್ ಪ್ರವೇಶದ್ವಾರದಲ್ಲಿ ಪ್ರವಾಹ ಸಂಗ್ರಹವಾಗುವ ವಲಯಗಳನ್ನು ನಿಖರವಾಗಿ ಗುರುತಿಸಿತು. ಇದು ದುಬಾರಿ ಮರುವಿನ್ಯಾಸದಿಂದ ನಮ್ಮ ಯೋಜನೆಯನ್ನು ಉಳಿಸಿತು.',
        },
        {
          name: 'ಎಲೆನಾ ರೋಡ್ರಿಗಜ್',
          role: 'ಸುಸ್ಥಿರ ವಸತಿ ವಿನ್ಯಾಸಕಿ',
          studio: 'ಬಯೋಫಿಲಿಕ್ ಹ್ಯಾಬಿಟಾಟ್',
          quote: 'ಆನಂದ ಅಡ್ಡ-ಗಾಳಿ ಸಂಚಾರದೊಂದಿಗೆ ಖಾಸಗಿ ವಿಲ್ಲಾಗಳನ್ನು ವಿನ್ಯಾಸಗೊಳಿಸುವುದರಿಂದ ಲಿವಿಂಗ್ ಅಂಗಳಗಳಲ್ಲಿ ಯಾಂತ್ರಿಕ AC ಬಳಕೆಯನ್ನು ಸಂಪೂರ್ಣವಾಗಿ ತಪ್ಪಿಸಲು ಸಾಧ್ಯವಾಗಿದೆ.',
        },
      ],

      caseStudiesTitle: 'ಆನಂದ ಮೇಲೆ ನಿರ್ಮಿತ',
      caseStudies: [
        {
          id: 1,
          title: 'ಜಲ-ರೂಪವಿಜ್ಞಾನ ಮತ್ತು ನೀಲಿ ಕಾರಿಡಾರ್‌ಗಳು',
          desc: 'ನಗರ ಕಟ್ಟಡ ಸಮೂಹಗಳು ಮತ್ತು ಜಲಮಾರ್ಗ ತಡೆ ಪ್ರದೇಶಗಳಲ್ಲಿ 2D ಸೇಂಟ್-ವೆನೆಂಟ್ ಆಳವಿಲ್ಲದ ನೀರಿನ ಸಿಮ್ಯುಲೇಶನ್.',
        },
        {
          id: 2,
          title: 'ವಾಯುಬಲವಿಜ್ಞಾನ ಸಂಕೀರ್ಣ ಹೊರಕವಚ',
          desc: 'ಎತ್ತರದ ಗೋಪುರಗಳ ಸುತ್ತ LBM ವಾಯುಬಲವಿಜ್ಞಾನ ಹರಿವು ಮತ್ತು ಸುಳಿ ವೇಕ್ ಮಾಡೆಲಿಂಗ್.',
        },
        {
          id: 3,
          title: 'ನಗರ ಮಟ್ಟದ ಗಾಳಿ ಹರಿವು ರೇಖೆಗಳು',
          desc: 'ಮಹಾನಗರ ವಲಯಗಳಲ್ಲಿ ವಾತಾವರಣದ ಗಡಿ ಪದರ CFD ಹರಿವು ಮತ್ತು ಉಷ್ಣ ಸಂವಹನ ರೇಖೆಗಳು.',
        },
        {
          id: 4,
          title: 'ಸುಳಿ ಅಡ್ಡ-ಗಾಳಿ ವೇಗವರ್ಧನೆ',
          desc: 'ನೈಸರ್ಗಿಕ ಗಾಳಿ ಸಂಚಾರಕ್ಕಾಗಿ ಮೂಲೆ ಸುಳಿ ಮತ್ತು ಒತ್ತಡ ವ್ಯತ್ಯಾಸದ ಕಾರಿಡಾರ್‌ಗಳು.',
        },
        {
          id: 5,
          title: 'ಕಟ್ಟಡ ಸಮೂಹಗಳ ಸೂಕ್ಷ್ಮ-ಗಾಳಿ ಹರಿವು',
          desc: 'ದಟ್ಟವಾದ ನಗರ ಬ್ಲಾಕ್‌ಗಳಲ್ಲಿ ಪಾದಚಾರಿ ಮಟ್ಟದ ಗಾಳಿ ಆರಾಮ ಮತ್ತು ತಿರುವು ವಿಶ್ಲೇಷಣೆ.',
        },
        {
          id: 6,
          title: 'ಗ್ರಿಡ್ ಕುಹರದ ಗಡಿ ಪದರ ಹರಿವು',
          desc: 'ನಗರ ಕುಹರಗಳಲ್ಲಿ ಹೈ-ರೆಸಲ್ಯೂಶನ್ ಸೂಕ್ಷ್ಮಹವಾಮಾನ ಗಾಳಿ ಹರಿವು ಮತ್ತು ಮರುಸಂಚಲನ ಸುಳಿ ಸಿಮ್ಯುಲೇಶನ್.',
        },
        {
          id: 7,
          title: 'ರಚನಾತ್ಮಕ ವೈರ್‌ಫ್ರೇಮ್ CFD ಗ್ರಿಡ್',
          desc: 'ರಚನಾತ್ಮಕ ವೈರ್‌ಫ್ರೇಮ್ ಮ್ಯಾಟ್ರಿಕ್ಸ್‌ಗಳ ಮೂಲಕ ಪರಿಹರಿಸಲಾದ ಸಬ್-ಮೀಟರ್ ಗಾಳಿ ವೇಗ ಮತ್ತು ಪ್ರಕ್ಷುಬ್ಧತೆ.',
        },
        {
          id: 8,
          title: 'ಮಹಾನಗರ ಮಾಸ್ಟರ್‌ಪ್ಲಾನ್ ಸಮೂಹ',
          desc: 'ಬಹು-ಎಕರೆ ನಗರ ಭೌತಶಾಸ್ತ್ರ, ಸೌರ ಕಿರಣ-ವಿಶ್ಲೇಷಣೆ ಮತ್ತು ಪರಿಸರ ವಿಶ್ಲೇಷಣೆ.',
        },
      ],

      ctaTitle: 'ಭವಿಷ್ಯವನ್ನು ರೂಪಿಸಲು ಸಿದ್ಧರಿದ್ದೀರಾ?',
      ctaDesc: 'ನಿಮ್ಮ ಮುಂದಿನ ವಾಸ್ತುಶಿಲ್ಪ ಯೋಜನೆಯಲ್ಲಿ GPU ರೇ-ಕ್ಯಾಸ್ಟಿಂಗ್, ಗಾಳಿ CFD ಮತ್ತು ಪ್ರವಾಹ ಜಲವಿಜ್ಞಾನವನ್ನು ನಮ್ಮ ಎಂಜಿನಿಯರಿಂಗ್ ತಂಡದೊಂದಿಗೆ ಅಳವಡಿಸಿ.',
      ctaButton: 'ಸಿಮ್ಯುಲೇಶನ್ ಸಮಾಲೋಚನೆ ನಿಗದಿಪಡಿಸಿ',

      modal: {
        formTitle: 'ಸಿಮ್ಯುಲೇಶನ್ ಸಮಾಲೋಚನೆ ನಿಗದಿಪಡಿಸಿ',
        close: 'ಮುಚ್ಚಿ',
        fullNameLabel: 'ಪೂರ್ಣ ಹೆಸರು',
        fullNamePlaceholder: 'ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರು',
        emailLabel: 'ಇಮೇಲ್',
        emailPlaceholder: 'your.email@domain.com',
        practiceLabel: 'ಸಂಸ್ಥೆ / ಸ್ಟುಡಿಯೋ',
        practicePlaceholder: 'ಸಂಸ್ಥೆಯ ಹೆಸರು',
        scaleLabel: 'ಪ್ರಮಾಣ',
        commercialScale: 'ವಾಣಿಜ್ಯ ಪ್ರಮಾಣ',
        residentialScale: 'ವಸತಿ ಪ್ರಮಾಣ',
        bothScale: 'ಎರಡೂ / ನಗರಸಭೆ',
        siteCoordinatesLabel: 'ಸ್ಥಳದ ನಿರ್ದೇಶಾಂಕಗಳು (Lat / Long)',
        gpsLocked: 'GPS ಲಾಕ್ ಆಗಿದೆ',
        acquiringFix: 'ಸ್ಥಳ ಪಡೆಯಲಾಗುತ್ತಿದೆ...',
        latPlaceholder: 'ಅಕ್ಷಾಂಶ (ಉದಾ. 12.971599)',
        lngPlaceholder: 'ರೇಖಾಂಶ (ಉದಾ. 77.594566)',
        detectLocation: 'ಪ್ರಸ್ತುತ ಸ್ಥಳವನ್ನು ಪತ್ತೆಹಚ್ಚಿ',
        acquiringSatellite: 'ಉಪಗ್ರಹ ಸಂಪರ್ಕ ಪಡೆಯಲಾಗುತ್ತಿದೆ...',
        locationDenied: 'ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಸ್ಥಳ ಅನುಮತಿ ನೀಡಿಲ್ಲ. ದಯವಿಟ್ಟು ನಿರ್ದೇಶಾಂಕಗಳನ್ನು ಕೈಯಾರೆ ನಮೂದಿಸಿ.',
        submitForm: 'ಸಮಾಲೋಚನೆ ವಿನಂತಿ ಸಲ್ಲಿಸಿ',

        scheduleTitle: 'ಸಮಾಲೋಚನೆ ಸಮಯ ಆಯ್ಕೆಮಾಡಿ',
        scheduleSubtitle: 'ಎಂಜಿನಿಯರಿಂಗ್ ಪರಿಶೀಲನೆಗಾಗಿ ನಿಮ್ಮ ಆದ್ಯತೆಯ ದಿನಾಂಕ ಮತ್ತು ಸಮಯವನ್ನು ಆಯ್ಕೆಮಾಡಿ',
        backToForm: 'ಫಾರ್ಮ್‌ಗೆ ಹಿಂತಿರುಗಿ',
        siteCoordsLabel: 'ಸ್ಥಳದ ನಿರ್ದೇಶಾಂಕಗಳು:',
        scaleSuffix: 'ಪ್ರಮಾಣ',
        selectSlot: 'ಸಮಯವನ್ನು ಆಯ್ಕೆಮಾಡಿ',
        selectDate: 'ದಿನಾಂಕ ಆಯ್ಕೆಮಾಡಿ',
        dates: ['ಇಂದು, ಅಕ್ಟೋಬರ್ 28', 'ನಾಳೆ, ಅಕ್ಟೋಬರ್ 29', 'ಶುಕ್ರವಾರ, ಅಕ್ಟೋಬರ್ 30'],
        selectTime: 'ಸಮಯದ ಸ್ಲಾಟ್ ಆಯ್ಕೆಮಾಡಿ',
        confirmSchedule: 'ನಿಗದಿತ ಅಧಿವೇಶನವನ್ನು ದೃಢೀಕರಿಸಿ',

        agentBridgeHeader: 'ಏಜೆಂಟ್ ಬ್ರಿಡ್ಜ್ // ಸೆಷನ್ #UWE-GEO-8492',
        agentBridgeSubtitle: 'WEBRTC ಎನ್‌ಕ್ರಿಪ್ಟೆಡ್ AES-256 ಸಿಮ್ಯುಲೇಶನ್ ಸ್ಟ್ರೀಮ್',
        closeRoom: 'ಕೊಠಡಿ ಮುಚ್ಚಿ',
        siteTelemetryHud: 'ಸೈಟ್ ಟೆಲಿಮೆಟ್ರಿ HUD //',
        telemetryStats: 'FPS: 60.0 BVH ರೇ-ಕ್ಯಾಸ್ಟರ್ | LBM ಗಾಳಿ D3Q19',
        engineerName: 'ಡಾ. ಅರಿಸ್ ವ್ಯಾನ್ಸ್',
        engineerRole: 'ಪ್ರಧಾನ ಜಿಯೋಸ್ಪೇಷಿಯಲ್ ಎಂಜಿನಿಯರ್',
        architectDefaultName: 'ವಾಸ್ತುಶಿಲ್ಪಿ',
        you: 'ನೀವು',
        cameraOff: 'ಕ್ಯಾಮೆರಾ ಆಫ್',
        liveVideo: 'ಲೈವ್ ವೀಡಿಯೊ',
        unmute: 'ಅನ್‌ಮ್ಯೂಟ್',
        mute: 'ಮ್ಯೂಟ್',
        startVideo: 'ವೀಡಿಯೊ ಪ್ರಾರಂಭಿಸಿ',
        stopVideo: 'ವೀಡಿಯೊ ನಿಲ್ಲಿಸಿ',
        shareModel: '3D ಮಾದರಿ ಹಂಚಿಕೊಳ್ಳಿ',
        sharingBim: 'BIM ಹಂಚಿಕೊಳ್ಳಲಾಗುತ್ತಿದೆ',
        leaveRoom: 'ಕೊಠಡಿಯಿಂದ ಹೊರಬನ್ನಿ',
        engineerSpokenQuote: '"{lat}° N, {lng}° E ಗಾಗಿ LiDAR ಭೂಪ್ರದೇಶ DEM ಸ್ವೀಕರಿಸಲಾಗಿದೆ. 360-ಡಿಗ್ರಿ ಸೌರ ಮತ್ತು ಸೂಕ್ಷ್ಮಹವಾಮಾನ ಗಾಳಿ ವಿಶ್ಲೇಷಣೆಯನ್ನು ಪ್ರಾರಂಭಿಸಲಾಗುತ್ತಿದೆ..."',

        confirmedTitle: 'ಸಮಾಲೋಚನೆ ದೃಢೀಕರಿಸಲಾಗಿದೆ',
        bookingRef: 'ಬುಕಿಂಗ್ ಉಲ್ಲೇಖ // #UWE-GEO-8492',
        assignedEngineerLabel: 'ನಿಯೋಜಿತ ಎಂಜಿನಿಯರ್:',
        dateTimeLabel: 'ದಿನಾಂಕ ಮತ್ತು ಸಮಯ:',
        at: 'ರಂದು',
        siteCoordsConfirmedLabel: 'ಸ್ಥಳ ನಿರ್ದೇಶಾಂಕಗಳು:',
        clientLabel: 'ಗ್ರಾಹಕರು:',
        secureWebRtcLink: 'ಸುರಕ್ಷಿತ WEBRTC ಸಮಾಲೋಚನೆ ಲಿಂಕ್',
        copy: 'ನಕಲಿಸಿ',
        copied: 'ನಕಲಿಸಲಾಗಿದೆ',
        connectNow: 'ಈಗಲೇ ಏಜೆಂಟ್ ಕೊಠಡಿಗೆ ಸಂಪರ್ಕಿಸಿ',
        addToCalendar: 'GOOGLE ಕ್ಯಾಲೆಂಡರ್‌ಗೆ ಸೇರಿಸಿ',
        doneClose: 'ಮುಗಿಯಿತು / ಮುಚ್ಚಿ',
      },
    },

    // ----------------------------------------------------
    // DARA PAGE (ASSISTIVE HEALTHCARE & SENIOR CARE)
    // ----------------------------------------------------
    daraPage: {
      heroTitle: {
        line1: 'ಹಿರಿಯರ ಆರೈಕೆ.',
        line2: 'ಅದೃಶ್ಯ ವಿನ್ಯಾಸ.',
      },
      heroDesc: 'ಮನೆಯಲ್ಲಿಯೇ ಹಿರಿಯರನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಮತ್ತು ಸ್ವಾವಲಂಬಿಯಾಗಿ ಇಡುವ ಸ್ಮಾರ್ಟ್ ಸಹಾಯಕ ಸಾಧನ. ಮಾತನಾಡುವ ಗಡಿಯಾರ, ರಾತ್ರಿ ಟಾರ್ಚ್ ಬೆಳಕು ಮತ್ತು ಸ್ವಯಂಚಾಲಿತ ಬೀಳುವಿಕೆ ಪತ್ತೆ — ಕ್ಯಾಮೆರಾ ಅಥವಾ ವೇರಬಲ್ಸ್ ಇಲ್ಲದೆಯೇ.',
      heroButtonText: 'ಡೆಮೊ ವಿನಂತಿಸಿ',
      heroSlides: [
        {
          id: 'dara-living',
          category: 'ಸಹಾಯಕ ಆರೋಗ್ಯ ಸೇವೆ',
          headline: 'ಹಿರಿಯರ ಆರೈಕೆ. ಅದೃಶ್ಯ ವಿನ್ಯಾಸ.',
          subtitle: 'ಮನೆಯಲ್ಲಿಯೇ ಹಿರಿಯರನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಮತ್ತು ಸ್ವಾವಲಂಬಿಯಾಗಿ ಇಡುವ ಸ್ಮಾರ್ಟ್ ಸಹಾಯಕ ಸಾಧನ. ಮಾತನಾಡುವ ಗಡಿಯಾರ, ರಾತ್ರಿ ಟಾರ್ಚ್ ಬೆಳಕು ಮತ್ತು ಸ್ವಯಂಚಾಲಿತ ಬೀಳುವಿಕೆ ಪತ್ತೆ — ಕ್ಯಾಮೆರಾ ಅಥವಾ ವೇರಬಲ್ಸ್ ಇಲ್ಲದೆಯೇ.',
          ctaText: 'ಡೆಮೊ ವಿನಂತಿಸಿ',
        },
        {
          id: 'dara-wellness',
          category: 'ದೈನಂದಿನ ಆರೋಗ್ಯ ಮತ್ತು ದಿನಚರಿ',
          headline: 'ಸೌಮ್ಯ ಜ್ಞಾಪನೆಗಳು. ಸಹಜ ಸ್ವಾವಲಂಬನೆ.',
          subtitle: 'ಸ್ಪಷ್ಟ ಧ್ವನಿ ಸೂಚನೆಗಳು ಮತ್ತು ಹೈ-ಕಾಂಟ್ರಾಸ್ಟ್ ಪರದೆ ಔಷಧಿ ಸಮಯ ಮತ್ತು ನೀರು ಕುಡಿಯುವ ದಿನಚರಿಯನ್ನು ಬೆಳಗಿನ ಜೀವನದೊಂದಿಗೆ ಸುಲಭವಾಗಿ ಹೊಂದಿಸುತ್ತವೆ.',
          ctaText: 'ಡೆಮೊ ವಿನಂತಿಸಿ',
        },
        {
          id: 'dara-twilight',
          category: 'ರಾತ್ರಿ ಮಾರ್ಗದರ್ಶನ ಮತ್ತು ಮನಃಶಾಂತಿ',
          headline: 'ರಾತ್ರಿ ಸುರಕ್ಷತೆ. ಸ್ಪಷ್ಟ ದಾರಿ.',
          subtitle: 'ಸಾಧನವನ್ನು ಎತ್ತಿದ ತಕ್ಷಣ ಬೆಳಗುವ ಟಾರ್ಚ್ ಮತ್ತು ನಿರಂತರ ರೇಡಾರ್ ಬೀಳುವಿಕೆ ಪತ್ತೆ ಕ್ಯಾಮೆರಾ ಇಲ್ಲದೆಯೇ ಪ್ರತಿ ಕೋಣೆಯಲ್ಲೂ 24/7 ಮನಃಶಾಂತಿ ನೀಡುತ್ತವೆ.',
          ctaText: 'ಡೆಮೊ ವಿನಂತಿಸಿ',
        },
      ],

      clockSectionTitle: 'ಮಾತನಾಡುವ ಗಡಿಯಾರ ಮತ್ತು ಅಂತರ್ನಿರ್ಮಿತ ಸ್ಪೀಕರ್',
      clockSectionDesc: 'ಹೈ-ಕಾಂಟ್ರಾಸ್ಟ್ ಪರದೆಯ ಮೇಲೆ ಪ್ರಸ್ತುತ ಸಮಯವನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ತೋರಿಸುತ್ತದೆ. ಬಟನ್ ಒತ್ತಿದಾಗ ಅಂತರ್ನಿರ್ಮಿತ ಸ್ಪೀಕರ್ ಮೂಲಕ ಬಹು ಪ್ರಾದೇಶಿಕ ಭಾಷೆಗಳಲ್ಲಿ ನಿಖರ ಸಮಯವನ್ನು ಹೇಳುತ್ತದೆ.',
      liveClockLabel: 'ಲೈವ್ ಗಡಿಯಾರ:',
      pressToAnnounce: 'ಪ್ರಸ್ತುತ ಸಮಯ ಕೇಳಲು ಒತ್ತಿರಿ',
      timeAnnouncementPrefix: 'ಈಗಿನ ಸಮಯ ',
      announcingTime: 'ಸಮಯ ಘೋಷಿಸಲಾಗುತ್ತಿದೆ:',
      stopVoice: 'ಧ್ವನಿ ನಿಲ್ಲಿಸಿ',
      playVoice: 'ಔಷಧಿ ಜ್ಞಾಪನೆ ಧ್ವನಿ ಪ್ಲೇ ಮಾಡಿ',
      backAria: 'ಹಿಂದಿನ ಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ',
      signInRequiredTitle: 'ಸೈನ್ ಇನ್ ಅಗತ್ಯವಿದೆ',
      signInRequiredMsg: 'ದಾರಾ ಡೆಮೊ ವಿನಂತಿಸಲು ದಯವಿಟ್ಟು ನಿಮ್ಮ ಖಾತೆಯೊಂದಿಗೆ ಸೈನ್ ಇನ್ ಮಾಡಿ.',
      signInAction: 'ಸೈನ್ ಇನ್ / ನೋಂದಣಿ',

      gallery: [
        {
          title: '60 GHz ಸಂಪರ್ಕ ರಹಿತ ರೇಡಾರ್',
          desc: 'ಯಾವುದೇ ಕ್ಯಾಮೆರಾ ಇಲ್ಲದೆ ಗೋಡೆ ಮತ್ತು ಪರದೆಗಳ ಮೂಲಕ ನಿರಂತರ ಬೀಳುವಿಕೆ ಪತ್ತೆ.',
        },
        {
          title: 'ಅಂತರ್ನಿರ್ಮಿತ ಟಾರ್ಚ್ ಮತ್ತು ರೈಸ್-ಟು-ವೇಕ್',
          desc: 'ಸಾಧನವನ್ನು ಎತ್ತಿದ ತಕ್ಷಣ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಗಡಿಯಾರ ಆನ್ ಆಗಿ ದಾರಿ ಬೆಳಗಿಸುತ್ತದೆ.',
        },
      ],

      architectureTitle: 'ಹಿರಿಯರ ಸ್ವಾಯತ್ತತೆಯ ವಾಸ್ತುಶಿಲ್ಪ',
      features: [
        {
          title: 'ಮಾತನಾಡುವ ಗಡಿಯಾರ ಮತ್ತು ಬಹುಭಾಷಾ ಧ್ವನಿ',
          desc: 'ದೊಡ್ಡ ಅಂಕಿಗಳಲ್ಲಿ ಸಮಯವನ್ನು ತೋರಿಸುತ್ತದೆ ಮತ್ತು ಬಟನ್ ಒತ್ತಿದ ತಕ್ಷಣ ಬಹುಭಾಷಾ ಧ್ವನಿಯಲ್ಲಿ ಸಮಯವನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ಘೋಷಿಸುತ್ತದೆ.',
        },
        {
          title: 'ಅಂತರ್ನಿರ್ಮಿತ ಟಾರ್ಚ್ ಬೆಳಕು',
          desc: 'ಕತ್ತಲೆ ಕೋಣೆಗಳು ಮತ್ತು ರಾತ್ರಿ ವೇಳೆಯಲ್ಲಿ ಸ್ವಿಚ್‌ಗಳನ್ನು ಹುಡುಕದೆ ಸುರಕ್ಷಿತವಾಗಿ ನಡೆಯಲು ಕೆಳಮುಖದ ಮೃದು ಟಾರ್ಚ್ ಬೆಳಕು.',
        },
        {
          title: 'ಆಪ್ಟಿಕಲ್ ಭೂತಗನ್ನಡಿ',
          desc: 'ಸಣ್ಣ ಅಕ್ಷರಗಳು, ಔಷಧಿ ಹೆಸರುಗಳು, ಪ್ರಮಾಣದ ಸೂಚನೆಗಳು ಮತ್ತು ಮನೆಯ ಲೇಬಲ್‌ಗಳನ್ನು ಸುಲಭವಾಗಿ ಓದಲು ನೆರವಾಗುವ ಭೂತಗನ್ನಡಿ.',
        },
        {
          title: 'ರೈಸ್-ಟು-ವೇಕ್ ಡಿಸ್ಪ್ಲೇ',
          desc: 'ಬಳಕೆದಾರರು ಟೇಬಲ್ ಅಥವಾ ಡಾಕ್‌ನಿಂದ ಸಾಧನವನ್ನು ಎತ್ತಿದ ತಕ್ಷಣ ಚಲನ ಸೆನ್ಸರ್‌ಗಳು ಪರದೆಯನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಬೆಳಗಿಸುತ್ತವೆ.',
        },
        {
          title: 'ಬೀಳುವಿಕೆ ಪತ್ತೆ ಮತ್ತು ತುರ್ತು ಎಚ್ಚರಿಕೆ',
          desc: 'ಕೋಣೆಯ ಎಲ್ಲಿಯಾದರೂ ಬಿದ್ದರೆ ತಕ್ಷಣ ಗುರುತಿಸಿ ವೇರಬಲ್ಸ್ ಅಥವಾ ಕ್ಯಾಮೆರಾಗಳಿಲ್ಲದೆ ತುರ್ತು ಎಚ್ಚರಿಕೆಯನ್ನು ಕಳುಹಿಸುತ್ತದೆ.',
        },
        {
          title: '100% ಗೌಪ್ಯತೆ ಮತ್ತು ದೀರ್ಘ ಬ್ಯಾಟರಿ',
          desc: 'ಸಂಪೂರ್ಣ ಖಾಸಗಿತನಕ್ಕಾಗಿ ಶೂನ್ಯ ಕ್ಯಾಮೆರಾ ವಿನ್ಯಾಸ ಮತ್ತು ಮ್ಯಾಗ್ನೆಟಿಕ್ Qi ಡಾಕ್ ಮೂಲಕ 30 ದಿನಗಳ ಬ್ಯಾಟರಿ ಬ್ಯಾಕಪ್.',
        },
      ],

      pillarsTitle: {
        line1: 'ಮಾನವ ಅಗತ್ಯಗಳಿಗಾಗಿ',
        line2: 'ವಿನ್ಯಾಸಗೊಳಿಸಲಾಗಿದೆ.',
      },
      pillars: [
        {
          title: 'ಸರಳತೆ',
          tagline: 'ತಂತ್ರಜ್ಞಾನವು ಸಹಜವಾಗಿರಬೇಕು.',
          desc: 'ಸಂಕೀರ್ಣ ಸೆಟ್ಟಿಂಗ್‌ಗಳಿಲ್ಲ, ಸ್ಮಾರ್ಟ್‌ಫೋನ್ ಅಗತ್ಯವಿಲ್ಲ, ಗೊಂದಲದ ಮೆನುಗಳಿಲ್ಲ. ಮೊದಲ ಸ್ಪರ್ಶದಿಂದಲೇ ನೇರ ಮತ್ತು ಸುಲಭ ಬಳಕೆ.',
        },
        {
          title: 'ಲಭ್ಯತೆ',
          tagline: 'ಹಿರಿಯರ ಅನುಕೂಲಕ್ಕಾಗಿ ವಿಶೇಷ ವಿನ್ಯಾಸ.',
          desc: 'ವಯಸ್ಸಾದ ದೃಷ್ಟಿ, ಕೈಗಳ ಚಲನೆ ಮತ್ತು ಮಾತೃಭಾಷೆಗಳನ್ನು ಗಮನದಲ್ಲಿಟ್ಟುಕೊಂಡು ರೂಪಿಸಿದ ದೊಡ್ಡ ಅಕ್ಷರಗಳು ಮತ್ತು ಸ್ಪಷ್ಟ ಧ್ವನಿ.',
        },
        {
          title: 'ಆರಾಮದಾಯಕತೆ',
          tagline: 'ದೈನಂದಿನ ಬಳಕೆ ನೈಸರ್ಗಿಕವಾಗಿರಬೇಕು.',
          desc: 'ಕಣ್ಣಿಗೆ ತೊಂದರೆ ನೀಡದ ಮೃದು ರಾತ್ರಿ ಬೆಳಕು ಮತ್ತು ಮನೆಯಲ್ಲಿ ಶಾಂತಿ ಕಾಪಾಡುವ ಸೌಮ್ಯ ಧ್ವನಿ ಮಾರ್ಗದರ್ಶನ.',
        },
        {
          title: 'ಸ್ವಾವಲಂಬನೆ',
          tagline: 'ದೈನಂದಿನ ಜೀವನದಲ್ಲಿ ಆತ್ಮವಿಶ್ವಾಸ.',
          desc: 'ನಿರಂತರ ನಿಗಾವಣೆಯಿಲ್ಲದೆ ತಮ್ಮದೇ ಮನೆಯಲ್ಲಿ ಸುರಕ್ಷಿತವಾಗಿ ಮತ್ತು ಸ್ವತಂತ್ರವಾಗಿ ಬದುಕುವ ವಿಶ್ವಾಸವನ್ನು ನೀಡುತ್ತದೆ.',
        },
      ],

      darkCanvasTitle: {
        line1: 'ನಿಮ್ಮ ಸ್ಥಳ. ನಿಮ್ಮ ಗೌಪ್ಯತೆ.',
        line2: 'ನಿಮ್ಮ ಸ್ವಾವಲಂಬನೆ.',
      },
      darkCards: [
        {
          title: 'ಖಾಸಗಿ ಸ್ಥಳಗಳು ಗೌಪ್ಯತೆಗೆ ಅರ್ಹವಾಗಿವೆ.',
          desc: 'ಮಲಗುವ ಕೋಣೆ ಮತ್ತು ಸ್ನಾನಗೃಹದಂತಹ ಖಾಸಗಿ ಸ್ಥಳಗಳು ಸಂಪೂರ್ಣ ಗೌಪ್ಯವಾಗಿರಬೇಕು. ಕ್ಯಾಮೆರಾ ಕಣ್ಗಾವಲು ಇಲ್ಲದೆಯೇ ತಂತ್ರಜ್ಞಾನವು ಹಿನ್ನೆಲೆಯಲ್ಲಿ ಸುರಕ್ಷತೆ ನೀಡಬೇಕು.',
        },
        {
          title: 'ತಂತ್ರಜ್ಞಾನವು ಬೆಂಬಲಿಸಬೇಕು, ನಿಯಂತ್ರಿಸಬಾರದು.',
          desc: 'ನಿಜವಾದ ಸಹಾಯಕ ವಿನ್ಯಾಸವು ನಿರ್ಬಂಧಗಳನ್ನು ಹೇರುವ ಬದಲು ಸ್ವಾವಲಂಬನೆಯನ್ನು ಬಲಪಡಿಸುತ್ತದೆ. ದಾರಾ ಕರೆದಾಗ ಮಾತ್ರ ಸ್ಪಂದಿಸುವ ಗೌರವಾನ್ವಿತ ಸಂಗಾತಿಯಾಗಿದೆ.',
        },
        {
          title: 'ಸಹಾಯವು ನೈಸರ್ಗಿಕವಾಗಿ ಭಾಸವಾಗಬೇಕು.',
          desc: 'ನೆರವು ಗಾಬರಿಗೊಳಿಸುವ ಸೈರನ್‌ನಂತಲ್ಲದೆ ಆತ್ಮೀಯ ಮಾನವ ಉಪಸ್ಥಿತಿಯಂತೆ ಇರಬೇಕು. ಶಾಂತ ಧ್ವನಿಯಿಂದ ಮೃದು ಬೆಳಕಿನವರೆಗೆ ಪ್ರತಿಯೊಂದು ಸ್ಪರ್ಶವೂ ಗೌರವಪೂರ್ಣವಾಗಿದೆ.',
        },
      ],

      purpose: {
        line1: 'ಗೌರವಕ್ಕಾಗಿ ನಿರ್ಮಿತ.',
        line2: 'ಸ್ವಾವಲಂಬನೆಗಾಗಿ ವಿನ್ಯಾಸ.',
        description: 'ಕ್ಯಾಮೆರಾ ಮತ್ತು ವೇರಬಲ್ಸ್ ಇಲ್ಲದೆಯೇ ಹಿರಿಯರನ್ನು ಮನೆಯಲ್ಲಿ ಸುರಕ್ಷಿತವಾಗಿ, ಆರಾಮದಾಯಕವಾಗಿ ಮತ್ತು ಸ್ವಾವಲಂಬಿಯಾಗಿ ಇಡಲು ರೂಪಿಸಿದ ಸಹಾಯಕ ತಂತ್ರಜ್ಞಾನ.',
      },

      cta: {
        title: 'ಪ್ರತಿ ಕೋಣೆಗೂ ಗೌರವವನ್ನು ತನ್ನಿ',
        subtitle: 'ಬೆಂಗಳೂರಿನಲ್ಲಿರುವ ನಮ್ಮ ಹಿರಿಯರ ಆರೈಕೆ ಎಂಜಿನಿಯರಿಂಗ್ ತಂಡದೊಂದಿಗೆ ನೇರ ಹಾರ್ಡ್‌ವೇರ್ ಪ್ರದರ್ಶನ ಅಥವಾ ಸಮಾಲೋಚನೆಯನ್ನು ನಿಗದಿಪಡಿಸಿ.',
        buttonText: 'ಡೆಮೊ ವಿನಂತಿಸಿ',
      },

      modal: {
        title: 'ದಾರಾ ಡೆಮೊ ವಿನಂತಿ',
        formTitle: 'ಹಾರ್ಡ್‌ವೇರ್ ಡೆಮೊ ವಿನಂತಿಸಿ',
        formSubtitle: 'ನೇರ ಪ್ರದರ್ಶನ ಅಥವಾ ಮೌಲ್ಯಮಾಪನವನ್ನು ನಿಗದಿಪಡಿಸಲು ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ.',
        nameLabel: 'ಬಳಕೆದಾರರ / ರೋಗಿಯ ಹೆಸರು',
        namePlaceholder: 'ರೋಗಿಯ ಪೂರ್ಣ ಹೆಸರು',
        emailLabel: 'ಇಮೇಲ್ ವಿಳಾಸ',
        facilityLabel: 'ಕೇರ್ ಹೋಮ್ / ನಿವಾಸ',
        facilityPlaceholder: 'ನಿವಾಸ / ಕೇರ್ ಹೋಮ್ / ಸಂಸ್ಥೆಯ ಹೆಸರು',
        notesLabel: 'ಟಿಪ್ಪಣಿಗಳು',
        notesPlaceholder: 'ವಿಶೇಷ ಅಗತ್ಯತೆಗಳು ಅಥವಾ ಟಿಪ್ಪಣಿಗಳನ್ನು ಸೇರಿಸಿ...',
        submitButtonText: 'ಡೆಮೊ ವಿನಂತಿಸಿ',
        departmentTitle: 'ದಾರಾ ಹಿರಿಯರ ಹಾರ್ಡ್‌ವೇರ್ ಎಂಜಿನಿಯರಿಂಗ್ ವಿಭಾಗ',
        departmentSubtitle: 'ಕ್ಲಿನಿಕಲ್ ಸಮಾಲೋಚನಾ ತಂಡ · ಬೆಂಗಳೂರು',
      },
    },

    // ----------------------------------------------------
    // AURA PAGE (PHYSICAL AI & HARDENED EDGE SILICON)
    // ----------------------------------------------------
    auraPage: {
      heroTitle: {
        line1: 'ಭೌತಿಕ AI.',
        line2: 'ಎಡ್ಜ್‌ನಲ್ಲಿ ಸಿಲಿಕಾನ್.',
      },
      heroDesc: 'ದೃಢವಾದ ಆಪ್ಟಿಕಲ್ ಸೆನ್ಸರ್ ನೋಡ್‌ಗಳ ಒಳಗೆಯೇ ನೇರವಾಗಿ 128-TOPS ನ್ಯೂರಲ್ ಇನ್ಫರೆನ್ಸಿಂಗ್. ಶೂನ್ಯ ಕ್ಲೌಡ್ ಅವಲಂಬನೆಯೊಂದಿಗೆ ಮಿಲಿಸೆಕೆಂಡ್ ವಾಹನ ಟ್ರ್ಯಾಕಿಂಗ್ ಮತ್ತು ಪರಿಧಿ ರಕ್ಷಣೆ.',
      heroButtonText: 'ಪೈಲಟ್ ಡೆಮೊ ವಿನಂತಿಸಿ',
      backAria: 'ಹಿಂದಿನ ಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ',
      signInRequiredTitle: 'ಸೈನ್ ಇನ್ ಅಗತ್ಯವಿದೆ',
      signInRequiredMsg: 'ಔರಾ ತಾಂತ್ರಿಕ ಪೈಲಟ್ ವಿನಂತಿಸಲು ದಯವಿಟ್ಟು ನಿಮ್ಮ ಖಾತೆಯೊಂದಿಗೆ ಸೈನ್ ಇನ್ ಮಾಡಿ.',
      signInAction: 'ಸೈನ್ ಇನ್ / ನೋಂದಣಿ',

      heroSlides: [
        {
          id: 'highway-lpr',
          category: 'ಸ್ವಾಯತ್ತ ಹೆದ್ದಾರಿ ಎಡ್ಜ್ ದೃಷ್ಟಿ',
          headline: 'ಭೌತಿಕ AI. ಎಡ್ಜ್‌ನಲ್ಲಿ ಸಿಲಿಕಾನ್.',
          subtitle: 'ದೃಢವಾದ ಆಪ್ಟಿಕಲ್ ಸೆನ್ಸರ್ ನೋಡ್‌ಗಳಲ್ಲಿಯೇ ನೇರವಾಗಿ 128-TOPS ನ್ಯೂರಲ್ ಇನ್ಫರೆನ್ಸಿಂಗ್. 6 ಎಕ್ಸ್‌ಪ್ರೆಸ್‌ವೇ ಪಥಗಳಲ್ಲಿ ಅತಿ ವೇಗದ ವಾಹನ ಟ್ರ್ಯಾಕಿಂಗ್.',
          ctaText: 'ಪೈಲಟ್ ಡೆಮೊ ವಿನಂತಿಸಿ',
        },
        {
          id: 'perimeter-mesh',
          category: 'ಪ್ರಮುಖ ಮೂಲಸೌಕರ್ಯ ರಕ್ಷಣೆ',
          headline: 'ಸಂಘಟಿತ ಪರಿಧಿ ಮೆಶ್.',
          subtitle: 'ಶೂನ್ಯ ಕುರುಡು ತಾಣಗಳೊಂದಿಗೆ 350 ಮೀಟರ್ ವ್ಯಾಪ್ತಿಯಲ್ಲಿ ಮಾನವ ಮತ್ತು ವಾಹನ ಚಲನವಲನಗಳನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡುವ ಸ್ವಾಯತ್ತ ಬಹು-ನೋಡ್ ವ್ಯವಸ್ಥೆ.',
          ctaText: 'ಪೈಲಟ್ ಡೆಮೊ ವಿನಂತಿಸಿ',
        },
        {
          id: 'campus-checkpoint',
          category: 'ನಿರ್ಣಾಯಕ ಪ್ರವೇಶ ಬುದ್ಧಿಮತ್ತೆ',
          headline: 'ಏರ್-ಗ್ಯಾಪ್ಡ್ ಸ್ವಾಯತ್ತ ದೃಷ್ಟಿ.',
          subtitle: 'ಕಚ್ಚಾ ವೀಡಿಯೊ ಕ್ಯಾಮೆರಾ ನೋಡ್‌ನಿಂದ ಹೊರಹೋಗುವುದಿಲ್ಲ. FIPS 140-2 ಹಂತದ 3 ಭದ್ರತೆ ಸಂಪೂರ್ಣ ಡೇಟಾ ಸಾರ್ವಭೌಮತ್ವವನ್ನು ಖಚಿತಪಡಿಸುತ್ತದೆ.',
          ctaText: 'ಪೈಲಟ್ ಡೆಮೊ ವಿನಂತಿಸಿ',
        },
      ],

      gallery: [
        {
          title: 'ಬಹುಪಥ ಹೆದ್ದಾರಿ LPR',
          desc: '180 ಕಿ.ಮೀ/ಗಂ ವೇಗದಲ್ಲೂ ಮಿಲಿಸೆಕೆಂಡ್ ನಿಖರತೆಯೊಂದಿಗೆ ರಿಯಲ್-ಟೈಮ್ ನಂಬರ್ ಪ್ಲೇಟ್ ಮತ್ತು ವಾಹನ ಗುರುತಿಸುವಿಕೆ.',
        },
        {
          title: '350ಮೀ ಪರಿಧಿ ಮೆಶ್',
          desc: 'ಬಹು-ಕ್ಯಾಮೆರಾ ಸಮನ್ವಯವು 350 ಮೀಟರ್ ವ್ಯಾಪ್ತಿಯಲ್ಲಿ ಯಾವುದೇ ಕುರುಡು ತಾಣಗಳಿಲ್ಲದೆ ಒಳನುಸುಳುವಿಕೆಯನ್ನು ಪತ್ತೆಹಚ್ಚುತ್ತದೆ.',
        },
      ],

      architectureTitle: 'ಸ್ವಾಯತ್ತ ಎಡ್ಜ್ ಸಿಲಿಕಾನ್ ವಾಸ್ತುಶಿಲ್ಪ',
      features: [
        {
          title: 'ಹೈ-ಸ್ಪೀಡ್ LPR ಮತ್ತು ವಾಹನ ವಿಶ್ಲೇಷಣೆ',
          desc: '99.8% ನಿಖರತೆಯೊಂದಿಗೆ 0.8 ಮಿಲಿಸೆಕೆಂಡ್ ಒಳಗೆ ಬಹು ಹೆದ್ದಾರಿ ಪಥಗಳಲ್ಲಿ ನಂಬರ್ ಪ್ಲೇಟ್, ವಾಹನ ವರ್ಗ ಮತ್ತು ವೇಗವನ್ನು ಗುರುತಿಸುತ್ತದೆ.',
        },
        {
          title: '128-TOPS ಆನ್-ಚಿಪ್ NPU ಕೋರ್',
          desc: 'ಹಾರ್ಡ್‌ವೇರ್ ಕ್ಯಾಶ್ ಒಳಗೆಯೇ INT8 ಡೀಪ್ ನ್ಯೂರಲ್ ಇನ್ಫರೆನ್ಸಿಂಗ್ ನಡೆಸುತ್ತದೆ. ಕಚ್ಚಾ ವೀಡಿಯೊ ಕ್ಲೌಡ್‌ಗೆ ಹೋಗುವುದಿಲ್ಲ.',
        },
        {
          title: '350ಮೀ ಸಂಘಟಿತ ಪರಿಧಿ ಮೆಶ್',
          desc: '350 ಮೀಟರ್ ವ್ಯಾಪ್ತಿಯಲ್ಲಿ ಬಹು ನೋಡ್‌ಗಳ ನಡುವೆ ಗುರಿ ಹಸ್ತಾಂತರದೊಂದಿಗೆ ನಿರಂತರ ಪರಿಧಿ ರಕ್ಷಣೆ.',
        },
        {
          title: 'ಮಿಲಿಸೆಕೆಂಡ್-ಕಡಿಮೆ ರಿಲೇ ನಿಯಂತ್ರಣ',
          desc: 'ನೇರ ಡ್ರೈ-ಕಾಂಟ್ಯಾಕ್ಟ್ ರಿಲೇಗಳು 1.2 ಮಿಲಿಸೆಕೆಂಡ್ ಒಳಗೆ ಬ್ಯಾರಿಯರ್ ಗೇಟ್ ಮತ್ತು ಎಚ್ಚರಿಕೆ ವ್ಯವಸ್ಥೆಗಳನ್ನು ಸಕ್ರಿಯಗೊಳಿಸುತ್ತವೆ.',
        },
        {
          title: 'FIPS 140-2 ಹಂತ 3 ಕ್ರಿಪ್ಟೋಗ್ರಫಿ',
          desc: 'ಹಾರ್ಡ್‌ವೇರ್ ರೂಟ್-ಆಫ್-ಟ್ರಸ್ಟ್, ಸೆಕ್ಯೂರ್ ಬೂಟ್ ಮತ್ತು ಟ್ಯಾಂಪರ್-ಪ್ರೂಫ್ ಭದ್ರತಾ ಸರ್ಕ್ಯೂಟ್.',
        },
        {
          title: '100% ಏರ್-ಗ್ಯಾಪ್ಡ್ ನೆಟ್‌ವರ್ಕ್ ಸ್ವಾಯತ್ತತೆ',
          desc: 'ಬಾಹ್ಯ ಕ್ಲೌಡ್ ನೆಟ್‌ವರ್ಕ್ ಇಲ್ಲದೆ ಸಂಪೂರ್ಣ ಸ್ಥಳೀಯವಾಗಿ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ. ಶೂನ್ಯ ಮಾಸಿಕ ಬ್ಯಾಂಡ್‌ವಿಡ್ತ್ ಶುಲ್ಕ.',
        },
      ],

      pillarsTitle: {
        line1: 'ನಿರ್ಣಾಯಕ ಕಾರ್ಯಗಳಿಗಾಗಿ',
        line2: 'ವಿನ್ಯಾಸಗೊಳಿಸಲಾಗಿದೆ.',
      },
      pillars: [
        {
          title: 'ವೇಗ',
          tagline: 'ಮಿಲಿಸೆಕೆಂಡ್-ಕಡಿಮೆ ಪ್ರತಿಕ್ರಿಯೆ.',
          desc: 'ಕೇವಲ 1.2 ms ನಲ್ಲಿ ದೃಶ್ಯ ಸೆರೆಹಿಡಿಯುವಿಕೆಯಿಂದ ಭೌತಿಕ ಗೇಟ್ ರಿಲೇ ಪ್ರತಿಕ್ರಿಯೆ — ಮಾನವ ಪ್ರತಿವರ್ತನೆಗಿಂತ ವೇಗವಾಗಿ.',
        },
        {
          title: 'ನಿಖರತೆ',
          tagline: '99.8% ಸ್ಥಿರ ನಿಖರತೆ.',
          desc: 'ಕಡಿಮೆ ಬೆಳಕು, ಮಳೆ, ನೆರಳು ಮತ್ತು ಹೆಡ್‌ಲೈಟ್ ಪ್ರಜ್ವಲದಲ್ಲೂ ತಪ್ಪು ಎಚ್ಚರಿಕೆಗಳನ್ನು ನಿವಾರಿಸುತ್ತದೆ.',
        },
        {
          title: 'ದೃಢತೆ',
          tagline: 'ಕಠಿಣ ಪರಿಸರಕ್ಕೆ ಸಿದ್ಧ.',
          desc: '-40°C ನಿಂದ +75°C ವರೆಗೆ ಫ್ಯಾನ್ ರಹಿತ ತಂಪಾಗಿಸುವಿಕೆಯೊಂದಿಗೆ IP68 ಮತ್ತು IK10 ಅಲ್ಯೂಮಿನಿಯಂ ಕವಚ.',
        },
        {
          title: 'ಸಾರ್ವಭೌಮತ್ವ',
          tagline: 'ಸಂಪೂರ್ಣ ಡೇಟಾ ಮಾಲೀಕತ್ವ.',
          desc: '100% ಆನ್-ಪ್ರಿಮೈಸಸ್ ಕಾರ್ಯಾಚರಣೆ. ವೀಡಿಯೊ ಡೇಟಾ ಸಂಪೂರ್ಣವಾಗಿ ಕ್ಯಾಮೆರಾ ನೋಡ್‌ನಲ್ಲೇ ಉಳಿಯುತ್ತದೆ.',
        },
      ],

      darkCanvasTitle: {
        line1: 'ಶೂನ್ಯ ಕ್ಲೌಡ್ ಅವಲಂಬನೆ.',
        line2: 'ಸಂಪೂರ್ಣ ಸಾರ್ವಭೌಮತ್ವ.',
      },
      darkCards: [
        {
          title: 'ಕಚ್ಚಾ ವೀಡಿಯೊ ಕ್ಯಾಮೆರಾ ಬಿಟ್ಟು ಹೊರಹೋಗುವುದಿಲ್ಲ.',
          desc: 'ಸಾಂಪ್ರದಾಯಿಕ ಕ್ಲೌಡ್ CCTV ವ್ಯವಸ್ಥೆಗಳಂತೆ ಖಾಸಗಿ ದೃಶ್ಯಗಳನ್ನು ಹೊರಗೆ ಕಳುಹಿಸದೆ, ಔರಾ ಎಲ್ಲಾ ಫ್ರೇಮ್‌ಗಳನ್ನು ಸ್ಥಳೀಯ ಸಿಲಿಕಾನ್‌ನಲ್ಲೇ ಸಂಸ್ಕರಿಸುತ್ತದೆ.',
        },
        {
          title: 'ನೆಟ್‌ವರ್ಕ್ ಕಡಿತದಿಂದ ಶೂನ್ಯ ತೊಂದರೆ.',
          desc: 'ಪರಿಧಿ ಭದ್ರತೆ ಇಂಟರ್ನೆಟ್ ಮೇಲೆ ಅವಲಂಬಿತವಾಗಿರಬಾರದು. ಫೈಬರ್ ಕಡಿತ ಅಥವಾ ISP ವ್ಯತ್ಯಯಗಳು ಔರಾದ ಸ್ವಾಯತ್ತ ರಕ್ಷಣೆಯನ್ನು ತಡೆಯುವುದಿಲ್ಲ.',
        },
        {
          title: 'ಶೂನ್ಯ ಮಾಸಿಕ ಕಂಪ್ಯೂಟ್ ಅಥವಾ ಬ್ಯಾಂಡ್‌ವಿಡ್ತ್ ಶುಲ್ಕ.',
          desc: 'ನಿರಂತರ ಕ್ಲೌಡ್ GPU ಶುಲ್ಕಗಳನ್ನು ನಿವಾರಿಸಿ. ಔರಾ ಶೂನ್ಯ ಪುನರಾವರ್ತಿತ ಶುಲ್ಕದೊಂದಿಗೆ ಶಾಶ್ವತ ಎಡ್ಜ್ ಸಿಲಿಕಾನ್ ಆಸ್ತಿಯಾಗಿದೆ.',
        },
      ],

      purpose: {
        line1: 'ವಿಶ್ವಾಸಾರ್ಹತೆಗಾಗಿ ನಿರ್ಮಿತ.',
        line2: 'ಎಡ್ಜ್‌ಗಾಗಿ ಎಂಜಿನಿಯರಿಂಗ್.',
        description: 'ನಿರ್ಣಾಯಕ ಭೌತಿಕ ಮೂಲಸೌಕರ್ಯಕ್ಕೆ ತಕ್ಷಣದ ಮತ್ತು ನಿಖರವಾದ ಗ್ರಹಿಕೆ ಬೇಕಾಗುತ್ತದೆ. ಔರಾ ಕ್ರಿಯೆ ನಡೆಯುವ ಸ್ಥಳದಲ್ಲಿಯೇ ಸಂಪೂರ್ಣ ಗೌಪ್ಯತೆಯೊಂದಿಗೆ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ.',
      },

      cta: {
        title: 'ನಿಮ್ಮ ಪರಿಧಿಯಲ್ಲಿ ಎಡ್ಜ್ ಸಿಲಿಕಾನ್ ಅಳವಡಿಸಿ',
        subtitle: 'ಬೆಂಗಳೂರಿನಲ್ಲಿರುವ ನಮ್ಮ ಹಾರ್ಡ್‌ವೇರ್ ಎಂಜಿನಿಯರ್‌ಗಳೊಂದಿಗೆ ಮೌಲ್ಯಮಾಪನ ಕಿಟ್ ಕಾಯ್ದಿರಿಸಿ ಅಥವಾ ತಾಂತ್ರಿಕ ಪರಿಶೀಲನೆ ನಿಗದಿಪಡಿಸಿ.',
        buttonText: 'ತಾಂತ್ರಿಕ ಪೈಲಟ್ ವಿನಂತಿಸಿ',
      },

      modal: {
        title: 'ಔರಾ ತಾಂತ್ರಿಕ ಪೈಲಟ್ ಸಮಾಲೋಚನೆ',
        formTitle: 'ಪೈಲಟ್ ಹಾರ್ಡ್‌ವೇರ್ ಕಾಯ್ದಿರಿಸಿ',
        formSubtitle: 'ನಿಮ್ಮ ಪರಿಧಿಯಲ್ಲಿ ಔರಾ 128-TOPS ಎಡ್ಜ್ ನೋಡ್‌ಗಳನ್ನು ಮೌಲ್ಯಮಾಪನ ಮಾಡಲು ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ.',
        scopeLabel: 'ಮಿಷನ್ ಪ್ರೊಫೈಲ್',
        scopeOptions: [
          { value: 'highway', label: 'ಹೈ-ಸ್ಪೀಡ್ ಹೆದ್ದಾರಿ LPR' },
          { value: 'perimeter', label: '350ಮೀ ಪ್ರಮುಖ ಮೂಲಸೌಕರ್ಯ ಪರಿಧಿ' },
          { value: 'logistics', label: 'ಕೈಗಾರಿಕಾ ಗೋದಾಮು ಮತ್ತು ಲಾಜಿಸ್ಟಿಕ್ಸ್ ಭದ್ರತೆ' },
          { value: 'campus', label: 'ಉನ್ನತ-ಭದ್ರತಾ ಕಾರ್ಪೊರೇಟ್ ಕ್ಯಾಂಪಸ್' },
        ],
        notesPlaceholder: 'ಉದಾ. 10 ಕಾರಿಡಾರ್ ನೋಡ್‌ಗಳು, ONVIF ಹೊಂದಾಣಿಕೆ, ಗೇಟ್ ರಿಲೇ ಸಕ್ರಿಯಗೊಳಿಸುವಿಕೆ...',
        departmentTitle: 'ಔರಾ ಎಡ್ಜ್ ಸಿಲಿಕಾನ್ ಕಾರ್ಯಾಚರಣೆಗಳು',
        departmentSubtitle: 'ಭದ್ರತೆ ಮತ್ತು ಹೆದ್ದಾರಿ ವಾಸ್ತುಶಿಲ್ಪ ತಂಡ',
      },
    },

    // ----------------------------------------------------
    // SHARED PRODUCT CONSULT MODAL LABELS
    // ----------------------------------------------------
    productModal: {
      yourName: 'ನಿಮ್ಮ ಹೆಸರು',
      emailAddress: 'ಇಮೇಲ್ ವಿಳಾಸ',
      facilityPractice: 'ಸಂಸ್ಥೆ / ಕಚೇರಿ',
      deploymentNotes: 'ನಿಯೋಜನೆ ಟಿಪ್ಪಣಿಗಳು',
      signInRequiredTitle: 'ಸೈನ್ ಇನ್ ಅಗತ್ಯವಿದೆ',
      signInRequiredMsgAura: 'ಔರಾ ತಾಂತ್ರಿಕ ಪೈಲಟ್ ವಿನಂತಿಸಲು ದಯವಿಟ್ಟು ನಿಮ್ಮ ಖಾತೆಯೊಂದಿಗೆ ಸೈನ್ ಇನ್ ಮಾಡಿ.',
      signInRequiredMsgAnanda: 'ಸಿಮ್ಯುಲೇಶನ್ ಸಮಾಲೋಚನೆಯನ್ನು ನಿಗದಿಪಡಿಸಲು ದಯವಿಟ್ಟು ನಿಮ್ಮ ಖಾತೆಯೊಂದಿಗೆ ಸೈನ್ ಇನ್ ಮಾಡಿ.',
      signInRequiredMsgDara: 'ದಾರಾ ಡೆಮೊ ವಿನಂತಿಸಲು ದಯವಿಟ್ಟು ನಿಮ್ಮ ಖಾತೆಯೊಂದಿಗೆ ಸೈನ್ ಇನ್ ಮಾಡಿ.',
      signInAction: 'ಸೈನ್ ಇನ್ / ನೋಂದಣಿ',
      proceedToSchedule: 'ಸಮಯ ನಿಗದಿಗೆ ಮುಂದುವರಿಯಿರಿ',
      scheduleReviewTitle: 'ಲೈವ್ ತಾಂತ್ರಿಕ ಪರಿಶೀಲನೆ ನಿಗದಿಪಡಿಸಿ',
      scheduleReviewDesc: 'ಬೆಂಗಳೂರಿನಲ್ಲಿರುವ ನಮ್ಮ ಎಂಜಿನಿಯರಿಂಗ್ ತಂಡದೊಂದಿಗೆ ನೇರ 1-ಆನ್-1 ಅಧಿವೇಶನ.',
      selectDate: 'ದಿನಾಂಕ ಆಯ್ಕೆಮಾಡಿ',
      selectTime: 'ಸಮಯ ಆಯ್ಕೆಮಾಡಿ (IST / UTC+5:30)',
      dates: ['ನಾಳೆ, ನವೆಂಬರ್ 4', 'ಬುಧವಾರ, ನವೆಂಬರ್ 5', 'ಗುರುವಾರ, ನವೆಂಬರ್ 6'],
      back: 'ಹಿಂದೆ',
      connectDesk: 'ಕ್ಲಿನಿಕಲ್ ಎಂಜಿನಿಯರಿಂಗ್ ಡೆಸ್ಕ್‌ಗೆ ಸಂಪರ್ಕಿಸಿ',
      connectDeskTech: 'ತಾಂತ್ರಿಕ ಸಿಲಿಕಾನ್ ಡೆಸ್ಕ್‌ಗೆ ಸಂಪರ್ಕಿಸಿ',
      secureWebRtc: 'ಸುರಕ್ಷಿತ WEBRTC ಸೇತುವೆ',
      endSession: 'ಅಧಿವೇಶನ ಕೊನೆಗೊಳಿಸಿ',
      copy: 'ನಕಲಿಸಿ',
      copied: 'ನಕಲಿಸಲಾಗಿದೆ',
      confirmedTitle: 'ಸಮಾಲೋಚನೆ ದೃಢೀಕರಿಸಲಾಗಿದೆ',
      confirmationMessage: 'ಧನ್ಯವಾದಗಳು, {name}. {date} ರಂದು {time} ಕ್ಕೆ ನಿಮ್ಮ ಅಧಿವೇಶನ ನೋಂದಾಯಿಸಲಾಗಿದೆ. ಆಹ್ವಾನವನ್ನು {email} ಗೆ ಕಳುಹಿಸಲಾಗಿದೆ.',
      closeWindow: 'ವಿಂಡೋ ಮುಚ್ಚಿ',
    },

    // ----------------------------------------------------
    // BLOGS & TECHNICAL PERSPECTIVES
    // ----------------------------------------------------
    blogsPage: {
      badge: 'UANDWE LABS · ದೃಷ್ಟಿಕೋನಗಳು ಮತ್ತು ಕಥೆಗಳು',
      volumeTag: 'ಸಂಪುಟ 04 · 2026 ಆವೃತ್ತಿ',
      heroTitle: {
        line1: 'ಕಥೆಗಳು ಮತ್ತು ಆವಿಷ್ಕಾರಗಳು.',
        line2: 'ಆಲೋಚನೆಗಳು ನೈಜವಾಗುವ ತಾಣ.',
      },
      heroSubtitle: 'ಪರಿಸರ ಭೌತಶಾಸ್ತ್ರ, ಸ್ವಾಯತ್ತ ಎಡ್ಜ್ ಸಿಲಿಕಾನ್ ಮತ್ತು ಸಹಾಯಕ ಮಾನವ ಆರೈಕೆಯನ್ನು ಅನ್ವೇಷಿಸುವ ನಮ್ಮ ತಂಡದ ಟಿಪ್ಪಣಿಗಳು ಮತ್ತು ಎಂಜಿನಿಯರಿಂಗ್ ಲೇಖನಗಳು.',
      heroButtonText: 'ಲೇಖನಗಳನ್ನು ಅನ್ವೇಷಿಸಿ',
      flagshipTitle: 'ನಾವೀನ್ಯತೆಯ ವಾಸ್ತುಶಿಲ್ಪ',
      allArticlesTitle: 'ಲೇಖನಗಳು ಮತ್ತು ದೃಷ್ಟಿಕೋನಗಳು',
      featuredBadge: 'ವಿಶೇಷ ಪ್ರಕಟಣೆ',
      searchPlaceholder: 'ಲೇಖನಗಳು, ವಿಷಯಗಳು ಅಥವಾ ಲೇಖಕರನ್ನು ಹುಡುಕಿ...',
      allFilter: 'ಎಲ್ಲಾ ಲೇಖನಗಳು',
      categories: {
        all: 'ಎಲ್ಲಾ ಪ್ರಕಟಣೆಗಳು',
        geospatial: 'ಜಿಯೋಸ್ಪೇಷಿಯಲ್ ಭೌತಶಾಸ್ತ್ರ',
        healthcare: 'ಸಹಾಯಕ ಆರೋಗ್ಯ ಸೇವೆ',
        physicalAi: 'ಎಡ್ಜ್ ಭೌತಿಕ AI',
      },
      readTimeLabel: 'ನಿಮಿಷ ಓದು',
      readArticle: 'ತಾಂತ್ರಿಕ ಪ್ರಬಂಧ ಓದಿ',
      readShort: 'ಪ್ರಬಂಧ ಓದಿ',
      filterCount: '{count} ಸಂಶೋಧನಾ ಪ್ರಕಟಣೆಗಳನ್ನು ತೋರಿಸಲಾಗುತ್ತಿದೆ',
      noResults: 'ನಿಮ್ಮ ಹುಡುಕಾಟಕ್ಕೆ ಹೊಂದಿಕೆಯಾಗುವ ಯಾವುದೇ ಲೇಖನಗಳು ಕಂಡುಬಂದಿಲ್ಲ.',
      resetSearch: 'ಹುಡುಕಾಟ ಫಿಲ್ಟರ್ ಮರುಹೊಂದಿಸಿ',
      featured: {
        category: 'ಜಿಯೋಸ್ಪೇಷಿಯಲ್ ಭೌತಶಾಸ್ತ್ರ',
        categoryTag: 'ಸಿಮ್ಯುಲೇಶನ್ ಎಂಜಿನ್',
        title: 'ರಿಯಲ್-ಟೈಮ್ ಲ್ಯಾಟಿಸ್ ಬೋಲ್ಟ್ಜ್‌ಮನ್ ವಾಯುಬಲವಿಜ್ಞಾನ: ಬ್ರೌಸರ್‌ನಲ್ಲಿ 60 FPS ನಲ್ಲಿ 3D ನೇವಿಯರ್-ಸ್ಟೋಕ್ಸ್ ಪರಿಹಾರ',
        excerpt: 'ವಾಣಿಜ್ಯ ಗಗನಚುಂಬಿ ಕಟ್ಟಡಗಳಿಗೆ ತಕ್ಷಣದ ಗಾಳಿ ವಾಯುಬಲವಿಜ್ಞಾನ ಪ್ರತಿಕ್ರಿಯೆಯನ್ನು ನೀಡಲು WebGL ಕಂಪ್ಯೂಟ್ ಶೇಡರ್‌ಗಳನ್ನು ಬಳಸಿ ನಮ್ಮ ಎಂಜಿನಿಯರಿಂಗ್ ತಂಡವು ರೆಂಡರ್ ಕಾಯುವಿಕೆಯನ್ನು ಹೇಗೆ ನಿವಾರಿಸಿತು.',
        author: 'ಡಾ. ಅರಿಸ್ ವ್ಯಾನ್ಸ್',
        authorRole: 'ಪ್ರಧಾನ ಜಿಯೋಸ್ಪೇಷಿಯಲ್ ಎಂಜಿನಿಯರ್ · ಬೆಂಗಳೂರು',
        date: 'ನವೆಂಬರ್ 02, 2026',
        readTime: '12 ನಿಮಿಷ ಓದು',
        image: 'https://res.cloudinary.com/fukpn05e/image/upload/v1795505914/uandwelabs/cms/ananda_hero_1795505913763.jpg',
        tags: ['CFD ದ್ರವ ಚಲನಶಾಸ್ತ್ರ', 'ಲ್ಯಾಟಿಸ್ ಬೋಲ್ಟ್ಜ್‌ಮನ್', 'GPU ರೇ-ಕ್ಯಾಸ್ಟಿಂಗ್', 'WebGL ಶೇಡರ್ಸ್'],
        metrics: [
          { label: 'ಫ್ರೇಮ್ ದರ', value: '60 FPS' },
          { label: 'LBM ಗ್ರಿಡ್ ರೆಸಲ್ಯೂಶನ್', value: '2.8M ನೋಡ್‌ಗಳು' },
          { label: 'ಮೊದಲ ಸ್ಟ್ರೀಮ್‌ಲೈನ್ ವಿಳಂಬ', value: '< 16 ms' },
        ],
      },
      articles: [
        {
          id: 'realtime-lbm-aerodynamics',
          slug: 'lattice-boltzmann-realtime-aerodynamics',
          category: 'geospatial',
          categoryLabel: 'ಜಿಯೋಸ್ಪೇಷಿಯಲ್ ಭೌತಶಾಸ್ತ್ರ',
          title: 'ರಿಯಲ್-ಟೈಮ್ ಲ್ಯಾಟಿಸ್ ಬೋಲ್ಟ್ಜ್‌ಮನ್ ವಾಯುಬಲವಿಜ್ಞಾನ: ಬ್ರೌಸರ್‌ನಲ್ಲಿ 60 FPS ನಲ್ಲಿ 3D ನೇವಿಯರ್-ಸ್ಟೋಕ್ಸ್ ಪರಿಹಾರ',
          excerpt: 'ವಾಣಿಜ್ಯ ಗಗನಚುಂಬಿ ಕಟ್ಟಡಗಳಿಗೆ ತಕ್ಷಣದ ಗಾಳಿ ವಾಯುಬಲವಿಜ್ಞಾನ ಪ್ರತಿಕ್ರಿಯೆಯನ್ನು ನೀಡಲು WebGL ಕಂಪ್ಯೂಟ್ ಶೇಡರ್‌ಗಳನ್ನು ಬಳಸಿ ರೆಂಡರ್ ಕಾಯುವಿಕೆಯನ್ನು ನಿವಾರಿಸಿದ ಬಗೆ.',
          author: 'ಡಾ. ಅರಿಸ್ ವ್ಯಾನ್ಸ್',
          authorRole: 'ಪ್ರಧಾನ ಜಿಯೋಸ್ಪೇಷಿಯಲ್ ಎಂಜಿನಿಯರ್ · ಬೆಂಗಳೂರು',
          date: 'ನವೆಂಬರ್ 02, 2026',
          readTime: '12 ನಿಮಿಷ ಓದು',
          image: 'https://res.cloudinary.com/fukpn05e/image/upload/v1795505914/uandwelabs/cms/ananda_hero_1795505913763.jpg',
          tags: ['CFD ದ್ರವ ಚಲನಶಾಸ್ತ್ರ', 'ಲ್ಯಾಟಿಸ್ ಬೋಲ್ಟ್ಜ್‌ಮನ್', 'GPU ರೇ-ಕ್ಯಾಸ್ಟಿಂಗ್', 'WebGL ಶೇಡರ್ಸ್'],
          metrics: [
            { label: 'ಫ್ರೇಮ್ ದರ', value: '60 FPS' },
            { label: 'LBM ಗ್ರಿಡ್ ರೆಸಲ್ಯೂಶನ್', value: '2.8M ನೋಡ್‌ಗಳು' },
            { label: 'ಮೊದಲ ಸ್ಟ್ರೀಮ್‌ಲೈನ್ ವಿಳಂಬ', value: '< 16 ms' },
          ],
        },
        {
          id: 'diurnal-solar-low-e',
          slug: 'diurnal-solar-ephemeris-ray-casting',
          category: 'geospatial',
          categoryLabel: 'ಜಿಯೋಸ್ಪೇಷಿಯಲ್ ಭೌತಶಾಸ್ತ್ರ',
          title: 'ಸಬ್-ಮೀಟರ್ ದೈನಂದಿನ ಸೌರ ರೇ-ಕ್ಯಾಸ್ಟಿಂಗ್: ಹಗಲು ಬೆಳಕು ಮತ್ತು ಉಷ್ಣ ನಿಯಂತ್ರಣದ ಸಮತೋಲನ',
          excerpt: 'ಕಟ್ಟಡದ ತಂಪಾಗಿಸುವ ಹೊರೆ ಹೆಚ್ಚಿಸದೆ ಕೃತಕ ಬೆಳಕಿನ ಬಳಕೆಯನ್ನು ಕಡಿಮೆ ಮಾಡುವ ಖಗೋಳ ಎಫೆಮೆರಿಸ್ ಅಲ್ಗಾರಿದಮ್‌ಗಳು.',
          author: 'ಮಾಯಾ ಲಿನ್',
          authorRole: 'ಹಿರಿಯ ಗಣನಾ ವಾಸ್ತುಶಿಲ್ಪಿ',
          date: 'ಅಕ್ಟೋಬರ್ 28, 2026',
          readTime: '8 ನಿಮಿಷ ಓದು',
          image: 'https://res.cloudinary.com/fukpn05e/image/upload/v1795505967/uandwelabs/cms/site_vision_daylight_1795505966760.jpg',
          tags: ['ಸೌರ ರೇ-ಕ್ಯಾಸ್ಟಿಂಗ್', 'ಹಗಲು ಬೆಳಕಿನ ಸ್ವಾಯತ್ತತೆ', 'EPW ಹವಾಮಾನ ಡೇಟಾ'],
          metrics: [
            { label: 'ಸೌರ ನಿಖರತೆ', value: '99.4%' },
            { label: 'HVAC ವಿದ್ಯುತ್ ಉಳಿತಾಯ', value: '38%' },
          ],
        },
        {
          id: 'radar-vs-cameras-elderly',
          slug: '60ghz-millimeter-wave-fall-detection',
          category: 'healthcare',
          categoryLabel: 'ಸಹಾಯಕ ಆರೋಗ್ಯ ಸೇವೆ',
          title: 'ಹಿರಿಯರ ಆರೈಕೆ ಸ್ಥಳಗಳಲ್ಲಿ ಕ್ಯಾಮೆರಾಗಳ ಬದಲು ನಾವು 60 GHz ಮಿಲಿಮೀಟರ್-ವೇವ್ ರೇಡಾರ್ ಏಕೆ ಆಯ್ಕೆ ಮಾಡಿದ್ದೇವೆ',
          excerpt: 'ಖಾಸಗಿ ಕೋಣೆಗಳಲ್ಲಿ ಕ್ಯಾಮೆರಾ ಅಥವಾ ವೇರಬಲ್ಸ್ ಇಲ್ಲದೆಯೇ ಬೀಳುವಿಕೆಯನ್ನು ಪತ್ತೆಹಚ್ಚುವ ನೈತಿಕ ಮತ್ತು ತಾಂತ್ರಿಕ ವಿನ್ಯಾಸ.',
          author: 'ಡಾ. ಪ್ರಿಯಾ ಸುಂದರಂ',
          authorRole: 'ಸಹಾಯಕ ಹಾರ್ಡ್‌ವೇರ್ ವ್ಯವಸ್ಥೆಗಳ ಮುಖ್ಯಸ್ಥರು',
          date: 'ಅಕ್ಟೋಬರ್ 22, 2026',
          readTime: '7 ನಿಮಿಷ ಓದು',
          image: 'https://res.cloudinary.com/fukpn05e/image/upload/v1795424401/uandwelabs/cms/Hands_Cradling_a_Dynamic_Heart_1795424399358.jpg',
          tags: ['60 GHz ರೇಡಾರ್', 'ಬೀಳುವಿಕೆ ಪತ್ತೆ', 'ವೇರಬಲ್ ರಹಿತ', 'ಗೌಪ್ಯತೆ ಪ್ರಥಮ'],
          metrics: [
            { label: 'ಪತ್ತೆ ವಿಳಂಬ', value: '< 280 ms' },
            { label: 'ಬಳಸಿದ ಕ್ಯಾಮೆರಾಗಳು', value: 'ಶೂನ್ಯ' },
          ],
        },
        {
          id: 'deterministic-highway-lpr',
          slug: '128-tops-multilane-highway-lpr',
          category: 'physicalAi',
          categoryLabel: 'ಎಡ್ಜ್ ಭೌತಿಕ AI',
          title: '180 ಕಿ.ಮೀ/ಗಂ ವೇಗದಲ್ಲಿ ಮಿಲಿಸೆಕೆಂಡ್-ಕಡಿಮೆ ಹೆದ್ದಾರಿ LPR: ದೃಢವಾದ ಸಿಲಿಕಾನ್‌ನಲ್ಲಿ ಶೂನ್ಯ ಕ್ಲೌಡ್ ಬಳಕೆ',
          excerpt: 'ಆಪ್ಟಿಕಲ್ ಸೆನ್ಸರ್ ಹಾರ್ಡ್‌ವೇರ್ ಕ್ಯಾಶ್‌ನಲ್ಲಿಯೇ INT8 ನ್ಯೂರಲ್ ಇನ್ಫರೆನ್ಸಿಂಗ್ ನಡೆಸುವ ಮೂಲಕ ಅತಿ ವೇಗದ ನಂಬರ್ ಪ್ಲೇಟ್ ಗುರುತಿಸುವಿಕೆ.',
          author: 'ವಿಕ್ರಮ್ ಸೇಠ್',
          authorRole: 'ಎಡ್ಜ್ ಸಿಲಿಕಾನ್ ಸಿಸ್ಟಮ್ಸ್ ಲೀಡ್',
          date: 'ಅಕ್ಟೋಬರ್ 15, 2026',
          readTime: '10 ನಿಮಿಷ ಓದು',
          image: auraExpresswayLpr,
          tags: ['128-TOPS NPU', 'ಹೆದ್ದಾರಿ LPR', 'ಶೂನ್ಯ ಕ್ಲೌಡ್', 'INT8 ಕ್ವಾಂಟೈಸೇಶನ್'],
          metrics: [
            { label: 'ಪ್ರತಿ ಫ್ರೇಮ್ ಇನ್ಫರೆನ್ಸ್', value: '0.8 ms' },
            { label: 'ಗರಿಷ್ಠ ವಾಹನ ವೇಗ', value: '180 ಕಿ.ಮೀ/ಗಂ' },
          ],
        },
        {
          id: 'passive-cross-ventilation',
          slug: 'passive-venturi-wind-corridors',
          category: 'geospatial',
          categoryLabel: 'ಜಿಯೋಸ್ಪೇಷಿಯಲ್ ಭೌತಶಾಸ್ತ್ರ',
          title: 'ನೈಸರ್ಗಿಕ ವೆಂಚುರಿ ಗಾಳಿ ಮಾರ್ಗಗಳು: ಸಕ್ರಿಯ HVAC ಇಲ್ಲದೆಯೇ ಬೆಟ್ಟದ ಮನೆಗಳನ್ನು ತಂಪಾಗಿಸುವಿಕೆ',
          excerpt: 'ವಿನ್ಯಾಸ ಹಂತದಲ್ಲೇ ಅಂಗಳದ ಗಾಳಿ ಒತ್ತಡ ವ್ಯತ್ಯಾಸಗಳನ್ನು ಸಿಮ್ಯುಲೇಟ್ ಮಾಡಿ AC ವಿದ್ಯುತ್ ಹೊರೆ 42% ಕಡಿಮೆ ಮಾಡುವ ವಿಧಾನ.',
          author: 'ಕೇಲೆನ್ ಥಾರ್ನ್',
          authorRole: 'ವಾಯುಬಲವಿಜ್ಞಾನ CFD ಸಂಶೋಧಕ',
          date: 'ಅಕ್ಟೋಬರ್ 08, 2026',
          readTime: '9 ನಿಮಿಷ ಓದು',
          image: 'https://res.cloudinary.com/fukpn05e/image/upload/v1795433138/uandwelabs/cms/residential_breeze_1795433136193.jpg',
          tags: ['ವೆಂಚುರಿ ಮಾರ್ಗಗಳು', 'ನೈಸರ್ಗಿಕ ತಂಪು', 'ಸೂಕ್ಷ್ಮಹವಾಮಾನ'],
          metrics: [
            { label: 'HVAC ಉಳಿತಾಯ', value: '42%' },
            { label: 'ಗಾಳಿ ವೇಗ ವರ್ಧನೆ', value: '2.4x' },
          ],
        },
        {
          id: 'assistive-audio-psychology',
          slug: 'psychology-of-elder-audio-companions',
          category: 'healthcare',
          categoryLabel: 'ಸಹಾಯಕ ಆರೋಗ್ಯ ಸೇವೆ',
          title: 'ಸಹಾಯಕ ಆಡಿಯೋ ಮನೋವಿಜ್ಞಾನ: ಹಿರಿಯರಿಗಾಗಿ ಶಾಂತ ಧ್ವನಿ ವಿನ್ಯಾಸ',
          excerpt: 'ಕರ್ಕಶ ಡಿಜಿಟಲ್ ಅಲಾರ್ಮ್ ಬದಲಿಗೆ ಮೃದುವಾದ, ಸ್ಪಷ್ಟ ಧ್ವನಿಯು ಹಿರಿಯರಿಗೆ ನೆಮ್ಮದಿ ಮತ್ತು ಗೌರವವನ್ನು ಹೇಗೆ ತರುತ್ತದೆ.',
          author: 'ಅನನ್ಯ ರಾವ್',
          authorRole: 'ಧ್ವನಿ ಸಂವಹನ ವಿನ್ಯಾಸಕಿ',
          date: 'ಸೆಪ್ಟೆಂಬರ್ 29, 2026',
          readTime: '6 ನಿಮಿಷ ಓದು',
          image: 'https://res.cloudinary.com/fukpn05e/image/upload/v1795424401/uandwelabs/cms/Hands_Cradling_a_Dynamic_Heart_1795424399358.jpg',
          tags: ['ಧ್ವನಿ ಮಾರ್ಗದರ್ಶನ', 'ಸ್ಪರ್ಶ UX', 'ಹಿರಿಯರ ಆರೈಕೆ', 'ಮಾತನಾಡುವ ಗಡಿಯಾರ'],
          metrics: [
            { label: 'ಬೆಂಬಲಿತ ಭಾಷೆಗಳು', value: '6 ಭಾಷೆಗಳು' },
            { label: 'ಧ್ವನಿ ಸ್ಪಷ್ಟತೆ', value: '98%' },
          ],
        },
        {
          id: 'air-gapped-350m-perimeter',
          slug: 'air-gapped-sovereign-perimeter-mesh',
          category: 'physicalAi',
          categoryLabel: 'ಎಡ್ಜ್ ಭೌತಿಕ AI',
          title: 'ಏರ್-ಗ್ಯಾಪ್ಡ್ ಸಾರ್ವಭೌಮ ರಕ್ಷಣೆ: 350 ಮೀಟರ್‌ಗಳಲ್ಲಿ ಬಹು-ಕ್ಯಾಮೆರಾ ಗುರಿ ಹಸ್ತಾಂತರ',
          excerpt: 'ಕೇಂದ್ರ ಸರ್ವರ್ ಅಥವಾ ಇಂಟರ್ನೆಟ್ ಅವಲಂಬನೆ ಇಲ್ಲದೆ ಸ್ಥಳೀಯ ಆಪ್ಟಿಕಲ್ ಮೆಶ್ ನೆಟ್‌ವರ್ಕ್ ಮೂಲಕ ಪರಿಧಿ ಭದ್ರತೆ.',
          author: 'ದೇವೇಂದ್ರ ಪಟೇಲ್',
          authorRole: 'ಸ್ವಾಯತ್ತ ಎಡ್ಜ್ ಮೂಲಸೌಕರ್ಯ ವಾಸ್ತುಶಿಲ್ಪಿ',
          date: 'ಸೆಪ್ಟೆಂಬರ್ 19, 2026',
          readTime: '11 ನಿಮಿಷ ಓದು',
          image: auraPerimeterMesh,
          tags: ['350ಮೀ ಮೆಶ್', 'ಏರ್-ಗ್ಯಾಪ್ಡ್', 'ಪರಿಧಿ ಭದ್ರತೆ', 'ಶೂನ್ಯ ವಿಚಲನೆ'],
          metrics: [
            { label: 'ಮೆಶ್ ವ್ಯಾಪ್ತಿ', value: '350 ಮೀಟರ್' },
            { label: 'ಹಸ್ತಾಂತರ ದೋಷ', value: '0.00%' },
          ],
        },
      ],
      newsletter: {
        badge: 'ಎಂಜಿನಿಯರಿಂಗ್ ಡಿಸ್ಪ್ಯಾಚ್',
        title: 'ಅಪ್ರಕಟಿತ ಸಂಶೋಧನಾ ಪ್ರಬಂಧಗಳನ್ನು ನಿಮ್ಮ ಇಮೇಲ್‌ನಲ್ಲಿ ಪಡೆಯಿರಿ',
        subtitle: 'ಗಣಿತೀಯ ಸಾಲ್ವರ್‌ಗಳು, ಸೂಕ್ಷ್ಮಹವಾಮಾನ ಡೇಟಾಸೆಟ್‌ಗಳು ಮತ್ತು ಎಡ್ಜ್ ಸಿಲಿಕಾನ್ ವರದಿಗಳನ್ನು ಒಳಗೊಂಡ ಪಾಕ್ಷಿಕ ತಾಂತ್ರಿಕ ಸಂಚಿಕೆಗಳು.',
        placeholder: 'ನಿಮ್ಮ ಅಧಿಕೃತ ಇಮೇಲ್ ನಮೂದಿಸಿ...',
        buttonText: 'ಚಂದಾದಾರರಾಗಿ',
        subscribedTitle: 'ನೀವು UandWe Labs ಡಿಸ್ಪ್ಯಾಚ್‌ಗೆ ಯಶಸ್ವಿಯಾಗಿ ಚಂದಾದಾರರಾಗಿದ್ದೀರಿ.',
        subscribedDesc: 'ನಿಮ್ಮ ಇಮೇಲ್‌ಗೆ ದೃಢೀಕರಣವನ್ನು ಕಳುಹಿಸಲಾಗಿದೆ.',
      },
      modal: {
        backAria: 'ಹಿಂದಿನ ಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ',
        backToArticles: 'ಎಲ್ಲಾ ಪ್ರಕಟಣೆಗಳಿಗೆ ಹಿಂತಿರುಗಿ',
        shareArticle: 'ತಾಂತ್ರಿಕ ಪ್ರಬಂಧ ಹಂಚಿಕೊಳ್ಳಿ',
        copiedUrl: 'ಪ್ರಬಂಧ ಲಿಂಕ್ ನಕಲಿಸಲಾಗಿದೆ',
        keyTakeaways: 'ಪ್ರಮುಖ ಎಂಜಿನಿಯರಿಂಗ್ ಅಂಶಗಳು',
        authorBioLabel: 'ಲೇಖಕರ ಬಗ್ಗೆ',
        schedulePilot: 'ಎಂಜಿನಿಯರಿಂಗ್ ಲೇಖಕರೊಂದಿಗೆ ಪೈಲಟ್ ನಿಗದಿಪಡಿಸಿ',
        publishedIn: 'UandWe Labs ತಾಂತ್ರಿಕ ಜರ್ನಲ್‌ನಲ್ಲಿ ಪ್ರಕಟಿಸಲಾಗಿದೆ',
        explorePlatform: 'ವೇದಿಕೆಯನ್ನು ಅನ್ವೇಷಿಸಿ',
        manifestoQuote: '"ನಿಜವಾದ ನಾವೀನ್ಯತೆ ಎಂದರೆ ಸಂಕೀರ್ಣತೆಯನ್ನು ಹೆಚ್ಚಿಸುವುದಲ್ಲ ಅಥವಾ ನಿರಂತರ ಕ್ಲೌಡ್ ಅವಲಂಬನೆಯಲ್ಲ. ಗಣನೆಯು ಸಹಜ ಭೌತಿಕ ನೈಜತೆಯಂತೆ ಭಾಸವಾಗುವವರೆಗೆ ವಿಳಂಬವನ್ನು ಶಿಸ್ತುಬದ್ಧವಾಗಿ ಕಡಿಮೆ ಮಾಡುವುದೇ ಆಗಿದೆ."',
        manifestoAuthor: '— UandWe Labs ವಾಸ್ತುಶಿಲ್ಪ ಪ್ರಣಾಳಿಕೆ',
        sec1Title: '1. ವಾಸ್ತುಶಿಲ್ಪ ಮತ್ತು ಗಣನಾ ಸವಾಲು',
        sec1P1: 'ಸಾಂಪ್ರದಾಯಿಕ ಎಂಜಿನಿಯರಿಂಗ್ ವಿಧಾನಗಳು ವಿನ್ಯಾಸ ಮತ್ತು ಪರಿಸರ ಪರಿಶೀಲನೆಯನ್ನು ಬೇರ್ಪಡಿಸುತ್ತವೆ. ತಂಡಗಳು CAD ಫೈಲ್‌ಗಳನ್ನು ಮೂರನೇ ವ್ಯಕ್ತಿಯ ಸಲಹೆಗಾರರಿಗೆ ಕಳುಹಿಸಿ, CFD ಫಲಿತಾಂಶಗಳಿಗಾಗಿ ದಿನಗಳು ಅಥವಾ ವಾರಗಳವರೆಗೆ ಕಾಯಬೇಕಾಗುತ್ತದೆ.',
        sec1P2: 'UandWe Labs ನಲ್ಲಿ, ನಾವು ಭೌತಶಾಸ್ತ್ರವನ್ನು ಸಂವಾದಾತ್ಮಕ ವಿನ್ಯಾಸ ಸಾಧನವಾಗಿ ಪರಿಗಣಿಸುತ್ತೇವೆ. ಹಾರ್ಡ್‌ವೇರ್ ಕ್ಯಾಶ್ ಮತ್ತು ಬ್ರೌಸರ್ WebGL ಶೇಡರ್‌ಗಳಲ್ಲಿ ನೇರವಾಗಿ ಗಣಿತೀಯ ಮಾದರಿಗಳನ್ನು ಚಲಾಯಿಸುವ ಮೂಲಕ ನಮ್ಮ ವೇದಿಕೆಗಳು ಕಾಯುವಿಕೆಯನ್ನು ಸಂಪೂರ್ಣವಾಗಿ ನಿವಾರಿಸುತ್ತವೆ.',
        sec2Title: '2. ಗಣಿತೀಯ ವಾಸ್ತುಶಿಲ್ಪ ಮತ್ತು ಹಾರ್ಡ್‌ವೇರ್ ದಕ್ಷತೆ',
        sec2P1: 'LiDAR ಡಿಜಿಟಲ್ ಎಲಿವೇಶನ್ ಮಾದರಿಗಳ ಮೇಲೆ 2D ಸೇಂಟ್-ವೆನೆಂಟ್ ಸಮೀಕರಣಗಳನ್ನು ಪರಿಹರಿಸುವುದಾಗಲಿ ಅಥವಾ 180 ಕಿ.ಮೀ/ಗಂ ವೇಗದಲ್ಲಿ ಆಪ್ಟಿಕಲ್ ಸೆನ್ಸರ್ ನೋಡ್‌ಗಳಲ್ಲಿ INT8 ನ್ಯೂರಲ್ ಇನ್ಫರೆನ್ಸ್ ನಡೆಸುವುದಾಗಲಿ — ಶೂನ್ಯ ಕ್ಲೌಡ್ ವಿಳಂಬ ಮತ್ತು ಸಂಪೂರ್ಣ ಸಾರ್ವಭೌಮತ್ವ ನಮ್ಮ ಮೂಲ ತತ್ವವಾಗಿದೆ.',
        sec3Title: '3. ಕ್ಷೇತ್ರ ಫಲಿತಾಂಶಗಳು ಮತ್ತು ನೈಜ ನಿಯೋಜನೆ',
        sec3P1: 'ವಾಣಿಜ್ಯ ಕಟ್ಟಡಗಳು, ವಸತಿ ಪ್ರದೇಶಗಳು ಮತ್ತು ಹೆದ್ದಾರಿಗಳಲ್ಲಿನ ನೈಜ ಅಳವಡಿಕೆಗಳ ಮೂಲಕ, ನಮ್ಮ ವ್ಯವಸ್ಥೆಗಳು 42% HVAC ವಿದ್ಯುತ್ ಉಳಿತಾಯ, 300ms ಒಳಗೆ ಬೀಳುವಿಕೆ ಪತ್ತೆ ಮತ್ತು ಶೂನ್ಯ ತಪ್ಪು ಎಚ್ಚರಿಕೆಗಳನ್ನು ಸಾಧಿಸಿವೆ.',
      },
      cta: {
        title: 'ಭವಿಷ್ಯವನ್ನು ರೂಪಿಸಲು ಸಿದ್ಧರಿದ್ದೀರಾ?',
        subtitle: 'ಸಿಮ್ಯುಲೇಶನ್ ಡೇಟಾಸೆಟ್‌ಗಳು ಮತ್ತು ಹಾರ್ಡ್‌ವೇರ್ ವಿನ್ಯಾಸಗಳನ್ನು ಪರಿಶೀಲಿಸಲು ನಮ್ಮ ಸಂಶೋಧನಾ ತಂಡವನ್ನು ಸಂಪರ್ಕಿಸಿ.',
        buttonText: 'ನಮ್ಮ ಸಂಶೋಧನಾ ವಿಭಾಗವನ್ನು ಸಂಪರ್ಕಿಸಿ',
      },
    },

    // ----------------------------------------------------
    // ABOUT US & LAB PHILOSOPHY (KANNADA)
    // ----------------------------------------------------
    aboutPage: {
      backAria: 'ಹಿಂದಿನ ಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ',
      badge: 'UANDWE ಸಂಶೋಧನಾ ಲ್ಯಾಬ್ಸ್ · ನಮ್ಮ ಉದ್ದೇಶ ಮತ್ತು ಸಂಸ್ಕೃತಿ',
      heroTitle: {
        line1: 'UANDWE LABS ಬಗ್ಗೆ.',
        line2: 'ಆಲೋಚನೆಗಳು ನೈಜವಾಗುವ ತಾಣ.',
      },
      heroSubtitle: 'ಮಾನವನ ಗೌರವವನ್ನು ಕಾಪಾಡುವ ಸುಸ್ಥಿರ, ಭವಿಷ್ಯಕ್ಕೆ ಸಿದ್ಧವಾದ ನೈಜತೆಯನ್ನು ವಿನ್ಯಾಸಗೊಳಿಸಲು ನಾವು ಜನರೇಟಿವ್ ಬುದ್ಧಿಮತ್ತೆ, ಪರಿಸರ ಭೌತಶಾಸ್ತ್ರ ಮತ್ತು ನಿಖರ ಎಂಜಿನಿಯರಿಂಗ್ ಅನ್ನು ಬೆಸೆಯುತ್ತೇವೆ.',
      heroCta: 'ನಮ್ಮ ಧ್ಯೇಯವನ್ನು ತಿಳಿಯಿರಿ',
      originBadge: 'ನಮ್ಮ ಕಥೆ ಮತ್ತು ಉದ್ದೇಶ',
      originTitle: 'ನಿಜ ಜೀವನಕ್ಕಾಗಿ ನಿರ್ಮಿತ ತಂತ್ರಜ್ಞಾನ',
      studioStoriesTitle: 'ಕಲ್ಪನೆಗಳು ರೂಪುಗೊಳ್ಳುವ ತಾಣ',
      originParagraph1: 'ಬೆಂಗಳೂರಿನಲ್ಲಿ UANDWE LABS ಒಂದು ಸರಳ ಆಲೋಚನೆಯೊಂದಿಗೆ ಆರಂಭವಾಯಿತು: ತಂತ್ರಜ್ಞಾನವು ನಿಮ್ಮ ಗಮನವನ್ನು ಸೆಳೆಯುವ ಬದಲು ನೈಜ ಜಗತ್ತನ್ನು ಬದುಕಲು ಉತ್ತಮ ಸ್ಥಳವನ್ನಾಗಿ ಮಾಡಿದರೆ ಹೇಗಿರುತ್ತದೆ? ಅಂತ್ಯವಿಲ್ಲದ ನೋಟಿಫಿಕೇಶನ್‌ಗಳು ಮತ್ತು ಡಿಜಿಟಲ್ ಗದ್ದಲದ ನಡುವೆ, ನಿತ್ಯ ಜೀವನದಲ್ಲಿ ಸ್ಪರ್ಶಿಸಬಹುದಾದ ಮತ್ತು ನಂಬಬಹುದಾದ ವಸ್ತುಗಳನ್ನು ನಿರ್ಮಿಸುವುದು ನಮ್ಮ ಪ್ರೀತಿ.',
      originParagraph2: 'ನಮ್ಮ ಸ್ಟುಡಿಯೋ ಕನಸುಗಾರರು, ವಾಸ್ತುಶಿಲ್ಪಿಗಳು, ಕುಶಲಕರ್ಮಿಗಳು ಮತ್ತು ಚಿಂತಕರನ್ನು ಒಟ್ಟುಗೂಡಿಸುತ್ತದೆ. ತಂಪಾದ ಗಾಳಿ ಸಹಜವಾಗಿ ಹರಿಯುವ ಮನೆಗಳನ್ನು ವಿನ್ಯಾಸಗೊಳಿಸುವುದಾಗಲಿ, ಕ್ಯಾಮೆರಾಗಳಿಲ್ಲದೆ ಹಿರಿಯರನ್ನು ಮನೆಯಲ್ಲಿ ಸುರಕ್ಷಿತವಾಗಿಡುವ ಸಾಧನಗಳನ್ನು ನಿರ್ಮಿಸುವುದಾಗಲಿ — ಉತ್ತಮ ತಂತ್ರಜ್ಞಾನವು ನಿಮ್ಮ ಗೌರವ ಮತ್ತು ಮನಶ್ಯಾಂತಿಯನ್ನು ಕಾಪಾಡಬೇಕು ಎಂದು ನಾವು ನಂಬುತ್ತೇವೆ.',
      studioStories: [
        {
          num: '01',
          tag: 'ಬೆಂಗಳೂರಿನ ಕಿಡಿ',
          title: 'ಕುತೂಹಲಕಾರಿ ಸಂಭಾಷಣೆಗಳು ಆರಂಭವಾಗುವ ಸ್ಥಳ',
          desc: 'ಬೆಂಗಳೂರಿನ ಶಾಂತ ಮೂಲೆಯಲ್ಲಿ ಸ್ಕೆಚ್‌ಬುಕ್‌ಗಳು ಮತ್ತು ಫಿಲ್ಟರ್ ಕಾಫಿಯೊಂದಿಗೆ, ತಂತ್ರಜ್ಞಾನವು ಜನರನ್ನು ಪರದೆಗಳಲ್ಲಿ ಬಂಧಿಸುವ ಬದಲು ನಾವು ವಾಸಿಸುವ ಭೌತಿಕ ಸ್ಥಳಗಳನ್ನು ಸಮೃದ್ಧಗೊಳಿಸಬೇಕು ಎಂಬ ನಂಬಿಕೆಯೊಂದಿಗೆ ನಾವು ಆರಂಭಿಸಿದೆವು.',
        },
        {
          num: '02',
          tag: 'ನಿರ್ಮಾಣ ಮನೋಭಾವ',
          title: 'ರೇಖಾಚಿತ್ರಗಳಿಂದ ನೈಜ ಸಾಧನದವರೆಗೆ',
          desc: 'ನಾವು ಅನಾವಶ್ಯಕ ಪ್ರೆಸೆಂಟೇಶನ್‌ಗಳಲ್ಲಿ ಸಮಯ ವ್ಯರ್ಥ ಮಾಡುವುದಿಲ್ಲ. ಮಧ್ಯಾಹ್ನ ಗೀಚಿದ ಆಲೋಚನೆ ವಾರಾಂತ್ಯದ ವೇಳೆಗೆ ಕೈಯಲ್ಲಿ ಹಿಡಿದು ಪರೀಕ್ಷಿಸಬಹುದಾದ ನೈಜ ಮಾದರಿಯಾಗುತ್ತದೆ.',
        },
        {
          num: '03',
          tag: 'ಮಾನವ ಆರಾಮಕ್ಕೆ ಪ್ರಥಮ ಆದ್ಯತೆ',
          title: 'ಸಾಮಾನ್ಯ ಜನರು ಮತ್ತು ಕುಟುಂಬಗಳಿಗಾಗಿ ನಿರ್ಮಾಣ',
          desc: 'ಮಲಗುವ ಕೋಣೆಯಲ್ಲಿ ಕ್ಯಾಮೆರಾಗಳಿಲ್ಲದೆ ಹಿರಿಯರ ಸುರಕ್ಷತೆ ಕಾಯುವುದರಿಂದ ಹಿಡಿದು ನೈಸರ್ಗಿಕ ತಂಪು ಗಾಳಿ ಹರಿಯುವ ಮನೆಗಳವರೆಗೆ, ಪ್ರತಿಯೊಂದು ಉತ್ಪನ್ನವೂ ಮಾನವ ಗೌರವಕ್ಕಾಗಿ ನಿರ್ಮಿತವಾಗಿದೆ.',
        },
      ],
      principlesTitle: 'ನಾವು ನಂಬುವ ತತ್ವಗಳು',
      principlesSubtitle: 'ಮೂಲ ಎಂಜಿನಿಯರಿಂಗ್ ಸಿದ್ಧಾಂತಗಳು',
      principlesIntro: 'ಉತ್ತಮ ಉತ್ಪನ್ನಗಳು ಸ್ಪಷ್ಟ ಚಿಂತನೆ, ಉದ್ದೇಶಪೂರ್ವಕ ವಿನ್ಯಾಸ ಮತ್ತು ಪ್ರತಿಯೊಂದು ಸೂಕ್ಷ್ಮ ವಿವರವನ್ನೂ ಸರಿಯಾಗಿ ನಿರ್ಮಿಸುವ ಬದ್ಧತೆಯಿಂದ ಹುಟ್ಟುತ್ತವೆ.',
      principles: [
        {
          title: 'ಸರಳತೆ',
          statement: 'ಅತ್ಯುತ್ತಮ ಪರಿಹಾರಗಳು ಸಂಕೀರ್ಣ ವಿಷಯಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ಮತ್ತು ಬಳಸಲು ಸುಲಭವಾಗಿಸುತ್ತವೆ.',
          elaboration: 'ಸ್ಪಷ್ಟತೆಯನ್ನು ತರಲು ಅನಾವಶ್ಯಕ ಅಂಶಗಳನ್ನು ನಾವು ತೆಗೆದುಹಾಕುತ್ತೇವೆ. ಡೀಪ್-ಟೆಕ್‌ನಲ್ಲಿ ಸರಳತೆಯೇ ಅತ್ಯುನ್ನತ ಎಂಜಿನಿಯರಿಂಗ್ ಕೌಶಲ್ಯವಾಗಿದೆ.',
        },
        {
          title: 'ಉದ್ದೇಶಪೂರ್ವಕ ವಿನ್ಯಾಸ',
          statement: 'ಮೊದಲ ಕಲ್ಪನೆಯಿಂದ ಅಂತಿಮ ಅನುಭವದವರೆಗೆ ಪ್ರತಿಯೊಂದು ನಿರ್ಧಾರವೂ ಸ್ಪಷ್ಟ ಉದ್ದೇಶವನ್ನು ಪೂರೈಸಬೇಕು.',
          elaboration: 'ವಿನ್ಯಾಸ ಎಂದರೆ ಕೇವಲ ಅಲಂಕಾರವಲ್ಲ. ಪ್ರತಿಯೊಂದು ಮಿಲಿಮೀಟರ್ ರಚನೆಯೂ ನೈಜ ಸಮಸ್ಯೆಯನ್ನು ಪರಿಹರಿಸಲು ಇದೆ.',
        },
        {
          title: 'ಎಂಜಿನಿಯರಿಂಗ್ ಶ್ರೇಷ್ಠತೆ',
          statement: 'ಚಿಂತನಶೀಲ ಎಂಜಿನಿಯರಿಂಗ್, ಸೂಕ್ಷ್ಮ ವಿವರಗಳ ಮೇಲಿನ ಗಮನ ಮತ್ತು ವಿಶ್ವಾಸಾರ್ಹ ಉತ್ಪನ್ನ ಅಭಿವೃದ್ಧಿಯನ್ನು ನಾವು ಗೌರವಿಸುತ್ತೇವೆ.',
          elaboration: 'ಆಪ್ಟಿಕ್ಸ್‌ನ ಸೂಕ್ಷ್ಮ ನಿಖರತೆಯಿಂದ ದೋಷರಹಿತ ಅಲ್ಗಾರಿದಮ್‌ಗಳವರೆಗೆ, ನಾವು ಅತ್ಯುನ್ನತ ಗುಣಮಟ್ಟದಿಂದ ನಿರ್ಮಿಸುತ್ತೇವೆ.',
        },
        {
          title: 'ದೀರ್ಘಕಾಲದ ಬಾಳಿಕೆಗಾಗಿ ನಿರ್ಮಾಣ',
          statement: 'ಉತ್ಪನ್ನಗಳನ್ನು ವಿಶ್ವಾಸಾರ್ಹತೆ, ನಿರ್ವಹಣಾ ಸುಲಭತೆ ಮತ್ತು ಭವಿಷ್ಯದ ಬೆಳವಣಿಗೆಯನ್ನು ಗಮನದಲ್ಲಿಟ್ಟುಕೊಂಡು ವಿನ್ಯಾಸಗೊಳಿಸಬೇಕು.',
          elaboration: 'ನಿಜವಾದ ಸುಸ್ಥಿರತೆ ಎಂದರೆ ದೀರ್ಘ ಬಾಳಿಕೆ. ಕಠಿಣ ಪರಿಸರದಲ್ಲೂ ದೀರ್ಘಕಾಲ ಬಾಳುವ ವ್ಯವಸ್ಥೆಗಳನ್ನು ನಾವು ನಿರ್ಮಿಸುತ್ತೇವೆ.',
        },
      ],
      divisionsTitle: 'ಭೌತಿಕ ನೈಜತೆಯ ಮೂರು ಆಯಾಮಗಳು',
      divisionsSubtitle: 'ನಮ್ಮ ಪ್ರಮುಖ ಸಂಶೋಧನಾ ವಿಭಾಗಗಳು',
      divisions: [
        {
          tag: 'ಪರಿಸರ ಸಿಮ್ಯುಲೇಶನ್',
          title: 'ಆನಂದ ಜಿಯೋಸ್ಪೇಷಿಯಲ್',
          desc: 'ಸ್ಥಿತಿಸ್ಥಾಪಕ ಮಾಸ್ಟರ್‌ಪ್ಲಾನ್‌ಗಳಿಗಾಗಿ ಸಬ್-ಮೀಟರ್ ಸೌರ ರೇ-ಕ್ಯಾಸ್ಟಿಂಗ್, 60 FPS LBM ದ್ರವ ಚಲನಶಾಸ್ತ್ರ ಮತ್ತು 2D ಪ್ರವಾಹ ಜಲವಿಜ್ಞಾನ.',
          linkText: 'ಆನಂದ ವೇದಿಕೆ ಅನ್ವೇಷಿಸಿ',
          target: 'ananda',
          image: 'https://res.cloudinary.com/fukpn05e/image/upload/v1795505932/uandwelabs/cms/building-3_1795505931913.jpg',
        },
        {
          tag: 'ಸಹಾಯಕ ಆರೋಗ್ಯ ಸೇವೆ',
          title: 'ದಾರಾ ಸಹಾಯಕ ಆರೋಗ್ಯ',
          desc: 'ವೇರಬಲ್ಸ್ ಇಲ್ಲದೆ ಹಿರಿಯರ ಸ್ವಾವಲಂಬನೆಗಾಗಿ 60 GHz ಸಂಪರ್ಕ ರಹಿತ ಫಾಲ್ ರೇಡಾರ್, ಮಾತನಾಡುವ ಗಡಿಯಾರ ಮತ್ತು ಟಾರ್ಚ್.',
          linkText: 'ದಾರಾ ಹಾರ್ಡ್‌ವೇರ್ ಅನ್ವೇಷಿಸಿ',
          target: 'dara',
          image: 'https://res.cloudinary.com/fukpn05e/image/upload/v1795424401/uandwelabs/cms/Hands_Cradling_a_Dynamic_Heart_1795424399358.jpg',
        },
        {
          tag: 'ಭೌತಿಕ AI ಸಿಲಿಕಾನ್',
          title: 'ಔರಾ ಸ್ವಾಯತ್ತ ಎಡ್ಜ್',
          desc: 'ಹಾರ್ಡ್‌ವೇರ್ ಕ್ಯಾಶ್‌ನಲ್ಲಿ 128-TOPS ನ್ಯೂರಲ್ ಕೋರ್‌ಗಳು, ಹೆದ್ದಾರಿ LPR ಮತ್ತು ಶೂನ್ಯ ಕ್ಲೌಡ್ ಅವಲಂಬನೆಯೊಂದಿಗೆ 350ಮೀ ಪರಿಧಿ ಭದ್ರತೆ.',
          linkText: 'ಔರಾ ನೋಡ್ ಅನ್ವೇಷಿಸಿ',
          target: 'aura',
          image: auraSmartCityHero,
        },
      ],
      lifecycleTitle: 'ಎಂಜಿನಿಯರಿಂಗ್ ಜೀವನಚಕ್ರ',
      lifecycleSubtitle: 'ಮೂಲಭೂತ ಗಣನೆಯು ದೀರ್ಘಕಾಲ ಬಾಳುವ ಭೌತಿಕ ಹಾರ್ಡ್‌ವೇರ್ ಆಗಿ ಹೇಗೆ ಬದಲಾಗುತ್ತದೆ.',
      lifecycleSteps: [
        {
          num: '01',
          title: 'ಮೂಲಭೂತ ಭೌತಶಾಸ್ತ್ರ',
          desc: 'ತಯಾರಿಕೆ ಪ್ರಾರಂಭವಾಗುವ ಮೊದಲೇ, ನೇವಿಯರ್-ಸ್ಟೋಕ್ಸ್ ವಾಯುಬಲವಿಜ್ಞಾನದಿಂದ ಸೌರ ಕಿರಣ-ವಿಶ್ಲೇಷಣೆಯವರೆಗೆ ಪ್ರತಿಯೊಂದು ಚಲನಶೀಲತೆಯನ್ನು ಗಣಿತದಿಂದ ಮಾದರಿ ಮಾಡಲಾಗುತ್ತದೆ.',
        },
        {
          num: '02',
          title: 'ಸೂಕ್ಷ್ಮ-ಮಟ್ಟದ ಮಾದರಿ ನಿರ್ಮಾಣ',
          desc: 'ಬೆಂಗಳೂರು ಲ್ಯಾಬ್‌ಗಳಲ್ಲಿ ಏರೋಸ್ಪೇಸ್ ನಿಖರತೆಯೊಂದಿಗೆ ಆಪ್ಟಿಕಲ್ ಬೆಂಚ್‌ಗಳು, CNC ಕವಚಗಳು ಮತ್ತು 60 GHz ರೇಡೋಮ್‌ಗಳ ನಿರ್ಮಾಣ.',
        },
        {
          num: '03',
          title: 'ದೃಢವಾದ ಎಡ್ಜ್ ಸಿಲಿಕಾನ್',
          desc: 'ಹಾರ್ಡ್‌ವೇರ್ ಕ್ಯಾಶ್ ಒಳಗೆಯೇ INT8 ನ್ಯೂರಲ್ ನೆಟ್‌ವರ್ಕ್‌ಗಳ ಚಾಲನೆ. ಇಂಟರ್ನೆಟ್ ಇಲ್ಲದೆಯೇ ಮಿಲಿಸೆಕೆಂಡ್-ಕಡಿಮೆ ಗಣನೆ.',
        },
        {
          num: '04',
          title: 'ನೈಜ ಕ್ಷೇತ್ರ ಪರೀಕ್ಷೆ',
          desc: 'ಹಿರಿಯರ ಆರೈಕೆ ಮನೆಗಳು, ಹೆದ್ದಾರಿಗಳು ಮತ್ತು ಸೂಕ್ಷ್ಮಹವಾಮಾನ ವಲಯಗಳಲ್ಲಿ ಕಠಿಣ ನೈಜ-ಪ್ರಪಂಚದ ಒತ್ತಡ ಪರೀಕ್ಷೆ.',
        },
      ],
      collectiveTitle: 'ಸಂಶೋಧನಾ ಸಮೂಹ',
      collectiveSubtitle: 'ಬೆಂಗಳೂರಿನಿಂದ ನಮ್ಮ ಧ್ಯೇಯವನ್ನು ಮುನ್ನಡೆಸುತ್ತಿರುವ ನಾಯಕತ್ವ, ಪ್ರಮುಖ ವಿಜ್ಞಾನಿಗಳು ಮತ್ತು ಹಾರ್ಡ್‌ವೇರ್ ವಾಸ್ತುಶಿಲ್ಪಿಗಳು.',
      collective: [
        {
          name: 'ಕಾರ್ತಿಕ್ ಆರ್. ನಾರಾಯಣ್',
          role: 'ಸಂಸ್ಥಾಪಕರು ಮತ್ತು ಮುಖ್ಯ ಕಾರ್ಯನಿರ್ವಾಹಕ ಅಧಿಕಾರಿ',
          specialty: 'ಮೂಲಭೂತ ಸಂಶೋಧನೆ ಮತ್ತು ವ್ಯವಸ್ಥಾ ತಂತ್ರಗಾರಿಕೆ',
          bio: 'ಸಾರ್ವಭೌಮ ಎಡ್ಜ್ ಸಿಲಿಕಾನ್, ಗೌಪ್ಯತೆ-ಆಧಾರಿತ ಸಹಾಯಕ ಹಾರ್ಡ್‌ವೇರ್ ಮತ್ತು ಬೃಹತ್ ಭೌತಿಕ ಸಿಮ್ಯುಲೇಶನ್ ಕ್ಷೇತ್ರಗಳಲ್ಲಿ UandWe Labs ನ ದೀರ್ಘಕಾಲೀನ ಸಂಶೋಧನಾ ಧ್ಯೇಯವನ್ನು ಮುನ್ನಡೆಸುತ್ತಿದ್ದಾರೆ.',
          image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&auto=format&fit=crop&q=80',
          tag: 'ಸಂಸ್ಥಾಪಕರು ಮತ್ತು CEO',
          initials: 'KN',
        },
        {
          name: 'ಡಾ. ಪ್ರಿಯಾ ಸುಂದರಂ',
          role: 'ಸಹ-ಸಂಸ್ಥಾಪಕರು ಮತ್ತು ಸಹಾಯಕ ವ್ಯವಸ್ಥೆಗಳ ಮುಖ್ಯಸ್ಥರು',
          specialty: 'ಸಂಪರ್ಕ ರಹಿತ ಸೆನ್ಸರ್‌ಗಳು ಮತ್ತು ಧ್ವನಿ UX',
          bio: 'ಕ್ಯಾಮೆರಾ ಅಥವಾ ವೇರಬಲ್ಸ್ ಇಲ್ಲದೆಯೇ ಹಿರಿಯರ ಸುರಕ್ಷತೆಗಾಗಿ 60 GHz ಮಿಲಿಮೀಟರ್-ವೇವ್ ರೇಡಾರ್ ಮತ್ತು ಬಹುಭಾಷಾ ಧ್ವನಿ ಸಂಗಾತಿಯನ್ನು ಅಭಿವೃದ್ಧಿಪಡಿಸಿದ್ದಾರೆ.',
          image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&auto=format&fit=crop&q=80',
          tag: 'ಸಹ-ಸಂಸ್ಥಾಪಕರು',
          initials: 'PS',
        },
        {
          name: 'ದೇವೇಂದ್ರ ಪಟೇಲ್',
          role: 'ಸ್ವಾಯತ್ತ ಎಡ್ಜ್ ಸಿಲಿಕಾನ್ ವಾಸ್ತುಶಿಲ್ಪಿ',
          specialty: '128-TOPS NPU ಮತ್ತು INT8 ಕ್ಯಾಶ್ ಕೋರ್‌ಗಳು',
          bio: 'ಸಾರ್ವಭೌಮ ಎಡ್ಜ್ ವಿಷನ್ ನೋಡ್‌ಗಳನ್ನು ವಿನ್ಯಾಸಗೊಳಿಸುತ್ತಾರೆ. ಹೆದ್ದಾರಿ ವಾಹನ ವಿಶ್ಲೇಷಣೆ ಮತ್ತು 350ಮೀ ಏರ್-ಗ್ಯಾಪ್ಡ್ ಪರಿಧಿ ಮೆಶ್ ವಾಸ್ತುಶಿಲ್ಪಿ.',
          image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&auto=format&fit=crop&q=80',
          tag: 'ಸಿಲಿಕಾನ್ ಮುಖ್ಯಸ್ಥರು',
          initials: 'DP',
        },
        {
          name: 'ಮಾಯಾ ಲಿನ್',
          role: 'ಮುಖ್ಯ ವೈಜ್ಞಾನಿಕ ಅಧಿಕಾರಿ ಮತ್ತು ಪ್ರಧಾನ ವಾಸ್ತುಶಿಲ್ಪಿ',
          specialty: 'ಬೃಹತ್ ಸಂಖ್ಯಾತ್ಮಕ ಸಾಲ್ವರ್‌ಗಳು ಮತ್ತು ಎಫೆಮೆರಿಸ್',
          bio: 'ಮಾಸ್ಟರ್‌ಪ್ಲಾನ್‌ಗಳಿಗಾಗಿ NOAA ಸೌರ ಹವಾಮಾನ ಡೇಟಾ ಮತ್ತು 2D ಸೇಂಟ್-ವೆನೆಂಟ್ ಪ್ರವಾಹ ಸ್ಥಿತಿಸ್ಥಾಪಕತ್ವವನ್ನು ಜ್ಯಾಮಿತಿಯೊಂದಿಗೆ ಬೆಸೆಯುತ್ತಾರೆ.',
          image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&auto=format&fit=crop&q=80',
          tag: 'ಮುಖ್ಯ ವಿಜ್ಞಾನಿ',
          initials: 'ML',
        },
      ],
      perspectivesTitle: 'ಪಾಲುದಾರರ ದೃಷ್ಟಿಕೋನಗಳು',
      perspectivesSubtitle: 'UandWe Labs ನೊಂದಿಗೆ ನಿರ್ಮಿಸುತ್ತಿರುವ ವಾಸ್ತುಶಿಲ್ಪಿಗಳು, ವೈದ್ಯಕೀಯ ನಿರ್ದೇಶಕರು ಮತ್ತು ಎಂಜಿನಿಯರ್‌ಗಳ ಅಭಿಪ್ರಾಯಗಳು.',
      perspectives: [
        {
          quote: 'ಆನಂದ ನಮ್ಮ ಪರಿಸರ ಮಾಸ್ಟರ್‌ಪ್ಲಾನಿಂಗ್ ಅನ್ನು ಸಂಪೂರ್ಣವಾಗಿ ಬದಲಾಯಿಸಿದೆ. ಸಭೆಯಲ್ಲಿಯೇ ನೇರವಾಗಿ LBM ಗಾಳಿ ಹರಿವು ಗಣನೆ ಮಾಡುವುದರಿಂದ ಮೂರು ದಿನದ ಕಾಯುವಿಕೆ ತಪ್ಪಿದೆ.',
          name: 'ಸಾರಾ ಚೆನ್',
          role: 'ಪ್ರಧಾನ ಪರಿಸರ ವಾಸ್ತುಶಿಲ್ಪಿ',
          org: 'ಸ್ಟುಡಿಯೋ ಫಾರ್ಮ್ ಆಂಡ್ ಲೈಟ್',
          image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&auto=format&fit=crop&q=80',
        },
        {
          quote: 'ಹಿರಿಯರ ಆರೈಕೆಯಲ್ಲಿ ನೈತಿಕತೆ ಬಹಳ ಮುಖ್ಯ. ದಾರಾದ 60 GHz ರೇಡಾರ್ ಕ್ಯಾಮೆರಾ ಅಥವಾ ವೇರಬಲ್ ಇಲ್ಲದೆಯೇ ಮಾನವ ಗೌರವವನ್ನು ಕಾಪಾಡುತ್ತಾ 300ms ಒಳಗೆ ಬೀಳುವಿಕೆಯನ್ನು ಪತ್ತೆಹಚ್ಚುತ್ತದೆ.',
          name: 'ಡಾ. ರಾಜೇಶ್ ಶೆಣೈ',
          role: 'ಹಿರಿಯರ ಆರೈಕೆ ನಿರ್ದೇಶಕರು',
          org: 'ಮಣಿಪಾಲ್ ಹೆಲ್ತ್ ನೆಟ್‌ವರ್ಕ್',
          image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&auto=format&fit=crop&q=80',
        },
        {
          quote: 'ಹೆದ್ದಾರಿಗಳಲ್ಲಿ ಔರಾದ 128-TOPS ಎಡ್ಜ್ ಸಿಲಿಕಾನ್ ಅಳವಡಿಕೆಯಿಂದ 180 ಕಿ.ಮೀ/ಗಂ ವೇಗದಲ್ಲೂ ಬಾಹ್ಯ ಡೇಟಾ ಹರಿವು ಇಲ್ಲದೆಯೇ ವಾಹನ ಗುರುತಿಸುವಿಕೆ ಸಾಧ್ಯವಾಗಿದೆ.',
          name: 'ಮಾರ್ಕಸ್ ವ್ಯಾನ್ಸ್',
          role: 'ಸ್ವಾಯತ್ತ ಸಂಚಾರ ವಾಸ್ತುಶಿಲ್ಪಿ',
          org: 'ಅಪೆಕ್ಸ್ ಇನ್‌ಫ್ರಾಸ್ಟ್ರಕ್ಚರ್ ಗ್ರೂಪ್',
          image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&auto=format&fit=crop&q=80',
        },
      ],
      ctaTitle: 'ನಿಜವಾಗಿಯೂ ಮುಖ್ಯವಾದುದನ್ನು ನಿರ್ಮಿಸಲು ಸಿದ್ಧರಿದ್ದೀರಾ?',
      ctaDesc: 'ಬೆಂಗಳೂರಿನಲ್ಲಿರುವ ನಮ್ಮ ಸಂಶೋಧನೆ ಮತ್ತು ಎಂಜಿನಿಯರಿಂಗ್ ಶಾಖೆಯನ್ನು ನಾವು ನಿರಂತರವಾಗಿ ವಿಸ್ತರಿಸುತ್ತಿದ್ದೇವೆ. ದ್ರವ ವಾಯುಬಲವಿಜ್ಞಾನಿಗಳು, ಸೆನ್ಸರ್ ವಾಸ್ತುಶಿಲ್ಪಿಗಳು ಮತ್ತು ವಿನ್ಯಾಸಕರೊಂದಿಗೆ ಕೆಲಸ ಮಾಡಿ.',
      ctaButton: 'ಲಭ್ಯವಿರುವ ಉದ್ಯೋಗಗಳನ್ನು ನೋಡಿ',
    },

    // ----------------------------------------------------
    // CAREERS & TALENT BENCH (KANNADA)
    // ----------------------------------------------------
    careersPage: {
      backAria: 'ಹಿಂದಿನ ಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ',
      badge: 'UANDWE ಸಂಶೋಧನಾ ಲ್ಯಾಬ್ಸ್ · ಉದ್ಯೋಗಾವಕಾಶಗಳು',
      expLabel: 'ಅನುಭವ:',
      applyButton: 'ಹುದ್ದೆಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ',
      noOpeningsMessage: 'ಪ್ರಸ್ತುತ ಹುದ್ದೆಗಳ ವಿವರಗಳನ್ನು ನವೀಕರಿಸಲಾಗುತ್ತಿದೆ. ಕೆಳಗಿನ ಫಾರ್ಮ್ ಮೂಲಕ ನೀವು ನೇರವಾಗಿ ತಾಂತ್ರಿಕ ವಿಚಾರಣೆಯನ್ನು ಕಳುಹಿಸಬಹುದು.',
      generalInquiryDivision: 'UandWe ಸಂಶೋಧನಾ ಲ್ಯಾಬ್ಸ್ · ಬೆಂಗಳೂರು',
      generalInquiryLocation: 'ಬೆಂಗಳೂರು, ಭಾರತ · ಹೊಂದಿಕೊಳ್ಳುವ ಸಮಯ',
      generalInquiryType: 'ಫೆಲೋಶಿಪ್ / ತಾಂತ್ರಿಕ ಹುದ್ದೆ',
      toastSubmitted: 'ಅರ್ಜಿ ಯಶಸ್ವಿಯಾಗಿ ಸಲ್ಲಿಸಲಾಗಿದೆ! ಉಲ್ಲೇಖ #',
      heroTitle: {
        line1: 'ಬಾಳುವಂತಹದನ್ನು ನಿರ್ಮಿಸಿ.',
        line2: 'UANDWE LABS ನಲ್ಲಿ ವೃತ್ತಿಜೀವನ.',
      },
      heroSubtitle: 'ಬೆಂಗಳೂರಿನಲ್ಲಿರುವ ನಮ್ಮ ಸಂಶೋಧನಾ ಶಾಖೆಯನ್ನು ನಾವು ವಿಸ್ತರಿಸುತ್ತಿದ್ದೇವೆ. ದೀರ್ಘಕಾಲ ಬಾಳುವ ಡೀಪ್-ಟೆಕ್ ನಿರ್ಮಿಸುವ ಹಾರ್ಡ್‌ವೇರ್ ತಜ್ಞರು ಮತ್ತು ಗಣನಾ ಎಂಜಿನಿಯರ್‌ಗಳನ್ನು ನಾವು ಒಟ್ಟುಗೂಡಿಸುತ್ತೇವೆ.',
      heroCta: 'ಲಭ್ಯವಿರುವ ಹುದ್ದೆಗಳನ್ನು ನೋಡಿ',
      cultureTitle: 'ನಾವು ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತೇವೆ',
      cultureSubtitle: 'ನಮ್ಮ ಸಂಸ್ಕೃತಿ, ಎಂಜಿನಿಯರಿಂಗ್ ಗುಣಮಟ್ಟ ಮತ್ತು ಒಟ್ಟಾಗಿ ನಿರ್ಮಿಸುವ ವಿಧಾನವನ್ನು ರೂಪಿಸುವ ತತ್ವಗಳು.',
      convictions: [
        {
          num: '01',
          title: 'ಒಮ್ಮತಕ್ಕಿಂತ ಕುತೂಹಲಕ್ಕೆ ಆದ್ಯತೆ',
          desc: 'ಸ್ಥಾಪಿತ ನಿಯಮಗಳನ್ನು ಪ್ರಶ್ನಿಸಿದಾಗಲೇ ದೊಡ್ಡ ಆವಿಷ್ಕಾರಗಳು ಸಂಭವಿಸುತ್ತವೆ. ದಿಟ್ಟ ಪ್ರಯೋಗಗಳನ್ನು ಮತ್ತು ಡೇಟಾ ತೋರಿಸುವ ದಿಕ್ಕಿನಲ್ಲಿ ಕುತೂಹಲವನ್ನು ಅನುಸರಿಸಲು ನಾವು ಪ್ರೋತ್ಸಾಹಿಸುತ್ತೇವೆ.',
        },
        {
          num: '02',
          title: 'ಉನ್ನತ ನಂಬಿಕೆಯ ಸ್ವಾಯತ್ತತೆ',
          desc: 'ಅತಿಯಾದ ಮೇಲ್ವಿಚಾರಣೆಯಲ್ಲಿ ನಮಗೆ ನಂಬಿಕೆಯಿಲ್ಲ. ಪ್ರತಿಭಾವಂತ ವ್ಯಕ್ತಿಗಳಿಗೆ ಅತ್ಯುತ್ತಮ ಸಾಧನಗಳನ್ನು ನೀಡಿ, ನಿರ್ಧಾರ ತೆಗೆದುಕೊಳ್ಳಲು ಸ್ವಾತಂತ್ರ್ಯ ನೀಡುತ್ತೇವೆ.',
        },
        {
          num: '03',
          title: 'ಸೂಕ್ಷ್ಮ ಕೌಶಲ್ಯದ ಬದ್ಧತೆ',
          desc: 'ಸೂಕ್ಷ್ಮ ವಿವರಗಳೇ ಉತ್ಪನ್ನವನ್ನು ಶ್ರೇಷ್ಠವಾಗಿಸುತ್ತವೆ. ಅಲ್ಗಾರಿದಮ್‌ನಿಂದ ಭೌತಿಕ ವಸ್ತುಗಳವರೆಗೆ ನಾವು ಅತ್ಯುನ್ನತ ಗುಣಮಟ್ಟವನ್ನು ಕಾಯ್ದುಕೊಳ್ಳುತ್ತೇವೆ.',
        },
        {
          num: '04',
          title: 'ಅರ್ಥಪೂರ್ಣ ಪ್ರಭಾವ',
          desc: 'ನಿಜವಾಗಿಯೂ ಮುಖ್ಯವಾದ ಸಮಸ್ಯೆಗಳನ್ನು ಪರಿಹರಿಸಲು ನಾವು ಶ್ರಮಿಸುತ್ತೇವೆ. ನಾವು ನಿರ್ಮಿಸುವ ಪ್ರತಿಯೊಂದು ವ್ಯವಸ್ಥೆಯೂ ಜೀವನವನ್ನು ಸುಧಾರಿಸಲು ಮತ್ತು ಗೌಪ್ಯತೆಯನ್ನು ಗೌರವಿಸಲು ರೂಪಿತವಾಗಿದೆ.',
        },
      ],
      benchesTitle: 'UANDWE LABS ಒಳಗಿನ ಜೀವನ',
      benchesSubtitle: 'ಕುತೂಹಲಭರಿತ ಮನಸ್ಸುಗಳು, ಆತ್ಮೀಯ ಸಂಭಾಷಣೆಗಳು ಮತ್ತು ದಿಟ್ಟ ಪ್ರಯೋಗಗಳು ನಿತ್ಯಜೀವನವನ್ನು ಸ್ಪರ್ಶಿಸುವ ತಂತ್ರಜ್ಞಾನವಾಗುವ ತಾಣ.',
      lifeBenches: [
        {
          title: 'ವಿಶಿಷ್ಟ ಆಲೋಚನೆಗಳಿಂದ ಜೀವಂತ ನಗರಗಳವರೆಗೆ',
          desc: 'ಮನೆಯಂಗಳದಲ್ಲಿ ತಂಗಾಳಿ ಹೇಗೆ ಹರಿಯುತ್ತದೆ, ಸೂರ್ಯನ ಬೆಳಕು ಕೋಣೆಗಳನ್ನು ಹೇಗೆ ಬೆಳಗುತ್ತದೆ ಮತ್ತು ಭವಿಷ್ಯದ ಕಟ್ಟಡಗಳು ಪ್ರಕೃತಿಯೊಂದಿಗೆ ಹೇಗೆ ಬದುಕಬಹುದು ಎಂಬುದನ್ನು ನಾವು ಅನ್ವೇಷಿಸುತ್ತೇವೆ.',
          tag: 'ನಾಳೆಯ ಕಲ್ಪನೆ',
          image: 'https://res.cloudinary.com/fukpn05e/image/upload/v1795505914/uandwelabs/cms/ananda_hero_1795505913763.jpg',
        },
        {
          title: 'ವೈಟ್‌ಬೋರ್ಡ್‌ಗಳು, ಬಿಸಿ ಚಹಾ ಮತ್ತು ನಿರ್ಮಾಣ',
          desc: 'ಅಂತ್ಯವಿಲ್ಲದ ಕಾರ್ಪೊರೇಟ್ ಸಭೆಗಳಿಲ್ಲ. ಊಟದ ಸಮಯದಲ್ಲಿ ಗೀಚಿದ ಕಲ್ಪನೆಯು ವಾರಾಂತ್ಯದ ವೇಳೆಗೆ ಕೈಯಲ್ಲಿ ಹಿಡಿದು ಪರೀಕ್ಷಿಸಬಹುದಾದ ನೈಜ ಸಾಧನವಾಗುತ್ತದೆ.',
          tag: 'ನಿರ್ಮಾಣ ಮನೋಭಾವ',
          image: 'https://res.cloudinary.com/fukpn05e/image/upload/v1795433148/uandwelabs/cms/about_team_brainstorm_1795433146739.jpg',
        },
        {
          title: 'ಅಡ್ಡಿಯಾಗದೆ ಕಾಳಜಿ ವಹಿಸುವ ತಂತ್ರಜ್ಞಾನ',
          desc: 'ಕ್ಯಾಮೆರಾಗಳಿಲ್ಲದೆ ಹಿರಿಯರನ್ನು ಕಾಯುವುದರಿಂದ ಹಿಡಿದು ಶಾಂತ ವಾಸದ ಸ್ಥಳಗಳನ್ನು ನಿರ್ಮಿಸುವವರೆಗೆ, ಮಾನವ ನೆಮ್ಮದಿ ಮತ್ತು ಗೌರವಕ್ಕೆ ಪ್ರಥಮ ಆದ್ಯತೆ ನೀಡುತ್ತೇವೆ.',
          tag: 'ಮಾನವ-ಪ್ರಥಮ ಪ್ರಭಾವ',
          image: 'https://res.cloudinary.com/fukpn05e/image/upload/v1795433149/uandwelabs/cms/about_indian_team_1_1795433147917.jpg',
        },
      ],
      openingsTitle: 'ಲಭ್ಯವಿರುವ ಎಂಜಿನಿಯರಿಂಗ್ ಹುದ್ದೆಗಳು',
      openingsSubtitle: 'ಬೆಂಗಳೂರಿನ ನಮ್ಮ ಶಾಖೆಯಲ್ಲಿರುವ ಪ್ರಸ್ತುತ ಸಂಶೋಧನೆ ಮತ್ತು ಎಂಜಿನಿಯರಿಂಗ್ ಅವಕಾಶಗಳು. ನೇರವಾಗಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.',
      categories: {
        all: 'ಎಲ್ಲಾ ವಿಭಾಗಗಳು',
        geospatial: 'ಜಿಯೋಸ್ಪೇಷಿಯಲ್ ಭೌತಶಾಸ್ತ್ರ',
        healthcare: 'ಸಹಾಯಕ ಆರೋಗ್ಯ ಸೇವೆ',
        silicon: 'ಎಡ್ಜ್ ಸಿಲಿಕಾನ್ ಮತ್ತು AI',
        systems: 'ವ್ಯವಸ್ಥೆಗಳು ಮತ್ತು ಹಾರ್ಡ್‌ವೇರ್',
      },
      jobs: [
        {
          id: 'gis-urban-simulation-lead',
          title: 'ಟೀಮ್ ಲೀಡ್ – ನಗರ ಪ್ರವಾಹ ಮತ್ತು ಗಾಳಿ ಹರಿವು ಸಿಮ್ಯುಲೇಶನ್ (GIS)',
          division: 'GIS ಮತ್ತು ನಗರ ಭೌತಶಾಸ್ತ್ರ',
          category: 'geospatial',
          location: 'ಬೆಂಗಳೂರು, ಭಾರತ',
          type: 'ಪೂರ್ಣಾವಧಿ',
          exp: '7–15 ವರ್ಷಗಳು',
          desc: 'ನಗರ ಪ್ರವಾಹ ಸಿಮ್ಯುಲೇಶನ್ ಮತ್ತು ನಗರ ಗಾಳಿ ಹರಿವು ಸಿಮ್ಯುಲೇಶನ್‌ನಲ್ಲಿ ಪರಿಣತಿ ಹೊಂದಿರುವ ಎಂಜಿನಿಯರಿಂಗ್ ತಂಡವನ್ನು ಮುನ್ನಡೆಸಲು ಹ್ಯಾಂಡ್ಸ್-ಆನ್ ಟೀಮ್ ಲೀಡ್ ಅಗತ್ಯವಿದೆ.',
          skills: ['ArcGIS Pro / QGIS', 'HEC-RAS (2D)', 'EPA-SWMM / MIKE 21', 'OpenFOAM / ANSYS Fluent', 'DEM & LiDAR ಪ್ರಕ್ರಿಯೆ'],
          responsibilities: [
            'ತಂಡದ ನಾಯಕತ್ವ: ಕೆಲಸದ ಹಂಚಿಕೆ ನಿರ್ವಹಣೆ, ಮೈಲಿಗಲ್ಲುಗಳನ್ನು ನಿಗದಿಪಡಿಸುವುದು ಮತ್ತು 2-ಸದಸ್ಯರ ತಂಡಕ್ಕೆ ತಾಂತ್ರಿಕ ಮಾರ್ಗದರ್ಶನ.',
            'ಡೇಟಾ ಏಕೀಕರಣ: ಕೆಲಸಕ್ಕೆ ಅಗತ್ಯವಾದ ಡೇಟಾಸೆಟ್‌ಗಳಿಗಾಗಿ ಬಾಹ್ಯ ಸಂಸ್ಥೆಗಳೊಂದಿಗೆ ಸಮನ್ವಯ ಸಾಧಿಸುವುದು.',
            'ಯೋಜನಾ ನಿರ್ವಹಣೆ: ಸಾಪ್ತಾಹಿಕ ಚಟುವಟಿಕೆಗಳನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ ನಿಗದಿತ ಸಮಯದಲ್ಲಿ ಕೆಲಸ ಪೂರ್ಣಗೊಳ್ಳುವಂತೆ ನೋಡಿಕೊಳ್ಳುವುದು.',
            'ಗುಣಮಟ್ಟ ಭರವಸೆ: ಸಿಮ್ಯುಲೇಶನ್ ಫಲಿತಾಂಶಗಳು ನೈಜ ಜಲ ಮತ್ತು ವಾತಾವರಣ ವರ್ತನೆಯನ್ನು ನಿಖರವಾಗಿ ಪ್ರತಿಬಿಂಬಿಸುತ್ತವೆ ಎಂದು ಖಚಿತಪಡಿಸುವುದು.',
          ],
          requirements: [
            'GIS & ಡೇಟಾ: ArcGIS Pro ಅಥವಾ QGIS ನಲ್ಲಿ ಪರಿಣತಿ, DEM, LiDAR ಮತ್ತು ನಗರ ಜಲಾನಯನ ಜ್ಯಾಮಿತಿ ಪ್ರಕ್ರಿಯೆಯಲ್ಲಿ ಅನುಭವ.',
            'ಪ್ರವಾಹ ಸಿಮ್ಯುಲೇಶನ್: HEC-RAS (2D), EPA-SWMM, ಅಥವಾ MIKE 21 ನಂತಹ 1D/2D ಜಲವಿಜ್ಞಾನ ಸಾಫ್ಟ್‌ವೇರ್ ಅನುಭವ.',
            'ಅಥವಾ CFD / ಗಾಳಿ ಹರಿವು: OpenFOAM, ANSYS Fluent, ಅಥವಾ Star-CCM+ ನಲ್ಲಿ ಸಿಮ್ಯುಲೇಶನ್ ನಡೆಸಿದ ಅನುಭವ.',
            'ಅರ್ಹತೆ: ಸಿವಿಲ್ ಎಂಜಿನಿಯರಿಂಗ್, ಪರಿಸರ ಎಂಜಿನಿಯರಿಂಗ್, ಅಥವಾ ಜಿಯೋಇನ್‌ಫರ್ಮ್ಯಾಟಿಕ್ಸ್‌ನಲ್ಲಿ ಪದವಿ/ಸ್ನಾತಕೋತ್ತರ ಪದವಿ.',
          ],
          qualification: 'ಸಿವಿಲ್ / ಪರಿಸರ ಎಂಜಿನಿಯರಿಂಗ್ ಅಥವಾ ಜಿಯೋಇನ್‌ಫರ್ಮ್ಯಾಟಿಕ್ಸ್ ಪದವಿ/ಸ್ನಾತಕೋತ್ತರ ಪದವಿ.',
        },
        {
          id: 'mechanical-design-engineer',
          title: 'ಮೆಕ್ಯಾನಿಕಲ್ ಡಿಸೈನ್ ಎಂಜಿನಿಯರ್ (ಎನ್‌ಕ್ಲೋಶರ್ ಮತ್ತು ಥರ್ಮಲ್)',
          division: 'ಮೆಕ್ಯಾನಿಕಲ್ ಮತ್ತು ಹಾರ್ಡ್‌ವೇರ್',
          category: 'systems',
          location: 'ಬೆಂಗಳೂರು, ಭಾರತ',
          type: 'ಪೂರ್ಣಾವಧಿ',
          exp: '4–10 ವರ್ಷಗಳು (ಕನಿಷ್ಠ 5+ ವರ್ಷ ಅನುಭವ)',
          desc: 'ಥರ್ಮಲ್ ನಿರ್ವಹಣೆ ಮತ್ತು ರಚನಾತ್ಮಕ ದೃಢೀಕರಣದೊಂದಿಗೆ LRU ಚಾಸಿಸ್, ಎಲೆಕ್ಟ್ರಾನಿಕ್ ಎನ್‌ಕ್ಲೋಶರ್‌ಗಳು ಮತ್ತು 19-ಇಂಚಿನ ರ್ಯಾಕ್ ವ್ಯವಸ್ಥೆಗಳನ್ನು (1U–42U) ವಿನ್ಯಾಸಗೊಳಿಸಿ.',
          skills: ['Creo / SolidWorks / UG-NX', 'ANSYS Icepak & Mechanical', 'ಎಲೆಕ್ಟ್ರಾನಿಕ್ ಎನ್‌ಕ್ಲೋಶರ್ (1U–42U)', 'MIL-STD-810G / IP67', 'HyperLynx Thermal'],
          responsibilities: [
            'LRU ಚಾಸಿಸ್, ಎಲೆಕ್ಟ್ರಾನಿಕ್ ಎನ್‌ಕ್ಲೋಶರ್ ಮತ್ತು 19-ಇಂಚಿನ ರ್ಯಾಕ್ ವ್ಯವಸ್ಥೆಗಳ (1U–42U) ವಿನ್ಯಾಸ ಮತ್ತು ಅಭಿವೃದ್ಧಿ.',
            '3D ಮಾದರಿಗಳು, 2D ತಯಾರಿಕಾ ರೇಖಾಚಿತ್ರಗಳು ಮತ್ತು BOM ಗಳ ತಯಾರಿಕೆ.',
            'ಶೀಟ್ ಮೆಟಲ್, ಮೆಶಿನ್ಡ್ ಮತ್ತು ಫ್ಯಾಬ್ರಿಕೇಟೆಡ್ ಘಟಕಗಳ ವಿನ್ಯಾಸ.',
            'ವಸ್ತು ಆಯ್ಕೆ, GD&T, ಟಾಲರೆನ್ಸ್ ವಿಶ್ಲೇಷಣೆ, DFM ಮತ್ತು DFA ನಿರ್ವಹಣೆ.',
            'IP-ರೇಟೆಡ್ ಎನ್‌ಕ್ಲೋಶರ್‌ಗಳು (IP50/IP65/IP67) ಮತ್ತು EMI/EMC ಶೀಲ್ಡಿಂಗ್ ವಿನ್ಯಾಸ.',
            'ANSYS Icepak ಮತ್ತು HyperLynx ಬಳಸಿ ಸಿಸ್ಟಮ್ ಮತ್ತು PCB ಮಟ್ಟದ ಥರ್ಮಲ್ ಸಿಮ್ಯುಲೇಶನ್.',
            'ಹೀಟ್‌ಸಿಂಕ್ ವಿನ್ಯಾಸ, ಫ್ಯಾನ್ ಆಯ್ಕೆ ಮತ್ತು ಗಾಳಿ ಹರಿವು ಸುಧಾರಣೆ.',
            'ಒತ್ತಡ, ಕಂಪನ ಮತ್ತು ಯಾಂತ್ರಿಕ ಶಕ್ತಿಗಾಗಿ ANSYS ರಚನಾತ್ಮಕ ವಿಶ್ಲೇಷಣೆ.',
            'ಪ್ರೋಟೋಟೈಪ್ ಅಭಿವೃದ್ಧಿ, ತಯಾರಿಕೆ ಮತ್ತು ವಿನ್ಯಾಸ ದೃಢೀಕರಣಕ್ಕೆ ಬೆಂಬಲ.',
            'ಎಲೆಕ್ಟ್ರಿಕಲ್, PCB, ಪರೀಕ್ಷೆ ಮತ್ತು ತಯಾರಿಕಾ ತಂಡಗಳೊಂದಿಗೆ ಸಮನ್ವಯ.',
          ],
          requirements: [
            'CAD: Creo, SolidWorks, UG/NX.',
            'ಸಿಮ್ಯುಲೇಶನ್: ANSYS Icepak, ANSYS Mechanical, HyperLynx.',
            'ಮಾನದಂಡಗಳು: MIL-STD-810G, JSS 55555, IEC 60529, PCIe.',
            'ಮೆಕ್ಯಾನಿಕಲ್ ವಿನ್ಯಾಸ, ಥರ್ಮಲ್ ನಿರ್ವಹಣೆ ಮತ್ತು ರಚನಾತ್ಮಕ ವಿಶ್ಲೇಷಣೆಯಲ್ಲಿ ಬಲವಾದ ಜ್ಞಾನ.',
            'ಮೆಕ್ಯಾನಿಕಲ್ ಎಂಜಿನಿಯರಿಂಗ್‌ನಲ್ಲಿ BE/B.Tech ಮತ್ತು ಕನಿಷ್ಠ 5+ ವರ್ಷಗಳ ಅನುಭವ.',
            'ಎಲೆಕ್ಟ್ರಾನಿಕ್ ಎನ್‌ಕ್ಲೋಶರ್, ಏರೋಸ್ಪೇಸ್, ರಕ್ಷಣಾ ಅಥವಾ ಕೈಗಾರಿಕಾ ಉತ್ಪನ್ನ ವಿನ್ಯಾಸ ಅನುಭವಕ್ಕೆ ಆದ್ಯತೆ.',
            'ಸ್ವತಂತ್ರವಾಗಿ ಮೆಕ್ಯಾನಿಕಲ್ ವಿನ್ಯಾಸ ಮತ್ತು ಅಭಿವೃದ್ಧಿ ಚಟುವಟಿಕೆಗಳನ್ನು ನಿರ್ವಹಿಸುವ ಸಾಮರ್ಥ್ಯ.',
          ],
          qualification: 'ಮೆಕ್ಯಾನಿಕಲ್ ಎಂಜಿನಿಯರಿಂಗ್‌ನಲ್ಲಿ BE/B.Tech (ಕನಿಷ್ಠ 5+ ವರ್ಷಗಳ ಅನುಭವ)',
        },
      ],
      benefitsTitle: 'ಫೆಲೋಶಿಪ್ ಅನುಭವ',
      benefitsSubtitle: 'ಮೂಲಭೂತ ಸಂಶೋಧನೆ, ಬೌದ್ಧಿಕ ಸ್ವಾತಂತ್ರ್ಯ ಮತ್ತು ಉತ್ತಮ ಜೀವನಕ್ಕಾಗಿ ನಾವು ಒದಗಿಸುವ ಸೌಲಭ್ಯಗಳು.',
      benefits: [
        {
          title: 'ಅನಿಯಮಿತ ಸಂಶೋಧನಾ ಬೆಂಚ್‌ಗಳು',
          desc: 'ಅತ್ಯಾಧುನಿಕ FPGA ಸ್ಟೇಷನ್‌ಗಳು, ನಿಖರ CNC ಮಿಲ್ಲಿಂಗ್, ಮೀಸಲಾದ GPU ಕ್ಲಸ್ಟರ್‌ಗಳು ಮತ್ತು RF ಪರೀಕ್ಷಾ ಕೊಠಡಿಗಳಿಗೆ ನೇರ ಪ್ರವೇಶ.',
        },
        {
          title: 'ಬೌದ್ಧಿಕ ಸ್ವಾತಂತ್ರ್ಯ',
          desc: 'ಪೇಟೆಂಟ್ ಅರ್ಜಿಗಳು, ತಾಂತ್ರಿಕ ಜರ್ನಲ್ ಪ್ರಕಟಣೆಗಳು ಮತ್ತು ಓಪನ್-ಸೋರ್ಸ್ ಗಣಿತೀಯ ಸಾಲ್ವರ್ ಬಿಡುಗಡೆಗಳಲ್ಲಿ ಸಹ-ಲೇಖಕತ್ವ.',
        },
        {
          title: 'ಸಮಗ್ರ ಆರೋಗ್ಯ ಮತ್ತು ಆರೈಕೆ',
          desc: 'ನಿಮಗೆ ಮತ್ತು ನಿಮ್ಮ ಅವಲಂಬಿತರಿಗೆ 100% ಪ್ರೀಮಿಯಂ ಆರೋಗ್ಯ, ದಂತ ಮತ್ತು ದೃಷ್ಟಿ ವಿಮೆ, ಜೊತೆಗೆ ಮಾನಸಿಕ ಆರೋಗ್ಯ ಬೆಂಬಲ.',
        },
        {
          title: 'ಬೆಂಗಳೂರು ಕ್ಯಾಂಪಸ್ ಮತ್ತು ಸ್ಥಳಾಂತರ ನೆರವು',
          desc: 'ಬೆಂಗಳೂರಿಗೆ ಸಮಗ್ರ ಸ್ಥಳಾಂತರ ಪ್ಯಾಕೇಜ್, ಎರ್ಗಾನಾಮಿಕ್ ಕಚೇರಿ ಆಸನಗಳು, ಪೌಷ್ಟಿಕ ಆಹಾರ ಮತ್ತು ಹೈ-ಪರ್ಫಾರ್ಮೆನ್ಸ್ ಹಾರ್ಡ್‌ವೇರ್.',
        },
      ],
      spontaneousTitle: 'ನಿಮಗೆ ಸೂಕ್ತವಾದ ಹುದ್ದೆ ಕಾಣಿಸುತ್ತಿಲ್ಲವೇ?',
      spontaneousDesc: 'ನಾವು ಯಾವಾಗಲೂ ಪ್ರತಿಭಾವಂತ ಗಣನಾ ಭೌತವಿಜ್ಞಾನಿಗಳು, ಆಪ್ಟಿಕಲ್ ಸೆನ್ಸರ್ ವಿನ್ಯಾಸಕರು ಮತ್ತು ಲೋ-ಲೆವೆಲ್ ಫರ್ಮ್‌ವೇರ್ ಎಂಜಿನಿಯರ್‌ಗಳನ್ನು ಹುಡುಕುತ್ತಿರುತ್ತೇವೆ.',
      spontaneousButton: 'ಸಾಮಾನ್ಯ ತಾಂತ್ರಿಕ ವಿಚಾರಣೆ ಕಳುಹಿಸಿ',
      modal: {
        applyTitle: 'ಹುದ್ದೆಗೆ ಅರ್ಜಿ',
        roleLabel: 'ಅರ್ಜಿ ಸಲ್ಲಿಸುತ್ತಿರುವ ಹುದ್ದೆ:',
        responsibilitiesLabel: 'ಪ್ರಮುಖ ಜವಾಬ್ದಾರಿಗಳು:',
        qualificationLabel: 'ಅರ್ಹತೆ:',
        fullName: 'ಪೂರ್ಣ ಹೆಸರು',
        fullNamePlaceholder: 'ಉದಾ. ಅನನ್ಯ ರಾವ್',
        email: 'ಇಮೇಲ್ ವಿಳಾಸ',
        phone: 'ಫೋನ್ / WhatsApp (ಐಚ್ಛಿಕ)',
        portfolio: 'LinkedIn ಲಿಂಕ್',
        note: 'ಮೂಲತತ್ವಗಳಿಂದ ನೀವು ಪರಿಹರಿಸಿದ ಒಂದು ತಾಂತ್ರಿಕ ಸಮಸ್ಯೆಯ ಬಗ್ಗೆ ನಮಗೆ ತಿಳಿಸಿ...',
        submit: 'ಎಂಜಿನಿಯರಿಂಗ್ ಬೆಂಚ್‌ಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ',
        submitting: 'ಬೆಂಚ್‌ಗೆ ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ...',
        successTitle: 'ಅರ್ಜಿ ಸ್ವೀಕರಿಸಲಾಗಿದೆ',
        successMsg: 'ನಿಮ್ಮ ವಿವರಗಳನ್ನು ಬೆಂಗಳೂರಿನಲ್ಲಿರುವ ನಮ್ಮ ಎಂಜಿನಿಯರಿಂಗ್ ಡೆಸ್ಕ್‌ಗೆ ನೇರವಾಗಿ ಕಳುಹಿಸಲಾಗಿದೆ. 48 ಗಂಟೆಗಳ ಒಳಗೆ ಪರಿಶೀಲಿಸುತ್ತೇವೆ.',
        bookingRef: 'ಅರ್ಜಿ ಉಲ್ಲೇಖ · ',
        close: 'ಮುಗಿಯಿತು / ಮುಚ್ಚಿ',
      },
    },

    // ----------------------------------------------------
    // LEGAL & SECURITY PAGES (KANNADA HEADERS)
    // ----------------------------------------------------
    privacyPage: {
      backAria: 'ಹಿಂದಿನ ಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ',
      titleLine1: 'ಗೌಪ್ಯತಾ ನೀತಿ ಮತ್ತು',
      titleLine2: 'ಡೇಟಾ ಸಾರ್ವಭೌಮತ್ವ.',
      heroIntro: 'UandWe Labs ನಲ್ಲಿ ಗೌಪ್ಯತೆ ಎನ್ನುವುದು ಕೇವಲ ಕಾನೂನು ಅಂಶವಲ್ಲ, ಅದು ನಮ್ಮ ಎಂಜಿನಿಯರಿಂಗ್ ತತ್ವವಾಗಿದೆ. ಅನಾವಶ್ಯಕ ಕ್ಲೌಡ್ ಡೇಟಾ ಹರಿವು ಇಲ್ಲದೆ ವೈಯಕ್ತಿಕ ಗೌರವವನ್ನು ಕಾಪಾಡುವ ವ್ಯವಸ್ಥೆಗಳನ್ನು ನಾವು ವಿನ್ಯಾಸಗೊಳಿಸುತ್ತೇವೆ.',
      tocTitle: 'ಪರಿವಿಡಿ',
      contactLabel: 'ನೇರ ವಿಚಾರಣೆ',
      sections: [
        {
          id: 'principles',
          num: 'ವಿಭಾಗ 01',
          label: '1. ವಾಸ್ತುಶಿಲ್ಪದ ಮೂಲಕ ಗೌಪ್ಯತೆ',
          title: '1. ವಾಸ್ತುಶಿಲ್ಪದ ಮೂಲಕ ಗೌಪ್ಯತೆ',
          content: 'ಸ್ಥಳೀಯ ಸಾಧನವನ್ನು ಬಿಟ್ಟು ಹೊರಹೋಗದ ಡೇಟಾವನ್ನು ಎಂದಿಗೂ ದುರುಪಯೋಗಪಡಿಸಿಕೊಳ್ಳಲು ಸಾಧ್ಯವಿಲ್ಲ ಎಂಬ ಮೂಲ ತತ್ವದ ಮೇಲೆ UandWe Labs ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ. ನಮ್ಮ ವ್ಯವಹಾರ ಮಾದರಿಯು ಎಂಟರ್‌ಪ್ರೈಸ್ ಪರವಾನಗಿಗಳು ಮತ್ತು ಭೌತಿಕ ಸಾಧನ ನಿಯೋಜನೆಗಳ ಮೇಲೆ ಮಾತ್ರ ಅವಲಂಬಿತವಾಗಿದೆ.',
          bulletPoints: 'ಶೂನ್ಯ ಬಯೋಮೆಟ್ರಿಕ್ ಸಂಗ್ರಹಣೆ ಅಥವಾ ಜಾಹೀರಾತು ಟ್ರ್ಯಾಕಿಂಗ್.\nCAD ಮತ್ತು ಪರಿಸರ ಭೌತಶಾಸ್ತ್ರಕ್ಕಾಗಿ ಬ್ರೌಸರ್-ಮಟ್ಟದ WebGL ಸಿಮ್ಯುಲೇಶನ್.\nಭದ್ರತಾ ಮತ್ತು ಸಂಚಾರ ವ್ಯವಸ್ಥೆಗಳಿಗೆ ಸಂಪೂರ್ಣ ಏರ್-ಗ್ಯಾಪ್ಡ್ ಬೆಂಬಲ.',
        },
        {
          id: 'collection',
          num: 'ವಿಭಾಗ 02',
          label: '2. ನಾವು ಸಂಗ್ರಹಿಸುವ ಮಾಹಿತಿ',
          title: '2. ನಾವು ಸಂಗ್ರಹಿಸುವ ಮಾಹಿತಿ',
          content: 'ನಮ್ಮ ವೇದಿಕೆಯೊಂದಿಗೆ ಸಂವಹನ ನಡೆಸುವಾಗ ನೀವು ಸ್ವಯಂಪ್ರೇರಣೆಯಿಂದ ನೀಡುವ ಕನಿಷ್ಠ ತಾಂತ್ರಿಕ ಮತ್ತು ಸಂಪರ್ಕ ಮಾಹಿತಿಯನ್ನು ಮಾತ್ರ ನಾವು ಸಂಗ್ರಹಿಸುತ್ತೇವೆ:',
          bulletPoints: 'ಸಮಾಲೋಚನೆ ಮತ್ತು ವೇಳಾಪಟ್ಟಿ ವಿವರಗಳು: ಹೆಸರು, ವೃತ್ತಿಪರ ಇಮೇಲ್ ಮತ್ತು ಸ್ಟುಡಿಯೋ ಹೆಸರು.\nಉದ್ಯೋಗ ಅರ್ಜಿಗಳು: ಸಂಪರ್ಕ ವಿವರಗಳು, ಪೋರ್ಟ್‌ಫೋಲಿಯೋ ಲಿಂಕ್‌ಗಳು ಮತ್ತು ತಾಂತ್ರಿಕ ಟಿಪ್ಪಣಿಗಳು.\nತಾಂತ್ರಿಕ ಜರ್ನಲ್ ಚಂದಾದಾರಿಕೆ: ವೈಟ್‌ಪೇಪರ್‌ಗಳಿಗಾಗಿ ಇಮೇಲ್ ವಿಳಾಸ.',
        },
        {
          id: 'rights',
          num: 'ವಿಭಾಗ 03',
          label: '3. ಬಳಕೆದಾರರ ಹಕ್ಕುಗಳು ಮತ್ತು ಡೇಟಾ ಸ್ವಾತಂತ್ರ್ಯ',
          title: '3. ಬಳಕೆದಾರರ ಹಕ್ಕುಗಳು ಮತ್ತು ಡೇಟಾ ಸ್ವಾತಂತ್ರ್ಯ',
          content: 'ನೀವು ಎಲ್ಲೇ ಇದ್ದರೂ, ನಿಮ್ಮ ಮಾಹಿತಿಯ ಮೇಲೆ ನಿಮಗೆ ಸಂಪೂರ್ಣ ಅಧಿಕಾರವಿದೆ:',
          bulletPoints: 'ಸಂಪೂರ್ಣ ಅಳಿಸುವಿಕೆಯ ಹಕ್ಕು: ಯಾವುದೇ ಸಮಯದಲ್ಲಿ ನಿಮ್ಮ ಬುಕಿಂಗ್ ಮತ್ತು ಖಾತೆ ವಿವರಗಳನ್ನು ಅಳಿಸಲು ವಿನಂತಿಸಬಹುದು.\nಡೇಟಾ ಪೋರ್ಟಬಿಲಿಟಿ ಹಕ್ಕು: ಸಿಮ್ಯುಲೇಶನ್ ಫಲಿತಾಂಶಗಳು ಮತ್ತು ಲಾಗ್‌ಗಳನ್ನು ತೆರೆದ JSON/CSV ರೂಪದಲ್ಲಿ ಡೌನ್‌ಲೋಡ್ ಮಾಡಬಹುದು.',
        },
        {
          id: 'compliance',
          num: 'ವಿಭಾಗ 04',
          label: '4. ನಿಯಮಾವಳಿ ಅನುಸರಣೆ (DPDP & GDPR)',
          title: '4. ನಿಯಮಾವಳಿ ಅನುಸರಣೆ (DPDP & GDPR)',
          content: 'UandWe Labs ಭಾರತದ ಡಿಜಿಟಲ್ ವೈಯಕ್ತಿಕ ಡೇಟಾ ಸಂರಕ್ಷಣಾ ಕಾಯ್ದೆ (DPDP Act 2023), EU GDPR ಮತ್ತು CCPA ನಿಯಮಗಳನ್ನು ಪಾಲಿಸುತ್ತದೆ. ಎಲ್ಲಾ ಡೇಟಾ TLS 1.3 ಮತ್ತು AES-256 GCM ಮೂಲಕ ಎನ್‌ಕ್ರಿಪ್ಟ್ ಆಗಿದೆ.',
        },
        {
          id: 'contact',
          num: 'ವಿಭಾಗ 05',
          label: '5. ಡೇಟಾ ಸಂರಕ್ಷಣಾ ಅಧಿಕಾರಿ',
          title: '5. ಡೇಟಾ ಸಂರಕ್ಷಣಾ ಅಧಿಕಾರಿ ಮತ್ತು ವಿಚಾರಣೆಗಳು',
          content: 'ಗೌಪ್ಯತೆ ವಿಚಾರಣೆಗಳು, ಆಡಿಟ್‌ಗಳು ಅಥವಾ ಡೇಟಾ ಅಳಿಸುವಿಕೆ ವಿನಂತಿಗಳಿಗಾಗಿ ನಮ್ಮ ಎಂಜಿನಿಯರಿಂಗ್ ಡೆಸ್ಕ್ ಅನ್ನು ಸಂಪರ್ಕಿಸಿ:',
          contactEmail: 'privacy@uandwelabs.com',
        },
      ],
    },

    termsPage: {
      titleLine1: 'ಸೇವಾ ನಿಯಮಗಳು',
      titleLine2: 'ಮತ್ತು ಎಂಟರ್‌ಪ್ರೈಸ್ ಒಪ್ಪಂದ.',
      heroIntro: 'ಈ ಸೇವಾ ನಿಯಮಗಳು UandWe Labs Private Limited ಒದಗಿಸುವ ಎಂಟರ್‌ಪ್ರೈಸ್ ಪ್ರವೇಶ, ಗಣಿತೀಯ ಸಿಮ್ಯುಲೇಶನ್ ಎಂಜಿನ್, ಹಾರ್ಡ್‌ವೇರ್ ಕಿಟ್‌ಗಳು ಮತ್ತು ಎಡ್ಜ್ ಭೌತಿಕ AI ನೋಡ್‌ಗಳಿಗೆ ಅನ್ವಯವಾಗುತ್ತವೆ.',
      tocTitle: 'ಒಪ್ಪಂದದ ವಿಭಾಗಗಳು',
      contactLabel: 'ಕಾನೂನು ಅನುಸರಣೆ ಡೆಸ್ಕ್',
      deskDesc: 'ಮಾಸ್ಟರ್ ಎಂಟರ್‌ಪ್ರೈಸ್ ಒಪ್ಪಂದಗಳು (MSA) ಅಥವಾ ಕಸ್ಟಮ್ ಹಾರ್ಡ್‌ವೇರ್ SLA ಕುರಿತು ಪ್ರಶ್ನೆಗಳಿಗಾಗಿ:',
    },

    securityPage: {
      badge: 'ಮೂಲಸೌಕರ್ಯ ಮತ್ತು ಪ್ರೋಟೋಕಾಲ್ ಭದ್ರತೆ · 2026',
      titleLine1: 'ಭದ್ರತೆ ಮತ್ತು',
      titleLine2: 'ವ್ಯವಸ್ಥೆಯ ದೃಢೀಕರಣ.',
      heroIntro: 'ಸಾರ್ವಭೌಮ ಎಡ್ಜ್ ಸಿಲಿಕಾನ್, ಏರ್-ಗ್ಯಾಪ್ಡ್ ಕ್ರಿಪ್ಟೋಗ್ರಾಫಿಕ್ ಪರಿಶೀಲನೆ ಮತ್ತು ಶೂನ್ಯ-ನಂಬಿಕೆ (zero-trust) ಎಂಜಿನಿಯರಿಂಗ್ ಮಾನದಂಡಗಳ ಮೂಲಕ UandWe Labs ಭೌತಿಕ ಮೂಲಸೌಕರ್ಯ ಮತ್ತು ಸಹಾಯಕ ಹಾರ್ಡ್‌ವೇರ್ ಅನ್ನು ರಕ್ಷಿಸುತ್ತದೆ.',
      tocTitle: 'ಭದ್ರತಾ ವಿಷಯಗಳು',
    },
  },
}

