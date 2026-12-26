import type { Milestone } from "@/types";
export const milestoneCatalog: Milestone[] = [
  {
    id: "toyota",
    shortTitle: "Manufacturing",
    title: "Toyota Boshoku Hai Phong",
    period: "11/2016 — 09/2023",
    role: "Production & Quality Operations Management",
    summary:
      "Coordinated production and quality across Laser Cutting CNC operations in a shift of approximately 400 people.",
    highlights: [
      "Standardized Work, Check Sheets, Pareto and Q-Point → Zero Defect",
      "Led QCC/Kaizen and 5W1H–5 Whys analysis → approximately 30% less operational waste",
      "TPM, 5S and Safety Dojo → 50% fewer equipment incidents and training time reduced from 15 to 7 days (about 53.3%)",
      "Records management, data analysis and reporting automation",
    ],
    accent: "#F46300",
    upgrade: "Standard Work · QCC · Pareto · Q-Point · TPM · Safety Dojo",
  },
  {
    id: "fpt",
    shortTitle: "Education",
    title: "FPT Polytechnic Hai Phong",
    period: "09/2023 — 09/2026",
    role: "Software Development Graduate · GPA 3.9/4.0",
    summary:
      "A three-year transformation from factory operations to digital product development—combining formal study with school projects, independent R&D, real deployments, leadership and continuous learning.",
    highlights: [
      "Transitioned from manufacturing into software development",
      "Started a structured foundation in Java, databases and web engineering",
      "Applied Kaizen thinking to practical software projects",
      "Graduated with GPA 3.9/4.0 · Golden Bee SP26 top student · IT Club Chairman",
    ],
    accent: "#005EB8",
    upgrade: "Learning software and web development",
  },
  {
    id: "vhunter",
    shortTitle: "Field Experience",
    title: "VHunter Event",
    period: "09/2024 — 09/2025",
    role: "Event Organization & Management Specialist",
    summary: "Corporate events at VHunter Event.",
    highlights: [
      "Venue surveys and measurements",
      "Stage and seating layouts",
      "Proposals and itemised quotes",
      "On-site coordination",
    ],
    accent: "#F46300",
    upgrade: "Leadership · Negotiation · Event Operations",
  },
  {
    id: "video",
    shortTitle: "Personal Project",
    title: "Marcus Video Website Project",
    period: "12/2025 — 04/2026",
    role: "Full-stack Java Developer",
    summary:
      "Built a Jakarta Servlet/JSP video platform with a layered DAO-service-controller architecture, covering content discovery, user interaction, administration and real-time communication without a full-stack framework.",
    highlights: [
      "Java 21 · Servlet 6 · JPA 3.1 · Hibernate 6.4 · SQL Server",
      "WebSocket chat · favorites · watch history · sharing",
      "BCrypt authentication filter · password recovery email",
      "JSP/JSTL admin dashboard, charts and content management",
    ],
    accent: "#005EB8",
    upgrade: "Java Web · Hibernate · WebSocket · Application Security",
  },
  {
    id: "solutions",
    shortTitle: "Real-world Products",
    title: "Real-world Products",
    period: "02/2026 — 04/2026",
    role: "Digitalization solutions · Internal and personal computer security",
    summary:
      "Delivered two practical products: a LAN-based task management system and a Windows endpoint protection application for monitoring removable devices and responding to security events.",
    highlights: [
      "Task system: issue and recall assignments, track progress, acknowledge receipt and report completion",
      "USB Guardian: detect USB storage and mobile devices, alert users and apply endpoint response actions",
      "Java Spring Boot · Thymeleaf · SQLite for the LAN task system",
      "Java Swing · Windows API · PowerShell · WMI for the Windows security application",
      "Both products were accepted and deployed for internal use",
    ],
    accent: "#00A859",
    upgrade: "Workflow Digitization · LAN Deployment · Windows Endpoint Security",
    projectLinks: [],
  },
  {
    id: "electronics",
    shortTitle: "Digital Project",
    title: "Marcus Electronics E-commerce Website",
    period: "01/2026 — 04/2026",
    role: "Full-stack Product Developer",
    summary:
      "Developed a full-stack electronics commerce system spanning catalog, SKU inventory, customer checkout, order operations, reporting and COD/VNPAY payment flows.",
    highlights: [
      "Java 21 · Spring Boot 4.0.1 · SQL Server",
      "Vue 3.5 · Vite 7 · Axios · Chart.js",
      "JWT/Spring Security · customer and admin workflows",
      "SKU/options, inventory, price history, COD and VNPAY",
    ],
    accent: "#F46300",
    upgrade: "REST API · Spring Security · VNPAY · Database 3NF",
  },
  {
    id: "workshop",
    shortTitle: "Community",
    title: "IT Club, Workshops & Mini Projects",
    period: "2024 — 09/2026",
    role: "IT Club Chairman · Mentor · Builder",
    summary:
      "Turned learning into shared capability through club leadership, technical workshops, workshop projects and interactive tools such as the SQL Quiz game for peer practice.",
    highlights: [
      "Led and coordinated IT Club activities",
      "Built a Vue 3 SQL Quiz game",
      "Mentored practical programming projects",
      "Shared structured learning with peers",
    ],
    accent: "#005EB8",
    upgrade: "IT Club Leadership · Mentoring · Vue 3",
  },
  {
    id: "store",
    shortTitle: "Graduation Project",
    title: "Marcus Store AI Commerce Graduation Project",
    period: "05/2026 — 09/2026",
    role: "Team Leader · Solution Architect",
    summary:
      "I led a team of five, chose the architecture and built most of the product. I reviewed code, integrated modules and signed off on functionality.",
    highlights: [
      "SQL Server backend, with the goal of letting merchants across sectors configure their own catalogs",
      "Grounded Gemini sales advisor, streaming responses and AI business intelligence",
      "Dynamic storefront/admin CMS, real-time support and configurable experiences",
      "Transaction-safe checkout, VNPAY, GHN automation, refunds and warranty workflows",
    ],
    accent: "#F46300",
    upgrade: "AI Commerce Architecture · Gemini · Transaction Integrity · Analytics",
  },
  {
    id: "graduation",
    shortTitle: "Graduation",
    title: "FPT Polytechnic Graduation",
    period: "09/2026",
    role: "Software Development Graduate · GPA 3.9/4.0",
    summary:
      "Completed a three-year transformation from manufacturing operations to software engineering, combining academic excellence with leadership, deployed products and disciplined AI-assisted learning.",
    highlights: [
      "GPA 3.9/4.0",
      "Golden Bee SP26 — Top 1 FPT Polytechnic Hai Phong",
      "Excellent Student across semesters",
      "IT Club Chairman · Gemini Certified Educator",
    ],
    accent: "#00A859",
    upgrade: "Academic Excellence · Leadership · Lifelong Learning",
  },
  {
    id: "teaching",
    shortTitle: "Teaching",
    title: "Technology Instructor & Freelance Developer",
    period: "During FPT — Present",
    role: "Instructor · AI-enabled Educator · Developer",
    summary:
      "Teaching programming and workplace technology while building client software and websites. Generative AI is used as a disciplined co-pilot for lesson research, curriculum design, exercise generation, differentiation and personalized learner feedback.",
    highlights: [
      "programming and digital literacy",
      "Microsoft Office & Google Workspace",
      "AI-assisted lesson design and personalization",
      "Freelance software and website delivery",
    ],
    accent: "#005EB8",
    upgrade: "AI-assisted Education · Freelance Delivery",
  },
  {
    id: "future",
    shortTitle: "Career Direction",
    title: "Process Digitalization & EdTech",
    period: "2026 — The road ahead",
    role: "Production × Quality × Software × AI",
    summary:
      "The long-term direction is to unite factory-floor understanding, Kaizen, quality data, software automation and responsible AI into systems that improve operations—and empower people to use them confidently.",
    highlights: [
      "Digitized production & quality workflows",
      "Data-driven Kaizen and automation",
      "Responsible AI for operations and training",
      "Human-centered technology adoption",
    ],
    accent: "#F46300",
    upgrade: "Process Digitalization & EdTech · Automation · Data · Responsible AI",
  },
];
// Ordered driving stops. The club and video checkpoints lie between VHunter and Electronics.
const route: [id: string, x: number, z: number][] = [
  ["toyota", 0, -7],
  ["fpt", 4, -27],
  ["vhunter", -4, -47],
  ["electronics", 4, -107],
  ["solutions", -4, -127],
  ["store", 4, -147],
  ["graduation", 2.6, -167],
  ["teaching", 3, -187],
  ["future", 0, -207],
];
export const milestones = route.map(([id, x, z]) => {
  const item = milestoneCatalog.find((m) => m.id === id);
  if (!item) throw new Error("Missing journey stop " + id);
  return { ...item, position: [x, 0, z] as [number, number, number] };
});
