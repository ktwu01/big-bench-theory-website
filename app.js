/* Big Bench Theory Interactive Engine (zero dependencies) */
(function () {
  "use strict";

  let lang = "en";
  let autopsyData = [];
  let currentItem = null;

  const I18N = {
    en: {
      nav_autopsy: "Autopsy",
      nav_graveyard: "Graveyard",
      nav_sim: "Goodhart Sim",
      nav_bet: "2028 Bet",
      nav_receipt: "Eval Receipt",
      nav_evidence: "Figures",
      nav_media: "Media",
      btn_pdf: "Paper PDF",
      hero_kicker: "Empirical Audit · 43,264 Artifacts · 4,146 Catalog Benchmarks · 1,335 Repos",
      hero_title: "Benchmarks were supposed to make evaluation cheap. Now they cost more than reality—and Goodhart ate the signal.",
      hero_lead: "Silicon Valley celebrates a “Big Bench Theory” backed by $20B data-vendor valuations. Our schema-stratified audit of the benchmarkradar.ai ecosystem shows the bargain has inverted: most AI benchmarks today are operationally useless, abandoned within days, fractured across incomparable protocols, or trapped below known-answer ceilings.",
      cta_autopsy: "Run a Benchmark Autopsy ↓",
      cta_pdf: "Read Full Paper (25 pp. PDF)",
      cta_receipt: "Print an Eval Receipt",
      cta_bib: "Copy BibTeX",
      kpi1_l: "Unique discovery artifacts",
      kpi1_s: "150 days · 99.8% single-source",
      kpi2_l: "Repos silent within 30 days",
      kpi2_s: "n=1,261 · median span: 2.0 days",
      kpi3_l: "Singleton protocol strata",
      kpi3_s: "2,943 scores · 0/8 headline repeats",
      kpi4_l: "Pass 4 basic score checks",
      kpi4_s: "15 of 1,238 score-catalog records",
      s1_num: "01 / Catalog & Third-Party Audit Index",
      s1_title: "The Benchmark Autopsy: Check Any Benchmark in 1 Second",
      s1_desc: "Search all 3,788 merged benchmarkradar.ai catalog records (v0.18.0 + BFE 1.1 model-card levels + categorized third-party published audits). Export a 1200×630 summary card straight to X or Xiaohongshu.",
      audit_disclaimer: "Notice: Audits, defect reports, and ratings shown here come from third-party public sources categorized via benchmarkradar.ai. They are not our audits and do not represent our views. We do not rate or grade benchmarks—we only categorize and index existing published ratings and catalog metadata.",
      btn_random: "Random Autopsy",
      s2_num: "02 / Case Files & The Repression Hypothesis",
      s2_title: "The Benchmark Graveyard & Why Even Conan Checks the CCTV",
      s2_desc: "Every tombstone below categorizes a published third-party audit or maintainer notice (linked directly to its primary source). These are not our own audits or ratings and do not represent our views—we only organize published reports.",
      conan_title: "Don’t stare at the 96% locked-room score. Pull the CCTV tape—open the traces.",
      conan_desc: "Plain Goodhart’s law explains why scores rot, not why mathematically sophisticated labs keep raising billions on debunked leaderboards. Our Repression & Conan Meme hypothesis frames public benchmarks as institutional repression: the field suppresses messy, expensive human judgment (“is this model actually useful?”) into a clean number, and the repressed returns as compulsive benchmaxxing—locked-room alibis that collapse the instant someone inspects the surveillance tape (raw execution traces). Unlike plain Goodhart, it predicts four distinct pathologies:",
      p1_t: "1. Zombie Persistence",
      p1_d: "Debunked boards linger in VC decks and 61% single-lab launch charts for anxiety reduction, not measurement.",
      p2_t: "2. Symptom Substitution",
      p2_d: "When one quiz breaks, the field clones another L0–L2 quiz (81.1% census) rather than facing L11–L12 judgment.",
      p3_t: "3. Counter-Pressure Spend",
      p3_d: "Billions poured into ban-lists and $2,000/item static keys—costing more than direct workflow evaluation.",
      p4_t: "4. Trace Aversion",
      p4_d: "Glaring grader bugs survive for months because raw trajectories shatter the clean numerical illusion.",
      s3_num: "03 / Interactive Economic Model (Section 2.2)",
      s3_title: "Goodhart Cost-Inversion Simulator",
      s3_desc: "Drag the stakes, defect rate, and per-task API cost to see when a “cheap shared public benchmark” becomes strictly costlier per trustworthy bit than evaluating directly on your own private workflow.",
      sl_stakes: "Leaderboard Stakes / Hype (S)",
      sl_defect: "Latent Item / Grader Defects (d)",
      sl_cost: "Eval Run Cost ($/task)",
      ro_hl: "Effective Half-Life t₁/₂",
      ro_ts: "Inversion Crossing t*",
      s4_num: "04 / Public Accountability (Section 6.2)",
      s4_title: "The 2027–2028 Public Falsification Bet",
      s4_desc: "A critique that cannot be falsified is dogma. If three or more of these five measurable thresholds flip by December 2028, we will publicly concede our thesis on this page.",
      s5_num: "05 / Post-Benchmark Standard (Section 6.1)",
      s5_title: "Print a 7-Field Evaluation Receipt",
      s5_desc: "Stop posting naked percentages. Generate a machine-readable thermal receipt for your model card, paper appendix, or X launch thread—complete with BFE ceiling, locked protocol hash, cost denominator, trace link, and COI disclosure.",
      pr_honest: "Load “Honest Eval” Preset",
      pr_hype: "Load “Typical Launch Chart” Preset",
      btn_dl_receipt: "Download PNG Receipt",
      btn_cp_receipt: "Copy Markdown for README",
      s6_num: "06 / Reproducible Paper Figures",
      s6_title: "The Data Behind the Paper",
      s6_desc: "Every figure below is generated directly from locked benchmarkradar.ai datasets by scripts/analyze_radar_corpus.py and scripts/generate_figures.py.",
      s7_num: "07 / Press, Citation & Ecosystem",
      s7_title: "Media Coverage & Press Inquiries",
      s7_desc: "Journalists, podcast hosts, newsletter editors, and enterprise evaluation leads are welcome to cite our derived aggregates, reproduce any figure, or request commentary.",
      media_contact_h: "Media & Press Contact",
      media_contact_p: "For interviews, data slices, embargoed briefings, or speaking requests on AI evaluation and the Big Bench era:",
      btn_press: "Copy Press Fact Sheet (Key Numbers)",
      cite_h: "Cite This Work",
      footer_disclaimer: "Disclaimer: Third-party audits and ratings indexed on this site are not our audits and do not represent our views. We do not rate or grade benchmarks; we only categorize and index published ratings and structural metadata.",
    },
    zh: {
      nav_autopsy: "榜单尸检",
      nav_graveyard: "墓碑墙",
      nav_sim: "反演模拟器",
      nav_bet: "2028 对赌",
      nav_receipt: "评测小票",
      nav_evidence: "论文图表",
      nav_media: "媒体采访",
      btn_pdf: "论文 PDF",
      hero_kicker: "实证审计 · 43,264 条发现记录 · 4,146 个目录榜 · 1,335 个代码仓库",
      hero_title: "Benchmark 本是为了让评测变便宜。如今它比真实评测更贵——而 Goodhart 定律已经吃光了信号。",
      hero_lead: "硅谷热捧「大 Bench 理论」与 200 亿美元数据独角兽，但我们对 benchmarkradar.ai 全量生态的分层实证审计表明：原始契约已经彻底反转。今天绝大多数 AI Benchmark 在操作层面已经失效——发完即弃坑、协议互不兼容、或是永远停留在已知答案的小测验里。",
      cta_autopsy: "给任意榜单做尸检 ↓",
      cta_pdf: "阅读完整论文 (25页 PDF)",
      cta_receipt: "生成 7 字段评测小票",
      cta_bib: "复制 BibTeX",
      kpi1_l: "独立发现记录数",
      kpi1_s: "150天追踪 · 99.8% 仅单一来源",
      kpi2_l: "仓库 30 天内停止更新",
      kpi2_s: "n=1,261 · 中位维护期仅 2.0 天",
      kpi3_l: "孤立单次评测协议层",
      kpi3_s: "2,943 条分数 · 8个近满分榜 0/8 可复现",
      kpi4_l: "通过 4 项基础可比性检查",
      kpi4_s: "1,238 个有分榜中仅 15 个存活",
      s1_num: "01 / 目录元数据与第三方审计归类",
      s1_title: "Benchmark 尸检搜索机：1 秒看穿任意榜单",
      s1_desc: "检索全部 3,788 个合并去重后的 benchmarkradar.ai 目录记录（含 v0.18.0、BFE 1.1 层级与已归类的第三方公开审计）。一键导出 1200×630 卡片发 X / 小红书。",
      audit_disclaimer: "声明：此处展示的审计、缺陷报告与评级均来自第三方公开来源（经 benchmarkradar.ai 整理），并非我们的审计，也不代表我们的看法或立场。我们不负责给任何榜单评级，只负责归类与索引既有的公开评级和目录元数据。",
      btn_random: "随机抽一个尸检",
      s2_num: "02 / 翻车档案与压抑假说",
      s2_title: "知名榜单墓碑墙 & 为什么柯南来了也得看监控",
      s2_desc: "以下每块墓碑均归类整理自已公开发布的第三方审计或维护者公告（附一手出处链接）。这些并非我们的审计或评级，不代表我们的看法；我们只负责归类整理既有公开报告。",
      conan_title: "别光盯着密室里的 96 分——调监控看 Trace。",
      conan_desc: "单纯的 Goodhart 定律只能解释分数为什么腐烂，却解释不了为什么一群懂数学的人依然拿着已证伪的榜单融数亿美元。我们的「制度性压抑 / 柯南监控梗」假说指出：整个行业把昂贵、模糊但不可替代的人类判断（「这模型到底好不好用」）压抑成了一个干净的数字，被压抑的现实于是以强迫性刷榜的畸形姿态回归——表面是密室里的满分，推开门全是尸体，直到有人调出监控录像（原始 Trace）。它做出了 4 个普通 Goodhart 推导不出的预测：",
      p1_t: "1. 僵尸榜单不死",
      p1_d: "哪怕被公开审计出 30%–59% 坏题，榜单仍活在融资 PPT 和 61% 单厂自嗨图表里，用来缓解焦虑。",
      p2_t: "2. 症状替代（克隆静态题）",
      p2_d: "一个 L1–L2 刷烂了，行业不是转向真实判断，而是强迫症般再造更难的 L0–L2（占全量 81.1%）。",
      p3_t: "3. 防御成本无限膨胀",
      p3_d: "花数十亿美元写黑名单、造 $2,000/题的静态库——比直接测自家业务还贵。",
      p4_t: "4. Trace 恐惧症",
      p4_d: "显眼的评测脚本 Bug 躺几个月没人发现，因为看原始日志会瞬间击碎数字幻觉。",
      s3_num: "03 / 交互式经济学模型 (Section 2.2)",
      s3_title: "Goodhart 成本反转模拟器",
      s3_desc: "拖动榜单赌注 (S)、隐含坏题率 (d) 和单任务 API 评测费，直观看到「廉价共享公榜」的每比特可信信号成本如何在交叉点 t* 反超「直接测自家真实业务」。",
      sl_stakes: "榜单赌注 / 热度 (S)",
      sl_defect: "隐含题库/裁判坏题率 (d)",
      sl_cost: "单任务评测成本 ($/task)",
      ro_hl: "有效半衰期 t₁/₂",
      ro_ts: "经济反转交叉点 t*",
      s4_num: "04 / 公开可证伪承诺 (Section 6.2)",
      s4_title: "2027–2028 公开证伪对赌看板",
      s4_desc: "不能被证伪的批评只是教条。如果到 2028 年 12 月以下 5 条可量化指标中有 3 条被逆转，我们将在此页公开承认论文核心论点被证伪。",
      s5_num: "05 / 后 Benchmark 报告标准 (Section 6.1)",
      s5_title: "打印一张「7 字段评测小票」",
      s5_desc: "别再发裸奔百分比。给你的 Model Card、论文附录或发版推文打印一张像超市小票一样的 7 字段评测凭证——包含 BFE 层级上限、锁定协议 Hash、实测日期、坏题审计、置信区间、单任务成本和原始 Trace + 利益冲突声明。",
      pr_honest: "加载「诚实评测」模板",
      pr_hype: "加载「典型发版柱状图」模板",
      btn_dl_receipt: "下载 PNG 小票图",
      btn_cp_receipt: "复制 Markdown 贴 README",
      s6_num: "06 / 可复现论文图表",
      s6_title: "论文核心实证数据",
      s6_desc: "以下全部图表均由 scripts/analyze_radar_corpus.py 与 scripts/generate_figures.py 直接基于 benchmarkradar.ai 锁定数据集生成。",
      s7_num: "07 / 媒体报道、引用与生态矩阵",
      s7_title: "媒体报道与采访联系 (Media Coverage)",
      s7_desc: "欢迎媒体记者、播客主理人、行业通讯与企业评测负责人直接引用本研究数据、复现图表或约稿访谈。",
      media_contact_h: "媒体与采访联系",
      media_contact_p: "如需采访、定制数据切片、行业报告合作或主题分享，请直接联系：",
      btn_press: "一键复制媒体通稿核心数据",
      cite_h: "学术引用 (BibTeX)",
      footer_disclaimer: "免责声明：本站索引的第三方审计与评级均非我们的审计，也不代表我们的看法。我们不负责对任何榜单评级，只负责归类既有公开评级与结构性元数据。",
    },
  };

  const GRAVEYARD = [
    {
      eyebrow: "RETIRED · FEB 2026",
      eyebrowZh: "已退役 · 2026年2月",
      name: "SWE-bench Verified",
      en: "OpenAI stopped reporting it after finding at least 59.4% of 138 audited hard tasks had defective tests rejecting valid fixes; METR found maintainers would reject ~50% of passing PRs.",
      zh: "OpenAI 宣布停止使用：审计 138 道难题发现至少 59.4% 测试缺陷会误杀正确补丁；METR 发现人类维护者会拒绝约 50% 通过测试的 PR。",
      stat: "59.4% defective / ~50% unmergeable",
      url: "https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/",
    },
    {
      eyebrow: "MEME OUTLIVED YARDSTICK · JUL 2026",
      eyebrowZh: "分数还在，尺子先坏 · 2026年7月",
      name: "SWE-Bench Pro",
      en: "Cited in May 2026 during a $200M funding round at a $1.4B valuation (66.5% score). Two months later OpenAI estimated ~30% of tasks were broken (27.4% auto / 34.1% human) and retracted its recommendation.",
      zh: "2026 年 5 月刚助力创业公司以 14 亿美元估值融资 2 亿美元（引用 66.5% 成绩）；两个月后 OpenAI 估测约 30% 任务损坏并撤回推荐。",
      stat: "$200M raised → ~30% broken",
      url: "https://openai.com/index/separating-signal-from-noise-coding-evaluations",
    },
    {
      eyebrow: "CHURN COLLAPSE · 2024–2026",
      eyebrowZh: "采纳率归零 · 2024–2026",
      name: "LiveCodeBench",
      en: "Fell from 63% of frontier developer model reports in 2024–2025 to 0% in Q4 2026 across benchmarkradar.ai's 121-card registry—breaking longitudinal comparisons.",
      zh: "在 benchmarkradar.ai 追踪的 121 份前沿模型报告中，引用率从 2024–2025 年的 63% 断崖跌至 2026 Q4 的 0%。",
      stat: "63% → 0% of model reports",
      url: "https://benchmarkradar.ai/",
    },
    {
      eyebrow: "SPEED-RUN SATURATION · 2025",
      eyebrowZh: "极速饱和 · 2025",
      name: "AIME 2025",
      en: "Saturated in just 2.1 months (vs. 38.3 months for MATH). Its 99.2% headline raw best never repeats under a fixed protocol; the best repeated protocol series sits at 79.8%.",
      zh: "仅 2.1 个月即被刷穿（早年 MATH 撑了 38.3 个月）。99.2% 最高分在固定协议下 0 次复现，同协议最高仅 79.8%。",
      stat: "2.1 mo lifespan · 0 repeats",
      url: "https://github.com/ktwu01/benchmark-half-life-paper",
    },
    {
      eyebrow: "EPOCH AUDIT: FLAWED · AUG 2026",
      eyebrowZh: "Epoch 评级：Flawed · 2026年8月",
      name: "Humanity's Last Exam",
      en: "Random 48-question Epoch AI sample flagged 22 items (~46%) with substantive errors. Structurally still a BFE L2 single known-answer quiz despite extreme difficulty.",
      zh: "Epoch AI 随机抽检 48 题发现 22 题（约 46%）存在实质性错误；且在 BFE 结构上仍属已知答案的 L2 测验。",
      stat: "~46% sample errors · BFE L2",
      url: "https://epoch.ai/data/benchmark-reviews-documentation/included-benchmarks",
    },
    {
      eyebrow: "PROTOCOL MIRAGE · v0.16.0 AUDIT",
      eyebrowZh: "协议幻觉 · 8 榜审计",
      name: "8 Near-Ceiling Headline Boards",
      en: "Across AIME, Arena-Hard, DeepSearchQA, HMMT, MATH-500, MathVision, SWE-bench Verified, and tau2-bench (95.0%–99.3% raw bests), 0 of 8 raw bests repeat under a fixed protocol.",
      zh: "审计 8 个冲破 95%–99.3% 的明星榜：在锁定同一评测协议后，0/8 的最高分可复现，其中 4 个连一条跨日期重复曲线都没有。",
      stat: "0 / 8 repeat under fixed protocol",
      url: "https://github.com/ktwu01/benchmark-half-life-paper",
    },
  ];

  const BETS = [
    {
      tEn: "1. Half-Life Reversal",
      tZh: "1. 半衰期反弹",
      dEn: "Median half-life of widely adopted static public benchmarks rebounds above build time (>12 months) despite commercial stakes.",
      dZh: "主流静态公榜中位半衰期在商业赌注不降的情况下重回 >12 个月（高于 6–12 个月构建周期）。",
      now: "3.8 mo",
      target: ">12.0 mo",
      pctNow: 24,
      pctTarget: 75,
    },
    {
      tEn: "2. Protocol-Locked Convergence",
      tZh: "2. 跨厂同协议收敛",
      dEn: "Single-lab model-card benchmark share falls below 25%, singleton protocol strata drop below 25%, and >=75% of headline boards repeat under fixed protocols.",
      dZh: "单厂独报榜单占比跌破 25%（现 61%）、孤立协议层跌破 25%（现 68.1%），且 >=75% 明星榜同协议可复现（现 0/8）。",
      now: "61% / 68.1%",
      target: "<25%",
      pctNow: 68,
      pctTarget: 25,
    },
    {
      tEn: "3. Crossing the Unknown-Answer Ceiling (BFE Band 4)",
      tZh: "3. 突破已知答案天花板 (BFE Band 4)",
      dEn: "Unknown-answer evaluations (L9–L12) grow from 0.2% of model-card mentions to >15% across at least half of major AI labs.",
      dZh: "未知答案评测（L9–L12）在半数以上大厂模型卡中的占比从 0.2% 升至 >15%。",
      now: "0.2%",
      target: ">15.0%",
      pctNow: 2,
      pctTarget: 60,
    },
    {
      tEn: "4. Gaming-Proof Public Aggregation",
      tZh: "4. 抗刷榜公榜聚合成立",
      dEn: "A public composite or dynamic-variant benchmark sustains rank correlation rho > 0.85 with real enterprise deployment outcomes under multi-benchmark gaming.",
      dZh: "某公开综合榜在多榜联合刷榜压力下，仍与真实企业落地指标（如 PR 合并率/净产值）保持 rho > 0.85。",
      now: "Fails at 2–3 gamed",
      target: "rho > 0.85",
      pctNow: 18,
      pctTarget: 85,
    },
    {
      tEn: "5. End of Zombie Leaderboards",
      tZh: "5. 僵尸榜单绝迹",
      dEn: "After >25% defects are publicly disclosed, labs and startups stop citing the benchmark in launches/fundraising within 30 days and switch to live/workflow evals.",
      dZh: "重大榜单被公开审计出 >25% 坏题后，厂商与创业公司在 30 天内停止将其用于发版与融资宣传，且不再克隆静态 L0–L2 替代。",
      now: "Persistent",
      target: "<30d sunset",
      pctNow: 15,
      pctTarget: 80,
    },
  ];

  const FIGS = {
    fig2: {
      src: "assets/fig2-weakness-prevalence.png",
      en: "Figure 2 (Paper Fig. 3): Prevalence of 12 operational benchmark weaknesses on their native denominators. 11 of 12 exceed 34%; 9 exceed 55%.",
      zh: "图 2（论文 Fig. 3）：12 项操作性缺陷在各自原生分母上的发生率。12 项中有 11 项超过 34%，9 项超过 55%。",
    },
    fig1: {
      src: "assets/fig1-corpus-growth.png",
      en: "Figure 1 (Paper Fig. 2): Annual catalog explosion (3,308 dated records) alongside the 150-day live discovery surge (43,264 unique artifacts; >10,000/month in Oct & Dec 2026).",
      zh: "图 1（论文 Fig. 2）：目录基准按年份爆发式增长（3,308 条带日期记录）及 150 天实时发现流（43,264 条独立记录，2026 年 10 月与 12 月突破月均 1 万条）。",
    },
    fig3: {
      src: "assets/fig3-attention-concentration.png",
      en: "Figure 3 (Paper Fig. 4): Winner-take-all empirical Lorenz curves (Gini 0.960–0.985; top 1% capture 63.8%–73.6%) and GitHub repo maintenance cliff (median span 2.0 days; 0.3% active past 1 year).",
      zh: "图 3（论文 Fig. 4）：极端赢家通吃洛伦兹曲线（基尼系数 0.960–0.985，前 1% 拿走 63.8%–73.6% 关注）与 GitHub 仓库维护悬崖（中位寿命 2.0 天，仅 0.3% 活跃超 1 年）。",
    },
    fig4: {
      src: "assets/fig4-saturation-lifecycle.png",
      en: "Figure 4 (Paper Fig. 5): Saturation by release cohort (12.5% for 2026 → 82.4% for 2024) and the 8-benchmark protocol-repeat audit (0 of 8 near-ceiling raw bests repeat under a fixed protocol).",
      zh: "图 4（论文 Fig. 5）：按发布年份统计的饱和率（2026 年 12.5% → 2024 年 82.4%）与 8 个近满分明星榜的固定协议复现审计（0/8 可复现）。",
    },
    fig5: {
      src: "assets/fig5-inverted-bargain.png",
      en: "Figure 5 [Conceptual / Schematic] (Paper Fig. 1): Marginal cost per trustworthy bit diverging past direct workflow evaluation at t*(S), coupled with the Goodhart–Repression loop.",
      zh: "图 5 [概念示意图]（论文 Fig. 1）：共享公榜的每比特可信信号成本在 t*(S) 处反超直接业务评测，并陷入 Goodhart—压抑循环。",
    },
  };

  function toast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove("show"), 2200);
  }

  function applyLang() {
    const dict = I18N[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (dict[k]) el.textContent = dict[k];
    });
    document.getElementById("langBtn").textContent = lang === "en" ? "中文" : "EN";
    document.getElementById("autopsySearch").placeholder =
      lang === "en"
        ? "Search 3,788 benchmarks (e.g., SWE-Bench Verified, Humanity's Last Exam, Terminal-Bench, ForecastBench)..."
        : "搜索全部 3,788 个 Benchmark（例如 SWE-Bench Verified、Humanity's Last Exam、Terminal-Bench、ForecastBench）...";
    renderGraveyard();
    renderBets();
    if (currentItem) renderDossier(currentItem);
    renderSim();
    const activeFig = document.querySelector(".fig-tab.active");
    if (activeFig) selectFig(activeFig.dataset.fig);
  }

  function renderGraveyard() {
    const g = document.getElementById("graveyardGrid");
    g.innerHTML = GRAVEYARD.map(
      (t) => `
      <article class="tomb">
        <div>
          <div class="tomb-eyebrow">${lang === "en" ? t.eyebrow : t.eyebrowZh}</div>
          <h3>${t.name}</h3>
          <p>${lang === "en" ? t.en : t.zh}</p>
        </div>
        <div class="tomb-foot">
          <span>${t.stat}</span>
          <a href="${t.url}" target="_blank" rel="noopener">${lang === "en" ? "Audit ↗" : "一手审计 ↗"}</a>
        </div>
      </article>`
    ).join("");
  }

  function renderBets() {
    const el = document.getElementById("betList");
    el.innerHTML = BETS.map(
      (b) => `
      <div class="bet-row">
        <div>
          <h4>${lang === "en" ? b.tEn : b.tZh}</h4>
          <p>${lang === "en" ? b.dEn : b.dZh}</p>
        </div>
        <div class="bet-meter">
          <div style="display:flex;justify-content:space-between;">
            <span>2026: <strong>${b.now}</strong></span>
            <span style="color:var(--teal);">2028: <strong>${b.target}</strong></span>
          </div>
          <div class="bar-track">
            <div class="bar-fill" style="width:${b.pctNow}%"></div>
            <div class="bar-target" style="left:${b.pctTarget}%"></div>
          </div>
        </div>
      </div>`
    ).join("");
  }

  function renderResults(q) {
    const query = (q || "").trim().toLowerCase();
    let hits;
    if (!query) {
      hits = autopsyData.slice(0, 40);
    } else {
      const exact = [];
      const partial = [];
      for (const it of autopsyData) {
        const nl = it.n.toLowerCase();
        if (nl.startsWith(query)) exact.push(it);
        else if (nl.includes(query) || (it.sub && it.sub.toLowerCase().includes(query))) partial.push(it);
        if (exact.length + partial.length >= 60) break;
      }
      hits = exact.concat(partial).slice(0, 50);
    }
    const list = document.getElementById("resultsList");
    if (!hits.length) {
      list.innerHTML = `<div style="padding:16px;font-family:var(--mono);font-size:0.82rem;color:var(--ink-muted);">${
        lang === "en" ? "No matching benchmark in 3,788 catalog records." : "在 3,788 条目录记录中未找到匹配项。"
      }</div>`;
      return;
    }
    list.innerHTML = hits
      .map(
        (it, idx) => `
      <div class="res-row ${currentItem && currentItem.n === it.n ? "active" : ""}" data-idx="${idx}">
        <div>
          <div class="res-name">${escapeHtml(it.n)}</div>
          <div class="res-meta">${it.y || "undated"} · ${it.sub || "general"} · ${it.m ? it.m + " models" : "unscored"}</div>
        </div>
        <span class="badge badge-${it.v}">${it.v}</span>
      </div>`
      )
      .join("");
    list.querySelectorAll(".res-row").forEach((row) => {
      row.addEventListener("click", () => {
        const chosen = hits[Number(row.dataset.idx)];
        currentItem = chosen;
        renderResults(document.getElementById("autopsySearch").value);
        renderDossier(chosen);
      });
    });
    if (!currentItem || !hits.some((x) => x.n === currentItem.n)) {
      currentItem = hits[0];
      renderDossier(currentItem);
      const first = list.querySelector(".res-row");
      if (first) first.classList.add("active");
    }
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function renderDossier(it) {
    const card = document.getElementById("dossierCard");
    const stampClass = `badge-${it.v}`;
    const matParts = [
      it.p ? (lang === "en" ? "Paper ✓" : "论文 ✓") : (lang === "en" ? "Paper ✗" : "论文 ✗"),
      it.r ? (lang === "en" ? "Code ✓" : "代码 ✓") : (lang === "en" ? "Code ✗" : "代码 ✗"),
      it.d ? (lang === "en" ? "Data ✓" : "数据 ✓") : (lang === "en" ? "Data ✗" : "数据 ✗"),
    ].join(" · ");
    const topStr = it.top !== undefined ? `${it.top}% (${it.top >= 75 ? (lang === "en" ? "SATURATED" : "已饱和") : `${(100 - it.top).toFixed(1)}% headroom`})` : (lang === "en" ? "No verified 0–100% scale" : "无已验证百分制");
    const modelStr = it.m ? `${it.m} models (${it.sc || 0} scores)` : (lang === "en" ? "0 scored models" : "0 个已评测模型");
    const bfeStr = it.bfe ? `BFE ${it.bfe}` : (lang === "en" ? "Not in model-card BFE set" : "未进入模型卡 BFE 集");

    const alertHtml = it.af
      ? `<div class="audit-alert ${it.v === "SURVIVOR" || it.v === "MEASURE" ? "good" : ""}">
           <strong>${lang === "en" ? "Third-Party Published Report (not our audit or view): " : "第三方公开审计归类（非本站审计，不代表我们的看法）："}${escapeHtml(it.af)}</strong><br>
           ${escapeHtml(it.an || "")}
           ${it.au ? ` <a href="${it.au}" target="_blank" rel="noopener">[Source ↗]</a>` : ""}
         </div>`
      : `<div class="audit-alert ${it.v === "SURVIVOR" ? "good" : ""}">
           <strong>${lang === "en" ? "Catalog Metadata Category (not a rating):" : "目录元数据归类（非评级）："}</strong>
           ${
             it.v === "PAPER-ONLY"
               ? (lang === "en" ? "Paper-only record in benchmarkradar.ai catalog: no linked code repository, no linked dataset, and zero reported scores." : "benchmarkradar.ai 目录中为纯论文记录：无代码仓库、无数据集链接、0 条评测分数。")
               : it.v === "HUSK"
               ? (lang === "en" ? "Verified top score has crossed the 75% saturation line—rank gaps among frontier models shrink into noise." : "已验证最高分突破 75% 饱和线，前沿模型差距进入噪声区间。")
               : it.v === "SURVIVOR"
               ? (lang === "en" ? "Passes basic comparability checks (>=10 models, verified % scale, <75% top score). Still verify raw traces before deployment." : "通过基础可比性检查（>=10模型、已验证百分制、<75%未饱和），但落地前仍需人工抽查 Trace。")
               : (lang === "en" ? "Sparse or unverified public score matrix in benchmarkradar.ai (v0.18.0); inspect primary source and raw traces before relying on scores." : "在 benchmarkradar.ai (v0.18.0) 中分数稀疏或缺少已验证协议；引用前请核查原始出处与 Trace。")
           }
         </div>`;

    card.innerHTML = `
      <div class="dossier-top">
        <div>
          <h3 class="dossier-title">${escapeHtml(it.n)}</h3>
          <div class="dossier-sub">Source: benchmarkradar.ai (${escapeHtml(it.s || "catalog")}) · Year: ${it.y || "unknown"} · ${escapeHtml(it.sub || "general")} · ${escapeHtml(it.int || "single_turn")}</div>
        </div>
        <div class="stamp ${stampClass}">${escapeHtml(it.v)}</div>
      </div>
      <div class="dossier-metrics">
        <div class="dm-box"><div class="dm-k">${lang === "en" ? "Models & Scores" : "模型与分数"}</div><div class="dm-v">${escapeHtml(modelStr)}</div></div>
        <div class="dm-box"><div class="dm-k">${lang === "en" ? "Ceiling / Headroom" : "最高分 / 剩余空间"}</div><div class="dm-v">${escapeHtml(topStr)}</div></div>
        <div class="dm-box"><div class="dm-k">${lang === "en" ? "Materials & BFE" : "材料与 BFE 层级"}</div><div class="dm-v" style="font-size:0.86rem;">${escapeHtml(matParts)}<br><span style="color:var(--blue)">${escapeHtml(bfeStr)}</span></div></div>
      </div>
      ${alertHtml}
      <div class="dossier-actions">
        <button class="btn btn-sm btn-primary" id="dlAutopsyCard" type="button">${lang === "en" ? "Download Share Card (PNG)" : "下载尸检分享图 (PNG)"}</button>
        <button class="btn btn-sm" id="cpAutopsyPost" type="button">${lang === "en" ? "Copy Post for X" : "复制分享文案"}</button>
        <a class="btn btn-sm" href="https://benchmarkradar.ai/?q=${encodeURIComponent(it.n)}" target="_blank" rel="noopener">${lang === "en" ? "Inspect on benchmarkradar.ai ↗" : "去 benchmarkradar.ai 查全量 ↗"}</a>
      </div>
      <div class="dossier-disclaimer">${
        lang === "en"
          ? "Notice: External audits and ratings surfaced here are not our audits and do not represent our views. We do not rate benchmarks—we only categorize published third-party ratings and catalog metadata."
          : "声明：此处展示的外部审计与评级并非我们的审计，也不代表我们的看法。我们不负责对任何榜单评级，只负责归类与索引既有公开评级及目录元数据。"
      }</div>`;

    document.getElementById("dlAutopsyCard").addEventListener("click", () => downloadAutopsyPng(it));
    document.getElementById("cpAutopsyPost").addEventListener("click", () => {
      const txt = `Benchmark Autopsy — ${it.n} [${it.v}]\n• Models: ${it.m || 0} | Top score: ${it.top !== undefined ? it.top + "%" : "unverified"} | Materials: paper=${it.p ? "yes" : "no"}, code=${it.r ? "yes" : "no"}, data=${it.d ? "yes" : "no"}\n${it.af ? "• Audit: " + it.af + "\n" : ""}Check any of 3,788 AI benchmarks: https://bigbenchtheory.com/#autopsy`;
      navigator.clipboard.writeText(txt).then(() => toast(lang === "en" ? "Copied share post!" : "已复制分享文案！"));
    });
  }

  function downloadAutopsyPng(it) {
    const cv = document.createElement("canvas");
    cv.width = 1200;
    cv.height = 630;
    const ctx = cv.getContext("2d");
    ctx.fillStyle = "#faf7f2";
    ctx.fillRect(0, 0, 1200, 630);
    ctx.strokeStyle = "#141413";
    ctx.lineWidth = 6;
    ctx.strokeRect(24, 24, 1152, 582);

    ctx.fillStyle = "#c42b1c";
    ctx.font = "bold 20px monospace";
    ctx.fillText("BIG BENCH THEORY · THIRD-PARTY AUDIT & METADATA CATEGORY INDEX", 62, 78);

    ctx.fillStyle = "#141413";
    ctx.font = "bold 54px Georgia, serif";
    ctx.fillText(it.n.slice(0, 32), 62, 156);

    // Stamp
    ctx.save();
    ctx.translate(970, 125);
    ctx.rotate(-0.08);
    ctx.strokeStyle = it.v === "SURVIVOR" ? "#0f766e" : "#c42b1c";
    ctx.lineWidth = 5;
    ctx.strokeRect(-125, -36, 250, 72);
    ctx.fillStyle = it.v === "SURVIVOR" ? "#0f766e" : "#c42b1c";
    ctx.font = "bold 34px monospace";
    ctx.textAlign = "center";
    ctx.fillText(it.v, 0, 12);
    ctx.restore();

    ctx.fillStyle = "#52504a";
    ctx.font = "24px monospace";
    ctx.fillText(`Source: benchmarkradar.ai (${it.s || "catalog"})  |  Year: ${it.y || "unknown"}  |  Domain: ${it.sub || "general"}  |  ${it.bfe ? "BFE " + it.bfe : "BFE n/a"}`, 62, 212);

    const boxes = [
      ["MODELS SCORED", it.m ? String(it.m) : "0"],
      ["TOP VERIFIED %", it.top !== undefined ? it.top + "%" : "Unverified"],
      ["CODE / DATA", `${it.r ? "Code ✓" : "Code ✗"}  /  ${it.d ? "Data ✓" : "Data ✗"}`],
    ];
    boxes.forEach(([k, v], i) => {
      const bx = 62 + i * 366;
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(bx, 255, 344, 120);
      ctx.strokeStyle = "#d9d2c5";
      ctx.lineWidth = 2;
      ctx.strokeRect(bx, 255, 344, 120);
      ctx.fillStyle = "#52504a";
      ctx.font = "bold 18px monospace";
      ctx.fillText(k, bx + 20, 294);
      ctx.fillStyle = "#141413";
      ctx.font = "bold 34px sans-serif";
      ctx.fillText(v, bx + 20, 348);
    });

    ctx.fillStyle = "#141413";
    ctx.font = "23px sans-serif";
    const note = it.af
      ? `Third-party report (${it.af}): ${it.an || ""}`
      : "Catalog metadata category via benchmarkradar.ai (v0.18.0) — not a rating; inspect primary source & raw traces.";
    wrapText(ctx, note, 62, 424, 1076, 32, 3);

    ctx.fillStyle = "#52504a";
    ctx.font = "17px sans-serif";
    ctx.fillText("Notice: Not our audit and does not represent our views. We do not rate benchmarks—we only categorize published ratings.", 62, 540);

    ctx.fillStyle = "#1a5ca8";
    ctx.font = "bold 21px monospace";
    ctx.fillText("bigbenchtheory.com  ·  Wu, Liu, Xu (2026)  ·  Source: benchmarkradar.ai", 62, 578);

    const a = document.createElement("a");
    a.download = `autopsy-${it.n.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.png`;
    a.href = cv.toDataURL("image/png");
    a.click();
    toast(lang === "en" ? "Downloaded PNG share card!" : "已下载 PNG 尸检卡片！");
  }

  function wrapText(ctx, text, x, y, maxW, lh, maxLines) {
    const words = text.split(/\s+/);
    let line = "";
    let lines = 0;
    for (const w of words) {
      const test = line ? line + " " + w : w;
      if (ctx.measureText(test).width > maxW && line) {
        ctx.fillText(line, x, y + lines * lh);
        lines++;
        line = w;
        if (lines >= maxLines - 1) break;
      } else {
        line = test;
      }
    }
    if (line && lines < maxLines) ctx.fillText(line, x, y + lines * lh);
  }

  /* Goodhart Cost-Inversion Simulator */
  function renderSim() {
    const S = parseFloat(document.getElementById("slS").value);
    const d = parseFloat(document.getElementById("slD").value) / 100.0;
    const cRun = parseFloat(document.getElementById("slC").value);

    document.getElementById("valS").textContent = S.toFixed(1);
    document.getElementById("valD").textContent = Math.round(d * 100) + "%";
    document.getElementById("valC").textContent = "$" + Math.round(cRun);

    const lambda0 = 0.045; // organic monthly decay (~15.4 mo baseline)
    const gamma = 0.086;
    const rate = lambda0 + gamma * S;
    const halfLife = Math.log(2) / rate;

    // Stylized normalized cost-per-bit ratio vs direct workflow eval = 1.0
    const baseRatio = ((0.18 + 0.0022 * cRun + 0.09 * S) / Math.max(0.15, 1 - d));
    const tStar = baseRatio >= 1.0 ? 0.0 : Math.log(1.0 / baseRatio) / rate;

    document.getElementById("outHL").textContent = `${halfLife.toFixed(1)} mo`;
    document.getElementById("outTstar").textContent = tStar <= 0.1 ? (lang === "en" ? "Day 0" : "第 0 天") : `${tStar.toFixed(1)} mo`;

    const alertEl = document.getElementById("simAlert");
    if (halfLife < 6.0) {
      alertEl.className = "sim-alert";
      alertEl.textContent =
        lang === "en"
          ? `BUILD-VS-DECAY INVERSION: Half-life (${halfLife.toFixed(1)} mo) < typical 6–12 mo build time.`
          : `构建-衰变反转警报：半衰期 (${halfLife.toFixed(1)} 月) 已短于 6–12 个月的制榜周期！`;
    } else {
      alertEl.className = "sim-alert ok";
      alertEl.textContent =
        lang === "en"
          ? `Low-stakes regime: proxy remains cheaper than direct eval until month ${tStar.toFixed(1)}.`
          : `低赌注区间：共享榜在第 ${tStar.toFixed(1)} 个月前仍比直接评测便宜。`;
    }

    const svg = document.getElementById("simSvg");
    const W = 620, H = 310, L = 58, R = 24, T = 26, B = 44;
    const pw = W - L - R, ph = H - T - B;
    const tMax = 24.0, yMax = 3.0;
    const xOf = (t) => L + (t / tMax) * pw;
    const yOf = (y) => T + ph - (Math.min(yMax, y) / yMax) * ph;

    let pts = [];
    for (let i = 0; i <= 96; i++) {
      const t = (i / 96) * tMax;
      const k = baseRatio * Math.exp(rate * t);
      if (k <= yMax) pts.push(`${xOf(t).toFixed(1)},${yOf(k).toFixed(1)}`);
    }
    const tx = xOf(Math.min(tMax, tStar));
    const yDir = yOf(1.0);

    svg.innerHTML = `
      <rect x="${tx.toFixed(1)}" y="${T}" width="${Math.max(0, L + pw - tx).toFixed(1)}" height="${ph}" fill="#fdf0ee" />
      ${[0, 1, 2, 3].map((v) => `<line x1="${L}" y1="${yOf(v)}" x2="${L + pw}" y2="${yOf(v)}" stroke="#e3ddd2" stroke-dasharray="4 4"/>
        <text x="${L - 8}" y="${yOf(v) + 4}" text-anchor="end" font-family="monospace" font-size="11" fill="#52504a">${v.toFixed(0)}x</text>`).join("")}
      ${[0, 6, 12, 18, 24].map((t) => `<line x1="${xOf(t)}" y1="${T}" x2="${xOf(t)}" y2="${T + ph}" stroke="#ebe5da" stroke-dasharray="3 3"/>
        <text x="${xOf(t)}" y="${T + ph + 18}" text-anchor="middle" font-family="monospace" font-size="11" fill="#52504a">${t}m</text>`).join("")}
      <line x1="${L}" y1="${T + ph}" x2="${L + pw}" y2="${T + ph}" stroke="#141413" stroke-width="1.5"/>
      <line x1="${L}" y1="${T}" x2="${L}" y2="${T + ph}" stroke="#141413" stroke-width="1.5"/>
      <line x1="${L}" y1="${yDir}" x2="${L + pw}" y2="${yDir}" stroke="#0f766e" stroke-width="2.2" stroke-dasharray="7 5"/>
      <text x="${L + 8}" y="${yDir - 8}" font-family="sans-serif" font-size="12" font-weight="600" fill="#0f766e">${lang === "en" ? "Direct private workflow eval (1.0x baseline, γ ≈ 0)" : "直接私有业务评测 (1.0x 基准, γ ≈ 0)"}</text>
      <polyline points="${pts.join(" ")}" fill="none" stroke="#c42b1c" stroke-width="3"/>
      ${tStar <= tMax ? `<line x1="${tx.toFixed(1)}" y1="${yDir}" x2="${tx.toFixed(1)}" y2="${T + ph}" stroke="#141413" stroke-dasharray="3 3"/>
        <circle cx="${tx.toFixed(1)}" cy="${yDir}" r="5.5" fill="#141413"/>
        <text x="${Math.min(L + pw - 50, tx + 8).toFixed(1)}" y="${T + 20}" font-family="monospace" font-size="12" font-weight="700" fill="#c42b1c">${lang === "en" ? "BARGAIN INVERTED" : "性价比反转区"}</text>` : ""}
      <text x="${L + pw / 2}" y="${H - 6}" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#141413">${lang === "en" ? "Months since benchmark release (t)" : "榜单发布后的月数 (t)"}</text>
      <text x="16" y="${T + ph / 2}" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#141413" transform="rotate(-90 16 ${T + ph / 2})">${lang === "en" ? "Cost per trustworthy bit (rel.)" : "每比特可信信号成本 (相对值)"}</text>
    `;
  }

  /* 7-Field Evaluation Receipt */
  function getReceiptValues() {
    return {
      model: document.getElementById("rModel").value.trim() || "Unnamed Model",
      bench: document.getElementById("rBench").value.trim() || "Unnamed Benchmark",
      bfe: document.getElementById("rBfe").value,
      proto: document.getElementById("rProto").value.trim() || "UNDISCLOSED",
      date: document.getElementById("rDate").value.trim() || "UNDISCLOSED",
      audit: document.getElementById("rAudit").value.trim() || "UNAUDITED",
      ci: document.getElementById("rCI").value.trim() || "NONE",
      cost: document.getElementById("rCost").value.trim() || "UNDISCLOSED",
      trace: document.getElementById("rTrace").value.trim() || "NONE",
    };
  }

  function renderReceipt() {
    const v = getReceiptValues();
    const el = document.getElementById("receiptPreview");
    const redFlags = [v.bfe, v.proto, v.date, v.audit, v.ci, v.cost, v.trace].filter((s) => /UNDISCLOSED|NONE|UNAUDITED/i.test(s)).length;
    el.innerHTML = `
      <div class="thermal-head">
        <strong>*** EVALUATION RECEIPT ***</strong><br>
        <span>BIGBENCHTHEORY.COM · 7-FIELD STANDARD</span><br>
        <span style="color:${redFlags ? "var(--red)" : "var(--teal)"};font-weight:700;">
          ${redFlags ? `WARNING: ${redFlags} UNDISCLOSED FIELD(S)` : "VERIFIED 7/7 RECEIPT COMPLETE"}
        </span>
      </div>
      <div class="thermal-row"><span>MODEL</span><span>${escapeHtml(v.model)}</span></div>
      <div class="thermal-row"><span>RESULT</span><span>${escapeHtml(v.bench)}</span></div>
      <div style="border-top:1px dashed var(--rule);margin:8px 0;"></div>
      <div class="thermal-row"><span>1. BFE CEILING</span><span>${escapeHtml(v.bfe)}</span></div>
      <div class="thermal-row"><span>2. PROTOCOL</span><span>${escapeHtml(v.proto)}</span></div>
      <div class="thermal-row"><span>3. RUN DATE</span><span>${escapeHtml(v.date)}</span></div>
      <div class="thermal-row"><span>4. AUDIT/SPEC</span><span>${escapeHtml(v.audit)}</span></div>
      <div class="thermal-row"><span>5. UNCERTAINTY</span><span>${escapeHtml(v.ci)}</span></div>
      <div class="thermal-row"><span>6. COST DENOM</span><span>${escapeHtml(v.cost)}</span></div>
      <div class="thermal-row"><span>7. TRACES/COI</span><span>${escapeHtml(v.trace)}</span></div>
      <div class="thermal-foot">
        DON'T TRUST NAKED PERCENTAGES · PULL THE TRACES<br>
        Generated at https://bigbenchtheory.com/#receipt
      </div>`;
  }

  function downloadReceiptPng() {
    const v = getReceiptValues();
    const cv = document.createElement("canvas");
    cv.width = 760;
    cv.height = 680;
    const ctx = cv.getContext("2d");
    ctx.fillStyle = "#faf7f2";
    ctx.fillRect(0, 0, 760, 680);
    ctx.fillStyle = "#141413";
    ctx.fillRect(54, 44, 668, 600);
    ctx.fillStyle = "#fffdf8";
    ctx.fillRect(44, 34, 668, 600);
    ctx.strokeStyle = "#141413";
    ctx.lineWidth = 3;
    ctx.strokeRect(44, 34, 668, 600);

    ctx.fillStyle = "#141413";
    ctx.textAlign = "center";
    ctx.font = "bold 24px monospace";
    ctx.fillText("*** 7-FIELD EVALUATION RECEIPT ***", 378, 86);
    ctx.font = "16px monospace";
    ctx.fillStyle = "#52504a";
    ctx.fillText("BIGBENCHTHEORY.COM · ANTI-GOODHART REPORTING STANDARD", 378, 114);

    ctx.textAlign = "left";
    const rows = [
      ["MODEL", v.model],
      ["RESULT", v.bench],
      ["1. BFE CEILING", v.bfe],
      ["2. PROTOCOL", v.proto],
      ["3. RUN DATE", v.date],
      ["4. AUDIT/SPEC", v.audit],
      ["5. UNCERTAINTY", v.ci],
      ["6. COST DENOM", v.cost],
      ["7. TRACES/COI", v.trace],
    ];
    let y = 166;
    rows.forEach(([k, val], idx) => {
      if (idx === 2) {
        ctx.strokeStyle = "#d9d2c5";
        ctx.setLineDash([6, 6]);
        ctx.beginPath();
        ctx.moveTo(74, y - 24);
        ctx.lineTo(682, y - 24);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      ctx.fillStyle = "#52504a";
      ctx.font = "bold 16px monospace";
      ctx.fillText(k, 74, y);
      ctx.fillStyle = /UNDISCLOSED|NONE|UNAUDITED/i.test(val) ? "#c42b1c" : "#141413";
      ctx.font = "bold 16px monospace";
      ctx.fillText(val.slice(0, 44), 240, y);
      y += 46;
    });

    ctx.textAlign = "center";
    ctx.fillStyle = "#1a5ca8";
    ctx.font = "bold 16px monospace";
    ctx.fillText("DON'T TRUST NAKED PERCENTAGES · PULL THE TRACES", 378, 604);

    const a = document.createElement("a");
    a.download = `eval-receipt-${v.model.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.png`;
    a.href = cv.toDataURL("image/png");
    a.click();
    toast(lang === "en" ? "Downloaded PNG receipt!" : "已下载 PNG 评测小票！");
  }

  function selectFig(key) {
    const f = FIGS[key];
    if (!f) return;
    document.querySelectorAll(".fig-tab").forEach((b) => b.classList.toggle("active", b.dataset.fig === key));
    document.getElementById("figImg").src = f.src;
    document.getElementById("figCap").textContent = lang === "en" ? f.en : f.zh;
  }

  async function init() {
    renderGraveyard();
    renderBets();
    renderSim();
    renderReceipt();
    selectFig("fig2");

    try {
      const resp = await fetch("data/autopsy-index.json");
      autopsyData = await resp.json();
      renderResults("");
    } catch (e) {
      document.getElementById("dossierCard").innerHTML = `<p style="color:var(--red);">Could not load data/autopsy-index.json. Serve via HTTP (e.g. python3 -m http.server).</p>`;
    }

    document.getElementById("langBtn").addEventListener("click", () => {
      lang = lang === "en" ? "zh" : "en";
      applyLang();
    });

    document.getElementById("autopsySearch").addEventListener("input", (e) => renderResults(e.target.value));
    document.querySelectorAll(".pill").forEach((p) => {
      p.addEventListener("click", () => {
        const inp = document.getElementById("autopsySearch");
        inp.value = p.dataset.q;
        renderResults(p.dataset.q);
      });
    });
    document.getElementById("randomBtn").addEventListener("click", () => {
      if (!autopsyData.length) return;
      const pick = autopsyData[Math.floor(Math.random() * autopsyData.length)];
      currentItem = pick;
      document.getElementById("autopsySearch").value = pick.n;
      renderResults(pick.n);
    });

    ["slS", "slD", "slC"].forEach((id) => document.getElementById(id).addEventListener("input", renderSim));
    ["rModel", "rBench", "rBfe", "rProto", "rDate", "rAudit", "rCI", "rCost", "rTrace"].forEach((id) =>
      document.getElementById(id).addEventListener("input", renderReceipt)
    );
    document.getElementById("presetHonest").addEventListener("click", () => {
      document.getElementById("rModel").value = "Acme-Coder-v2";
      document.getElementById("rBench").value = "Private-PR-Eval: 64.0% (32/50)";
      document.getElementById("rBfe").value = "L3 (Real repo coding, unit tests)";
      document.getElementById("rProto").value = "harbor@v2.4 | cap=30 turns | pass@1";
      document.getElementById("rDate").value = "2026-12-27";
      document.getElementById("rAudit").value = "Evaluator spec; 0/50 broken (audited)";
      document.getElementById("rCI").value = "95% Wilson CI [50.1%, 75.9%]";
      document.getElementById("rCost").value = "$1.42 / task | 4.8 min wall-clock";
      document.getElementById("rTrace").value = "https://example.org/traces/run-42 | No vendor COI";
      renderReceipt();
    });
    document.getElementById("presetHype").addEventListener("click", () => {
      document.getElementById("rModel").value = "HyperAGI-9-Ultra-Max";
      document.getElementById("rBench").value = "Public-Coding-Pro: 96.4% (SOTA!)";
      document.getElementById("rBfe").value = "UNDISCLOSED (Red Flag)";
      document.getElementById("rProto").value = "UNDISCLOSED (custom harness, best-of-16)";
      document.getElementById("rDate").value = "UNDISCLOSED (model release date)";
      document.getElementById("rAudit").value = "UNAUDITED (~30% known broken items)";
      document.getElementById("rCI").value = "NONE (point estimate only)";
      document.getElementById("rCost").value = "UNDISCLOSED ($234/task omitted)";
      document.getElementById("rTrace").value = "NONE (private; vendor sells training data)";
      renderReceipt();
    });

    document.getElementById("downloadReceiptPng").addEventListener("click", downloadReceiptPng);
    document.getElementById("copyReceiptMd").addEventListener("click", () => {
      const v = getReceiptValues();
      const md = [
        `### 7-Field Evaluation Receipt (${v.model})`,
        `| Field | Value |`,
        `| :--- | :--- |`,
        `| **Result** | ${v.bench} |`,
        `| **1. BFE Ceiling** | ${v.bfe} |`,
        `| **2. Locked Protocol** | ${v.proto} |`,
        `| **3. Actual Run Date** | ${v.date} |`,
        `| **4. Audit & Spec** | ${v.audit} |`,
        `| **5. Uncertainty CI** | ${v.ci} |`,
        `| **6. Cost Denominator** | ${v.cost} |`,
        `| **7. Traces & COI** | ${v.trace} |`,
        `_Standard: [bigbenchtheory.com](https://bigbenchtheory.com/#receipt)_`,
      ].join("\n");
      navigator.clipboard.writeText(md).then(() => toast(lang === "en" ? "Copied Markdown receipt!" : "已复制 Markdown 评测小票！"));
    });

    document.querySelectorAll(".fig-tab").forEach((btn) =>
      btn.addEventListener("click", () => selectFig(btn.dataset.fig))
    );

    const copyBib = () => {
      navigator.clipboard
        .writeText(document.getElementById("bibBlock").textContent)
        .then(() => toast(lang === "en" ? "Copied BibTeX!" : "已复制 BibTeX！"));
    };
    document.getElementById("copyBibTop").addEventListener("click", copyBib);
    document.getElementById("copyBibFoot").addEventListener("click", copyBib);

    document.getElementById("copyPressKit").addEventListener("click", () => {
      const fact = [
        "BIG BENCH THEORY — PRESS FACT SHEET (https://bigbenchtheory.com)",
        "Authors: Koutian Wu (benchmarkradar.ai), Weihao Liu (University of Michigan), Jiajun Xu (MedArise, Inc.)",
        "Press Contact: Koutian Wu <k@benchmark-radar.org>",
        "",
        "Key Verified Findings (Source: benchmarkradar.ai, v0.18.0 & 150-day live snapshots through 2026-12-26):",
        "• 43,264 unique AI benchmark/eval/dataset artifacts (79,036 obs.); 99.8% single-source; >10,000/month in Oct & Dec 2026.",
        "• Material-indexing catalogs (n=2,908): 55.6% lack code, 86.0% lack datasets, 61.2% of Claire Radar papers are paper-only.",
        "• GitHub repo health (n=1,335; 1,261 dated): 10.0% dead 404 or placeholder shells, 34.6% one-day repos, 83.5% stop updating within 30 days (median 2.0 days).",
        "• Attention inequality: Gini 0.985 for discovery stars (top 1% capture 73.6%; 69.5% have zero stars).",
        "• Score catalogs (n=1,238): 83.8% cover <10 models, 47.6% of verified-% boards >=75% saturated, only 15 (1.2%) pass 4 basic comparability checks.",
        "• Frontier model-card scores (2,943 rows, 157 boards): 68.1% of (instrument, protocol) strata are singletons; 0 of 8 near-ceiling headline bests repeat under a fixed protocol.",
      ].join("\n");
      navigator.clipboard.writeText(fact).then(() => toast(lang === "en" ? "Copied Press Fact Sheet!" : "已复制媒体通稿核心数据！"));
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
