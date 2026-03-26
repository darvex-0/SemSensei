"use client";

import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { ResourceTabs } from "@/components/dashboard/ResourceTabs";
import { useParams } from "next/navigation";

export default function ClientPage() {
    const params = useParams();
    const subjectId = params?.subjectId ? decodeURIComponent(params.subjectId as string) : "";

    return (
        <div className="container mx-auto px-4 py-8">
            <Breadcrumbs />
            <div className="mb-8">
                <h1 className="text-3xl font-bold capitalize text-slate-900 dark:text-white">
                    {subjectId}
                </h1>
                <p className="mt-2 text-slate-600 dark:text-slate-400">
                    Browse and download study materials.
                </p>
            </div>

            <ResourceTabs />
        </div>
    );
}
