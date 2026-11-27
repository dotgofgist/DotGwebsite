import { publicPagesCopy as uiCopy } from "../../../../content/copy/public-pages.ts";
import Link from "next/link";
import { buttonClasses } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

export default function NoticeNotFound() {
  return (
    <Container className="py-16">
      <SectionHeading
        title={uiCopy.noticesSlugNotFound.title}
        description={uiCopy.noticesSlugNotFound.description}
      />
      <div className="mt-8">
        <Link className={buttonClasses({ variant: "secondary" })} href="/notices">
          {uiCopy.noticesSlugNotFound.link}
        </Link>
      </div>
    </Container>
  );
}
