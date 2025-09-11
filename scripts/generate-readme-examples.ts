import fs from "fs";
import path from "path";

type HlrRow = {
  prefix: number;
  prefix_2?: number;
  city: string;
  province?: string;
  country?: string;
  sim_card?: string;
  provider?: string;
};

type ProviderKey = "axis" | "indosat" | "smartfren" | "telkomsel" | "tri" | "xl";

const ROOT = process.cwd();
const HLR_DIR = path.join(ROOT, "public", "hlr");
const README = path.join(ROOT, "README.md");

function readJson(filePath: string): unknown[] {
  const raw = fs.readFileSync(filePath, "utf8");
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
    return [];
  } catch {
    return [];
  }
}

function toDigitString(value: number): string {
  return String(value).replace(/\D/g, "");
}

function buildExamplesFromPrefix(prefix: number): { local: string; intl62: string; plus62: string; wa: string } {
  // Construct a realistic full number: Indonesian mobile numbers are 10-13 digits starting with 08
  // Our prefix is the HLR block immediately after 08; e.g., 83820 -> number like 08 83820 xxxxx
  const mid = toDigitString(prefix);
  const tail = "12345"; // stable short tail, keep length moderate for readability
  const local = `08${mid}${tail}`;
  const intl62 = `62${local.slice(1)}`;
  const plus62 = `+${intl62}`;
  // WhatsApp/hyphen style formatting (grouping 3-4-3-3 roughly)
  const wa = `+62${local.slice(1, 4)}-${local.slice(4, 8)}-${local.slice(8, 11)}-${local.slice(11)}`;
  return { local, intl62, plus62, wa };
}

function providerFromFile(file: string): ProviderKey | null {
  const base = path.basename(file).toLowerCase();
  if (base.startsWith("axis-")) return "axis";
  if (base.startsWith("indosat-")) return "indosat";
  if (base.startsWith("smartfren-")) return "smartfren";
  if (base.startsWith("telkomsel-")) return "telkomsel";
  if (base.startsWith("tri-")) return "tri";
  if (base.startsWith("xl-")) return "xl";
  return null;
}

function titleCase(input: string): string {
  return input
    .toLowerCase()
    .split(/\s+/)
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

function generateSection(): string {
  const files = fs
    .readdirSync(HLR_DIR)
    .filter(f => f.endsWith(".json"))
    .map(f => path.join(HLR_DIR, f));

  const providerToCitySample: Record<ProviderKey, Map<string, HlrRow>> = {
    axis: new Map(),
    indosat: new Map(),
    smartfren: new Map(),
    telkomsel: new Map(),
    tri: new Map(),
    xl: new Map(),
  };

  for (const file of files) {
    const provider = providerFromFile(file);
    if (!provider) continue;
    const rows = readJson(file) as HlrRow[];
    for (const row of rows) {
      if (!row || typeof row.prefix !== "number" || !row.city) continue;
      const key = `${titleCase(row.city)}|${titleCase(row.province ?? "")}`;
      if (!providerToCitySample[provider].has(key)) {
        providerToCitySample[provider].set(key, row);
      }
    }
  }

  const lines: string[] = [];
  lines.push("\n## 📚 Contoh Nomor HLR per Provider & Kota");
  lines.push("");
  lines.push("Berikut contoh nomor untuk tiap provider dan kota (format beragam):");
  lines.push("");
  lines.push("Catatan: Ini adalah contoh format berdasarkan prefix HLR (registrasi SIM), bukan lokasi real-time pengguna.");
  lines.push("");

  const providerOrder: ProviderKey[] = ["telkomsel", "xl", "axis", "indosat", "tri", "smartfren"];

  for (const provider of providerOrder) {
    const entries = Array.from(providerToCitySample[provider].entries()).sort((a, b) => a[0].localeCompare(b[0]));
    if (entries.length === 0) continue;

    lines.push(`### ${titleCase(provider)}`);
    lines.push("");
    lines.push("<details><summary>Lihat daftar contoh (klik untuk membuka)</summary>\n");

    // Use a compact bullet list. Each bullet shows City (Province) then code block of formats.
    for (const [cityProv, row] of entries) {
      const [city, province] = cityProv.split("|");
      const ex = buildExamplesFromPrefix(row.prefix);
      const location = province.trim() ? `${city} (${province})` : city;
      lines.push(`- **${location}**`);
      lines.push("  ");
      lines.push("  ```text");
      lines.push(`  08x:   ${ex.local}`);
      lines.push(`  62x:   ${ex.intl62}`);
      lines.push(`  +62x:  ${ex.plus62}`);
      lines.push(`  WA:    ${ex.wa}`);
      lines.push("  ```");
    }

    lines.push("\n</details>");
    lines.push("");
  }

  return lines.join("\n");
}

function upsertSectionIntoReadme(section: string) {
  const markerStart = "<!-- HLR_EXAMPLES_START -->";
  const markerEnd = "<!-- HLR_EXAMPLES_END -->";

  const newBlock = [markerStart, section, markerEnd].join("\n");

  const prev = fs.readFileSync(README, "utf8");
  if (prev.includes(markerStart) && prev.includes(markerEnd)) {
    const updated = prev.replace(new RegExp(`${markerStart}[\s\S]*?${markerEnd}`), newBlock);
    fs.writeFileSync(README, updated);
  } else {
    const updated = prev.trimEnd() + "\n\n" + newBlock + "\n";
    fs.writeFileSync(README, updated);
  }
}

function main() {
  const section = generateSection();
  upsertSectionIntoReadme(section);
  // eslint-disable-next-line no-console
  console.log("README examples section updated.");
}

main();


