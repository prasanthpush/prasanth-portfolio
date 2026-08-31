export type Category = "React & Next.js" | "Laravel & PHP" | "WordPress & WooCommerce" | "Mobile";

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  category: Category;
  year: string;
  description: string;
  highlights?: string[];
  stack: string[];
  live?: string;
  repo?: string;
  featured?: boolean;
  status?: "In development" | "Live";
  /* Real screenshot under /public — falls back to generated artwork when absent */
  cover?: string;
  /* Drives the generated cover artwork — see ProjectCover */
  accent: "orange" | "amber" | "rose" | "violet" | "teal" | "blue";
};

export const projects: Project[] = [
  {
    slug: "ecommerce-multipurpose-shop",
    title: "Multipurpose Shop",
    subtitle: "Custom WooCommerce storefront",
    category: "WordPress & WooCommerce",
    year: "2024",
    status: "Live",
    description:
      "A custom WordPress/WooCommerce storefront with a modern, responsive UI. Theme and store functionality customised by hand — product categories and listings, navigation, homepage sections, blog and contact pages — with Tailwind CSS driving the front-end styling.",
    highlights: [
      "Hand-customised theme and WooCommerce templates",
      "Tailwind CSS for responsive front-end styling",
      "Full local environment, store configuration, testing and debugging",
    ],
    stack: ["WordPress", "WooCommerce", "PHP", "Tailwind CSS", "JavaScript"],
    repo: "https://github.com/prasanthpush/Ecommerce-Wordpress",
    cover: "/projects/multipurpose-shop.webp",
    featured: true,
    accent: "teal",
  },
  {
    slug: "thrifty-winnipeg",
    title: "Thrifty Winnipeg",
    subtitle: "WooCommerce store",
    category: "WordPress & WooCommerce",
    year: "2022",
    status: "Live",
    description:
      "A complete WooCommerce store — themes and plugins customised to the business model, with products, checkout, customer registration, payment integration and order management, plus security, spam prevention and performance work.",
    highlights: [
      "Custom theme and plugin work across the storefront",
      "Products, checkout, registration, payments and orders",
      "Security hardening, spam prevention and speed optimisation",
    ],
    stack: ["WordPress", "WooCommerce", "PHP", "jQuery", "Bootstrap"],
    live: "https://thriftywinnipeg.ca/",
    featured: true,
    cover: "/projects/thrifty-winnipeg.webp",
    accent: "teal",
  },
  {
    slug: "thrifty-new",
    title: "Thrifty — Rebuild",
    subtitle: "WooCommerce rebuild",
    category: "WordPress & WooCommerce",
    year: "2022",
    status: "Live",
    description:
      "Rebuild of the Thrifty storefront: responsive pages in HTML5, CSS3, JavaScript, jQuery and Bootstrap, customised themes and plugins, product management, payment gateway integration and ongoing optimisation.",
    stack: ["WordPress", "WooCommerce", "jQuery", "Bootstrap", "PHP"],
    live: "https://winnipage.ca/thrifty_new/",
    cover: "/projects/thrifty-rebuild.webp",
    featured: true,
    accent: "teal",
  },
  {
    slug: "masked-fitness",
    title: "Masked Fitness",
    subtitle: "Fitness management platform — web + mobile",
    category: "Mobile",
    year: "2025",
    status: "In development",
    description:
      "A complete fitness management product built twice over: a React.js + TypeScript web app and a React Native + TypeScript mobile app sharing one Firebase backend. Handles authentication, member and workout data, realtime sync and media storage.",
    highlights: [
      "React.js + TypeScript web client with a shared design system",
      "React Native + TypeScript mobile app for iOS and Android",
      "Firebase Auth, Cloud Firestore, Realtime Database and Cloud Storage",
      "Ongoing feature development, testing and release work",
    ],
    stack: ["React.js", "React Native", "TypeScript", "Firebase", "Firestore"],
    featured: true,
    accent: "violet",
  },
  {
    slug: "sf-illusions",
    title: "SF Illusions",
    subtitle: "Museum of 3D Illusions, San Francisco",
    category: "WordPress & WooCommerce",
    year: "2020",
    description:
      "Marketing site for the Museum of 3D Illusions in San Francisco, built from rough image drafts into a fully responsive WordPress build — Elementor layouts customised well past the stock templates, with hand-written HTML5 and CSS3 across the hero, navigation and ticketing sections.",
    highlights: [
      "Responsive pages designed from nothing but rough image drafts",
      "Elementor and plugin customisation on a WordPress base",
      "Hand-written HTML5/CSS3 on top of the theme",
      "Image compression, load-speed passes and on-page SEO updates",
    ],
    stack: ["WordPress", "Elementor", "PHP", "HTML5", "CSS3"],
    cover: "/projects/sf-illusions.webp",
    featured: true,
    accent: "violet",
  },
  {
    slug: "miami-illusions",
    title: "Miami Illusions",
    subtitle: "Museum of Illusions, Miami",
    category: "WordPress & WooCommerce",
    year: "2020",
    description:
      "The Miami edition of the 3D art museum site, built the same way — rough image drafts turned into responsive WordPress and Elementor layouts, with custom HTML5/CSS3 for the hero, seasonal promo banners and the ticket and gift-card calls to action.",
    highlights: [
      "Responsive pages designed from nothing but rough image drafts",
      "Elementor and plugin customisation on a WordPress base",
      "Seasonal promo banners and ticketing/gift-card sections",
      "Image compression, load-speed passes and on-page SEO updates",
    ],
    stack: ["WordPress", "Elementor", "PHP", "HTML5", "CSS3"],
    cover: "/projects/miami-illusions.webp",
    featured: true,
    accent: "rose",
  },
  {
    slug: "jackie-traverse",
    title: "Jackie Traverse Store",
    subtitle: "Laravel eCommerce, built from the ground up",
    category: "Laravel & PHP",
    year: "2023",
    status: "Live",
    description:
      "A complete Laravel eCommerce application written from scratch — product management, cart, guest checkout, customer authentication, payment gateway, shipping and tax calculation, plus a full admin backend.",
    highlights: [
      "Product catalogue, cart and guest checkout flows",
      "Customer auth, payment gateway and shipping/tax logic",
      "Admin panel, deployment workflow and ongoing maintenance",
    ],
    stack: ["Laravel", "PHP", "MySQL", "JavaScript", "Bootstrap"],
    live: "https://winnipage.ca/jt/",
    featured: true,
    cover: "/projects/jackie-traverse.webp",
    accent: "rose",
  },
  {
    slug: "brewers-direct",
    title: "Brewers Direct",
    subtitle: "Laravel eCommerce platform",
    category: "Laravel & PHP",
    year: "2023",
    status: "Live",
    description:
      "Laravel-based eCommerce platform covering products, cart, checkout, authentication and order management, with integrated payment, shipping and tax functionality plus backend administration and deployment.",
    highlights: [
      "Catalogue, cart, checkout and order management",
      "Payment, shipping and tax integrations",
      "Backend administration and production deployment",
    ],
    stack: ["Laravel", "PHP", "MySQL", "JavaScript", "Bootstrap"],
    live: "https://brewersdirect.com/",
    featured: true,
    cover: "/projects/brewers-direct.webp",
    accent: "amber",
  },
  {
    slug: "springfield-woodworking",
    title: "Springfield Woodworking",
    subtitle: "React + PHP business CMS",
    category: "React & Next.js",
    year: "2022",
    status: "Live",
    description:
      "A responsive CMS-driven business website built with React.js on the front end and PHP behind it — design requirements translated into responsive interfaces, backend wired into the React app, then tested and optimised.",
    highlights: [
      "React.js front end integrated with a PHP backend",
      "Responsive interfaces built from design requirements",
      "Testing, debugging and performance optimisation",
    ],
    stack: ["React.js", "PHP", "JavaScript", "HTML5", "CSS3", "Bootstrap"],
    live: "https://springfieldwoodworking.com/",
    featured: true,
    cover: "/projects/springfield-woodworking.webp",
    accent: "blue",
  },
  {
    slug: "vopen-market-ads",
    title: "Vopen Market",
    subtitle: "Laravel advertisement marketplace",
    category: "Laravel & PHP",
    year: "2023",
    status: "Live",
    description:
      "Laravel marketplace platform with listing management, user authentication, admin management and the backend/database layer behind it — deployed, optimised and maintained.",
    stack: ["Laravel", "PHP", "MySQL", "JavaScript"],
    live: "https://advertisement.vopenmarket.com/",
    cover: "/projects/vopen-market-ads.webp",
    accent: "rose",
  },
  {
    slug: "vopen-market-store",
    title: "Vopen Market Store",
    subtitle: "WooCommerce storefront",
    category: "WordPress & WooCommerce",
    year: "2023",
    status: "Live",
    description:
      "WooCommerce storefront and theme customisation covering product management, checkout and payment functionality, with ongoing maintenance, troubleshooting and performance optimisation.",
    stack: ["WordPress", "WooCommerce", "PHP", "JavaScript", "Bootstrap"],
    live: "https://vopenmarket.ca/",
    accent: "amber",
  },
  {
    slug: "a1-environmental",
    title: "A1 Environmental",
    subtitle: "Corporate website from rough drafts",
    category: "Laravel & PHP",
    year: "2021",
    status: "Live",
    description:
      "Designed and built the site from rough image references into a fully responsive PHP/Bootstrap front end, tuned for mobile and cross-browser consistency.",
    stack: ["PHP", "HTML5", "CSS3", "jQuery", "Bootstrap"],
    live: "https://a1environmental.ca/",
    cover: "/projects/a1-environmental.webp",
    accent: "blue",
  },
  {
    slug: "commercial-hvac-winnipeg",
    title: "Commercial HVAC Winnipeg",
    subtitle: "Business website",
    category: "Laravel & PHP",
    year: "2021",
    status: "Live",
    description:
      "Responsive pages built from design references, with front-end functionality, enhancements and ongoing maintenance and optimisation.",
    stack: ["PHP", "HTML5", "CSS3", "jQuery", "Bootstrap"],
    live: "https://commercialhvacwinnipeg.ca/",
    cover: "/projects/commercial-hvac-winnipeg.webp",
    accent: "orange",
  },
  {
    slug: "southern-shade",
    title: "Southern Shade",
    subtitle: "Business website",
    category: "Laravel & PHP",
    year: "2021",
    status: "Live",
    description:
      "Responsive business site built from design references into production-ready layouts, with front-end functionality and maintenance.",
    stack: ["PHP", "HTML5", "CSS3", "JavaScript", "Bootstrap"],
    live: "https://southernshade.ca/",
    cover: "/projects/southern-shade.webp",
    accent: "amber",
  },
  {
    slug: "tri-m-windows",
    title: "Tri-M Windows",
    subtitle: "Corporate website",
    category: "Laravel & PHP",
    year: "2021",
    status: "Live",
    description:
      "Designed and developed responsive website pages, implemented the front-end functionality and optimised the site for speed and compatibility.",
    stack: ["PHP", "HTML5", "CSS3", "jQuery", "Bootstrap"],
    live: "https://tri-mwindows.ca/",
    cover: "/projects/tri-m-windows.webp",
    accent: "violet",
  },
];

export type WorkItem = {
  name: string;
  /* Omitted once a site is no longer online — the row then renders unlinked. */
  url?: string;
  /* Optional detail line — what the build actually involved. */
  note?: string;
};

/* Smaller builds, fixes and maintenance work — listed compactly. */
export const additionalWork: WorkItem[] = [
  { name: "Dollar Websites", url: "https://dollarwebsites.ca/" },
  { name: "Eastside Ventilation", url: "https://eastsideventilation.ca/" },
  { name: "Mr. Boom Truck", url: "https://mrboomtruck.com/" },
  { name: "Dirty Rag Restorations", url: "https://dirtyragrestorations.ca/" },
  { name: "Spray-On Systems", url: "https://www.sprayonsystems.ca/" },
  {
    name: "LA Illusions",
    note: "WordPress — Elementor and plugin customisation, PHP, responsive HTML5/CSS3 build from rough image drafts",
  },
  { name: "Shawn Steel", url: "https://www.shawnsteel.com/" },
  { name: "Houston Stone Group", url: "https://houstonstonegroup.com/" },
  { name: "Simi Flooring", url: "https://www.simiflooring.com/" },
  { name: "Hire Solutions Recruiting", url: "https://www.hiresolutionsrecruiting.com/" },
  { name: "Trixmedia", url: "http://www.trixmedia.com/" },
];

export const categories: ("All" | Category)[] = [
  "All",
  "React & Next.js",
  "Laravel & PHP",
  "WordPress & WooCommerce",
  "Mobile",
];

export const featuredProjects = projects.filter((p) => p.featured);
