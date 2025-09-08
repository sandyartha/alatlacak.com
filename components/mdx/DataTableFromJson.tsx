"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import DataTable from "@/components/DataTable";
import samsung from "@/data/samsung.json";
import tiktok from "@/data/tiktok.json";

type DatasetKey = "samsung" | "tiktok";

type DataRecord = {
  id: number;
  [key: string]: string | number;
};

const datasets: Record<DatasetKey, DataRecord[]> = {
  samsung,
  tiktok,
};

function DataTableContent({ src }: { src: DatasetKey }) {
  const searchParams = useSearchParams();
  const [currentPage, setCurrentPage] = useState(1);
  const data = datasets[src] ?? [];
  const columns = data.length > 0 ? Object.keys(data[0]) : [];

  useEffect(() => {
    if (searchParams) {
      const page = searchParams.get('page');
      setCurrentPage(page ? parseInt(page, 10) : 1);
    }
  }, [searchParams]);

  return (
    <DataTable 
      data={data} 
      columns={columns} 
      slug={src} 
      page={currentPage} 
      pageSize={61} 
      enableSearch 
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


