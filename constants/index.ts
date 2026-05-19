import { FaEnvelope, FaGlobe, FaPhoneAlt } from "react-icons/fa";

export const PROFILE = {
  name: "Mehak Shahzadi",
  title: "AI & Automation Specialist | Full Stack Web Developer",
  subtitle: "AI Workflow Automation • Business Process Optimization • Full Stack Development",
  email: "meekiller46@gmail.com",
  phone: "+92 312 4851822",
  website: "mailto:meekiller46@gmail.com",
  location: "Gujranwala, Pakistan",
  intro:
    "Hi, I’m Mehak Shahzadi — an AI & Automation Specialist and Full Stack Web Developer focused on building AI-powered automation, workflow optimization, and scalable web solutions. I design and implement AI assistants, chatbots, API integrations, and admin dashboards to streamline business processes and boost productivity.",
  cvSummary:
    "AI & Automation Specialist with practical experience in AI automation, workflow optimization, prompt engineering, API & webhook integrations, and full stack web development. Skilled in building AI assistants, chatbots, admin panels, dashboards, and automations using tools like Zapier, Make.com, n8n, Power Automate, OpenAI, and modern web stacks.",
} as const;

export const SOCIALS = [
  {
    name: "Email",
    icon: FaEnvelope,
    link: `mailto:${PROFILE.email}`,
  },
  {
    name: "Phone",
    icon: FaPhoneAlt,
    link: `tel:${PROFILE.phone}`,
  },
  {
    name: "Contact",
    icon: FaGlobe,
    link: "#contact",
  },
] as const;

export const SKILL_DATA = [
  {
    skill_name: "HTML",
    image: "html.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "CSS",
    image: "css.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "JavaScript",
    image: "js.png",
    width: 65,
    height: 65,
  },
  {
    skill_name: "TypeScript",
    image: "ts.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Tailwind CSS",
    image: "tailwind.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "React",
    image: "react.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Next.js",
    image: "next.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Node.js",
    image: "node.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Express.js",
    image: "express.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "MongoDB",
    image: "mongodb.png",
    width: 40,
    height: 40,
  },
  {
    skill_name: "MySQL",
    image: "mysql.png",
    width: 70,
    height: 70,
  },
  {
    skill_name: "PostgreSQL",
    image: "postgresql.png",
    width: 70,
    height: 70,
  },
  {
    skill_name: "Prisma",
    image: "prisma.png",
    width: 70,
    height: 70,
  },
  {
    skill_name: "Firebase",
    image: "firebase.png",
    width: 55,
    height: 55,
  },
] as const;

export const FRONTEND_SKILL = [
  {
    skill_name: "Frontend Design",
    image: "react.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Responsive UI",
    image: "tailwind.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Framer Motion",
    image: "framer.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Material UI",
    image: "mui.png",
    width: 80,
    height: 80,
  },
] as const;

export const BACKEND_SKILL = [
  {
    skill_name: "Backend Development",
    image: "node.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Database Integration",
    image: "mongodb.png",
    width: 40,
    height: 40,
  },
  {
    skill_name: "Admin Panels",
    image: "prisma.png",
    width: 70,
    height: 70,
  },
  {
    skill_name: "API Development",
    image: "graphql.png",
    width: 80,
    height: 80,
  },
] as const;

export const FULLSTACK_SKILL = [
  {
    skill_name: "Blender",
    image: "figma.png",
    width: 50,
    height: 50,
  },
  {
    skill_name: "3D Web Experiences",
    image: "tauri.png",
    width: 70,
    height: 70,
  },
  {
    skill_name: "Motion Graphics",
    image: "framer.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "eCommerce Websites",
    image: "stripe.png",
    width: 80,
    height: 80,
  },
] as const;

export const OTHER_SKILL = [
  {
    skill_name: "Adobe Illustrator",
    image: "figma.png",
    width: 50,
    height: 50,
  },
  {
    skill_name: "Adobe Photoshop",
    image: "figma.png",
    width: 50,
    height: 50,
  },
] as const;

export const SERVICES = [
  "Full Stack Web Development",
  "3D Websites",
  "Responsive Websites",
  "Business Websites",
  "Portfolio Websites",
  "eCommerce Websites",
  "Admin Panel Development",
  "Database Integration",
] as const;

export const EXPERIENCE = [
  {
    company: "Timmerman Industries",
    role: "3D Animation",
    year: "2023",
    description:
      "Collaborated with the creative team to deliver optimized and visually immersive 3D animations and interactive product visuals. Maintained clean, efficient workflows and strong visual fidelity across platforms.",
  },
  {
    company: "Studio Shodwe",
    role: "3D Blend Intern",
    year: "2020",
    description:
      "Led creative production of web-integrated 3D visuals using Blender and motion design tools. Optimized visual assets for performance, responsiveness, user engagement, and product clarity across digital platforms.",
  },
] as const;

export const EDUCATION = [
  {
    institute: "Apex College GCUF",
    degree: "BS-IT - Artificial Intelligence",
    year: "December 2025",
    location: "Apex College GCUF",
  },
  {
    institute: "Aspire College",
    degree: "Intermediate ICS",
    year: "June 2021",
    location: "Aspire College",
  },
] as const;

export const ACHIEVEMENTS = [
  {
    title: "Studio Shodwe",
    year: "2024",
    description:
      "Implemented responsive design improvements and enhanced user experience across all devices.",
  },
] as const;

export const PROJECTS = [
  {
    title: "Modern Banking Website",
    description:
      "A modern and secure banking website with a clean user interface, responsive layout, smooth navigation, professional dashboard-style design, and user-friendly digital banking experience. This website is designed to look professional on mobile, tablet, and desktop.",
    preview: "/projects/bank-reference.png",
    link: "https://finance-ui-portfolio-demo.netlify.app/",
  },
  {
    title: "Modern Restaurant Website",
    description:
      "A stylish and responsive restaurant website created for restaurant businesses. It includes a modern visual design, attractive food presentation, smooth sections, menu-style layout, and professional user experience for customers.",
    preview: "https://royalpatel.netlify.app/",
    link: "https://royalpatel.netlify.app/",
  },
  {
    title: "Online Store Website",
    description:
      "A clean and responsive eCommerce website designed for online selling, product showcase, business branding, and smooth customer browsing. It includes a modern layout, product-focused design, mobile-friendly structure, and professional online store experience.",
    preview: "/demos/online-store.html",
    link: "/demos/online-store.html",
  },
  {
    title: "Surgical Instruments Website",
    description:
      "A professional healthcare and surgical tools website designed to showcase medical instruments, surgical products, and healthcare equipment in a clean and organized way. This website provides easy browsing for different surgical items, responsive layout, product-focused design, smooth navigation, and a professional medical catalog experience for customers, clinics, hospitals, and healthcare businesses.",
    preview: "https://quiet-fenglisu-2513c8.netlify.app/",
    link: "https://quiet-fenglisu-2513c8.netlify.app/",
  },
] as const;

export const FOOTER_DATA = [
  {
    title: "Navigation",
    data: [
      {
        name: "Home",
        icon: null,
        link: "#home",
      },
      {
        name: "About",
        icon: null,
        link: "#about",
      },
      {
        name: "Projects",
        icon: null,
        link: "#projects",
      },
      {
        name: "Contact",
        icon: null,
        link: "#contact",
      },
    ],
  },
  {
    title: "Services",
    data: [
      {
        name: "Full Stack Development",
        icon: null,
        link: "#services",
      },
      {
        name: "3D Web Experiences",
        icon: null,
        link: "#services",
      },
      {
        name: "eCommerce Websites",
        icon: null,
        link: "#projects",
      },
    ],
  },
  {
    title: "Contact",
    data: [
      {
        name: PROFILE.email,
        icon: FaEnvelope,
        link: `mailto:${PROFILE.email}`,
      },
      {
        name: PROFILE.phone,
        icon: FaPhoneAlt,
        link: `tel:${PROFILE.phone}`,
      },
      {
        name: PROFILE.location,
        icon: FaGlobe,
        link: "#contact",
      },
    ],
  },
] as const;

export const NAV_LINKS = [
  {
    title: "Home",
    link: "#home",
  },
  {
    title: "About",
    link: "#about",
  },
  {
    title: "Projects",
    link: "#projects",
  },
  {
    title: "Contact",
    link: "#contact",
  },
] as const;
