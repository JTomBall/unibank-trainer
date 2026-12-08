(() => {
  'use strict';

  // ==========================================================
  // 0. Built-in Public Demo Pack (Zero third-party copyrighted data)
  // ==========================================================
  const DEMO_PACK = {
    schemaVersion: 1,
    id: '__demo__',
    isDemo: true,
    name: 'UniBank 演示示例题库',
    shortBadge: 'DEMO',
    version: '1.0',
    description: '内置 3 道原创演示题用于体验系统功能（随机模考、LaTeX 公式、讲义笔记）。请点击右上角「📦 题库管理 / 导入」导入你自己的 .zip / .json 数据包。',
    domains: [
      { id: 'math', label: '数学基础', short: '数学', color: '#2563eb' },
      { id: 'logic', label: '逻辑与概念', short: '逻辑', color: '#7c3aed' }
    ],
    examConfig: {
      title: '演示随机小测（数学1 + 逻辑1）',
      durationMin: 15,
      pointsPerQuestion: 50,
      maxScore: 100,
      sections: [
        { domain: 'math', label: '数学基础', count: 1 },
        { domain: 'logic', label: '逻辑与概念', count: 1 }
      ],
      presets: [],
      grades: [
        { min: 90, rank: 'S', color: '#7c3aed', range: '90–100 分', correctHint: '全对', desc: '满分掌握' },
        { min: 50, rank: 'B', color: '#059669', range: '50–89 分',  correctHint: '答对 1 题', desc: '基本掌握' },
        { min: 0,  rank: 'D', color: '#475569', range: '0–49 分',   correctHint: '0 题', desc: '继续加油' }
      ]
    },
    notesTitle: '📘 使用指南',
    notes: [
      {
        title: '1. 如何导入你的专属题库包（.zip / .json）',
        content: '点击页面右上角「📦 题库管理 / 导入」，选择从网盘（如 MEGA / iCloud / OneDrive）下载到本设备的 .zip 或 .json 题库包。\n\n导入后，全部题目、模考规则与配图都会永久保存在当前浏览器的 IndexedDB 离线存储中，之后断网也能秒开刷题，无需重复下载。'
      },
      {
        title: '2. 多终端如何同步错题与模考记录',
        content: '在「📦 题库管理 / 导入」弹窗底部点击「⬇ 导出全部进度 (.json)」，把生成的极小 JSON 文件存到你的云盘。\n\n在手机、iPad 或另一台电脑上点「⬆ 导入并合并进度 (.json)」，即可把错题本、收藏夹和模考成绩合并同步。'
      }
    ],
    questions: [
      {
        id: 'demo_q1',
        source: '内置示例',
        domain: 'math',
        subject: '数学基础',
        chapter: '1. 微积分基础',
        qType: 'mcq',
        title: '导数与函数极值（LaTeX 渲染演示）',
        stem: '已知函数 $f(x) = x^2 - 4x + 7$，则该函数取得最小值时的 $x$ 值为：',
        choices: ['$x = 0$', '$x = 1$', '$x = 2$', '$x = 4$'],
        answerIndex: 2,
        answerText: '(3)',
        explanation: '求一阶导数令其为零：\n$$f\'(x) = 2x - 4 = 0 \\implies x = 2$$\n二阶导数 $f\'\'(x) = 2 > 0$，故在 $x = 2$ 处取得极小值 $f(2) = 3$。',
        images: [],
        answerImages: [],
        hasLatex: true
      },
      {
        id: 'demo_q2',
        source: '内置示例',
        domain: 'logic',
        subject: '逻辑与概念',
        chapter: '2. 系统特性',
        qType: 'mcq',
        title: '数据包驱动规则（架构演示）',
        stem: '在 UniBank 通用题库系统中，考试科目、抽题配额、考试时长与评级标准由哪里决定？',
        choices: [
          '硬编码在网页里，无法修改',
          '由每个题库包内部的 pack.json 自主声明，切换题库自动生效',
          '必须连接远程数据库才能读取',
          '只能支持 100 分制，不能自定义 500 分制'
        ],
        answerIndex: 1,
        answerText: '(2)',
        explanation: 'UniBank 采用规则内嵌数据包的设计：导入 ERE 数据包即自动启用「微25+宏25 · 90分钟 · 500分 S–D 评级」，导入其他学科包则自动切换为该学科自己的规则。',
        images: [],
        answerImages: [],
        hasLatex: false
      },
      {
        id: 'demo_q3',
        source: '内置示例',
        domain: 'math',
        subject: '数学基础',
        chapter: '1. 微积分基础',
        qType: 'essay',
        title: '定积分计算（主观自评题演示）',
        stem: '计算定积分：\n$$\\int_0^1 (3x^2 + 2x)\\,dx$$',
        choices: [],
        answerIndex: null,
        answerText: '2',
        explanation: '原函数为 $F(x) = x^3 + x^2$，代入上下限：\n$$F(1) - F(0) = (1 + 1) - 0 = 2$$',
        images: [],
        answerImages: [],
        hasLatex: true
      }
    ]
  };

  const TEMPLATE_SCHEMA = {
    schemaVersion: 1,
    id: 'my-custom-pack',
    name: '自定义题库名称',
    shortBadge: 'MY',
    version: '1.0.0',
    description: '一句话描述题库内容',
    domains: [
      { id: 'part1', label: '科目一', short: '科目一', color: '#2563eb' },
      { id: 'part2', label: '科目二', short: '科目二', color: '#7c3aed' }
    ],
    examConfig: {
      title: '全真随机模考',
      durationMin: 60,
      pointsPerQuestion: 5,
      maxScore: 100,
      sections: [
        { domain: 'part1', label: '科目一', count: 10 },
        { domain: 'part2', label: '科目二', count: 10 }
      ],
      presets: [],
      grades: [
        { min: 90, rank: 'S', color: '#7c3aed', range: '90–100 分', correctHint: '18–20 题', desc: '优秀' },
        { min: 60, rank: 'B', color: '#059669', range: '60–89 分',  correctHint: '12–17 题', desc: '合格' },
        { min: 0,  rank: 'D', color: '#475569', range: '0–59 分',   correctHint: '0–11 题', desc: '待巩固' }
      ]
    },
    notesTitle: '📘 讲义笔记',
    notes: [{ title: '第 1 节 示例笔记', content: '这里支持 $LaTeX$ 公式与长文本。' }],
    questions: [
      {
        id: 'q_001',
        source: '第一章',
        domain: 'part1',
        subject: '科目一',
        chapter: '1.1 节',
        qType: 'mcq',
        title: '示例单选第 1 题',
        stem: '题干正文…',
        choices: ['选项 1', '选项 2', '选项 3', '选项 4'],
        answerIndex: 0,
        answerText: '(1)',
        explanation: '解析正文…',
        images: [],
        answerImages: [],
        hasLatex: false
      }
    ]
  };

  // ==========================================================
  // 1. IndexedDB Storage for Multi-Pack Data + Image Blobs
  // ==========================================================
  const DB_NAME = 'unibank_db_v1';
  const DB_VER = 1;
  let dbPromise = null;

  function openDB() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, DB_VER);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains('packs')) {
          db.createObjectStore('packs', { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains('assets')) {
          db.createObjectStore('assets', { keyPath: 'key' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    return dbPromise;
  }

  async function idbGetAllPacks() {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction('packs', 'readonly');
      const req = tx.objectStore('packs').getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
  }

  async function idbGetPack(id) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction('packs', 'readonly');
      const req = tx.objectStore('packs').get(id);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
  }

  async function idbPutPack(packObj) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction('packs', 'readwrite');
      tx.objectStore('packs').put(packObj);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  async function idbPutAssetsBatch(packId, entries) {
    if (!entries.length) return;
    const db = await openDB();
    const CHUNK = 40;
    for (let i = 0; i < entries.length; i += CHUNK) {
      const slice = entries.slice(i, i + CHUNK);
      await new Promise((resolve, reject) => {
        const tx = db.transaction('assets', 'readwrite');
        const store = tx.objectStore('assets');
        for (const item of slice) {
          store.put({ key: `${packId}::${item.path}`, packId, path: item.path, blob: item.blob });
        }
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
    }
  }

  async function idbGetAssetBlob(packId, relPath) {
    const db = await openDB();
    const clean = relPath.replace(/^\.\//, '').replace(/\\/g, '/');
    return new Promise((resolve, reject) => {
      const tx = db.transaction('assets', 'readonly');
      const req = tx.objectStore('assets').get(`${packId}::${clean}`);
      req.onsuccess = () => resolve(req.result ? req.result.blob : null);
      req.onerror = () => reject(req.error);
    });
  }

  async function idbDeletePackAndAssets(packId) {
    const db = await openDB();
    // Delete pack record
    await new Promise((resolve, reject) => {
      const tx = db.transaction('packs', 'readwrite');
      tx.objectStore('packs').delete(packId);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    // Delete all assets belonging to packId
    await new Promise((resolve, reject) => {
      const tx = db.transaction('assets', 'readwrite');
      const store = tx.objectStore('assets');
      const range = IDBKeyRange.bound(`${packId}::`, `${packId}::\uffff`);
      const req = store.openCursor(range);
      req.onsuccess = (e) => {
        const cursor = e.target.result;
        if (cursor) {
          cursor.delete();
          cursor.continue();
        }
      };
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  // ==========================================================
  // 2. LocalStorage Per-Pack Progress + Theme + Active Pack
  // ==========================================================
  const STORE_KEY = 'unibank_state_v1';
  function loadRootState() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORE_KEY) || '{}');
      const sysDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
      return {
        theme: raw.theme || (sysDark ? 'dark' : 'light'),
        activePackId: raw.activePackId || '',
        byPack: raw.byPack || {},
        packUrls: raw.packUrls || {}
      };
    } catch {
      return { theme: 'light', activePackId: '', byPack: {}, packUrls: {} };
    }
  }
  const rootState = loadRootState();
  function saveRootState() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(rootState)); } catch {}
  }

  function getPackProgress(packId) {
    if (!rootState.byPack[packId]) {
      rootState.byPack[packId] = { mistakes: {}, favs: {}, done: {}, history: [] };
    }
    const p = rootState.byPack[packId];
    p.mistakes = p.mistakes || {};
    p.favs = p.favs || {};
    p.done = p.done || {};
    p.history = p.history || [];
    return p;
  }

  // ==========================================================
  // 3. Pack Normalization (Rule-Driven with Safe Defaults)
  // ==========================================================
  const PALETTE = ['#2563eb', '#7c3aed', '#0d9488', '#d97706', '#db2777', '#0284c7', '#059669'];

  function normalizePack(raw) {
    if (!raw || !Array.isArray(raw.questions)) {
      throw new Error('数据包格式无效：缺少 questions 数组');
    }
    const id = String(raw.id || ('pack_' + Date.now())).trim();
    const name = String(raw.name || '未命名题库包').trim();
    const shortBadge = String(raw.shortBadge || name.slice(0, 4).toUpperCase());
    const version = String(raw.version || '1.0');
    const description = String(raw.description || '');
    const questions = raw.questions;
    const notes = Array.isArray(raw.notes) ? raw.notes : (Array.isArray(raw.macroNotes) ? raw.macroNotes : []);
    const notesTitle = String(raw.notesTitle || '📘 讲义笔记');

    // Domains: use declared domains or auto-infer from questions
    let domains = Array.isArray(raw.domains) && raw.domains.length ? raw.domains.map((d, i) => ({
      id: String(d.id),
      label: String(d.label || d.id),
      short: String(d.short || d.label || d.id),
      color: d.color || PALETTE[i % PALETTE.length]
    })) : [];
    const domSet = new Set(domains.map(d => d.id));
    for (const q of questions) {
      const did = String(q.domain || 'general');
      if (!domSet.has(did)) {
        domSet.add(did);
        domains.push({ id: did, label: q.subject || did, short: q.subject || did, color: PALETTE[domains.length % PALETTE.length] });
      }
    }

    // Exam config: use declared examConfig or auto-build generic defaults
    const autoCount = questions.filter(q => (q.qType === 'mcq' || q.qType === 'tf') && q.answerIndex != null).length;
    const ec = raw.examConfig || {};
    let sections = Array.isArray(ec.sections) && ec.sections.length ? ec.sections.map(s => ({
      domain: String(s.domain),
      label: String(s.label || (domains.find(d => d.id === s.domain)?.label) || s.domain),
      count: Math.max(1, Number(s.count) || 10)
    })) : [{ domain: 'all', label: '综合抽题', count: Math.min(20, Math.max(1, autoCount)) }];

    const totalExamQ = sections.reduce((acc, s) => acc + s.count, 0);
    const pointsPerQuestion = Number(ec.pointsPerQuestion) || (totalExamQ ? Math.round(100 / totalExamQ) || 1 : 10);
    const maxScore = Number(ec.maxScore) || (totalExamQ * pointsPerQuestion);
    const durationMin = Number(ec.durationMin) || Math.max(15, Math.round(totalExamQ * 1.5));

    const defaultGrades = [
      { min: Math.round(maxScore * 0.85), rank: 'S',  color: '#7c3aed', range: `${Math.round(maxScore * 0.85)} 分以上`, correctHint: '85%+', desc: '优秀' },
      { min: Math.round(maxScore * 0.70), rank: 'A',  color: '#2563eb', range: `${Math.round(maxScore * 0.70)}–${Math.round(maxScore * 0.85) - 1} 分`, correctHint: '70–84%', desc: '良好' },
      { min: Math.round(maxScore * 0.60), rank: 'B',  color: '#059669', range: `${Math.round(maxScore * 0.60)}–${Math.round(maxScore * 0.70) - 1} 分`, correctHint: '60–69%', desc: '合格' },
      { min: 0, rank: 'D', color: '#475569', range: `0–${Math.round(maxScore * 0.60) - 1} 分`, correctHint: '<60%', desc: '待巩固' }
    ];
    const grades = (Array.isArray(ec.grades) && ec.grades.length ? ec.grades : defaultGrades)
      .slice()
      .sort((a, b) => Number(b.min) - Number(a.min));

    const hasTf = questions.some(q => q.qType === 'tf');
    const examConfig = {
      title: String(ec.title || `${name} 随机全真模考`),
      durationMin,
      pointsPerQuestion,
      maxScore,
      totalQuestions: totalExamQ,
      sections,
      presets: Array.isArray(ec.presets) ? ec.presets : [],
      grades,
      allowTfOption: ec.allowTfOption !== undefined ? !!ec.allowTfOption : hasTf,
      tfOptionLabel: String(ec.tfOptionLabel || '允许混入正误题（○/×）')
    };

    return {
      schemaVersion: 1,
      id,
      isDemo: !!raw.isDemo,
      name,
      shortBadge,
      version,
      description,
      domains,
      examConfig,
      notesTitle,
      notes,
      questions,
      assetCount: Number(raw.assetCount) || 0,
      importedAt: raw.importedAt || new Date().toISOString()
    };
  }

  // ==========================================================
  // 4. Runtime Active Pack State & Lazy Blob URL Hydration
  // ==========================================================
  let installedPacks = []; // array of normalized pack metadata/objects
  let activePack = normalizePack(DEMO_PACK);
  let Q_BY_ID = new Map();
  let DOM_BY_ID = new Map();
  let activeObjectUrls = new Map(); // relPath -> blobUrl

  function clearObjectUrls() {
    for (const url of activeObjectUrls.values()) {
      try { URL.revokeObjectURL(url); } catch {}
    }
    activeObjectUrls.clear();
  }

  async function resolveAssetUrl(relPath) {
    if (!relPath) return '';
    if (/^(data:|blob:|https?:)/i.test(relPath)) return relPath;
    const clean = relPath.replace(/^\.\//, '').replace(/\\/g, '/');
    if (activeObjectUrls.has(clean)) return activeObjectUrls.get(clean);
    if (activePack.isDemo) return relPath;
    const blob = await idbGetAssetBlob(activePack.id, clean);
    if (!blob) return '';
    const url = URL.createObjectURL(blob);
    activeObjectUrls.set(clean, url);
    return url;
  }

  function hydrateImages(rootEl) {
    const imgs = rootEl.querySelectorAll('img[data-asset]');
    imgs.forEach(async (img) => {
      const rel = img.getAttribute('data-asset');
      const url = await resolveAssetUrl(rel);
      if (url && img.isConnected) img.src = url;
    });
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function renderMath(el) {
    if (typeof window.renderMathInElement !== 'function') return;
    try {
      window.renderMathInElement(el, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false },
          { left: '\\(', right: '\\)', display: false },
          { left: '\\[', right: '\\]', display: true }
        ],
        throwOnError: false,
        strict: false
      });
    } catch {}
  }

  function domainPill(q) {
    const d = DOM_BY_ID.get(q.domain) || { label: q.subject || q.domain || '综合', color: '#0d9488' };
    return `<span class="pill" style="background:${d.color}1a;color:${d.color}">${esc(q.subject || d.label)}</span>`;
  }

  function gradeScore(score) {
    const grades = activePack.examConfig.grades;
    for (const g of grades) {
      if (score >= Number(g.min)) return g;
    }
    return grades[grades.length - 1];
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function pickBalanced(pool, count, preferFresh) {
    if (!preferFresh) return shuffle(pool).slice(0, count);
    const prog = getPackProgress(activePack.id);
    const priority = [];
    const rest = [];
    for (const q of pool) {
      if (prog.mistakes[q.id] || !prog.done[q.id]) priority.push(q);
      else rest.push(q);
    }
    const picked = shuffle(priority).slice(0, count);
    if (picked.length < count) {
      picked.push(...shuffle(rest).slice(0, count - picked.length));
    }
    return picked;
  }

  function fmtTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function imgGroupHtml(list, isScan, altText) {
    if (!list || !list.length) return '';
    return `<div class="q-imgs ${isScan ? 'is-scan' : ''}">${
      list.map(p => `<img data-asset="${esc(p)}" alt="${esc(altText)}">`).join('')
    }</div>`;
  }

  // ==========================================================
  // 5. Switch Active Pack & Refresh Entire UI Dynamically
  // ==========================================================
  let activeTab = 'exam';
  let exam = null;
  let examTimerHandle = null;
  let practiceCur = null;
  let practicePicked = null;
  let practiceRevealed = false;
  let prTotal = 0;
  let prRight = 0;
  let readerSelectedId = null;
  let selectedNoteIdx = 0;

  function activatePack(packObj) {
    if (examTimerHandle) { clearInterval(examTimerHandle); examTimerHandle = null; }
    exam = null;
    practiceCur = null;
    prTotal = 0; prRight = 0;
    readerSelectedId = null;
    selectedNoteIdx = 0;
    clearObjectUrls();

    activePack = normalizePack(packObj);
    Q_BY_ID = new Map(activePack.questions.map(q => [q.id, q]));
    DOM_BY_ID = new Map(activePack.domains.map(d => [d.id, d]));

    if (!activePack.isDemo) {
      rootState.activePackId = activePack.id;
      saveRootState();
    }

    // Header & Demo Banner
    document.getElementById('brandLogo').textContent = activePack.shortBadge.slice(0, 4);
    document.getElementById('brandTitle').textContent = activePack.name;
    document.title = `${activePack.name} · UniBank`;
    const autoAll = activePack.questions.filter(q => (q.qType === 'mcq' || q.qType === 'tf') && q.answerIndex != null);
    const withImg = activePack.questions.filter(q => (q.images && q.images.length) || (q.answerImages && q.answerImages.length)).length;
    document.getElementById('bankMetaLine').textContent =
      `共 ${activePack.questions.length} 题（自动判分 ${autoAll.length} 题 · 配图 ${withImg} 题 · 笔记 ${activePack.notes.length} 节 · v${activePack.version}）`;
    document.getElementById('demoBanner').classList.toggle('show', !!activePack.isDemo);

    // Nav tab labels
    const ec = activePack.examConfig;
    document.getElementById('tabExamBtn').textContent = `🎯 模拟考试 (${ec.totalQuestions}题/${ec.durationMin}分)`;
    const notesTabBtn = document.getElementById('tabNotesBtn');
    if (activePack.notes.length > 0) {
      notesTabBtn.style.display = '';
      notesTabBtn.textContent = activePack.notesTitle || '📘 讲义笔记';
    } else {
      notesTabBtn.style.display = 'none';
      if (activeTab === 'notes') activeTab = 'exam';
    }

    // Exam lobby dynamic rule rendering
    document.getElementById('examActive').style.display = 'none';
    document.getElementById('examLobby').style.display = 'grid';
    document.getElementById('examLobbyTitle').textContent = ec.title;
    const secDesc = ec.sections.map(s => `${s.label} ${s.count} 题`).join(' + ');
    document.getElementById('examLobbyDesc').textContent =
      `规则由数据包自动加载：${secDesc}（共 ${ec.totalQuestions} 题），限时 ${ec.durationMin} 分钟，每题 ${ec.pointsPerQuestion} 分、满分 ${ec.maxScore} 分。${activePack.description ? ' ' + activePack.description : ''}`;
    document.getElementById('startRandomExamBtn').textContent =
      `🎲 开始随机模考（${ec.totalQuestions}题 · ${ec.durationMin}分钟）`;

    const tfWrap = document.getElementById('optTfWrap');
    tfWrap.style.display = ec.allowTfOption ? 'inline-flex' : 'none';
    document.getElementById('optTfLabel').textContent = ec.tfOptionLabel;

    // Exam presets
    const presetsRow = document.getElementById('examPresetsRow');
    if (ec.presets && ec.presets.length) {
      presetsRow.style.display = 'flex';
      presetsRow.innerHTML = `<span style="font-size:12px;color:var(--muted)">按套卷 / 书目模考：</span>` +
        ec.presets.map(pr => `<button class="btn btn-sm" type="button" data-preset-id="${esc(pr.id)}">${esc(pr.label)}</button>`).join('');
      presetsRow.querySelectorAll('[data-preset-id]').forEach(btn => {
        btn.addEventListener('click', () => {
          const preset = ec.presets.find(p => p.id === btn.dataset.presetId);
          if (preset) startExam('preset', preset);
        });
      });
    } else {
      presetsRow.style.display = 'none';
      presetsRow.innerHTML = '';
    }

    // Dynamic Grading Table
    document.getElementById('gradeTableTitle').textContent =
      `评级规则（满分 ${ec.maxScore} 分 · 每题 ${ec.pointsPerQuestion} 分）`;
    document.getElementById('gradeTableBody').innerHTML = ec.grades.map(g => `
      <tr>
        <td><span class="rank-badge" style="background:${esc(g.color || '#2563eb')}">${esc(g.rank)}</span></td>
        <td>${esc(g.range || (g.min + ' 分以上'))}</td>
        <td>${esc(g.correctHint || '—')}</td>
        <td>${esc(g.desc || '')}</td>
      </tr>`).join('');

    // Rebuild Practice & Reader filter dropdowns
    const prDom = document.getElementById('prDomain');
    const rdDom = document.getElementById('rdDomain');
    prDom.innerHTML = `<option value="all">全部学科</option>` +
      activePack.domains.map(d => `<option value="${esc(d.id)}">仅 ${esc(d.label)}</option>`).join('') +
      `<option value="mistakes">📕 仅错题本</option><option value="favs">⭐ 仅收藏夹</option>`;
    rdDom.innerHTML = `<option value="all">全部学科</option>` +
      activePack.domains.map(d => `<option value="${esc(d.id)}">${esc(d.label)}</option>`).join('');

    const sources = [...new Set(activePack.questions.map(q => q.source).filter(Boolean))];
    for (const selId of ['prSource', 'rdSource']) {
      const sel = document.getElementById(selId);
      sel.innerHTML = `<option value="all">全部来源</option>` +
        sources.map(s => `<option value="${esc(s)}">${esc(s)}</option>`).join('');
    }

    renderPackSwitcher();
    renderLobbyStats();
    switchTab(activeTab);
  }

  function renderPackSwitcher() {
    const sel = document.getElementById('packSwitcher');
    const opts = installedPacks.length ? installedPacks : [DEMO_PACK];
    sel.innerHTML = opts.map(p =>
      `<option value="${esc(p.id)}" ${p.id === activePack.id ? 'selected' : ''}>${esc(p.shortBadge)} · ${esc(p.name)} (${p.questions.length}题)</option>`
    ).join('');
  }

  function renderLobbyStats() {
    const prog = getPackProgress(activePack.id);
    const doneCnt = Object.keys(prog.done).length;
    const misCnt = Object.keys(prog.mistakes).length;
    const best = prog.history.length ? Math.max(...prog.history.map(h => h.score)) : null;

    // Show per-exam-section pool counts + done + best
    const ec = activePack.examConfig;
    let boxes = '';
    for (const sec of ec.sections.slice(0, 3)) {
      const d = DOM_BY_ID.get(sec.domain);
      const cnt = activePack.questions.filter(q =>
        (sec.domain === 'all' || q.domain === sec.domain) && (q.qType === 'mcq' || q.qType === 'tf') && q.answerIndex != null
      ).length;
      boxes += `<div class="stat-box"><b style="color:${d ? d.color : 'var(--accent)'}">${cnt}</b><span>${esc(sec.label)}可抽题</span></div>`;
    }
    boxes += `<div class="stat-box"><b>${doneCnt} / ${activePack.questions.length}</b><span>累计已刷题</span></div>`;
    boxes += `<div class="stat-box"><b style="color:var(--ok)">${best != null ? best + '分' : '—'}</b><span>最高分 · 错题 ${misCnt}</span></div>`;
    document.getElementById('lobbyStats').innerHTML = boxes;
  }

  // ==========================================================
  // 6. Universal Rule-Driven Mock Exam Engine
  // ==========================================================
  function startExam(mode, preset = null) {
    const ec = activePack.examConfig;
    const includeTf = ec.allowTfOption ? document.getElementById('optIncludeTf').checked : true;
    const preferFresh = document.getElementById('optPreferFresh').checked;
    const allowedTypes = (includeTf || (preset && preset.includeTf)) ? new Set(['mcq', 'tf']) : new Set(['mcq']);

    const sectionRuns = [];
    const allPicked = [];
    let title = ec.title;

    if (mode === 'preset' && preset) {
      title = `${preset.label}`;
      for (const sec of ec.sections) {
        let pool = activePack.questions.filter(q =>
          q.source === preset.source &&
          (sec.domain === 'all' || q.domain === sec.domain) &&
          allowedTypes.has(q.qType) && q.answerIndex != null
        );
        let chosen;
        if (preset.preserveOrder) {
          chosen = pool.slice(0, sec.count);
        } else if (pool.length >= sec.count) {
          chosen = pickBalanced(pool, sec.count, preferFresh);
        } else {
          // Auto-pad from other sources of the same domain to hit full section count
          const usedIds = new Set(pool.map(q => q.id));
          const extra = activePack.questions.filter(q =>
            !usedIds.has(q.id) && (sec.domain === 'all' || q.domain === sec.domain) &&
            allowedTypes.has(q.qType) && q.answerIndex != null
          );
          chosen = [...pool, ...shuffle(extra).slice(0, sec.count - pool.length)];
        }
        const startIdx = allPicked.length;
        allPicked.push(...chosen);
        sectionRuns.push({ label: sec.label, domain: sec.domain, start: startIdx, end: allPicked.length });
      }
    } else {
      for (const sec of ec.sections) {
        const pool = activePack.questions.filter(q =>
          (sec.domain === 'all' || q.domain === sec.domain) &&
          allowedTypes.has(q.qType) && q.answerIndex != null
        );
        const chosen = pickBalanced(pool, Math.min(sec.count, pool.length), preferFresh);
        const startIdx = allPicked.length;
        allPicked.push(...chosen);
        sectionRuns.push({ label: sec.label, domain: sec.domain, start: startIdx, end: allPicked.length });
      }
    }

    if (!allPicked.length) {
      alert('当前题库中没有可自动判分的选择/正误题，请先导入题库包或前往「随机刷题」进行主观题练习。');
      return;
    }

    exam = {
      title,
      questions: allPicked,
      sections: sectionRuns,
      pointsPerQuestion: ec.pointsPerQuestion,
      maxScore: allPicked.length * ec.pointsPerQuestion,
      durationSec: ec.durationMin * 60,
      remainSec: ec.durationMin * 60,
      answers: {},
      flags: {},
      curIdx: 0,
      paused: false,
      submitted: false,
      wrongOnly: false
    };

    document.getElementById('examLobby').style.display = 'none';
    document.getElementById('examActive').style.display = 'block';
    document.getElementById('examResultBox').style.display = 'none';
    document.getElementById('examModeTitle').textContent = title;
    document.getElementById('submitExamBtn').style.display = '';
    document.getElementById('pauseTimerBtn').style.display = '';
    document.getElementById('pauseTimerBtn').textContent = '⏸ 暂停';
    document.getElementById('wrongOnlyWrap').style.display = 'none';
    document.getElementById('examWrongOnly').checked = false;

    clearInterval(examTimerHandle);
    updateTimerUI();
    examTimerHandle = setInterval(() => {
      if (!exam || exam.paused || exam.submitted) return;
      exam.remainSec--;
      updateTimerUI();
      if (exam.remainSec <= 0) submitExam(true);
    }, 1000);

    renderExam();
  }

  function updateTimerUI() {
    if (!exam) return;
    const el = document.getElementById('examTimer');
    el.textContent = fmtTime(exam.remainSec);
    el.className = 'timer' + (exam.remainSec <= 300 ? ' danger' : exam.remainSec <= 900 ? ' warn' : '');
  }

  function renderExamSheet() {
    const wrap = document.getElementById('examSheetSections');
    let totalDone = 0;
    let html = '';

    for (const sec of exam.sections) {
      let secDone = 0;
      let cells = '';
      for (let idx = sec.start; idx < sec.end; idx++) {
        const q = exam.questions[idx];
        const hasAns = exam.answers[idx] !== undefined;
        if (hasAns) { secDone++; totalDone++; }
        const cls = ['sheet-cell'];
        if (idx === exam.curIdx) cls.push('current');
        if (exam.flags[idx]) cls.push('flagged');
        if (exam.submitted) {
          const ok = exam.answers[idx] === q.answerIndex;
          cls.push(ok ? 'is-ok' : 'is-bad');
          if (exam.wrongOnly && ok) continue;
        } else if (hasAns) {
          cls.push('answered');
        }
        cells += `<button type="button" class="${cls.join(' ')}" data-go-idx="${idx}">${idx + 1}</button>`;
      }
      const totalInSec = sec.end - sec.start;
      html += `
        <div class="sheet-sec">
          <div class="sheet-sec-title"><span>${esc(sec.label)} (${sec.start + 1}–${sec.end})</span><span>${secDone}/${totalInSec}</span></div>
          <div class="sheet-grid">${cells || '<span style="grid-column:1/-1;font-size:12px;color:var(--ok)">本区全对！</span>'}</div>
        </div>`;
    }

    wrap.innerHTML = html;
    document.getElementById('examProgressPill').textContent = `已答 ${totalDone} / ${exam.questions.length}`;
    wrap.querySelectorAll('[data-go-idx]').forEach(b => {
      b.addEventListener('click', () => { exam.curIdx = Number(b.dataset.goIdx); renderExam(); });
    });
  }

  function renderExam() {
    if (!exam) return;
    renderExamSheet();
    const prog = getPackProgress(activePack.id);
    const idx = exam.curIdx;
    const q = exam.questions[idx];
    const picked = exam.answers[idx];
    const isFav = !!prog.favs[q.id];
    const isFlagged = !!exam.flags[idx];
    const card = document.getElementById('examQuestionCard');

    const curSec = exam.sections.find(s => idx >= s.start && idx < s.end);
    const imgHtml = imgGroupHtml(q.images, q.isScanCard, '题目插图');

    let choicesHtml = `<div class="choices ${q.isScanCard ? 'is-compact' : ''}">`;
    (q.choices || []).forEach((ch, ci) => {
      const cls = ['choice-btn'];
      if (exam.submitted) {
        if (ci === q.answerIndex) cls.push('correct');
        else if (picked === ci) cls.push('wrong');
      } else if (picked === ci) {
        cls.push('selected');
      }
      const keyLbl = q.qType === 'tf' ? (ci === 0 ? '○' : '×') : `(${ci + 1})`;
      choicesHtml += `
        <button type="button" class="${cls.join(' ')}" data-pick="${ci}" ${exam.submitted ? 'disabled' : ''}>
          <span class="choice-key">${keyLbl}</span>
          <span>${esc(ch)}</span>
        </button>`;
    });
    choicesHtml += '</div>';

    let expHtml = '';
    if (exam.submitted) {
      const ok = picked === q.answerIndex;
      const ansImgs = imgGroupHtml(q.answerImages, q.isScanCard, '解析图');
      expHtml = `
        <div class="exp-box ${ok ? '' : 'is-wrong'}">
          <div class="exp-head">
            <span>${ok ? `✅ 回答正确 (+${exam.pointsPerQuestion}分)` : `❌ 回答错误（你的选择：${picked != null ? (q.qType === 'tf' ? (picked === 0 ? '○' : '×') : `(${picked + 1})`) : '未作答'} · 正解：${esc(q.answerText)}）`}</span>
          </div>
          ${ansImgs}
          <div class="exp-body">${esc(q.explanation)}</div>
        </div>`;
    }

    card.innerHTML = `
      <div class="q-meta">
        <div class="q-tags">
          <strong style="font-size:15.5px">第 ${idx + 1} / ${exam.questions.length} 题</strong>
          ${domainPill(q)}
          <span class="pill pill-src">${esc(q.source)} · ${esc(q.title)}</span>
        </div>
        <div style="display:flex;gap:6px">
          <button type="button" class="btn btn-sm" id="flagQBtn">${isFlagged ? '🚩 已标记' : '🏳 存疑'}</button>
          <button type="button" class="btn btn-sm" id="favQBtn">${isFav ? '⭐ 已收藏' : '☆ 收藏'}</button>
        </div>
      </div>
      <div class="q-stem">${esc(q.stem)}</div>
      ${imgHtml}
      ${choicesHtml}
      ${expHtml}
      <div class="q-nav-foot">
        <button type="button" class="btn" id="prevQBtn" ${idx === 0 ? 'disabled' : ''}>← 上一题</button>
        <span style="font-size:12px;color:var(--muted)">${curSec ? `${esc(curSec.label)} (${curSec.start + 1}–${curSec.end})` : ''}</span>
        <button type="button" class="btn btn-primary" id="nextQBtn" ${idx === exam.questions.length - 1 ? 'disabled' : ''}>下一题 →</button>
      </div>`;

    hydrateImages(card);
    renderMath(card);

    card.querySelectorAll('[data-pick]').forEach(b => {
      b.addEventListener('click', () => {
        if (exam.submitted) return;
        exam.answers[idx] = Number(b.dataset.pick);
        renderExam();
      });
    });
    document.getElementById('flagQBtn').addEventListener('click', () => { exam.flags[idx] = !exam.flags[idx]; renderExam(); });
    document.getElementById('favQBtn').addEventListener('click', () => {
      if (prog.favs[q.id]) delete prog.favs[q.id]; else prog.favs[q.id] = true;
      saveRootState(); renderExam();
    });
    document.getElementById('prevQBtn').addEventListener('click', () => { if (exam.curIdx > 0) { exam.curIdx--; renderExam(); } });
    document.getElementById('nextQBtn').addEventListener('click', () => { if (exam.curIdx < exam.questions.length - 1) { exam.curIdx++; renderExam(); } });
  }

  function submitExam(autoByTimeout = false) {
    if (!exam || exam.submitted) return;
    const answeredCount = Object.keys(exam.answers).length;
    if (!autoByTimeout && answeredCount < exam.questions.length) {
      if (!confirm(`还有 ${exam.questions.length - answeredCount} 题未作答，确定现在交卷评分吗？`)) return;
    }
    exam.submitted = true;
    clearInterval(examTimerHandle);

    const prog = getPackProgress(activePack.id);
    let totalRight = 0;
    const secMetrics = exam.sections.map(sec => {
      let right = 0;
      for (let idx = sec.start; idx < sec.end; idx++) {
        const q = exam.questions[idx];
        prog.done[q.id] = true;
        if (exam.answers[idx] === q.answerIndex) { right++; totalRight++; }
        else { prog.mistakes[q.id] = (prog.mistakes[q.id] || 0) + 1; }
      }
      const total = sec.end - sec.start;
      return { label: sec.label, right, total, score: right * exam.pointsPerQuestion, max: total * exam.pointsPerQuestion };
    });

    const score = totalRight * exam.pointsPerQuestion;
    const g = gradeScore(score);
    const usedSec = Math.max(1, exam.durationSec - exam.remainSec);

    prog.history.unshift({
      date: new Date().toLocaleString('zh-CN', { hour12: false }),
      title: exam.title,
      score,
      maxScore: exam.maxScore,
      rank: g.rank,
      rankColor: g.color || '#2563eb',
      summary: secMetrics.map(m => `${m.label} ${m.score}/${m.max}`).join(' · '),
      usedSec
    });
    if (prog.history.length > 50) prog.history.length = 50;
    saveRootState();
    renderLobbyStats();

    document.getElementById('submitExamBtn').style.display = 'none';
    document.getElementById('pauseTimerBtn').style.display = 'none';
    document.getElementById('wrongOnlyWrap').style.display = 'inline-flex';

    const resBox = document.getElementById('examResultBox');
    resBox.style.display = 'block';
    resBox.innerHTML = `
      <div class="result-hero">
        <div style="display:flex;align-items:center;gap:16px">
          <div class="result-rank">${esc(g.rank)}<small>评级</small></div>
          <div>
            <div style="font-size:13px;opacity:.9">${autoByTimeout ? '⏰ 时间到自动交卷' : '✅ 模考完成'} · ${esc(exam.title)}</div>
            <div style="font-size:19px;font-weight:800;margin:2px 0">${esc(g.desc || '')}</div>
            <div style="font-size:12.5px;opacity:.9">用时 ${fmtTime(usedSec)} · ${exam.questions.length - totalRight} 道错题已自动收录至错题本</div>
          </div>
        </div>
        <div class="result-metrics">
          <div><b>${score} <span style="font-size:13px">/ ${exam.maxScore}</span></b><span>总分（答对 ${totalRight}/${exam.questions.length}）</span></div>
          ${secMetrics.map(m => `<div><b>${m.score} <span style="font-size:13px">/ ${m.max}</span></b><span>${esc(m.label)}（${m.right}/${m.total}）</span></div>`).join('')}
        </div>
      </div>`;
    renderExam();
  }

  // ==========================================================
  // 7. Instant Random Practice
  // ==========================================================
  function getPracticePool() {
    const dom = document.getElementById('prDomain').value;
    const src = document.getElementById('prSource').value;
    const typ = document.getElementById('prType').value;
    const prog = getPackProgress(activePack.id);
    return activePack.questions.filter(q => {
      if (dom === 'mistakes' && !prog.mistakes[q.id]) return false;
      else if (dom === 'favs' && !prog.favs[q.id]) return false;
      else if (!['all', 'mistakes', 'favs'].includes(dom) && q.domain !== dom) return false;
      if (src !== 'all' && q.source !== src) return false;
      if (typ === 'auto' && !(q.qType === 'mcq' || q.qType === 'tf')) return false;
      if (typ === 'essay' && q.qType !== 'essay') return false;
      return true;
    });
  }

  function nextPracticeQuestion() {
    const pool = getPracticePool();
    const card = document.getElementById('practiceCard');
    if (!pool.length) {
      practiceCur = null;
      card.innerHTML = `<div style="text-align:center;padding:36px;color:var(--muted)">当前筛选条件下暂无题目，请调整筛选条件。</div>`;
      return;
    }
    const candidates = pool.length > 1 && practiceCur ? pool.filter(q => q.id !== practiceCur.id) : pool;
    practiceCur = candidates[Math.floor(Math.random() * candidates.length)];
    practicePicked = null;
    practiceRevealed = false;
    renderPracticeCard();
  }

  function renderPracticeCard() {
    const q = practiceCur;
    const card = document.getElementById('practiceCard');
    if (!q) return;
    const prog = getPackProgress(activePack.id);
    const isFav = !!prog.favs[q.id];
    const inMis = !!prog.mistakes[q.id];
    const imgHtml = imgGroupHtml(q.images, q.isScanCard, '题目图');

    let interactHtml = '';
    if (q.qType === 'mcq' || q.qType === 'tf') {
      interactHtml = `<div class="choices ${q.isScanCard ? 'is-compact' : ''}">`;
      q.choices.forEach((ch, ci) => {
        const cls = ['choice-btn'];
        if (practiceRevealed) {
          if (ci === q.answerIndex) cls.push('correct');
          else if (practicePicked === ci) cls.push('wrong');
        }
        const keyLbl = q.qType === 'tf' ? (ci === 0 ? '○' : '×') : `(${ci + 1})`;
        interactHtml += `
          <button type="button" class="${cls.join(' ')}" data-pr-pick="${ci}" ${practiceRevealed ? 'disabled' : ''}>
            <span class="choice-key">${keyLbl}</span><span>${esc(ch)}</span>
          </button>`;
      });
      interactHtml += '</div>';
    } else if (!practiceRevealed) {
      interactHtml = `
        <div style="margin:12px 0">
          <textarea rows="3" placeholder="草稿 / 思考要点（可选）…" style="width:100%;padding:10px;border-radius:10px;border:1px solid var(--line);background:var(--panel-2)"></textarea>
          <div style="margin-top:8px"><button type="button" class="btn btn-primary" id="prRevealEssayBtn">👁 查看解答与解析</button></div>
        </div>`;
    }

    let expHtml = '';
    if (practiceRevealed) {
      const ok = q.qType === 'essay' ? true : (practicePicked === q.answerIndex);
      const ansImgs = imgGroupHtml(q.answerImages, q.isScanCard, '解析图');
      const selfGradeBtns = q.qType === 'essay'
        ? `<div style="display:flex;gap:6px">
             <button type="button" class="btn btn-ok btn-sm" id="prEssayOk">✅ 思路正确</button>
             <button type="button" class="btn btn-danger btn-sm" id="prEssayBad">❌ 记入错题本</button>
           </div>` : '';
      expHtml = `
        <div class="exp-box ${ok ? '' : 'is-wrong'}">
          <div class="exp-head">
            <span>${q.qType === 'essay' ? '📖 参考解答・解説' : (ok ? '✅ 回答正确！' : `❌ 回答错误 · 正解：${esc(q.answerText)}`)}</span>
            ${selfGradeBtns}
          </div>
          ${ansImgs}
          <div class="exp-body">${esc(q.explanation)}</div>
        </div>`;
    }

    card.innerHTML = `
      <div class="q-meta">
        <div class="q-tags">
          ${domainPill(q)}
          <span class="pill pill-src">${esc(q.source)} · ${esc(q.title)}</span>
          ${inMis ? `<span class="pill" style="background:var(--bad-soft);color:var(--bad)">错题 ×${prog.mistakes[q.id]}</span>` : ''}
        </div>
        <div style="display:flex;gap:6px">
          ${inMis ? `<button type="button" class="btn btn-sm" id="prDelMisBtn">✓ 移出错题本</button>` : ''}
          <button type="button" class="btn btn-sm" id="prFavBtn">${isFav ? '⭐ 已收藏' : '☆ 收藏'}</button>
        </div>
      </div>
      <div class="q-stem">${esc(q.stem)}</div>
      ${imgHtml}
      ${interactHtml}
      ${expHtml}
      <div class="q-nav-foot">
        <span style="font-size:12px;color:var(--muted)">当前池内共 ${getPracticePool().length} 题</span>
        <button type="button" class="btn btn-primary" id="prNextInlineBtn">🎲 随机下一题 →</button>
      </div>`;

    hydrateImages(card);
    renderMath(card);

    card.querySelectorAll('[data-pr-pick]').forEach(b => {
      b.addEventListener('click', () => {
        if (practiceRevealed) return;
        practicePicked = Number(b.dataset.prPick);
        practiceRevealed = true;
        prog.done[q.id] = true;
        prTotal++;
        if (practicePicked === q.answerIndex) prRight++;
        else prog.mistakes[q.id] = (prog.mistakes[q.id] || 0) + 1;
        saveRootState();
        updatePracticeStat();
        renderPracticeCard();
      });
    });
    const revBtn = document.getElementById('prRevealEssayBtn');
    if (revBtn) revBtn.addEventListener('click', () => { practiceRevealed = true; prog.done[q.id] = true; saveRootState(); renderPracticeCard(); });
    const eOk = document.getElementById('prEssayOk');
    if (eOk) eOk.addEventListener('click', () => { delete prog.mistakes[q.id]; prTotal++; prRight++; saveRootState(); updatePracticeStat(); nextPracticeQuestion(); });
    const eBad = document.getElementById('prEssayBad');
    if (eBad) eBad.addEventListener('click', () => { prog.mistakes[q.id] = (prog.mistakes[q.id] || 0) + 1; prTotal++; saveRootState(); updatePracticeStat(); nextPracticeQuestion(); });
    const delMis = document.getElementById('prDelMisBtn');
    if (delMis) delMis.addEventListener('click', () => { delete prog.mistakes[q.id]; saveRootState(); renderPracticeCard(); });
    document.getElementById('prFavBtn').addEventListener('click', () => {
      if (prog.favs[q.id]) delete prog.favs[q.id]; else prog.favs[q.id] = true;
      saveRootState(); renderPracticeCard();
    });
    document.getElementById('prNextInlineBtn').addEventListener('click', nextPracticeQuestion);
  }

  function updatePracticeStat() {
    const rate = prTotal ? Math.round((prRight / prTotal) * 100) + '%' : '—';
    document.getElementById('prSessionStat').textContent = `本次 ${prTotal} 题 · 正确率 ${rate}`;
    renderLobbyStats();
  }

  // ==========================================================
  // 8. Searchable Reader & Notes
  // ==========================================================
  function getReaderList() {
    const kw = (document.getElementById('rdSearch').value || '').trim().toLowerCase();
    const dom = document.getElementById('rdDomain').value;
    const src = document.getElementById('rdSource').value;
    const onlyImg = document.getElementById('rdHasImg').checked;
    return activePack.questions.filter(q => {
      if (dom !== 'all' && q.domain !== dom) return false;
      if (src !== 'all' && q.source !== src) return false;
      if (onlyImg && !(q.images && q.images.length)) return false;
      if (kw) {
        const hay = `${q.title} ${q.subject} ${q.chapter} ${q.stem} ${q.searchText || ''} ${q.explanation}`.toLowerCase();
        if (!hay.includes(kw)) return false;
      }
      return true;
    });
  }

  function renderReader() {
    const list = getReaderList();
    const prog = getPackProgress(activePack.id);
    document.getElementById('rdCountPill').textContent = `${list.length} 题`;
    const listEl = document.getElementById('readerList');
    if (!list.length) {
      listEl.innerHTML = '<div style="padding:18px;color:var(--muted);text-align:center">未找到匹配题目</div>';
      document.getElementById('readerDetail').innerHTML = '<div style="padding:24px;color:var(--muted);text-align:center">调整筛选条件试试</div>';
      return;
    }
    if (!readerSelectedId || !list.some(q => q.id === readerSelectedId)) {
      readerSelectedId = list[0].id;
    }
    listEl.innerHTML = list.map(q => `
      <button type="button" class="r-item ${q.id === readerSelectedId ? 'active' : ''}" data-rd-id="${esc(q.id)}">
        <div class="r-item-t">${esc(q.title)}</div>
        <div class="r-item-s">
          <span>${esc(q.subject || q.domain)}</span>
          <span>· ${esc(q.source)}</span>
          ${q.images && q.images.length ? '<span>🖼图</span>' : ''}
          ${q.hasLatex ? '<span>∑式</span>' : ''}
          ${prog.mistakes[q.id] ? '<span style="color:var(--bad)">📕错</span>' : ''}
        </div>
      </button>`).join('');
    listEl.querySelectorAll('[data-rd-id]').forEach(b => {
      b.addEventListener('click', () => { readerSelectedId = b.dataset.rdId; renderReader(); });
    });
    renderReaderDetail(Q_BY_ID.get(readerSelectedId));
  }

  function renderReaderDetail(q) {
    const detail = document.getElementById('readerDetail');
    if (!q) return;
    const prog = getPackProgress(activePack.id);
    const showAns = document.getElementById('rdShowAns').checked;
    const isFav = !!prog.favs[q.id];
    const imgHtml = imgGroupHtml(q.images, q.isScanCard, '题目插图');
    const choicesHtml = (q.choices && q.choices.length)
      ? `<div class="choices ${q.isScanCard ? 'is-compact' : ''}">${q.choices.map((ch, ci) => {
          const isOk = showAns && ci === q.answerIndex;
          const keyLbl = q.qType === 'tf' ? (ci === 0 ? '○' : '×') : `(${ci + 1})`;
          return `<div class="choice-btn ${isOk ? 'correct' : ''}" style="cursor:default"><span class="choice-key">${keyLbl}</span><span>${esc(ch)}</span></div>`;
        }).join('')}</div>` : '';
    const ansImgs = imgGroupHtml(q.answerImages, q.isScanCard, '解析图');
    const expHtml = showAns
      ? `<div class="exp-box"><div class="exp-head"><span>📖 正解：${esc(q.answerText || '见下方解析')}</span></div>${ansImgs}<div class="exp-body">${esc(q.explanation)}</div></div>`
      : `<div style="margin-top:14px"><button type="button" class="btn btn-primary" id="rdPeekAns">👁 临时展开本题解析</button></div>`;

    detail.innerHTML = `
      <div class="q-meta">
        <div class="q-tags">${domainPill(q)}<span class="pill pill-src">${esc(q.source)} · ${esc(q.chapter)}</span></div>
        <button type="button" class="btn btn-sm" id="rdFavBtn">${isFav ? '⭐ 已收藏' : '☆ 收藏'}</button>
      </div>
      <h3 style="margin:0 0 10px">${esc(q.title)}</h3>
      <div class="q-stem">${esc(q.stem)}</div>
      ${imgHtml}
      ${choicesHtml}
      ${expHtml}`;
    hydrateImages(detail);
    renderMath(detail);

    document.getElementById('rdFavBtn').addEventListener('click', () => {
      if (prog.favs[q.id]) delete prog.favs[q.id]; else prog.favs[q.id] = true;
      saveRootState(); renderReaderDetail(q);
    });
    const peek = document.getElementById('rdPeekAns');
    if (peek) peek.addEventListener('click', () => {
      document.getElementById('rdShowAns').checked = true;
      renderReaderDetail(q);
    });
  }

  function renderNotes() {
    const kw = (document.getElementById('noteSearch').value || '').trim().toLowerCase();
    const list = activePack.notes.map((n, i) => ({ ...n, idx: i }))
      .filter(n => !kw || `${n.title} ${n.content}`.toLowerCase().includes(kw));
    document.getElementById('noteCountPill').textContent = `${list.length} 节`;
    const listEl = document.getElementById('noteList');
    const detail = document.getElementById('noteDetail');
    if (!list.length) {
      listEl.innerHTML = '<div style="padding:18px;color:var(--muted);text-align:center">未匹配到笔记章节</div>';
      detail.textContent = '';
      return;
    }
    if (!list.some(n => n.idx === selectedNoteIdx)) selectedNoteIdx = list[0].idx;
    listEl.innerHTML = list.map(n => `
      <button type="button" class="r-item ${n.idx === selectedNoteIdx ? 'active' : ''}" data-note-idx="${n.idx}">
        <div class="r-item-t">${esc(n.title)}</div>
      </button>`).join('');
    listEl.querySelectorAll('[data-note-idx]').forEach(b => {
      b.addEventListener('click', () => { selectedNoteIdx = Number(b.dataset.noteIdx); renderNotes(); });
    });
    const cur = activePack.notes[selectedNoteIdx];
    detail.innerHTML = `<h3 style="margin:0 0 12px">${esc(cur.title)}</h3><div>${esc(cur.content)}</div>`;
    renderMath(detail);
  }

  // ==========================================================
  // 9. Mistakes & Exam History
  // ==========================================================
  function renderMistakesView() {
    const prog = getPackProgress(activePack.id);
    const ids = Object.keys(prog.mistakes).filter(id => Q_BY_ID.has(id));
    document.getElementById('misCountNum').textContent = ids.length;
    const ml = document.getElementById('mistakesList');
    if (!ids.length) {
      ml.innerHTML = '<div style="padding:24px;text-align:center;color:var(--muted)">还没有错题记录，去模考或随机刷题试试吧！</div>';
    } else {
      ml.innerHTML = ids.map(id => {
        const q = Q_BY_ID.get(id);
        return `
          <div class="hist-item">
            <div>
              <div style="font-weight:700">${esc(q.title)} <span style="color:var(--bad);font-size:12px">×${prog.mistakes[id]}</span></div>
              <div style="font-size:12px;color:var(--muted)">${esc(q.subject || q.domain)} · ${esc(q.source)}</div>
            </div>
            <div style="display:flex;gap:6px">
              <button type="button" class="btn btn-sm" data-open-rd="${esc(id)}">查看</button>
              <button type="button" class="btn btn-sm" data-rm-mis="${esc(id)}">移除</button>
            </div>
          </div>`;
      }).join('');
      ml.querySelectorAll('[data-open-rd]').forEach(b => {
        b.addEventListener('click', () => {
          readerSelectedId = b.dataset.openRd;
          document.getElementById('rdSearch').value = '';
          document.getElementById('rdDomain').value = 'all';
          document.getElementById('rdSource').value = 'all';
          document.getElementById('rdHasImg').checked = false;
          switchTab('reader');
          renderReader();
        });
      });
      ml.querySelectorAll('[data-rm-mis]').forEach(b => {
        b.addEventListener('click', () => { delete prog.mistakes[b.dataset.rmMis]; saveRootState(); renderMistakesView(); renderLobbyStats(); });
      });
    }

    const hl = document.getElementById('historyList');
    if (!prog.history.length) {
      hl.innerHTML = '<div style="padding:24px;text-align:center;color:var(--muted)">暂无模考成绩记录</div>';
    } else {
      hl.innerHTML = prog.history.map(h => `
        <div class="hist-item">
          <div>
            <div><span class="rank-badge" style="background:${esc(h.rankColor || '#2563eb')}">${esc(h.rank)}</span> <strong>${h.score} / ${h.maxScore || activePack.examConfig.maxScore} 分</strong></div>
            <div style="font-size:12px;color:var(--muted);margin-top:2px">${esc(h.title)} · ${esc(h.summary || '')}</div>
          </div>
          <div style="text-align:right;font-size:12px;color:var(--muted)">
            <div>${esc(h.date)}</div>
            <div>用时 ${fmtTime(h.usedSec)}</div>
          </div>
        </div>`).join('');
    }
  }

  // ==========================================================
  // 10. Pack Manager Modal (ZIP / JSON Import + Progress Sync)
  // ==========================================================
  const packModal = document.getElementById('packModal');
  const importProgWrap = document.getElementById('importProgWrap');
  const importProgFill = document.getElementById('importProgFill');
  const importStatusMsg = document.getElementById('importStatusMsg');

  function setImportStatus(msg, pct = null, isErr = false) {
    importStatusMsg.textContent = msg;
    importStatusMsg.style.color = isErr ? 'var(--bad)' : 'var(--ok)';
    if (pct !== null) {
      importProgWrap.style.display = 'block';
      importProgFill.style.width = `${Math.max(0, Math.min(100, pct))}%`;
    } else {
      importProgWrap.style.display = 'none';
    }
  }

  function mimeFromPath(p) {
    const ext = (p.split('.').pop() || '').toLowerCase();
    if (ext === 'webp') return 'image/webp';
    if (ext === 'jpg' || ext === 'jpeg') return 'image/jpeg';
    if (ext === 'png') return 'image/png';
    if (ext === 'gif') return 'image/gif';
    if (ext === 'svg') return 'image/svg+xml';
    return 'application/octet-stream';
  }

  function base64UrlToBytes(b64u) {
    let s = String(b64u || '').trim().replace(/-/g, '+').replace(/_/g, '/');
    while (s.length % 4) s += '=';
    const bin = atob(s);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  function parseMegaFileLink(rawUrl) {
    const u = String(rawUrl || '').trim();
    if (/mega\.(?:nz|co\.nz)\/folder\//i.test(u) || /mega\.(?:nz|co\.nz)\/#F!/i.test(u)) {
      throw new Error('暂不支持文件夹链接，请直接分享单个 .zip / .json 文件的 MEGA 链接（包含密钥）');
    }
    let m = u.match(/mega\.(?:nz|co\.nz)\/file\/([A-Za-z0-9_-]{4,16})#([A-Za-z0-9_-]{32,64})/i);
    if (!m) m = u.match(/mega\.(?:nz|co\.nz)\/#!([A-Za-z0-9_-]{4,16})!([A-Za-z0-9_-]{32,64})/i);
    if (!m) return null;
    return { fileId: m[1], keyStr: m[2] };
  }

  async function streamFetchBytes(url, totalHint, pctStart, pctEnd, label) {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`下载失败（HTTP ${res.status}）`);
    const total = Number(res.headers.get('content-length')) || Number(totalHint) || 0;
    if (!res.body || !res.body.getReader) {
      const ab = await res.arrayBuffer();
      return new Uint8Array(ab);
    }
    const reader = res.body.getReader();
    const chunks = [];
    let loaded = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      chunks.push(value);
      loaded += value.length;
      if (total > 0) {
        const pct = pctStart + ((pctEnd - pctStart) * Math.min(1, loaded / total));
        setImportStatus(`${label}（${(loaded / 1024 / 1024).toFixed(1)} / ${(total / 1024 / 1024).toFixed(1)} MB）…`, pct);
      } else {
        setImportStatus(`${label}（已下载 ${(loaded / 1024 / 1024).toFixed(1)} MB）…`, (pctStart + pctEnd) / 2);
      }
    }
    const merged = new Uint8Array(loaded);
    let offset = 0;
    for (const c of chunks) { merged.set(c, offset); offset += c.length; }
    return merged;
  }

  async function downloadAndDecryptMegaFile(megaInfo) {
    if (!window.crypto || !window.crypto.subtle) {
      throw new Error('当前浏览器环境不支持 WebCrypto（请在 HTTPS 网址下打开）');
    }
    const k = base64UrlToBytes(megaInfo.keyStr);
    if (k.length < 32) throw new Error('MEGA 链接密钥不完整（请复制带 #密钥 的完整链接）');

    // Derive 16-byte AES-128 file key & 8-byte CTR nonce per MEGA spec
    const aesKeyBytes = new Uint8Array(16);
    for (let i = 0; i < 16; i++) aesKeyBytes[i] = k[i] ^ k[i + 16];
    const iv16 = new Uint8Array(16);
    iv16.set(k.subarray(16, 24), 0);

    setImportStatus('正在连接 MEGA 获取加密文件地址…', 8);
    const apiRes = await fetch(`https://g.api.mega.co.nz/cs?id=${Math.floor(Math.random() * 1e9)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify([{ a: 'g', g: 1, ssl: 2, p: megaInfo.fileId }])
    });
    if (!apiRes.ok) throw new Error(`MEGA API 请求失败（HTTP ${apiRes.status}）`);
    const payload = await apiRes.json();
    const item = Array.isArray(payload) ? payload[0] : payload;
    if (typeof item === 'number') {
      const errMap = {
        '-2': 'MEGA 链接参数无效',
        '-9': 'MEGA 文件不存在或已取消分享',
        '-16': 'MEGA 分享账号受限',
        '-17': '已达 MEGA 当前 IP 免费流量限额，请稍后再试或本地下载后导入'
      };
      throw new Error(errMap[String(item)] || `MEGA 接口返回错误码 ${item}`);
    }
    if (!item || !item.g) throw new Error('未能从 MEGA 获取下载地址');

    const encrypted = await streamFetchBytes(item.g, item.s || 0, 12, 58, '正在从 MEGA 下载加密数据包');
    setImportStatus('正在浏览器本地 AES-128-CTR 解密…', 62);
    const cryptoKey = await window.crypto.subtle.importKey('raw', aesKeyBytes, { name: 'AES-CTR' }, false, ['decrypt']);
    const plainBuf = await window.crypto.subtle.decrypt(
      { name: 'AES-CTR', counter: iv16, length: 64 },
      cryptoKey,
      encrypted
    );
    return new Uint8Array(plainBuf);
  }

  async function importPackBytes(bytes, label = '数据包', sourceUrl = '', rememberUrl = false) {
    let rawPack = null;
    const assetEntries = [];
    const isZip = bytes.length >= 4 && bytes[0] === 0x50 && bytes[1] === 0x4b && bytes[2] === 0x03 && bytes[3] === 0x04;

    if (isZip) {
      if (typeof window.fflate === 'undefined' || !window.fflate.unzip) {
        throw new Error('ZIP 解压引擎未加载');
      }
      setImportStatus(`正在解压 ${label}（${(bytes.length / 1024 / 1024).toFixed(1)} MB）…`, 68);
      const files = await new Promise((resolve, reject) => {
        window.fflate.unzip(bytes, (err, unzipped) => (err ? reject(err) : resolve(unzipped)));
      });
      const names = Object.keys(files);
      const packJsonName = names.find(n => n === 'pack.json' || n.endsWith('/pack.json'));
      if (!packJsonName) throw new Error('ZIP 包内未找到 pack.json');
      const prefix = packJsonName.slice(0, packJsonName.length - 'pack.json'.length);
      const dec = new TextDecoder('utf-8');
      rawPack = JSON.parse(dec.decode(files[packJsonName]));

      setImportStatus('正在提取图片资源…', 76);
      for (const fullName of names) {
        if (fullName === packJsonName || fullName.endsWith('/')) continue;
        const rel = fullName.startsWith(prefix) ? fullName.slice(prefix.length) : fullName;
        const b = files[fullName];
        if (b && b.length) {
          assetEntries.push({ path: rel.replace(/\\/g, '/'), blob: new Blob([b], { type: mimeFromPath(rel) }) });
        }
      }
    } else {
      const txt = new TextDecoder('utf-8').decode(bytes).trim();
      if (!txt.startsWith('{')) throw new Error('无法识别的数据格式（非有效 .zip 或 .json，请检查链接或密钥是否正确）');
      rawPack = JSON.parse(txt);
      setImportStatus('正在校验并写入离线存储…', 75);
    }

    rawPack.assetCount = assetEntries.length;
    rawPack.importedAt = new Date().toISOString();
    const norm = normalizePack(rawPack);

    setImportStatus(`正在写入 IndexedDB（${norm.questions.length} 题 / ${assetEntries.length} 张图）…`, 86);
    await idbPutPack(norm);
    if (assetEntries.length) {
      await idbPutAssetsBatch(norm.id, assetEntries);
    }

    if (sourceUrl && rememberUrl) {
      rootState.packUrls[norm.id] = sourceUrl;
      saveRootState();
    }

    installedPacks = (await idbGetAllPacks()).map(normalizePack);
    activatePack(norm);
    renderInstalledPacksList();
    setImportStatus(`✅ 已成功加载「${norm.name}」（${norm.questions.length} 题 · ${assetEntries.length} 张图）并永久离线缓存！`, 100);
    return norm;
  }

  async function importPackFile(file) {
    if (!file) return;
    try {
      setImportStatus(`正在读取 ${file.name}…`, 15);
      const bytes = new Uint8Array(await file.arrayBuffer());
      await importPackBytes(bytes, file.name);
    } catch (err) {
      setImportStatus(`❌ 导入失败：${err.message || err}`, null, true);
    }
  }

  async function importPackFromUrl(rawUrl, rememberUrl = true) {
    const url = String(rawUrl || '').trim();
    if (!url) {
      setImportStatus('❌ 请先粘贴 MEGA 分享链接或 HTTPS 直链', null, true);
      return;
    }
    const btn = document.getElementById('importUrlBtn');
    if (btn) btn.disabled = true;
    try {
      let bytes;
      const megaInfo = parseMegaFileLink(url);
      if (megaInfo) {
        bytes = await downloadAndDecryptMegaFile(megaInfo);
        await importPackBytes(bytes, 'MEGA 题库包', url, rememberUrl);
      } else if (/^https?:\/\//i.test(url)) {
        bytes = await streamFetchBytes(url, 0, 10, 62, '正在下载远程数据包');
        await importPackBytes(bytes, '远程题库包', url, rememberUrl);
      } else {
        throw new Error('链接格式无效，请输入 https://mega.nz/file/...#... 或 https://... 直链');
      }
    } catch (err) {
      setImportStatus(`❌ 拉取失败：${err.message || err}`, null, true);
    } finally {
      if (btn) btn.disabled = false;
    }
  }

  window.UniBankImportUrl = importPackFromUrl;

  function renderInstalledPacksList() {
    const el = document.getElementById('installedPacksList');
    if (!installedPacks.length) {
      el.innerHTML = '<div style="padding:14px;border-radius:10px;background:var(--panel-2);color:var(--muted);font-size:13px;text-align:center">暂未导入任何个人题库包（当前运行内置演示包）。</div>';
      return;
    }
    el.innerHTML = installedPacks.map(p => {
      const isAct = p.id === activePack.id;
      const prog = getPackProgress(p.id);
      const misN = Object.keys(prog.mistakes).length;
      return `
        <div class="pack-row ${isAct ? 'is-active' : ''}">
          <div>
            <div style="font-weight:800;font-size:14px">
              <span class="pill" style="background:var(--accent-soft);color:var(--accent)">${esc(p.shortBadge)}</span>
              ${esc(p.name)} ${isAct ? '<span style="color:var(--ok);font-size:12px">● 当前使用</span>' : ''}
            </div>
            <div style="font-size:12px;color:var(--muted);margin-top:3px">
              ${p.questions.length} 题 · ${p.assetCount || 0} 图 · ${p.notes.length} 节笔记 · 错题 ${misN} · v${esc(p.version)}
            </div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            ${rootState.packUrls[p.id] ? `<button type="button" class="btn btn-sm" data-sync-pack="${esc(p.id)}">🔄 从链接更新</button>` : ''}
            ${isAct ? '' : `<button type="button" class="btn btn-primary btn-sm" data-use-pack="${esc(p.id)}">切换使用</button>`}
            <button type="button" class="btn btn-sm" data-del-pack="${esc(p.id)}">🗑 删除</button>
          </div>
        </div>`;
    }).join('');

    el.querySelectorAll('[data-sync-pack]').forEach(b => {
      b.addEventListener('click', () => {
        const u = rootState.packUrls[b.dataset.syncPack];
        if (u) importPackFromUrl(u, true);
      });
    });
    el.querySelectorAll('[data-use-pack]').forEach(b => {
      b.addEventListener('click', () => {
        const found = installedPacks.find(p => p.id === b.dataset.usePack);
        if (found) { activatePack(found); renderInstalledPacksList(); }
      });
    });
    el.querySelectorAll('[data-del-pack]').forEach(b => {
      b.addEventListener('click', async () => {
        const pid = b.dataset.delPack;
        const found = installedPacks.find(p => p.id === pid);
        if (!confirm(`确定删除题库包「${found ? found.name : pid}」及其本地缓存图片吗？（错题记录会保留，重新导入即可恢复）`)) return;
        await idbDeletePackAndAssets(pid);
        installedPacks = (await idbGetAllPacks()).map(normalizePack);
        if (activePack.id === pid) {
          activatePack(installedPacks[0] || DEMO_PACK);
        } else {
          renderPackSwitcher();
        }
        renderInstalledPacksList();
      });
    });
  }

  function openPackModal() {
    renderInstalledPacksList();
    setImportStatus('', null);
    packModal.classList.add('show');
  }

  // ==========================================================
  // 11. Tabs, Events, Keyboard Shortcuts, Theme, Lightbox, PWA
  // ==========================================================
  function switchTab(tab) {
    activeTab = tab;
    document.querySelectorAll('#navTabs .nav-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
    document.querySelectorAll('.view').forEach(v => v.classList.toggle('active', v.id === 'view-' + tab));
    if (tab === 'mistakes') renderMistakesView();
    if (tab === 'reader') renderReader();
    if (tab === 'notes') renderNotes();
    if (tab === 'practice' && !practiceCur) nextPracticeQuestion();
  }

  document.querySelectorAll('#navTabs .nav-btn').forEach(b => b.addEventListener('click', () => switchTab(b.dataset.tab)));

  // Theme
  const themeBtn = document.getElementById('themeBtn');
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  function applyTheme(t) {
    rootState.theme = t;
    document.documentElement.setAttribute('data-theme', t);
    themeBtn.textContent = t === 'dark' ? '☀️ 浅色' : '🌙 深色';
    if (metaTheme) metaTheme.setAttribute('content', t === 'dark' ? '#0b1120' : '#2563eb');
    saveRootState();
  }
  applyTheme(rootState.theme);
  themeBtn.addEventListener('click', () => applyTheme(rootState.theme === 'dark' ? 'light' : 'dark'));

  // Lightbox
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  lightbox.addEventListener('click', () => lightbox.classList.remove('show'));
  document.addEventListener('click', (e) => {
    const img = e.target.closest('.q-imgs img');
    if (img && img.src) {
      lightboxImg.src = img.src;
      lightbox.classList.add('show');
    }
  });

  // Pack switcher & Modal
  document.getElementById('packSwitcher').addEventListener('change', (e) => {
    const found = installedPacks.find(p => p.id === e.target.value);
    if (found) activatePack(found);
  });
  document.getElementById('openPackMgrBtn').addEventListener('click', openPackModal);
  document.getElementById('demoImportBtn').addEventListener('click', openPackModal);
  document.getElementById('closePackModalBtn').addEventListener('click', () => packModal.classList.remove('show'));
  packModal.addEventListener('click', (e) => { if (e.target === packModal) packModal.classList.remove('show'); });

  const dropzone = document.getElementById('packDropzone');
  const fileInput = document.getElementById('packFileInput');
  dropzone.addEventListener('click', () => fileInput.click());
  fileInput.addEventListener('change', () => { if (fileInput.files[0]) importPackFile(fileInput.files[0]); fileInput.value = ''; });
  dropzone.addEventListener('dragover', (e) => { e.preventDefault(); dropzone.classList.add('dragover'); });
  dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
  dropzone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropzone.classList.remove('dragover');
    if (e.dataTransfer.files[0]) importPackFile(e.dataTransfer.files[0]);
  });

  // MEGA / Direct URL import
  const packUrlInput = document.getElementById('packUrlInput');
  document.getElementById('importUrlBtn').addEventListener('click', () => {
    importPackFromUrl(packUrlInput.value, document.getElementById('rememberPackUrlChk').checked);
  });
  packUrlInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      importPackFromUrl(packUrlInput.value, document.getElementById('rememberPackUrlChk').checked);
    }
  });

  // Progress Export / Import
  document.getElementById('exportProgressBtn').addEventListener('click', () => {
    const payload = { exportedAt: new Date().toISOString(), byPack: rootState.byPack };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `unibank-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  });
  const progInput = document.getElementById('progressFileInput');
  document.getElementById('importProgressBtn').addEventListener('click', () => progInput.click());
  progInput.addEventListener('change', async () => {
    const f = progInput.files[0];
    progInput.value = '';
    if (!f) return;
    try {
      const data = JSON.parse(await f.text());
      const incoming = data.byPack || {};
      let mergedPacks = 0;
      for (const [pid, pdata] of Object.entries(incoming)) {
        const cur = getPackProgress(pid);
        Object.assign(cur.done, pdata.done || {});
        Object.assign(cur.favs, pdata.favs || {});
        for (const [qid, cnt] of Object.entries(pdata.mistakes || {})) {
          cur.mistakes[qid] = Math.max(cur.mistakes[qid] || 0, Number(cnt) || 1);
        }
        const seenHist = new Set(cur.history.map(h => `${h.date}|${h.score}|${h.title}`));
        for (const h of (pdata.history || [])) {
          const k = `${h.date}|${h.score}|${h.title}`;
          if (!seenHist.has(k)) { cur.history.push(h); seenHist.add(k); }
        }
        cur.history.sort((a, b) => String(b.date).localeCompare(String(a.date)));
        mergedPacks++;
      }
      saveRootState();
      renderLobbyStats();
      renderInstalledPacksList();
      if (activeTab === 'mistakes') renderMistakesView();
      setImportStatus(`✅ 已成功合并 ${mergedPacks} 个题库的学习进度！`, 100);
    } catch (err) {
      setImportStatus(`❌ 进度文件解析失败：${err.message}`, null, true);
    }
  });

  // Template Schema Preview & Download
  document.getElementById('schemaSampleBox').textContent = JSON.stringify(TEMPLATE_SCHEMA, null, 2);
  document.getElementById('downloadTemplateBtn').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(TEMPLATE_SCHEMA, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'sample-pack.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  });

  // Exam Controls
  document.getElementById('startRandomExamBtn').addEventListener('click', () => startExam('random'));
  document.getElementById('pauseTimerBtn').addEventListener('click', (e) => {
    if (!exam || exam.submitted) return;
    exam.paused = !exam.paused;
    e.target.textContent = exam.paused ? '▶ 继续' : '⏸ 暂停';
  });
  document.getElementById('submitExamBtn').addEventListener('click', () => submitExam(false));
  document.getElementById('exitExamBtn').addEventListener('click', () => {
    if (exam && !exam.submitted && !confirm('确定放弃本次正在进行的模考并返回大厅吗？')) return;
    clearInterval(examTimerHandle);
    exam = null;
    document.getElementById('examActive').style.display = 'none';
    document.getElementById('examLobby').style.display = 'grid';
    renderLobbyStats();
  });
  document.getElementById('examWrongOnly').addEventListener('change', (e) => {
    if (!exam) return;
    exam.wrongOnly = e.target.checked;
    if (exam.wrongOnly) {
      const firstBad = exam.questions.findIndex((q, i) => exam.answers[i] !== q.answerIndex);
      if (firstBad >= 0) exam.curIdx = firstBad;
    }
    renderExam();
  });

  document.addEventListener('keydown', (e) => {
    if (activeTab !== 'exam' || !exam) return;
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    if (e.key === 'ArrowLeft' && exam.curIdx > 0) { exam.curIdx--; renderExam(); }
    else if (e.key === 'ArrowRight' && exam.curIdx < exam.questions.length - 1) { exam.curIdx++; renderExam(); }
    else if (!exam.submitted && /^[1-5]$/.test(e.key)) {
      const ci = Number(e.key) - 1;
      const q = exam.questions[exam.curIdx];
      if (q && q.choices && ci < q.choices.length) {
        exam.answers[exam.curIdx] = ci;
        renderExam();
      }
    }
  });

  // Practice / Reader / Notes / Mistakes controls
  document.getElementById('prRandomNextBtn').addEventListener('click', nextPracticeQuestion);
  for (const id of ['prDomain', 'prSource', 'prType']) {
    document.getElementById(id).addEventListener('change', nextPracticeQuestion);
  }
  for (const id of ['rdSearch', 'rdDomain', 'rdSource', 'rdHasImg', 'rdShowAns']) {
    document.getElementById(id).addEventListener(id === 'rdSearch' ? 'input' : 'change', renderReader);
  }
  document.getElementById('noteSearch').addEventListener('input', renderNotes);

  document.getElementById('drillMistakesBtn').addEventListener('click', () => {
    document.getElementById('prDomain').value = 'mistakes';
    document.getElementById('prSource').value = 'all';
    document.getElementById('prType').value = 'all';
    switchTab('practice');
    nextPracticeQuestion();
  });
  document.getElementById('clearMistakesBtn').addEventListener('click', () => {
    if (!confirm('确定清空当前题库的全部错题记录吗？')) return;
    getPackProgress(activePack.id).mistakes = {};
    saveRootState(); renderMistakesView(); renderLobbyStats();
  });
  document.getElementById('clearHistoryBtn').addEventListener('click', () => {
    if (!confirm('确定清空当前题库的全部模考历史记录吗？')) return;
    getPackProgress(activePack.id).history = [];
    saveRootState(); renderMistakesView(); renderLobbyStats();
  });

  // Register Service Worker for offline PWA shell caching
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  // ==========================================================
  // 12. Boot: Load Installed Packs from IndexedDB
  // ==========================================================
  async function boot() {
    try {
      installedPacks = (await idbGetAllPacks()).map(normalizePack);
      const target = installedPacks.find(p => p.id === rootState.activePackId) || installedPacks[0] || DEMO_PACK;
      activatePack(target);
    } catch {
      installedPacks = [];
      activatePack(DEMO_PACK);
    }
  }
  boot();
})();
