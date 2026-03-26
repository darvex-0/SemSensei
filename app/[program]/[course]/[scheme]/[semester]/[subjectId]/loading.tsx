
export default function Loading() {
    return (
        <div className="container mx-auto px-4 py-8 animate-pulse">
            {/* Breadcrumbs Skeleton */}
            <div className="flex gap-2 mb-4">
                <div className="h-4 w-16 bg-slate-200 dark:bg-slate-800 rounded"></div>
                <div className="h-4 w-4 bg-slate-200 dark:bg-slate-800 rounded"></div>
                <div className="h-4 w-24 bg-slate-200 dark:bg-slate-800 rounded"></div>
            </div>

            {/* Title Skeleton */}
            <div className="mb-8">
                <div className="h-10 w-64 bg-slate-200 dark:bg-slate-800 rounded mb-2"></div>
                <div className="h-5 w-48 bg-slate-200 dark:bg-slate-800 rounded"></div>
            </div>

            {/* Tabs Skeleton */}
            <div className="mb-6 border-b border-slate-200 dark:border-slate-800">
                <div className="flex gap-8">
                    <div className="h-8 w-24 bg-slate-200 dark:bg-slate-800 rounded mb-2"></div>
                    <div className="h-8 w-24 bg-slate-200 dark:bg-slate-800 rounded mb-2"></div>
                    <div className="h-8 w-32 bg-slate-200 dark:bg-slate-800 rounded mb-2"></div>
                </div>
            </div>

            {/* List Skeleton */}
            <div className="flex flex-col gap-4">
                {[...Array(3)].map((_, i) => (
                    <div key={i} className="h-24 w-full bg-slate-100 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800"></div>
                ))}
            </div>
        </div>
    );
}
