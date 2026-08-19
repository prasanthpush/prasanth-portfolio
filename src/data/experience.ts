export type Role = {
  company: string;
  location: string;
  title: string;
  start: string;
  end: string;
  current?: boolean;
  summary: string;
  highlights: string[];
  stack: string[];
};

export const experience: Role[] = [
  {
    company: "Triumph Solutions Pvt. Ltd.",
    location: "Chennai, India",
    title: "Web Designer & Developer",
    start: "Jan 2021",
    end: "Present",
    current: true,
    summary:
      "Own client web products end to end — design handoff, build, deployment and the long tail of maintenance.",
    highlights: [
      "Built and shipped WordPress, WooCommerce, Laravel, React and PHP applications for clients across Canada and India.",
      "Converted Figma, PSD and rough image references into responsive, pixel-perfect, cross-browser interfaces.",
      "Developed custom WordPress themes and plugins instead of relying on off-the-shelf templates.",
      "Customised WooCommerce end to end: products, checkout, payment gateways, shipping, tax and order management.",
      "Built Laravel apps with CRUD, authentication, Eloquent ORM, migrations, REST APIs and MySQL schema design.",
      "Managed Git/GitHub workflows, cPanel and FTP deployments, DNS, SSL, migrations and backups.",
      "Ran debugging, security hardening and performance passes on live production sites.",
    ],
    stack: ["Laravel", "PHP", "React", "WordPress", "WooCommerce", "MySQL", "jQuery", "cPanel"],
  },
  {
    company: "Trixmedia Technologies Pvt. Ltd.",
    location: "Technopark, Trivandrum",
    title: "Web Developer",
    start: "Jan 2020",
    end: "Jan 2021",
    summary:
      "Delivered responsive marketing and business sites from design files, plus ongoing client maintenance.",
    highlights: [
      "Developed responsive websites with PHP, WordPress, HTML5, CSS3, JavaScript, jQuery and Bootstrap.",
      "Converted PSD and image-based designs into production-ready responsive layouts.",
      "Customised WordPress themes and plugins to fit client requirements.",
      "Handled maintenance, testing and cross-browser troubleshooting for a portfolio of live sites.",
    ],
    stack: ["PHP", "WordPress", "JavaScript", "jQuery", "Bootstrap", "HTML5", "CSS3"],
  },
  {
    company: "Zewia Software Solutions Pvt. Ltd.",
    location: "Trivandrum, India",
    title: "Web Developer",
    start: "Jun 2019",
    end: "Feb 2020",
    summary:
      "First professional role — front-end fundamentals, layout implementation and production debugging.",
    highlights: [
      "Developed responsive websites with PHP, HTML5, CSS3, JavaScript, jQuery and Bootstrap.",
      "Implemented website layouts directly from design references.",
      "Performed debugging, maintenance and browser-compatibility testing.",
    ],
    stack: ["PHP", "HTML5", "CSS3", "JavaScript", "jQuery", "Bootstrap"],
  },
];

export const education = [
  {
    degree: "Bachelor of Computer Applications (BCA)",
    school: "Alagappa University — Distance Education",
    period: "2015 – 2018",
    score: "78%",
  },
  {
    degree: "Higher Secondary (HSC)",
    school: "Schaffter Higher Secondary School",
    period: "2012 – 2014",
    score: "60%",
  },
  {
    degree: "SSLC",
    school: "Meenakshi Matriculation School",
    period: "2011 – 2012",
    score: "79%",
  },
];
