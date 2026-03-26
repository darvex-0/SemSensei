"use client";

import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { useParams } from "next/navigation";
import Link from "next/link";
import { COURSES } from "@/lib/courseData";

export default function ProgramPage() {
    const params = useParams();
    const program = params?.program ? decodeURIComponent(params.program as string).toUpperCase() : "";

    const courseList = COURSES[program] ?? [];
    const degreeLabel = program === 'PG' ? "Master's Degree" : "Bachelor's Degree";

    return (
        <div className="container mx-auto px-4 py-8">
            <Breadcrumbs />
            <h1 className="mb-6 text-3xl font-bold capitalize">{program} Programs</h1>
            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {courseList.map((course) => (
                    <Link
                        key={course}
                        href={`/${program}/${course}`}
                        className="group rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-indigo-500 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-400"
                    >
                        <h2 className="text-xl font-semibold group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                            {course}
                        </h2>
                        <p className="mt-2 text-sm text-slate-500">{degreeLabel}</p>
                    </Link>
                ))}
            </div>
        </div>
    );
}
