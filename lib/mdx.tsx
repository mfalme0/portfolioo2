import { MDXRemote } from "next-mdx-remote/rsc";
import fs from "fs/promises";
import path from "path";

export async function getMDX(slug: string, directory: "work" | "notes") {
  const filePath = path.join(process.cwd(), "content", directory, `${slug}.mdx`);
  const source = await fs.readFile(filePath, "utf8");

  return {
    content: source,
    meta: {
      slug,
      directory,
    },
  };
}

export function MDXContent({ source }: { source: string }) {
  return <MDXRemote source={source} />;
}