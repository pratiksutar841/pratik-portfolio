/** Helper to build a devicon CDN URL */
const D = path =>
    `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${path}`

/**
 * Main skill groups — left column label, right column icon grid.
 */
export const SKILL_GROUPS = [
    {
        num: '01',
        title: 'Programming',
        techs: [
            { name: 'C', icon: D('c/c-original.svg') },
            { name: 'C++', icon: D('cplusplus/cplusplus-original.svg') },
            { name: 'Python', icon: D('python/python-original.svg') },
            { name: 'JavaScript', icon: D('javascript/javascript-original.svg') },
            { name: 'TypeScript', icon: D('typescript/typescript-original.svg') },
            { name: 'Bash', icon: D('bash/bash-original.svg'), invert: true },
        ],
    },
    {
        num: '02',
        title: 'Frontend',
        techs: [
            { name: 'React.js', icon: D('react/react-original.svg') },
            { name: 'React Native', icon: D('react/react-original.svg') },
            { name: 'Redux', icon: D('redux/redux-original.svg') },
            { name: 'Tailwind CSS', icon: D('tailwindcss/tailwindcss-original.svg') },
            { name: 'Vite', icon: D('vitejs/vitejs-original.svg') },
            { name: 'Leaflet.js', icon: null, letter: 'L', color: '#3d9970' },
            { name: 'Google Maps', icon: null, letter: 'GM', color: '#4285f4' },
            { name: 'Next.js', icon: D('nextjs/nextjs-original.svg'), invert: true },
        ],
    },
    {
        num: '03',
        title: 'Backend & Deploy',
        techs: [
            { name: 'Node.js', icon: D('nodejs/nodejs-original.svg') },
            { name: 'Nginx', icon: D('nginx/nginx-original.svg') },
            { name: 'Render', icon: null, letter: 'R', color: '#46e3b7' },
            { name: 'Vercel', icon: D('vercel/vercel-original.svg'), invert: true },
            { name: 'Redis', icon: D('redis/redis-original.svg') },
            { name: 'Docker', icon: D('docker/docker-original.svg') },
            { name: 'Firebase', icon: D('firebase/firebase-plain.svg') },
        ],
    },
    {
        num: '04',
        title: 'Databases',
        techs: [
            { name: 'PostgreSQL', icon: D('postgresql/postgresql-original.svg') },
            { name: 'MySQL', icon: D('mysql/mysql-original.svg') },
            { name: 'MS SQL', icon: D('microsoftsqlserver/microsoftsqlserver-plain.svg') },
            { name: 'SQLite', icon: D('sqlite/sqlite-original.svg') },
        ],
    },
    {
        num: '05',
        title: 'Dev Tools',
        techs: [
            { name: 'Git', icon: D('git/git-original.svg') },
            { name: 'GitHub', icon: D('github/github-original.svg'), invert: true },
            { name: 'Postman', icon: D('postman/postman-original.svg') },
            { name: 'Figma', icon: D('figma/figma-original.svg') },
            { name: 'DBeaver', icon: null, letter: 'DB', color: '#4a90d9' },
            { name: 'pgAdmin', icon: null, letter: 'PG', color: '#336791' },
            { name: 'VS Code', icon: D('vscode/vscode-original.svg') },
        ],
    },
]

/** AI Stack sub-groups rendered in a distinct block at the bottom */
export const AI_STACK_GROUPS = [
    {
        label: 'AI Models',
        techs: [
            { name: 'Gemini', icon: null, letter: 'G', color: '#4285f4' },
            { name: 'GPT', icon: null, letter: 'GT', color: '#74aa9c' },
            { name: 'Claude', icon: null, letter: 'C', color: '#cc785c' },
            { name: 'DeepSeek', icon: null, letter: 'DS', color: '#4facfe' },
            { name: 'Sonar', icon: null, letter: 'S', color: '#20808d' },
            { name: 'Codex', icon: null, letter: 'CX', color: '#412991' },
        ],
    },
    {
        label: 'AI Coding Agents',
        techs: [
            { name: 'Cursor', icon: null, letter: 'CR', color: '#1ef1a5' },
            { name: 'Windsurf', icon: null, letter: 'WS', color: '#3b82f6' },
            { name: 'Claude Code', icon: null, letter: 'CC', color: '#cc785c' },
            { name: 'Copilot', icon: D('github/github-original.svg'), invert: true },
            { name: 'BlackBox', icon: null, letter: 'BX', color: '#888888' },
            { name: 'Antigravity', icon: null, letter: 'AG', color: '#E63946' },
        ],
    },
    {
        label: 'AI Platforms',
        techs: [
            { name: 'AI Studio', icon: null, letter: 'AI', color: '#4285f4' },
            { name: 'Lovable', icon: null, letter: '♡', color: '#ff6b9d' },
            { name: 'Figma AI', icon: D('figma/figma-original.svg') },
            { name: 'Bolt.new', icon: null, letter: '⚡', color: '#f7c948' },
        ],
    },
]

// Legacy exports kept for any residual imports
export const LOGO_TECHS = []
export const SKILL_CATEGORIES = []
