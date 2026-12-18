export interface Job {
  id: string;
  title: string;
  company: string;
  startDate: string;
  endDate: string;
  responsibilities: string[];
}

export const jobs: Job[] = [
    {
    id: "togetherwork",
    title: "Full-Stack Software Engineer",
    company: "TogetherWork",
    startDate: "2026",
    endDate: "2026 [Laid off due to company restructuring]",
    responsibilities: [
      "Led end-to-end architecture and project execution for the Sigma Reporting Team delivering an updated landing page and adding Sigma Reports to the Togetherwork platform, enhancing user experience and functionality.",
      "Designed and built REST APIs from scratch using C#/.NET, handling throughput, reliability, and integration with existing systems.",
      "Partnered across product, QA, and engineering teams to establish technical standards, automated Playwright testing, and scalable deployment workflows."
    ]
  },
  {
    id: "payactiv",
    title: "Software Engineer",
    company: "Payactiv",
    startDate: "2024",
    endDate: "2026",
    responsibilities: [
      "Architected mobile and web infrastructure from scratch as a founding engineer of the Austin, TX Branch, establishing standards for a React Native + Next.js platform serving 2M+ users.",
      "Led the architecture and development of a greenfield React Native + Next.js monorepo, using TypeScript and Tailwind, supporting three production applications across iOS, Android, and web.",
      "Shipped iOS and Android apps to App Store and Google Play, building CI/CD pipelines with Expo EAS that cut release cycle time by over 8 hours.",
      "Designed and deployed CI/CD pipelines reducing deployment time from 8 hours to under 1 hour (<1 hour) and cutting release rollback incidents.",
      "Owned end-to-end production releases for iOS and ANdroid applications across the Apple App Store and Google Play, ensuring timely delivery of new features and bug fixes.",
    ]
  },
  // {
  //   id: "tenderling",
  //   title: "Full-Stack Software Engineer",
  //   company: "Tenderling Design",
  //   startDate: "2024",
  //   endDate: "2024",
  //   responsibilities: [
  //     "Built websites for hotel brands like Hilton using WordPress, Roots/Sage and Alpine.js",
  //     "Delivered ADA-compliant, responsive websites from Figma designs for hotel brands including Hilton, meeting WCAG 2.1 AA standards."
  //   ]
  // },
  {
    id: "hometown",
    title: "Senior Front-End Software Engineer",
    company: "Hometown Hero",
    startDate: "2023",
    endDate: "2024 [Laid off due to company restructuring]",
    responsibilities: [
      "Led migration of a large-scale eCommerce platform from Shopify to Vue.js + NuxtJS, reducing operational costs while significantly improving frontend performance and platform flexibility. ",
      "Designed and implemented scalable frontend architecture patterns to support rapid feature development and long-term maintainability.",
      "Partnered closely with leadership and backend engineers to evolve shared platform functionality and improve integration reliability. ",
      "Improved application responsiveness, rendering performance, and user experience across high-traffic customer-facing workflows."
    ]
  },
  {
    id: "storage",
    title: "Front-End Software Engineer",
    company: "The Storage Group, Inc.",
    startDate: "2022",
    endDate: "2023",
    responsibilities: [
      "Built custom WordPress sites for enterprise clients, translating design specs into production-ready implementations.",
      "Debugged and resolved iOS/iPadOS platform issues in collaboration with senior Full-Stack engineers.",
      "Provided guidance, mentoring, and training to onboarded Front-End Developers."
    ]
  },
    {
    id: "freelance",
    title: "Freelance Full-Stack Engineer",
    company: "Self-Employed",
    startDate: "2019",
    endDate: "2022",
    responsibilities: [
      "Built Discord bots automating moderation for 10,000+ community members, reducing manual moderator workload by 80%.",
      "Served as a Freelance Full-Stack Engineer for River & Reef Aquaculture, prior to transitioning into enterprise full-stack roles.",
      "Rebuilt TravelAgent360 on WordPress, increasing client acquisition by 35% through improved UX and SEO optimization."
    ]
  },
];
