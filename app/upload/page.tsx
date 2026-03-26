import { UploadForm } from "@/components/upload/UploadForm";

export default function UploadPage() {
    return (
        <div className="container mx-auto px-4 py-12">
            <div className="mx-auto max-w-2xl text-center mb-10">
                <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                    Contribute Resources
                </h1>
                <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
                    Share your class notes, question banks, or past year papers to help juniors and peers.
                </p>
            </div>
            <UploadForm />
        </div>
    );
}
