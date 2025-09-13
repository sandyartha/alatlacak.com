"use client";

import React, { useState, useEffect, Suspense, useMemo } from "react";
import { useSearchParams, usePathname } from "next/navigation";
import DataTable from "@/components/DataTable";
import samsung from "@/data/samsung.json";
import tiktok from "@/data/100-tiktok-indonesia.json";
import youtube from "@/data/100-youtube-indonesia.json";
import instagram from "@/data/100-instagram-indonesia.json";

type DatasetKey = "samsung" | "tiktok" | "youtube" | "instagram";

type DataRecord = {
  id?: string | number;
  [key: string]: string | number | React.ReactNode;
};

import { YouTubeSchema, TiktokSchema, InstagramSchema, YouTubeRaw, TiktokRaw, InstagramRaw } from "./schemas";

type ColumnOrderedRecord = DataRecord & { __columnOrder?: string[] };

const datasets: Record<DatasetKey, DataRecord[]> = {
  samsung,
  tiktok,
  youtube,
  instagram,
};

// Shared helpers to reduce duplication across platforms
const fmt = (n?: number | string, abbrev = false) => {
  if (n === undefined || n === null || n === "") return "-";
  const num = typeof n === "number" ? n : Number(String(n).replace(/[^0-9.-]+/g, ""));
  if (Number.isNaN(num)) return String(n);

  if (!abbrev) return typeof num === "number" ? num.toLocaleString("id-ID") : String(num);

  // Abbreviate with Indonesian suffixes: RB (ribu), JT (juta), M (miliar)
  const abs = Math.abs(num);
  const sign = num < 0 ? "-" : "";
  const choose = (
    value: number,
    unit: number,
    suffix: string
  ) => {
    const v = value / unit;
    // Show no decimal if integer after rounding to 1 decimal
    const rounded1 = Math.round(v * 10) / 10;
    const showDecimal = Math.abs(rounded1 - Math.round(rounded1)) > 0;
    const digits = showDecimal ? 1 : 0;
    const formatted = new Intl.NumberFormat("id-ID", { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(rounded1);
    return `${sign}${formatted} ${suffix}`;
  };

  if (abs >= 1_000_000_000) return choose(num, 1_000_000_000, "M");
  if (abs >= 1_000_000) return choose(num, 1_000_000, "JT");
  if (abs >= 1_000) return choose(num, 1_000, "RB");

  return num.toLocaleString("id-ID");
};

const normalizeImageSrc = (s?: string) => {
  if (!s) return undefined;
  return `/${String(s).replace(/^\/+/, "")}`;
};

const makeImageElement = (src?: string, alt?: string) => {
  // If src is remote (http/https) just render img; otherwise prefer webp via <picture>
  const isRemote = typeof src === "string" && /^(https?:)?\/\//.test(src);
  const original = src ?? "/preview.png";
  const webp = !isRemote && typeof src === "string" ? original.replace(/\.(jpe?g|png)$/i, ".webp") : undefined;

  return (
    <div className="inline-flex items-center justify-center w-[100px] h-[100px] rounded-full overflow-hidden bg-muted/50" style={{ marginBottom: 0 }}>
      <picture className="w-full h-full flex items-center justify-center">
        {webp && <source srcSet={webp} type="image/webp" />}
        <img
          src={original}
          alt={String(alt ?? "image")}
          loading="lazy"
          className="w-full h-full object-cover"
          style={{ marginBottom: 0 }}
          onError={(e) => {
            const target = e.currentTarget as HTMLImageElement;
            if (target.src && !target.src.includes("/preview.png")) target.src = "/preview.png";
          }}
        />
      </picture>
    </div>
  );
};

function DataTableContent({ src }: { src: DatasetKey }) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const [currentPage, setCurrentPage] = useState(1);
  const raw = datasets[src] ?? [];

  // Calculate currentPath using useMemo for stability
  const currentPath = useMemo(() => {
    const path = pathname.split('/').pop() || '';
    return path;
  }, [pathname]);

  // Transform records per-dataset so we can render images (from image_src) and
  // present consistent columns for each platform.
  const data: DataRecord[] =
    src === "youtube"
      ? raw.map((r0) => {
          const parsed = YouTubeSchema.safeParse(r0);
          const r = parsed.success ? (parsed.data as YouTubeRaw) : (r0 as YouTubeRaw);
          const rec: ColumnOrderedRecord = {} as ColumnOrderedRecord;
          // prefer human-friendly name
          rec.full_name = r.full_name ?? "";
          rec.name = r.name ?? "";
          const imageSrc = normalizeImageSrc(r.image_src);
          rec.image_src = imageSrc ?? r.image ?? "";
          rec.image = makeImageElement(imageSrc ?? r.image, r.name ?? r.full_name ?? "channel");
          rec.subscribers = fmt(r.followers_count ?? r.followers ?? r.subscribers_count, true);
          rec.videos = fmt(r.videos_count ?? r.videos, true);
          rec.views = fmt(r.views_count ?? r.views, true);
          // format date to DD-MM-YYYY
          const dateRaw = String(r.date ?? "");
          try {
            const d = new Date(dateRaw);
            const pad = (n: number) => String(n).padStart(2, "0");
            rec.created = isNaN(d.getTime()) ? "-" : `${pad(d.getDate())}-${pad(d.getMonth() + 1)}-${d.getFullYear()}`;
          } catch {
            rec.created = "-";
          }
          // attach a column order hint so we render in a specific order
          rec.__columnOrder = ["image", "full_name", "name", "subscribers", "videos", "views", "created"];
          return rec as DataRecord;
        })
    : src === "tiktok"
    ? raw.map((r0) => {
      const parsed = TiktokSchema.safeParse(r0);
      const r = parsed.success ? (parsed.data as TiktokRaw) : (r0 as TiktokRaw);
          const rec: ColumnOrderedRecord = {} as ColumnOrderedRecord;
          // expose original fields the user expects
          rec.full_name = r.full_name ?? "";
          rec.name = r.name ? `@${r.name}` : "";
          // image_src should point to public/ — normalize to start with '/'
          const imageSrc = normalizeImageSrc(r.image_src);
          rec.image_src = imageSrc ?? r.image ?? "";
          // render image visually as well (React element) - use local imageSrc variable
          rec.image = makeImageElement(imageSrc ?? r.image, r.name ?? r.full_name ?? "tiktok");
          rec.followers_count = fmt(r.followers_count ?? r.followers, true);
          rec.following_count = fmt(r.following_count ?? r.following ?? "-", true);
          rec.likes_count = fmt(r.likes_count ?? r.likes ?? "-", true);
          // use actual data keys for column ordering so DataTable can find values
          rec.__columnOrder = [
            "image",
            "full_name",
            "name",
            "followers_count",
            "following_count",
            "likes_count",
          ];
          return rec as DataRecord;
        })
    : src === "instagram"
    ? raw.map((r0) => {
      const parsed = InstagramSchema.safeParse(r0);
      const r = parsed.success ? (parsed.data as InstagramRaw) : (r0 as InstagramRaw);
          const rec: ColumnOrderedRecord = {} as ColumnOrderedRecord;
          rec.full_name = r.full_name ?? "";
          rec.name = r.name ? `@${r.name}` : "";
          const local = normalizeImageSrc(r.image_src);
          // keep image_src available on the record if needed but primary identifier is full_name
          rec.image_src = local ?? r.image ?? "";
          rec.image = makeImageElement(local ?? r.image, r.name ?? r.full_name ?? "instagram");
          rec.followers = fmt(r.followers_count ?? r.followers, true);
          rec.posts = fmt(r.posts_count ?? r.posts_count ?? r.posts, true);
          rec.__columnOrder = ["image", "full_name", "name", "followers", "posts"];
          return rec as DataRecord;
        })
      : (raw as DataRecord[]);

  const columns =
    data.length > 0 && (data[0] as ColumnOrderedRecord).__columnOrder
      ? (data[0] as ColumnOrderedRecord).__columnOrder
      : data.length > 0
      ? Object.keys(data[0])
      : [];

  useEffect(() => {
    if (searchParams) {
      const page = searchParams.get('page');
      setCurrentPage(page ? parseInt(page, 10) : 1);
    }
  }, [searchParams]);

  const headerLabels: Record<string, string> | undefined =
    src === "tiktok"
      ? {
          image: "Profile",
          full_name: "Name",
          name: "Username",
          followers_count: "Followers",
          following_count: "Following",
          likes_count: "Likes",
        }
      : src === "youtube"
      ? {
          image: "Profile",
          full_name: "Name",
          name: "Username",
          subscribers: "Subscribers",
          videos: "Video",
          views: "Total View",
          created: "Joined",
        }
      : src === "instagram"
      ? {
          image: "Profile",
          full_name: "Name",
          name: "Username",
          followers: "Followers",
          posts: "Posts",
        }
      : undefined;

  
  return (
    <DataTable 
      data={data} 
      columns={columns ?? []} 
      slug={currentPath || src} // Use currentPath for pagination URLs, fallback to src
      page={currentPage} 
      pageSize={61} 
      enableSearch 
      headerLabels={headerLabels}
      platformType={src} // Pass platform type separately for platform-specific logic
    />
  );
}

export default function DataTableFromJson({ src }: { src: DatasetKey }) {
  return (
    <div className="mt-4">
      <Suspense fallback={
        <div className="animate-pulse">
          <div className="h-10 bg-muted rounded-lg mb-4"></div>
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-12 bg-muted rounded-lg"></div>
            ))}
          </div>
        </div>
      }>
        <DataTableContent src={src} />
      </Suspense>
    </div>
  );
}


