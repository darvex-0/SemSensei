import ClientPage from "./ClientPage";
import { PROGRAMS, COURSES } from "@/lib/courseData";

export function generateStaticParams() {
    const params = [];
    for (const prog of PROGRAMS) {
        const courses = COURSES[prog] || [];
        for (const course of courses) {
            params.push({ program: prog, course: course });
        }
    }
    return params;
}

export default function Page() {
    return <ClientPage />;
}
