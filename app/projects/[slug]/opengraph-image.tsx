import { caseStudies, seo, site } from "@/content";
import { createOgImage, ogContentType, ogSize } from "@/app/lib/og-image";

export const alt = `Case study · ${seo.siteName}`;
export const size = ogSize;
export const contentType = ogContentType;
export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const caseStudy = caseStudies.find((c) => c.slug === slug);

  return createOgImage({
    title: caseStudy?.title ?? seo.projects.title,
    subtitle: `Case study · ${site.person.name}`,
    description: caseStudy?.summary ?? seo.projects.description,
  });
}
