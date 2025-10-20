"use server";

import { neon } from "@neondatabase/serverless";

// Database connection
const sql = neon(process.env.DATABASE_URL!);

// Types for HLR data
export interface HLRData {
  id?: number;
  prefix: number;
  city: string;
  province: string;
  country: string;
  sim_card: string;
  provider: string;
  latitude?: number;
  longitude?: number;
  nation?: string;
  source_file?: string;
  created_at?: Date;
  updated_at?: Date;
}

// Types for prefix index (following example.py pattern)
export interface PrefixIndexItem {
  prefix: string;
  city: string | null;
  provider: string | null;
  sim_card: string | null;
  province: string | null;
  nation: string | null;
  latitude: number | null;
  longitude: number | null;
  source_file: string;
}

// Types for match result (following example.py pattern)
export interface MatchResult {
  number: string;
  normalized: string;
  provider: string | null;
  sim_card: string | null;
  city: string | null;
  province: string | null;
  nation: string | null;
  prefix: string | null;
  source_file: string | null;
  match_len: number;
  latitude: number | null;
  longitude: number | null;
}

// Normalize MSISDN function (following example.py)
function normalizeMSISDN(msisdn: string): string {
  // Keep digits only
  const digits = (msisdn || "").replace(/\D/g, "");
  if (!digits) {
    return "";
  }
  
  // Convert 62xxxxxxxxxxx or +62xxxxxxxxxxx to 0xxxxxxxxxxx
  if (digits.startsWith("62")) {
    return "0" + digits.substring(2);
  }
  if (digits.startsWith("0")) {
    return digits;
  }
  // If it starts with countryless local (e.g., 813...), prepend 0
  if (digits.length >= 9 && digits[0] !== "0") {
    return "0" + digits;
  }
  return digits;
}

// Convert prefix to string (following example.py)
function toPrefixString(value: unknown): string {
  let s = String(value).trim();
  // Drop possible float artifacts
  if (/^[0-9]+\.0+$/.test(s)) {
    s = s.split(".")[0];
  }
  return s.replace(/[^0-9]/g, "");
}

// Load prefix index (following example.py pattern) - No cache for now
export async function loadPrefixIndex(): Promise<PrefixIndexItem[]> {
  try {
    const allData: PrefixIndexItem[] = [];
    
    // Get all data from hlr_data table
    const result = await sql`
      SELECT prefix, city, provider, sim_card, province, nation, latitude, longitude, source_file
      FROM hlr_data
      ORDER BY LENGTH(prefix::text) DESC, prefix ASC
    `;
    
    for (const row of result) {
      const prefix = toPrefixString(row.prefix);
      if (!prefix) {
        continue;
      }
      
      allData.push({
        prefix: prefix,
        city: row.city ? row.city.trim() : null,
        provider: row.provider ? row.provider.trim().toUpperCase() : null,
        sim_card: row.sim_card ? row.sim_card.trim().toUpperCase() : null,
        province: row.province ? row.province.trim() : null,
        nation: row.nation ? row.nation.trim() : null,
        latitude: row.latitude ? parseFloat(row.latitude) : null,
        longitude: row.longitude ? parseFloat(row.longitude) : null,
        source_file: row.source_file || 'unknown'
      });
    }
    
    // Sort by prefix length descending for longest match
    allData.sort((a, b) => b.prefix.length - a.prefix.length);
    
    return allData;
    
  } catch (error) {
    console.error("Error loading prefix index:", error);
    return [];
  }
}

// Create HLR table if not exists
export async function createHLRTable() {
  try {
    await sql`
      CREATE TABLE IF NOT EXISTS hlr_data (
        id SERIAL PRIMARY KEY,
        prefix BIGINT NOT NULL,
        city VARCHAR(100) NOT NULL,
        province VARCHAR(100) NOT NULL,
        country VARCHAR(100) NOT NULL,
        sim_card VARCHAR(50) NOT NULL,
        provider VARCHAR(100) NOT NULL,
        latitude DECIMAL(10, 8),
        longitude DECIMAL(11, 8),
        nation VARCHAR(100) DEFAULT 'Indonesia',
        source_file VARCHAR(50),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;
    
    // Create index for faster prefix lookups
    await sql`
      CREATE INDEX IF NOT EXISTS idx_hlr_prefix ON hlr_data(prefix)
    `;
    
    // Create index for sim_card lookups
    await sql`
      CREATE INDEX IF NOT EXISTS idx_hlr_sim_card ON hlr_data(sim_card)
    `;
    
    console.log("HLR table created successfully");
  } catch (error) {
    console.error("Error creating HLR table:", error);
    throw error;
  }
}

// Get HLR data by prefix
export async function getHLRByPrefix(prefix: number): Promise<HLRData | null> {
  try {
    const result = await sql`
      SELECT * FROM hlr_data 
      WHERE prefix = ${prefix} 
      LIMIT 1
    `;
    
    return result[0] as HLRData || null;
  } catch (error) {
    console.error("Error fetching HLR data:", error);
    throw error;
  }
}

// New lookup function following example.py pattern
export async function lookupHLR(number: string): Promise<MatchResult> {
  const normalized = normalizeMSISDN(number);
  if (!normalized) {
    throw new Error("Nomor tidak valid");
  }

  const index = await loadPrefixIndex();

  // Consider common variants to align with stored prefixes without leading 0
  const candidates = [normalized];
  if (normalized.startsWith("0")) {
    candidates.push(normalized.substring(1));
  }

  let best: PrefixIndexItem | null = null;
  let bestLen = -1;
  
  for (const row of index) {
    const p = row.prefix;
    if (!p) {
      continue;
    }
    
    for (const cand of candidates) {
      if (cand.startsWith(p)) {
        if (p.length > bestLen) {
          best = row;
          bestLen = p.length;
        }
        break;
      }
    }
  }

  if (!best) {
    throw new Error("Prefix tidak ditemukan");
  }

  return {
    number: number,
    normalized: normalized,
    provider: best.provider,
    sim_card: best.sim_card,
    city: best.city,
    province: best.province,
    nation: best.nation,
    prefix: best.prefix,
    source_file: best.source_file,
    match_len: best.prefix.length,
    latitude: best.latitude,
    longitude: best.longitude,
  };
}

// Get HLR data by phone number with smart city detection (legacy function)
export async function getHLRByPhoneNumber(phoneNumber: string): Promise<HLRData | null> {
  try {
    // Use new lookup function
    const matchResult = await lookupHLR(phoneNumber);
    
    // Convert MatchResult to HLRData format
    const hlrData: HLRData = {
      id: undefined,
      prefix: parseInt(matchResult.prefix || "0"),
      city: matchResult.city || "",
      province: matchResult.province || "",
      country: matchResult.nation || "Indonesia",
      sim_card: matchResult.provider || "",
      provider: matchResult.provider || "",
      latitude: matchResult.latitude || undefined,
      longitude: matchResult.longitude || undefined,
      nation: matchResult.nation || undefined,
      source_file: matchResult.source_file || undefined,
      created_at: undefined,
      updated_at: undefined
    };
    
    // Apply smart city detection
    return applySmartCityDetection(hlrData, matchResult.normalized);
  } catch (error) {
    console.error("Error fetching HLR data by phone number:", error);
    return null;
  }
}

// Smart region harmonization based on HLR (Home Location Register) codes
function applySmartCityDetection(hlrData: HLRData, cleanNumber: string): HLRData {
  const result = { ...hlrData };

  if (cleanNumber.length >= 6) {
    const hlrCode = parseInt(cleanNumber.substring(4, 6));
    const firstFour = cleanNumber.substring(0, 4);
    const subPrefix = cleanNumber.substring(4, 6);
    const telkomselLike = (result.provider || '').toUpperCase().includes('TELKOMSEL') || (result.sim_card || '').toUpperCase().includes('SIMPATI');

    // Base province candidate from HLR bucket
    let candidateProvince: string | null = getProvinceByHLRCode(hlrCode);

    // Telkomsel sub-prefix refinement (province only, no city override)
    if (telkomselLike) {
      // Example: 8135 + 55–59,95–99 often maps to Jawa Timur
      if (firstFour === '8135' && ['55','56','57','58','59','95','96','97','98','99'].includes(subPrefix)) {
        candidateProvince = 'Jawa Timur';
      }
    }

    if (candidateProvince) {
      const originalProvince = result.province;
      // Harmonize to candidate province
      result.province = candidateProvince;

      // If DB province differs, degrade to province-level label and drop precise coords
      if (originalProvince.toLowerCase() !== candidateProvince.toLowerCase()) {
        result.city = candidateProvince;
        result.latitude = undefined;
        result.longitude = undefined;
      }
    }

    // No city-specific overrides; only province-level harmonization is applied
  }

  return result;
}

// Map HLR code to province/region only (no city special-casing)
function getProvinceByHLRCode(hlrCode: number): string | null {
  // 06-14: Jabodetabek
  if (hlrCode >= 6 && hlrCode <= 14) return 'DKI Jakarta';
  // 15-32: Jawa Barat
  if (hlrCode >= 15 && hlrCode <= 32) return 'Jawa Barat';
  // 33-38: Jawa Tengah
  if (hlrCode >= 33 && hlrCode <= 38) return 'Jawa Tengah';
  // 39-43: Jawa Timur
  if (hlrCode >= 39 && hlrCode <= 43) return 'Jawa Timur';
  // 44-47: Bali
  if (hlrCode >= 44 && hlrCode <= 47) return 'Bali';
  // 48-59: Kalimantan (province varies; harmonize at island level if needed)
  if (hlrCode >= 48 && hlrCode <= 59) return 'Kalimantan';
  // 60-68: Sumatera bagian Utara
  if (hlrCode >= 60 && hlrCode <= 68) return 'Sumatera Utara';
  // 69-74: Sumatera bagian Tengah
  if (hlrCode >= 69 && hlrCode <= 74) return 'Riau';
  // 75-86: Sumatera bagian Selatan
  if (hlrCode >= 75 && hlrCode <= 86) return 'Sumatera Selatan';
  // 87-96: Sulawesi (island level)
  if (hlrCode >= 87 && hlrCode <= 96) return 'Sulawesi Selatan';
  // 97-99: Papua & Maluku (use Papua as umbrella province)
  if (hlrCode >= 97 && hlrCode <= 99) return 'Papua';

  return null;
}

// Insert HLR data
export async function insertHLRData(data: Omit<HLRData, 'id' | 'created_at' | 'updated_at'>): Promise<HLRData> {
  try {
    const result = await sql`
      INSERT INTO hlr_data (prefix, city, province, country, sim_card, provider)
      VALUES (${data.prefix}, ${data.city}, ${data.province}, ${data.country}, ${data.sim_card}, ${data.provider})
      RETURNING *
    `;
    
    return result[0] as HLRData;
  } catch (error) {
    console.error("Error inserting HLR data:", error);
    throw error;
  }
}

// Bulk insert HLR data
export async function bulkInsertHLRData(dataArray: Omit<HLRData, 'id' | 'created_at' | 'updated_at'>[]): Promise<void> {
  try {
    if (dataArray.length === 0) return;
    
    // Prepare values for bulk insert
    const values = dataArray.map(data => 
      `(${data.prefix}, '${data.city}', '${data.province}', '${data.country}', '${data.sim_card}', '${data.provider}')`
    ).join(',');
    
    await sql`
      INSERT INTO hlr_data (prefix, city, province, country, sim_card, provider)
      VALUES ${sql.unsafe(values)}
    `;
    
    console.log(`Inserted ${dataArray.length} HLR records`);
  } catch (error) {
    console.error("Error bulk inserting HLR data:", error);
    throw error;
  }
}

// Get all HLR data (for migration purposes)
export async function getAllHLRData(): Promise<HLRData[]> {
  try {
    const result = await sql`
      SELECT * FROM hlr_data 
      ORDER BY prefix ASC
    `;
    
    return result as HLRData[];
  } catch (error) {
    console.error("Error fetching all HLR data:", error);
    throw error;
  }
}

// Get HLR data by sim card
export async function getHLRBySimCard(simCard: string): Promise<HLRData[]> {
  try {
    const result = await sql`
      SELECT * FROM hlr_data 
      WHERE sim_card = ${simCard}
      ORDER BY prefix ASC
    `;
    
    return result as HLRData[];
  } catch (error) {
    console.error("Error fetching HLR data by sim card:", error);
    throw error;
  }
}

// Get statistics
export async function getHLRStats(): Promise<{
  total_records: number;
  providers: { sim_card: string; count: number }[];
  cities: { city: string; count: number }[];
}> {
  try {
    const [totalResult, providersResult, citiesResult] = await Promise.all([
      sql`SELECT COUNT(*) as total_records FROM hlr_data`,
      sql`
        SELECT sim_card, COUNT(*) as count 
        FROM hlr_data 
        GROUP BY sim_card 
        ORDER BY count DESC
      `,
      sql`
        SELECT city, COUNT(*) as count 
        FROM hlr_data 
        GROUP BY city 
        ORDER BY count DESC 
        LIMIT 10
      `
    ]);
    
    return {
      total_records: totalResult[0].total_records,
      providers: providersResult as { sim_card: string; count: number }[],
      cities: citiesResult as { city: string; count: number }[]
    };
  } catch (error) {
    console.error("Error fetching HLR stats:", error);
    throw error;
  }
}

// Delete all HLR data (for reset purposes)
export async function clearAllHLRData(): Promise<void> {
  try {
    await sql`DELETE FROM hlr_data`;
    console.log("All HLR data cleared");
  } catch (error) {
    console.error("Error clearing HLR data:", error);
    throw error;
  }
}
