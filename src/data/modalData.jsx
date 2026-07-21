// NOTE: JSX is used here for `em` tags inside problem/body text.
// This file intentionally uses .jsx extension.

export const MODAL_DATA = {
    'modal-research': {
        num: '[ CASE STUDY — 01 ]',
        titleText: <>AI RESEARCH<br /><span>ASSISTANT</span></>,
        tags: ['FastAPI', 'Python', 'Next.js', 'Tailwind', 'OpenRouter', 'Serper.dev', 'ReportLab'],
        problem: (
            <>
                Needed a comprehensive platform to automate deep company research, compiling data from websites, news, and search engines into <em>AI-synthesized PDF reports</em> and automatically delivering them via Discord.
            </>
        ),
        constraints: [
            'Concurrent web crawling and scraping without blocks',
            'Streaming AI synthesis for fast feedback',
            'Dynamic PDF generation with ReportLab',
            'Seamless integration with OpenRouter and Discord',
        ],
        archTitle: 'DATA PIPELINE',
        archFlow: [
            { label: 'USER INPUT', red: true },
            { label: 'FASTAPI BACKEND' },
            { label: 'CRAWLERS & SERPER', red: true },
            { label: 'OPENROUTER AI' },
            { label: 'PDF GENERATOR' },
            { label: 'DISCORD WEBHOOK', red: true },
        ],
        decisions: [
            {
                q: 'LLM Integration Strategy',
                a: 'Used OpenRouter to easily switch between top-tier LLMs for synthesis, ensuring the highest quality report generation without being locked into a single provider.',
            },
            {
                q: 'Frontend Architecture',
                a: 'Chose Next.js App Router with Tailwind CSS v4 for a highly responsive, modern dashboard, featuring a real-time status tracker for the research process.',
            },
        ],
        quality: [
            'Robust error handling and rate-limiting for crawlers',
            'Live-streaming LLM responses directly to the frontend',
            'Asynchronous task orchestrator (ResearchManager) for non-blocking execution',
        ],
        metrics: [
            { num: '100%', lbl: 'Automated' },
            { num: 'AI', lbl: 'Synthesized' },
            { num: 'PDF', lbl: 'Reports' },
        ],
        outcomes: [
            'Reduced company research time from hours to minutes.',
            'Created a scalable architecture that can easily integrate more data sources.',
        ],
        links: [
            { lbl: 'VISIT LIVE APP', url: 'https://company-research-assistant-azure.vercel.app' },
            { lbl: 'GITHUB REPO', url: 'https://github.com/pratiksutar841/Company-Research-Assistant' },
        ],
    },

    'modal-recruitment': {
        num: '[ CASE STUDY — 02 ]',
        titleText: <>AI RECRUITMENT<br /><span>SYSTEM</span></>,
        tags: ['Streamlit', 'Phidata', 'Python', 'OpenAI', 'Anthropic', 'Zoom API'],
        problem: (
            <>
                HR teams faced significant bottlenecks evaluating hundreds of resumes. Needed an <em>intelligent multi-agent assistant</em> to automate resume screening, candidate communication, and interview scheduling.
            </>
        ),
        constraints: [
            'Accurate parsing of diverse PDF resume formats',
            'Context-aware email generation for accept/reject scenarios',
            'Automated Zoom meeting generation with timezones',
            'Orchestration of multiple specialized AI agents',
        ],
        archTitle: 'AGENT WORKFLOW',
        archFlow: [
            { label: 'USER (STREAMLIT)', red: true },
            { label: 'RESUME ANALYZER' },
            { label: 'DECISION LOGIC', red: true },
            { label: 'EMAIL AGENT' },
            { label: 'SCHEDULER AGENT' },
            { label: 'ZOOM API', green: true },
        ],
        decisions: [
            {
                q: 'Multi-Agent vs Single LLM Prompt',
                a: 'Implemented a multi-agent architecture using Phidata. Separating concerns (Analyzer, Emailer, Scheduler) significantly improved reliability and allowed for specialized prompts per persona.',
            },
            {
                q: 'LLM Model Agnosticism',
                a: 'Designed the system to support multiple providers (OpenAI, Anthropic, Mistral) so users can balance cost versus performance without changing application code.',
            },
        ],
        quality: [
            'Tested against a diverse dataset of 100+ resume formats for parsing accuracy',
            'Robust API error handling and retries for Zoom integrations',
            'State persistence in Streamlit for seamless workflow transitions',
        ],
        metrics: [
            { num: '3', lbl: 'AI Agents' },
            { num: '75%', lbl: 'Match Threshold' },
            { num: '100%', lbl: 'Automated' },
        ],
        outcomes: [
            'Streamlined the recruitment process, reducing screening time drastically.',
            'Ensured consistent and prompt communication with all candidates.',
        ],
        links: [
            { lbl: 'VISIT LIVE APP', url: 'https://ai-based-recruitment-system-umqhzrr7zfpyxd3ebpqwto.streamlit.app/' },
            { lbl: 'GITHUB REPO', url: 'https://github.com/pratiksutar841/AI-Based-Recruitment-System' },
        ],
    },

    'modal-weather': {
        num: '[ CASE STUDY — 03 ]',
        titleText: <>SKYCAST AI<br /><span>PLATFORM</span></>,
        tags: ['Python', 'FastAPI', 'Pandas', 'Matplotlib', 'Open-Meteo API'],
        problem: (
            <>
                Needed an advanced industry-oriented weather intelligence platform capable of <em>real-time weather forecasting</em>, smart weather alert generation, and AI-powered climate analytics across multiple cities.
            </>
        ),
        constraints: [
            'Processing and visualizing live data from Open-Meteo API',
            'Generating automated forecasting reports and charts',
            'Predicting rain probabilities and analyzing humidity trends',
            'Building a robust backend capable of offline simulation',
        ],
        archTitle: 'ANALYTICS PIPELINE',
        archFlow: [
            { label: 'OPEN-METEO', red: true },
            { label: 'FASTAPI BACKEND' },
            { label: 'DATA PROCESSING (PANDAS)', red: true },
            { label: 'AI INTELLIGENCE ENGINE' },
            { label: 'VISUALIZATION (MATPLOTLIB)' },
            { label: 'AUTOMATED REPORTS', green: true },
        ],
        decisions: [
            {
                q: 'Data Analysis Stack',
                a: 'Utilized Pandas and NumPy for efficient numerical operations and data processing on large sets of weather data, ensuring accurate heatmap generation and climate trend analysis.',
            },
            {
                q: 'Backend Architecture',
                a: 'Chose FastAPI with Uvicorn for its high performance and built-in Swagger UI documentation, making it easy to expose REST API endpoints for weather data consumption.',
            },
        ],
        quality: [
            'Professional production architecture with robust error handling',
            'Offline simulation mode for development and testing without API limits',
            'Comprehensive automated report and JSON export generation',
        ],
        metrics: [
            { num: 'Real-Time', lbl: 'Forecasting' },
            { num: 'AI', lbl: 'Analytics' },
            { num: 'Multi', lbl: 'City Support' },
        ],
        outcomes: [
            'Delivered a powerful analytics system capable of smart alert generation.',
            'Created dynamic forecast heatmaps and temperature/humidity visualizations.',
        ],
        links: [
            { lbl: 'GITHUB REPO', url: 'https://github.com/pratiksutar841/SkyCast-AI-Weather-Intelligence-Platform' },
        ],
    },

    'modal-scraper': {
        num: '[ CASE STUDY — 04 ]',
        titleText: <>REVIEW<br /><span>SCRAPER & ANALYZER</span></>,
        tags: ['Streamlit', 'Selenium', 'BeautifulSoup', 'VADER NLP', 'Plotly', 'MongoDB'],
        problem: (
            <>
                Needed a complete end-to-end system to extract customer reviews from Myntra, save them into a database, and instantly visualize <em>customer sentiment and product insights</em> via an interactive dashboard.
            </>
        ),
        constraints: [
            'Automated extraction of product names, pricing, and reviews',
            'Real-time NLP sentiment analysis without external API costs',
            'Instant visualization of data using caching mechanisms',
            'Robust data storage in a cloud-hosted MongoDB cluster',
        ],
        archTitle: 'DATA FLOW',
        archFlow: [
            { label: 'USER QUERY', red: true },
            { label: 'SELENIUM CRAWLER' },
            { label: 'BEAUTIFULSOUP PARSER', red: true },
            { label: 'VADER NLP ENGINE' },
            { label: 'MONGODB DATABASE' },
            { label: 'STREAMLIT UI (PLOTLY)', green: true },
        ],
        decisions: [
            {
                q: 'Sentiment Analysis Strategy',
                a: 'Implemented VADER Sentiment Analysis (NLTK-based) to automatically classify user reviews as Positive, Negative, or Neutral locally without relying on paid LLM APIs.',
            },
            {
                q: 'Performance Optimization',
                a: 'Leveraged Streamlit Caching so repeated searches for the same product load instantly from memory/DB without needing to re-scrape the live website.',
            },
        ],
        quality: [
            'Automated Chrome WebDriver management for headless scraping',
            'Interactive, beautiful Plotly charts for data visualization',
            'End-to-end integration from raw HTML parsing to database storage',
        ],
        metrics: [
            { num: 'NLP', lbl: 'Sentiment Analysis' },
            { num: 'Auto', lbl: 'Web Scraping' },
            { num: 'Live', lbl: 'Dashboards' },
        ],
        links: [
            { lbl: 'GITHUB REPO', url: 'https://github.com/pratiksutar841/Myntra-Review-Scrapper' },
        ],
    },
}
