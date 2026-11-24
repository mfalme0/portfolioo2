import { describe, expect, it } from "vitest";
import { resume } from "@/content/resume";

const placeholderPattern = /todo|tbd|placeholder|lorem ipsum/i;

describe("résumé data", () => {
  it("describes one identifiable person with working contact routes", () => {
    expect(resume.identity.name).toBeTruthy();
    expect(resume.identity.email).toMatch(/^[^@\s]+@[^@\s]+\.[^@\s]+$/);
    expect(resume.identity.phone.replace(/\s/g, "")).toMatch(/^\+254\d+$/);
    expect(resume.identity.links.length).toBeGreaterThan(0);
    for (const link of resume.identity.links) {
      expect(link.href).toMatch(/^https:\/\//);
    }
    expect(resume.identity.pdfPath).toBe("/Joseph_Chege.pdf");
  });

  it("uses unique ids for every repeatable entry", () => {
    const ids = [
      ...resume.highlights.map((item) => item.id),
      ...resume.skills.map((item) => item.id),
      ...resume.experience.map((item) => item.id),
      ...resume.projectGroups.map((item) => item.id),
      ...resume.projectGroups.flatMap((group) =>
        group.projects.map((project) => project.slug),
      ),
      ...resume.personalProjects.map((item) => item.id),
    ];

    expect(new Set(ids).size).toBe(ids.length);
  });

  it("keeps every experience entry complete", () => {
    for (const role of resume.experience) {
      expect(role.title).toBeTruthy();
      expect(role.organisation).toBeTruthy();
      expect(role.period).toBeTruthy();
      expect(role.sections.length).toBeGreaterThan(0);
      for (const section of role.sections) {
        expect(section.heading).toBeTruthy();
        expect(section.points.length).toBeGreaterThan(0);
      }
    }
  });

  it("keeps every project complete", () => {
    for (const group of resume.projectGroups) {
      expect(group.projects.length).toBeGreaterThan(0);
      for (const project of group.projects) {
        expect(project.title).toBeTruthy();
        expect(project.stack.length).toBeGreaterThan(0);
        expect(project.points.length).toBeGreaterThan(0);
        if (project.href) expect(project.href).toMatch(/^https:\/\//);
      }
    }
  });

  it("contains no placeholder copy", () => {
    const serialized = JSON.stringify(resume);
    expect(serialized).not.toMatch(placeholderPattern);
  });
});
