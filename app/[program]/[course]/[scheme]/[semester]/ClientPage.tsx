"use client";

import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { useParams } from "next/navigation";
import Link from "next/link";
import { getSubjects } from "@/lib/subjects";

export default function ClientPage() {
    const params = useParams();
    const semester = params?.semester ? decodeURIComponent(params.semester as string) : "";
    const subjectsList = getSubjects(params?.program as string, params?.course as string, params?.scheme as string, semester);

    return (
        <div className="container mx-auto px-4 py-8">
            <Breadcrumbs />
            <h1 className="mb-6 text-3xl font-bold capitalize">Semester {semester} Subjects</h1>
            <div className="flex flex-col gap-4">
                {subjectsList.map((subject) => (
                    <Link
                        key={subject}
                        href={`/${params?.program}/${params?.course}/${params?.scheme}/${semester}/${subject}`}
                        className="group flex items-center justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-indigo-500 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-400"
                    >
                        <div>
                            <h2 className="text-xl font-semibold group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                                {subject}
                            </h2>
                            <p className="text-sm text-slate-500">Click to view resources</p>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
