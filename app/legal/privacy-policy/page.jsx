import { LegalDocument } from "@/components/LegalDocument";
import { SITE } from "@/config/site";
import { getPageMetadata } from "@/lib/seo";

export const metadata = getPageMetadata({
  title: `Privacy Policy | ${SITE.name}`,
  description: `Read how ${SITE.name}'s portfolio handles enquiries and visitor information.`,
  path: "/legal/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return <LegalDocument file="legal/privacy-policy.md" />;
}
