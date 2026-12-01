import { LegalDocument } from "@/components/LegalDocument";
import { SITE } from "@/config/site";
import { getPageMetadata } from "@/lib/seo";

export const metadata = getPageMetadata({
  title: `Terms of Service | ${SITE.name}`,
  description: `Read the terms of use for ${SITE.name}'s portfolio.`,
  path: "/legal/terms",
});

export default function TermsPage() {
  return <LegalDocument file="app/legal/terms/page.mdx" />;
}
