"use client";

import { useAuth } from "@/components/auth/AuthProvider";
import { supabase } from "@/lib/supabase";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Check, X, FileText, Download } from "lucide-react";

export default function AdminPage() {
    const { user, loading } = useAuth();
    const router = useRouter();
    const [resources, setResources] = useState<any[]>([]);
    const [fetching, setFetching] = useState(true);

    const ALLOWED_EMAIL = 'lisenitlisenit@gmail.com';

    useEffect(() => {
        if (!loading) {
            if (!user) {
                router.push("/login");
            } else if (user.email !== ALLOWED_EMAIL) {
                alert("Access Denied: You are not the authorized admin.");
                router.push("/");
            } else {
                fetchPendingResources();
            }
        }
    }, [user, loading, router]);

    const fetchPendingResources = async () => {
        try {
            const { data, error } = await supabase
                .from('resources')
                .select('*')
                .eq('status', 'pending')
                .order('created_at', { ascending: false });

            if (error) throw error;
            setResources(data || []);
        } catch (error) {
            console.error("Error fetching requests:", error);
            alert("Failed to load requests.");
        } finally {
            setFetching(false);
        }
    };

    const handleAction = async (id: number, action: 'approve' | 'reject') => {
        if (!user) return;

        try {
            // Get secure token
            const token = await user.getIdToken();

            const response = await fetch('/api/admin/approve', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ id, action })
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.error || 'Request failed');
            }

            alert(`Resource ${action === 'approve' ? 'approved' : 'rejected'} successfully!`);
            fetchPendingResources(); // Refresh list
        } catch (error: any) {
            console.error(`Error ${action}ing resource:`, error);
            alert(`Failed to ${action} resource: ${error.message}`);
        }
    };

    if (loading || fetching) return <div className="flex justify-center p-20">Loading Dashboard...</div>;

    if (user?.email !== ALLOWED_EMAIL) return null; // Prevent flash of content

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-8">
            <div className="mx-auto max-w-6xl">
                <header className="mb-8">
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Admin Dashboard</h1>
                    <p className="text-slate-500">Review pending uploads. Logged in as: {user?.email}</p>
                </header>

                {resources.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-slate-300 p-12 text-center dark:border-slate-700">
                        <p className="text-slate-500">No pending requests. Good job! 🎉</p>
                    </div>
                ) : (
                    <div className="grid gap-4">
                        {resources.map((res) => (
                            <div key={res.id} className="flex items-center justify-between rounded-xl bg-white p-6 shadow-sm transition-all hover:shadow-md dark:bg-slate-900">
                                <div className="flex items-center gap-4">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400">
                                        <FileText className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-slate-900 dark:text-white">{res.title}</h3>
                                        <div className="flex gap-2 text-sm text-slate-500">
                                            <span className="rounded-full bg-slate-100 px-2 py-0.5 dark:bg-slate-800">{res.program}</span>
                                            <span className="rounded-full bg-slate-100 px-2 py-0.5 dark:bg-slate-800">{res.course}</span>
                                            <span>• {res.subject}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2">
                                    <a
                                        href={res.file_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white"
                                        title="Download/View"
                                    >
                                        <Download className="h-5 w-5" />
                                    </a>
                                    <button
                                        onClick={() => handleAction(res.id, 'reject')}
                                        className="flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-100 dark:border-red-900/30 dark:bg-red-900/20 dark:text-red-400 dark:hover:bg-red-900/30"
                                    >
                                        <X className="h-4 w-4" /> Reject
                                    </button>
                                    <button
                                        onClick={() => handleAction(res.id, 'approve')}
                                        className="flex items-center gap-1 rounded-lg bg-green-600 px-3 py-2 text-sm font-medium text-white hover:bg-green-500 shadow-sm"
                                    >
                                        <Check className="h-4 w-4" /> Approve
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
