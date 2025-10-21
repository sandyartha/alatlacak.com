"use client";

import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, MapPin, Smartphone, AlertCircle, Navigation, Globe } from "lucide-react";

// TypeScript declarations for Turnstile
declare global {
  interface Window {
    turnstile: {
      render: (container: string, options: {
        sitekey: string;
        theme?: 'light' | 'dark' | 'auto';
        size?: 'normal' | 'compact';
        callback?: (token: string) => void;
        'expired-callback'?: () => void;
        'error-callback'?: () => void;
      }) => string;
      reset: (widgetId?: string) => void;
      remove: (widgetId?: string) => void;
    };
  }
}

interface HLRResult {
  number: string;
  status: string;
  rawData: {
    city: string;
    province: string;
    nation: string;
    provider: string;
    sim_card: string;
    latitude: number;
    longitude: number;
  };
}

export default function HLRLookup() {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [result, setResult] = useState<HLRResult | null>(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [isFormDisabled, setIsFormDisabled] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [csrfToken, setCsrfToken] = useState<string | null>(null);
  const [sessionToken, setSessionToken] = useState<string | null>(null);

  // Prevent hydration mismatch by ensuring component is mounted on client
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Fetch CSRF token on component mount
  useEffect(() => {
    const fetchCSRFToken = async () => {
      try {
        const response = await fetch('/api/csrf');
        if (response.ok) {
          const data = await response.json();
          setCsrfToken(data.csrfToken);
          setSessionToken(data.sessionToken);
        }
      } catch (error) {
        console.error('Failed to fetch CSRF token:', error);
      }
    };

    if (isMounted) {
      fetchCSRFToken();
    }
  }, [isMounted]);

  // Load Turnstile script only in production
  useEffect(() => {
    if (!isMounted) return;
    
    // Check if we're in production environment
    const isProduction = process.env.NODE_ENV === 'production';
    const isLocalhost = typeof window !== 'undefined' && 
      (window.location.hostname === 'localhost' || 
       window.location.hostname === '127.0.0.1' || 
       window.location.hostname.startsWith('192.168.') ||
       window.location.hostname.startsWith('10.') ||
       window.location.hostname.startsWith('172.'));
    
    const hasSiteKey = !!process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
    
    // Only load Turnstile in production AND not on localhost
    if (!isProduction || isLocalhost || !hasSiteKey) {
      // In development or localhost, simulate captcha token for testing
      console.log('Development/Localhost mode: Skipping Turnstile, using dev token');
      setCaptchaToken('dev-token');
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js';
    script.async = true;
    script.defer = true;
    script.onload = () => {
      // Initialize Turnstile
      if (window.turnstile) {
        window.turnstile.render('#turnstile-container', {
          sitekey: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || '',
          theme: 'light',
          size: 'normal',
          callback: (token: string) => {
            setCaptchaToken(token);
          },
          'expired-callback': () => {
            setCaptchaToken(null);
          },
          'error-callback': () => {
            setCaptchaToken(null);
          }
        });
      }
    };
    document.head.appendChild(script);

    return () => {
      // Cleanup
      if (document.head.contains(script)) {
        document.head.removeChild(script);
      }
    };
  }, [isMounted]);

  // Cleanup function untuk mencegah memory leaks
  useEffect(() => {
    return () => {
      // Cleanup any pending timeouts
      setIsLoading(false);
    };
  }, []);

  // Reset error when user starts typing a new number
  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (isFormDisabled) return; // Prevent input when form is disabled
    setPhoneNumber(e.target.value);
    if (error) {
      setError(""); // Clear error when user starts typing
    }
  }, [error, isFormDisabled]);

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
  const hlrReady = true;

  // Client-side HLR lookup removed; using server API instead

  const handleSearch = useCallback(async () => {
    try {
      setError("");
      setResult(null);
      setShowResult(false);
      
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
          headers: { 
            'Content-Type': 'application/json',
            'X-CSRF-Token': csrfToken || '',
            'X-Session-Token': sessionToken || '',
            'X-Requested-With': 'XMLHttpRequest',
            'X-API-Key': process.env.NEXT_PUBLIC_API_SECRET_KEY || ''
          },
          body: JSON.stringify({ 
            number: normalizedNumber,
            captchaToken: captchaToken 
          }),
        });
        if (!resp.ok) {
          const data = await resp.json().catch(() => ({}));
          setError(data?.reason === 'invalid_format' ? 'Format nomor telepon tidak valid' : 'Data HLR tidak ditemukan untuk nomor ini');
          setIsLoading(false);
          return;
        }
        const data = await resp.json();
        setResult({
          number: data.number,
          status: data.status,
          rawData: data.rawData,
        });
        setError("");
        
        // Disable form after successful search
        setIsFormDisabled(true);
        
        // Add 6 second delay before showing result
        setTimeout(() => {
          setShowResult(true);
        }, 6000);
        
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
  }, [phoneNumber, normalizePhoneNumber, validateInput, hlrReady, captchaToken, csrfToken, sessionToken]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !isFormDisabled) {
      e.preventDefault();
      handleSearch();
    }
  }, [handleSearch, isFormDisabled]);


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
            Mendukung berbagai format: 08xxx, 62xxx, atau +62xxx.
          </p>
        </div>

        {/* Search Form Section */}
        <h3 className="sr-only">Form Pencarian Nomor HLR</h3>
        <div className="w-full max-w-md mx-auto mb-6 sm:mb-8">
          <div className="space-y-3 sm:space-y-4">
            <div className="h-[60px] sm:h-16">
              <Input
                type="text"
                placeholder="Ex: 0812xxxxxxx"
                value={phoneNumber}
                onChange={handleChange}
                onKeyDown={handleKeyDown}
                disabled={isFormDisabled}
                className="rounded-full border-input dark:border-gray-700 shadow-sm dark:shadow-none px-6 py-4 text-center text-1xl md:text-2xl h-16 placeholder:text-lg md:placeholder:text-1xl focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-600 dark:bg-gray-900 disabled:opacity-50 disabled:cursor-not-allowed"
              />
            </div>
            {/* Turnstile Captcha - Only show in production and not localhost */}
            {(() => {
              const isProduction = process.env.NODE_ENV === 'production';
              const isLocalhost = typeof window !== 'undefined' && 
                (window.location.hostname === 'localhost' || 
                 window.location.hostname === '127.0.0.1' || 
                 window.location.hostname.startsWith('192.168.') ||
                 window.location.hostname.startsWith('10.') ||
                 window.location.hostname.startsWith('172.'));
              const hasSiteKey = !!process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
              
              if (isProduction && !isLocalhost && hasSiteKey) {
                return (
                  <div className="flex justify-center">
                    <div id="turnstile-container" className="w-full max-w-[300px]"></div>
                  </div>
                );
              } else {
                return (
                  <div className="flex justify-center">
                    <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-900 rounded-lg p-3 text-center">
                      <p className="text-yellow-700 dark:text-yellow-300 text-sm">
                        🔧 {isLocalhost ? 'Localhost Mode' : 'Development Mode'} - Captcha disabled
                      </p>
                    </div>
                  </div>
                );
              }
            })()}
            
            <Button
              onClick={handleSearch}
              disabled={(() => {
                const isProduction = process.env.NODE_ENV === 'production';
                const isLocalhost = typeof window !== 'undefined' && 
                  (window.location.hostname === 'localhost' || 
                   window.location.hostname === '127.0.0.1' || 
                   window.location.hostname.startsWith('192.168.') ||
                   window.location.hostname.startsWith('10.') ||
                   window.location.hostname.startsWith('172.'));
                const hasSiteKey = !!process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
                
                // Only require captcha in production and not on localhost
                const requiresCaptcha = isProduction && !isLocalhost && hasSiteKey;
                
                return isLoading || !hlrReady || isFormDisabled || (requiresCaptcha && !captchaToken);
              })()}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-full px-6 py-4 h-16 text-xl font-medium disabled:opacity-50 disabled:cursor-not-allowed"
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

        {/* Loading indicator during 6-second delay */}
        {result && !showResult && (
          <div className="max-w-md mx-auto mb-6">
              <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-900 rounded-lg p-4 flex items-center gap-3">
                <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin flex-shrink-0" />
                <p className="text-blue-700 dark:text-blue-300 text-sm">
                  Mohon tunggu beberapa detik
                  <span className="inline-block ml-1">
                    <span 
                      className="inline-block animate-bounce" 
                      style={{ animationDelay: '0s', animationDuration: '1.4s' }}
                    >.</span>
                    <span 
                      className="inline-block animate-bounce" 
                      style={{ animationDelay: '0.2s', animationDuration: '1.4s' }}
                    >.</span>
                    <span 
                      className="inline-block animate-bounce" 
                      style={{ animationDelay: '0.4s', animationDuration: '1.4s' }}
                    >.</span>
                  </span>
                </p>
              </div>
          </div>
        )}

        {/* Results */}
        {result && showResult && (
          <div className="max-w-md mx-auto">
            <Card className="bg-background shadow-lg rounded-2xl border animate-fade-in">
              <CardContent className="p-6">
                <div className="text-center">
                  <div className="mb-4">
                    <h3 className="text-lg font-medium text-foreground mb-2">
                      Hasil Pencarian HLR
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
                        <p className="font-medium text-foreground">{result.rawData.provider}</p>
                        <p className="text-xs text-muted-foreground/80">{result.rawData.sim_card}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-center gap-3 p-3 bg-muted rounded-lg">
                      <MapPin className="w-5 h-5 text-muted-foreground" />
                      <div className="text-left">
                        <p className="text-sm text-muted-foreground">Lokasi</p>
                        <p className="font-medium text-foreground">{result.rawData.city}, {result.rawData.province}</p>
                        <p className="text-xs text-muted-foreground/80">{result.rawData.nation}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                        <Navigation className="w-4 h-4 text-muted-foreground" />
                        <div className="text-left">
                          <p className="text-xs text-muted-foreground">Latitude</p>
                          <p className="font-mono text-sm text-foreground">{result.rawData.latitude.toFixed(4)}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                        <Globe className="w-4 h-4 text-muted-foreground" />
                        <div className="text-left">
                          <p className="text-xs text-muted-foreground">Longitude</p>
                          <p className="font-mono text-sm text-foreground">{result.rawData.longitude.toFixed(4)}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex justify-center gap-2">
                    <Badge 
                      variant={result.status === 'active' ? "default" : "destructive"}
                      className="bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 hover:bg-green-100 dark:hover:bg-green-900/30"
                    >
                      {result.status === 'active' ? "Nomor Aktif" : "Nomor Tidak Aktif"}
                    </Badge>
                    <Badge 
                      variant="outline"
                      className="bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300"
                    >
                      Status: {result.status}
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
            <h4 className="font-medium text-foreground mb-2 sm:mb-3 text-center">Contoh Nomor yang Bisa Dicari</h4>
            <div className="grid grid-cols-2 gap-2 sm:gap-3 text-sm">
              <div className="text-center p-2 bg-muted/80 dark:bg-muted/20 rounded">
                <div className="font-mono text-blue-700 dark:text-blue-400">083121234567</div>
              </div>
              <div className="text-center p-2 bg-muted/80 dark:bg-muted/20 rounded">
                <div className="font-mono text-blue-700 dark:text-blue-400">+6281534567890</div>
              </div>
              <div className="text-center p-2 bg-muted/80 dark:bg-muted/20 rounded">
                <div className="font-mono text-blue-700 dark:text-blue-400">085212345678</div>
              </div>
              <div className="text-center p-2 bg-muted/80 dark:bg-muted/20 rounded">
                <div className="font-mono text-blue-700 dark:text-blue-400">628982345678</div>
              </div>
            </div>
          </div>
        </div>        

        {/* Info Section */}
        <div className="mt-12 space-y-6">
          <div className="bg-background dark:bg-gray-900 rounded-lg p-6 shadow-sm border dark:border-gray-800">
            <h4 className="font-medium text-foreground mb-3">Format Nomor yang Didukung</h4>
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

          <div className="bg-blue-50 dark:bg-blue-950/50 rounded-xl p-6 border border-blue-200 dark:border-blue-900/50 shadow-sm transition-colors">
          <h4 className="text-lg font-semibold text-blue-900 dark:text-blue-300 mb-4">
            Tentang HLR Lookup Indonesia 📱
          </h4>

          <div className="text-sm leading-relaxed text-blue-800 dark:text-blue-200 space-y-4">
            <p>
              <strong>HLR (Home Location Register)</strong> bukan alat pelacak nomor, ya 😅 — melainkan sistem
              sederhana yang membantu Anda mengetahui <em>asal area</em> sebuah nomor, khususnya nomor GSM.
              Ibaratnya, HLR ini seperti “akte lahir” untuk nomor ponsel Anda: walaupun Anda sudah pindah ke
              mana pun, tempat lahirnya tetap sama!
            </p>

            <p>
              Kalau pada telepon rumah (PSTN) kita mengenal istilah “kode area” — seperti <code>021</code> untuk
              Jakarta atau <code>022</code> untuk Bandung — maka di dunia GSM, kode area ini serupa tapi tak sama:
              disebut HLR, dan cara mendeteksinya sedikit berbeda.
            </p>

            <h5 className="font-medium text-blue-900 dark:text-blue-300">Cara membaca HLR nomor GSM:</h5>
            <ul className="list-decimal list-inside ml-4 space-y-1">
              <li>Nomor GSM umumnya terdiri dari 10–12 digit, misalnya: <code>0812 1234 5678</code>.</li>
              <li>Empat digit pertama (<code>0812</code>) menunjukkan kode operator.</li>
              <li>Dua hingga empat digit berikutnya adalah kode HLR (bergantung operator).</li>
              <li>Sisanya merupakan nomor pelanggan.</li>
            </ul>

            <p>
              Dalam contoh di atas, <code>0812</code> menandakan operator <strong>Telkomsel</strong>, dan tiga digit
              berikutnya <code>123</code> menunjukkan bahwa nomor tersebut <em>terdaftar</em> di wilayah Jakarta.
              Jadi, baik Anda berada di Bali, Bandung, atau bahkan Bekasi — hasil HLR-nya tetap: Telkomsel Jakarta 📍.
            </p>

            <p>
              Aplikasi web ini bisa digunakan langsung dari browser tanpa perlu menginstal apa pun di Android
              atau iPhone. ✨ Cukup buka situsnya, masukkan nomor, dan hasilnya muncul seketika — bahkan sudah
              terintegrasi dengan peta modern seperti <strong>Google Maps</strong> dan <strong>Mapbox</strong> 🗺️ untuk
              tampilan wilayah yang lebih interaktif.
            </p>

            <p>
              Perlu digarisbawahi, fitur ini bukan alat untuk melacak posisi HP, tablet, atau laptop yang hilang
              secara akurat — apalagi “melacak keberadaan mantan atau pacar yang hilang sinyal” 💔😆. Tujuannya
              murni untuk membantu pengguna memahami area asal nomor GSM, bukan melakukan pelacakan pribadi.
            </p>

            <p>
              Menariknya, banyak yang mencari <em>cara mengetahui dari mana asal nomor WhatsApp seseorang, baik dari nomor tidak dikenal atau nomor <strong>penipu</strong></em> —
              bukan untuk kepo, tapi sekadar ingin tahu apakah nomor itu benar berasal dari area yang sama.
              Nah, konsepnya mirip dengan <strong>pencarian HLR</strong>: kita tidak benar-benar tahu lokasi fisiknya,
              tapi bisa menebak “tempat lahir digital”-nya. Jadi kalau penasaran “asal usul nomor misterius”,
              fitur <strong>cek HLR online</strong> ini bisa jadi cara yang aman dan etis untuk menjawab rasa ingin tahu.
            </p>

            <p>
              Selain itu, sistem HLR Lookup ini juga cocok bagi yang ingin melakukan <strong>cek asal nomor GSM online</strong>,
              <strong>verifikasi provider kartu</strong>, atau sekadar menelusuri <strong>peta registrasi nomor seluler Indonesia</strong>.
              Dengan peta HLR interaktif, pengguna dapat melihat persebaran wilayah asal nomor secara visual 📡😉.
            </p>

            <p>
              Dengan kata lain, Cek posisi dengan HLR Lookup menggambarkan <em>asal registrasi</em> kartu SIM, bukan lokasi fisik orang lain saat ini.
              Jadi jangan khawatir 😉.
            </p>



            <h5 className="font-medium text-blue-900 dark:text-blue-300">
              Operator yang saat ini terdeteksi oleh sistem HLR Lookup:
            </h5>
            <ul className="list-disc list-inside ml-4 space-y-1">
              <li><strong>Telkomsel:</strong> Kartu Halo, Simpati, Kartu AS</li>
              <li><strong>Indosat:</strong> IM3, Mentari, Matrix, StarOne</li>
              <li><strong>XL Axiata:</strong> XL, Axis</li>
              <li><strong>Three (Hutchison):</strong> 3</li>
              <li><strong>Smartfren Telecom:</strong> Smartfren</li>
              <li><strong>Bakrie Telecom:</strong> Esia</li>
              <li><strong>Mobile-8:</strong> Fren, Hepi</li>
              <li><strong>Telekomunikasi Indonesia:</strong> PSTN, Flexi</li>
              <li><strong>Sampoerna Telecom:</strong> Ceria</li>
              <li><strong>Pasifik Satelit Nusantara:</strong> Byru</li>
              <li><strong>Batam Bintan Telekomunikasi:</strong> BBT</li>
            </ul>

            <p className="mt-4 text-xs italic text-blue-800 dark:text-blue-400/80">
              ⚠️ Catatan penting: Informasi yang ditampilkan hanya mencakup data registrasi awal kartu SIM.
              Detail pribadi seperti nama pemilik, alamat, dan lokasi aktual sepenuhnya disimpan oleh masing-masing operator
              dan dijaga kerahasiaannya. Jadi, harap gunakan fitur ini dengan bijak, bukan untuk <em>stalking digital</em> 😇.
            
            </p>
          </div>
        </div>

        </div>
      </div>
    </section>
  );
}
