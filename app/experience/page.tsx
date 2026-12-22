import type { Metadata } from "next";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";

export const metadata: Metadata = {
  title: "Experience | Joseph Gitau Chege",
  description:
    "Professional experience and education of Joseph Gitau Chege across IT operations, fintech, infrastructure, and product delivery.",
};

const experience = [
  {
    role: "Engineering Team Lead & Head of IT",
    company: "Steadfast Academy",
    period: "Apr 2025 - Sep 2026",
    bullets: [
      "Designed and maintained infrastructure supporting about 800 concurrent users at about 99.9% uptime; improved reliability, operational efficiency and Azure resource utilization.",
      "Oversaw IT infrastructure, cloud operations, cybersecurity assessments and technical policies across the organization.",
      "Led four multidisciplinary teams (software engineering, AI, robotics and educational technology), set priorities, workplans and delivery expectations, and handled recruitment.",
      "Led enterprise systems implementation, including Odoo 16 and Dynamics 365 Business Central, with an in-house ERP, Power BI reporting and Power Automate workflows replacing manual processes.",
      "Restored billing operations in one month with an Odoo 16 solution after the previous system failed, keeping administration running until the in-house ERP went live.",
      "Owned IT procurement, maintenance and system upgrades, including vendor selection and day-to-day vendor coordination.",
      "Built Redis-backed ERP services and delivered the parent-facing mobile app connected to the ERP, working with administrators and parents as users.",
    ],
  },
  {
    role: "Founder & Technical Lead",
    company: "Gasaki Systems (Gasaki Transit)",
    period: "Ongoing",
    bullets: [
      "Lead architecture and development of a transport operations platform covering matatu revenue reconciliation, fleet tracking and operational visibility.",
      "Develop the technical and commercial foundations of the venture, including product validation, business modelling and prospective industry partnerships.",
    ],
  },
  {
    role: "Operations Manager & Technical Lead",
    company: "Barbah Games",
    period: "Present",
    bullets: [
      "Oversee day-to-day operations and provide technical leadership across events, infrastructure and production.",
      "Coordinate technical requirements, equipment and event execution, and work with partners and stakeholders to deliver LAN events, tournaments and hackathons.",
    ],
  },
  {
    role: "Esports Consultant",
    company: "MovieJabber",
    period: "2025 - Present",
    bullets: [
      "Advise on esports programming, event planning and technical delivery; active organizer of Lanarchy, the LAN event hosted by MovieJabber.",
    ],
  },
  {
    role: "Software Consultant (Solo Developer)",
    company: "Gituamba Girls School",
    period: "Jan 2024 - Mar 2025",
    bullets: [
      "Sole technical owner of the school's systems; built Business Central extensions, reports and integrations connecting finance and administration workflows.",
    ],
  },
  {
    role: "Software Engineering Intern",
    company: "VisionFund Kenya",
    period: "Oct - Dec 2023",
    bullets: [
      "Developed backend features in Spring Boot within a microfinance (regulated financial services) environment.",
    ],
  },
  {
    role: "Freelance Software Developer",
    company: "Independent clients",
    period: "2021 - Jan 2024",
    bullets: [
      "Delivered software projects for independent clients while completing a degree.",
    ],
  },
] as const;

const education = [
  {
    degree: "B.Sc. Computer Science",
    institution: "Umma University, Nairobi",
    period: "2021 - 2024",
  },
] as const;

export default function ExperiencePage() {
  return (
    <div className="page-shell">
      <SiteHeader />

      <main id="main-content" tabIndex={-1}>
        <section className="section" aria-labelledby="intro-title">
          <div className="content-column">
            <p className="section-kicker">Experience</p>
            <h1 className="section-title" id="intro-title">
              Where I&apos;ve led and built.
            </h1>
            <p className="body-text">
              5+ years running and improving business-critical systems across IT
              operations, fintech, infrastructure, and product delivery.
            </p>
          </div>
        </section>

        <section className="section" aria-labelledby="career-title">
          <div className="content-column">
            <p className="section-kicker">Roles</p>
            <h2 className="section-title" id="career-title">Professional experience.</h2>
            {experience.map((item, index) => (
              <article
                key={`${item.company}-${item.role}`}
                className={`experience-item${index === experience.length - 1 ? " experience-item--last" : ""}`}
              >
                <div className="experience-meta">
                  <span>{item.company}</span>
                  <span>{item.period}</span>
                </div>
                <h3 className="experience-role">{item.role}</h3>
                <ul className="role-list">
                  {item.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="section" aria-labelledby="education-title">
          <div className="content-column">
            <p className="section-kicker">Education</p>
            <h2 className="section-title" id="education-title">Education.</h2>
            {education.map((item) => (
              <article className="education-row" key={`${item.degree}-${item.institution}`}>
                <p className="education-row__institution">{item.institution}</p>
                <h3>{item.degree}</h3>
                <p className="education-row__period">{item.period}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section" aria-labelledby="notes-title">
          <div className="content-column">
            <p className="section-kicker">Field notes</p>
            <h2 className="section-title" id="notes-title">What I optimise for.</h2>
            <dl className="spec-list">
              <div className="spec-row">
                <dt className="spec-label">Uptime with context</dt>
                <dd className="spec-value">
                  99.9% is a floor, not the story; the story is what users never
                  noticed.
                </dd>
              </div>
              <div className="spec-row">
                <dt className="spec-label">Boring systems</dt>
                <dd className="spec-value">
                  Fewer moving parts, clear runbooks, and upgrades nobody has to
                  announce.
                </dd>
              </div>
              <div className="spec-row">
                <dt className="spec-label">Teams that ship</dt>
                <dd className="spec-value">
                  Four engineering teams, shared priorities, and decisions close
                  to the work.
                </dd>
              </div>
            </dl>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
