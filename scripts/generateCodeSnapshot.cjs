const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const componentsDir = path.join(rootDir, 'components');
const outputFile = path.join(rootDir, 'components/SOW/CodebaseSnapshot.ts');

const filesToInclude = [
    path.join(rootDir, 'App.tsx'),
    path.join(rootDir, 'types.ts'),
    path.join(rootDir, 'tailwind.config.js'),
    path.join(rootDir, 'tsconfig.json')
];

function getAllFiles(dirPath, arrayOfFiles) {
    const files = fs.readdirSync(dirPath);

    arrayOfFiles = arrayOfFiles || [];

    files.forEach(function (file) {
        if (fs.statSync(dirPath + "/" + file).isDirectory()) {
            arrayOfFiles = getAllFiles(dirPath + "/" + file, arrayOfFiles);
        } else {
            if (file.endsWith('.tsx') || file.endsWith('.ts') || file.endsWith('.css')) {
                arrayOfFiles.push(path.join(dirPath, "/", file));
            }
        }
    });

    return arrayOfFiles;
}

const componentFiles = getAllFiles(componentsDir);
const allFiles = [...filesToInclude, ...componentFiles];

let content = `// Auto-generated codebase snapshot
export const CodebaseSnapshot: Record<string, string> = {
`;

allFiles.forEach(file => {
    if (fs.existsSync(file)) {
        const relativePath = path.relative(rootDir, file).split(path.sep).join('/');
        const fileContent = fs.readFileSync(file, 'utf8');
        content += `  "${relativePath}": ${JSON.stringify(fileContent)},\n`;
    }
});

content += `};
`;

fs.writeFileSync(outputFile, content);
console.log('Codebase snapshot generated at ' + outputFile);
