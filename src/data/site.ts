export const site = {
  name: "Prasanth B",
  shortName: "Prasanth",
  initials: "PB",
  role: "Full-Stack Web Developer",
  tagline: "Laravel • React • Next.js • WordPress",
  location: "Tirunelveli, Tamil Nadu, India",
  email: "prasanth223344@gmail.com",
  phone: "+91 82489 93226",
  phoneHref: "+918248993226",
  availability: "Open to full-time & freelance work",
  yearsOfExperience: 5,
  url: "https://prasanth-portfolio.vercel.app",
  resumePath: "/Prasanth-B-Resume.pdf",
  /* Drop a square photo at /public/profile.jpg and set this to "/profile.jpg". */
  photo: "",
  /* Roles cycled by the hero type-rotator */
  rotatingRoles: [
    "Full-Stack Web Developer",
    "React & Next.js Engineer",
    "Laravel / PHP Developer",
    "WordPress & WooCommerce Expert",
    "Figma → Pixel-Perfect UI",
  ],
  summary:
    "I build fast, accessible, pixel-perfect web products end to end — from Figma files and PSDs to production deployments. Five years across Laravel, React, Next.js, WordPress and WooCommerce, shipping eCommerce platforms, custom CMS builds and business sites that stay maintainable long after launch.",
  socials: {
    github: "https://github.com/prasanthpush",
    /* Add your LinkedIn URL here and the icon appears automatically. */
    linkedin: "",
  },
} as const;

export const stats = [
  { value: 5, suffix: "+", label: "Years building for the web" },
  { value: 30, suffix: "+", label: "Sites & apps shipped" },
  { value: 2, suffix: "", label: "Product companies" },
  { value: 100, suffix: "%", label: "Responsive, cross-browser" },
] as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/skills", label: "Skills" },
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/contact", label: "Contact" },
] as const;
