window.AI_PORTFOLIO_DATA = {
  en: {
    pageTitle: 'Qianyu · FDE Portfolio',
    brandName: 'Qianyu',
    brandTag: 'FDE Portfolio',
    navFde: 'FDE Case',
    navThesis: 'Philosophy',
    navTa: 'Ta (祂)',
    navOrchestrator: 'Multi-Agent Hub',
    navWorkbench: 'Copilot & Ledger',
    navHarness: 'Agent & OSS',
    navAdapt: 'Experience',
    backToAi: '← Chat with My AI',
    themeToDark: 'Dark',
    themeToLight: 'Light',
    copiedEmail: 'Email copied: qy20040625@gmail.com',

    hero: {
      eyebrow: 'Qianyu · Forward Deployed Engineer (FDE)',
      title: 'I build AI tools for the teams I work with.',
      sub: 'At Xiyao Xinzhi Tech, I built tools for customer follow-up in WeCom, reusable multi-agent workflows, and lead registration across five B2B channel teams.',
      ctaPrimary: 'Read the FDE case study',
      ctaPrimaryUrl: '#fde',
      ctaSecondary: 'Chat with My Digital Twin',
      ctaGithub: 'GitHub',
      ctaGithubUrl: 'https://github.com/qy70',
      ctaResume: 'Resume PDF (EN)',
      ctaResumeUrl: 'https://ssrqy.cn/resume/Qianyu-FDE-EN.pdf',
    },

    fde: {
      kicker: 'FDE CASE STUDY',
      title: 'Internal AI and workflow delivery',
      scope: 'Xiyao Xinzhi Tech · FDE · Since December 2025',
      desc: 'I built two AI tools for the same operations team and a system for registering and routing leads across five B2B channel teams. The case covers what I built and how each tool fits into the team’s work.',
      deliverables: [
        { title: 'WeCom operations workbench', desc: 'Built a workbench for the internal operations team, integrating WeCom and a suggested-reply API to support AI drafting and human review before sending. Encoded channel commission, tier-upgrade, and refund-clawback rules in the ledger, and verified them with automated tests.', label: 'See workflow and screenshots', url: '#workbench' },
        { title: 'Multi-agent orchestration hub', desc: 'Turned the team\'s recurring tasks into reusable workflows, with role-based assignment, human review, and fallback tools when execution fails.', label: 'See workflow and screenshots', url: '#orchestrator' },
        { title: 'Channel lead registration system', desc: 'Launched the Baojing Hangtu website and built a lead-registration CRM on Tencent CloudBase to unify source tracking, duplicate-registration checks, and channel ownership, supporting follow-up by five B2B channel teams.', label: 'View the public website', url: 'https://aihangtu.com/' },
      ],
    },

    thesis: {
      kicker: 'ARCHITECTURE',
      title: 'Progressive Context Disclosure & Directory-First Two-Pass Retrieval',
      desc: 'Instead of diluting attention by stuffing full history or unranked vector chunks into one bloated prompt, I externalize canonical state locally and expose a compact directory map on pass one.',
      legendLlm: 'Stateless Semantic Reasoning Engine (Intent & Selection)',
      legendTool: 'Deterministic Tooling & Externalized State (Ledger, Auth, Anchors)',
      repoLabel: 'Reference Code (GitHub) ↗',
      repoUrl: 'https://github.com/qy70/directory-first-retrieval',
      tabs: [
        { id: 'directory', label: 'My Approach: Directory-First Two-Pass' },
        { id: 'naive', label: 'Vs. Naive Prompt Stuffing / Blind RAG' },
      ],
      modes: {
        directory: {
          bullets: [
            {
              title: '1 · Lightweight Directory First',
              body: 'Each turn pairs the user query with a compact structured directory (group names, scopes, ownership) instead of raw payloads.',
            },
            {
              title: '2 · Model Picks, Tools Retrieve',
              body: 'The LLM selects exact categories needed; deterministic code fetches those full entries under strict token budgets (<=70% cap).',
            },
            {
              title: '3 · Clean Boundary & Faster Latency',
              body: 'Code handles IDs, permissions, money math, and caching prefixes; the LLM focuses purely on reasoning and natural output.',
            },
          ],
          svgCaption: 'Two-Pass Directory Retrieval Loop: Sharp Signal, Low Latency, Zero Arithmetic Hallucination',
        },
        naive: {
          bullets: [
            {
              title: '1 · Attention Dilution in Giant Prompts',
              body: 'Injecting full chat history and knowledge bases burns tokens linearly and buries crucial facts in the noisy middle.',
            },
            {
              title: '2 · Ownership & Era Bleed',
              body: 'Unstructured vector snippets lose who owns which fact ("user vs. AI") and expose modern search tools inside historical worlds.',
            },
            {
              title: '3 · Fragile Math & Unchecked Actions',
              body: 'Asking an LLM to calculate tiered percentages or fire external writes directly produces subtle, costly operational errors.',
            },
          ],
          svgCaption: 'Single-Pass Stuffing: Bloated Context, Drift Over Long Sessions, Unbounded Actions',
        },
      },
    },

    ta: {
      kicker: 'PERSONAL PROJECT',
      title: 'Ta (祂) — Long-Memory AI Creation & Companion App',
      desc: 'An end-to-end production app (Android APK + Web/iOS PWA) I designed and shipped to solve the hardest failure modes of long-horizon AI: amnesia, persona drift, and worldview immersion breaks.',
      links: [
        { label: 'Launch Live Web App →', url: 'https://ssrqy.cn/ta/app/', primary: true },
        { label: 'Product Landing', url: 'https://ssrqy.cn/ta/', primary: false },
      ],
      diagramTitle: 'Four-Layer Compound AI Architecture Around a Stateless Engine',
      tradeoffs: [
        {
          tag: 'MEMORY ENGINEERING',
          tagType: 'llm',
          title: 'Why 2-Stage Catalog Recall Instead of Naive Context Stuffing?',
          body: 'Dumping memory logs ruins cost and recall precision as conversations grow. Splitting memory into a 3-trait Resident Layer plus an 11-group Episodic Catalog lets the model scan a tiny index first, then tools inject only selected records within a 70% context budget.',
        },
        {
          tag: 'STATE INTEGRITY',
          tagType: 'tool',
          title: 'Why 4-Subject Ownership + Manual Edit Locks?',
          body: 'Long chat extraction routinely confuses who said what ("user vs. character"). Enforcing explicit subject tags (user / character / shared / world) plus locking human-written facts prevents AI overwrites, while growth snapshots stay safely reversible.',
        },
        {
          tag: 'TOOLING & CACHE',
          tagType: 'tool',
          title: 'Why Era-Bound Tool Guards & End-of-User Timestamps?',
          body: 'Historical or fantasy characters physically lose live web-search tools so they never break character. Appending real-world timestamps at the end of the user message—not in the system prompt—keeps the static system prefix warm for upstream Prompt Cache hits.',
        },
      ],
      gallery: [
        { src: './assets/ta-home.webp', cap: 'CN App UI — Home: Multi-worldview roster & cross-platform chat entry (v2.0.1)' },
        { src: './assets/ta-chat.webp', cap: 'CN App UI — Chat: Era-aware tool guard strips live web search in historical/mythic scenes' },
        { src: './assets/ta-memory.webp', cap: 'CN App UI — Vault: 4-subject tabs (user/char/shared/world), human edit lock & time filters' },
      ],
    },

    orchestrator: {
      kicker: 'INTERNAL DELIVERY',
      title: 'Multi-Agent Orchestration Hub — Role-Decoupled, Self-Evolving AI Company',
      desc: 'Built for the operations team to reuse recurring multi-step work. It separates role instructions from the agent and model that run each step, so the team can keep the same workflow, route reviews to people, and switch tools when needed.',
      diagramTitle: 'Three-Layer Decoupled Architecture: Hierarchy & Self-Evolving SOPs vs. Hybrid Agent Pool',
      tradeoffs: [
        {
          tag: 'ROLE / TOOL DECOUPLING',
          tagType: 'llm',
          title: 'Why Scaffold Hierarchies & Decouple Roles from Runtimes?',
          body: 'An embedded console scaffolds project-scoped org charts (Boss -> Leads -> Specialists) and Skills. Each pipeline step binds four independent slots (role x agent x model x reasoning effort), so switching from Codex to Claude or Gemini preserves all business rules—and failed stages hot-swap to backup CLIs without re-running prior steps.',
        },
        {
          tag: 'REUSE & EVOLUTION',
          tagType: 'tool',
          title: 'Why Reusable Pipelines + Dual Self-Evolving Memory?',
          body: 'Once built, an entire team workflow is reusable across tasks with optional human-in-the-loop review gates (surgical card edits & gallery inspection). Completed runs auto-extract boss feedback and dual-write to project KBs (notes.md) and pipeline memory (workflow_memory/), improving precision every run.',
        },
        {
          tag: 'SUBSCRIPTION + API HYBRID',
          tagType: 'tool',
          title: 'Why Dispatch Agent Runtimes (Subs + APIs) Inside One Sandbox?',
          body: 'Unlike API-only workflow tools that bill every step per token, the hub auto-detects 7 local agent runtimes (personal subscriptions) alongside 6 zero-plaintext API env vars—routing heavy synthesis and lightweight checks to suited models inside a macOS write sandbox backed by 26 unit + 7 browser tests.',
        },
      ],
      gallery: [
        { src: './assets/hub-console.webp', cap: 'CN Desktop UI — Left: module nav · Center: conversational org/pipeline console · Bottom: 4-way model selector' },
        { src: './assets/hub-agents.webp', cap: 'CN Desktop UI — Auto-probed 7-agent matrix blending personal subscriptions and zero-plaintext API keys' },
        { src: './assets/hub-review.webp', cap: 'CN Desktop UI — End-to-end execution timeline, 1x auto-rework audit loop & human gallery sign-off' },
      ],
    },

    workbench: {
      kicker: 'INTERNAL DELIVERY',
      title: 'Enterprise AI Copilot & Ledger (v1.5.0) — Human-in-the-Loop & Zero-Hallucination',
      desc: 'A desktop tool I built for the operations team’s WeCom follow-up, reply drafts, and channel settlements. Staff review and send messages, and code applies the commission and refund rules. The implementation uses Electron, SQLite, and DeepSeek-Harness.',
      repoLabel: 'Ledger Reference Code (GitHub) ↗',
      repoUrl: 'https://github.com/qy70/integer-cent-ledger',
      diagramTitle: 'Hard Architectural Boundary: Deterministic Engine vs. Semantic Assistant',
      tradeoffs: [
        {
          tag: 'FINANCIAL DETERMINISM',
          tagType: 'tool',
          title: 'Why Lock Money & Tiered Commissions Inside BigInt Code?',
          body: 'Fixed fees, percentages, progressive tiers, retroactive full-tier upgrades, and refund clawbacks fail silently if delegated to LLM math. Storing integer cents and computing ledgers inside SQLite v22 deterministic rules guarantees exact, auditable numbers every time.',
        },
        {
          tag: 'SAFETY BOUNDARY',
          tagType: 'llm',
          title: 'Why Keep External Messaging Strictly Read-Only Human-in-the-Loop?',
          body: 'AI reads 3 physically isolated memory stores (customer service, social feed, embedded agent) behind a mandatory pending -> approved governance gate to draft contextual replies, while humans retain final review and send authority.',
        },
        {
          tag: 'MULTIMODAL GUARDRAIL',
          tagType: 'tool',
          title: 'Why Ban Vision Models from Minting Stable Customer IDs?',
          body: 'General vision models extract conversation screenshots accurately into structured drafts, but OCR nicknames are noisy. Records missing identity proof automatically route to a pending-verification queue until human or multi-source confirmation.',
        },
      ],
      gallery: [
        { src: './assets/wb-xiaoyu.webp', cap: 'CN Desktop UI — Left: module nav · Center: embedded agent studio · Right: live persona sliders' },
        { src: './assets/wb-wecom.webp', cap: 'CN Desktop UI — Left: client chat · Center: AI reply draft awaiting human audit · Right: KB rules' },
        { src: './assets/wb-channels.webp', cap: 'CN Desktop UI — SQLite v22 partner tier ledger & deterministic BigInt payout records' },
      ],
    },

    harness: {
      kicker: 'OPEN SOURCE & PERSONAL PROJECTS',
      title: 'Agentic Harnesses, Context Governance & Digital Twin Infra',
      desc: 'Alongside shipped apps and the Multi-Agent Orchestration Hub, I formalize context governance protocols, open-source agent hosts, and reference verification repos—standardizing directory retrieval and deterministic checks.',
      cards: [
        {
          title: 'Qianyu QQ Agent (Open Source)',
          badge: 'PYTHON 3.12 · PYWEBVIEW · C#',
          body: 'Packages stateless DeepSeek-compatible APIs, NapCat messaging, per-account externalized memory, and local document retrieval inside a visual desktop runtime—with private business configs cleanly decoupled for v0.3.14 release.',
          linkLabel: 'View Repository on GitHub →',
          linkUrl: 'https://github.com/qy70/qianyu',
        },
        {
          title: 'Context Governance & Multi-Agent Orchestration',
          badge: 'AGENTS.MD · 5 AI RUNTIMES',
          body: 'Orchestrates daily architecture, code synthesis, research, and automated QA across Antigravity, Codex, DeepSeek-Harness, Grokbot, and WorkBuddy—governed by AGENTS.md protocols, 3-file topic KBs, handoff logs, and link/skill checks.',
          linkLabel: 'View Governance Kit on GitHub →',
          linkUrl: 'https://github.com/qy70/agent-context-governance',
        },
        {
          title: 'Interactive Digital Twin Portal',
          badge: 'SSRQY.CN · VOLCENGINE ARK',
          body: 'This portfolio’s companion portal at ssrqy.cn runs a 8-module weighted intent router over Node.js SSE streaming, 0-token guardrail filtering, and masked /24 query analytics—turning passive resume reading into interactive Q&A.',
          linkLabel: 'Open Digital Twin Chat →',
          linkUrl: 'https://ssrqy.cn/',
        },
      ],
      gallery: [
        { src: './assets/qy-home.webp', cap: 'CN Desktop UI — Left: service & QQ bridge status · Right: per-account config & local docs' },
        { src: './assets/qy-persona.webp', cap: 'CN Desktop UI — Visual persona editor & prompt presets without editing raw config files' },
      ],
      hobbyTitle: 'Engineering Discipline Beyond AI (Non-AI Personal Hobby):',
      hobbyBody:
        'Built an indie visual novel ("It\'s White Album Season Again") completely unrelated to AI—yet engineered with a custom web runtime (6 branches, 607 dialogue lines, dynamic BGM ducking), a deterministic script compiler, and 40 headless Chrome CDP verification checks across Mac & Windows.',
    },

    adaptability: {
      kicker: 'EXPERIENCE',
      title: 'From frontline operations to internal AI delivery',
      desc: 'My operations background across four industries helps me identify where a clearer process, a business rule, or an AI tool can make the work easier.',
      verticals: [
        {
          period: '2025.12 – Present',
          title: 'Xiyao Xinzhi Tech · FDE',
          desc: 'Built a WeCom private-domain operations workbench for the internal team, integrating WeCom and a suggested-reply API for AI drafting with human review before sending; encoded commission, tier-upgrade, and refund-clawback rules in the ledger and verified them with automated tests. Turned recurring tasks into reusable multi-agent workflows with role-based assignment, human review, and fallback tools when a step fails. Launched the Baojing Hangtu website and built a CloudBase lead-registration CRM to unify source tracking, duplicate checks, and channel ownership for five B2B channel teams.',
        },
        {
          period: '2025.03 – 2025.11',
          title: 'Knowledge & Study Tours',
          desc: 'Standardized consultation SOPs and searchable FAQ libraries (12x ad ROI), co-developed new study-tour offers as PM, and forged media partner channels.',
        },
        {
          period: '2024.10 – 2025.03',
          title: 'B2B Apparel Supply Chain',
          desc: 'Led a 10-person team building multi-channel B2B funnels and layered CRM segmentation systems focused on repeat wholesale conversion.',
        },
        {
          period: '2023.07 – 2024.10',
          title: 'Gaming & Trendy-Toy Ops',
          desc: 'Managed high-frequency user communities and built a new trendy-toy operations unit from zero to 5,000+ members with repeatable SOPs.',
        },
      ],
      cnNote: 'Looking for my detailed Chinese Domestic Private-Domain Ops Portfolio (XMind mindmaps, training decks, local market cases)?',
      cnBtn: 'Visit China Ops Portfolio (CN) →',
      cnUrl: 'https://portfolio.ssrqy.cn/',
    },

    footer: {
      title: 'Talk with me about internal AI delivery',
      sub: 'Ask my digital twin about an implementation detail, or get in touch about FDE and internal AI engineering roles. Based in Hong Kong (UTC+8). I work in Mandarin and use AI tools for written English collaboration.',
      btnAi: 'Open AI Digital Twin →',
      btnAiUrl: 'https://ssrqy.cn/',
      btnEmail: 'Copy Email (qy20040625@gmail.com)',
      btnGithub: 'GitHub (@qy70)',
    },
  },

  zh: {
    pageTitle: '千羽 Qianyu · FDE 作品集',
    brandName: '千羽 Qianyu',
    brandTag: 'FDE 作品集',
    navFde: 'FDE 案例',
    navThesis: '大模型架构观',
    navTa: '「祂」产品架构',
    navOrchestrator: '多 Agent 中台',
    navWorkbench: '私域工作台',
    navHarness: 'Agent 与开源',
    navAdapt: '工作经历',
    backToAi: '← 回到主页 AI 对话',
    themeToDark: '暗色',
    themeToLight: '亮色',
    copiedEmail: '已复制邮箱：qy20040625@gmail.com',

    hero: {
      eyebrow: '千羽 · FDE',
      title: '把一线业务流程做成团队能用的工具',
      sub: '在曦耀鑫智网络科技，我为运营团队研发企微工作台、多 Agent 协同中台和渠道线索系统。下面是业务问题、我的实现和可查看的交付。',
      ctaPrimary: '查看 FDE 案例',
      ctaPrimaryUrl: '#fde',
      ctaSecondary: '与数字分身对话',
      ctaGithub: 'GitHub 主页',
      ctaGithubUrl: 'https://github.com/qy70',
      ctaResume: '中文简历 PDF（1页）',
      ctaResumeUrl: 'https://ssrqy.cn/resume/Qianyu-FDE-ZH.pdf',
    },

    fde: {
      kicker: 'FDE 交付案例',
      title: '为运营团队研发与交付内部工具',
      scope: '曦耀鑫智网络科技 · FDE · 2025.12 至今',
      desc: '我为同一支运营团队研发了两款 AI 工具，并为 5 支 B2B 渠道团队搭建线索报备与跟进流程。',
      deliverables: [
        { title: '企微私域运营工作台', desc: '为内部运营团队研发工作台，接入企业微信及推荐回复 API，支持 AI 拟稿、人工审核后发送。将渠道分佣、达档和退款追回写入账本规则，并用自动化测试验证。', label: '查看流程和实机画面', url: '#workbench' },
        { title: '多 Agent 协同中台', desc: '将团队的重复任务做成可复用工作流，支持按岗位分派、人工审核，以及执行失败时切换备用工具。', label: '查看流程和实机画面', url: '#orchestrator' },
        { title: '渠道线索系统', desc: '上线保京航途官网，基于腾讯云 CloudBase 搭建线索报备 CRM，统一来源记录、重复报备检查和渠道归属，支持 5 支 B2B 渠道团队跟进线索。', label: '查看公开官网', url: 'https://aihangtu.com/' },
      ],
    },

    thesis: {
      kicker: '架构方法',
      title: '渐进式上下文披露 × 目录驱动两阶段检索（Two-Pass Retrieval）',
      desc: '我不靠无脑堆长上下文或盲切向量片段赌运气——核心事实留在本地结构化存储里，第一轮仅向模型披露轻量目录映射，由它按需决策后再经确定性工具调回完整原文。',
      legendLlm: '无状态语义推理引擎（意图理解、路由决策与自然生成）',
      legendTool: '确定性工具与外部持久化状态（账本、权限与时间锚点）',
      repoLabel: '参考代码实现 (GitHub) ↗',
      repoUrl: 'https://github.com/qy70/directory-first-retrieval',
      tabs: [
        { id: 'directory', label: '我的架构：目录驱动二次调用' },
        { id: 'naive', label: '对比传统方案：长文本硬塞 / 盲切 RAG' },
      ],
      modes: {
        directory: {
          bullets: [
            {
              title: '1 · 第一轮只喂“轻量化信息目录”',
              body: '把知识库、记忆按主题拆分成清晰分组；每轮对话只给模型轻量目录索引，大幅压低首轮 Token 消耗与噪声干扰。',
            },
            {
              title: '2 · 模型自主决策，工具精准取原文',
              body: '由大模型判断当下真正需要哪几个模块，确定性工具按预算上限（≤70% 上下文）精准调出完整原文做二次生成。',
            },
            {
              title: '3 · 成本更低、响应更快、口径更稳',
              body: 'ID、金额核算、权限门槛与静态缓存前缀全由代码守住；模型只干它最擅长的推理与对话，双方各司其职。',
            },
          ],
          svgCaption: '目录驱动两阶段闭环：高信噪比、低延迟、零数值与越权幻觉',
        },
        naive: {
          bullets: [
            {
              title: '1 · 长上下文注意稀释与账单失控',
              body: '把历史记录和几十万字资料一股脑塞进提示词，不仅 Token 成本呈指数上升，核心事实也容易被“迷失在中间”。',
            },
            {
              title: '2 · 主语错乱与世界观串台',
              body: '普通切片检索丢失“这句话是用户说的还是角色设定”，还容易让古代/架空角色突然调用现代联网工具出戏。',
            },
            {
              title: '3 · 模型直接算账与执行越权风险',
              body: '让大模型直接算阶梯返佣、退费冲减或直接对外发消息，必然在关键业务节点埋下高风险隐患。',
            },
          ],
          svgCaption: '单轮硬塞方案：高成本、长对话漂移、数值与权限不可控',
        },
      },
    },

    ta: {
      kicker: '个人项目',
      title: '「祂」— 长记忆 AI 创作与陪伴应用（Android + Web PWA）',
      desc: '由我独立定义系统架构并全链路上线生产的跨端复合 AI 应用。聚焦解决长程对话最棘手的三大工程难题：上下文长度瓶颈与漂移、多人物主语归因错乱，以及工具调用越界导致的跨时代出戏。',
      links: [
        { label: '打开线上网页版试玩 →', url: 'https://ssrqy.cn/ta/app/', primary: true },
        { label: '项目官网与下载', url: 'https://ssrqy.cn/ta/', primary: false },
      ],
      diagramTitle: '围绕「无状态推理引擎」构建的四层外部工程底座',
      tradeoffs: [
        {
          tag: '上下文与成本工程',
          tagType: 'llm',
          title: '为什么做“常驻 3 类 + 11 组目录”二次调忆？',
          body: '长对话如果全量进 Prompt，聊到几十轮就会爆 Token 且遗忘关键设定。分层后每轮仅直发核心 3 类称呼关系，模型看轻量目录按需取回情节原文并严守 70% 预算，成本与精准度同时可控。',
        },
        {
          tag: '状态与幻觉治理',
          tagType: 'tool',
          title: '为什么强制“四主语隔离 + 用户手写锁定”？',
          body: '大模型总结长历史时极易把“用户说过的偏好”记成“AI 自己的设定”。我在数据层强制绑定 user / character / shared / world 四主语标签，并锁死人工手写记忆不被模型覆写，成长快照也全程可回退。',
        },
        {
          tag: 'Tooling 与缓存调优',
          tagType: 'tool',
          title: '为什么按时代剥离工具，且时间故意拼在 user 末尾？',
          body: '古风或奇幻角色在工具层物理移除联网搜索，从根源避免出戏；同时故意不把实时时间戳放进 System Prompt，而是追加在 user 消息末尾，完整保住静态系统前缀的上游 Prompt Cache 命中率。',
        },
      ],
      gallery: [
        { src: './assets/ta-home.webp', cap: '多世界观角色矩阵与跨端气泡 UI（v2.0.1）' },
        { src: './assets/ta-chat.webp', cap: '世界观动态工具守卫：古风/神域角色物理隔离现代搜索' },
        { src: './assets/ta-memory.webp', cap: '四主语隔离记忆库与人工锁定纠偏界面' },
      ],
    },

    orchestrator: {
      kicker: '对内交付',
      title: '多 Agent 协同中台（AI 数字员工编排系统）',
      desc: '为运营团队搭建，将重复协作整理成可复用工作流。岗位规则与执行用的 Agent、模型分开配置，支持保留原流程、插入人工审核和切换备用工具。',
      diagramTitle: '三层架构拆解：按项目搭组织与自我进化记忆 ↔ 岗位/工具解耦 ↔ 全 Agent 订阅+API 混合工具池',
      tradeoffs: [
        {
          tag: '层级化与人/工具解耦',
          tagType: 'llm',
          title: '为什么按项目搭“公司层级”，且把「会什么」和「用什么」分离？',
          body: '内置自然语言总台按项目自动捏岗位、出 Skill，拆出老板/组长/专员协同结构。流程每一步用「岗位 × Agent × 模型 × 思考强度」四槽位编排，把业务规矩留在岗位层，模型升级时只换工具不改产线；单步异常还能热切换备用 CLI 续跑。',
        },
        {
          tag: '产线复用与自我进化',
          tagType: 'tool',
          title: '为什么搭好的产线能直接复用，而且越跑越懂老板？',
          body: '一套工作流建好即可重复投产，并可在任意节点插入真人审核闸门（支持图文画廊局部精修打回）。每次完结自动提取审校批示与偏好，双写沉淀到项目 notes.md 与专属产线记忆 workflow_memory/，下次开工自动对齐。',
        },
        {
          tag: '订阅 + API 混合省额度',
          tagType: 'tool',
          title: '为什么在一个工作台调度所有 Agent 本身，而不是只接 API？',
          body: '市面上多数工具只能绑定按量计费的 API Key；本中台开机自动探测本机 7 大主力 Agent 订阅额度并兼容 6 家 0 明文 API Key 环境变量，按步骤轻重配最合适的模型显著降本；配 macOS 写入沙箱及 26 项回归 + 7 项浏览器验收。',
        },
      ],
      gallery: [
        { src: './assets/hub-console.webp', cap: 'AI 工作台总台：用大白话按项目建工作区、捏岗位员工与四维模型调度' },
        { src: './assets/hub-agents.webp', cap: 'Agent 接入中心：自动探测 7 大主流订阅端与企业 API 环境变量（0 明文）' },
        { src: './assets/hub-review.webp', cap: '工作实施与智能审核台：返工 ×1 自动闭环、5 图画廊局部精修与自动归库' },
      ],
    },

    workbench: {
      kicker: '对内交付',
      title: '千羽私域运营工作台（v1.5.0 桌面端架构）',
      desc: '为运营团队研发的桌面工具，支持企微客户跟进、AI 拟稿和渠道结算。对外回复由人工审核后发送，分佣和退款追回按代码账本规则计算。使用 Electron、SQLite 和 DeepSeek-Harness。',
      repoLabel: '账本算法参考代码 (GitHub) ↗',
      repoUrl: 'https://github.com/qy70/integer-cent-ledger',
      diagramTitle: '硬核边界拆解：确定性账本/状态引擎 vs. 只读语义协同层',
      tradeoffs: [
        {
          tag: '金融级确定性',
          tagType: 'tool',
          title: '为什么金额、阶梯返佣与退款追回必须用 BigInt 代码锁死？',
          body: '企业合作涉及固定金额、百分比、分段累进、达档全额阶梯及跨月回算，任何微小误差都会引发财务纠纷。全程采用整数分落库与 BigInt 规则引擎确定性计算，绝不让 LLM 碰算账和账本写权限。',
        },
        {
          tag: '安全边界设计',
          tagType: 'llm',
          title: '为什么对外沟通刻意坚守只读 Human-in-the-Loop？',
          body: '客服、朋友圈、专属助理三套记忆物理隔离，新知识一律经「待确认 → 人工批准」才能进入检索；AI 基于合规依据起草建议回复，最终审核权与对外发送权完全留给人，确保商业合规。',
        },
        {
          tag: '多模态工程兜底',
          tagType: 'tool',
          title: '为什么禁止通用视觉模型编造稳定客户 ID？',
          body: '视觉模型能高效把对话截图抽取为结构化记录，但昵称截屏天然带有歧义。程序在代码层硬性禁止模型生成正式 ID，线索不足统一入待核对池，靠后续多维资料确认后再关联归档。',
        },
      ],
      gallery: [
        { src: './assets/wb-xiaoyu.webp', cap: '内置专属 AI 助理：性格刻度与系统提示词实时注入' },
        { src: './assets/wb-wecom.webp', cap: '只读人机协同：AI 起草建议回复 + 待人工审核边界' },
        { src: './assets/wb-channels.webp', cap: '确定性工具内核：SQLite + BigInt 多模式阶梯佣金与流水台账' },
      ],
    },

    harness: {
      kicker: '个人项目与开源',
      title: '把协同经验沉淀为可复用的开源工具与治理协议',
      desc: '在多 Agent 协同中台、桌面业务工作台与「祂」之外，我将目录两阶段检索、BigInt 确定性账本、上下文治理协议与个人数字分身拆解为公开代码仓，让每套架构原则都有可审计的最小实现。',
      cards: [
        {
          title: '千鱼 QQ Agent（GitHub 开源）',
          badge: 'PYTHON 3.12 · PYWEBVIEW · C#',
          body: '将 DeepSeek 兼容模型接口、NapCat 消息协议、分账号持久化记忆隔离与本地文档检索整合为开箱即用的中文桌面宿主，并完成私有业务配置与开源代码库的彻底解耦（v0.3.14 干净发行版）。',
          linkLabel: '访问 GitHub 开源仓库 →',
          linkUrl: 'https://github.com/qy70/qianyu',
        },
        {
          title: '上下文治理协议（AGENTS.md）与多 AI 编排',
          badge: 'CONTEXT GOVERNANCE · 5 RUNTIMES',
          body: '在 Antigravity / Codex / DeepSeek-Harness / Grokbot / WorkBuddy 多工具协同中建立统一上下文治理规范：开工必读置顶规则、只读原料隔离、倒序交接日志及断链/技能校验脚本，消除多会话协作漂移。',
          linkLabel: '访问 GitHub 治理协议仓库 →',
          linkUrl: 'https://github.com/qy70/agent-context-governance',
        },
        {
          title: '千羽数字分身主站架构',
          badge: 'SSRQY.CN · 火山方舟流式代理',
          body: '正在交互的 ssrqy.cn 基于 8 个知识分片做加权意图路由，配合 Node.js 流式透传、前置 0-Token 护栏及 /24 脱敏统计，把静态履历转成随时可追问的产品演示。',
          linkLabel: '前往主页直接对话 →',
          linkUrl: 'https://ssrqy.cn/',
        },
      ],
      gallery: [
        { src: './assets/qy-home.webp', cap: '千鱼开源桌面 Agent 管理控制台（v0.3.14）' },
        { src: './assets/qy-persona.webp', cap: '可视化人设切换、提示词与分账号记忆隔离配置' },
      ],
      hobbyTitle: 'AI 之外的工程洁癖（纯个人兴趣 · 非 AI）：',
      hobbyBody:
        '独立制作视觉小说《又到了白色相簿的季节》（与 AI 无关），依然自研了 Web 演出引擎（6 条分支、607 句对白、音频动态压低）、结构化剧本编译器及 40 项 Chrome CDP 无头自动化通关校验，打通双端交付。',
    },

    adaptability: {
      kicker: '工作经历',
      title: '从一线运营到内部 AI 交付',
      desc: '我做过游戏社群、服装供应链、知识付费和职业教育业务。实操经历帮助我判断哪些问题需要先理清流程，哪些环节适合用代码规则或 AI 解决。',
      verticals: [
        {
          period: '2025.12 – 至今',
          title: '曦耀鑫智网络科技 · FDE',
          desc: '为内部运营团队研发企微私域运营工作台，接入企业微信及推荐回复 API，支持 AI 拟稿、人工审核后发送；将渠道分佣、达档和退款追回写入账本规则，并用自动化测试验证。将团队的重复任务做成可复用的多 Agent 协同工作流，支持按岗位分派、人工审核，以及执行失败时切换备用工具。上线保京航途官网，基于腾讯云 CloudBase 搭建线索报备 CRM，统一来源记录、重复报备检查和渠道归属，支持 5 支 B2B 渠道团队跟进线索。',
        },
        {
          period: '2025.03 – 2025.11',
          title: '知识付费与产业游学',
          desc: '沉淀可检索 FAQ 与标准化咨询 SOP，以 PM 视角推进游学新产品与媒体渠道合作落地。',
        },
        {
          period: '2024.10 – 2025.03',
          title: 'ToB 服装供应链',
          desc: '带 10 人团队梳理多渠道 B2B 获客漏斗与分层客户跟进体系，聚焦高复购转化链路抽象。',
        },
        {
          period: '2023.07 – 2024.10',
          title: '游戏与潮玩社群运营',
          desc: '高活跃高频社群运营起步，从 0 建立标准化 SOP 跑通 5,000+ 用户潮玩新品类冷启动。',
        },
      ],
      cnNote: '如果你想查看偏向国内私域/渠道运营的详细交接资料、思维导图原件与培训 PPT 预览：',
      cnBtn: '查看国内私域运营作品集（中文） →',
      cnUrl: 'https://portfolio.ssrqy.cn/',
    },

    footer: {
      title: '聊聊内部 AI 交付',
      sub: '欢迎就 FDE、内部 AI 研发与业务自动化岗位联系我，也可以问数字分身具体实现。现居香港（UTC+8），中文沟通，英文可借助 AI 工具做书面协作。',
      btnAi: '打开个人 AI 分身对话 →',
      btnAiUrl: 'https://ssrqy.cn/',
      btnEmail: '复制邮箱（qy20040625@gmail.com）',
      btnGithub: 'GitHub (@qy70)',
    },
  },
};
