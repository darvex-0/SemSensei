/**
 * Script to scan PYQ directory and extract real subject names from PDF filenames.
 * Run with: node --experimental-strip-types scripts/extract-subjects.ts
 */
import * as fs from 'fs';
import * as path from 'path';

const PYQ_ROOT = 'C:\\Users\\Rakesh\\Documents\\PYQ\\University Examination  Question Papers';

interface SubjectEntry {
    key: string;
    subjects: string[];
}

function extractSubjectFromFilename(filename: string, course: string, semNum: string): string | null {
    // Remove .pdf extension
    let name = filename.replace(/\.pdf$/i, '');
    
    // Remove common prefixes like "CBCS ", "NEP ", "SEP ", "CBSS "
    name = name.replace(/^(CBCS|NEP|SEP|CBSS|Choice)\s*/i, '');
    
    // Remove course prefix patterns like "BCA I Sem", "B.C.A III Sem", "B.Sc I Sem", etc.
    name = name.replace(/^(B\.?C\.?A\.?|BCA|B\.?B\.?A\.?|BBA|B\.?Com\.?|BCOM|B COM|B\.?Sc\.?|BSC|B SC|MCA|MCOM)\s*/i, '');
    
    // Remove semester patterns like "I Sem", "II Sem", "III Sem", "IV Sem", "V Sem", "VI Sem", "1 SEM"
    name = name.replace(/\b[IVX]+\s*Sem(ester)?\b\s*/i, '');
    name = name.replace(/\b\d+\s*SEM\b\s*/i, '');
    
    // Remove year patterns like "Nov 2019", "Oct - 2019", "2019-20", "May 2016", etc.
    name = name.replace(/\s*(Nov|Oct|Sep|May|Apr|Jun|Jul|Aug|Dec|Sept|January|February|March|April)\s*[-]?\s*\d{4}/gi, '');
    name = name.replace(/\s*\d{4}[-]?\d{0,2}\s*$/g, '');
    name = name.replace(/\(\d{4}[-]?\d{0,2}\s*(Batch|Scheme|Earlier\s*Batch)?\s*(Onwards)?\)/gi, '');
    name = name.replace(/\(repeaters?\)/gi, '');
    name = name.replace(/\(Pandemic\s*Year\)/gi, '');
    name = name.replace(/\(December\s*Special\s*Exam\)/gi, '');
    name = name.replace(/\(Special\s*Exam\)/gi, '');
    
    // Remove trailing markers like "[1]", "_NEW", "_0001", " 282", " 132"
    name = name.replace(/\[\d+\]/g, '');
    name = name.replace(/_NEW$/i, '');
    name = name.replace(/_\d{4}$/g, '');
    name = name.replace(/\s+\d{2,3}$/g, '');  // trailing random numbers like " 282"
    
    // Remove course code patterns like "BCAENLN101", "BSCKALN102", "382", "381", "201"
    name = name.replace(/\s*[A-Z]{3,6}[A-Z]{2,4}\d{3}\s*/g, ' ');
    name = name.replace(/\s+\d{3}\s+/g, ' '); // middle numbers
    name = name.replace(/\s+\d{3}$/g, '');     // trailing numbers
    
    // Remove patterns like "(DSCC)", "(AECC)", "(SES)" etc.
    name = name.replace(/\s*\([A-Z]{2,4}\)\s*/g, ' ');
    
    // Remove "Common to All -" prefix
    name = name.replace(/Common\s*to\s*All\s*[-]?\s*/i, '');
    
    // Remove "All UG Courses" etc
    name = name.replace(/\(?\s*All\s*UG\s*(Courses|courses)\s*\)?\s*/gi, '');
    
    // Remove "Elective" prefix labels like "Elective Foundation", "Elective Course", "Open Elective"
    name = name.replace(/^(Elective\s*(Foundation\s*)?Course\s*(in\s*)?|Open\s*Elective\s*[-]?\s*)/i, '');
    
    // Remove "Compulsory foundation" prefix  
    name = name.replace(/^Compulsory\s*(foundation\s*)?(course\s*)?(in\s*)?/i, '');
    name = name.replace(/^(foundation\s*)?(Language\s*)?/i, '');
    
    // Remove leading numbers or Roman numerals only if they are obviously standalone (followed by hyphen or space)
    name = name.replace(/^(\d+)\s*[-_]+\s*/i, '');
    name = name.replace(/^(I|II|III|IV|V|VI|VII|VIII)\s+[-_]*\s*/i, '');

    // Remove leading/trailing hyphens, spaces, underscores
    name = name.replace(/^[\s\-_.]+|[\s\-_.]+$/g, '');
    
    // Replace multiple spaces
    name = name.replace(/\s+/g, ' ');

    // Manual typo fixes
    const TYPOS: Record<string, string> = {
        'Employbility': 'Employability',
        'Employbility Skills': 'Employability Skills',
        'Employability Skills - Copy': 'Employability Skills',
        'Mgt': 'Management',
        'Managment': 'Management',
        'Mnagement': 'Management',
        'Chemisrty': 'Chemistry',
        'Chemistrry': 'Chemistry',
        'Artifical': 'Artificial',
        'Artificila': 'Artificial',
        'Intellifgence': 'Intelligence',
        'Fundametals': 'Fundamentals',
        'Mthematics': 'Mathematics',
        'Constititution': 'Constitution',
        'Enlish': 'English',
        'Commersial': 'Commercial',
        'Organaisational': 'Organisational',
        'Softawre': 'Software',
        'Softwrae': 'Software',
        'Disributed': 'Distributed'
    };

    // Replace typos in the string
    Object.keys(TYPOS).forEach(typo => {
        const regex = new RegExp(`\\b${typo}\\b`, 'gi');
        name = name.replace(regex, TYPOS[typo]);
    });

    name = name.replace(/^[\s\-_.]+|[\s\-_.]+$/g, '');

    // Skip empty or too-short results
    if (name.length < 2) return null;
    
    // Skip if it's just a semester number or a standalone number
    if (/^\d+$/.test(name)) return null;
    
    return name;
}

function scanDirectory(dirPath: string): Map<string, Map<string, string>> {
    // key -> Map<lowercaseSubject, bestCasedSubject>
    const results = new Map<string, Map<string, string>>();
    
    if (!fs.existsSync(dirPath)) return results;
    
    // Structure: ProgramType/Course/[Scheme/]Semester N/Year/files.pdf
    const programTypes = fs.readdirSync(dirPath);
    
    for (const progType of programTypes) {
        const progPath = path.join(dirPath, progType);
        if (!fs.statSync(progPath).isDirectory()) continue;
        
        const program = progType.includes('UG') ? 'UG' : 'PG';
        const courses = fs.readdirSync(progPath);
        
        for (const course of courses) {
            const coursePath = path.join(progPath, course);
            if (!fs.statSync(coursePath).isDirectory()) continue;
            const courseUpper = course.toUpperCase();
            
            // Check if first-level children are schemes or semesters
            const children = fs.readdirSync(coursePath);
            const hasSchemes = children.some(c => ['CBCS', 'CBSS', 'NEP', 'SEP'].includes(c.toUpperCase()));
            
            if (hasSchemes) {
                // UG courses with schemes
                for (const scheme of children) {
                    const schemePath = path.join(coursePath, scheme);
                    if (!fs.statSync(schemePath).isDirectory()) continue;
                    
                    scanSemesters(schemePath, program, courseUpper, scheme.toUpperCase(), results);
                }
            } else {
                // PG courses (semesters directly under course)
                scanSemesters(coursePath, program, courseUpper, 'GENERAL', results);
            }
        }
    }
    
    return results;
}

// AI-like String Similarity algorithm
function levenshteinDistance(s1: string, s2: string): number {
    const costs = [];
    for (let i = 0; i <= s1.length; i++) {
        let lastValue = i;
        for (let j = 0; j <= s2.length; j++) {
            if (i === 0) {
                costs[j] = j;
            } else {
                if (j > 0) {
                    let newValue = costs[j - 1];
                    if (s1.charAt(i - 1) !== s2.charAt(j - 1)) {
                        newValue = Math.min(Math.min(newValue, lastValue), costs[j]) + 1;
                    }
                    costs[j - 1] = lastValue;
                    lastValue = newValue;
                }
            }
        }
        if (i > 0) costs[s2.length] = lastValue;
    }
    return costs[s2.length];
}

function areSubjectsSimilar(a: string, b: string): boolean {
    // Exact match
    if (a === b) return true;
    
    // Pre-processing
    let cleanA = a.toLowerCase().replace(/\s+&\s+/g, ' and ').replace(/\bdot\s*net\b/g, 'dotnet');
    let cleanB = b.toLowerCase().replace(/\s+&\s+/g, ' and ').replace(/\bdot\s*net\b/g, 'dotnet');
    
    // Calculate normalized variations
    const normA = cleanA.replace(/[^a-z0-9]/g, '');
    const normB = cleanB.replace(/[^a-z0-9]/g, '');
    
    // Almost exact match after extreme normalization (punctuation removed)
    if (normA === normB) return true;
    
    // Distance matching (allow 1 typo per 6 characters to be more lenient)
    const dist = levenshteinDistance(normA, normB);
    const maxLen = Math.max(normA.length, normB.length);
    if (maxLen > 5 && dist <= Math.floor(maxLen / 6)) return true;
    
    // Token matching 
    const wordsA = cleanA.replace(/[^a-z0-9]/g, ' ').split(/\s+/).filter(w => w.length > 0 && w !== 'and');
    const wordsB = cleanB.replace(/[^a-z0-9]/g, ' ').split(/\s+/).filter(w => w.length > 0 && w !== 'and');
    
    // Check if one is an acronym of the other
    if (wordsA.length === 1 && wordsB.length > 1 && wordsA[0] === wordsB.map(w => w[0]).join('')) return true;
    if (wordsB.length === 1 && wordsA.length > 1 && wordsB[0] === wordsA.map(w => w[0]).join('')) return true;

    // Check shared words (Jaccard similarity) -> if they share >60% of main words
    const setA = new Set(wordsA);
    const setB = new Set(wordsB);
    const itersection = new Set([...setA].filter(x => setB.has(x)));
    const union = new Set([...setA, ...setB]);
    const jaccard = itersection.size / union.size;
    
    // Allow for strong subset/similarity matches (0.6 handles 2 out of 3 words like "Computer Communication" vs "Computer Communication Networks")
    if (jaccard >= 0.6) return true;
    
    // Prefix matching for abbreviations (e.g. "Comp." vs "Computer")
    let prefixMatches = 0;
    const minWords = Math.min(wordsA.length, wordsB.length);
    if (minWords >= 2) {
        for (let i = 0; i < minWords; i++) {
            if (wordsA[i] === wordsB[i] || wordsA[i].startsWith(wordsB[i]) || wordsB[i].startsWith(wordsA[i])) {
                prefixMatches++;
            }
        }
        if (prefixMatches === minWords && minWords / Math.max(wordsA.length, wordsB.length) > 0.5) return true;
    }

    return false;
}

function countUppercase(str: string): number {
    return (str.match(/[A-Z]/g) || []).length;
}

function getBestSubjectName(existing: string, incoming: string): string {
    // Prefer the name without weird abbreviations (usually the longer one, unless one is absurdly long)
    if (incoming.length > existing.length && incoming.length < existing.length * 1.5) {
        return incoming;
    }
    // Prefer Title Case or more uppercase letters (e.g. "Digital Marketing" over "Digital marketing")
    if (countUppercase(incoming) > countUppercase(existing)) {
        return incoming;
    }
    return existing;
}

function scanSemesters(basePath: string, program: string, course: string, scheme: string, results: Map<string, Map<string, string>>) {
    const semesters = fs.readdirSync(basePath);
    
    for (const semDir of semesters) {
        const semPath = path.join(basePath, semDir);
        if (!fs.statSync(semPath).isDirectory()) continue;
        
        // Extract semester number
        const semMatch = semDir.match(/Semester\s+(\d+)/i);
        if (!semMatch) continue;
        const semNum = semMatch[1];
        
        const key = `${program}|${course}|${scheme}|${semNum}`;
        if (!results.has(key)) results.set(key, new Map());
        
        const keyMap = results.get(key)!;

        const addSubject = (subject: string) => {
            let foundMatch = null;
            // Iterate over existing keys to find a similarity match
            for (const [existingKey, existingDisplayName] of Array.from(keyMap.entries())) {
                if (areSubjectsSimilar(existingDisplayName, subject)) {
                    foundMatch = existingKey;
                    break;
                }
            }
            
            if (foundMatch) {
                const existingDisplayName = keyMap.get(foundMatch)!;
                const bestName = getBestSubjectName(existingDisplayName, subject);
                keyMap.set(foundMatch, bestName);
            } else {
                keyMap.set(subject.toLowerCase(), subject);
            }
        };

        // Scan year directories inside semester
        const years = fs.readdirSync(semPath);
        for (const yearDir of years) {
            const yearPath = path.join(semPath, yearDir);
            
            if (fs.statSync(yearPath).isDirectory()) {
                // Year directory - scan PDFs inside
                const files = fs.readdirSync(yearPath);
                for (const file of files) {
                    if (!file.toLowerCase().endsWith('.pdf')) continue;
                    const subject = extractSubjectFromFilename(file, course, semNum);
                    if (subject) addSubject(subject);
                }
            } else if (yearDir.toLowerCase().endsWith('.pdf')) {
                // PDF directly in semester folder
                const subject = extractSubjectFromFilename(yearDir, course, semNum);
                if (subject) addSubject(subject);
            }
        }
    }
}

// Run scan
const results = scanDirectory(PYQ_ROOT);

// Sort keys and output
const sortedKeys = Array.from(results.keys()).sort();

let output = `// \u2500\u2500 Subject Mappings (extracted from PYQ directory filenames) \u2500\u2500
// Key format: "PROGRAM|COURSE|SCHEME|SEMESTER"
// Subjects are de-duplicated and cleaned from the PDF filenames.

export const SUBJECT_MAP: Record<string, string[]> = {\n\n`;

for (const key of sortedKeys) {
    const subjects = Array.from(results.get(key)!.values()).sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()));
    output += `    '${key}': [\n`;
    for (const s of subjects) {
        output += `        '${s.replace(/'/g, "\\'")}',\n`;
    }
    output += `    ],\n\n`;
}

output += `};

const DEFAULT_SUBJECTS: string[] = [];

export function getSubjects(program?: string, course?: string, scheme?: string, semester?: string): string[] {
    if (!program || !course || !scheme || !semester) return DEFAULT_SUBJECTS;
    const key = \`\${program.toUpperCase()}|\${course.toUpperCase()}|\${scheme.toUpperCase()}|\${semester}\`;
    return SUBJECT_MAP[key] ?? DEFAULT_SUBJECTS;
}
`;

fs.writeFileSync(path.join(__dirname, '../lib/subjects.ts'), output, 'utf8');
console.log('Successfully wrote to lib/subjects.ts');
