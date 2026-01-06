import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

// TODO: byt till import { site } from "@/lib/site"; och använd site.url när du vill
const SITE_URL = "https://example.se"; // byt sen

// Om du vill aktivera statisk metadata senare kan vi koppla den till lib/site.ts
// export const metadata: Metadata = {
//   title: "Rörmokare i [Stad] – Luft–vattenvärmepumpar & VVS",
//   description:
//     "Certifierad rörmokarfirma med specialitet inom luft–vattenvärmepumpar, VVS-arbeten och service för privatpersoner och företag.",
//   openGraph: {
//     title: "Rörmokare i [Stad] – Luft–vattenvärmepumpar & VVS",
//     description:
//       "Luft–vattenvärmepumpar, installation, service och VVS. Snabb återkoppling och tydliga priser.",
//     type: "website",
//     url: SITE_URL,
//   },
// };

export default function Page() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "Rör & Värme AB",
      url: SITE_URL,
      email: "info@example.se",
      sameAs: [], // lägg sociala länkar senare
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "Rör & Värme AB",
      url: SITE_URL,
      inLanguage: "sv-SE",
      publisher: {
        "@type": "Organization",
        name: "Rör & Värme AB",
        url: SITE_URL,
      },
    },
  ];

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* HERO (CTA fixar vi senare) */}
      <section className="mx-auto max-w-6xl px-6 py-14 md:py-20">
        <p className="inline-flex items-center rounded-full border border-border bg-bg/60 px-3 py-1 text-xs text-fg/70">
          Rör & Värme • Luft–vattenvärmepumpar & VVS
        </p>

        <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
          Trygg installation & service av luft–vattenvärmepumpar.
        </h1>

        <p className="mt-4 max-w-2xl text-base leading-relaxed text-fg/75">
          Vi hjälper privatpersoner och företag med luft–vattenvärmepumpar,
          VVS-installationer och löpande service. Tydlig återkoppling, noggrant
          utfört och enkelt att komma i kontakt med oss.
        </p>

        {/* Placeholder – vi sätter rätt hero + CTA senare */}
        <div className="mt-7 flex flex-wrap gap-3">
          <Button size="lg">Begär offert</Button>
          <Link
            href="/tjanster"
            className="inline-flex items-center rounded-xl border border-fg/15 px-5 py-3 text-sm font-medium text-fg hover:bg-fg/5"
          >
            Se tjänster →
          </Link>
          <Link
            href="/kontakt"
            className="inline-flex items-center rounded-xl bg-primary/10 px-4 py-3 text-sm font-medium text-primary hover:bg-primary/15"
          >
            Kontakta oss →
          </Link>
        </div>

        <div className="mt-8 flex flex-wrap gap-4 text-sm text-fg/70">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-accent" />
            <span>Luft–vattenvärmepumpar</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-accent" />
            <span>Installation & service</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-accent" />
            <span>VVS-arbeten & felsökning</span>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="mx-auto max-w-6xl px-6 pb-16">
        <div className="grid gap-6 md:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>Luft–vattenvärmepumpar</CardTitle>
              <CardDescription>
                Rådgivning, installation och byte.
              </CardDescription>
            </CardHeader>
            <CardContent className="text-sm text-fg/75">
              Vi hjälper dig välja rätt lösning och ser till att installationen
              blir korrekt, effektiv och snyggt utförd – från planering till
              driftsättning.
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Service & underhåll</CardTitle>
              <CardDescription>
                Förebygg driftstopp och sänk energikostnaden.
              </CardDescription>
            </CardHeader>
            <CardContent className="text-sm text-fg/75">
              Regelbunden service ger stabilare drift och längre livslängd. Vi
              går igenom systemet, kontrollerar funktion och åtgärdar slitage i
              tid.
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>VVS & rörarbeten</CardTitle>
              <CardDescription>
                Installation, reparation och felsökning.
              </CardDescription>
            </CardHeader>
            <CardContent className="text-sm text-fg/75">
              Badrum, kök, blandare, läckage eller omdragning av rör – vi
              hjälper dig snabbt vidare med ett tryggt och fackmässigt resultat.
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="rounded-2xl border border-fg/10 bg-primary/8 p-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-semibold tracking-tight">
              Vill du ha offert på luft–vattenvärmepump eller VVS?
            </h2>
            <p className="mt-2 text-fg/75">
              Beskriv kort vad du behöver hjälp med, så återkommer vi med ett
              förslag på lösning och nästa steg.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/kontakt"
                className="inline-flex items-center rounded-xl bg-primary px-4 py-2 text-sm font-medium text-white hover:opacity-90"
              >
                Kontakta oss →
              </Link>
              <Link
                href="/tjanster"
                className="inline-flex items-center rounded-xl border border-fg/15 px-4 py-2 text-sm font-medium text-fg hover:bg-fg/5"
              >
                Se tjänster →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
