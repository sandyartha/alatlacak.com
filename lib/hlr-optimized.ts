import { neon } from '@neondatabase/serverless';

const sql = neon(process.env.DATABASE_URL!);

// Utility functions
function toPrefixString(value: unknown): string {
  let s = String(value).trim();
  if (/^[0-9]+\.0+$/.test(s)) {
    s = s.split(".")[0];
  }
  return s.replace(/[^0-9]/g, "");
}

function normalizeMSISDN(msisdn: string): string {
  const digits = (msisdn || "").replace(/\D/g, "");
  if (!digits) {
    return "";
  }
  
  if (digits.startsWith("62")) {
    return "0" + digits.substring(2);
  }
  if (digits.startsWith("0")) {
    return digits;
  }
  if (digits.length >= 9 && digits[0] !== "0") {
    return "0" + digits;
  }
  return digits;
}

export async function findHLRDataOptimized(number: string) {
  const normalized = normalizeMSISDN(number);
  if (!normalized) {
    throw new Error('Invalid phone number');
  }

  const normalizedDigits = normalized.replace(/\D/g, '');
  const prefixLengths = [4, 5, 6, 7, 8]; // Common prefix lengths
  
  // Try to find exact match first with optimized query
  for (const length of prefixLengths) {
    if (normalizedDigits.length < length) continue;
    
    const prefix = normalizedDigits.substring(0, length);
    
    try {
      const result = await sql`
        SELECT prefix, city, provider, sim_card, province, nation, latitude, longitude, 'axis' as source_file
        FROM axis
        WHERE prefix::text = ${prefix}
        AND city IS NOT NULL AND city != ''
        
        UNION ALL
        
        SELECT prefix, city, provider, sim_card, province, nation, latitude, longitude, 'indosat' as source_file
        FROM indosat
        WHERE prefix::text = ${prefix}
        AND city IS NOT NULL AND city != ''
        
        UNION ALL
        
        SELECT prefix, city, provider, sim_card, province, nation, latitude, longitude, 'smartfren' as source_file
        FROM smartfren
        WHERE prefix::text = ${prefix}
        AND city IS NOT NULL AND city != ''
        
        UNION ALL
        
        SELECT prefix, city, provider, sim_card, province, nation, latitude, longitude, 'telkomsel' as source_file
        FROM telkomsel
        WHERE prefix::text = ${prefix}
        AND city IS NOT NULL AND city != ''
        
        UNION ALL
        
        SELECT prefix, city, provider, sim_card, province, nation, latitude, longitude, 'tri' as source_file
        FROM tri
        WHERE prefix::text = ${prefix}
        AND city IS NOT NULL AND city != ''
        
        UNION ALL
        
        SELECT prefix, city, provider, sim_card, province, nation, latitude, longitude, 'xl' as source_file
        FROM xl
        WHERE prefix::text = ${prefix}
        AND city IS NOT NULL AND city != ''
        
        ORDER BY LENGTH(prefix::text) DESC, prefix ASC
        LIMIT 1
      `;
      
      if (result.length > 0) {
        const row = result[0];
        const prefixStr = toPrefixString(row.prefix);
        if (prefixStr && prefixStr.length >= 3) {
          return {
            prefix: prefixStr,
            city: row.city ? row.city.trim() : null,
            provider: row.provider ? row.provider.trim().toUpperCase() : null,
            sim_card: row.sim_card ? row.sim_card.trim().toUpperCase() : null,
            province: row.province ? row.province.trim() : null,
            nation: row.nation ? row.nation.trim() : null,
            latitude: row.latitude ? parseFloat(row.latitude) : null,
            longitude: row.longitude ? parseFloat(row.longitude) : null,
            source_file: row.source_file
          };
        }
      }
    } catch (error) {
      console.log(`Error querying with prefix ${prefix}:`, error instanceof Error ? error.message : String(error));
      continue;
    }
  }

  return null;
}
