// lib/site.ts
const envUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");

export const site = {
  name: "Rör & Värme AB",
  url: envUrl || "https://example.se",
  title: "Rörmokare i Norrtälje | Luft–vattenvärmepumpar & VVS",
  description:
    "Certifierad rörmokarfirma med specialitet inom luft–vattenvärmepumpar, VVS-arbeten och service för privatpersoner och företag.",
  locale: "sv_SE",
  ogImage: "/og-default.jpg",
  themeColor: "#0B0B0F",
};
