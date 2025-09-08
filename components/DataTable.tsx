"use client";

import { useMemo, useState, useEffect } from "react";
import Link from "next/link";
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
}

export default function DataTable<T extends GenericRecord>({
  data,
  columns,
  slug,
  page,
  totalPages,
  pageSize = 21,
  enableSearch = true,
}: DataTableProps<T>) {
  const [query, setQuery] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<number>(1);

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

  const computedTotalPages = totalPages ?? Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(Math.max(1, currentPage), computedTotalPages);

  const paginated = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, safePage, pageSize]);

  const prevHref = (() => {
    const nextPage = Math.max(1, safePage - 1);
    const params = new URLSearchParams();
    if (enableSearch && query) params.set("q", query);
    const qs = params.toString();
    const suffix = qs ? `?${qs}` : "";
    return `/blog/${slug}?page=${nextPage}${suffix ? '&' + suffix : ''}`;
  })();

  const nextHref = (() => {
    const nextPage = Math.min(computedTotalPages, safePage + 1);
    const params = new URLSearchParams();
    params.set("page", nextPage.toString());
    if (enableSearch && query) params.set("q", query);
    return `/blog/${slug}?${params.toString()}`;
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
          <div className="text-sm text-muted-foreground">
            Menampilkan {paginated.length} dari {filtered.length} item
          </div>
        </div>
      )}

      <div className="overflow-x-auto rounded-lg border bg-background">
        <table className="min-w-full text-sm">
          <thead className="bg-muted/50">
            <tr>
              {columns.map((col) => (
                <th key={col} className="px-4 py-3 text-left font-medium text-muted-foreground">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paginated.map((row, idx) => (
              <tr key={idx} className="border-t">
                {columns.map((col) => (
                  <td key={col} className="px-4 py-3 whitespace-nowrap">
                    {String(row[col] ?? "-")}
                  </td>
                ))}
              </tr>
            ))}
            {paginated.length === 0 && (
              <tr>
                <td className="px-4 py-8 text-center text-muted-foreground" colSpan={columns.length}>
                  Tidak ada data
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <div className="text-sm text-muted-foreground">
          Halaman {safePage} dari {computedTotalPages}
        </div>
        <div className="flex gap-2">
          <Button 
            asChild 
            variant="outline" 
            disabled={safePage === 1}
            className="hover:bg-muted"
          >
            <Link 
              aria-disabled={safePage === 1} 
              href={prevHref} 
              prefetch={false}
              className="text-foreground"
            >
              Sebelumnya
            </Link>
          </Button>
          <Button 
            asChild 
            variant="default" 
            disabled={safePage === computedTotalPages}
            className="bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-700 dark:hover:bg-blue-800"
          >
            <Link 
              aria-disabled={safePage === computedTotalPages} 
              href={nextHref} 
              prefetch={false}
            >
              Berikutnya
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}


