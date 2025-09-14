export function getReadingStats(content: string) {
  // Remove MDX component tags and their content
  const cleanContent = content
    .replace(/<PhoneTable[^>]*>[\s\S]*?<\/PhoneTable>/g, '')
    .replace(/<PhoneTableFromJson[^>]*>[\s\S]*?<\/PhoneTableFromJson>/g, '')
    .replace(/<DataTableFromJson[^>]*>[\s\S]*?<\/DataTableFromJson>/g, '')
    // Remove other HTML-like tags
    .replace(/<[^>]+>/g, '')
    // Remove special characters and markdown syntax
    .replace(/[#*`_{}[\]()>]/g, '')
    // Remove extra whitespace
    .replace(/\s+/g, ' ')
    .trim();

  const words = cleanContent.split(/\s+/).length;
  const readingTime = Math.ceil(words / 225); // Average reading speed of 225 WPM
  
  return {
    words,
    readingTime,
  };
}