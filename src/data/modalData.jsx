// NOTE: JSX is used here for `em` tags inside problem/body text.
// This file intentionally uses .jsx extension.

export const MODAL_DATA = {
    'modal-insight360': {
        num: '[ FLAGSHIP CASE STUDY — 01 · NOV 2026 – DEC 2026 ]',
        titleText: <>INSIGHT360 <span>AI</span></>,
        tags: ['Python', 'Pandas', 'NumPy', 'Streamlit', 'Plotly', 'Scikit-learn', 'Statsmodels', 'Google Gemini API'],
        problem: (
            <>
                Business teams often struggle with fragmented spreadsheets and slow manual reporting. <em>Insight360 AI</em> unifies automated data quality checks, interactive BI dashboards, predictive forecasting, and conversational AI analytics across <em>nine industry domains</em>.
            </>
        ),
        constraints: [
            'Automated data cleaning and data quality assessment across varied schemas',
            'Multi-industry KPI generation supporting nine distinct domains',
            'Time-series forecasting, anomaly detection, and K-Means customer segmentation',
            'What-if scenario modeling paired with conversational Gemini AI analytics',
        ],
        archTitle: 'BI & PREDICTIVE ANALYTICS PIPELINE',
        archFlow: [
            { label: 'RAW DATASET', red: true },
            { label: 'DATA CLEANING & DQ CHECK' },
            { label: 'AUTOMATED EDA & KPIs', red: true },
            { label: 'FORECASTING & CLUSTERING' },
            { label: 'GEMINI AI ANALYST' },
            { label: 'BI DASHBOARD & REPORTS', green: true },
        ],
        decisions: [
            {
                q: 'Unified Analytics & Forecasting Stack',
                a: 'Combined Pandas/NumPy data pipelines with Statsmodels time-series forecasting and Scikit-learn K-Means clustering so descriptive BI and predictive modeling work seamlessly in one Streamlit + Plotly workspace.',
            },
            {
                q: 'Conversational BI Layer',
                a: 'Integrated Google Gemini API to let stakeholders ask plain-language questions about KPIs, anomalies, and what-if scenarios alongside automated business report generation.',
            },
        ],
        quality: [
            'Automated data quality profiling before downstream modeling and visualization',
            'Anomaly detection and trend diagnostics across nine industry templates',
            'Interactive Plotly dashboards with automated KPI & executive summary outputs',
        ],
        metrics: [
            { num: '9', lbl: 'Industry Domains' },
            { num: 'EDA + ML', lbl: 'Forecasting & K-Means' },
            { num: 'Gemini AI', lbl: 'Conversational BI' },
        ],
        outcomes: [
            'Transforms raw datasets into clean data profiles, KPIs, forecasts, and executive business reports.',
            'Combines interactive BI, anomaly detection, customer segmentation, and what-if scenario analysis in one platform.',
        ],
        links: [
            { lbl: 'VIEW GITHUB', url: 'https://github.com/pratiksutar841/Insight360-AI-Business-Intelligence-Platform' },
        ],
    },

    'modal-research': {
        num: '[ FEATURED CASE STUDY — 02 · JUN 2026 – JUL 2026 ]',
        titleText: <>AI COMPANY<br /><span>RESEARCH ASSISTANT</span></>,
        tags: ['Python', 'FastAPI', 'Next.js', 'Tailwind CSS', 'OpenRouter', 'Serper.dev', 'ReportLab'],
        problem: (
            <>
                Needed a comprehensive platform to support <em>company research and business information analysis</em>, compiling data from websites, news, and search engines into <em>structured research insights</em> and synthesized PDF reports.
            </>
        ),
        constraints: [
            'Concurrent web crawling and search integration via Serper.dev',
            'Streaming AI synthesis for fast analytical feedback',
            'Structured PDF report generation with ReportLab',
            'Provider-flexible LLM orchestration using OpenRouter',
        ],
        archTitle: 'RESEARCH SYNTHESIS PIPELINE',
        archFlow: [
            { label: 'COMPANY QUERY', red: true },
            { label: 'FASTAPI ORCHESTRATOR' },
            { label: 'CRAWLERS & SERPER.DEV', red: true },
            { label: 'OPENROUTER SYNTHESIS' },
            { label: 'REPORTLAB PDF' },
            { label: 'NEXT.JS DASHBOARD', green: true },
        ],
        decisions: [
            {
                q: 'LLM Integration Strategy',
                a: 'Used OpenRouter to switch across LLMs for structured synthesis, improving research consistency without vendor lock-in.',
            },
            {
                q: 'Frontend Architecture',
                a: 'Built with Next.js App Router and Tailwind CSS to deliver live research progress tracking and structured business insight views.',
            },
        ],
        quality: [
            'Error handling and rate-limiting across concurrent web crawlers',
            'Live-streaming synthesis updates directly to the Next.js interface',
            'Asynchronous orchestration for non-blocking research execution',
        ],
        metrics: [
            { num: 'AI', lbl: 'Company Research' },
            { num: 'PDF', lbl: 'Synthesized Reports' },
            { num: 'Live', lbl: 'Deployed App' },
        ],
        outcomes: [
            'Accelerated company research and business intelligence gathering into structured, exportable reports.',
            'Delivered an end-to-end automated research workflow deployed on Vercel.',
        ],
        links: [
            { lbl: 'LIVE DEMO', url: 'https://company-research-assistant-azure.vercel.app' },
            { lbl: 'VIEW GITHUB', url: 'https://github.com/pratiksutar841/Company-Research-Assistant' },
        ],
    },

    'modal-scraper': {
        num: '[ CASE STUDY — 03 ]',
        titleText: <>MYNTRA REVIEW<br /><span>SCRAPER &amp; ANALYTICS</span></>,
        tags: ['Python', 'Streamlit', 'Selenium', 'BeautifulSoup', 'VADER NLP', 'Plotly', 'MongoDB'],
        problem: (
            <>
                Needed an end-to-end pipeline to extract customer reviews from Myntra, persist structured records in MongoDB, and surface <em>customer sentiment and product insights</em> via an interactive analytics dashboard.
            </>
        ),
        constraints: [
            'Automated extraction of product titles, pricing, and customer reviews',
            'Local VADER NLP sentiment classification without external paid LLM calls',
            'Fast dashboard reloads using Streamlit caching over MongoDB storage',
            'Interactive breakdown of positive, neutral, and negative sentiment',
        ],
        archTitle: 'SCRAPING & SENTIMENT PIPELINE',
        archFlow: [
            { label: 'PRODUCT QUERY', red: true },
            { label: 'SELENIUM CRAWLER' },
            { label: 'BEAUTIFULSOUP PARSER', red: true },
            { label: 'VADER NLP ENGINE' },
            { label: 'MONGODB CLUSTER' },
            { label: 'PLOTLY DASHBOARD', green: true },
        ],
        decisions: [
            {
                q: 'Sentiment Analysis Strategy',
                a: 'Implemented NLTK VADER Sentiment Analysis to score reviews locally as Positive, Neutral, or Negative with deterministic performance.',
            },
            {
                q: 'Performance Optimization',
                a: 'Leveraged Streamlit caching and MongoDB persistence so repeat product queries load directly from stored datasets.',
            },
        ],
        quality: [
            'Automated headless browser scraping with structured HTML parsing',
            'Interactive Plotly visualizations for rating and sentiment distributions',
            'End-to-end integration from raw extraction to cloud MongoDB storage',
        ],
        metrics: [
            { num: 'NLP', lbl: 'VADER Sentiment' },
            { num: 'ETL', lbl: 'Automated Scraping' },
            { num: 'BI', lbl: 'Plotly Dashboards' },
        ],
        outcomes: [
            'Converted unstructured e-commerce review pages into structured sentiment metrics and visual insights.',
        ],
        links: [
            { lbl: 'VIEW GITHUB', url: 'https://github.com/pratiksutar841/Myntra-Review-Scrapper' },
        ],
    },

    'modal-sensor': {
        num: '[ CASE STUDY — 04 ]',
        titleText: <>SENSOR FAULT<br /><span>DETECTION SYSTEM</span></>,
        tags: ['Python', 'Scikit-learn', 'Isolation Forest', 'Random Forest', 'Pandas', 'NumPy'],
        problem: (
            <>
                Industrial sensor streams generate high-volume readings where undetected anomalies cause equipment downtime and noisy alerts. Built an <em>end-to-end machine learning pipeline</em> to detect sensor faults accurately at scale.
            </>
        ),
        constraints: [
            'Handling 500,000+ sensor data points with class imbalance and noise',
            'Combining unsupervised anomaly detection with supervised fault classification',
            'Minimizing false-positive alerts without missing critical fault events',
        ],
        archTitle: 'ML FAULT DETECTION PIPELINE',
        archFlow: [
            { label: '500K+ SENSOR POINTS', red: true },
            { label: 'DATA CLEANING & PREP' },
            { label: 'ISOLATION FOREST', red: true },
            { label: 'RANDOM FOREST' },
            { label: 'FAULT CLASSIFICATION', green: true },
        ],
        decisions: [
            {
                q: 'Hybrid Detection Approach',
                a: 'Paired Isolation Forest for anomaly isolation with Random Forest for robust fault classification, balancing recall with reduced false alarms.',
            },
        ],
        quality: [
            'Evaluated across 500,000+ sensor readings',
            'Achieved ~90% detection accuracy while cutting false positives by 50%',
        ],
        metrics: [
            { num: '500K+', lbl: 'Sensor Points' },
            { num: '~90%', lbl: 'Detection Accuracy' },
            { num: '-50%', lbl: 'False Positives' },
        ],
        outcomes: [
            'Delivered reliable fault detection with ~90% accuracy and a 50% reduction in false positives.',
        ],
        links: [],
    },

    'modal-recruitment': {
        num: '[ CASE STUDY — 05 ]',
        titleText: <>AI RECRUITMENT<br /><span>SYSTEM</span></>,
        tags: ['Python', 'Streamlit', 'Phidata', 'OpenAI', 'Anthropic', 'Zoom API'],
        problem: (
            <>
                HR teams faced bottlenecks evaluating high volumes of resumes. Built an <em>intelligent multi-agent workflow</em> to automate resume screening, candidate communication, and interview scheduling.
            </>
        ),
        constraints: [
            'Consistent parsing across varied PDF resume layouts',
            'Context-aware candidate emails for shortlisted and rejected profiles',
            'Automated Zoom meeting scheduling with timezone support',
            'Orchestration of specialized Phidata agents',
        ],
        archTitle: 'AGENT WORKFLOW',
        archFlow: [
            { label: 'STREAMLIT UI', red: true },
            { label: 'RESUME ANALYZER' },
            { label: 'THRESHOLD LOGIC', red: true },
            { label: 'EMAIL AGENT' },
            { label: 'SCHEDULER AGENT' },
            { label: 'ZOOM API', green: true },
        ],
        decisions: [
            {
                q: 'Multi-Agent Architecture',
                a: 'Separated concerns across Analyzer, Emailer, and Scheduler agents using Phidata for higher reliability and clearer prompt specialization.',
            },
            {
                q: 'Model Flexibility',
                a: 'Supported multiple LLM providers (OpenAI, Anthropic) to balance cost and screening quality.',
            },
        ],
        quality: [
            'Tested across diverse resume PDF formats for extraction consistency',
            'API error handling for Zoom interview scheduling',
            'Session state persistence inside Streamlit workflows',
        ],
        metrics: [
            { num: '3', lbl: 'AI Agents' },
            { num: '75%', lbl: 'Match Threshold' },
            { num: 'Auto', lbl: 'Zoom Scheduling' },
        ],
        outcomes: [
            'Streamlined initial resume screening and automated candidate outreach and interview scheduling.',
        ],
        links: [
            { lbl: 'LIVE DEMO', url: 'https://ai-based-recruitment-system-umqhzrr7zfpyxd3ebpqwto.streamlit.app/' },
            { lbl: 'VIEW GITHUB', url: 'https://github.com/pratiksutar841/AI-Based-Recruitment-System' },
        ],
    },

    'modal-weather': {
        num: '[ CASE STUDY — 06 ]',
        titleText: <>SKYCAST AI<br /><span>PLATFORM</span></>,
        tags: ['Python', 'FastAPI', 'Pandas', 'Matplotlib', 'Open-Meteo API'],
        problem: (
            <>
                Built a weather intelligence platform capable of <em>real-time forecasting</em>, smart alert generation, and multi-city climate trend analytics backed by REST APIs.
            </>
        ),
        constraints: [
            'Ingesting and transforming live weather feeds from Open-Meteo API',
            'Generating automated forecast heatmaps and climate trend charts',
            'Supporting offline simulation mode for reliable testing',
        ],
        archTitle: 'CLIMATE ANALYTICS PIPELINE',
        archFlow: [
            { label: 'OPEN-METEO API', red: true },
            { label: 'FASTAPI BACKEND' },
            { label: 'PANDAS PROCESSING', red: true },
            { label: 'TREND & ALERT ENGINE' },
            { label: 'MATPLOTLIB CHARTS' },
            { label: 'JSON & REPORTS', green: true },
        ],
        decisions: [
            {
                q: 'Data Processing Stack',
                a: 'Used Pandas and NumPy for efficient aggregation of multi-city temperature, rainfall probability, and humidity series.',
            },
            {
                q: 'API Design',
                a: 'Chose FastAPI with Swagger UI documentation to expose clean endpoints for weather analytics and JSON report exports.',
            },
        ],
        quality: [
            'Offline simulation fallback when external API quotas are restricted',
            'Automated chart generation and structured JSON export outputs',
        ],
        metrics: [
            { num: 'Live', lbl: 'Forecasting' },
            { num: 'Multi', lbl: 'City Analytics' },
            { num: 'REST', lbl: 'FastAPI Docs' },
        ],
        outcomes: [
            'Delivered multi-city climate visualizations, smart threshold alerts, and automated weather reports.',
        ],
        links: [
            { lbl: 'VIEW GITHUB', url: 'https://github.com/pratiksutar841/SkyCast-AI-Weather-Intelligence-Platform' },
        ],
    },
}
