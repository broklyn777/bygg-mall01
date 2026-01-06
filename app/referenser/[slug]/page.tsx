import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { cases, getCaseBySlug } from "@/content/cases";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://example.se";

export function generateStaticParams() {
  return cases.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const c = getCaseBySlug(slug);

  if (!c) {
    return {
      title: "Referens saknas",
      robots: { index: false, follow: false },
    };
  }

  const pageUrl = `${SITE_URL}/referenser/${c.slug}`;
  const ogUrl = c.ogImage ? `${SITE_URL}${c.ogImage}` : undefined;

  return {
    title: `${c.title} – referens`,
    description: c.excerpt,
    alternates: { canonical: pageUrl },
    openGraph: {
      title: `${c.title} – referens`,
      description: c.excerpt,
      type: "article",
      url: pageUrl,
      images: ogUrl
        ? [{ url: ogUrl, width: 1200, height: 630, alt: c.title }]
        : undefined,
    },
  };
}

export default async function ReferensSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const c = getCaseBySlug(slug);
  if (!c) return notFound();

  const pageUrl = `${SITE_URL}/referenser/${c.slug}`;

  const creativeWork = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: c.title,
    description: c.excerpt,
    url: pageUrl,
    inLanguage: "sv-SE",
    creator: { "@type": "Organization", name: "Företaget", url: SITE_URL },
    about: c.about ?? [],
    isPartOf: {
      "@type": "CollectionPage",
      name: "Referenser",
      url: `${SITE_URL}/referenser`,
    },
  };

  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Start", item: `${SITE_URL}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: "Referenser",
        item: `${SITE_URL}/referenser`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: `${c.title} – referens`,
        item: pageUrl,
      },
    ],
  };

  const jsonLd = [creativeWork, breadcrumbs];

  return (
    <article className="mx-auto max-w-4xl px-6 py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header>
        <p className="text-sm text-fg/70">
          <Link href="/referenser" className="text-primary hover:underline">
            Referenser
          </Link>{" "}
          <span className="text-fg/50">/</span> Referens
        </p>

        <h1 className="mt-2 text-3xl font-semibold tracking-tight">
          {c.title}
        </h1>

        <p className="mt-3 text-fg/70">{c.overviewIntro ?? c.excerpt}</p>
      </header>

      {c.coverImage ? (
        <div className="mt-8 overflow-hidden rounded-2xl border border-border">
          <Image
            src={c.coverImage}
            alt={c.title}
            className="h-auto w-full"
            priority
            width={1200}
            height={600}
          />
        </div>
      ) : null}

      {c.stack?.length || c.principles?.length ? (
        <section className="mt-10 grid gap-6 md:grid-cols-2">
          {c.stack?.length ? (
            <div className="rounded-2xl border border-border bg-bg p-6">
              <h2 className="text-base font-semibold">Utförande</h2>
              <ul className="mt-3 space-y-1 text-sm text-fg/70">
                {c.stack.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ) : null}

          {c.principles?.length ? (
            <div className="rounded-2xl border border-border bg-bg p-6">
              <h2 className="text-base font-semibold">Vår metod</h2>
              <ul className="mt-3 space-y-1 text-sm text-fg/70">
                {c.principles.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ) : null}
        </section>
      ) : null}

      {c.structureText ? (
        <section className="mt-6 rounded-2xl border border-border bg-bg p-6">
          <h2 className="text-base font-semibold">Beskrivning</h2>
          <p className="mt-2 text-sm text-fg/70">{c.structureText}</p>

          {c.links?.length ? (
            <div className="mt-4 flex flex-wrap gap-3">
              {c.links.map((l) => {
                const isExternal = l.href.startsWith("http");
                return isExternal ? (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={
                      l.href === c.externalUrl
                        ? "inline-flex items-center rounded-xl bg-primary px-4 py-2 text-sm font-medium text-white hover:opacity-90"
                        : "inline-flex items-center rounded-xl border border-border px-4 py-2 text-sm font-medium text-fg hover:bg-fg/5"
                    }
                  >
                    {l.label}
                  </a>
                ) : (
                  <Link
                    key={l.href}
                    href={l.href}
                    className="inline-flex items-center rounded-xl border border-border px-4 py-2 text-sm font-medium text-fg hover:bg-fg/5"
                  >
                    {l.label}
                  </Link>
                );
              })}
            </div>
          ) : null}
        </section>
      ) : c.externalUrl ? (
        <section className="mt-6 rounded-2xl border border-border bg-bg p-6">
          <h2 className="text-base font-semibold">Länk</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={c.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-xl bg-primary px-4 py-2 text-sm font-medium text-white hover:opacity-90"
            >
              Läs mer →
            </a>
          </div>
        </section>
      ) : null}

      <section className="mt-10 rounded-2xl border border-border bg-primary/10 p-6">
        <h2 className="text-base font-semibold">Vill du ha offert?</h2>
        <p className="mt-2 text-sm text-fg/70">
          Hör av dig så tittar vi på ditt behov och återkommer med nästa steg.
        </p>
        <div className="mt-4">
          <Link
            href="/kontakt"
            className="inline-flex items-center rounded-xl bg-primary px-4 py-2 text-sm font-medium text-white hover:opacity-90"
          >
            Kontakta oss →
          </Link>
        </div>
      </section>
    </article>
  );
}
