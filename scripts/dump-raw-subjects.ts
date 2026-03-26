import * as fs from 'fs';
import * as path from 'path';

const PYQ_ROOT = 'C:\\Users\\Rakesh\\Documents\\PYQ\\University Examination  Question Papers';

function scanDirectory(dirPath: string): Record<string, string[]> {
    const results: Record<string, string[]> = {};
    if (!fs.existsSync(dirPath)) return results;
    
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
            const children = fs.readdirSync(coursePath);
            const hasSchemes = children.some(c => ['CBCS', 'CBSS', 'NEP', 'SEP'].includes(c.toUpperCase()));
            if (hasSchemes) {
                for (const scheme of children) {
                    const schemePath = path.join(coursePath, scheme);
                    if (!fs.statSync(schemePath).isDirectory()) continue;
                    scanSemesters(schemePath, program, courseUpper, scheme.toUpperCase(), results);
                }
            } else {
                scanSemesters(coursePath, program, courseUpper, 'GENERAL', results);
            }
        }
    }
    return results;
}

function scanSemesters(basePath: string, program: string, course: string, scheme: string, results: Record<string, string[]>) {
    const semesters = fs.readdirSync(basePath);
    for (const semDir of semesters) {
        const semPath = path.join(basePath, semDir);
        if (!fs.statSync(semPath).isDirectory()) continue;
        const semMatch = semDir.match(/Semester\s+(\d+)/i);
        if (!semMatch) continue;
        const semNum = semMatch[1];
        const key = `${program}|${course}|${scheme}|${semNum}`;
        if (!results[key]) results[key] = [];
        
        const years = fs.readdirSync(semPath);
        for (const yearDir of years) {
            const yearPath = path.join(semPath, yearDir);
            if (fs.statSync(yearPath).isDirectory()) {
                const files = fs.readdirSync(yearPath);
                for (const file of files) {
                    if (file.toLowerCase().endsWith('.pdf')) results[key].push(file.replace(/\.pdf$/i, ''));
                }
            } else if (yearDir.toLowerCase().endsWith('.pdf')) {
                results[key].push(yearDir.replace(/\.pdf$/i, ''));
            }
        }
    }
}

const raw = scanDirectory(PYQ_ROOT);
fs.writeFileSync('raw-subjects.json', JSON.stringify(raw, null, 2));
console.log('Saved to raw-subjects.json');
