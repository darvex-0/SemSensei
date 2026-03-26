"use client";

import { useAuth } from "@/components/auth/AuthProvider";
import { useRouter } from "next/navigation";
import { useEffect, useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, X, File as FileIcon } from "lucide-react";
import { clsx } from "clsx";
import { supabase } from "@/lib/supabase";
import { PROGRAMS, COURSES, getSchemesForCourse, getSemestersForCourse } from "@/lib/courseData";
import { getSubjects } from "@/lib/subjects";

export function UploadForm() {
    const { user, loading } = useAuth();
    const router = useRouter();

    // Form State
    const [metadata, setMetadata] = useState({
        program: '',
        course: '',
        scheme: '',
        semester: '',
        subject: '',
        type: 'notes',
        year: ''
    });

    const [file, setFile] = useState<File | null>(null);
    const [uploading, setUploading] = useState(false);

    useEffect(() => {
        if (!loading && !user) {
            router.push("/login"); // Updated redirect path
        }
    }, [user, loading, router]);

    const onDrop = useCallback((acceptedFiles: File[]) => {
        if (acceptedFiles.length > 0) {
            setFile(acceptedFiles[0]);
        }
    }, []);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        maxFiles: 1,
        accept: {
            'application/pdf': ['.pdf'],
            'image/*': ['.png', '.jpg', '.jpeg']
        }
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!file || !user) return;

        setUploading(true);

        try {
            // 1. Upload File to Storage
            // Path: {program}/{course}/{scheme}/{semester}/{subject}/{filename}
            const safeName = file.name.replace(/[^a-zA-Z0-9.]/g, "_");
            const storagePath = `${metadata.program}/${metadata.course}/${metadata.scheme}/${metadata.semester}/${metadata.subject}/${Date.now()}_${safeName}`;

            const { data: uploadData, error: uploadError } = await supabase.storage
                .from('resources')
                .upload(storagePath, file);

            if (uploadError) throw uploadError;

            // 2. Get Public URL
            const { data: { publicUrl } } = supabase.storage
                .from('resources')
                .getPublicUrl(storagePath);

            // 3. Save Metadata to DB
            const { error: dbError } = await supabase
                .from('resources')
                .insert({
                    ...metadata,
                    title: file.name,
                    file_url: publicUrl,
                    storage_path: storagePath,
                    // Use Firebase UID
                    uploaded_by: user.uid,
                    status: "pending", // For admin approval
                    file_size: (file.size / 1024 / 1024).toFixed(2) + " MB"
                });

            if (dbError) throw dbError;

            setUploading(false);
            alert("File uploaded successfully! It is pending approval.");
            setFile(null);
            setMetadata(prev => ({ ...prev, subject: '', type: 'notes' }));

        } catch (error: any) {
            console.error("Error submitting resource:", JSON.stringify(error, null, 2));
            console.log("Full error object:", error);
            alert(`Upload Failed: ${error.message || error.error_description || "Unknown error"}`);
            setUploading(false);
        }
    };

    const handleChange = (field: string, value: string) => {
        setMetadata(prev => {
            const updated = { ...prev, [field]: value };
            // Reset dependent fields on parent change
            if (field === 'program') {
                updated.course = '';
                updated.scheme = '';
                updated.semester = '';
                updated.subject = '';
            } else if (field === 'course') {
                updated.scheme = '';
                updated.semester = '';
                updated.subject = '';
            } else if (field === 'scheme') {
                updated.semester = '';
                updated.subject = '';
            } else if (field === 'semester') {
                updated.subject = '';
            }
            return updated;
        });
    };

    // Derived lists based on current selection
    const courseList = metadata.program ? (COURSES[metadata.program] ?? []) : [];
    const schemeList = metadata.program && metadata.course
        ? getSchemesForCourse(metadata.program, metadata.course)
        : [];
    const semesterList = metadata.program && metadata.course
        ? getSemestersForCourse(metadata.program, metadata.course)
        : [];
    const subjectList = getSubjects(metadata.program, metadata.course, metadata.scheme, metadata.semester);

    if (loading || !user) {
        return <div className="flex h-64 items-center justify-center">Loading...</div>;
    }

    return (
        <div className="mx-auto max-w-3xl rounded-2xl bg-white p-8 shadow-sm dark:bg-slate-900">
            <h2 className="mb-6 text-2xl font-bold text-slate-900 dark:text-white">Upload Material</h2>

            <form onSubmit={handleSubmit} className="space-y-6">

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    {/* Program */}
                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Program</label>
                        <select
                            value={metadata.program}
                            onChange={(e) => handleChange('program', e.target.value)}
                            required
                            className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                        >
                            <option value="">Select Program</option>
                            {PROGRAMS.map(p => <option key={p} value={p}>{p}</option>)}
                        </select>
                    </div>

                    {/* Course */}
                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Course</label>
                        <select
                            value={metadata.course}
                            onChange={(e) => handleChange('course', e.target.value)}
                            required
                            disabled={!metadata.program}
                            className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                        >
                            <option value="">Select Course</option>
                            {courseList.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                    </div>

                    {/* Scheme */}
                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Scheme</label>
                        <select
                            value={metadata.scheme}
                            onChange={(e) => handleChange('scheme', e.target.value)}
                            required
                            disabled={!metadata.course}
                            className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                        >
                            <option value="">Select Scheme</option>
                            {schemeList.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                    </div>

                    {/* Semester */}
                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Semester</label>
                        <select
                            value={metadata.semester}
                            onChange={(e) => handleChange('semester', e.target.value)}
                            required
                            disabled={!metadata.scheme}
                            className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                        >
                            <option value="">Select Semester</option>
                            {semesterList.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                    </div>

                    {/* Subject */}
                    <div className="sm:col-span-2">
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Subject</label>
                        <select
                            value={metadata.subject}
                            onChange={(e) => handleChange('subject', e.target.value)}
                            required
                            disabled={!metadata.semester}
                            className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                        >
                            <option value="">Select Subject</option>
                            {subjectList.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                    </div>

                    {/* Resource Type */}
                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Resource Type</label>
                        <select
                            value={metadata.type}
                            onChange={(e) => handleChange('type', e.target.value)}
                            required
                            className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                        >
                            <option value="notes">Class Notes</option>
                            <option value="qbank">Question Bank</option>
                            <option value="pyq">Previous Year Question</option>
                        </select>
                    </div>

                    {/* Year (Conditional) */}
                    {metadata.type === 'pyq' && (
                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Year</label>
                            <select
                                value={metadata.year}
                                onChange={(e) => handleChange('year', e.target.value)}
                                required
                                className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                            >
                                <option value="">Select Year</option>
                                {[2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016, 2015].map(y => <option key={y} value={y}>{y}</option>)}
                            </select>
                        </div>
                    )}

                </div>

                {/* File Dropzone */}
                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Attachment</label>
                    <div
                        {...getRootProps()}
                        className={clsx(
                            "flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-10 transition-colors",
                            isDragActive ? "border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20" : "border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800",
                            file ? "border-indigo-500 bg-indigo-50 dark:border-indigo-400 dark:bg-indigo-900/20" : ""
                        )}
                    >
                        <input {...getInputProps()} />
                        {file ? (
                            <div className="flex items-center gap-4">
                                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600 dark:bg-indigo-900 dark:text-indigo-300">
                                    <FileIcon className="h-6 w-6" />
                                </div>
                                <div className="text-left">
                                    <p className="font-semibold text-slate-900 dark:text-white">{file.name}</p>
                                    <p className="text-sm text-slate-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                                </div>
                                <button
                                    type="button"
                                    onClick={(e) => { e.stopPropagation(); setFile(null); }}
                                    className="rounded-full p-1 hover:bg-slate-200 dark:hover:bg-slate-700"
                                >
                                    <X className="h-5 w-5 text-slate-500" />
                                </button>
                            </div>
                        ) : (
                            <div className="text-center">
                                <Upload className="mx-auto h-12 w-12 text-slate-300 dark:text-slate-600" />
                                <p className="mt-2 text-sm font-medium text-slate-900 dark:text-white">
                                    Click to upload or drag and drop
                                </p>
                                <p className="mt-1 text-xs text-slate-500">PDF, PNG, JPG up to 10MB</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Submit Button */}
                <div className="flex justify-end">
                    <button
                        type="submit"
                        disabled={!file || uploading}
                        className="flex items-center justify-center rounded-full bg-indigo-600 px-8 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {uploading ? "Uploading..." : "Submit Material"}
                    </button>
                </div>

            </form>
        </div>
    );
}
