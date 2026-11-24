/**
 * Regenerates public/Joseph_Chege.pdf from content/resume.ts.
 *
 * The website and the PDF share the same structured résumé data, so a change
 * made in content/resume.ts is reflected in both places by one command:
 *   npm run resume:pdf
 */
import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import PDFDocument from "pdfkit";
import { resume } from "../content/resume.ts";

const PAGE_WIDTH = 595.28;
const PAGE_HEIGHT = 841.89;
const MARGIN = 44;
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN * 2;
const OUTPUT = resolve("public/Joseph_Chege.pdf");

const ascii = (value) =>
  value
    .replace(/[–—−]/g, "-")
    .replace(/·/g, "|")
    .replace(/→/g, "->")
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/…/g, "...")
    .replace(/\u00a0/g, " ");

const doc = new PDFDocument({
  size: "A4",
  margin: MARGIN,
  bufferPages: true,
  info: {
    Title: `${resume.identity.name} - Resume`,
    Author: resume.identity.name,
    Subject: resume.identity.title,
    Keywords: "backend, distributed systems, geospatial AI, cloud, security",
  },
});

const chunks = [];
doc.on("data", (chunk) => chunks.push(chunk));
const finished = new Promise((done) => doc.on("end", done));

const ensureSpace = (height) => {
  if (doc.y + height > PAGE_HEIGHT - MARGIN - 28) doc.addPage();
};

const rule = () => {
  ensureSpace(18);
  doc
    .save()
    .moveTo(MARGIN, doc.y)
    .lineTo(PAGE_WIDTH - MARGIN, doc.y)
    .lineWidth(1)
    .strokeColor("#2A3BFF")
    .stroke()
    .restore();
  doc.moveDown(0.4);
};

const sectionTitle = (title) => {
  ensureSpace(42);
  doc.moveDown(0.55);
  doc
    .font("Helvetica-Bold")
    .fontSize(12)
    .fillColor("#D6008F")
    .text(ascii(title.toUpperCase()), MARGIN, doc.y, {
      width: CONTENT_WIDTH,
    });
  rule();
};

const subTitle = (title) => {
  ensureSpace(28);
  doc.moveDown(0.35);
  doc
    .font("Helvetica-Bold")
    .fontSize(10.5)
    .fillColor("#111111")
    .text(ascii(title), MARGIN, doc.y, { width: CONTENT_WIDTH });
};

const paragraph = (text, { indent = 0, muted = false } = {}) => {
  ensureSpace(24);
  doc
    .font("Helvetica")
    .fontSize(9.3)
    .fillColor(muted ? "#444444" : "#111111")
    .text(ascii(text), MARGIN + indent, doc.y, {
      width: CONTENT_WIDTH - indent,
      lineGap: 2.2,
      align: "left",
    });
};

const bullet = (text, { indent = 0 } = {}) => {
  ensureSpace(20);
  const x = MARGIN + indent + 10;
  doc
    .font("Helvetica")
    .fontSize(9.1)
    .fillColor("#111111")
    .text(`- ${ascii(text)}`, x, doc.y, {
      width: CONTENT_WIDTH - indent - 10,
      lineGap: 1.6,
    });
};

// --- Header -----------------------------------------------------------------
doc
  .font("Helvetica-Bold")
  .fontSize(22)
  .fillColor("#111111")
  .text(ascii(resume.identity.name), MARGIN, doc.y, { width: CONTENT_WIDTH });
doc
  .font("Helvetica-Bold")
  .fontSize(11)
  .fillColor("#2A3BFF")
  .text(ascii(resume.identity.title), MARGIN, doc.y + 2, {
    width: CONTENT_WIDTH,
  });
paragraph(
  `${resume.identity.location} | ${resume.identity.email} | ${resume.identity.phone}`,
  { muted: true },
);
paragraph(
  resume.identity.links.map((link) => `${link.label}: ${link.href}`).join(" | "),
  { muted: true },
);
rule();

// --- Summary ----------------------------------------------------------------
sectionTitle("Professional summary");
paragraph(resume.summary);

// --- Results ----------------------------------------------------------------
sectionTitle("Measurable results");
for (const metric of resume.highlights) {
  bullet(`${metric.value} - ${metric.label}${metric.note ? ` (${metric.note})` : ""}`);
}

// --- Skills -----------------------------------------------------------------
sectionTitle("Technical skills");
for (const group of resume.skills) {
  subTitle(group.title);
  paragraph(group.items.join(" | "));
}

// --- Experience -------------------------------------------------------------
sectionTitle("Professional experience");
for (const role of resume.experience) {
  ensureSpace(46);
  subTitle(`${role.title} | ${role.organisation}`);
  paragraph(role.period, { muted: true });
  for (const section of role.sections) {
    subTitle(section.heading);
    for (const point of section.points) bullet(point, { indent: 8 });
  }
}

// --- Projects ---------------------------------------------------------------
for (const group of resume.projectGroups) {
  sectionTitle(group.title);
  if (group.intro) paragraph(group.intro);
  for (const project of group.projects) {
    subTitle(project.title);
    paragraph(`Stack: ${project.stack.join(", ")}`, { muted: true });
    for (const point of project.points) bullet(point, { indent: 8 });
  }
}

// --- Security ---------------------------------------------------------------
sectionTitle(resume.security.title);
for (const point of resume.security.points) bullet(point);

// --- Personal projects ------------------------------------------------------
sectionTitle("Personal projects and open source");
for (const group of resume.personalProjects) {
  subTitle(group.title);
  for (const point of group.points) bullet(point, { indent: 8 });
}

// --- Education --------------------------------------------------------------
sectionTitle("Education and development");
subTitle(`${resume.education.degree} | ${resume.education.institution}`);
paragraph(resume.education.period, { muted: true });
for (const detail of resume.education.details) bullet(detail);
subTitle("Professional development");
paragraph(resume.professionalDevelopment);

// Footers are added only after all pages exist, so the total is correct.
const pageRange = doc.bufferedPageRange();
for (let page = pageRange.start; page < pageRange.start + pageRange.count; page += 1) {
  doc.switchToPage(page);
  doc
    .font("Helvetica")
    .fontSize(8)
    .fillColor("#666666")
    .text(ascii(resume.identity.name), MARGIN, PAGE_HEIGHT - MARGIN - 12, {
      width: CONTENT_WIDTH / 2,
      lineBreak: false,
    });
  doc.text(`Page ${page - pageRange.start + 1} of ${pageRange.count}`, MARGIN + CONTENT_WIDTH / 2, PAGE_HEIGHT - MARGIN - 12, {
    width: CONTENT_WIDTH / 2,
    align: "right",
    lineBreak: false,
  });
}

doc.end();
await finished;
writeFileSync(OUTPUT, Buffer.concat(chunks));

console.log(`Wrote ${OUTPUT} (${pageRange.count} pages)`);
