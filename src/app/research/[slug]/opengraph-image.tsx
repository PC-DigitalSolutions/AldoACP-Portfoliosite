import { cardAlt, cardSize, renderResearchCard, researchStaticParams } from "./og-card";

export const runtime = "nodejs";
export const alt = cardAlt;
export const size = cardSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return researchStaticParams();
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return renderResearchCard(slug);
}
