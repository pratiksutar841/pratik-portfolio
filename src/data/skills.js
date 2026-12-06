/** Helper to build a devicon CDN URL */
const D = path =>
    `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${path}`

/**
 * Organized Technical Skills by professional category.
 * No arbitrary percentage bars.
 */
export const SKILL_GROUPS = [
    {
        num: '01',
        title: 'Programming & Querying',
        accent: '#0096ff',
        techs: [
            { name: 'Python', icon: D('python/python-original.svg') },
            { name: 'SQL', icon: D('azuresqldatabase/azuresqldatabase-original.svg') },
            { name: 'Java', icon: D('java/java-original.svg') },
        ],
    },
    {
        num: '02',
        title: 'Data Analytics & Business Intelligence',
        accent: '#22c55e',
        techs: [
            { name: 'Power BI', icon: null, letter: 'BI', color: '#F2C811' },
            { name: 'Tableau', icon: null, letter: 'TB', color: '#E97627' },
            { name: 'Advanced Excel', icon: null, letter: 'XL', color: '#217346' },
            { name: 'Pandas', icon: D('pandas/pandas-original.svg'), invert: true },
            { name: 'NumPy', icon: D('numpy/numpy-original.svg') },
            { name: 'Plotly', icon: D('plotly/plotly-original.svg') },
            { name: 'Exploratory Data Analysis', icon: null, letter: 'EDA', color: '#0096ff' },
            { name: 'Data Cleaning', icon: null, letter: 'DC', color: '#38bdf8' },
            { name: 'Data Visualization', icon: null, letter: 'DV', color: '#a855f7' },
            { name: 'KPI Reporting', icon: null, letter: 'KPI', color: '#22c55e' },
            { name: 'Data Quality & Validation', icon: null, letter: 'DQ', color: '#10b981' },
            { name: 'Statistical Analysis', icon: null, letter: 'ST', color: '#f59e0b' },
        ],
    },
    {
        num: '03',
        title: 'Artificial Intelligence & Machine Learning',
        accent: '#a855f7',
        techs: [
            { name: 'Scikit-learn', icon: D('scikitlearn/scikitlearn-original.svg') },
            { name: 'Statsmodels', icon: null, letter: 'SM', color: '#3b82f6' },
            { name: 'Google Gemini API', icon: null, letter: 'GM', color: '#4285f4' },
            { name: 'Generative AI', icon: null, letter: 'AI', color: '#a855f7' },
            { name: 'Predictive Analytics', icon: null, letter: 'PA', color: '#0096ff' },
            { name: 'Time-Series Forecasting', icon: null, letter: 'TS', color: '#22c55e' },
            { name: 'Anomaly Detection', icon: null, letter: 'AD', color: '#ef4444' },
            { name: 'Classification', icon: null, letter: 'CL', color: '#f59e0b' },
            { name: 'Regression', icon: null, letter: 'RG', color: '#06b6d4' },
            { name: 'Clustering', icon: null, letter: 'KM', color: '#ec4899' },
        ],
    },
    {
        num: '04',
        title: 'Data Engineering & Databases',
        accent: '#f59e0b',
        techs: [
            { name: 'MySQL', icon: D('mysql/mysql-original.svg') },
            { name: 'SQL Server', icon: D('microsoftsqlserver/microsoftsqlserver-plain.svg') },
            { name: 'ETL Workflows', icon: null, letter: 'ETL', color: '#f59e0b' },
            { name: 'Data Modeling', icon: null, letter: 'DM', color: '#0096ff' },
            { name: 'SQL Optimization', icon: null, letter: 'OPT', color: '#22c55e' },
            { name: 'Data Ingestion', icon: null, letter: 'ING', color: '#38bdf8' },
            { name: 'API Integration', icon: null, letter: 'API', color: '#a855f7' },
        ],
    },
    {
        num: '05',
        title: 'Backend & Development Tools',
        accent: '#E63946',
        techs: [
            { name: 'Django', icon: D('django/django-plain.svg'), invert: true },
            { name: 'REST APIs', icon: null, letter: 'REST', color: '#22c55e' },
            { name: 'FastAPI', icon: D('fastapi/fastapi-original.svg') },
            { name: 'Streamlit', icon: D('streamlit/streamlit-original.svg') },
            { name: 'Git', icon: D('git/git-original.svg') },
            { name: 'GitHub', icon: D('github/github-original.svg'), invert: true },
            { name: 'Jupyter Notebook', icon: D('jupyter/jupyter-original.svg') },
            { name: 'Docker', icon: D('docker/docker-original.svg') },
        ],
    },
]

export const AI_STACK_GROUPS = []
export const LOGO_TECHS = []
export const SKILL_CATEGORIES = []
