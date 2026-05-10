import { Skeleton } from "@/components/ui/skeleton";

export default function PlatformLoading() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-40 w-full rounded-[32px]" />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Skeleton className="h-36 w-full rounded-[28px]" />
        <Skeleton className="h-36 w-full rounded-[28px]" />
        <Skeleton className="h-36 w-full rounded-[28px]" />
        <Skeleton className="h-36 w-full rounded-[28px]" />
      </div>
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_420px]">
        <Skeleton className="h-96 w-full rounded-[28px]" />
        <Skeleton className="h-96 w-full rounded-[28px]" />
      </div>
    </div>
  );
}
