export const site = {
  brand: {
    name: "NorthKing",
    descriptor: "software",
    mark: "n.",
    email: "hello@northking.software",
    phone: "+1 (415) 555-0148",
    phoneLink: "+14155550148",
    location: ["San Francisco, CA", "Working everywhere"],
    founded: "2018",
    copyrightYear: "2026",
  },
  metadata: {
    title: "Northking Software — Digital products built for what’s next",
    description:
      "Northking partners with ambitious teams to design, build, and scale digital products, cloud platforms, and AI-powered software.",
    pages: {
      home: {
        title: "Northking Software — Digital products built for what’s next",
        description:
          "We help ambitious teams design, build, and scale digital products that solve real problems.",
      },
      services: {
        title: "Services — Northking Software",
        description:
          "Product engineering, practical AI, and cloud modernization from Northking Software.",
      },
      work: {
        title: "Work — Northking Software",
        description: "Explore software products and platforms built with Northking Software.",
      },
      about: {
        title: "About — Northking Software",
        description: "Learn about the people, values, and approach behind Northking Software.",
      },
      team: {
        title: "Team — Northking Software",
        description:
          "Meet Northking Software's product-minded designers, engineers, and leaders.",
      },
      contact: {
        title: "Contact — Northking Software",
        description:
          "Tell Northking Software what you're building and start a conversation.",
      },
    },
  },
  navigation: {
    announcement: "Thoughtful software. Built for what’s next.",
    announcementLink: "Let’s talk",
    primaryAction: "Start a project",
    mainAriaLabel: "Main navigation",
    footerAriaLabel: "Footer navigation",
    links: [
      { href: "/work", label: "Work" },
      { href: "/services", label: "Services" },
      { href: "/about", label: "About" },
      { href: "/team", label: "Team" },
    ],
    footerLinks: [
      { href: "/work", label: "Work" },
      { href: "/services", label: "Services" },
      { href: "/about", label: "About" },
      { href: "/team", label: "Team" },
      { href: "/contact", label: "Contact" },
    ],
    socialLinks: [
      { name: "LinkedIn", href: "https://www.linkedin.com", icon: "linkedin" },
      { name: "GitHub", href: "https://github.com", icon: "github" },
      { name: "X", href: "https://x.com", icon: "x" },
    ] as const,
  },
  footer: {
    eyebrow: "Have a good problem to solve?",
    headline: "Let’s make something matter.",
    description: "Tell us what you’re working on.",
    action: "Start a conversation",
  },
  home: {
    hero: {
      eyebrow: "Independent software company",
      establishedLabel: "Est.",
      headline: ["Big ideas.", "Built into"],
      highlightedHeadline: "better software.",
      description:
        "We help ambitious teams design, build, and scale digital products that solve real problems—and move business forward.",
      primaryAction: "Let’s build something",
      secondaryAction: "Explore our work",
      image: "photo-1521737711867-e3b97375f902",
      imageAlt: "Software team collaborating on a digital product",
      cardImage: "photo-1522071820081-009f0129c71c",
      cardImageAlt: "Software team collaborating around a laptop",
      cardMetric: "01 → ∞",
      cardCaption: "From first idea to what’s next.",
      cardBadge: "Made for real life",
    },
    stats: [
      { value: "24", label: "curious people" },
      { value: "40+", label: "products shipped" },
      { value: "12", label: "countries reached" },
      { value: "4.9/5", label: "partner rating" },
    ],
    regionsSection: {
      eyebrow: "Work without borders",
      headline: ["One team.", "Multiple regions."],
      description:
        "We collaborate with teams across the globe, bringing the same thoughtful product thinking and engineering craft to every partnership.",
      reachLabel: "Our work reaches",
      regions: ["Americas", "Europe & Middle East", "Asia Pacific"],
      countriesReached: "12 countries reached",
    },
    technology: {
      label: "Technology we work with",
      names: ["REACT", "NODE.JS", "PYTHON", "AWS", "AZURE", "OPENAI"],
    },
    technologySection: {
      eyebrow: "Tools for the job",
      headline: ["Practical technology.", "Chosen with purpose."],
      description:
        "We select tools to fit your product, your team, and the problem at hand—not the other way around.",
      groups: [
        {
          name: "Product engineering",
          description: "Modern foundations for dependable web products and services.",
          tools: ["React", "Node.js", "Python"],
        },
        {
          name: "Cloud platforms",
          description: "Scalable infrastructure designed around your needs.",
          tools: ["AWS", "Azure"],
        },
        {
          name: "AI & automation",
          description: "Useful intelligence that fits naturally into your workflows.",
          tools: ["OpenAI", "Workflow automation"],
        },
      ],
    },
    servicesSection: {
      eyebrow: "What we do",
      headline: ["From first sketch", "to the next million users."],
      action: "Explore all services",
    },
    agileSection: {
      eyebrow: "How we work",
      headline: ["Agile by nature.", "Focused on progress."],
      description:
        "We work in short, collaborative cycles—adapting to what we learn and keeping you involved at every step.",
      phases: [
        {
          number: "01",
          title: "Discover",
          description: "Understand your users, goals, and the problem worth solving.",
        },
        {
          number: "02",
          title: "Prioritize",
          description: "Choose the most valuable work and make trade-offs together.",
        },
        {
          number: "03",
          title: "Plan",
          description: "Set a clear sprint goal and agree on a manageable next step.",
        },
        {
          number: "04",
          title: "Build",
          description: "Create and test useful increments with regular team feedback.",
        },
        {
          number: "05",
          title: "Review",
          description: "Share working software, gather feedback, and check what’s landing.",
        },
        {
          number: "06",
          title: "Improve",
          description: "Reflect, adapt the plan, and carry what we learned into the next cycle.",
        },
      ],
    },
    whyChooseUsSection: {
      eyebrow: "Why Northking",
      headline: ["A partner, not", "just a provider."],
      description:
        "We bring clear thinking, experienced people, and a genuine stake in the outcome of every product we build.",
      reasons: [
        {
          number: "01",
          title: "Senior, hands-on teams",
          description:
            "Work directly with experienced designers and engineers who take ownership from first conversation to launch.",
        },
        {
          number: "02",
          title: "Built around your goals",
          description:
            "We start with the problem, shape a practical plan, and focus effort on outcomes that matter to your business.",
        },
        {
          number: "03",
          title: "Progress you can see",
          description:
            "Frequent updates, working software, and open conversations keep you involved and in control.",
        },
        {
          number: "04",
          title: "Ready to adapt",
          description:
            "Our collaborative Agile approach makes it easier to respond to feedback and changing priorities.",
        },
      ],
    },
    partnershipSection: {
      eyebrow: "Better, together",
      headline: ["Your team in the room.", "Your goals in focus."],
      description:
        "We make collaboration part of the work: shared decisions, open communication, and a steady feedback loop from kickoff through launch.",
      principles: [
        {
          title: "Work in the open",
          description: "See progress, raise questions, and make decisions together as the work takes shape.",
        },
        {
          title: "Share ownership",
          description: "Your expertise and our craft meet in one team, aligned around the outcome.",
        },
        {
          title: "Keep learning",
          description: "Regular feedback helps us adjust early and keep moving in the right direction.",
        },
      ],
      action: "Let’s work together",
    },
    partnerVoicesSection: {
      eyebrow: "The right kind of partnership",
      headline: "Good work is built on trust.",
      description:
        "Clear communication. Shared ownership. A team that cares about what happens after launch.",
      note: "We’ll share client testimonials here when approved quotes are available.",
    },
    faqSection: {
      eyebrow: "A few helpful answers",
      headline: "Good questions, straight answers.",
      questions: [
        {
          question: "What kinds of projects do you take on?",
          answer:
            "We design and build digital products, apply practical AI and automation, and modernize cloud platforms. We’ll first learn about your goals and help determine whether we’re the right fit.",
        },
        {
          question: "How does working with your team begin?",
          answer:
            "We start with a conversation about your users, goals, and constraints. From there, we agree on a practical next step, the right team, and a clear way to work together.",
        },
        {
          question: "Will we be involved during the project?",
          answer:
            "Yes. We work collaboratively, share progress regularly, and invite feedback throughout the project so decisions stay visible and the work stays aligned.",
        },
        {
          question: "Can you work with our existing team?",
          answer:
            "Yes. We can partner closely with your in-house team, complement existing skills, and adapt our collaboration to your tools and ways of working.",
        },
      ],
    },
    workSection: {
      eyebrow: "Selected work",
      headline: "Built with purpose.",
      action: "See all projects",
    },
    aboutSection: {
      eyebrow: "A different kind of tech partner",
      headline: ["Good people.", "Serious craft."],
      description:
        "Senior teams that think with you, build alongside you, and care about what happens after launch.",
      aboutAction: "Get to know us",
      teamAction: "Meet our team",
      image: "photo-1524758631624-e2822e304c36",
      imageAlt: "Northking teammates working together in a creative studio",
    },
    contactSection: {
      eyebrow: "Your next chapter starts here",
      headline: "Ready to build what’s next?",
      action: "Let’s talk",
    },
  },
  servicesPage: {
    hero: {
      eyebrow: "What we do",
      headline: ["The right people", "for the right"],
      highlightedHeadline: "problem.",
      description:
        "We bring product thinking and engineering craft together to make software that earns its place in the world.",
      action: "Talk through a challenge",
    },
    processSection: {
      eyebrow: "How we work",
      headline: ["Clear steps.", "No mystery handoffs."],
      description:
        "The process stays collaborative and visible. You’ll know what’s happening, why it matters, and what comes next.",
    },
    process: [
      {
        number: "01",
        title: "Discover",
        description:
          "We get close to your users, goals, constraints, and the problem worth solving.",
      },
      {
        number: "02",
        title: "Shape",
        description:
          "We align on the right product, map a clear plan, and get the first version in motion.",
      },
      {
        number: "03",
        title: "Build",
        description:
          "A senior cross-functional team ships in small, useful increments—with you in the loop.",
      },
      {
        number: "04",
        title: "Grow",
        description:
          "We learn from real usage, strengthen what works, and help your product keep evolving.",
      },
    ],
    closing: {
      eyebrow: "Have a challenge in mind?",
      headline: "Let’s make the hard thing feel possible.",
      action: "Start a conversation",
    },
  },
  services: [
    {
      number: "01",
      title: "Product engineering",
      description:
        "From first prototype to platform scale, we build dependable products people love using.",
      tags: ["Web apps", "Mobile", "SaaS"],
    },
    {
      number: "02",
      title: "AI & automation",
      description:
        "Put practical AI to work: streamline operations, surface useful insights, and give your team time back.",
      tags: ["Generative AI", "Workflows", "Data"],
    },
    {
      number: "03",
      title: "Cloud & modernization",
      description:
        "Modernize legacy systems and move to a secure, scalable cloud foundation—without losing momentum.",
      tags: ["Cloud", "Platform", "Integrations"],
    },
  ],
  workPage: {
    hero: {
      eyebrow: "Selected work · 2022—2026",
      headline: ["Real people.", "Real"],
      highlightedHeadline: "progress.",
      description:
        "We partner with ambitious teams to untangle hard problems and ship software that changes how work gets done.",
    },
    closing: {
      eyebrow: "Your project could be next",
      headline: "Let’s solve something meaningful.",
      action: "Work with us",
    },
  },
  projects: [
    {
      name: "Meridian Health",
      type: "Digital health · Product engineering",
      result: "A simpler way to get care",
      image: "photo-1576091160399-112ba8d25d1d",
      alt: "Healthcare professional reviewing information on a tablet",
      color: "#dcebe2",
      label: "Care, connected.",
      metric: "42%",
      metricLabel: "less time to book care",
      description:
        "We partnered with Meridian to turn a fragmented patient journey into one calm, connected digital experience—from discovery to follow-up.",
    },
    {
      name: "Parcel",
      type: "Logistics · Cloud & data",
      result: "Less friction. Faster fulfillment.",
      image: "photo-1586528116311-ad8dd3c8310d",
      alt: "Packages being prepared for delivery",
      color: "#e7e3d7",
      label: "Every delivery, on track.",
      metric: "3.1×",
      metricLabel: "faster dispatch planning",
      description:
        "A real-time operations platform gives Parcel teams a clear view of every shipment and the confidence to keep things moving.",
    },
    {
      name: "Goodwell",
      type: "Climate technology · AI & automation",
      result: "Better data for a greener grid",
      image: "photo-1473341304170-971dccb5ac1e",
      alt: "Wind turbines generating renewable energy",
      color: "#dbe7d5",
      label: "Power a better tomorrow.",
      metric: "18k",
      metricLabel: "hours of data analyzed daily",
      description:
        "We helped Goodwell connect energy data and forecasting tools, making it easier to spot patterns and balance a changing grid.",
    },
  ],
  aboutPage: {
    hero: {
      eyebrow: "A little about us",
      headline: "We believe better software makes room for",
      highlightedHeadline: "better things.",
      description:
        "Northking is an independent software company built around a simple idea: technology should move people and businesses forward.",
      image: "photo-1524758631624-e2822e304c36",
      imageAlt: "A collaborative team meeting in a bright studio",
    },
    story: {
      eyebrow: "Our point of view",
      headline: "Your product team, without the guesswork.",
      paragraphs: [
        "We started Northking in 2018 after seeing too many good ideas get lost between strategy decks and software that didn’t quite work. We wanted to bring product thinking and engineering craft under one roof.",
        "Today, our designers, engineers, and product leaders work alongside teams from early discovery through launch and long-term growth. We keep teams senior, communication open, and progress tangible.",
        "We’re independent by choice, collaborative by nature, and happiest when the thing we build keeps making life better long after handoff.",
      ],
    },
    valuesSection: {
      eyebrow: "What guides us",
      headline: "A few things we believe.",
    },
    values: [
      {
        title: "Stay curious",
        description:
          "Ask one more question. Listen before we prescribe. The best solutions start with understanding.",
      },
      {
        title: "Make it matter",
        description:
          "We care about outcomes, not output. Good technology should make something meaningfully better.",
      },
      {
        title: "Build together",
        description:
          "We bring clients into the process early and keep the work clear, collaborative, and human.",
      },
    ],
    teamSection: {
      eyebrow: "The people behind the pixels",
      headline: ["Good people.", "Serious craft."],
      description:
        "A close-knit, curious crew that brings care and craft to every collaboration.",
      action: "Meet the team",
      image: "photo-1521737711867-e3b97375f902",
      imageAlt: "A team collaborating around a table",
    },
  },
  teamPage: {
    hero: {
      eyebrow: "Meet the team",
      headline: ["Curious minds.", "Kind humans."],
      description:
        "We’re a small, senior team of builders who think deeply, work openly, and care a lot about what we put into the world.",
    },
    departmentsSection: {
      eyebrow: "Our people",
      headline: "Different disciplines. One team.",
      departments: [
        {
          name: "Leadership",
          description: "Setting direction and building a thoughtful, dependable company.",
        },
        {
          name: "Product",
          description: "Connecting customer needs, product strategy, and clear priorities.",
        },
        {
          name: "Design",
          description: "Making complex ideas clear, useful, and enjoyable to use.",
        },
        {
          name: "Engineering",
          description: "Turning ambitious ideas into dependable digital products.",
        },
        {
          name: "Delivery & partnerships",
          description: "Keeping teams aligned and making collaboration work smoothly.",
        },
      ],
    },
    approach: {
      eyebrow: "How we show up",
      headline: ["Small teams.", "All in."],
      description:
        "You work directly with the people doing the work. Our team stays intentionally close, sharing progress early and solving problems together.",
      action: "Meet us over a project",
    },
  },
  team: [
    {
      name: "Alex Morgan",
      role: "Co-founder · CEO",
      department: "Leadership",
      image: "photo-1560250097-0b93528c311a",
      socials: { linkedin: "https://www.linkedin.com", x: "https://x.com" },
    },
    {
      name: "Priya Shah",
      role: "Co-founder · CTO",
      department: "Leadership",
      image: "photo-1580489944761-15a19d654956",
      socials: { linkedin: "https://www.linkedin.com", github: "https://github.com" },
    },
    {
      name: "Jordan Lee",
      role: "VP of Product",
      department: "Product",
      image: "photo-1500648767791-00dcc994a43e",
      socials: { linkedin: "https://www.linkedin.com", x: "https://x.com" },
    },
    {
      name: "Taylor Brooks",
      role: "Product Manager",
      department: "Product",
      image: "photo-1506794778202-cad84cf45f1d",
      socials: { linkedin: "https://www.linkedin.com", x: "https://x.com" },
    },
    {
      name: "Morgan Chen",
      role: "Product Designer",
      department: "Design",
      image: "photo-1531123897727-8f129e1688ce",
      socials: { linkedin: "https://www.linkedin.com", x: "https://x.com" },
    },
    {
      name: "Jamie Patel",
      role: "UX Researcher",
      department: "Design",
      image: "photo-1508214751196-bcfd4ca60f91",
      socials: { linkedin: "https://www.linkedin.com", x: "https://x.com" },
    },
    {
      name: "Morgan Chen",
      role: "Product Designer",
      department: "Design",
      image: "photo-1531123897727-8f129e1688ce",
      socials: { linkedin: "https://www.linkedin.com", x: "https://x.com" },
    },
    {
      name: "Jamie Patel",
      role: "UX Researcher",
      department: "Design",
      image: "photo-1508214751196-bcfd4ca60f91",
      socials: { linkedin: "https://www.linkedin.com", x: "https://x.com" },
    },
    {
      name: "Morgan Chen",
      role: "Product Designer",
      department: "Design",
      image: "photo-1531123897727-8f129e1688ce",
      socials: { linkedin: "https://www.linkedin.com", x: "https://x.com" },
    },
    {
      name: "Jamie Patel",
      role: "UX Researcher",
      department: "Design",
      image: "photo-1508214751196-bcfd4ca60f91",
      socials: { linkedin: "https://www.linkedin.com", x: "https://x.com" },
    },
    {
      name: "Sam Rivera",
      role: "Head of Engineering",
      department: "Engineering",
      image: "photo-1534528741775-53994a69daeb",
      socials: { linkedin: "https://www.linkedin.com", github: "https://github.com" },
    },
    {
      name: "Casey Nguyen",
      role: "Software Engineer",
      department: "Engineering",
      image: "photo-1507003211169-0a1dd7228f2d",
      socials: { linkedin: "https://www.linkedin.com", github: "https://github.com" },
    },
    {
      name: "Riley Foster",
      role: "Cloud Engineer",
      department: "Engineering",
      image: "photo-1504593811423-6dd665756598",
      socials: { linkedin: "https://www.linkedin.com", github: "https://github.com" },
    },
    {
      name: "Avery Kim",
      role: "Delivery Lead",
      department: "Delivery & partnerships",
      image: "photo-1544005313-94ddf0286df2",
      socials: { linkedin: "https://www.linkedin.com", x: "https://x.com" },
    },
    {
      name: "Cameron Ellis",
      role: "Client Partner",
      department: "Delivery & partnerships",
      image: "photo-1507591064344-4c6ce005b128",
      socials: { linkedin: "https://www.linkedin.com", x: "https://x.com" },
    },
  ],
  contactPage: {
    hero: {
      eyebrow: "Contact Northking",
      headline: "Let’s make your next move a",
      highlightedHeadline: "good one.",
      description:
        "Share the challenge, the idea, or the thing you can’t stop thinking about. We’ll take it from there.",
    },
    contactDetails: {
      eyebrow: "Start a conversation",
      locationLabel: "Based in",
      responseLabel: "Good to know",
      responseDescription:
        "A real person reads every note. We usually reply within two business days.",
    },
    form: {
      title: "Tell us a little about it.",
      description:
        "Share a few details below and we’ll follow up within two business days.",
      nameLabel: "Your name",
      namePlaceholder: "Taylor Morgan",
      emailLabel: "Work email",
      emailPlaceholder: "taylor@company.com",
      topicLabel: "What can we help with?",
      topicPlaceholder: "Choose a topic",
      topics: [
        "Product engineering",
        "AI & automation",
        "Cloud modernization",
        "Something else",
      ],
      messageLabel: "A bit about your project",
      messagePlaceholder: "What are you hoping to make possible?",
      submit: "Send message",
    },
    closing: {
      title: "Not quite ready to reach out?",
      beforeWorkLink: "Take a look at",
      servicesLink: "what we do",
      connector: "or explore",
      workLink: "our work",
      afterWorkLink: "first.",
    },
  },
  imageSettings: {
    baseUrl: "https://images.unsplash.com/",
    width: 1000,
    quality: 85,
  },
} as const;

export const photoUrl = (id: string, width: number = site.imageSettings.width) =>
  `${site.imageSettings.baseUrl}${id}?auto=format&fit=crop&w=${width}&q=${site.imageSettings.quality}`;
