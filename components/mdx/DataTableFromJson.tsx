"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import DataTable from "@/components/DataTable";
import samsung from "@/data/samsung.json";
import tiktok from "@/data/tiktok.json";

type DatasetKey = "samsung" | "tiktok";

const datasets: Record<DatasetKey, Record<string, unknown>[]> = {
  samsung,
  tiktok,
};

export default function DataTableFromJson({ src }: { src: DatasetKey }) {
  const searchParams = useSearchParams();
  const [currentPage, setCurrentPage] = useState(1);
  const data = datasets[src] ?? [];
  const columns = data.length > 0 ? Object.keys(data[0]) : [];

  useEffect(() => {
    const page = searchParams.get('page');
    setCurrentPage(page ? parseInt(page, 10) : 1);
  }, [searchParams]);

  return (
    <div className="mt-4">
      <DataTable 
        data={data} 
        columns={columns} 
        slug={src} 
        page={currentPage} 
        pageSize={61} 
        enableSearch 
      />
    </div>
  );
}


