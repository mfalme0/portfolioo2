import type { Metadata } from "next";
import { resume } from "@/content/resume";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { ResumeHeader } from "@/components/resume/ResumeHeader";
import { ResumeNav } from "@/components/resume/ResumeNav";
import { ResumeHighlights } from "@/components/resume/ResumeHighlights";
import { ResumeSkills } from "@/components/resume/ResumeSkills";
import { ResumeExperience } from "@/components/resume/ResumeExperience";
import { ResumeProjectGroupSection } from "@/components/resume/ResumeProjects";
import { ResumeNoteGroups } from "@/components/resume/ResumeNotes";
import { ResumeEducation } from "@/components/resume/ResumeEducation";

export const metadata: Metadata = {
  title: "Résumé",
  description: `${resume.identity.title} — experience, skills, projects, leadership and education.`,
};

const [engineering, geospatial] = resume.projectGroups;

export default function ResumePage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <ResumeHeader />
        <ResumeNav />

        <ResumeHighlights />
        <ResumeSkills />
        <ResumeExperience />

        {engineering ? (
          <ResumeProjectGroupSection group={engineering} eyebrow="04" />
        ) : null}
        {geospatial ? (
          <ResumeProjectGroupSection group={geospatial} eyebrow="05" />
        ) : null}

        <ResumeNoteGroups
          id={resume.security.id}
          title={resume.security.title}
          eyebrow="06"
          groups={[resume.security]}
        />
        <ResumeNoteGroups
          id="personal-projects"
          title="Personal projects and open source"
          eyebrow="07"
          intro="A self-directed portfolio of product-minded, full-stack engineering beyond the day job, spanning web, desktop, mobile, embedded and game systems, applying the same reliability and systems-design habits used in professional backend work."
          groups={resume.personalProjects}
        />
        <ResumeEducation />
      </main>
      <SiteFooter />
    </>
  );
}
