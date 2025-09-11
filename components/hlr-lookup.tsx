"use client";

import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, MapPin, Smartphone, AlertCircle, Navigation, Globe } from "lucide-react";

interface HLRResult {
  number: string;
  provider: string;
  location: string;
  description: string;
  latitude: string;
  longitude: string;
  isValid: boolean;
}

export default function HLRLookup() {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [result, setResult] = useState<HLRResult | null>(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  // Prevent hydration mismatch by ensuring component is mounted on client
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Cleanup function untuk mencegah memory leaks
  useEffect(() => {
    return () => {
      // Cleanup any pending timeouts
      setIsLoading(false);
    };
  }, []);

  // Reset error when user starts typing a new number
  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setPhoneNumber(e.target.value);
    if (error) {
      setError(""); // Clear error when user starts typing
    }
  }, [error]);

  const normalizePhoneNumber = useCallback((input: string): string => {
    // Remove all non-digit characters except + at the beginning
    let cleaned = input.replace(/[^\d+]/g, "");
    
    // Remove + if present
    if (cleaned.startsWith("+")) {
      cleaned = cleaned.substring(1);
    }
    
    // Handle different formats
    if (cleaned.startsWith("62")) {
      cleaned = "0" + cleaned.substring(2);
    } else if (cleaned.startsWith("8")) {
      cleaned = "0" + cleaned;
    }
    
    return cleaned;
  }, []);

  const validatePhoneNumber = useCallback((number: string): boolean => {
    // Quick validation - must contain only digits, +, -, and spaces
    if (!/^[\d\s+\-]+$/.test(number)) {
      return false;
    }
    
    const cleaned = normalizePhoneNumber(number);
    console.log('Validating number:', number, 'cleaned:', cleaned, 'length:', cleaned.length, 'regex test:', /^08\d{8,11}$/.test(cleaned));
    // Indonesian mobile numbers: 08 + 8-11 digits = 10-13 total digits
    return /^08\d{8,11}$/.test(cleaned) && cleaned.length >= 10 && cleaned.length <= 13;
  }, [normalizePhoneNumber]);

  const validateInput = useCallback((input: string): { isValid: boolean; error?: string } => {
    // Check for non-numeric characters first
    if (!/^[\d\s+\-]+$/.test(input)) {
      return { isValid: false, error: "Hanya masukkan angka dengan format: 08xxxxxxxxx, 62xxxxxxxxx, atau +62xxxxxxxxx" };
    }
    
    // Check if input is too short or too long
    const digitsOnly = input.replace(/[^\d]/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      return { isValid: false, error: "Nomor telepon harus 10-15 digit" };
    }
    
    const cleaned = normalizePhoneNumber(input);
    if (!/^08\d{8,11}$/.test(cleaned) || cleaned.length < 10 || cleaned.length > 13) {
      return { isValid: false, error: "Format nomor telepon tidak valid. Gunakan format: 08xxxxxxxxx, 62xxxxxxxxx, atau +62xxxxxxxxx" };
    }
    
    return { isValid: true };
  }, [normalizePhoneNumber]);

  // Remove client-side HLR loading; we will call server API instead
  const [hlrReady, setHlrReady] = useState(true);

  // Client-side HLR lookup removed; using server API instead

  const handleSearch = useCallback(async () => {
    try {
      setError("");
      setResult(null);
      
      if (!hlrReady) {
        setError("Data HLR sedang dimuat, coba lagi dalam 1-2 detik");
        return;
      }

      if (!phoneNumber.trim()) {
        setError("Masukkan nomor telepon terlebih dahulu");
        return;
      }

      const validation = validateInput(phoneNumber);
      if (!validation.isValid) {
        setError(validation.error || "Format nomor telepon tidak valid");
        return;
      }

      const normalizedNumber = normalizePhoneNumber(phoneNumber);

      setIsLoading(true);
      try {
        const resp = await fetch('/api/hlr/lookup', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ number: normalizedNumber }),
        });
        if (!resp.ok) {
          const data = await resp.json().catch(() => ({}));
          setError(data?.reason === 'invalid_format' ? 'Format nomor telepon tidak valid' : 'Data HLR tidak ditemukan untuk nomor ini');
          setResult({
            number: normalizedNumber,
            provider: 'Unknown',
            location: 'Unknown',
            description: 'Provider tidak dikenali',
            latitude: '0.0000',
            longitude: '0.0000',
            isValid: false,
          });
          setIsLoading(false);
          return;
        }
        const data = await resp.json();
        setResult({
          number: data.number ?? normalizedNumber,
          provider: data.provider ?? 'Unknown',
          location: data.location ?? 'Unknown',
          description: data.description ?? '-',
          latitude: '-6.2088',
          longitude: '106.8456',
          isValid: true,
        });
        setError("");
      } catch (error) {
        console.error('Error calling API /api/hlr/lookup:', error);
        setError('Terjadi kesalahan saat memproses nomor');
      } finally {
        setIsLoading(false);
      }
    } catch (error) {
      console.error("Error in handleSearch:", error);
      setError("Terjadi kesalahan yang tidak diharapkan");
      setIsLoading(false);
    }
  }, [phoneNumber, normalizePhoneNumber, validateInput, hlrReady]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSearch();
    }
  }, [handleSearch]);


  // Prevent hydration mismatch by not rendering until mounted
  if (!isMounted) {
    return (
      <section className="py-8 sm:py-12 md:py-16 px-4 sm:px-6 md:px-12 bg-muted/50">
        <div className="w-full max-w-4xl mx-auto">
          <div className="text-center mb-8 sm:mb-12">
            <div className="h-12 w-3/4 mx-auto bg-muted rounded-lg animate-pulse mb-4"></div>
            <div className="h-6 w-2/3 mx-auto bg-muted rounded-lg animate-pulse"></div>
          </div>
          <div className="w-full max-w-md mx-auto">
            <div className="space-y-3">
              <div className="h-[60px] sm:h-16 bg-muted rounded-full animate-pulse"></div>
              <div className="h-[60px] sm:h-16 bg-muted rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-8 sm:py-12 md:py-16 px-4 sm:px-6 md:px-12 bg-muted/50">
      <div className="w-full max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-[2rem] sm:text-[2.5rem] md:text-[3rem] font-bold text-foreground mb-4 leading-[1.2]">
            Cari Lokasi Nomor Telepon Indonesia
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
            Masukkan nomor HP untuk mengetahui lokasi dan provider. 
            Mendukung berbagai format: 08xxx, 62xxx, atau +62xxx
          </p>
        </div>

        {/* Search Form Section */}
        <h3 className="sr-only">Form Pencarian Nomor</h3>
        <div className="w-full max-w-md mx-auto mb-6 sm:mb-8">
          <div className="space-y-3 sm:space-y-4">
            <div className="h-[60px] sm:h-16">
              <Input
                type="text"
                placeholder="Contoh: 0812xxxxxxx atau +628123-456-789"
                value={phoneNumber}
                onChange={handleChange}
                onKeyDown={handleKeyDown}
                className="rounded-full border-input dark:border-gray-700 shadow-sm dark:shadow-none px-6 py-4 text-center text-1xl md:text-2xl h-16 placeholder:text-lg md:placeholder:text-2xl focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-600 dark:bg-gray-900"
              />
            </div>
            <Button
              onClick={handleSearch}
              disabled={isLoading || !hlrReady}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-full px-6 py-4 h-16 text-xl font-medium"
            >
              {isLoading ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Mencari...
                </div>
              ) : (
                <div className="flex items-center justify-center gap-2">
                  <Search className="w-5 h-5" />
                  Cari Nomor
                </div>
              )}
            </Button>
            {!hlrReady && (
              <p className="text-center text-sm text-muted-foreground mt-2" aria-live="polite">
                Memuat data HLR…
              </p>
            )}
          </div>
        </div>
        

        {/* Error Message */}
        {error && (
          <div className="max-w-md mx-auto mb-6">
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-900 rounded-lg p-4 flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0" />
              <p className="text-red-700 dark:text-red-300 text-sm">{error}</p>
            </div>
          </div>
        )}

        {/* Results */}
        {result && (
          <div className="max-w-md mx-auto">
            <Card className="bg-background shadow-lg rounded-2xl border animate-fade-in">
              <CardContent className="p-6">
                <div className="text-center">
                  <div className="mb-4">
                    <h3 className="text-lg font-medium text-foreground mb-2">
                      Hasil Pencarian
                    </h3>
                    <p className="text-2xl font-bold text-blue-700 dark:text-blue-400 mb-4">
                      {result.number}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-center gap-3 p-3 bg-muted rounded-lg">
                      <Smartphone className="w-5 h-5 text-muted-foreground" />
                      <div className="text-left">
                        <p className="text-sm text-muted-foreground">Provider</p>
                        <p className="font-medium text-foreground">{result.provider}</p>
                        <p className="text-xs text-muted-foreground/80">{result.description}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-center gap-3 p-3 bg-muted rounded-lg">
                      <MapPin className="w-5 h-5 text-muted-foreground" />
                      <div className="text-left">
                        <p className="text-sm text-muted-foreground">Lokasi</p>
                        <p className="font-medium text-foreground">{result.location}</p>
                        <p className="text-xs text-muted-foreground/80">Wilayah cakupan utama</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                        <Navigation className="w-4 h-4 text-muted-foreground" />
                        <div className="text-left">
                          <p className="text-xs text-muted-foreground">Latitude</p>
                          <p className="font-mono text-sm text-foreground">{result.latitude}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                        <Globe className="w-4 h-4 text-muted-foreground" />
                        <div className="text-left">
                          <p className="text-xs text-muted-foreground">Longitude</p>
                          <p className="font-mono text-sm text-foreground">{result.longitude}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4">
                    <Badge 
                      variant={result.isValid ? "default" : "destructive"}
                      className="bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 hover:bg-green-100 dark:hover:bg-green-900/30"
                    >
                      {result.isValid ? "Nomor Valid" : "Nomor Tidak Valid"}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

            {/* Example Numbers */}
        <div className="w-full max-w-md mx-auto mt-6 mb-6 sm:mb-8">
          <div className="bg-background dark:bg-gray-900 rounded-lg p-3 sm:p-4 shadow-sm border dark:border-gray-800">
            <h3 className="font-medium text-foreground mb-2 sm:mb-3 text-center">Contoh Nomor yang Bisa Dicari</h3>
            <div className="grid grid-cols-2 gap-2 sm:gap-3 text-sm">
              <div className="text-center p-2 bg-muted/80 dark:bg-muted/20 rounded">
                <div className="font-mono text-blue-700 dark:text-blue-400">083121234567</div>
                <div className="text-gray-700 dark:text-gray-300">AXIS (Surabaya)</div>
              </div>
              <div className="text-center p-2 bg-muted/80 dark:bg-muted/20 rounded">
                <div className="font-mono text-blue-700 dark:text-blue-400">+6281534567890</div>
                <div className="text-gray-700 dark:text-gray-300">Indosat (Jakarta)</div>
              </div>
              <div className="text-center p-2 bg-muted/80 dark:bg-muted/20 rounded">
                <div className="font-mono text-blue-700 dark:text-blue-400">085212345678</div>
                <div className="text-gray-700 dark:text-gray-300">Telkomsel (Bandung)</div>
              </div>
              <div className="text-center p-2 bg-muted/80 dark:bg-muted/20 rounded">
                <div className="font-mono text-blue-700 dark:text-blue-400">628982345678</div>
                <div className="text-gray-700 dark:text-gray-300">Smart (Jakarta)</div>
              </div>
            </div>
          </div>
        </div>        

        {/* Info Section */}
        <div className="mt-12 space-y-6">
          <div className="bg-background dark:bg-gray-900 rounded-lg p-6 shadow-sm border dark:border-gray-800">
            <h3 className="font-medium text-foreground mb-3">Format Nomor yang Didukung</h3>
            <div className="flex flex-wrap justify-center gap-2 text-sm text-muted-foreground mb-4">
              <Badge variant="outline">08xxxxxxxxx</Badge>
              <Badge variant="outline">62xxxxxxxxx</Badge>
              <Badge variant="outline">+62xxxxxxxxx</Badge>
              <Badge variant="outline">+628123-456-789</Badge>
            </div>
            <p className="text-sm text-muted-foreground text-center">
              Sistem akan otomatis mengenali dan menormalkan format nomor yang Anda masukkan, 
              termasuk format dari WhatsApp dengan tanda hubung
            </p>
          </div>

          <div className="bg-blue-50 dark:bg-blue-950/50 rounded-lg p-6 border border-blue-200 dark:border-blue-900/50">
            <h3 className="font-medium text-blue-900 dark:text-blue-300 mb-3">Tentang HLR Lookup Indonesia</h3>
            <div className="text-sm text-blue-800 dark:text-blue-200 space-y-2">
              <p>
                <strong>HLR (Home Location Register)</strong> adalah database yang menyimpan informasi 
                tentang nomor telepon seluler, termasuk provider dan lokasi registrasi kartu SIM.
              </p>
              <p>
                Data yang tersedia meliputi:
              </p>
              <ul className="list-disc list-inside ml-4 space-y-1">
                <li>Provider: Telkomsel, XL, Indosat, Axis, Smartfren, Three</li>
                <li>Jenis kartu: AS, Simpati, IM3, Mentari, Matrix, dll</li>
                <li>Lokasi registrasi: Kota dan Provinsi</li>
                <li>Area cakupan layanan</li>
                <li>Status aktif dan validitas nomor</li>
              </ul>
              <p className="mt-4 text-xs">
                Catatan: Lokasi yang ditampilkan adalah lokasi registrasi kartu SIM, 
                bukan lokasi fisik pengguna saat ini. Untuk privasi dan keamanan, 
                koordinat GPS yang ditampilkan hanya perkiraan umum wilayah.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
