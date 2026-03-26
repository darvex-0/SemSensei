import ClientPage from "./ClientPage";
import { PROGRAMS, COURSES, SCHEMES } from "@/lib/courseData";

export function generateStaticParams() {
    const params = [];
    for (const prog of PROGRAMS) {
        const courses = COURSES[prog] || [];
        for (const course of courses) {
            const schemes = SCHEMES[prog]?.[course.toUpperCase()] || [];
            for (const scheme of schemes) {
                params.push({ program: prog, course: course, scheme: scheme });
            }
        }
    }
    return params;
}

export default function Page() {
    return <ClientPage />;
}
