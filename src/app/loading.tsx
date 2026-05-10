import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <main className="shell flex min-h-screen flex-col gap-8 py-10">
      <Skeleton className="h-16 w-full" />
      <Skeleton className="h-[28rem] w-full" />
      <div className="grid gap-6 md:grid-cols-3">
        <Skeleton className="h-56 w-full" />
        <Skeleton className="h-56 w-full" />
        <Skeleton className="h-56 w-full" />
      </div>
    </main>
  );
}
