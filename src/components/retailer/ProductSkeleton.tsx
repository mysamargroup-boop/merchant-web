"use client"

import { Skeleton } from "@/components/ui/skeleton";

export function ProductSkeleton() {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden h-full">
      <div className="flex flex-row sm:flex-col p-3 sm:p-4 gap-3 sm:gap-4 h-full">
        {/* Image Skeleton */}
        <div className="relative w-24 h-24 sm:w-full sm:aspect-square shrink-0 rounded-xl overflow-hidden">
          <Skeleton className="h-full w-full" />
        </div>

        {/* Content Skeleton */}
        <div className="flex flex-col flex-1 min-w-0 space-y-3">
          <div className="space-y-2">
            <div className="flex gap-2">
              <Skeleton className="h-4 w-12" />
              <Skeleton className="h-4 w-16" />
            </div>
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-5 w-2/3" />
          </div>

          <div className="mt-auto pt-3 flex items-center justify-between gap-2">
            <Skeleton className="h-6 w-20" />
            <Skeleton className="h-10 flex-1 rounded-lg" />
          </div>
        </div>
      </div>
    </div>
  );
}
