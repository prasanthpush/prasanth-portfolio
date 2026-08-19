export type SkillGroup = {
  title: string;
  blurb: string;
  icon: "layout" | "server" | "shopping" | "smartphone" | "palette" | "rocket";
  skills: { name: string; level: number }[];
};

/* `level` is a self-assessed confidence score, used only to size the bars. */
export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    blurb: "Interfaces that stay fast, responsive and pixel-accurate on every screen.",
    icon: "layout",
    skills: [
      { name: "React.js", level: 90 },
      { name: "Next.js", level: 85 },
      { name: "TypeScript", level: 85 },
      { name: "JavaScript (ES6+)", level: 92 },
      { name: "Tailwind CSS", level: 90 },
      { name: "HTML5 / CSS3", level: 95 },
      { name: "Vue.js", level: 70 },
      { name: "Bootstrap / jQuery", level: 92 },
    ],
  },
  {
    title: "Backend",
    blurb: "APIs, auth, data modelling and the business logic behind the screens.",
    icon: "server",
    skills: [
      { name: "PHP", level: 92 },
      { name: "Laravel", level: 90 },
      { name: "REST APIs", level: 88 },
      { name: "MySQL", level: 88 },
      { name: "Eloquent ORM", level: 86 },
      { name: "Node.js", level: 72 },
    ],
  },
  {
    title: "CMS & eCommerce",
    blurb: "Custom themes and plugins — not page-builder templates bolted together.",
    icon: "shopping",
    skills: [
      { name: "WordPress", level: 95 },
      { name: "WooCommerce", level: 92 },
      { name: "Custom Themes", level: 92 },
      { name: "Custom Plugins", level: 85 },
      { name: "Elementor / Divi", level: 88 },
      { name: "Payment Gateways", level: 85 },
    ],
  },
  {
    title: "Mobile & Cloud",
    blurb: "Cross-platform apps backed by realtime Firebase services.",
    icon: "smartphone",
    skills: [
      { name: "React Native", level: 70 },
      { name: "Firebase Auth", level: 80 },
      { name: "Cloud Firestore", level: 78 },
      { name: "Realtime Database", level: 76 },
      { name: "Cloud Storage", level: 78 },
    ],
  },
  {
    title: "Design → Code",
    blurb: "Handoffs turned into production markup, down to the last 2px.",
    icon: "palette",
    skills: [
      { name: "Figma", level: 85 },
      { name: "Adobe XD", level: 80 },
      { name: "Photoshop / PSD", level: 88 },
      { name: "Illustrator", level: 75 },
      { name: "Responsive Systems", level: 92 },
    ],
  },
  {
    title: "Deploy & Ops",
    blurb: "Shipping, hosting, migrating and keeping production healthy.",
    icon: "rocket",
    skills: [
      { name: "Git / GitHub", level: 88 },
      { name: "Vercel / Netlify", level: 85 },
      { name: "cPanel / WHM", level: 90 },
      { name: "Cloudflare / DNS / SSL", level: 82 },
      { name: "Site Migrations", level: 90 },
      { name: "Performance Tuning", level: 84 },
    ],
  },
];

/* Marquee strip on the home page */
export const techMarquee = [
  "React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Laravel",
  "PHP", "MySQL", "WordPress", "WooCommerce", "Node.js", "Vue.js",
  "React Native", "Firebase", "REST APIs", "Git", "Figma", "Bootstrap",
  "jQuery", "Vercel", "cPanel", "Elementor",
];
