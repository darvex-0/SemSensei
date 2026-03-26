"use client";

import { Download, FileText } from "lucide-react";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useParams } from "next/navigation";

type ResourceType = 'notes' | 'qbank' | 'pyq';

interface Resource {
    id: number;
    title: string;
    type: ResourceType;
    year?: string;
    created_at: string;
    file_size?: string;
    file_url: string;
    status: string;
}

interface ResourceListProps {
    type: ResourceType;
}

export function ResourceList({ type }: ResourceListProps) {
    const params = useParams();
    const [resources, setResources] = useState<Resource[]>([]);
    const [loading, setLoading] = useState(true);

    // Decode params safely
    const program = params?.program ? decodeURIComponent(params.program as string) : "";
    const course = params?.course ? decodeURIComponent(params.course as string) : "";
    const scheme = params?.scheme ? decodeURIComponent(params.scheme as string) : "";
    const semester = params?.semester ? decodeURIComponent(params.semester as string) : "";
    const subject = params?.subjectId ? decodeURIComponent(params.subjectId as string) : "";

    useEffect(() => {
        const fetchResources = async () => {
            setLoading(true);
            try {
                console.log("DEBUG: Current Filters:", JSON.stringify({ type, program, course, scheme, semester, subject }, null, 2));

                // 1. Strict Query
                let query = supabase
                    .from('resources')
                    .select('*')
                    .eq('status', 'approved')
                    .eq('type', type)
                    .eq('program', program)
                    .eq('course', course)
                    .eq('scheme', scheme)
                    .eq('semester', semester)
                    .eq('subject', subject);

                const { data, error } = await query;

                // 2. Broad Debug Query (just subject)
                if (data && data.length === 0) {
                    const { data: allData } = await supabase
                        .from('resources')
                        .select('*')
                        .eq('subject', subject);

                    console.log("DEBUG: All resources for this subject:", JSON.stringify(allData, null, 2));

                    if (allData && allData.length > 0) {
                        allData.forEach(r => {
                            console.log(`Analyzing Resource ID ${r.id}:`);
                            if (r.status !== 'approved') console.warn(`  Mismatch: Status is '${r.status}', Expected 'approved'`);
                            if (r.type !== type) console.warn(`  Mismatch: Type is '${r.type}', Expected '${type}'`);
                            if (r.program !== program) console.warn(`  Mismatch: Program is '${r.program}', Expected '${program}'`);
                            if (r.course !== course) console.warn(`  Mismatch: Course is '${r.course}', Expected '${course}'`);
                            if (r.scheme !== scheme) console.warn(`  Mismatch: Scheme is '${r.scheme}', Expected '${scheme}'`);
                            if (String(r.semester) !== String(semester)) console.warn(`  Mismatch: Semester is '${r.semester}', Expected '${semester}'`);
                        });
                    } else {
                        console.log("DEBUG: No resources found for this subject even without filters.");
                    }
                }

                console.log("DEBUG: Strict Query Response:", { data, error });

                if (error) throw error;
                setResources(data || []);
            } catch (error) {
                console.error("Error fetching resources:", error);
            } finally {
                setLoading(false);
            }
        };

        if (program && course && scheme && semester && subject) {
            fetchResources();
        }
    }, [type, program, course, scheme, semester, subject]);

    if (loading) {
        return (
            <div className="flex flex-col gap-4 animate-pulse">
                {[...Array(3)].map((_, i) => (
                    <div key={i} className="flex items-center justify-between rounded-xl bg-white p-4 shadow-sm border border-slate-100 dark:bg-slate-900 dark:border-slate-800">
                        <div className="flex items-center gap-4 w-full">
                            <div className="h-12 w-12 rounded-lg bg-slate-200 dark:bg-slate-800"></div>
                            <div className="flex-1 space-y-2">
                                <div className="h-5 w-1/3 bg-slate-200 dark:bg-slate-800 rounded"></div>
                                <div className="h-3 w-1/4 bg-slate-200 dark:bg-slate-800 rounded"></div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        );
    }

    if (resources.length === 0) {
        return (
            <div className="text-center py-12 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50">
                <p className="text-slate-500 dark:text-slate-400">No resources found for this section yet.</p>
                <p className="text-xs text-slate-400 mt-1">Be the first to contribute!</p>
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-4">
            {resources.map((resource) => (
                <div key={resource.id} className="group relative flex items-center justify-between rounded-xl bg-white p-4 shadow-sm ring-1 ring-slate-200 transition-all hover:bg-slate-50 hover:shadow-md dark:bg-slate-800 dark:ring-slate-700 dark:hover:bg-slate-700/50">
                    <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-orange-100 text-orange-600 transition-transform group-hover:scale-110 dark:bg-orange-900/30 dark:text-orange-400">
                            <FileText className="h-6 w-6" />
                        </div>
                        <div>
                            <h4 className="font-semibold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                                {resource.title}
                            </h4>
                            <div className="mt-1 flex gap-2 text-xs text-slate-500">
                                {resource.year && <span>{resource.year}</span>}
                                {resource.year && (resource.file_size || resource.created_at) && <span>•</span>}
                                {resource.file_size && <span>{resource.file_size}</span>}
                                {resource.file_size && resource.created_at && <span>•</span>}
                                <span>{new Date(resource.created_at).toLocaleDateString()}</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <a
                            href={resource.file_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-indigo-600 dark:hover:bg-slate-700 dark:hover:text-indigo-400"
                            title="View/Download"
                        >
                            <Download className="h-5 w-5" />
                        </a>
                    </div>
                </div>
            ))}
        </div>
    );
}
