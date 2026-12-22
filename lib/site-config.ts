export const site = {
  name: "MARDE",
  legalName: "MARDE Inc.",
  description: "MARDE is developing a human-directed drone and ground robot for outdoor AED and tourniquet delivery in New Jersey. Pre-prototype; no deployed systems.",
  tagline: "Response Starts Before Arrival",
  email: "team@mardeinc.com",
  instagram: "https://www.instagram.com/marde.inc",
  instagramHandle: "@marde.inc",
  tiktok: "https://www.tiktok.com/@marde.inc",
  tiktokHandle: "@marde.inc",
  // Public profile verified against the canonical domain, legal name and team email.
  crunchbase: "https://www.crunchbase.com/organization/marde",
  linkedin: "https://www.linkedin.com/company/mardeinc/",
  wellfound: "https://wellfound.com/company/marde",
  donateUrl: "https://www.gofundme.com/f/help-marde-build-the-future-of-emergency-response",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://mardeinc.com",
  formspreeFormId: process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID || "mrpzqyak",
} as const;

export const nav = [
  ["Home", "/"],
  ["Technology", "/technology/"],
  ["Team", "/team/"],
  ["Mission", "/mission/"],
  ["Support", "/support/"],
] as const;
