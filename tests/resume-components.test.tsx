import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { resume } from "@/content/resume";
import { ResumeHeader } from "@/components/resume/ResumeHeader";
import { ResumeNav } from "@/components/resume/ResumeNav";
import { ResumeHighlights } from "@/components/resume/ResumeHighlights";
import { ResumeExperience } from "@/components/resume/ResumeExperience";
import { ResumeProjectGroupSection } from "@/components/resume/ResumeProjects";

describe("résumé components", () => {
  it("shows the identity, summary and PDF download", () => {
    render(<ResumeHeader />);

    expect(
      screen.getByRole("heading", { level: 1, name: resume.identity.name }),
    ).toBeInTheDocument();
    expect(screen.getByText(resume.identity.email)).toHaveAttribute(
      "href",
      `mailto:${resume.identity.email}`,
    );
    expect(screen.getByRole("link", { name: "Download PDF" })).toHaveAttribute(
      "href",
      resume.identity.pdfPath,
    );
  });

  it("links to every résumé section", () => {
    render(<ResumeNav />);

    expect(screen.getByRole("navigation", { name: "Résumé sections" })).toBeInTheDocument();
    const expectedLinks = [
      { label: "Results", href: "#highlights" },
      { label: "Experience", href: "#experience" },
      { label: "Geospatial AI", href: "#geospatial" },
      { label: "Education", href: "#education" },
    ];
    for (const link of expectedLinks) {
      expect(screen.getByRole("link", { name: link.label })).toHaveAttribute(
        "href",
        link.href,
      );
    }
  });

  it("renders all measurable results", () => {
    render(<ResumeHighlights />);

    for (const metric of resume.highlights) {
      expect(screen.getByText(metric.value)).toBeInTheDocument();
      expect(screen.getByText(metric.label)).toBeInTheDocument();
    }
  });

  it("renders every role and its periods", () => {
    render(<ResumeExperience />);

    for (const role of resume.experience) {
      expect(screen.getByText(role.title)).toBeInTheDocument();
      expect(screen.getByText(role.period)).toBeInTheDocument();
    }
  });

  it("renders project stacks and source links", () => {
    const engineering = resume.projectGroups[0];
    if (!engineering) throw new Error("Missing engineering projects");

    render(<ResumeProjectGroupSection group={engineering} eyebrow="05" />);

    for (const project of engineering.projects) {
      expect(screen.getByText(project.title)).toBeInTheDocument();
    }
    for (const project of engineering.projects.filter((item) => item.href)) {
      expect(
        screen.getByRole("link", { name: `View source for ${project.title}` }),
      ).toHaveAttribute("href", project.href);
    }
  });
});
