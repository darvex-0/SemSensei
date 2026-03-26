"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { ResourceList } from "./ResourceList";

type TabType = 'notes' | 'qbank' | 'pyq';

export function ResourceTabs() {
    const [activeTab, setActiveTab] = useState<TabType>('notes');

    return (
        <div>
            <div className="mb-6 border-b border-slate-200 dark:border-slate-800">
                <div className="flex gap-8">
                    <button
                        onClick={() => setActiveTab('notes')}
                        className={cn(
                            "border-b-2 pb-3 text-sm font-medium transition-colors",
                            activeTab === 'notes'
                                ? "border-indigo-600 text-indigo-600 dark:border-indigo-400 dark:text-indigo-400"
                                : "border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-700 dark:text-slate-400 dark:hover:border-slate-700 dark:hover:text-slate-300"
                        )}
                    >
                        Class Notes
                    </button>
                    <button
                        onClick={() => setActiveTab('qbank')}
                        className={cn(
                            "border-b-2 pb-3 text-sm font-medium transition-colors",
                            activeTab === 'qbank'
                                ? "border-indigo-600 text-indigo-600 dark:border-indigo-400 dark:text-indigo-400"
                                : "border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-700 dark:text-slate-400 dark:hover:border-slate-700 dark:hover:text-slate-300"
                        )}
                    >
                        Question Banks
                    </button>
                    <button
                        onClick={() => setActiveTab('pyq')}
                        className={cn(
                            "border-b-2 pb-3 text-sm font-medium transition-colors",
                            activeTab === 'pyq'
                                ? "border-indigo-600 text-indigo-600 dark:border-indigo-400 dark:text-indigo-400"
                                : "border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-700 dark:text-slate-400 dark:hover:border-slate-700 dark:hover:text-slate-300"
                        )}
                    >
                        Previous Year Papers
                    </button>
                </div>
            </div>

            <div className="min-h-[300px]">
                <ResourceList type={activeTab} />
            </div>
        </div>
    );
}
