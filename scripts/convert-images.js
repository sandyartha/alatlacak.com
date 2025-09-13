const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const contentDir = path.join(__dirname, "..", "public", "content");

async function convertImage(filePath) {
  if (filePath.endsWith(".webp")) return; // Skip existing webp files

  const ext = path.extname(filePath);
  if (![".jpg", ".jpeg", ".png"].includes(ext.toLowerCase())) return;

  const webpPath = filePath.replace(ext, ".webp");

  try {
    await sharp(filePath)
      .resize(100, 100, {
        fit: "cover",
        position: "center",
      })
      .webp({ quality: 80 })
      .toFile(webpPath);

    console.log(
      `✓ Converted: ${path.basename(filePath)} → ${path.basename(webpPath)}`
    );
  } catch (err) {
    console.error(`✗ Failed to convert ${filePath}:`, err.message);
  }
}

async function processDirectory(dir) {
  const files = fs.readdirSync(dir);

  for (const file of files) {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);

    if (stat.isDirectory()) {
      await processDirectory(filePath);
    } else {
      await convertImage(filePath);
    }
  }
}

// Install sharp if not present
if (!fs.existsSync(path.join(__dirname, "..", "node_modules", "sharp"))) {
  console.log("Installing sharp...");
  require("child_process").execSync("npm install sharp", { stdio: "inherit" });
}

console.log("Converting images to webp format (100x100)...");
processDirectory(contentDir).then(() => {
  console.log("Done! All images converted.");
});
