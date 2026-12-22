import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildPageMetadata, caseStudies } from "@/content";
import { ButtonLink, Heading, Section, TextLink } from "@/app/components/ui";

type CaseStudyPageProps = { params: Promise<{ slug: string }> };

/** Only slugs in `content/caseStudies.ts` exist; anything else is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

async function getCaseStudy(params: CaseStudyPageProps["params"]) {
  const { slug } = await params;
  const caseStudy = caseStudies.find((c) => c.slug === slug);
  if (!caseStudy) notFound();
  return caseStudy;
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug, title, summary, lastModified } = await getCaseStudy(params);
  return buildPageMetadata({
    title: `${title} case study`,
    description: summary,
    path: `/projects/${slug}`,
    lastModified,
  });
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { title, summary, facts, sections, links } = await getCaseStudy(params);

  return (
    <Section>
      <p className="mb-6 text-sm">
        <TextLink href="/projects">All projects</TextLink>
      </p>
      <Heading as="h1" description={summary}>
        {title}
      </Heading>

      <dl className="mb-12 grid gap-x-8 gap-y-5 border-y border-border py-6 sm:grid-cols-2 lg:grid-cols-4">
        {facts.map((fact) => (
          <div key={fact.label} className="min-w-0">
            <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {fact.label}
            </dt>
            <dd className="mt-1 text-sm font-medium text-foreground">
              {fact.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="max-w-3xl space-y-10">
        {sections.map((section) => (
          <section key={section.heading}>
            <Heading as="h2">{section.heading}</Heading>
            <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.code ? (
                <pre
                  tabIndex={0}
                  aria-label="Example code"
                  role="region"
                  className="overflow-x-auto rounded-md border border-border bg-muted/40 p-4 font-mono text-sm leading-relaxed text-foreground"
                >
                  <code>{section.code}</code>
                </pre>
              ) : null}
              {section.bullets ? (
                <ul className="list-disc space-y-2 pl-5">
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          </section>
        ))}
      </div>

      <div className="mt-12 flex flex-wrap gap-2.5 sm:gap-3">
        {links.map((link, index) => (
          <ButtonLink
            key={link.href}
            href={link.href}
            variant={index === 0 ? "primary" : "secondary"}
          >
            {link.label}
          </ButtonLink>
        ))}
      </div>
    </Section>
  );
}
