import fs from "node:fs/promises";
import path from "node:path";

import { PDFParse } from "pdf-parse";

const [, , inputPath] = process.argv;

if (!inputPath) {
  console.error("Usage: node scripts/extract-pdf.mjs <pdf-path>");
  process.exit(1);
}

const resolvedPath = path.resolve(process.cwd(), inputPath);
const buffer = await fs.readFile(resolvedPath);
const parser = new PDFParse({ data: buffer });
const data = await parser.getText();
await parser.destroy();

console.log(data.text);
