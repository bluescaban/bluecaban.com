import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ListenPlayer } from "@/components/media/ListenPlayer";
import { VideoShowcase } from "@/components/media/VideoShowcase";
import { SignalUiPlayground } from "@/components/signal-ui/SignalUiPlayground";
import { TrellisDemo } from "@/components/trellis/TrellisDemo";
import { KotoflowDemo } from "@/components/kotoflow/KotoflowDemo";
import { ZettleDemo } from "@/components/zettle/ZettleDemo";
import { EvalScorecard } from "@/components/evals/EvalScorecard";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE } from "@/lib/site";
import { CASE_STUDIES, getCaseStudyBySlug } from "@/lib/work-data";

export function generateStaticParams() {
  return CASE_STUDIES.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cs = getCaseStudyBySlug(slug);
  if (!cs) return {};

  const url = `${SITE.url}/work/${cs.slug}`;
  return {
    title: cs.title,
    description: cs.summary,
    alternates: { canonical: url },
    openGraph: {
      title: `${cs.title} — ${SITE.name}`,
      description: cs.summary,
      url,
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cs = getCaseStudyBySlug(slug);
  if (!cs) notFound();

  const currentIndex = CASE_STUDIES.findIndex((c) => c.slug === cs.slug);
  const nextStudy = CASE_STUDIES[(currentIndex + 1) % CASE_STUDIES.length];

  const creativeWorkJsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: cs.title,
    description: cs.summary,
    url: `${SITE.url}/work/${cs.slug}`,
    author: {
      "@type": "Person",
      name: SITE.name,
      url: SITE.url,
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      {
        "@type": "ListItem",
        position: 2,
        name: cs.title,
        item: `${SITE.url}/work/${cs.slug}`,
      },
    ],
  };

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <JsonLd data={creativeWorkJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />

      <Link
        href="/"
        className="font-mono-tabular text-xs hover:underline"
        style={{ color: "var(--muted)" }}
      >
        ← Back to Product Design Home
      </Link>

      <header className="mt-6">
        <p className="font-mono-tabular text-xs" style={{ color: "var(--accent)" }}>
          CASE STUDY {cs.number} {cs.anonymized ? "· ANONYMIZED FOR NDA" : ""}
        </p>
        <h1 className="font-display mt-2 text-4xl leading-tight sm:text-5xl" style={{ color: "var(--ink)" }}>
          {cs.title}
        </h1>
        <p className="mt-3 text-lg" style={{ color: "var(--muted)" }}>
          {cs.subtitle}
        </p>
      </header>

      {/* Scannable Metadata Strip */}
      <dl
        className="mt-8 grid gap-4 rounded-xl border p-5 text-xs sm:grid-cols-2"
        style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
      >
        <div>
          <dt className="font-mono-tabular uppercase" style={{ color: "var(--muted)" }}>
            Role
          </dt>
          <dd className="mt-1 font-medium" style={{ color: "var(--ink)" }}>
            {cs.role}
          </dd>
        </div>
        {cs.timeline && (
          <div>
            <dt className="font-mono-tabular uppercase" style={{ color: "var(--muted)" }}>
              Timeline
            </dt>
            <dd className="mt-1 font-medium" style={{ color: "var(--ink)" }}>
              {cs.timeline}
            </dd>
          </div>
        )}
        {cs.team && (
          <div>
            <dt className="font-mono-tabular uppercase" style={{ color: "var(--muted)" }}>
              Team
            </dt>
            <dd className="mt-1 font-medium" style={{ color: "var(--ink)" }}>
              {cs.team}
            </dd>
          </div>
        )}
        <div>
          <dt className="font-mono-tabular uppercase" style={{ color: "var(--muted)" }}>
            Outcome
          </dt>
          <dd className="mt-1 font-medium" style={{ color: "var(--accent)" }}>
            {cs.outcomeHighlight}
          </dd>
        </div>
      </dl>

      {/* Listen (Static TTS Audio Summary) */}
      {cs.audioSrc && (
        <ListenPlayer
          slug={cs.slug}
          title={cs.title}
          audioSrc={cs.audioSrc}
          captionsSrc={cs.audioSrc.replace(/\.mp3$/, ".vtt")}
          transcript={`${cs.title}. ${cs.summary} ${cs.tldr.join(" ")}`}
        />
      )}

      {/* Optional Hero / Demo Video */}
      {cs.heroVideoSrc && (
        <VideoShowcase
          slug={cs.slug}
          title={cs.title}
          src={cs.heroVideoSrc}
          mode="narrated"
        />
      )}

      {cs.slug === "kintaro-go" ? (
        <Image
          src="/work/kintaro-go-board.png"
          alt="Kintaro Go: an orange 13 by 13 Go board on black, beside a coaching panel with a proverb from Kintaro"
          width={1600}
          height={930}
          priority
          sizes="(min-width: 768px) 720px, 100vw"
          className="mt-8 h-auto w-full"
        />
      ) : null}

      {/* Interactive Signal UI Playground */}
      {cs.slug === "signal-ui" ? <SignalUiPlayground /> : null}

      {/* Interactive Trellis clean-room demo */}
      {cs.slug === "trellis-partner-hub" ? <TrellisDemo /> : null}

      {/* Interactive KotoFlow drill demo */}
      {cs.slug === "kotoflow" ? <KotoflowDemo /> : null}

      {/* Interactive Zettle synthetic RAG demo */}
      {cs.slug === "zettle" ? <ZettleDemo /> : null}

      {/* Live eval scorecard */}
      {cs.slug === "portfolio-ai-evals" ? <EvalScorecard /> : null}

      {/* TL;DR Box */}
      <section
        aria-label="TL;DR Summary"
        className="mt-8 rounded-xl border p-5"
        style={{ borderColor: "var(--border)", backgroundColor: "var(--surface-subtle)" }}
      >
        <p className="font-mono-tabular text-xs uppercase tracking-wider" style={{ color: "var(--accent)" }}>
          TL;DR (30-Second Read)
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm" style={{ color: "var(--ink)" }}>
          {cs.tldr.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      </section>

      {/* Question-style H2s with direct 1-2 sentence answers */}
      <div className="mt-12 space-y-10">
        {cs.qaSections.map((qa) => (
          <section key={qa.question}>
            <h2 className="font-display text-2xl sm:text-3xl" style={{ color: "var(--ink)" }}>
              {qa.question}
            </h2>
            <p className="mt-3 text-base font-medium leading-relaxed" style={{ color: "var(--ink)" }}>
              {qa.answer}
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
              {qa.details.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      {/* Next Case Study */}
      <nav
        aria-label="Next case study"
        className="mt-16 border-t pt-8"
        style={{ borderColor: "var(--border)" }}
      >
        <p className="font-mono-tabular text-xs uppercase" style={{ color: "var(--muted)" }}>
          Next Case Study
        </p>
        <Link
          href={`/work/${nextStudy.slug}`}
          className="font-display mt-1 inline-block text-2xl hover:underline"
          style={{ color: "var(--ink)" }}
        >
          {nextStudy.number}. {nextStudy.title} →
        </Link>
      </nav>
    </article>
  );
}
