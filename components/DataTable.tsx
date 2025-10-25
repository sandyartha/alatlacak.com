"use client";

import React, { useMemo, useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

type GenericRecord = {
  [key: string]: unknown;
};

export interface DataTableProps<T extends GenericRecord> {
  data: T[];
  columns: string[];
  slug: string;
  page: number;
  totalPages?: number;
  pageSize?: number; // default 21
  enableSearch?: boolean;
  headerLabels?: Record<string, string>;
  platformType?: string; // For platform-specific logic (youtube, tiktok, instagram)
}

export default function DataTable<T extends GenericRecord>({
  data,
  columns,
  slug,
  page,
  totalPages,
  pageSize = 21,
  enableSearch = true,
  headerLabels,
  platformType,
}: DataTableProps<T>) {
  const [query, setQuery] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const router = useRouter();

  useEffect(() => {
    setCurrentPage(page);
  }, [page]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const searchQuery = params.get('q');
    if (searchQuery) {
      setQuery(searchQuery);
    }
  }, []);

  const filtered = useMemo(() => {
    if (!enableSearch || !query.trim()) return data;
    const q = query.trim().toLowerCase();
    return data.filter((row) =>
      columns.some((col) => String(row[col] ?? "").toLowerCase().includes(q))
    );
  }, [data, columns, query, enableSearch]);

  // Redirect to 404 if page is invalid
  useEffect(() => {
    const computedTotalPages = totalPages ?? Math.max(1, Math.ceil(filtered.length / pageSize));
    if (page > computedTotalPages && computedTotalPages > 0 && page > 1) {
      router.push('/not-found');
    }
  }, [page, filtered.length, pageSize, totalPages, router]);

  const computedTotalPages = totalPages ?? Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(Math.max(1, currentPage), computedTotalPages);

  const paginated = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, safePage, pageSize]);

  const prevHref = (() => {
    const nextPage = Math.max(1, safePage - 1);
    const params = new URLSearchParams();
    params.set("page", nextPage.toString());
    if (enableSearch && query) params.set("q", query);
    return `/blog/${slug}?${params.toString()}#tableid`;
  })();

  const nextHref = (() => {
    if (safePage >= computedTotalPages) {
      return "#"; // Return hash to prevent navigation when disabled
    }
    const nextPage = safePage + 1;
    const params = new URLSearchParams();
    params.set("page", nextPage.toString());
    if (enableSearch && query) params.set("q", query);
    return `/blog/${slug}?${params.toString()}#tableid`;
  })();

  return (
    <div className="w-full">
      {enableSearch && (
        <div className="mb-4 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
          <div className="w-full sm:max-w-sm">
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari..."
              className="h-11"
            />
          </div>
          <div className="text-sm text-foreground/80">
            Menampilkan {paginated.length} dari {filtered.length} item
          </div>
        </div>
      )}

      <div id="tableid" className="overflow-x-auto rounded-lg border border-border bg-card">
        {/* Desktop/table view (hidden on small screens) */}
        <div className="hidden sm:block">
          <table className="min-w-full text-sm">
          <thead className="bg-muted/50">
            <tr>
              <th className="px-4 py-3 text-left font-medium text-foreground/90 w-16">No</th>
              {columns.map((col) => (
                <th key={col} className="px-4 py-3 text-left font-medium text-foreground/90">
                  {headerLabels && headerLabels[col] ? headerLabels[col] : col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {paginated.map((row, idx) => (
              <tr key={idx} className="bg-card hover:bg-muted/50 transition-colors">
                <td className="px-4 py-4 whitespace-nowrap text-foreground font-medium">
                  {(safePage - 1) * pageSize + idx + 1}
                </td>
                {columns.map((col) => (
                  <td key={col} className={`px-4 py-4 whitespace-nowrap text-foreground ${col === 'image' ? 'flex items-center justify-center' : ''}`}>
                    {(() => {
                      const cell = row[col] ?? "-";
                      // If it's a valid React element, render it directly (used for images)
                      if (React.isValidElement(cell)) return cell;
                      return String(cell);
                    })()}
                  </td>
                ))}
              </tr>
            ))}
            {paginated.length === 0 && (
              <tr>
                <td className="px-4 py-8 text-center text-foreground/70 bg-card" colSpan={columns.length + 1}>
                  Tidak ada data
                </td>
              </tr>
            )}
          </tbody>
          </table>
        </div>

        {/* Mobile/card view (visible on small screens) */}
        <div className="sm:hidden">
          <div className="divide-y">
            {paginated.map((row, idx) => {
              // Prefer rendering the image React element if present
              const imgCell = row["image"];
              const imageNode = React.isValidElement(imgCell) ? imgCell : null;
              const title = String(row["full_name"] ?? row["name"] ?? row["title"] ?? "-");
              // Choose which stat keys to surface on mobile (prioritize followers/subscribers)
              const mainStatKeys = platformType === "youtube" ? ["subscribers"] : ["followers_count", "followers"];
              const otherStatKeys = ["views", "likes_count", "posts", "videos"];
              const allStatKeys = [...mainStatKeys, ...otherStatKeys];
              const stats = allStatKeys
                .map((k) => ({ key: k, value: row[k] }))
                .filter((s) => s.value !== undefined && s.value !== null && String(s.value) !== "-");

              return (
                <div key={idx} className="p-4">
                  <div className="flex items-start gap-4">
                        <div className="shrink-0">{imageNode}</div>
                        <div className="flex-1">
                          {/* For YouTube show name then full_name (if present) */}
                          {platformType === "youtube" ? (
                            <>
                              <div className="font-medium text-foreground">{String(row["full_name"] ?? row["name"] ?? "-")}</div>
                              {row["name"] && String(row["name"]) !== String(row["full_name"]) && (
                                <div className="text-sm text-foreground/80">{String(row["name"])}</div>
                              )}
                              <div className="mt-1 text-sm font-medium text-blue-500 dark:text-blue-400">
                                {String(row["subscribers"] ?? "-")} subscribers
                              </div>
                            </>
                          ) : (
                            <>
                              <div className="font-medium">{title}</div>
                              <div className="text-sm text-muted-foreground">{String(row["name"] ?? "")}</div>
                              <div className="mt-1 text-sm font-medium text-blue-500 dark:text-blue-400">
                                {String(row["followers_count"] ?? row["followers"] ?? "-")} followers
                              </div>
                            </>
                          )}
                        </div>
                      </div>
                  {stats.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-2 text-sm text-muted-foreground">
                      {stats.map((s) => (
                        <div key={s.key} className="rounded-md bg-muted/10 px-2 py-1">
                          <span className="font-medium mr-1">{headerLabels && headerLabels[s.key] ? headerLabels[s.key] : s.key}:</span>
                          <span>{String(s.value)}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <div className="text-sm text-foreground/80">
          Halaman {safePage} dari {computedTotalPages}
        </div>
        <div className="flex gap-2">
          <Button 
            asChild 
            variant="outline" 
            disabled={safePage <= 1}
            className={`${
              safePage <= 1 
                ? "opacity-50 cursor-not-allowed" 
                : "hover:bg-muted/80"
            }`}
          >
            <Link 
              aria-disabled={safePage <= 1} 
              href={prevHref} 
              prefetch={false}
              className={`${
                safePage <= 1 
                  ? "pointer-events-none" 
                  : "text-foreground hover:text-foreground/90"
              }`}
            >
              Sebelumnya
            </Link>
          </Button>
          <Button 
            asChild 
            variant="default" 
            disabled={safePage >= computedTotalPages}
            className={`${
              safePage >= computedTotalPages 
                ? "bg-muted text-muted-foreground hover:bg-muted" 
                : "bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-500 dark:hover:bg-blue-600"
            }`}
          >
            <Link 
              aria-disabled={safePage >= computedTotalPages} 
              href={nextHref} 
              prefetch={false}
              className={safePage >= computedTotalPages ? "pointer-events-none cursor-not-allowed" : ""}
            >
              Berikutnya
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}


