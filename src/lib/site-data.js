export const COMPANY = {
  name: "Datagenix",
  legalName: "DatagenixAI LLP",
  email: "info@datagenix.in",
  altEmail: "contact@datagenixai.com",
  phone: "+91 73852 56569",
  phoneHref: "tel:+917385256569",
  hours: "Mon – Sat, 9 AM – 7 PM IST",
  website: "www.datagenix.in",
  websiteHref: "https://www.datagenix.in",
  location: "Sangli, Maharashtra, India",
};

/** Add the real profile URL to show an icon in the footer; empty entries are hidden. */
export const SOCIAL_LINKS = [
  { label: "LinkedIn", icon: "linkedin", href: "" },
  { label: "Instagram", icon: "instagram", href: "" },
  { label: "X", icon: "x", href: "" },
  { label: "YouTube", icon: "youtube", href: "" },
];

export const STATS = [
  { value: "12+", label: "Years of R&D experience", detail: "Electronics, embedded systems, IoT and AI" },
  { value: "500+", label: "Businesses impacted", detail: "Across manufacturing, services and institutions" },
  { value: "6", label: "Awards & media features", detail: "Including AI in Media Hackathon, Pune" },
];

export const SERVICES = [
  {
    id: "ai-ml",
    icon: "sparkles",
    title: "AI & Machine Learning",
    summary:
      "Custom AI ecosystems — from strategy to deployment — that convert operations into intelligent, automated workflows.",
    tagline: "Convert operations into intelligent, automated workflows",
    description:
      "We design customised AI-driven ecosystems tailored to your business needs, from strategy through full deployment, so decisions are faster and execution costs less.",
    features: [
      "AI agents for business operations and customer interaction",
      "AI automation to eliminate repetitive tasks",
      "AI workflows for seamless process integration",
      "Faster execution, reduced costs and improved productivity",
    ],
  },
  {
    id: "custom-software",
    icon: "code",
    title: "Custom Software Development",
    summary:
      "Business systems built around your processes, including AI-enabled ERP and CRM platforms.",
    tagline: "Streamline operations. Strengthen customer relationships.",
    description:
      "We implement and customise business software — including ERP and CRM systems enhanced with AI — so every department works from the same accurate, real-time picture.",
    features: [
      "Business process management across departments",
      "Workflow automation and real-time reporting",
      "Lead and customer lifecycle management",
      "Customer insights and personalisation using AI",
    ],
  },
  {
    id: "web-mobile",
    icon: "smartphone",
    title: "Web & Mobile Application Development",
    summary:
      "Digital platforms and e-commerce experiences designed to engage customers and scale with your business.",
    tagline: "Digital platforms that help businesses scale efficiently",
    description:
      "We design and develop smart digital platforms — from custom e-commerce websites to customer engagement tools — that improve customer experience and support growth.",
    features: [
      "Custom e-commerce website development",
      "Customer engagement and personalisation systems",
      "AI-driven data analysis built into the platform",
      "Scalable digital tools for business growth",
    ],
  },
  {
    id: "iot-embedded",
    icon: "cpu",
    title: "IoT & Embedded Systems",
    summary:
      "End-to-end smart product development — circuit design, firmware, edge AI, connectivity and manufacturing support.",
    tagline: "Build smart, connected and intelligent products — end to end",
    description:
      "We provide complete AI-powered embedded and IoT product development, from circuit design all the way to bulk manufacturing.",
    features: [
      "Circuit design, PCB development and firmware",
      "AI integration on edge devices",
      "IoT connectivity and cloud integration",
      "Prototyping, testing and product validation",
      "Bulk manufacturing support",
    ],
  },
  {
    id: "automation",
    icon: "workflow",
    title: "Business Automation",
    summary:
      "AI agents that run customer interactions and internal workflows 24×7, without manual dependency.",
    tagline: "24×7 intelligent execution without manual dependency",
    description:
      "We develop AI agents capable of handling business processes, customer interactions and internal operations autonomously.",
    features: [
      "Handling customer queries and lead interactions",
      "Automating follow-ups and engagement",
      "Managing internal workflows and operations",
      "Processing and organising business data",
    ],
  },
  {
    id: "data-analytics",
    icon: "chart",
    title: "Data Analytics & Intelligence",
    summary:
      "Dashboards, pipelines and predictive analytics that turn raw data into decisions leaders can act on.",
    tagline: "Transform raw data into actionable business insights",
    description:
      "We help businesses use their data for smarter decisions — with interactive dashboards, predictive analytics and AI-driven business intelligence.",
    features: [
      "Advanced data analytics and pipeline design",
      "Interactive dashboards and reporting",
      "Predictive analytics using AI",
      "Data-driven strategies and measurable growth",
    ],
  },
  {
    id: "digital-transformation",
    icon: "layers",
    title: "Digital Transformation",
    summary:
      "A practical path from manual processes to connected, AI-enabled operations — integrated with the systems you already run.",
    tagline: "From strategy to full deployment",
    description:
      "We bring AI, software and automation into everyday operations — planned around your business, integrated with existing systems and built to scale.",
    features: [
      "Customised AI-driven ecosystems from strategy to deployment",
      "Integration with existing business systems",
      "Workflow optimisation across teams",
      "Scalable and customisable solutions",
    ],
  },
  {
    id: "smart-technology",
    icon: "radar",
    title: "Smart Technology Solutions",
    summary:
      "Intelligent machines and connected systems for agriculture, industry, retail and service businesses.",
    tagline: "Intelligent systems for the physical world",
    description:
      "We engineer AI + IoT systems that bring intelligence into physical operations — from fields and factories to retail and service locations.",
    features: [
      "Autonomous agriculture robotics",
      "Predictive maintenance for industrial assets",
      "Smart vending and automated retail",
      "Automated vehicle washing systems",
    ],
  },
];

export const TRAINING_CAPABILITY = {
  title: "Institutional & Corporate Capability Building",
  body: "Our team has delivered national-level and online Faculty Development Programs, including an FDP on applications of AI & ML in Electrical Engineering with the AMIEE Association. We bring the same applied expertise to organisations adopting AI.",
};

export const PRODUCTS = [
  {
    id: "agri-robot",
    industry: "Agriculture",
    tag: "AI + IoT",
    name: "AI-Powered Autonomous Agriculture Robot",
    shortName: "Agriculture Robot",
    tagline: "Smart farming powered by AI and IoT",
    description:
      "An intelligent autonomous robot designed to monitor, analyse and optimise crop health in real time.",
    outcomes:
      "Increased crop yield and quality, reduced resource wastage (water, chemicals) and data-driven decision-making for farmers.",
    capabilities: [
      "Crop scanning using sensors and vision systems",
      "Disease detection and crop growth monitoring",
      "AI-based recommendations for irrigation, fertilisers and pesticides",
      "Integration with weather stations for predictive insights",
      "Autonomous navigation across fields",
      "Targeted pesticide spraying when required",
    ],
    images: ["/Images/HeroSec/Agri/3.jpg", "/Images/HeroSec/Agri/1.jpg"],
  },
  {
    id: "predictive-maintenance",
    industry: "Industrial",
    tag: "Industrial AI",
    name: "Predictive Maintenance System for Industrial Assets",
    shortName: "Predictive Maintenance",
    tagline: "Prevent failures before they happen",
    description:
      "A robust AI + IoT solution for monitoring and predicting failures in high-value industrial assets such as transformers and generators.",
    outcomes:
      "Reduced downtime and unexpected failures, longer asset lifespan and cost savings through planned maintenance.",
    capabilities: [
      "Real-time sensor data acquisition (temperature, vibration, load)",
      "Machine learning-based anomaly detection",
      "Failure prediction and early warning alerts",
      "Intelligent load-shifting recommendations",
      "Maintenance scheduling optimisation",
    ],
    images: [
      "/Images/Products/predictive-maintenance/control-room-monitoring.jpg",
      "/Images/Products/predictive-maintenance/analytics-dashboard.jpg",
    ],
  },
  {
    id: "smart-vending",
    industry: "Retail",
    tag: "Automation",
    name: "Smart Product Vending Machines",
    shortName: "Smart Vending Machines",
    tagline: "24×7 automated retail with intelligence and convenience",
    description:
      "AI-powered vending machines designed for fully automated product dispensing, suitable for a wide range of locations and use cases.",
    outcomes:
      "Reduced manpower requirements, continuous revenue generation and smart inventory and sales optimisation.",
    capabilities: [
      "24/7 autonomous operation",
      "Touchscreen-based product selection interface",
      "Secure digital payments (UPI, cards, wallets)",
      "Inventory monitoring and smart restocking alerts",
      "AI-based demand insights and sales analytics",
      "Remote monitoring and control",
    ],
    images: [
      "/Images/Products/smart-vending/protein-shake-vending.jpg",
      "/Images/Products/smart-vending/office-vending-coffee.jpg",
    ],
  },
  {
    id: "business-automation",
    industry: "Enterprise",
    tag: "Business AI",
    name: "AI-Powered Business Automation & E-Commerce Solutions",
    shortName: "Business Automation & E-Commerce",
    tagline: "Transform businesses with AI-driven intelligence",
    description:
      "Smart digital platforms and automation systems that help businesses scale efficiently.",
    outcomes:
      "Improved operational efficiency, better customer experience and increased revenue through data-driven decisions.",
    capabilities: [
      "Custom e-commerce website development",
      "AI-driven data analysis and business intelligence",
      "Workflow automation using AI agents",
      "Customer engagement and personalisation systems",
      "Scalable digital tools for business growth",
    ],
    images: [
      "/Images/Products/business-automation/ai-chatbot-ecommerce.jpg",
      "/Images/Products/business-automation/ecommerce-laptop-cart.jpg",
    ],
  },
  {
    id: "ai-agents",
    industry: "Automation",
    tag: "AI Systems",
    name: "AI Agents & Automation Systems",
    shortName: "AI Agents & Automation",
    tagline: "Automate workflows. Multiply productivity.",
    description:
      "AI agents and automation systems that handle repetitive and decision-based tasks for individuals and organisations.",
    outcomes: "Reduced manual workload, faster operations and enhanced productivity.",
    capabilities: [
      "Intelligent task automation",
      "Conversational AI agents",
      "Workflow optimisation",
      "Integration with business systems",
      "Scalable and customisable solutions",
    ],
    images: [
      "/Images/Products/ai-agents/agent-workflow.jpg",
      "/Images/Products/ai-agents/colorful-robot-team.jpg",
    ],
    imageFit: "contain",
  },
  {
    id: "vehicle-wash",
    industry: "Automation",
    tag: "Automation",
    name: "Fully Automated Car & Bike Washing System",
    shortName: "Automated Vehicle Washing",
    tagline: "Fast, efficient and economical vehicle cleaning",
    description:
      "An automation-driven system that delivers high-speed vehicle washing with minimal human intervention.",
    outcomes:
      "Consistent, high-quality cleaning, reduced manual effort and a cost-effective business model.",
    capabilities: [
      "Fully automated washing cycles",
      "Optimised water and detergent usage",
      "Quick service turnaround",
      "Low operational and maintenance cost",
      "Scalable setup for different locations",
    ],
    images: [
      "/Images/Products/vehicle-wash/automated-car-wash.jpg",
      "/Images/Products/vehicle-wash/bike-foam-wash.jpg",
    ],
  },
];

export const HOME_PRODUCT_IDS = [
  "agri-robot",
  "predictive-maintenance",
  "smart-vending",
  "ai-agents",
];

export const INDUSTRIES = [
  {
    name: "Manufacturing",
    icon: "factory",
    body: "Automation, process control and AI-driven decisions on the shop floor.",
  },
  {
    name: "Education",
    icon: "graduation",
    body: "Conversational AI for admissions and applied AI programmes for institutions.",
  },
  {
    name: "Healthcare",
    icon: "pulse",
    body: "Digital tools that streamline operations and improve patient and customer engagement.",
  },
  {
    name: "Agriculture",
    icon: "sprout",
    body: "Autonomous crop monitoring, disease detection and precision recommendations.",
  },
  {
    name: "Retail & E-commerce",
    icon: "cart",
    body: "Smart vending, e-commerce platforms and demand-driven inventory insights.",
  },
  {
    name: "Government & Smart Cities",
    icon: "building",
    body: "Connected IoT systems for monitoring, public services and urban infrastructure.",
  },
  {
    name: "Industrial Automation",
    icon: "gauge",
    body: "Sensor-driven monitoring, predictive maintenance and asset intelligence.",
  },
  {
    name: "Financial Services",
    icon: "landmark",
    body: "AI automation for document-heavy workflows such as loan processing.",
  },
];

export const PROJECTS = [
  {
    name: "AIRIAA — AI Admission & Information Assistant",
    industry: "Education",
    tech: ["Conversational AI", "NLP", "Web platform"],
    overview:
      "An AI-powered admission and information assistant launched at PVPIT to answer student and parent enquiries instantly, with handoff to staff for complex cases. Covered by Pudhari, Sakal and digital higher-education portals.",
    visual: "airiaa",
    href: "/blog/airiaa-launch",
    cta: "Read the case study",
  },
  {
    name: "Loan Processing Workflow Automation",
    industry: "Financial Services",
    tech: ["AI automation", "Workflow agents"],
    overview:
      "AI-powered automation for IRCED's loan processing workflows, reducing manual effort and turnaround time while improving accuracy and control.",
    image: "/Images/HeroSec/Business/6.jpg",
    href: "/#contact",
    cta: "Discuss a similar project",
  },
  {
    name: "Smart Manufacturing Automation",
    industry: "Manufacturing",
    tech: ["Industrial automation", "AI analytics"],
    overview:
      "Practical automation brought into SNR Electronics' operations — improving efficiency and decision-making and setting a clear path toward smart manufacturing.",
    image: "/Images/HeroSec/Product/1.jpg",
    href: "/#contact",
    cta: "Discuss a similar project",
  },
  {
    name: "Faculty Development Program on AI & ML",
    industry: "Institutional",
    tech: ["AI/ML", "Energy load & demand forecasting"],
    overview:
      "Expert sessions on applications of AI and ML in Electrical Engineering, delivered with the AMIEE Association and Heritage Institute of Technology, Kolkata.",
    image: "/Images/Awards/AMIEE VRK.png",
    imageFit: "contain",
    href: "/AboutUs",
    cta: "About our expertise",
  },
];

export const AWARDS = [
  {
    category: "Award",
    title: "Prize at AI in Media Hackathon, Pune",
    body: "Recognised for an innovative AI-driven solution — for clarity of vision, real-world applicability and impactful presentation.",
    source: "AI in Media Hackathon",
    date: "2025",
    image: "/Images/Awards/AI in Media VRK.png",
    featured: true,
  },
  {
    category: "Media Coverage",
    title: "AIRIAA launch featured in Pudhari",
    body: "Coverage of the launch of AIRIAA, an AI-powered Admission & Information Assistant at PVPIT.",
    source: "Pudhari Newspaper",
    image: "/Images/Awards/Pudhari News VRK AIRIAA.png",
  },
  {
    category: "Media Coverage",
    title: "AIRIAA featured in Sakal",
    body: "Feature on AI making the admission process smarter and more inclusive across campuses.",
    source: "Sakal Newspaper",
    image: "/Images/Awards/Sakaal News VRK AIRIAA.png",
  },
  {
    category: "Digital Media",
    title: "Recognition from higher-education news portals",
    body: "Recognised by Infimit and digital higher-education portals for strengthening industry–academia collaboration through applied AI.",
    source: "The Infimit",
    image: "/Images/Awards/The Infimit.png",
  },
  {
    category: "Appreciation",
    title: "Appreciation from AMIEE Association",
    body: "For expert sessions at the FDP on applications of AI & ML in Electrical Engineering, held 30 June – 4 July 2025.",
    source: "AMIEE Association",
    date: "July 2025",
    image: "/Images/Awards/AMIEE VRK.png",
    imageFit: "contain",
  },
  {
    category: "Community",
    title: "Leadership & community impact",
    body: "Our Founder & Director serves as Chartered President of the Rotaract Club of Sangli Midtown Synergy.",
    source: "Rotaract Club, Sangli",
    image: "/Images/Awards/Rotaract Club VRK.png",
  },
];

/** Order matches datagenix.in homepage. */
export const TESTIMONIALS = [
  {
    quote:
      "DatagenixAI helped us bring real automation into our operations. Their approach is practical, not theoretical. We've seen improved efficiency, better decision-making, and a clear path toward smart manufacturing. This is the kind of AI implementation MSMEs truly need.",
    name: "Mr. Rajesh Kesare",
    designation: "Founder, Director",
    company: "SNR Electronics",
    sector: "Smart Manufacturing",
  },
  {
    quote:
      "DatagenixAI brings clarity where there was confusion. Their AI-driven insights helped us streamline operations and take faster, smarter business decisions. The impact is real and measurable.",
    name: "Mrs. Urvi Kadam",
    designation: "Owner",
    company: "Magnum Impex",
    sector: "Business Operations",
  },
  {
    quote:
      "DatagenixAI helped us adopt modern digital tools that significantly improved our business operations and customer engagement. Their strategic insights and technology solutions enabled us to operate more efficiently while maintaining a strong and professional brand presence.",
    name: "Mr. Prashant Ghodke",
    designation: "Owner",
    company: "Induscare Wellness",
    sector: "Healthcare & Wellness",
  },
  {
    quote:
      "Before joining DatagenixAI, AI felt overwhelming. Now I've built real projects, gained confidence, and even unlocked career opportunities. This training is practical, industry-focused, and truly transformational.",
    name: "Ms. Radhika Kumbhar",
    designation: "B.TECH Student",
    company: "",
    sector: "AI Training",
  },
  {
    quote:
      "The FDP and training sessions conducted by DatagenixAI were highly insightful and engaging. They simplified complex AI concepts and made them accessible for educators. It's a big step toward future-ready education.",
    name: "Smita Patil",
    designation: "Teacher",
    company: "Appasaheb Birnale Public School",
    sector: "Education & FDP",
  },
  {
    quote:
      "What stood out is their ability to translate complex AI into simple, usable solutions. We experienced better process control, reduced inefficiencies, and a noticeable improvement in overall productivity.",
    name: "Mrs. Tejaswini Dhanwade",
    designation: "Director",
    company: "IndoPolyFlex Pvt Ltd",
    sector: "Manufacturing",
  },
  {
    quote:
      "DatagenixAI brought a completely new level of efficiency to our operations. Their AI-powered automation streamlined our loan processing workflows, significantly reducing manual effort and turnaround time. What used to take hours now happens in minutes—with better accuracy and control.",
    name: "Mr. Prathamesh Kulkarni",
    designation: "Owner & Director",
    company: "IRCED",
    sector: "Financial Services",
  },
];

export const WHY_CHOOSE = [
  {
    icon: "flask",
    title: "Research-driven expertise",
    body: "Over a decade of hands-on R&D in electronics, embedded systems, IoT, AI, data science and analytics informs every solution.",
  },
  {
    icon: "sparkles",
    title: "Practical AI & automation",
    body: "Conversational AI, intelligent automation and domain-specific applications — built for deployment, not demos.",
  },
  {
    icon: "graduation",
    title: "Industry & academic depth",
    body: "A team that combines practical engineering experience with research and teaching excellence.",
  },
  {
    icon: "sliders",
    title: "Customised solutions",
    body: "Every engagement is designed around your workflows, constraints and growth objectives.",
  },
  {
    icon: "workflow",
    title: "End-to-end delivery",
    body: "From strategy and circuit design to deployment, integration and ongoing support.",
  },
  {
    icon: "target",
    title: "Measurable outcomes",
    body: "We solve business problems — improving efficiency, reducing costs and driving growth you can track.",
  },
];

export const CONTACT_SERVICES = [
  ...SERVICES.map((s) => s.title),
  "Product enquiry",
  "Institutional / corporate training",
  "Not sure yet — let's discuss",
];

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/AboutUs" },
  { label: "Products", href: "/Products" },
  { label: "Services", href: "/Services" },
  { label: "Contact Us", href: "/#contact" },
];

/** Homepage copy sourced from datagenix.in (courses removed). */
export const HOME_HERO = {
  eyebrow: "About DatagenixAi",
  title: "Building the Future with Intelligent Data & AI",
  subtitle:
    "DatagenixAI is a technology-driven company focused on transforming businesses through practical AI solutions. With deep expertise in AI, Data Science, IoT, and Embedded Systems, we bridge the gap between advanced technology and real-world applications—especially for MSMEs and growing enterprises.",
  ctaPrimary: { label: "Explore Products", href: "/Products" },
  ctaSecondary: { label: "Contact Us", href: "/#contact" },
  heroImage: "/Images/HeroSec/home-hero-ai-copilot.jpg",
  heroImageAlt: "Professional collaborating with an AI humanoid assistant",
};

export const HOME_ABOUT_CARDS = [
  {
    symbol: "◈",
    tag: "Who We Are",
    heading: "Engineering Intelligence for Real-World Impact",
    body: "DatagenixAI is a technology-driven company focused on transforming businesses through practical AI solutions. With deep expertise in AI, Data Science, IoT, and Embedded Systems, we bridge the gap between advanced technology and real-world applications—especially for MSMEs and growing enterprises.",
    impact: "We don't just understand AI—we make it work where it matters.",
    footer: "From complexity to clarity.",
  },
  {
    symbol: "⬡",
    tag: "What We Do",
    heading: "AI Solutions That Drive Growth, Efficiency, and Innovation",
    body: "We design and deliver AI-powered business automation, intelligent analytics, and smart product development solutions. From optimizing operations to building AI-driven systems, DatagenixAI helps organizations unlock measurable growth and long-term value.",
    impact: "Every solution we build is focused on faster decisions higher returns.",
    footer: "We don't sell AI tools. We deliver results.",
  },
  {
    symbol: "◎",
    tag: "Our Vision for the Future",
    heading: "Democratizing AI for Every Business and Individual",
    body: "Our vision is to make advanced AI accessible, affordable, and impactful for all—empowering businesses to scale smarter. We aim to create a world where AI is not a luxury, but a growth enabler for everyone.",
    impact: "Enabling individuals and organizations to adapt, innovate and lead in an AI-driven tech world.",
    footer: "Lead the future with smart AI.",
  },
];

export const HOME_SOLUTION_PILLARS = [
  {
    icon: "sparkles",
    title: "AI-Powered Business Solutions",
    body: "Automate operations, unlock real-time insights, and scale with confidence. Our AI solutions help you reduce costs, improve decisions, and drive measurable growth—without complexity.",
    href: "/Services",
  },
  {
    icon: "cpu",
    title: "Build Intelligent AI Products",
    body: "Transform your ideas into smart, connected solutions. We design and develop AI-powered IoT and embedded systems that are innovative, scalable, and market-ready.",
    href: "/Products",
  },
];

export const HOME_BENEFITS = [
  {
    icon: "award",
    title: "Recognized Excellence & Industry Credibility",
    body: "Trusted for innovation in AI and technology, with recognition in media and industry forums.",
    points: [
      "Featured in Sakaar Newspaper and Pudhari Newspaper",
      "Acknowledged at AI in Journalism and industry platforms",
      "Awards and coverage aligned with our real product work",
    ],
  },
  {
    icon: "workflow",
    title: "Innovation in AI & Conversational Technologies",
    body: "We build and deploy production-ready AI that teams use every day.",
    points: [
      "Conversational AI chatbots for business and institutions",
      "Intelligent workflow and process automation",
      "Domain-specific AI applications tailored to your operations",
    ],
  },
  {
    icon: "flask",
    title: "12+ Years of Deep R&D Experience",
    body: "A decade-plus of hands-on research across hardware, data, and software.",
    points: [
      "Electronics, embedded systems, and IoT engineering",
      "AI, data science, and advanced analytics",
      "Research-driven design from prototype to deployment",
    ],
  },
  {
    icon: "users",
    title: "Unique Blend of Industry & Academic Expertise",
    body: "Engineering depth plus academic rigor—so ideas ship and scale.",
    points: [
      "Industry professionals with live deployment experience",
      "Academic mentors focused on research and teaching excellence",
      "Solutions that are innovative and practical to implement",
    ],
  },
  {
    icon: "target",
    title: "Focused on Outcomes, Not Just Technology",
    body: "We solve business problems first; technology follows the outcome.",
    points: [
      "Efficiency gains and cost reduction you can measure",
      "Roadmaps tied to revenue, operations, and growth",
      "Real results and sustained impact—not demos alone",
    ],
  },
];

export const HOME_IMPACT = [
  {
    icon: "factory",
    title: "For Businesses",
    subtitle: "Smarter operations. Faster growth. Measurable results.",
    items: [
      "Higher operational efficiency through AI-driven optimization",
      "Data-driven decision making with real-time insights",
      "Intelligent automation of repetitive business processes",
      "AI agents for customer support, sales, and operations",
      "End-to-end AI workflows for scalable business execution",
    ],
  },
  {
    icon: "graduation",
    title: "For Professionals",
    subtitle: "From learning AI to leading with AI.",
    items: [
      "Real-world AI skills aligned with industry needs",
      "Hands-on project-based learning and portfolio building",
      "Industry mentorship from experts and practitioners",
      "Career acceleration with in-demand AI capabilities",
      "Exposure to live use cases and practical problem solving",
    ],
  },
  {
    icon: "globe",
    title: "For Society",
    subtitle: "Responsible innovation for a smarter, inclusive future.",
    items: [
      "Promotion of responsible and ethical AI adoption",
      "Alignment with national initiatives like IndiaAI Mission",
      "Support for entrepreneurship through Startup India",
      "Contribution to manufacturing innovation via Make in India",
      "Alignment with global Sustainable Development Goals",
    ],
  },
];

export const HOME_CTA = {
  title: "The Future Won't Wait. Why Should You?",
  body: "AI is already transforming industries, careers, and opportunities. Those who act now will lead. Those who delay will follow. Let's help you take the first step toward smarter growth and innovation.",
  button: { label: "Let's Talk Business", href: "/#contact" },
};

export const CONTACT_INTENTS = [
  "Grow My Business with AI",
  "Build AI Product",
  "Just Exploring",
];

export const CONTACT_PREFS = ["WhatsApp", "Phone Call", "Email"];

export const CONTACT_TRUST = [
  { title: "Fast Response", body: "We reply within 24 hours, guaranteed." },
  { title: "First call on us", body: "First call is on us — no strings attached." },
  { title: "Data protection", body: "Your data and ideas are fully protected." },
  { title: "Practical AI", body: "We build AI tools that work without technical skills." },
  { title: "End-to-End Support", body: "From strategy to deployment, we've got you covered." },
];