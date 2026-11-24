import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import ResumePage from "@/app/resume/page";
import { resume } from "@/content/resume";

describe("/resume page", () => {
  it("renders the complete résumé in one document", () => {
    render(<ResumePage />);

    expect(
      screen.getByRole("heading", { level: 1, name: resume.identity.name }),
    ).toBeInTheDocument();

    for (const section of [
      "Measurable results",
      "Technical skills",
      "Professional experience",
      "Selected engineering projects",
      "Geospatial AI projects",
      resume.security.title,
      "Personal projects and open source",
      "Education",
    ]) {
      expect(
        screen.getByRole("heading", { level: 2, name: section }),
      ).toBeInTheDocument();
    }

    for (const role of resume.experience) {
      expect(screen.getByText(role.organisation)).toBeInTheDocument();
    }
  });
});
