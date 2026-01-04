import fs from 'fs';
import path from 'path';

const files = [
    'package.json',
    'vite.config.js',
    'tailwind.config.js',
    'postcss.config.js',
    'index.html',
    'src/main.jsx',
    'src/index.css',
    'src/App.jsx',
    'src/components/GlassCard.jsx',
    'src/components/NeoButton.jsx',
    'src/sections/SystemOverview.jsx',
    'src/sections/ComponentDiagram.jsx',
    'src/sections/DatabaseSchema.jsx',
    'src/sections/APIEndpoints.jsx',
    'src/sections/SecurityFeatures.jsx',
    'src/sections/TechStack.jsx',
    'src/sections/DetailedDocumentation.jsx'
];

let output = '# Frontend Codebase\n\n';

files.forEach(file => {
    try {
        const content = fs.readFileSync(path.join('Frontend', file), 'utf-8');
        const ext = path.extname(file).substring(1);
        const lang = ext === 'js' || ext === 'jsx' ? 'javascript' : ext === 'json' ? 'json' : ext === 'css' ? 'css' : 'html';

        output += `## ${file}\n\n`;
        output += '```' + lang + '\n';
        output += content;
        output += '\n```\n\n';
    } catch (err) {
        output += `## ${file}\n\nError reading file: ${err.message}\n\n`;
    }
});

fs.writeFileSync('Frontend/Frontend_Codebase.md', output);
console.log('Documentation generated at Frontend/Frontend_Codebase.md');
