export const siteConfig = {
  brandEn: 'ATELIER AI',
  brandZh: 'AI 研习指南',
  tagline: 'Prompt Systems, Visual Engineering & AI Field Notes',
  manifesto:
    '像设计规范手册一样清晰、克制、可交互。所有 AI 学习资料与 Prompt 卡片集以纯 Markdown 文件驱动，放入即归档。',
  edition: 'GUIDELINES V1.0 · 2026',
  githubRepo: 'https://github.com/N0tANTi/ai-atelier-archive',
  creator: {
    nameZh: '阿提',
    nameEn: 'N0tANTi',
    monogram: 'AT',
    role: 'AI 创意编程 · 实时 3D 视觉与程序化实验',
    bio: '专注用 AI 协作与纯代码打造可交互的 3D 世界、WebGL2 / GLSL 视觉实验、硬件解剖图鉴与独立工具。这里归档了全部公开作品、在线试玩与工程拆解；制作过程与视觉演示同步更新在抖音 @阿提笔记。',
    douyinHandle: '@阿提笔记',
    douyinUrl:
      'https://www.douyin.com/user/MS4wLjABAAAA5OpdCtaQhQVxNgkldy5a3vQtL3M9ZDkiHWiAuQ6h4M-B2bXyy3axGM-Hn-BrsJ6z',
    githubHandle: '@N0tANTi',
    githubUrl: 'https://github.com/N0tANTi',
    mainSiteLabel: 'archein.site',
    mainSiteUrl: 'https://archein.site/',
    focusTags: [
      'Three.js / WebGL2',
      'GLSL 着色器',
      'Blender Python',
      '等轴测解剖',
      'AI Workflow',
    ],
    sponsor: {
      enabled: true,
      headline: '请阿提喝杯咖啡',
      subtitle: 'VOLUNTARY APPRECIATION · 个人开源创作自愿赞赏',
      note: '所有 3D 交互实验、源码与笔记均免费公开。如果这些作品给过你一点灵感，欢迎扫码自愿赞赏支持持续创作。',
      wechatQr: './sponsor/wechat-qr.png',
      alipayQr: './sponsor/alipay-qr.jpg',
    },
  },
  folderCategories: {
    prompts: 'Prompt 卡片集',
    notes: '技术笔记',
    papers: '论文拆解',
    workflows: 'AI 工作流',
  } as Record<string, string>,
};
