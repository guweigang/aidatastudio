export type Language = 'zh' | 'en';

export const site = {
  name: 'AI Data Studio',
  github: 'https://github.com/guweigang/aidatastudio',
  release: 'https://update.aidata.studio/latest.json',
  releaseFallbackVersion: '0.9.2',
  marketplace: 'https://workspaces.aidata.studio/',
  contact: 'https://work.weixin.qq.com/kfid/kfccaaee560d40a2c53'
};

export const copy = {
  zh: {
    nav: { platform: '平台', features: '能力', applications: '应用案例', marketplace: '应用市场', articles: '文章', contact: '联系我们', download: '获取版本' },
    hero: {
      eyebrow: '以数据库为中心的 AI 原生应用平台',
      title: '以数据库为中心，构建 AI 原生应用。',
      body: 'AI Data Studio 将数据库、业务语义、Skills、Tools、Agent、Notebook、Tasks 和 UI Runtime 组织在同一个 Workspace 中，让 AI 不只回答问题，而是在真实业务世界中理解、执行、沉淀并持续运行应用。',
      primary: '下载 AI Data Studio', secondary: '查看应用案例',
      formula: ['Database World', 'Agent Intelligence', 'Executable Notebook', 'AI Application'],
      sprite: '从理解数据库世界，到调用 Tools、运行 Notebook、生成 UI 和持续执行任务，Data Sprite 是 Workspace 中的智能协作者。'
    },
    sections: {
      recognition: { label: 'PRODUCT MODEL', title: '不只是让 AI 写 SQL，而是重新组织应用如何被构建和运行。', body: 'SQL 只是执行语言之一。真正的核心，是让 AI 在可信数据库上下文中理解业务、调用确定性能力，并把动态探索逐步沉淀为可重复运行的应用逻辑。' },
      screenshots: { label: 'WORKSPACE', title: '真实桌面界面，一眼看清工作空间。', body: '从数据库连接、对象浏览、查询执行到 Agent 和 Notebook，核心工作都在同一个桌面空间里完成。' },
      model: { label: 'APPLICATION MODEL', title: '一个 AI 原生应用，由什么组成？', body: 'Database 定义事实，Guides 和 Memory 描述业务世界，Skills 与 Tools 提供行动方式，Agent 调度智能，Notebook 与 UI Runtime 沉淀应用，Tasks 让它持续运行。' },
      cases: { label: 'APPLICATION CASES', title: '从数据分析到真正的 AI 原生应用。', body: '三个真实业务场景，展示 AI Data Studio 如何把数据库世界变成可以执行、沉淀和持续运行的应用。' },
      download: { label: 'START BUILDING', title: '从一个数据库开始，构建你的 AI 原生应用。', body: '连接真实业务数据，定义业务语义，让 Agent 在 Workspace 中理解、行动，并把成熟逻辑沉淀为可以持续运行的应用。' }
    },
    footer: '数据库定义世界，智能让它运行起来。'
  },
  en: {
    nav: { platform: 'Platform', features: 'Features', applications: 'Application Cases', marketplace: 'App Marketplace', articles: 'Articles', contact: 'Contact', download: 'Get release' },
    hero: {
      eyebrow: 'Data-centric AI-native application platform',
      title: 'Build AI-native applications around your database.',
      body: 'Ai Data Studio brings databases, business semantics, Skills, Tools, Agents, Notebooks, Tasks, and a UI Runtime into one Workspace, so AI can understand, execute, capture, and continuously run work in the real business world.',
      primary: 'Download Ai Data Studio', secondary: 'Explore applications',
      formula: ['Database World', 'Agent Intelligence', 'Executable Notebook', 'AI Application'],
      sprite: 'From understanding the database world to calling Tools, running Notebooks, generating UI, and executing durable Tasks, Data Sprite is the intelligent collaborator inside your Workspace.'
    },
    sections: {
      recognition: { label: 'PRODUCT MODEL', title: 'More than AI writing SQL: a new way to build and run applications.', body: 'SQL is only one execution language. The real product is a trusted database context where AI understands the business, calls deterministic capabilities, and turns exploration into repeatable application logic.' },
      screenshots: { label: 'WORKSPACE', title: 'The real desktop workspace, in one clear view.', body: 'From database connections and object browsing to query execution, Agents, and Notebooks, the core work lives in one desktop space.' },
      model: { label: 'APPLICATION MODEL', title: 'What makes an AI-native application?', body: 'Database defines facts. Guides and Memory describe the business world. Skills and Tools provide action. Agents orchestrate intelligence. Notebook and UI Runtime capture the application. Tasks keep it running.' },
      cases: { label: 'APPLICATION CASES', title: 'From data analysis to real AI-native applications.', body: 'Three business scenarios show how Ai Data Studio turns a database world into an application that can execute, persist, and keep running.' },
      download: { label: 'START BUILDING', title: 'Start with one database. Build your AI-native application.', body: 'Connect real business data, define its meaning, let Agents act in a Workspace, and capture mature logic as an application that keeps running.' }
    },
    footer: 'Database defines the world. Intelligence brings it to life.'
  }
} as const;

export const features = [
  { slug: 'database', zh: { title: '数据库与插件模式', nav: '数据库接入', summary: 'SQLite、MySQL、PostgreSQL、DuckDB、ClickHouse、MongoDB、Redis，以及可扩展的插件模式。' }, en: { title: 'Databases & plugins', nav: 'Database adapters', summary: 'SQLite, MySQL, PostgreSQL, DuckDB, ClickHouse, MongoDB, Redis, plus an extensible plugin model.' }, image: '/assets/screenshot_2.png', tone: 'blue' },
  { slug: 'world-model', zh: { title: 'World Model 世界模型', nav: 'World Model', summary: '数据库定义事实，Guides、Memory 和语义模型让 Agent 理解业务世界。' }, en: { title: 'World Model', nav: 'World Model', summary: 'Databases define facts; Guides, Memory, and executable semantics give Agents a business world to understand.' }, image: '/assets/ai_world_model.png', tone: 'violet' },
  { slug: 'agent', zh: { title: 'Agent 与智能协作', nav: 'Agent', summary: '受边界约束的数据库 Agent，能够理解上下文、调用 Tools，并把结果沉淀进应用。' }, en: { title: 'Agent intelligence', nav: 'Agent', summary: 'A bounded database Agent that understands context, calls Tools, and captures results into applications.' }, image: '/assets/ai_companion_floating.png', tone: 'cyan' },
  { slug: 'notebook', zh: { title: 'Notebook 执行层', nav: 'Notebook', summary: 'SQL、TypeScript、Markdown Cell 共享上下文，让分析、图表和 UI 变成可执行资产。' }, en: { title: 'Notebook runtime', nav: 'Notebook', summary: 'SQL, TypeScript, and Markdown Cells share context, turning analysis, charts, and UI into executable assets.' }, image: '/assets/screenshot_1.png', tone: 'blue' },
  { slug: 'tasks', zh: { title: 'Tasks 持续运行', nav: 'Tasks', summary: '把稳定逻辑交给任务系统，支持定时、执行记录与持续运行。' }, en: { title: 'Durable Tasks', nav: 'Tasks', summary: 'Give stable logic to a durable task system with schedules, run history, and continuous execution.' }, image: '/assets/ai_native_app_loop.png', tone: 'violet' },
  { slug: 'workspace', zh: { title: 'Workspace 应用容器', nav: 'Workspace', summary: '把数据库、语义、Skills、Tools、Notebook、Tasks 和 Memory 组织成完整应用。' }, en: { title: 'Workspace applications', nav: 'Workspace', summary: 'Package databases, semantics, Skills, Tools, Notebooks, Tasks, and Memory into a complete application.' }, image: '/assets/ai_world_model_ide.png', tone: 'cyan' }
] as const;

export const screenshots = [
  { src: '/assets/screenshot_1.png', zh: 'Notebook 工作区', en: 'Notebook workspace' },
  { src: '/assets/screenshot_2.png', zh: '数据库工作区', en: 'Database workspace' },
  { src: '/assets/screenshot_4.png', zh: 'Agent 工作区', en: 'Agent workspace' },
  { src: '/assets/screenshot_3.png', zh: 'Windows 版本截图', en: 'Windows build' }
];

export const applicationModel = [
  { slug: 'world-model', zh: { title: 'World Model IDE / Runtime', body: '在 IDE 中定义和检查数据库事实、业务语义与能力边界，再由 Runtime 为 Agent 提供可执行的世界模型。' }, en: { title: 'World Model IDE / Runtime', body: 'Define and inspect database facts, business semantics, and capability boundaries in the IDE, then give Agents an executable world through the Runtime.' }, image: '/assets/ai_world_model_ide.png', href: '/features/world-model/' },
  { slug: 'native-application-loop', zh: { title: 'AI 原生应用生成闭环', body: '从一次探索开始，经过 Agent、Notebook、UI 和 Task，逐步生成可以持续运行的 AI 原生应用。' }, en: { title: 'AI-native application loop', body: 'Start with exploration, move through Agent, Notebook, UI, and Task, and gradually produce an AI-native application that keeps running.' }, image: '/assets/ai_native_app_loop.png', href: '/features/tasks/' }
];

export const modelLayers = [
  { zh: ['Database', '定义事实世界'], en: ['Database', 'Defines the factual world'] },
  { zh: ['Guides', '描述业务语义'], en: ['Guides', 'Describe business meaning'] },
  { zh: ['Memory', '保存长期上下文'], en: ['Memory', 'Preserves long-term context'] },
  { zh: ['Skills', '描述工作方法'], en: ['Skills', 'Describe how work is done'] },
  { zh: ['Tools', '提供确定性能力'], en: ['Tools', 'Provide deterministic capability'] },
  { zh: ['Agent', '驱动动态智能'], en: ['Agent', 'Drives dynamic intelligence'] },
  { zh: ['Notebook', '沉淀逻辑与 UI'], en: ['Notebook', 'Captures logic and UI'] },
  { zh: ['Tasks', '让应用持续运行'], en: ['Tasks', 'Keep applications running'] }
];

export const caseStudies = [
  { zh: { label: 'Agent CRM', title: '联系人调研与 Brief 生成', body: '识别身份 → 查询 CRM 历史 → 调研公开信息 → 验证证据 → 记录事实 → 生成 Brief → 创建后续任务。', stack: '数据库 · Guides · Skills · Tools · Tasks · Workspace' }, en: { label: 'Agent CRM', title: 'Contact research and Brief generation', body: 'Identify the contact → query CRM history → research public information → verify evidence → record facts → generate a Brief → create follow-up Tasks.', stack: 'Database · Guides · Skills · Tools · Tasks · Workspace' } },
  { zh: { label: 'WooCommerce 运营分析', title: '最近 30 天销售为什么下降？', body: '检查订单模型 → 分析收入变化 → 拆解订单量和客单价 → 生成图表 → 写入 Notebook → 周期运行。', stack: '数据库 Agent · Notebook · 图表 · Task · Memory · UI Runtime' }, en: { label: 'WooCommerce operations analysis', title: 'Why did sales drop in the last 30 days?', body: 'Inspect the order model → analyze revenue changes → break down order volume and average order value → generate charts → write to Notebook → run periodically.', stack: 'Database Agent · Notebook · Charts · Task · Memory · UI Runtime' } },
  { zh: { label: '股票分析', title: '从行情与基本面，形成可追溯的研究结论。', body: '整理行情与财务数据 → 关联公告和行业信息 → 按指标拆解公司变化 → 生成图表与研究 Notebook → 定期更新分析。', stack: '行情数据 · 财务数据 · 公告 · Agent · Notebook · Task' }, en: { label: 'Stock analysis', title: 'Turn market and fundamental data into traceable research.', body: 'Collect market and financial data → connect announcements and industry context → analyze company changes by metric → create charts and a research Notebook → update the analysis periodically.', stack: 'Market data · Financials · Filings · Agent · Notebook · Task' } }
];

export function localized<T extends { zh: unknown; en: unknown }>(item: T, lang: Language) { return item[lang] as T['zh']; }
