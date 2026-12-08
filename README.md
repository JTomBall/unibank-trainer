# UniBank · 通用多题库离线刷题与模考平台

一个**数据与规则完全由数据包驱动**的纯前端 PWA 刷题、全真模考与讲义阅读器。仓库本身仅包含通用前端外壳与本地 KaTeX 数学渲染引擎，不包含任何第三方题库内容；用户可随时导入自定义 `.zip` 或 `.json` 数据包，导入后通过浏览器 `IndexedDB` 永久离线缓存，支持手机、iPad 与桌面多端使用。

## 核心特性

- **规则内嵌数据包（零硬编码）**：科目分类（`domains`）、模考分科抽题配额（`sections`）、考试时长、分值、套卷预设（`presets`）与等级评定表（`grades`）均由数据包内的 `pack.json` 声明，导入不同学科/考试数据包即自动切换对应规则。
- **多题库包并存与切换**：可同时安装多个 `.zip` / `.json` 题库包，各自独立记录错题本、收藏夹与模考历史，支持覆盖升级且保留原有错题记录。
- **离线优先（IndexedDB + Service Worker PWA）**：大体积配图与扫描题卡存入浏览器 `IndexedDB`，导入一次后断网亦可随时使用；支持 iOS/Android「添加到主屏幕」。
- **公式与高清原图支持**：内置离线 KaTeX 渲染 LaTeX 数学公式，支持原版扫描题卡宽幅清晰展示、点击灯箱放大与隐藏全文检索词（`searchText`）。
- **跨设备进度同步**：支持一键导出/导入轻量 JSON 学习进度文件，配合个人云盘即可在多终端同步错题与成绩记录。

## 数据包规范（`pack.json`）

将 `pack.json` 与可选的 `assets/` 图片目录打包为 `.zip`（或直接使用单文件 `.json`）即可在界面右上角 **「📦 题库管理 / 导入」** 中加载：

```json
{
  "schemaVersion": 1,
  "id": "my-exam-pack",
  "name": "示例专业考试题库",
  "shortBadge": "EXAM",
  "version": "1.0.0",
  "description": "一句话介绍本题库内容与范围",
  "domains": [
    { "id": "sec1", "label": "科目一", "short": "科目一", "color": "#2563eb" },
    { "id": "sec2", "label": "科目二", "short": "科目二", "color": "#7c3aed" }
  ],
  "examConfig": {
    "title": "全真随机模考",
    "durationMin": 60,
    "pointsPerQuestion": 5,
    "maxScore": 100,
    "sections": [
      { "domain": "sec1", "label": "科目一", "count": 10 },
      { "domain": "sec2", "label": "科目二", "count": 10 }
    ],
    "presets": [],
    "grades": [
      { "min": 90, "rank": "S", "color": "#7c3aed", "range": "90–100 分", "correctHint": "18–20 题", "desc": "优秀" },
      { "min": 60, "rank": "B", "color": "#059669", "range": "60–89 分", "correctHint": "12–17 题", "desc": "合格" },
      { "min": 0,  "rank": "D", "color": "#475569", "range": "0–59 分", "correctHint": "0–11 题", "desc": "需继续巩固" }
    ]
  },
  "notesTitle": "📘 讲义笔记",
  "notes": [
    { "title": "第一章 核心概念", "content": "支持 $E=mc^2$ 公式渲染。" }
  ],
  "questions": [
    {
      "id": "q_001",
      "source": "第一章练习",
      "domain": "sec1",
      "subject": "科目一",
      "chapter": "1.1 基础",
      "qType": "mcq",
      "title": "示例选择题",
      "stem": "题干内容，支持 LaTeX：$a^2 + b^2 = c^2$",
      "choices": ["选项 A", "选项 B", "选项 C", "选项 D"],
      "answerIndex": 0,
      "answerText": "(1)",
      "explanation": "这里是详细解析。",
      "images": [],
      "answerImages": [],
      "hasLatex": true
    }
  ]
}
```
