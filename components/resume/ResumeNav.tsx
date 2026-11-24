const sections = [
  { id: "highlights", label: "Results" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "engineering", label: "Engineering" },
  { id: "geospatial", label: "Geospatial AI" },
  { id: "security", label: "Security" },
  { id: "personal-projects", label: "Personal projects" },
  { id: "education", label: "Education" },
] as const;

export function ResumeNav() {
  return (
    <nav
      aria-label="Résumé sections"
      className="resume-no-print border-b-4 border-color-ink bg-color-panel"
    >
      <ul className="container-acid flex gap-3 overflow-x-auto py-3">
        {sections.map((section) => (
          <li key={section.id} className="shrink-0">
            <a
              href={`#${section.id}`}
              className="btn-acid btn-outline-acid btn-acid-sm text-color-panel-ink border-color-panel-ink whitespace-nowrap"
            >
              {section.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

ResumeNav.displayName = "ResumeNav";
