import { publicPagesCopy as uiCopy } from "../content/copy/public-pages.ts";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

export default function NotFound() {
  return (
    <Container className="py-16">
      <SectionHeading
        title={uiCopy.siteNotFound.title}
        description={uiCopy.siteNotFound.description}
      />
    </Container>
  );
}
