import ClientPage from "./ClientPage";
import { PROGRAMS, COURSES, SCHEMES, SEMESTERS } from "@/lib/courseData";
import { getSubjects } from "@/lib/subjects";

export function generateStaticParams() {
    const params = [];
    for (const prog of PROGRAMS) {
        const courses = COURSES[prog] || [];
        for (const course of courses) {
            const schemes = SCHEMES[prog]?.[course.toUpperCase()] || [];
            const semesters = SEMESTERS[prog]?.[course.toUpperCase()] || [];
            for (const scheme of schemes) {
                for (const sem of semesters) {
                    const subjectsList = getSubjects(prog, course, scheme, sem);
                    for (const subj of subjectsList) {
                        params.push({
                            program: prog,
                            course: course,
                            scheme: scheme,
                            semester: sem,
                            subjectId: subj
                        });
                    }
                }
            }
        }
    }
    return params;
}

export default function Page() {
    return <ClientPage />;
}
