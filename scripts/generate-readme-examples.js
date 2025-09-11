const fs = require("fs");
const path = require("path");

function readJson(filePath) {
  const raw = fs.readFileSync(filePath, "utf8");
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function toDigitString(value) {
  return String(value).replace(/\D/g, "");
}

function buildExamplesFromPrefix(prefix) {
  const mid = toDigitString(prefix);
  const tail = "12345";
  // local format: 0 + prefix + tail
  const local = `0${mid}${tail}`;
  const intl62 = `62${local.slice(1)}`;
  const plus62 = `+${intl62}`;
  const wa = `+62${local.slice(1, 4)}-${local.slice(4, 8)}-${local.slice(8, 11)}-${local.slice(11)}`;
  return { local, intl62, plus62, wa };
}

function providerFromFile(file) {
  const base = path.basename(file).toLowerCase();
  if (base.startsWith("axis-")) return "axis";
  if (base.startsWith("indosat-")) return "indosat";
  if (base.startsWith("smartfren-")) return "smartfren";
  if (base.startsWith("telkomsel-")) return "telkomsel";
  if (base.startsWith("tri-")) return "tri";
  if (base.startsWith("xl-")) return "xl";
  return null;
}

function titleCase(input) {
  return String(input)
    .toLowerCase()
    .split(/\s+/)
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

function generateSection() {
  const ROOT = process.cwd();
  const HLR_DIR = path.join(ROOT, "public", "hlr");

  const files = fs
    .readdirSync(HLR_DIR)
    .filter(f => f.endsWith(".json"))
    .map(f => path.join(HLR_DIR, f));

  const providers = { axis: new Map(), indosat: new Map(), smartfren: new Map(), telkomsel: new Map(), tri: new Map(), xl: new Map() };

  for (const file of files) {
    const provider = providerFromFile(file);
    if (!provider) continue;
    const rows = readJson(file);
    for (const row of rows) {
      if (!row || typeof row.prefix !== "number" || !row.city) continue;
      const city = titleCase(row.city);
      const province = titleCase(row.province || "");
      const key = `${city}|${province}`;
      if (!providers[provider].has(key)) providers[provider].set(key, row);
    }
  }

  const lines = [];
  lines.push("\n## 📚 Contoh Nomor HLR per Provider & Kota");
  lines.push("");
  lines.push("Berikut contoh nomor untuk tiap provider dan kota (format beragam):");
  lines.push("");
  lines.push("Catatan: Ini adalah contoh format berdasarkan prefix HLR (registrasi SIM), bukan lokasi real-time pengguna.");
  lines.push("");

  const order = ["telkomsel", "xl", "axis", "indosat", "tri", "smartfren"]; 

  for (const provider of order) {
    const entries = Array.from(providers[provider].entries()).sort((a, b) => a[0].localeCompare(b[0]));
    if (entries.length === 0) continue;

    lines.push(`### ${titleCase(provider)}`);
    lines.push("");
    lines.push("<details><summary>Lihat daftar contoh (klik untuk membuka)</summary>\n");
    for (const [cityProv, row] of entries) {
      const [city, province] = cityProv.split("|");
      const ex = buildExamplesFromPrefix(row.prefix);
      // tampilkan semua provider (tanpa filter 088)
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

function upsertSectionIntoReadme(section) {
  const ROOT = process.cwd();
  const README = path.join(ROOT, "README.md");
  const markerStart = "<!-- HLR_EXAMPLES_START -->";
  const markerEnd = "<!-- HLR_EXAMPLES_END -->";
  const newBlock = [markerStart, section, markerEnd].join("\n");

  const prev = fs.readFileSync(README, "utf8");
  if (prev.includes(markerStart) && prev.includes(markerEnd)) {
    const updated = prev.replace(new RegExp(`${markerStart}[\\s\\S]*?${markerEnd}`), newBlock);
    fs.writeFileSync(README, updated);
  } else {
    const updated = prev.trimEnd() + "\n\n" + newBlock + "\n";
    fs.writeFileSync(README, updated);
  }
}

function main() {
  const section = generateSection();
  upsertSectionIntoReadme(section);
  console.log("README examples section updated.");
}

main();


