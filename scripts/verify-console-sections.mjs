#!/usr/bin/env node
/**
 * Static check that each console page wires its section rail to its sections.
 * Node built-ins only. Run from the repository root:
 *   node scripts/verify-console-sections.mjs
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();

const TARGETS = [
  "app/page.tsx",
  "app/experience/page.tsx",
  "app/homelab/page.tsx",
  "app/homelab/[slug]/page.tsx",
  "app/projects/page.tsx",
];

const fail = (reason) => ({ ok: false, reason });
const pass = () => ({ ok: true });

/** Read quoted string props out of a flat JS object / JSX attribute chunk. */
function readStringProps(chunk) {
  const props = new Map();
  const propRe = /(\w+)\s*:\s*(["'])((?:\\.|(?!\2)[^\\])*)\2/g;
  let m;
  while ((m = propRe.exec(chunk)) !== null) props.set(m[1], m[3]);
  return props;
}

/** Read quoted JSX attributes, including the `attr={"value"}` form. */
function readAttrs(chunk) {
  const attrs = new Map();
  const plainRe = /(\w+)\s*=\s*(["'])((?:\\.|(?!\2)[^\\])*)\2/g;
  let m;
  while ((m = plainRe.exec(chunk)) !== null) attrs.set(m[1], m[3]);

  const bracedRe = /(\w+)\s*=\s*\{\s*(["'])((?:\\.|(?!\2)[^\\])*)\2\s*\}/g;
  while ((m = bracedRe.exec(chunk)) !== null) {
    if (!attrs.has(m[1])) attrs.set(m[1], m[3]);
  }
  return attrs;
}

/** Index of the `>` that closes an opening tag, ignoring quotes and {expr}. */
function findTagEnd(text, from) {
  let quote = null;
  let depth = 0;
  for (let i = from; i < text.length; i += 1) {
    const c = text[i];
    if (quote) {
      if (c === "\\") i += 1;
      else if (c === quote) quote = null;
      continue;
    }
    if (c === '"' || c === "'") quote = c;
    else if (c === "{") depth += 1;
    else if (c === "}") depth -= 1;
    else if (c === ">" && depth === 0) return i;
  }
  return -1;
}

/** Return the inside of every `<TagName ...>` opening tag. */
function findTags(text, tagName) {
  const found = [];
  const needle = `<${tagName}`;
  let from = 0;
  for (;;) {
    const start = text.indexOf(needle, from);
    if (start === -1) break;
    const after = start + needle.length;
    if (!/[\s/>]/.test(text[after] ?? "")) {
      from = after;
      continue;
    }
    const end = findTagEnd(text, after);
    if (end === -1) break;
    found.push(text.slice(after, end));
    from = end + 1;
  }
  return found;
}

/** Parse the `const sections = [...] as const satisfies readonly SectionRailItem[]` block. */
function parseSections(text) {
  const blockRe =
    /const\s+sections\s*=\s*\[([\s\S]*?)\]\s*as\s+const\s+satisfies\s+readonly\s+SectionRailItem\s*\[\s*\]/;
  const block = text.match(blockRe);
  if (!block) {
    return {
      error:
        'sections block "const sections = [...] as const satisfies readonly SectionRailItem[]" not found',
    };
  }

  const pairs = [];
  const objRe = /\{[^{}]*\}/g;
  let m;
  while ((m = objRe.exec(block[1])) !== null) {
    const props = readStringProps(m[0]);
    if (props.has("id") && props.has("label")) {
      pairs.push({ id: props.get("id"), label: props.get("label") });
    }
  }
  if (pairs.length === 0) {
    return { error: "no { id, label } entries found in the sections array" };
  }
  return { pairs };
}

function verifyOne(rel) {
  let text;
  try {
    text = fs.readFileSync(path.join(ROOT, rel), "utf8");
  } catch (error) {
    return fail(`cannot read file (${error.code || error.message})`);
  }

  if (!/\bSectionRail\b/.test(text)) {
    return fail("missing SectionRail reference/import");
  }
  if (!/<SectionRail\b/.test(text)) {
    return fail("missing <SectionRail ... /> render");
  }

  const parsed = parseSections(text);
  if (parsed.error) return fail(parsed.error);
  const sections = parsed.pairs;

  const renderedTags = findTags(text, "ConsoleSection");
  if (renderedTags.length === 0) {
    return fail("no <ConsoleSection ... /> rendered");
  }
  const rendered = renderedTags.map((attrsText) => {
    const attrs = readAttrs(attrsText);
    return { id: attrs.get("id") ?? null, label: attrs.get("label") ?? null };
  });

  if (rendered.length !== sections.length) {
    return fail(
      `section count mismatch: sections array has ${sections.length}, ConsoleSection has ${rendered.length}`,
    );
  }
  for (let i = 0; i < sections.length; i += 1) {
    if (sections[i].id !== rendered[i].id) {
      return fail(
        `id mismatch at index ${i}: sections="${sections[i].id}" ConsoleSection="${rendered[i].id}"`,
      );
    }
    if (sections[i].label !== rendered[i].label) {
      return fail(
        `label mismatch at index ${i} (id="${sections[i].id}"): sections="${sections[i].label}" ConsoleSection="${rendered[i].label}"`,
      );
    }
  }

  const notesSection = sections.find((s) => s.id === "notes");
  if (!notesSection) return fail('sections array missing { id: "notes" }');
  if (notesSection.label !== "Notes") {
    return fail(`sections notes label is "${notesSection.label}", expected "Notes"`);
  }
  const notesRendered = rendered.find((s) => s.id === "notes");
  if (!notesRendered) return fail('no <ConsoleSection id="notes" ... /> rendered');
  if (notesRendered.label !== "Notes") {
    return fail(`ConsoleSection notes label is "${notesRendered.label}", expected "Notes"`);
  }

  const mains = findTags(text, "main");
  if (mains.length === 0) return fail("missing <main> element");
  const hasConsoleMain = mains.some((attrsText) => {
    const className = readAttrs(attrsText).get("className");
    return className !== undefined && className.split(/\s+/).includes("console-main");
  });
  if (!hasConsoleMain) return fail('<main> missing className="console-main"');

  if (!text.includes("console-shell")) return fail("missing console-shell marker");

  return pass();
}

let wired = 0;
for (const rel of TARGETS) {
  const result = verifyOne(rel);
  if (result.ok) {
    wired += 1;
    console.log(`PASS ${rel}`);
  } else {
    console.log(`FAIL ${rel}: ${result.reason}`);
  }
}
console.log(`${wired}/${TARGETS.length} pages wired`);
process.exitCode = wired === TARGETS.length ? 0 : 1;
