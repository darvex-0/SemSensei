// ── Single Source of Truth for Programs, Courses, Schemes & Semesters ──

export const PROGRAMS = ['UG', 'PG'] as const;

export const COURSES: Record<string, string[]> = {
    'UG': ['BCA', 'BCOM', 'BBA', 'BSC', 'Open Elective'],
    'PG': ['MCA', 'MCOM'],
};

// Schemes per program → course
export const SCHEMES: Record<string, Record<string, string[]>> = {
    'UG': {
        'BCA':            ['CBCS', 'CBSS', 'NEP', 'SEP'],
        'BCOM':           ['CBCS', 'CBSS', 'NEP', 'SEP'],
        'BBA':            ['CBCS', 'CBSS', 'NEP', 'SEP'],
        'BSC':            ['CBCS', 'CBSS', 'NEP', 'SEP'],
        'Open Elective':  ['NEP'],
    },
    'PG': {
        'MCA':  ['General'],
        'MCOM': ['General'],
    },
};

// Helper to get schemes for a given program + course
export function getSchemesForCourse(program: string, course: string): string[] {
    const p = program?.toUpperCase();
    const c = course?.toUpperCase();
    return SCHEMES[p]?.[c] ?? [];
}

// Semesters per program → course
export const SEMESTERS: Record<string, Record<string, string[]>> = {
    'UG': {
        'BCA':            ['1', '2', '3', '4', '5', '6'],
        'BCOM':           ['1', '2', '3', '4', '5', '6'],
        'BBA':            ['1', '2', '3', '4', '5', '6'],
        'BSC':            ['1', '2', '3', '4', '5', '6'],
        'Open Elective':  ['1', '2', '3', '4'],
    },
    'PG': {
        'MCA':  ['1', '2', '3'],
        'MCOM': ['1', '2', '3', '4'],
    },
};

// Helper to get semesters for a given program + course
export function getSemestersForCourse(program: string, course: string): string[] {
    const p = program?.toUpperCase();
    const c = course?.toUpperCase();
    return SEMESTERS[p]?.[c] ?? ['1', '2', '3', '4', '5', '6'];
}
