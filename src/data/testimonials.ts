import type { TestimonialItem } from "@/types/portfolio";

export const TESTIMONIALS_HEADER = {
  heading: "Testimonials From Peers & Coworkers",
  subtitle:
    "Here are a few kind words people have to say about collaborating and solving problems with me.",
} as const;

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "wiser-jeiberg",
    quote:
      "I have again enjoyed Eric's design skills over the last 6 months. I don't ask many questions as I used to with other PD's, thank you and it's super helpful to get reliable opinions about what I should do to address problems in a way that's best for our users, rather than what's easiest, or best for us.",
    author: "Wiser Jeiberg",
    role: "UX Researcher",
    avatarSrc: "/images/testimonials/wiser-jeiberg.jpg",
  },
  {
    id: "nazril-ahmed",
    quote:
      "Eric's seamlessly combines design talent with all-round professionalism. It was a pleasure working with him, and I highly recommend.",
    author: "Nazril Ahmed",
    role: "UX Designer",
    avatarSrc: "/images/testimonials/nazril-ahmed.jpg",
  },
  {
    id: "helbert-anor",
    quote:
      "Eric's a highly talented product designer, known for his remarkable creativity and ease of collaboration.",
    author: "Helbert Anor",
    role: "Engineer",
    avatarSrc: "/images/testimonials/helbert-anor.jpg",
  },
  {
    id: "christlieb-dela",
    quote:
      "Worked with Mr. Eric on a couple of projects, and my experience has been nothing short of inspirational and enlightening. He is incredibly creative and consistently finds smart, practical solutions to complex problems. His attention to detail, willingness to collaborate, and ability to transform ideas into well-executed outcomes make him stand out in any team. I highly recommend Mr. Eric for any project, he brings creativity, professionalism, and a level of dedication that truly elevates the work.",
    author: "Christlieb Dela",
    role: "Web Developer",
    avatarSrc: "/images/testimonials/christlieb-dela.jpg",
  },
];
