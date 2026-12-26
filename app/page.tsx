import ArtworkRotation from "@/components/ui/ArtworkRotation";
import { SITE_NAME, SITE_URL } from "@/config/site";

// The landing page intentionally remains independent from the sidebar layout.
export const dynamic = "force-static";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  alternateName: "varungoyal.me",
  url: SITE_URL,
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ArtworkRotation />
    </>
  );
}
