import { publicPagesCopy as uiCopy } from "../../../../content/copy/public-pages.ts";
import Link from "next/link";
import { buttonClasses } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

export default function ProjectNotFound() {
  return (
    <Container className="py-16">
      <SectionHeading
        title={uiCopy.projectsSlugNotFound.title}
        description={uiCopy.projectsSlugNotFound.description}
      />
      <div className="mt-8">
        <Link className={buttonClasses({ variant: "secondary" })} href="/projects">
          {uiCopy.projectsSlugNotFound.link}
        </Link>
      </div>
    </Container>
  );
}
