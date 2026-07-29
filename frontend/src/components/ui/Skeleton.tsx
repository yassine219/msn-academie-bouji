export function LoadingSkeleton({ className = '' }: { className?: string }) {
  return (
    <div
      className={`animate-pulse bg-[#eeece7] rounded ${className}`}
      aria-label="Chargement..."
    />
  );
}

export function FormationCardSkeleton() {
  return (
    <div className="bg-white rounded-lg border border-[#f2f2f2] overflow-hidden">
      <LoadingSkeleton className="h-48 w-full" />
      <div className="p-4 space-y-3">
        <LoadingSkeleton className="h-6 w-3/4" />
        <LoadingSkeleton className="h-4 w-full" />
        <LoadingSkeleton className="h-4 w-2/3" />
        <div className="flex justify-between pt-2">
          <LoadingSkeleton className="h-5 w-20" />
          <LoadingSkeleton className="h-5 w-24" />
        </div>
      </div>
    </div>
  );
}

export function CategoryCardSkeleton() {
  return (
    <div className="bg-white rounded-lg border border-[#f2f2f2] overflow-hidden">
      <LoadingSkeleton className="h-40 w-full" />
      <div className="p-4 space-y-2">
        <LoadingSkeleton className="h-6 w-2/3" />
        <LoadingSkeleton className="h-4 w-full" />
      </div>
    </div>
  );
}

export function FormationDetailSkeleton() {
  return (
    <div className="space-y-6">
      <LoadingSkeleton className="h-10 w-2/3" />
      <LoadingSkeleton className="h-64 w-full rounded-lg" />
      <div className="space-y-4">
        <LoadingSkeleton className="h-6 w-full" />
        <LoadingSkeleton className="h-6 w-5/6" />
        <LoadingSkeleton className="h-6 w-4/5" />
      </div>
    </div>
  );
}
