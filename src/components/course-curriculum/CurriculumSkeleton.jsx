import React from "react";

export default function CurriculumSkeleton() {
  return (
    <div
      className="mx-auto max-w-[1440px] px-3 pt-2 pb-14"
      aria-busy="true"
      aria-label="Loading curriculum"
    >
      {/* Hero Banner Skeleton */}
      <div className="mx-auto mb-8 h-[132px] w-full max-w-[400px] animate-pulse rounded-[22px] bg-slate-200" />

      {/* Timeline Cards Skeleton */}
      {[0, 1, 2, 3].map((item) => (
        <div key={item} className="mb-[18px] flex gap-[18px]">
          <div className="h-[42px] w-[42px] shrink-0 animate-pulse rounded-[14px] bg-slate-200" />
          <div className="flex h-[82px] flex-1 items-center justify-between rounded-[18px] border border-slate-200 bg-slate-50 px-6 py-5">
            <div className="w-[65%]">
              <div className="mb-2.5 h-[14px] w-[90px] animate-pulse rounded-[6px] bg-slate-200" />
              <div className="h-[18px] w-[80%] animate-pulse rounded-[6px] bg-slate-200" />
            </div>
            <div className="h-8 w-8 animate-pulse rounded-[10px] bg-slate-200" />
          </div>
        </div>
      ))}
    </div>
  );
}