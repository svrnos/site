export const SITE = "https://svrnos.com";

export const PAGE_LINKEDIN = "https://www.linkedin.com/company/svrnos";

export const ORGANISATION = {
  "@type": "Organization",
  "@id": `${SITE}/#organization`,
  name: "SVRNOS",
  url: SITE,
  logo: `${SITE}/favicon.svg`,
  email: "contact@svrnos.com",
  sameAs: [PAGE_LINKEDIN],
};
