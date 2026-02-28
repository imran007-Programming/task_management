interface SkeletonProps {
  className?: string;
}

export const Skeleton = ({ className = '' }: SkeletonProps) => (
  <div className={`animate-pulse bg-slate-200 rounded ${className}`}></div>
);

export const CardSkeleton = () => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
    <Skeleton className="h-4 w-24 mb-3" />
    <Skeleton className="h-10 w-32" />
  </div>
);

export const ChartSkeleton = () => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
    <Skeleton className="h-6 w-48 mb-6" />
    <Skeleton className="h-[300px] w-full" />
  </div>
);

export const ListItemSkeleton = () => (
  <div className="bg-[#f9fafb] p-6 rounded-xl border border-gray-100">
    <div className="flex justify-between items-start mb-4">
      <Skeleton className="h-5 w-32" />
      <Skeleton className="h-6 w-16 rounded-full" />
    </div>
    <Skeleton className="h-4 w-full mb-2" />
    <Skeleton className="h-3 w-24" />
  </div>
);

export const UserCardSkeleton = () => (
  <div className="flex items-center justify-between p-3 rounded-xl">
    <div className="flex items-center gap-3">
      <Skeleton className="w-10 h-10 rounded-full" />
      <div>
        <Skeleton className="h-4 w-24 mb-1" />
        <Skeleton className="h-3 w-32" />
      </div>
    </div>
    <Skeleton className="h-6 w-16 rounded-full" />
  </div>
);
