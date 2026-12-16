import type {
  AboutPhoto,
  QuickFact,
  WorkExperienceItem,
} from "@/types/portfolio";

export const ABOUT_HERO = {
  headlineLines: [
    "I’m about crafting stunning",
    "products that just don’t look good",
    "they actually make peoples lives easier",
  ],
} as const;

export const ABOUT_PHOTOS: AboutPhoto[] = [
  {
    id: "photo-1",
    src: "/images/about/photo-1.jpg",
    alt: "Warm monochrome portrait",
    caption: "Family",
  },
  {
    id: "photo-2",
    src: "/images/about/photo-2.jpg",
    alt: "Editorial black-and-white portrait",
    caption: "Portrait",
  },
  {
    id: "photo-3",
    src: "/images/about/photo-3.jpg",
    alt: "Minimalist monochrome design library shelf",
    caption: "My Library",
  },
];

export const ABOUT_QUICK_FACTS: QuickFact[] = [
  {
    label: "Experience",
    value: "Over 2 years Experience",
  },
  {
    label: "Location",
    value: "Tema Accra, Ghana",
  },
  {
    label: "Freelance",
    value: "Available",
    showAvailabilityDot: true,
  },
];

export const ABOUT_BIO = {
  lead: "I'm Eric, a User Interface & User Experience Designer & No-Code Developer. Currently, I'm building an industry-leading fintech, Saas Mobile App & website. In my spare time, I enjoy sharing my learnings on LinkedIn and attending design events.",
  paragraphs: [
    "So when I first got in contact with UI/UX, I can vividly recall that I had come across a blog on Medium about Fintech in sub-Saharan Africa that completely opened my eyes to the design opportunities in this space. At that time, I had finished doing a month's internship at Zondatec Ghana Ltd (Official Company Page), where I worked as a video editor, graphic designer, and digital marketer. After the three-month experience, I was looking for an opportunity to work and learn with people around the world.",
    "As a psychology student with an ICT background, I found myself drawn to coding but often found it challenging. When I learned about UI/UX design, I immediately recognized it as the perfect bridge between my technical interests and my passion for understanding human behavior. The timing couldn't have been better. Fintech was becoming increasingly exciting, and product design offered exactly what I was looking for.",
    "What really resonated with me was the opportunity to create and learn with cool people globally, creating solutions that solve real problems regardless of geography or demographics. My graphic design and psychology background gave me unique insights into user behavior, while my ICT experience helped me understand the technical possibilities. Product design became the perfect convergence of these interests, allowing me to contribute to enhancing human experiences through thoughtful design and code. While I still work on coding side projects to keep my technical skills sharp, I've found my true passion lies in product design, it's where I can make the most meaningful impact.",
  ],
} as const;

export const WORK_EXPERIENCE_HEADER = {
  sectionLabel: "Work Experience",
} as const;

export const WORK_EXPERIENCE: WorkExperienceItem[] = [
  {
    id: "exp-olive-stock",
    period: "2025 - Now",
    projectTitle: "Olive Stock App",
    location: "Tema Accra, Ghana",
    role: "User Experience / User Interface Designer",
    summary:
      "I detect the real need of your business and check the overall situation on the market",
  },
  {
    id: "exp-olive-insurance",
    period: "2025 - Now",
    projectTitle: "Olive Insurance Website",
    location: "Tema Accra, Ghana",
    role: "User Experience Designer & Web Developer",
    summary:
      "I detect the real need of your business and check the overall situation on the market",
  },
  {
    id: "exp-somatic-coach",
    period: "2024 - Now",
    projectTitle: "Somatic Coach Website",
    location: "Tema Accra, Ghana",
    role: "Web Developer",
    summary:
      "I detect the real need of your business and check the overall situation on the market",
  },
];
