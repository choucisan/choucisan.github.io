import type { Locale } from './config';

export interface SlideDeckCopy {
  number: string;
  kind: string;
  title: string;
  description: string;
  topics: string[];
  pages: number;
  date: string;
  size: string;
  cover: string;
  file: string;
  filename: string;
  paper?: string;
  tone: 'blue' | 'coral';
}

export interface CatalogOverride {
  title?: string;
  description?: string;
  venue?: string;
  platform?: string;
  tags?: string[];
}

export interface SiteCopy {
  meta: {
    defaultTitle: string;
    defaultDescription: string;
  };
  nav: {
    ariaLabel: string;
    publications: string;
    collections: string;
    workshops: string;
    blogs: string;
    slides: string;
    about: string;
    github: string;
    switchLanguage: string;
  };
  footer: {
    siteViews: string;
    visitors: string;
    notePrefix: string;
    noteSuffix: string;
  };
  home: {
    title: string;
    description: string;
    heroTitleLine1: string;
    heroTitleLine2Prefix: string;
    heroTitleEm: string;
    heroCopy: string;
    heroCta: string;
    publicationsHeadingPrefix: string;
    publicationsHeadingEm: string;
    publicationsHeadingSuffix: string;
    publicationsCopy: string;
    publicationsCta: string;
    collectionsHeadingPrefix: string;
    collectionsHeadingEm: string;
    collectionsHeadingSuffix: string;
    collectionsCopy: string;
    collectionsCta: string;
    workshopsHeadingPrefix: string;
    workshopsHeadingEm: string;
    workshopsHeadingSuffix: string;
    workshopsCopy: string;
    workshopsCta: string;
    blogsHeadingPrefix: string;
    blogsHeadingEm: string;
    blogsHeadingSuffix: string;
    blogsCopy: string;
    blogsCta: string;
  };
  archives: {
    all: string;
    publications: {
      title: string;
      description: string;
      heroTitle: string;
      heroLede: string;
      searchPlaceholder: (count: number) => string;
      filterAria: string;
      empty: string;
    };
    collections: {
      title: string;
      description: string;
      heroTitle: string;
      heroLede: string;
      searchPlaceholder: (count: number) => string;
      filterAria: string;
      empty: string;
    };
    workshops: {
      title: string;
      description: string;
      heroTitle: string;
      heroLede: string;
      searchPlaceholder: (count: number) => string;
      filterAria: string;
      empty: string;
    };
    blogs: {
      title: string;
      description: string;
      heroTitle: string;
      heroLede: string;
      searchPlaceholder: (count: number) => string;
      filterAria: string;
      empty: string;
    };
  };
  detail: {
    backToCollections: string;
    backToBlogs: string;
    backToWorkshops: string;
    backToPublications: string;
    liveExample: string;
    viewsLabel: string;
    tocTitle: string;
    cvprTitle: string;
    cvprLede: string;
    cvprLoading: string;
    cvprSummarizedBy: string;
    cvprSourceData: string;
    cvprCategories: string;
    cvprEmpty: string;
  };
  slides: {
    title: string;
    description: string;
    heroTitle: string;
    heroLede: string;
    libraryTitle: string;
    decksMeta: string;
    searchPlaceholder: (count: number) => string;
    slidesUnit: (pages: number) => string;
    topicsAria: string;
    downloadPdf: string;
    readPaper: string;
    empty: string;
    decks: SlideDeckCopy[];
  };
  about: {
    title: string;
    description: string;
    storyLabel: string;
    storyLead: string;
    storyQuote: string;
    aboutMeLabel: string;
    portraitAlt: string;
    displayName: string;
    introBeforeScholar: string;
    googleScholarLabel: string;
    introAfterScholar: string;
    portfolioAria: string;
    tabs: {
      publications: string;
      collections: string;
      workshops: string;
      blogs: string;
    };
    publicationFiltersAria: string;
    publicationFilters: {
      all: string;
      conference: string;
      journal: string;
      preprint: string;
    };
    publicationEmpty: string;
    actions: {
      projectPage: string;
      viewProject: string;
      liveExample: string;
      openWorkshop: string;
      readArticle: string;
    };
    contactLabel: string;
    contactAria: string;
    contactStats: {
      email: string;
      totalCitations: string;
      researchProfile: string;
      authorProfile: string;
      totalStars: string;
      monthlyDownloads: string;
      totalDownloads: string;
      likesAndCollects: string;
      updating: string;
    };
    visitorsMapLabel: string;
  };
  visitorMap: {
    loading: string;
    unavailable: string;
    collecting: string;
    visitorSingular: string;
    visitorPlural: string;
    citySingular: string;
    cityPlural: string;
    listAria: string;
    mapAria: string;
    unknownLocation: string;
  };
  catalog: {
    publications: Record<string, CatalogOverride>;
    workshops: Record<string, CatalogOverride>;
  };
}

const SLIDE_ASSETS = {
  webgym: {
    number: '01',
    pages: 24,
    size: '2.8 MB',
    cover: '/assets/slides/webgym-cover.jpg',
    file: '/slides/WebGym.pdf?v=20261123',
    filename: 'WebGym.pdf',
    paper: 'https://arxiv.org/abs/2601.02439v6',
    tone: 'blue' as const
  },
  internvideo3: {
    number: '02',
    pages: 25,
    size: '5.6 MB',
    cover: '/assets/slides/internvideo3-cover.jpg',
    file: '/slides/InternVideo3.pdf?v=20261023',
    filename: 'InternVideo3.pdf',
    tone: 'blue' as const
  },
  dapo: {
    number: '03',
    pages: 32,
    size: '2.2 MB',
    cover: '/assets/slides/dapo-cover.jpg',
    file: '/slides/DAPO.pdf?v=20261228',
    filename: 'DAPO.pdf',
    paper: 'https://arxiv.org/abs/2503.14476',
    tone: 'blue' as const
  },
  getai4geoinfo: {
    number: '04',
    pages: 14,
    size: '76 KB',
    cover: '/assets/slides/getai4geoinfo-cover.jpg',
    file: '/slides/GetAI4GeoInfo.pdf?v=20261228',
    filename: 'GetAI4GeoInfo.pdf',
    tone: 'coral' as const
  },
  getpaperinfo: {
    number: '05',
    pages: 24,
    size: '583 KB',
    cover: '/assets/slides/getpaperinfo-cover.jpg',
    file: '/slides/GetPaperInfo.pdf?v=20261228',
    filename: 'GetPaperInfo.pdf',
    tone: 'coral' as const
  },
  abr4dl: {
    number: '06',
    pages: 36,
    size: '5.6 MB',
    cover: '/assets/slides/abr4dl-cover.jpg',
    file: '/slides/ABR4DL.pdf?v=20261023',
    filename: 'ABR4DL.pdf',
    tone: 'coral' as const
  }
};

export const UI_COPY: Record<Locale, SiteCopy> = {
  en: {
    meta: {
      defaultTitle: 'OneThree',
      defaultDescription: 'Personal website for publications, datasets, projects, and research notes of choucisan.'
    },
    nav: {
      ariaLabel: 'Main navigation',
      publications: 'Publications',
      collections: 'Collections',
      workshops: 'Workshops',
      blogs: 'Blogs',
      slides: 'Slides',
      about: 'About',
      github: 'GitHub',
      switchLanguage: 'Switch language'
    },
    footer: {
      siteViews: 'Site views',
      visitors: 'Visitors',
      notePrefix: 'This website draws visual inspiration from',
      noteSuffix: ', is independently built for non-commercial purposes, and is neither affiliated with nor endorsed by it.'
    },
    home: {
      title: 'OneThree | Research, Collections, and Notes',
      description: 'OneThree is a personal website for publications, open-source datasets, projects, essays, and research notes.',
      heroTitleLine1: 'Keeping imagination',
      heroTitleLine2Prefix: 'is ',
      heroTitleEm: 'hard.',
      heroCopy: 'Explore my research, ideas, experiments, and the things I build.',
      heroCta: 'Explore my publications',
      publicationsHeadingPrefix: 'What’s ',
      publicationsHeadingEm: 'new',
      publicationsHeadingSuffix: ' on my publication',
      publicationsCopy: 'All papers are accepted by international conferences or journals.',
      publicationsCta: 'All Publications',
      collectionsHeadingPrefix: 'What’s ',
      collectionsHeadingEm: 'new',
      collectionsHeadingSuffix: ' on my Collection',
      collectionsCopy: 'Projects, datasets, and related resources are open-sourced on GitHub and Hugging Face.',
      collectionsCta: 'All Collections',
      workshopsHeadingPrefix: 'What’s ',
      workshopsHeadingEm: 'live',
      workshopsHeadingSuffix: ' in my Workshop',
      workshopsCopy: 'Interactive visualizations, live explorers, and hands-on research interfaces.',
      workshopsCta: 'All Workshops',
      blogsHeadingPrefix: 'What’s ',
      blogsHeadingEm: 'new',
      blogsHeadingSuffix: ' on my Blog',
      blogsCopy: 'Notes on computer vision, natural language processing, multimodal learning, and research practice.',
      blogsCta: 'All Blogs'
    },
    archives: {
      all: 'All',
      publications: {
        title: 'Publications | OneThree',
        description: 'Accepted papers, conference publications, and journal articles.',
        heroTitle: 'Publications, papers, and research notes',
        heroLede: 'Search accepted papers, conference work, and journal articles.',
        searchPlaceholder: (count) => `Search ${count} papers...`,
        filterAria: 'Publication filters',
        empty: 'No publications match your search yet.'
      },
      collections: {
        title: 'Collections | OneThree',
        description: 'Open-source projects, datasets, and research artifacts.',
        heroTitle: 'Collections, projects, and open resources',
        heroLede: 'Search open-source projects, datasets, and research artifacts released on GitHub and Hugging Face.',
        searchPlaceholder: (count) => `Search ${count} items...`,
        filterAria: 'Collection filters',
        empty: 'No collections match your search yet.'
      },
      workshops: {
        title: 'Workshops | OneThree',
        description: 'Interactive visualizations, live tools, and real-time research interfaces.',
        heroTitle: 'Workshops, visual tools, and live interfaces',
        heroLede: 'Search interactive visualizations, real-time explorers, and hands-on research tools.',
        searchPlaceholder: (count) => `Search ${count} workshops...`,
        filterAria: 'Workshop filters',
        empty: 'No workshops match your search yet.'
      },
      blogs: {
        title: 'Blogs | OneThree',
        description: 'Notes on computer vision, natural language processing, and research practice.',
        heroTitle: 'Blogs, notes, and research fragments',
        heroLede: 'Search notes on computer vision, natural language processing, multimodal learning, and research practice.',
        searchPlaceholder: (count) => `Search ${count} posts...`,
        filterAria: 'Blog filters',
        empty: 'No blog posts match your search yet.'
      }
    },
    detail: {
      backToCollections: '← Collections',
      backToBlogs: '← Blogs',
      backToWorkshops: '← Workshops',
      backToPublications: 'Back to publications',
      liveExample: 'Live Example',
      viewsLabel: 'views',
      tocTitle: 'Contents',
      cvprTitle: 'CVPR 2026 Paper Explorer',
      cvprLede: 'Search, classify, and read bilingual structured summaries for CVPR 2026 papers.',
      cvprLoading: 'Loading papers...',
      cvprSummarizedBy: 'Summarized by MiMo-V2.5-Pro',
      cvprSourceData: 'Source Data',
      cvprCategories: 'Categories',
      cvprEmpty: 'No matching papers.'
    },
    slides: {
      title: 'Slides | OneThree',
      description: 'Research talks, paper readings, and technical walkthroughs on multimodal intelligence, video understanding, and reasoning.',
      heroTitle: 'Slides, talks, and research walkthroughs',
      heroLede: 'Paper readings, technical presentations, and evolving research ideas in a visual format.',
      libraryTitle: 'Presentation library',
      decksMeta: 'decks · PDF · Downloadable',
      searchPlaceholder: (count) => `Search ${count} slide decks...`,
      slidesUnit: (pages) => `${pages} slides`,
      topicsAria: 'Topics',
      downloadPdf: 'Download PDF',
      readPaper: 'Read paper',
      empty: 'No slide decks match your search yet.',
      decks: [
        {
          ...SLIDE_ASSETS.webgym,
          kind: 'Paper Reading',
          title: 'WebGym: Scaling Training Environments for Visual Web Agents with Realistic Tasks',
          description: 'A walkthrough of visual web agents and WebGym, covering accessibility trees, realistic browser tasks, online reinforcement learning from successful attempts, and generalization to new websites.',
          topics: ['Web Agents', 'Online RL', 'Visual Reasoning'],
          date: 'Nov 2026'
        },
        {
          ...SLIDE_ASSETS.internvideo3,
          kind: 'Paper Reading',
          title: 'InternVideo3: Agentify Foundation Models with Multimodal Contextual Reasoning',
          description: 'A technical walkthrough of InternVideo3, covering visual-agent reasoning, M²LA cache compression, staged long-video training, benchmark results, and efficient agentic inference.',
          topics: ['Visual Agents', 'Long-Video Understanding', 'Efficient Attention'],
          date: 'Oct 2026'
        },
        {
          ...SLIDE_ASSETS.dapo,
          kind: 'Paper Reading',
          title: 'DAPO: An Open-Source LLM Reinforcement Learning System at Scale',
          description: 'A walkthrough from PPO and GRPO to DAPO for large-scale long-CoT LLM reinforcement learning, covering Clip-Higher, Dynamic Sampling, Token-Level Policy Gradient Loss, Overlong Reward Shaping, and SAPO.',
          topics: ['LLM RL', 'GRPO & PPO', 'Long-CoT Reasoning'],
          date: 'Dec 2025'
        },
        {
          ...SLIDE_ASSETS.getai4geoinfo,
          kind: 'Resource Guide',
          title: 'GetAI4GeoInfo: Curated Platforms & Open-Source Tools for GeoAI and Earth Observation',
          description: 'A curated map of GeoAI, GIS, and Earth observation platforms and libraries—covering Spatial Edge, MappingGIS, Google Earth Engine, Mapbox, OpenGeos, ESA OpenSR, MapLibre, OpenLayers, Kepler.gl, Deck.gl, Cesium, and Leaflet.',
          topics: ['GeoAI', 'GIS & Mapping', 'Earth Observation'],
          date: 'Nov 2025'
        },
        {
          ...SLIDE_ASSETS.getpaperinfo,
          kind: 'Research Guide',
          title: 'GetPaperInfo: Practical Guide to Discovering, Reading, and Reviewing Research Papers',
          description: 'A curated workflow and toolkit for tracking and reading AI papers—covering arXiv, IEEE Xplore, ACM DL, Paper Copilot, Cool Paper, Daily Papers, alphaXiv, ChatPaper, DeepScholar, and AI peer-review tools.',
          topics: ['Research Workflow', 'Paper Discovery', 'AI Tools'],
          date: 'Nov 2025'
        },
        {
          ...SLIDE_ASSETS.abr4dl,
          kind: 'Research Introduction',
          title: 'Abductive Reasoning in Deep Learning',
          description: 'An introduction to abductive reasoning from philosophy and scientific discovery to its use in language, knowledge graphs, images, videos, and questions of AI cognition.',
          topics: ['Abductive Reasoning', 'Multimodal Learning', 'AI & Cognition'],
          date: 'Jun 2025'
        }
      ]
    },
    about: {
      title: 'Zhishan Zou | OneThree',
      description: 'Zhishan Zou is a student at Beijing University of Posts and Telecommunications researching video understanding and generation, behavior and cognition, and agentic intelligence.',
      storyLabel: 'My story',
      storyLead: 'A simple belief:',
      storyQuote: 'They will not labor in vain, nor will they bear children doomed to misfortune; for they will be a people blessed by the Lord, they and their descendants with them.',
      aboutMeLabel: 'About Me',
      portraitAlt: 'Portrait of Zhishan Zou',
      displayName: 'Zhishan Zou',
      introBeforeScholar: "Hi there! 👋 I'm Zhishan Zou, an undergraduate student at Beijing University of Posts and Telecommunications. I work on representation learning, video understanding, and AI agents, with a particular interest in building AI systems that can perceive, reason, and act in dynamic environments. My publications are available on ",
      googleScholarLabel: 'Google Scholar',
      introAfterScholar: ". I'm always happy to connect, exchange ideas, and explore potential collaborations.",
      portfolioAria: 'Portfolio sections',
      tabs: {
        publications: 'Publications',
        collections: 'Collections',
        workshops: 'Workshops',
        blogs: 'Blogs'
      },
      publicationFiltersAria: 'Publication type filters',
      publicationFilters: {
        all: 'All',
        conference: 'Conference',
        journal: 'Journal',
        preprint: 'Preprints'
      },
      publicationEmpty: 'No publications in this category yet.',
      actions: {
        projectPage: 'Project Page',
        viewProject: 'View Project',
        liveExample: 'Live Example',
        openWorkshop: 'Open Workshop',
        readArticle: 'Read Article'
      },
      contactLabel: 'Contact Me',
      contactAria: 'Contact links',
      contactStats: {
        email: 'Email',
        totalCitations: 'total citations',
        researchProfile: 'Research profile',
        authorProfile: 'Author profile',
        totalStars: 'total stars',
        monthlyDownloads: 'monthly downloads',
        totalDownloads: 'total downloads',
        likesAndCollects: 'likes & collects',
        updating: 'Updating'
      },
      visitorsMapLabel: 'Visitors Map'
    },
    visitorMap: {
      loading: 'Visitor map is loading.',
      unavailable: 'Visitor map is unavailable.',
      collecting: 'Collecting city-level visitor signals.',
      visitorSingular: 'visitor',
      visitorPlural: 'visitors',
      citySingular: 'city',
      cityPlural: 'cities',
      listAria: 'Visitor cities',
      mapAria: 'City-level visitor world map',
      unknownLocation: 'Unknown location'
    },
    catalog: {
      publications: {},
      workshops: {}
    }
  },

  zh: {
    meta: {
      defaultTitle: 'OneThree',
      defaultDescription: '邹志山（choucisan）的个人网站，收录学术论文、开源数据集、项目工具与研究笔记。'
    },
    nav: {
      ariaLabel: '主导航',
      publications: '论文',
      collections: '项目集',
      workshops: '工坊',
      blogs: '博客',
      slides: '幻灯片',
      about: '关于',
      github: 'GitHub',
      switchLanguage: '切换语言'
    },
    footer: {
      siteViews: '全站浏览',
      visitors: '访客数',
      notePrefix: '本网站视觉灵感源自',
      noteSuffix: '，为非商业用途独立构建，与该网站无任何隶属或背书关系。'
    },
    home: {
      title: 'OneThree | 研究、开源项目与技术笔记',
      description: 'OneThree 是个人学术与开源主页，分享论文发表、开源数据集、交互工具、演讲幻灯片与研究笔记。',
      heroTitleLine1: '保持想象力',
      heroTitleLine2Prefix: '并不',
      heroTitleEm: '容易。',
      heroCopy: '探索我的学术研究、想法实验、开源项目与正在构建的一切。',
      heroCta: '浏览我的论文',
      publicationsHeadingPrefix: '最新',
      publicationsHeadingEm: '发表',
      publicationsHeadingSuffix: '的学术论文',
      publicationsCopy: '所有论文均发表于国际顶级学术会议、期刊或预印本平台。',
      publicationsCta: '全部论文',
      collectionsHeadingPrefix: '最新',
      collectionsHeadingEm: '开源',
      collectionsHeadingSuffix: '的项目与数据集',
      collectionsCopy: '项目、数据集及相关资源均已开源至 GitHub 与 Hugging Face。',
      collectionsCta: '全部项目集',
      workshopsHeadingPrefix: '正在',
      workshopsHeadingEm: '运行',
      workshopsHeadingSuffix: '的交互工坊',
      workshopsCopy: '交互式可视化、实时数据检索器与可上手体验的研究界面。',
      workshopsCta: '全部工坊',
      blogsHeadingPrefix: '最新',
      blogsHeadingEm: '发布',
      blogsHeadingSuffix: '的博客与笔记',
      blogsCopy: '关于计算机视觉、自然语言处理、多模态学习与科研实践的思考记录。',
      blogsCta: '全部博客'
    },
    archives: {
      all: '全部',
      publications: {
        title: '论文 | OneThree',
        description: '国际会议论文、期刊文章与最新研究预印本。',
        heroTitle: '学术论文与研究成果',
        heroLede: '检索已录用论文、会议工作、期刊文章与研究预印本。',
        searchPlaceholder: (count) => `搜索 ${count} 篇论文...`,
        filterAria: '论文筛选',
        empty: '暂时没有匹配该搜索条件的论文。'
      },
      collections: {
        title: '项目集 | OneThree',
        description: '开源项目、公开数据集与科研工具资源。',
        heroTitle: '项目集、数据集与开源资源',
        heroLede: '搜索发布在 GitHub 与 Hugging Face 上的开源项目、数据集和研究工具。',
        searchPlaceholder: (count) => `搜索 ${count} 个项目...`,
        filterAria: '项目筛选',
        empty: '暂时没有匹配该搜索条件的项目。'
      },
      workshops: {
        title: '工坊 | OneThree',
        description: '交互式可视化、在线数据查询工具与实时研究界面。',
        heroTitle: '交互工坊、可视化工具与在线应用',
        heroLede: '探索交互式可视化界面、实时检索工具与可上手体验的科研应用。',
        searchPlaceholder: (count) => `搜索 ${count} 个工坊...`,
        filterAria: '工坊筛选',
        empty: '暂时没有匹配该搜索条件的工坊。'
      },
      blogs: {
        title: '博客 | OneThree',
        description: '计算机视觉、自然语言处理、多模态学习与科研实践笔记。',
        heroTitle: '博客、思考与研究碎片',
        heroLede: '检索关于计算机视觉、自然语言处理、多模态学习与科研实践的文章笔记。',
        searchPlaceholder: (count) => `搜索 ${count} 篇文章...`,
        filterAria: '博客筛选',
        empty: '暂时没有匹配该搜索条件的文章。'
      }
    },
    detail: {
      backToCollections: '← 返回项目集',
      backToBlogs: '← 返回博客',
      backToWorkshops: '← 返回工坊',
      backToPublications: '返回论文列表',
      liveExample: '在线示例',
      viewsLabel: '浏览',
      tocTitle: '目录',
      cvprTitle: 'CVPR 2026 论文浏览器',
      cvprLede: '检索、分类浏览并阅读 CVPR 2026 论文的中英双语结构化解读。',
      cvprLoading: '正在加载论文...',
      cvprSummarizedBy: '由 MiMo-V2.5-Pro 总结',
      cvprSourceData: '原始数据',
      cvprCategories: '分类',
      cvprEmpty: '没有匹配的论文。'
    },
    slides: {
      title: '幻灯片 | OneThree',
      description: '关于多模态智能、视频理解与推理的学术报告、论文精读与技术演示。',
      heroTitle: '幻灯片、报告与研究导读',
      heroLede: '以视觉化形式整理的论文精读、技术分享与研究思路梳理。',
      libraryTitle: '演示文稿库',
      decksMeta: '份讲稿 · PDF · 支持下载',
      searchPlaceholder: (count) => `搜索 ${count} 份幻灯片...`,
      slidesUnit: (pages) => `${pages} 页`,
      topicsAria: '主题标签',
      downloadPdf: '下载 PDF',
      readPaper: '阅读原论文',
      empty: '暂时没有匹配的幻灯片。',
      decks: [
        {
          ...SLIDE_ASSETS.webgym,
          kind: '论文精读',
          title: 'WebGym：用真实任务扩展视觉网页智能体训练环境',
          description: '深入解读视觉网页智能体与 WebGym，涵盖无障碍树建模、真实浏览器任务、基于成功轨迹的在线强化学习以及向新网站的泛化能力。',
          topics: ['网页智能体', '在线强化学习', '视觉推理'],
          date: '2026年11月'
        },
        {
          ...SLIDE_ASSETS.internvideo3,
          kind: '论文精读',
          title: 'InternVideo3：以多模态上下文推理赋予基础模型智能体能力',
          description: '系统梳理 InternVideo3 的技术细节，涵盖视觉智能体推理、M²LA 缓存压缩、分阶段长视频训练、基准评测表现及高效智能体推理。',
          topics: ['视觉智能体', '长视频理解', '高效注意力'],
          date: '2026年10月'
        },
        {
          ...SLIDE_ASSETS.dapo,
          kind: '论文精读',
          title: 'DAPO：面向大规模长思维链的大语言模型开源强化学习系统',
          description: '从 PPO 与 GRPO 出发系统梳理 DAPO 算法原理，详解 Clip-Higher、动态采样（Dynamic Sampling）、Token 级策略梯度损失、过长奖励塑形及 SAPO 等关键技术。',
          topics: ['大模型强化学习', 'GRPO 与 PPO', '长思维链推理'],
          date: '2025年12月'
        },
        {
          ...SLIDE_ASSETS.getai4geoinfo,
          kind: '资源导览',
          title: 'GetAI4GeoInfo：地理空间智能（GeoAI）与地球观测精选平台和开源工具',
          description: '汇总 GeoAI、GIS 与地球观测领域的精选平台与开源地图库，涵盖 Spatial Edge、MappingGIS、Google Earth Engine、Mapbox、OpenGeos、ESA OpenSR、MapLibre、OpenLayers、Kepler.gl、Deck.gl、Cesium 与 Leaflet。',
          topics: ['GeoAI', 'GIS 与地图', '地球观测'],
          date: '2025年11月'
        },
        {
          ...SLIDE_ASSETS.getpaperinfo,
          kind: '科研指南',
          title: 'GetPaperInfo：学术论文检索、阅读与审稿实用工具指南',
          description: '系统整理 AI 论文追踪、阅读与审稿工作流，涵盖 arXiv、IEEE Xplore、ACM DL、Paper Copilot、Cool Paper、Daily Papers、alphaXiv、ChatPaper、DeepScholar 及智能体审稿工具。',
          topics: ['科研工作流', '论文检索', 'AI 工具'],
          date: '2025年11月'
        },
        {
          ...SLIDE_ASSETS.abr4dl,
          kind: '研究导论',
          title: '深度学习中的溯因推理（Abductive Reasoning）',
          description: '从哲学与科学发现出发，介绍溯因推理在自然语言、知识图谱、图像、视频以及人工智能认知问题中的演进与应用。',
          topics: ['溯因推理', '多模态学习', 'AI 与认知'],
          date: '2025年6月'
        }
      ]
    },
    about: {
      title: '邹志山 | OneThree',
      description: '邹志山，北京邮电大学学生，研究方向包括视频理解与生成、行为与认知以及智能体智能。',
      storyLabel: '我的信念',
      storyLead: '一个简单的信念：',
      storyQuote: '他们必不徒然劳碌，所生产的，也不遭灾害，因为都是蒙耶和华赐福的后裔，他们的子孙也是如此。',
      aboutMeLabel: '关于我',
      portraitAlt: '邹志山的个人照片',
      displayName: '邹志山（Zhishan Zou）',
      introBeforeScholar: '你好！👋 我是邹志山，目前就读于北京邮电大学本科。我的研究兴趣集中在表征学习、视频理解与 AI 智能体，尤其关注如何构建能够在动态环境中感知、推理与行动的人工智能系统。你可以在 ',
      googleScholarLabel: 'Google Scholar',
      introAfterScholar: ' 上查看我的论文发表记录。非常欢迎交流想法、探讨学术或展开合作！',
      portfolioAria: '个人作品分区',
      tabs: {
        publications: '论文',
        collections: '项目集',
        workshops: '工坊',
        blogs: '博客'
      },
      publicationFiltersAria: '论文类型筛选',
      publicationFilters: {
        all: '全部',
        conference: '会议论文',
        journal: '期刊论文',
        preprint: '预印本'
      },
      publicationEmpty: '该分类下暂无论文。',
      actions: {
        projectPage: '项目主页',
        viewProject: '查看详情',
        liveExample: '在线示例',
        openWorkshop: '进入工坊',
        readArticle: '阅读全文'
      },
      contactLabel: '联系我',
      contactAria: '联系方式与主页链接',
      contactStats: {
        email: '邮箱',
        totalCitations: '总引用数',
        researchProfile: '学术主页',
        authorProfile: '作者档案',
        totalStars: '总星标数',
        monthlyDownloads: '月下载量',
        totalDownloads: '总下载量',
        likesAndCollects: '获赞与收藏',
        updating: '更新中'
      },
      visitorsMapLabel: '访客地图'
    },
    visitorMap: {
      loading: '正在加载访客地图...',
      unavailable: '访客地图暂不可用。',
      collecting: '正在收集城市级访客信号。',
      visitorSingular: '位访客',
      visitorPlural: '位访客',
      citySingular: '座城市',
      cityPlural: '座城市',
      listAria: '访客城市列表',
      mapAria: '城市级全球访客地图',
      unknownLocation: '未知地区'
    },
    catalog: {
      publications: {
        poplar: {
          description: '一个可复现的 Specify-Render-Inspect 三阶段流水线，用于构建可定制、可溯源且质量可审计的以人为中心图文数据集。',
          venue: '预印本',
          tags: ['图像合成', '以人为中心生成', '数据集构建', '质量控制', '扩散模型']
        },
        'self-in-space': {
          description: '提出 SIS-Bench 以评估无人机具身智能在航拍视频中的感知、记忆与推理层面的自我意识与空间认知能力，并提出运动感知表征 SIS-Motion 提升下游决策表现。',
          tags: ['视频理解', '基准评测', '航空智能', '空间智能', '自我意识', '具身智能', 'MLLM', '多媒体', 'CCF-A', '光流']
        }
      },
      workshops: {
        cvpr2026intro: {
          title: 'CVPR 2026 论文浏览器',
          description: '支持检索、分类浏览并阅读 CVPR 2026 论文六维结构化解读的双语可视化平台。',
          platform: '可视化工具',
          tags: ['CVPR', '计算机视觉', '论文检索', '可视化', '双语']
        },
        gaokao_compass: {
          title: '2025 高考志愿罗盘',
          description: '面向中国 2025 年高考的交互式录取数据查询平台，打通一分一段位次、招生计划、院校线与专业录取线。',
          platform: '可视化工具',
          tags: ['高考', '招生录取', '院校查询', '数据平台', '教育']
        },
        lab_safety: {
          title: '北邮实验室安全考试题库',
          description: '支持检索与浏览 2,796 道北京邮电大学实验室安全考试题目，可按题型筛选、查看参考答案并下载完整题库。',
          platform: '可视化工具',
          tags: ['实验室安全', '题库', '教育', '关键词搜索', '北邮']
        }
      }
    }
  },

  ja: {
    meta: {
      defaultTitle: 'OneThree',
      defaultDescription: '鄒志山（choucisan）の個人サイト。論文、オープンソースデータセット、プロジェクト、研究ノートを公開しています。'
    },
    nav: {
      ariaLabel: 'メインナビゲーション',
      publications: '論文',
      collections: 'コレクション',
      workshops: 'ワークショップ',
      blogs: 'ブログ',
      slides: 'スライド',
      about: 'プロフィール',
      github: 'GitHub',
      switchLanguage: '言語を切り替え'
    },
    footer: {
      siteViews: '総閲覧数',
      visitors: '訪問者数',
      notePrefix: '本サイトのビジュアルは',
      noteSuffix: 'から着想を得ており、非営利目的で独自に制作されたもので、提携・推奨関係はありません。'
    },
    home: {
      title: 'OneThree | 研究・コレクション・技術ノート',
      description: 'OneThree は、論文発表、オープンソースデータセット、プロジェクト、スライド、研究ノートをまとめた個人サイトです。',
      heroTitleLine1: '想像力を保ち続けることは、',
      heroTitleLine2Prefix: '',
      heroTitleEm: 'たやすくない。',
      heroCopy: '研究活動、アイデア、実験、そして日々つくっているものを紹介します。',
      heroCta: '論文一覧を見る',
      publicationsHeadingPrefix: '最新の',
      publicationsHeadingEm: '研究論文',
      publicationsHeadingSuffix: '',
      publicationsCopy: '国際会議・論文誌・プレプリントとして公開している研究成果です。',
      publicationsCta: 'すべての論文',
      collectionsHeadingPrefix: '最新の',
      collectionsHeadingEm: 'コレクション',
      collectionsHeadingSuffix: '',
      collectionsCopy: 'プロジェクト、データセット、関連リソースを GitHub と Hugging Face で公開しています。',
      collectionsCta: 'すべてのコレクション',
      workshopsHeadingPrefix: '公開中の',
      workshopsHeadingEm: 'ワークショップ',
      workshopsHeadingSuffix: '',
      workshopsCopy: 'インタラクティブな可視化ツール、リアルタイム検索、体験できる研究インターフェース。',
      workshopsCta: 'すべてのワークショップ',
      blogsHeadingPrefix: '最新の',
      blogsHeadingEm: 'ブログ記事',
      blogsHeadingSuffix: '',
      blogsCopy: 'コンピュータビジョン、自然言語処理、マルチモーダル学習、研究実践に関するノート。',
      blogsCta: 'すべてのブログ'
    },
    archives: {
      all: 'すべて',
      publications: {
        title: '論文 | OneThree',
        description: '国際会議論文、学術誌論文、プレプリント一覧。',
        heroTitle: '論文・研究発表・リサーチノート',
        heroLede: '採択された国際会議論文、論文誌、プレプリントを検索できます。',
        searchPlaceholder: (count) => `${count} 件の論文を検索...`,
        filterAria: '論文フィルター',
        empty: '条件に一致する論文はまだありません。'
      },
      collections: {
        title: 'コレクション | OneThree',
        description: 'オープンソースプロジェクト、データセット、研究リソース。',
        heroTitle: 'コレクション・プロジェクト・公開リソース',
        heroLede: 'GitHub や Hugging Face で公開しているオープンソースプロジェクトやデータセットを検索できます。',
        searchPlaceholder: (count) => `${count} 件のアイテムを検索...`,
        filterAria: 'コレクションフィルター',
        empty: '条件に一致するコレクションはまだありません。'
      },
      workshops: {
        title: 'ワークショップ | OneThree',
        description: 'インタラクティブな可視化、ライブツール、リアルタイム研究インターフェース。',
        heroTitle: 'ワークショップ・可視化ツール・ライブUI',
        heroLede: 'インタラクティブな可視化やリアルタイム検索ツールを体験できます。',
        searchPlaceholder: (count) => `${count} 件のワークショップを検索...`,
        filterAria: 'ワークショップフィルター',
        empty: '条件に一致するワークショップはまだありません。'
      },
      blogs: {
        title: 'ブログ | OneThree',
        description: 'コンピュータビジョン、自然言語処理、マルチモーダル学習と研究実践のノート。',
        heroTitle: 'ブログ・ノート・研究の断片',
        heroLede: 'コンピュータビジョン、自然言語処理、マルチモーダル学習や研究実践のノートを検索できます。',
        searchPlaceholder: (count) => `${count} 件の記事を検索...`,
        filterAria: 'ブログフィルター',
        empty: '条件に一致するブログ記事はまだありません。'
      }
    },
    detail: {
      backToCollections: '← コレクション一覧',
      backToBlogs: '← ブログ一覧',
      backToWorkshops: '← ワークショップ一覧',
      backToPublications: '論文一覧へ戻る',
      liveExample: 'ライブデモ',
      viewsLabel: '閲覧',
      tocTitle: '目次',
      cvprTitle: 'CVPR 2026 論文エクスプローラー',
      cvprLede: 'CVPR 2026 論文の構造化サマリーを検索・分類して閲覧できます（英・中対応）。',
      cvprLoading: '論文を読み込み中...',
      cvprSummarizedBy: 'MiMo-V2.5-Pro による要約',
      cvprSourceData: '元データ',
      cvprCategories: 'カテゴリー',
      cvprEmpty: '一致する論文が見つかりません。'
    },
    slides: {
      title: 'スライド | OneThree',
      description: 'マルチモーダル知能、動画理解、推論に関する研究発表・論文紹介・技術スライド。',
      heroTitle: 'スライド・発表資料・研究ウォークスルー',
      heroLede: '論文紹介、技術プレゼンテーション、発展中の研究アイデアをビジュアルにまとめています。',
      libraryTitle: 'プレゼンテーションライブラリ',
      decksMeta: '本のスライド · PDF · ダウンロード可能',
      searchPlaceholder: (count) => `${count} 本のスライドを検索...`,
      slidesUnit: (pages) => `${pages} 枚`,
      topicsAria: 'トピック',
      downloadPdf: 'PDF をダウンロード',
      readPaper: '論文を読む',
      empty: '条件に一致するスライドはまだありません。',
      decks: [
        {
          ...SLIDE_ASSETS.webgym,
          kind: '論文紹介',
          title: 'WebGym：現実的なタスクで視覚 Web エージェントの訓練環境をスケールする',
          description: '視覚 Web エージェントと WebGym の技術解説。アクセシビリティツリー、実ブラウザタスク、成功試行からのオンライン強化学習、新規サイトへの汎化を網羅します。',
          topics: ['Web エージェント', 'オンライン強化学習', '視覚推論'],
          date: '2026年11月'
        },
        {
          ...SLIDE_ASSETS.internvideo3,
          kind: '論文紹介',
          title: 'InternVideo3：マルチモーダル文脈推論による基盤モデルのエージェント化',
          description: 'InternVideo3 の技術解説。視覚エージェント推論、M²LA キャッシュ圧縮、段階的長尺動画学習、ベンチマーク結果、高効率なエージェント推論を紹介します。',
          topics: ['視覚エージェント', '長尺動画理解', '効率的アテンション'],
          date: '2026年10月'
        },
        {
          ...SLIDE_ASSETS.dapo,
          kind: '論文紹介',
          title: 'DAPO：大規模 LLM のためのオープンソース強化学習システム',
          description: 'PPO・GRPO から DAPO への発展を解説。長尺 CoT 推論向け強化学習における Clip-Higher、動的サンプリング、トークン単位ポリシー勾配損失、過長応答の報酬整形、SAPO を網羅します。',
          topics: ['LLM 強化学習', 'GRPO と PPO', '長尺 CoT 推論'],
          date: '2025年12月'
        },
        {
          ...SLIDE_ASSETS.getai4geoinfo,
          kind: 'リソースガイド',
          title: 'GetAI4GeoInfo：GeoAI・地球観測向けプラットフォーム＆オープンソースツール集',
          description: 'GeoAI・GIS・地球観測の主要リソースを一覧整理。Spatial Edge、MappingGIS、Google Earth Engine、Mapbox、OpenGeos、ESA OpenSR、MapLibre、OpenLayers、Kepler.gl、Deck.gl、Cesium、Leaflet を紹介します。',
          topics: ['GeoAI', 'GIS・マッピング', '地球観測'],
          date: '2025年11月'
        },
        {
          ...SLIDE_ASSETS.getpaperinfo,
          kind: '研究ガイド',
          title: 'GetPaperInfo：論文の探索・精読・査読に役立つ実践ツールガイド',
          description: 'AI 論文の収集・読解・レビューを支えるワークフローと主要ツールを網羅。arXiv、IEEE Xplore、ACM DL、Paper Copilot、Cool Paper、Daily Papers、alphaXiv、ChatPaper、DeepScholar、AI 査読ツールを紹介します。',
          topics: ['研究ワークフロー', '論文検索', 'AI ツール'],
          date: '2025年11月'
        },
        {
          ...SLIDE_ASSETS.abr4dl,
          kind: '研究入門',
          title: '深層学習におけるアブダクション推論（Abductive Reasoning）',
          description: '哲学や科学的発見から、言語・知識グラフ・画像・動画、そして AI の認知問題に至るまで、アブダクション推論の基礎と応用を紹介します。',
          topics: ['アブダクション推論', 'マルチモーダル学習', 'AI と認知'],
          date: '2025年6月'
        }
      ]
    },
    about: {
      title: 'Zhishan Zou（鄒志山） | OneThree',
      description: '北京郵電大学の学生・鄒志山（Zhishan Zou）。動画理解・生成、行動と認知、エージェント知能を研究しています。',
      storyLabel: '信条',
      storyLead: 'シンプルな信念：',
      storyQuote: '彼らはむだに労することなく、災いにあうために子を産むこともない。彼らは主に祝福された者のすえであり、その子孫もまた同様だからである。',
      aboutMeLabel: '自己紹介',
      portraitAlt: 'Zhishan Zou のポートレート',
      displayName: 'Zhishan Zou（鄒志山）',
      introBeforeScholar: 'こんにちは！👋 北京郵電大学に在籍する学部生の Zhishan Zou（鄒志山）です。表現学習、動画理解、AI エージェントを研究しており、動的な環境の中で知覚・推論・行動できる AI システムの構築に特に関心があります。論文一覧は ',
      googleScholarLabel: 'Google Scholar',
      introAfterScholar: ' でご覧いただけます。アイデアの交換や共同研究のご相談など、いつでもお気軽にご連絡ください。',
      portfolioAria: 'ポートフォリオセクション',
      tabs: {
        publications: '論文',
        collections: 'コレクション',
        workshops: 'ワークショップ',
        blogs: 'ブログ'
      },
      publicationFiltersAria: '論文タイプフィルター',
      publicationFilters: {
        all: 'すべて',
        conference: '国際会議',
        journal: '学術誌',
        preprint: 'プレプリント'
      },
      publicationEmpty: 'このカテゴリーの論文はまだありません。',
      actions: {
        projectPage: 'プロジェクトページ',
        viewProject: '詳細を見る',
        liveExample: 'ライブデモ',
        openWorkshop: 'ワークショップを開く',
        readArticle: '記事を読む'
      },
      contactLabel: '連絡先',
      contactAria: '連絡先・外部リンク',
      contactStats: {
        email: 'メール',
        totalCitations: '総被引用数',
        researchProfile: '研究プロフィール',
        authorProfile: '著者プロフィール',
        totalStars: '総スター数',
        monthlyDownloads: '月間ダウンロード',
        totalDownloads: '総ダウンロード',
        likesAndCollects: 'いいね・保存',
        updating: '更新中'
      },
      visitorsMapLabel: '訪問者マップ'
    },
    visitorMap: {
      loading: '訪問者マップを読み込み中...',
      unavailable: '訪問者マップは現在利用できません。',
      collecting: '都市別の訪問者データを収集中です。',
      visitorSingular: '人',
      visitorPlural: '人',
      citySingular: '都市',
      cityPlural: '都市',
      listAria: '訪問者の都市一覧',
      mapAria: '都市別ワールド訪問者マップ',
      unknownLocation: '不明な地域'
    },
    catalog: {
      publications: {
        poplar: {
          description: '明確な来歴管理と監査可能な品質管理を備えた、カスタマイズ可能な人物中心の画像・テキストデータセットを構築するための再現可能な Specify-Render-Inspect パイプライン。',
          venue: 'プレプリント',
          tags: ['画像合成', '人物中心生成', 'データセット構築', '品質管理', '拡散モデル']
        },
        'self-in-space': {
          description: '空撮動画理解における知覚・記憶・推論にわたる自己認識と空間認知を評価する SIS-Bench と、UAV の身体性知覚・記憶・意思決定を向上させる運動認識表現 SIS-Motion を提案。',
          tags: ['動画理解', 'ベンチマーク', '空撮知能', '空間知能', '自己認識', '身体性知能', 'MLLM', 'マルチメディア', 'CCF-A', 'オプティカルフロー']
        }
      },
      workshops: {
        cvpr2026intro: {
          title: 'CVPR 2026 論文エクスプローラー',
          description: 'CVPR 2026 論文の 6 軸構造化紹介を検索・分類・閲覧できるバイリンガル可視化プラットフォーム。',
          platform: '可視化ツール',
          tags: ['CVPR', 'コンピュータビジョン', '論文検索', '可視化', 'バイリンガル']
        },
        gaokao_compass: {
          title: '2025 中国高考入試データコンパス',
          description: '2025 年中国大学統一入試（高考）の得点順位・募集計画・大学別および専攻別の合格ラインを横断検索できる対話型プラットフォーム。',
          platform: '可視化ツール',
          tags: ['高考', '入試データ', '大学検索', 'データプラットフォーム', '教育']
        },
        lab_safety: {
          title: '北京郵電大学 実験室安全試験問題集',
          description: '北京郵電大学の実験室安全試験問題 2,796 問を検索・閲覧し、問題形式での絞り込みや解答表示、データダウンロードができるツール。',
          platform: '可視化ツール',
          tags: ['実験室安全', '問題集', '教育', 'キーワード検索', 'BUPT']
        }
      }
    }
  },

  ko: {
    meta: {
      defaultTitle: 'OneThree',
      defaultDescription: 'Zhishan Zou(choucisan)의 개인 웹사이트입니다. 논문, 오픈소스 데이터셋, 프로젝트 및 연구 노트를 공유합니다.'
    },
    nav: {
      ariaLabel: '주요 내비게이션',
      publications: '논문',
      collections: '컬렉션',
      workshops: '워크숍',
      blogs: '블로그',
      slides: '슬라이드',
      about: '소개',
      github: 'GitHub',
      switchLanguage: '언어 변경'
    },
    footer: {
      siteViews: '총 조회수',
      visitors: '방문자',
      notePrefix: '이 웹사이트는',
      noteSuffix: '에서 시각적 영감을 받아 비상업적 목적으로 독립 제작되었으며, 해당 사이트와 제휴하거나 보증받지 않았습니다.'
    },
    home: {
      title: 'OneThree | 연구, 오픈소스 컬렉션 및 노트',
      description: 'OneThree는 논문, 오픈소스 데이터셋, 프로젝트, 발표 자료 및 연구 노트를 담은 개인 웹사이트입니다.',
      heroTitleLine1: '상상력을 지키는 일은',
      heroTitleLine2Prefix: '',
      heroTitleEm: '쉽지 않다.',
      heroCopy: '저의 연구, 아이디어, 실험, 그리고 직접 만들어 가는 프로젝트들을 살펴보세요.',
      heroCta: '논문 살펴보기',
      publicationsHeadingPrefix: '최신 ',
      publicationsHeadingEm: '연구 논문',
      publicationsHeadingSuffix: '',
      publicationsCopy: '국제 학술대회, 저널 및 프리프린트에 발표된 논문들입니다.',
      publicationsCta: '전체 논문',
      collectionsHeadingPrefix: '최신 ',
      collectionsHeadingEm: '컬렉션',
      collectionsHeadingSuffix: '',
      collectionsCopy: '프로젝트, 데이터셋 및 관련 리소스를 GitHub와 Hugging Face에 오픈소스로 공개합니다.',
      collectionsCta: '전체 컬렉션',
      workshopsHeadingPrefix: '실시간 ',
      workshopsHeadingEm: '워크숍',
      workshopsHeadingSuffix: '',
      workshopsCopy: '인터랙티브 시각화, 실시간 탐색기, 직접 체험할 수 있는 연구 인터페이스.',
      workshopsCta: '전체 워크숍',
      blogsHeadingPrefix: '최신 ',
      blogsHeadingEm: '블로그',
      blogsHeadingSuffix: '',
      blogsCopy: '컴퓨터 비전, 자연어 처리, 멀티모달 학습 및 연구 실무에 대한 노트.',
      blogsCta: '전체 블로그'
    },
    archives: {
      all: '전체',
      publications: {
        title: '논문 | OneThree',
        description: '국제 학술대회 논문, 저널 게재 논문 및 연구 프리프린트.',
        heroTitle: '논문, 연구 성과 및 리서치 노트',
        heroLede: '게재된 학술대회 논문, 저널 논문 및 프리프린트를 검색해 보세요.',
        searchPlaceholder: (count) => `${count}편의 논문 검색...`,
        filterAria: '논문 필터',
        empty: '검색 조건에 일치하는 논문이 없습니다.'
      },
      collections: {
        title: '컬렉션 | OneThree',
        description: '오픈소스 프로젝트, 데이터셋 및 연구 아티팩트.',
        heroTitle: '컬렉션, 프로젝트 및 오픈 리소스',
        heroLede: 'GitHub와 Hugging Face에 공개된 오픈소스 프로젝트, 데이터셋, 연구 도구를 검색해 보세요.',
        searchPlaceholder: (count) => `${count}개의 항목 검색...`,
        filterAria: '컬렉션 필터',
        empty: '검색 조건에 일치하는 컬렉션이 없습니다.'
      },
      workshops: {
        title: '워크숍 | OneThree',
        description: '인터랙티브 시각화, 라이브 도구 및 실시간 연구 인터페이스.',
        heroTitle: '워크숍, 시각화 도구 및 라이브 인터페이스',
        heroLede: '인터랙티브 시각화와 실시간 탐색기, 체험형 연구 도구를 만나보세요.',
        searchPlaceholder: (count) => `${count}개의 워크숍 검색...`,
        filterAria: '워크숍 필터',
        empty: '검색 조건에 일치하는 워크숍이 없습니다.'
      },
      blogs: {
        title: '블로그 | OneThree',
        description: '컴퓨터 비전, 자연어 처리, 멀티모달 학습과 연구 실무 노트.',
        heroTitle: '블로그, 노트 및 연구 기록',
        heroLede: '컴퓨터 비전, 자연어 처리, 멀티모달 학습 및 연구 경험에 관한 글을 검색해 보세요.',
        searchPlaceholder: (count) => `${count}개의 글 검색...`,
        filterAria: '블로그 필터',
        empty: '검색 조건에 일치하는 블로그 글이 없습니다.'
      }
    },
    detail: {
      backToCollections: '← 컬렉션 목록',
      backToBlogs: '← 블로그 목록',
      backToWorkshops: '← 워크숍 목록',
      backToPublications: '논문 목록으로 돌아가기',
      liveExample: '라이브 데모',
      viewsLabel: '조회',
      tocTitle: '목차',
      cvprTitle: 'CVPR 2026 논문 탐색기',
      cvprLede: 'CVPR 2026 논문의 구조화된 영/중 요약을 검색, 분류하고 읽어보세요.',
      cvprLoading: '논문을 불러오는 중...',
      cvprSummarizedBy: 'MiMo-V2.5-Pro 요약',
      cvprSourceData: '원본 데이터',
      cvprCategories: '카테고리',
      cvprEmpty: '일치하는 논문이 없습니다.'
    },
    slides: {
      title: '슬라이드 | OneThree',
      description: '멀티모달 지능, 비디오 이해 및 추론에 관한 연구 발표, 논문 리딩 및 기술 워크스루.',
      heroTitle: '슬라이드, 발표 및 연구 워크스루',
      heroLede: '논문 리딩, 기술 발표 자료, 발전 중인 연구 아이디어를 시각적으로 정리했습니다.',
      libraryTitle: '프레젠테이션 라이브러리',
      decksMeta: '개 덱 · PDF · 다운로드 가능',
      searchPlaceholder: (count) => `${count}개의 슬라이드 검색...`,
      slidesUnit: (pages) => `${pages}장`,
      topicsAria: '주제',
      downloadPdf: 'PDF 다운로드',
      readPaper: '논문 보기',
      empty: '검색 조건에 일치하는 슬라이드가 없습니다.',
      decks: [
        {
          ...SLIDE_ASSETS.webgym,
          kind: '논문 리딩',
          title: 'WebGym: 현실적인 과제로 시각 웹 에이전트 학습 환경 확장하기',
          description: '시각 웹 에이전트와 WebGym에 대한 해설로, 접근성 트리, 실제 브라우저 작업, 성공 시도 기반 온라인 강화학습 및 신규 웹사이트 일반화를 다룹니다.',
          topics: ['웹 에이전트', '온라인 강화학습', '시각 추론'],
          date: '2026년 11월'
        },
        {
          ...SLIDE_ASSETS.internvideo3,
          kind: '논문 리딩',
          title: 'InternVideo3: 멀티모달 맥락 추론으로 파운데이션 모델의 에이전트화',
          description: '시각 에이전트 추론, M²LA 캐시 압축, 단계적 장시간 비디오 학습, 벤치마크 결과 및 효율적인 에이전트 추론을 다루는 InternVideo3 기술 해설입니다.',
          topics: ['시각 에이전트', '장시간 비디오 이해', '효율적 어텐션'],
          date: '2026년 10월'
        },
        {
          ...SLIDE_ASSETS.dapo,
          kind: '논문 리딩',
          title: 'DAPO: 대규모 LLM을 위한 오픈소스 강화학습 시스템',
          description: 'PPO와 GRPO에서 DAPO로 이어지는 대규모 장문 CoT 강화학습 해설로, Clip-Higher, 동적 샘플링, 토큰 단위 정책 경사 손실, 과장 응답 보상 형성 및 SAPO를 다룹니다.',
          topics: ['LLM 강화학습', 'GRPO & PPO', '장문 CoT 추론'],
          date: '2025년 12월'
        },
        {
          ...SLIDE_ASSETS.getai4geoinfo,
          kind: '리소스 가이드',
          title: 'GetAI4GeoInfo: GeoAI 및 지구 관측을 위한 핵심 플랫폼과 오픈소스 도구 모음',
          description: 'Spatial Edge, MappingGIS, Google Earth Engine, Mapbox, OpenGeos, ESA OpenSR, MapLibre, OpenLayers, Kepler.gl, Deck.gl, Cesium, Leaflet 등 GeoAI·GIS 분야의 필수 플랫폼과 라이브러리를 정리했습니다.',
          topics: ['GeoAI', 'GIS & 매핑', '지구 관측'],
          date: '2025년 11월'
        },
        {
          ...SLIDE_ASSETS.getpaperinfo,
          kind: '연구 가이드',
          title: 'GetPaperInfo: AI 논문 탐색·읽기·리뷰를 위한 실전 워크플로우와 도구 모음',
          description: 'arXiv, IEEE Xplore, ACM DL, Paper Copilot, Cool Paper, Daily Papers, alphaXiv, ChatPaper, DeepScholar 및 AI 에이전트 리뷰어까지 논문 조사와 독해를 돕는 핵심 플랫폼을 정리했습니다.',
          topics: ['연구 워크플로우', '논문 탐색', 'AI 도구'],
          date: '2025년 11월'
        },
        {
          ...SLIDE_ASSETS.abr4dl,
          kind: '연구 입문',
          title: '딥러닝에서의 가추 추론(Abductive Reasoning)',
          description: '철학과 과학적 발견에서 시작해 언어, 지식 그래프, 이미지, 비디오 및 AI 인지 문제에 이르기까지 가추 추론의 개념과 응용을 소개합니다.',
          topics: ['가추 추론', '멀티모달 학습', 'AI와 인지'],
          date: '2025년 6월'
        }
      ]
    },
    about: {
      title: 'Zhishan Zou | OneThree',
      description: '베이징우전대학교 학생 Zhishan Zou. 비디오 이해 및 생성, 행동과 인지, 에이전트 지능을 연구합니다.',
      storyLabel: '나의 신념',
      storyLead: '단순한 믿음 하나:',
      storyQuote: '그들의 수고가 헛되지 않겠고 그들이 생산한 것이 재난을 당하지 아니하리니 그들은 여호와의 복된 자의 자손이요 그들의 후손도 그들과 같을 것임이라.',
      aboutMeLabel: '소개',
      portraitAlt: 'Zhishan Zou 프로필 사진',
      displayName: 'Zhishan Zou (저우즈산)',
      introBeforeScholar: '안녕하세요! 👋 베이징우전대학교(BUPT) 학부생 Zhishan Zou입니다. 표현 학습, 비디오 이해, AI 에이전트를 연구하고 있으며, 동적인 환경에서 지각하고 추론하며 행동할 수 있는 AI 시스템을 구축하는 데 깊은 관심이 있습니다. 저의 논문은 ',
      googleScholarLabel: 'Google Scholar',
      introAfterScholar: '에서 확인하실 수 있습니다. 아이디어 교류나 공동 연구 제안은 언제든 환영합니다.',
      portfolioAria: '포트폴리오 섹션',
      tabs: {
        publications: '논문',
        collections: '컬렉션',
        workshops: '워크숍',
        blogs: '블로그'
      },
      publicationFiltersAria: '논문 유형 필터',
      publicationFilters: {
        all: '전체',
        conference: '학술대회',
        journal: '저널',
        preprint: '프리프린트'
      },
      publicationEmpty: '이 카테고리에 등록된 논문이 아직 없습니다.',
      actions: {
        projectPage: '프로젝트 페이지',
        viewProject: '자세히 보기',
        liveExample: '라이브 데모',
        openWorkshop: '워크숍 열기',
        readArticle: '글 읽기'
      },
      contactLabel: '연락처',
      contactAria: '연락처 및 프로필 링크',
      contactStats: {
        email: '이메일',
        totalCitations: '총 인용 수',
        researchProfile: '연구 프로필',
        authorProfile: '저자 프로필',
        totalStars: '총 스타 수',
        monthlyDownloads: '월간 다운로드',
        totalDownloads: '총 다운로드',
        likesAndCollects: '좋아요 및 저장',
        updating: '업데이트 중'
      },
      visitorsMapLabel: '방문자 지도'
    },
    visitorMap: {
      loading: '방문자 지도를 불러오는 중...',
      unavailable: '방문자 지도를 사용할 수 없습니다.',
      collecting: '도시별 방문자 데이터를 수집 중입니다.',
      visitorSingular: '명 방문',
      visitorPlural: '명 방문',
      citySingular: '개 도시',
      cityPlural: '개 도시',
      listAria: '방문자 도시 목록',
      mapAria: '도시별 전 세계 방문자 지도',
      unknownLocation: '알 수 없는 지역'
    },
    catalog: {
      publications: {
        poplar: {
          description: '명확한 출처 관리와 감사 가능한 품질 관리를 통해 맞춤형 인간 중심 이미지-텍스트 데이터셋을 구축하는 재현 가능한 Specify-Render-Inspect 파이프라인.',
          venue: '프리프린트',
          tags: ['이미지 합성', '인간 중심 생성', '데이터셋 구축', '품질 관리', '디퓨전 모델']
        },
        'self-in-space': {
          description: '항공 비디오 이해에서 지각·기억·추론 전반의 자기인식과 공간 인지를 평가하는 SIS-Bench와, UAV 체화 지각·기억 및 의사결정을 향상시키는 모션 인식 표현 SIS-Motion을 소개합니다.',
          tags: ['비디오 이해', '벤치마크', '항공 지능', '공간 지능', '자기인식', '체화 지능', 'MLLM', '멀티미디어', 'CCF-A', '옵티컬 플로우']
        }
      },
      workshops: {
        cvpr2026intro: {
          title: 'CVPR 2026 논문 탐색기',
          description: 'CVPR 2026 논문의 6차원 구조화 소개를 검색·분류·열람할 수 있는 이중언어 시각화 플랫폼.',
          platform: '시각화 도구',
          tags: ['CVPR', '컴퓨터 비전', '논문 검색', '시각화', '이중언어']
        },
        gaokao_compass: {
          title: '2025 중국 가오카오 입시 데이터 컴퍼스',
          description: '2025년 중국 대학입학시험(가오카오) 점수 석차, 모집 계획, 대학 및 전공별 합격선을 한곳에서 조회하는 인터랙티브 데이터 플랫폼.',
          platform: '시각화 도구',
          tags: ['가오카오', '입시 데이터', '대학 검색', '데이터 플랫폼', '교육']
        },
        lab_safety: {
          title: 'BUPT 실험실 안전 시험 문제은행',
          description: '베이징우전대학교 실험실 안전 시험 문제 2,796문항을 검색·열람하고 유형별 필터링, 정답 확인 및 전체 다운로드를 지원합니다.',
          platform: '시각화 도구',
          tags: ['실험실 안전', '문제은행', '교육', '키워드 검색', 'BUPT']
        }
      }
    }
  },

  de: {
    meta: {
      defaultTitle: 'OneThree',
      defaultDescription: 'Persönliche Website von Zhishan Zou (choucisan) für Publikationen, Open-Source-Datensätze, Projekte und Forschungsnotizen.'
    },
    nav: {
      ariaLabel: 'Hauptnavigation',
      publications: 'Publikationen',
      collections: 'Sammlungen',
      workshops: 'Workshops',
      blogs: 'Blog',
      slides: 'Folien',
      about: 'Über mich',
      github: 'GitHub',
      switchLanguage: 'Sprache wechseln'
    },
    footer: {
      siteViews: 'Seitenaufrufe',
      visitors: 'Besucher',
      notePrefix: 'Diese Website ist visuell inspiriert von',
      noteSuffix: ', wurde unabhängig für nicht-kommerzielle Zwecke erstellt und steht in keiner Verbindung zu ihr.'
    },
    home: {
      title: 'OneThree | Forschung, Sammlungen und Notizen',
      description: 'OneThree ist eine persönliche Website für wissenschaftliche Publikationen, Open-Source-Datensätze, Projekte, Vorträge und Forschungsnotizen.',
      heroTitleLine1: 'Vorstellungskraft zu bewahren',
      heroTitleLine2Prefix: 'ist ',
      heroTitleEm: 'schwer.',
      heroCopy: 'Entdecke meine Forschung, Ideen, Experimente und die Dinge, die ich entwickle.',
      heroCta: 'Publikationen entdecken',
      publicationsHeadingPrefix: 'Was ist ',
      publicationsHeadingEm: 'neu',
      publicationsHeadingSuffix: ' bei meinen Publikationen',
      publicationsCopy: 'Alle Arbeiten erscheinen auf internationalen Fachkonferenzen, in Journals oder als Preprints.',
      publicationsCta: 'Alle Publikationen',
      collectionsHeadingPrefix: 'Was ist ',
      collectionsHeadingEm: 'neu',
      collectionsHeadingSuffix: ' in meinen Sammlungen',
      collectionsCopy: 'Projekte, Datensätze und zugehörige Ressourcen sind als Open Source auf GitHub und Hugging Face verfügbar.',
      collectionsCta: 'Alle Sammlungen',
      workshopsHeadingPrefix: 'Was ist ',
      workshopsHeadingEm: 'live',
      workshopsHeadingSuffix: ' in meinen Workshops',
      workshopsCopy: 'Interaktive Visualisierungen, Live-Explorer und praktische Forschungsoberflächen.',
      workshopsCta: 'Alle Workshops',
      blogsHeadingPrefix: 'Was ist ',
      blogsHeadingEm: 'neu',
      blogsHeadingSuffix: ' in meinem Blog',
      blogsCopy: 'Notizen zu Computer Vision, Natural Language Processing, multimodalem Lernen und Forschungspraxis.',
      blogsCta: 'Alle Blogbeiträge'
    },
    archives: {
      all: 'Alle',
      publications: {
        title: 'Publikationen | OneThree',
        description: 'Angenommene Paper, Konferenzbeiträge, Journal-Artikel und Preprints.',
        heroTitle: 'Publikationen, Paper und Forschungsnotizen',
        heroLede: 'Durchsuche angenommene Konferenzbeiträge, Journal-Artikel und aktuelle Preprints.',
        searchPlaceholder: (count) => `${count} Paper durchsuchen...`,
        filterAria: 'Publikationsfilter',
        empty: 'Noch keine Publikationen für diese Suche gefunden.'
      },
      collections: {
        title: 'Sammlungen | OneThree',
        description: 'Open-Source-Projekte, Datensätze und Forschungsartefakte.',
        heroTitle: 'Sammlungen, Projekte und offene Ressourcen',
        heroLede: 'Durchsuche Open-Source-Projekte, Datensätze und Forschungsartefakte auf GitHub und Hugging Face.',
        searchPlaceholder: (count) => `${count} Einträge durchsuchen...`,
        filterAria: 'Sammlungsfilter',
        empty: 'Noch keine Sammlungen für diese Suche gefunden.'
      },
      workshops: {
        title: 'Workshops | OneThree',
        description: 'Interaktive Visualisierungen, Live-Tools und Echtzeit-Forschungsoberflächen.',
        heroTitle: 'Workshops, visuelle Tools und Live-Interfaces',
        heroLede: 'Entdecke interaktive Visualisierungen, Echtzeit-Explorer und praktische Forschungswerkzeuge.',
        searchPlaceholder: (count) => `${count} Workshops durchsuchen...`,
        filterAria: 'Workshop-Filter',
        empty: 'Noch keine Workshops für diese Suche gefunden.'
      },
      blogs: {
        title: 'Blog | OneThree',
        description: 'Notizen zu Computer Vision, NLP, multimodalem Lernen und Forschungspraxis.',
        heroTitle: 'Blog, Notizen und Forschungsfragmente',
        heroLede: 'Durchsuche Beiträge zu Computer Vision, Natural Language Processing, multimodalem Lernen und Forschungspraxis.',
        searchPlaceholder: (count) => `${count} Beiträge durchsuchen...`,
        filterAria: 'Blog-Filter',
        empty: 'Noch keine Blogbeiträge für diese Suche gefunden.'
      }
    },
    detail: {
      backToCollections: '← Sammlungen',
      backToBlogs: '← Blog',
      backToWorkshops: '← Workshops',
      backToPublications: 'Zurück zu Publikationen',
      liveExample: 'Live-Beispiel',
      viewsLabel: 'Aufrufe',
      tocTitle: 'Inhalt',
      cvprTitle: 'CVPR 2026 Paper Explorer',
      cvprLede: 'Durchsuche, klassifiziere und lies strukturierte Zusammenfassungen von CVPR-2026-Papern (EN/ZH).',
      cvprLoading: 'Paper werden geladen...',
      cvprSummarizedBy: 'Zusammengefasst von MiMo-V2.5-Pro',
      cvprSourceData: 'Quelldaten',
      cvprCategories: 'Kategorien',
      cvprEmpty: 'Keine passenden Paper gefunden.'
    },
    slides: {
      title: 'Folien | OneThree',
      description: 'Forschungsvorträge, Paper-Readings und technische Walkthroughs zu multimodaler Intelligenz, Videoverständnis und Schlussfolgern.',
      heroTitle: 'Folien, Vorträge und Forschungs-Walkthroughs',
      heroLede: 'Paper-Readings, technische Präsentationen und wachsende Forschungsideen im visuellen Format.',
      libraryTitle: 'Präsentationsbibliothek',
      decksMeta: 'Decks · PDF · Downloadbar',
      searchPlaceholder: (count) => `${count} Foliensätze durchsuchen...`,
      slidesUnit: (pages) => `${pages} Folien`,
      topicsAria: 'Themen',
      downloadPdf: 'PDF herunterladen',
      readPaper: 'Paper lesen',
      empty: 'Keine Foliensätze entsprechen deiner Suche.',
      decks: [
        {
          ...SLIDE_ASSETS.webgym,
          kind: 'Paper-Reading',
          title: 'WebGym: Skalierung von Trainingsumgebungen für visuelle Web-Agenten mit realistischen Aufgaben',
          description: 'Ein Überblick über visuelle Web-Agenten und WebGym: Accessibility-Trees, realistische Browser-Aufgaben, Online-Reinforcement-Learning aus erfolgreichen Durchläufen und Generalisierung auf neue Websites.',
          topics: ['Web-Agenten', 'Online-RL', 'Visuelles Schlussfolgern'],
          date: 'Nov. 2026'
        },
        {
          ...SLIDE_ASSETS.internvideo3,
          kind: 'Paper-Reading',
          title: 'InternVideo3: Foundation Models durch multimodales kontextuelles Schlussfolgern agentifizieren',
          description: 'Ein technischer Walkthrough zu InternVideo3 mit Fokus auf visuelles Agenten-Reasoning, M²LA-Cache-Kompression, mehrstufiges Langvideo-Training, Benchmarks und effiziente agentische Inferenz.',
          topics: ['Visuelle Agenten', 'Langvideo-Verständnis', 'Effiziente Attention'],
          date: 'Okt. 2026'
        },
        {
          ...SLIDE_ASSETS.dapo,
          kind: 'Paper-Reading',
          title: 'DAPO: Ein skalierbares Open-Source-Reinforcement-Learning-System für LLMs',
          description: 'Ein Überblick von PPO und GRPO bis DAPO für großskaliges Long-CoT-RL bei Sprachmodellen – inklusive Clip-Higher, Dynamic Sampling, Token-Level Policy Gradient Loss, Overlong Reward Shaping und SAPO.',
          topics: ['LLM-RL', 'GRPO & PPO', 'Long-CoT-Reasoning'],
          date: 'Dez. 2025'
        },
        {
          ...SLIDE_ASSETS.getai4geoinfo,
          kind: 'Ressourcen-Guide',
          title: 'GetAI4GeoInfo: Kuratierte Plattformen & Open-Source-Tools für GeoAI und Erdbeobachtung',
          description: 'Eine kompakte Übersicht über GeoAI-, GIS- und Erdbeobachtungs-Ressourcen – darunter Spatial Edge, MappingGIS, Google Earth Engine, Mapbox, OpenGeos, ESA OpenSR, MapLibre, OpenLayers, Kepler.gl, Deck.gl, Cesium und Leaflet.',
          topics: ['GeoAI', 'GIS & Mapping', 'Erdbeobachtung'],
          date: 'Nov. 2025'
        },
        {
          ...SLIDE_ASSETS.getpaperinfo,
          kind: 'Forschungsleitfaden',
          title: 'GetPaperInfo: Praxisleitfaden zum Finden, Lesen und Begutachten von Forschungspapern',
          description: 'Ein kuratierter Workflow mit wichtigen Plattformen für KI-Paper – von arXiv, IEEE Xplore, ACM DL, Paper Copilot, Cool Paper und Daily Papers bis zu alphaXiv, ChatPaper, DeepScholar und KI-Review-Tools.',
          topics: ['Forschungsworkflow', 'Papersuche', 'KI-Tools'],
          date: 'Nov. 2025'
        },
        {
          ...SLIDE_ASSETS.abr4dl,
          kind: 'Forschungseinführung',
          title: 'Abduktives Schlussfolgern im Deep Learning',
          description: 'Eine Einführung in das abduktive Schlussfolgern – von Philosophie und wissenschaftlicher Entdeckung bis zu Sprache, Wissensgraphen, Bildern, Videos und Fragen der KI-Kognition.',
          topics: ['Abduktives Schließen', 'Multimodales Lernen', 'KI & Kognition'],
          date: 'Juni 2025'
        }
      ]
    },
    about: {
      title: 'Zhishan Zou | OneThree',
      description: 'Zhishan Zou studiert an der Beijing University of Posts and Telecommunications und forscht zu Videoverständnis und -generierung, Verhalten & Kognition sowie agentischer KI.',
      storyLabel: 'Meine Geschichte',
      storyLead: 'Eine einfache Überzeugung:',
      storyQuote: 'Sie sollen nicht umsonst arbeiten und keine Kinder gebären, die dem Unglück verfallen sind; denn sie sind das Geschlecht der Gesegneten des Herrn, und ihre Nachkommen mit ihnen.',
      aboutMeLabel: 'Über mich',
      portraitAlt: 'Porträt von Zhishan Zou',
      displayName: 'Zhishan Zou',
      introBeforeScholar: 'Hallo! 👋 Ich bin Zhishan Zou, Bachelorstudent an der Beijing University of Posts and Telecommunications. Ich forsche zu Repräsentationslernen, Videoverständnis und KI-Agenten – mit besonderem Interesse an KI-Systemen, die in dynamischen Umgebungen wahrnehmen, schlussfolgern und handeln können. Meine Publikationen findest du auf ',
      googleScholarLabel: 'Google Scholar',
      introAfterScholar: '. Ich freue mich jederzeit über Austausch, neue Ideen und mögliche Kooperationen.',
      portfolioAria: 'Portfolio-Bereiche',
      tabs: {
        publications: 'Publikationen',
        collections: 'Sammlungen',
        workshops: 'Workshops',
        blogs: 'Blog'
      },
      publicationFiltersAria: 'Publikationstyp-Filter',
      publicationFilters: {
        all: 'Alle',
        conference: 'Konferenz',
        journal: 'Journal',
        preprint: 'Preprints'
      },
      publicationEmpty: 'Noch keine Publikationen in dieser Kategorie.',
      actions: {
        projectPage: 'Projektseite',
        viewProject: 'Projekt ansehen',
        liveExample: 'Live-Beispiel',
        openWorkshop: 'Workshop öffnen',
        readArticle: 'Artikel lesen'
      },
      contactLabel: 'Kontakt',
      contactAria: 'Kontaktlinks',
      contactStats: {
        email: 'E-Mail',
        totalCitations: 'Zitationen gesamt',
        researchProfile: 'Forschungsprofil',
        authorProfile: 'Autorenprofil',
        totalStars: 'Sterne gesamt',
        monthlyDownloads: 'Downloads / Monat',
        totalDownloads: 'Downloads gesamt',
        likesAndCollects: 'Likes & Sammlungen',
        updating: 'Aktualisierung'
      },
      visitorsMapLabel: 'Besucherkarte'
    },
    visitorMap: {
      loading: 'Besucherkarte wird geladen.',
      unavailable: 'Besucherkarte ist derzeit nicht verfügbar.',
      collecting: 'Besucherdaten auf Stadtebene werden erfasst.',
      visitorSingular: 'Besucher',
      visitorPlural: 'Besucher',
      citySingular: 'Stadt',
      cityPlural: 'Städte',
      listAria: 'Besucherstädte',
      mapAria: 'Weltkarte der Besucher auf Stadtebene',
      unknownLocation: 'Unbekannter Ort'
    },
    catalog: {
      publications: {
        poplar: {
          description: 'Eine reproduzierbare Specify-Render-Inspect-Pipeline zur Erstellung anpassbarer, menschzentrierter Bild-Text-Datensätze mit klarer Herkunft und prüfbarer Qualitätskontrolle.',
          venue: 'Preprint',
          tags: ['Bildsynthese', 'Menschzentrierte Generierung', 'Datensatz-Kuratierung', 'Qualitätskontrolle', 'Diffusionsmodelle']
        },
        'self-in-space': {
          description: 'Wir stellen SIS-Bench zur Bewertung von Selbstwahrnehmung und räumlicher Kognition in Luftbildvideos sowie SIS-Motion vor – eine bewegungsbewusste Repräsentation für UAV-Entscheidungsfindung.',
          tags: ['Videoverständnis', 'Benchmark', 'Luftbild-KI', 'Räumliche Intelligenz', 'Selbstwahrnehmung', 'Embodied AI', 'MLLM', 'Multimedia', 'CCF-A', 'Optischer Fluss']
        }
      },
      workshops: {
        cvpr2026intro: {
          title: 'CVPR 2026 Paper Explorer',
          description: 'Zweisprachige Visualisierungsplattform zum Suchen, Klassifizieren und Lesen strukturierter 6-Dimensionen-Zusammenfassungen von CVPR-2026-Papern.',
          platform: 'Visualisierung',
          tags: ['CVPR', 'Computer Vision', 'Papersuche', 'Visualisierung', 'Zweisprachig']
        },
        gaokao_compass: {
          title: 'Gaokao Compass 2025',
          description: 'Interaktive Zulassungsdaten-Plattform für Chinas Gaokao 2025 mit Punkterängen, Aufnahmeplänen sowie Hochschul- und Studiengangs-Grenzwerten.',
          platform: 'Visualisierung',
          tags: ['Gaokao', 'Zulassung', 'Hochschulsuche', 'Datenplattform', 'Bildung']
        },
        lab_safety: {
          title: 'BUPT Laborsicherheits-Fragenbank',
          description: 'Durchsuche 2.796 Prüfungsfragen zur Laborsicherheit an der BUPT, filtere nach Fragetyp, blende Musterlösungen ein und lade die vollständige Fragenbank herunter.',
          platform: 'Visualisierung',
          tags: ['Laborsicherheit', 'Fragenbank', 'Bildung', 'Stichwortsuche', 'BUPT']
        }
      }
    }
  },

  fr: {
    meta: {
      defaultTitle: 'OneThree',
      defaultDescription: 'Site personnel de Zhishan Zou (choucisan) regroupant publications, jeux de données open source, projets et notes de recherche.'
    },
    nav: {
      ariaLabel: 'Navigation principale',
      publications: 'Publications',
      collections: 'Collections',
      workshops: 'Ateliers',
      blogs: 'Blog',
      slides: 'Diapos',
      about: 'À propos',
      github: 'GitHub',
      switchLanguage: 'Changer de langue'
    },
    footer: {
      siteViews: 'Vues du site',
      visitors: 'Visiteurs',
      notePrefix: 'Ce site s’inspire visuellement de',
      noteSuffix: ', est développé indépendamment à des fins non commerciales et n’y est ni affilié ni approuvé.'
    },
    home: {
      title: 'OneThree | Recherche, Collections et Notes',
      description: 'OneThree est un site personnel dédié aux publications scientifiques, jeux de données open source, projets, présentations et notes de recherche.',
      heroTitleLine1: 'Garder son imagination',
      heroTitleLine2Prefix: 'est ',
      heroTitleEm: 'difficile.',
      heroCopy: 'Explorez mes recherches, mes idées, mes expériences et ce que je construis.',
      heroCta: 'Explorer mes publications',
      publicationsHeadingPrefix: 'Les ',
      publicationsHeadingEm: 'nouveautés',
      publicationsHeadingSuffix: ' de mes publications',
      publicationsCopy: 'Tous les articles sont acceptés dans des conférences internationales, revues ou prépublications.',
      publicationsCta: 'Toutes les publications',
      collectionsHeadingPrefix: 'Les ',
      collectionsHeadingEm: 'nouveautés',
      collectionsHeadingSuffix: ' de mes collections',
      collectionsCopy: 'Projets, jeux de données et ressources associés sont publiés en open source sur GitHub et Hugging Face.',
      collectionsCta: 'Toutes les collections',
      workshopsHeadingPrefix: 'En ',
      workshopsHeadingEm: 'ligne',
      workshopsHeadingSuffix: ' dans mes ateliers',
      workshopsCopy: 'Visualisations interactives, explorateurs en temps réel et interfaces de recherche pratiques.',
      workshopsCta: 'Tous les ateliers',
      blogsHeadingPrefix: 'Les ',
      blogsHeadingEm: 'nouveautés',
      blogsHeadingSuffix: ' de mon blog',
      blogsCopy: 'Notes sur la vision par ordinateur, le traitement du langage naturel, l’apprentissage multimodal et la pratique de la recherche.',
      blogsCta: 'Tous les articles'
    },
    archives: {
      all: 'Tout',
      publications: {
        title: 'Publications | OneThree',
        description: 'Articles acceptés, publications en conférence, revues et prépublications.',
        heroTitle: 'Publications, articles et notes de recherche',
        heroLede: 'Recherchez parmi les articles acceptés, travaux de conférence, revues et prépublications.',
        searchPlaceholder: (count) => `Rechercher parmi ${count} articles...`,
        filterAria: 'Filtres de publications',
        empty: 'Aucune publication ne correspond encore à votre recherche.'
      },
      collections: {
        title: 'Collections | OneThree',
        description: 'Projets open source, jeux de données et artefacts de recherche.',
        heroTitle: 'Collections, projets et ressources ouvertes',
        heroLede: 'Recherchez des projets open source, jeux de données et ressources publiés sur GitHub et Hugging Face.',
        searchPlaceholder: (count) => `Rechercher parmi ${count} ressources...`,
        filterAria: 'Filtres de collections',
        empty: 'Aucune collection ne correspond encore à votre recherche.'
      },
      workshops: {
        title: 'Ateliers | OneThree',
        description: 'Visualisations interactives, outils en direct et interfaces de recherche en temps réel.',
        heroTitle: 'Ateliers, outils visuels et interfaces en direct',
        heroLede: 'Explorez des visualisations interactives, des explorateurs en temps réel et des outils de recherche pratiques.',
        searchPlaceholder: (count) => `Rechercher parmi ${count} ateliers...`,
        filterAria: 'Filtres d’ateliers',
        empty: 'Aucun atelier ne correspond encore à votre recherche.'
      },
      blogs: {
        title: 'Blog | OneThree',
        description: 'Notes sur la vision par ordinateur, le TALN, l’apprentissage multimodal et la recherche.',
        heroTitle: 'Blog, notes et fragments de recherche',
        heroLede: 'Parcourez des notes sur la vision par ordinateur, le traitement du langage naturel, le multimodal et la pratique de la recherche.',
        searchPlaceholder: (count) => `Rechercher parmi ${count} articles...`,
        filterAria: 'Filtres du blog',
        empty: 'Aucun article ne correspond encore à votre recherche.'
      }
    },
    detail: {
      backToCollections: '← Collections',
      backToBlogs: '← Blog',
      backToWorkshops: '← Ateliers',
      backToPublications: 'Retour aux publications',
      liveExample: 'Démo en ligne',
      viewsLabel: 'vues',
      tocTitle: 'Sommaire',
      cvprTitle: 'Explorateur d’articles CVPR 2026',
      cvprLede: 'Recherchez, classez et lisez des synthèses structurées bilingues (EN/ZH) des articles de CVPR 2026.',
      cvprLoading: 'Chargement des articles...',
      cvprSummarizedBy: 'Synthétisé par MiMo-V2.5-Pro',
      cvprSourceData: 'Données sources',
      cvprCategories: 'Catégories',
      cvprEmpty: 'Aucun article correspondant.'
    },
    slides: {
      title: 'Diapositives | OneThree',
      description: 'Exposés de recherche, lectures d’articles et présentations techniques sur l’intelligence multimodale, la compréhension vidéo et le raisonnement.',
      heroTitle: 'Diapositives, exposés et synthèses de recherche',
      heroLede: 'Lectures d’articles, présentations techniques et idées de recherche en évolution au format visuel.',
      libraryTitle: 'Bibliothèque de présentations',
      decksMeta: 'présentations · PDF · Téléchargeables',
      searchPlaceholder: (count) => `Rechercher parmi ${count} présentations...`,
      slidesUnit: (pages) => `${pages} diapos`,
      topicsAria: 'Thèmes',
      downloadPdf: 'Télécharger le PDF',
      readPaper: 'Lire l’article',
      empty: 'Aucune présentation ne correspond à votre recherche.',
      decks: [
        {
          ...SLIDE_ASSETS.webgym,
          kind: 'Lecture d’article',
          title: 'WebGym : passer à l’échelle les environnements d’entraînement pour agents web visuels',
          description: 'Présentation des agents web visuels et de WebGym : arbres d’accessibilité, tâches navigateur réalistes, apprentissage par renforcement en ligne à partir des réussites et généralisation à de nouveaux sites.',
          topics: ['Agents Web', 'RL en ligne', 'Raisonnement visuel'],
          date: 'Nov. 2026'
        },
        {
          ...SLIDE_ASSETS.internvideo3,
          kind: 'Lecture d’article',
          title: 'InternVideo3 : transformer les modèles de fondation en agents via le raisonnement contextuel multimodal',
          description: 'Analyse technique d’InternVideo3 : raisonnement d’agent visuel, compression de cache M²LA, entraînement progressif sur vidéos longues, benchmarks et inférence agentique efficace.',
          topics: ['Agents visuels', 'Vidéos longues', 'Attention efficace'],
          date: 'Oct. 2026'
        },
        {
          ...SLIDE_ASSETS.dapo,
          kind: 'Lecture d’article',
          title: 'DAPO : un système open source d’apprentissage par renforcement à grande échelle pour les LLM',
          description: 'Parcours de PPO et GRPO jusqu’à DAPO pour le RL à longue chaîne de pensée (long-CoT) : Clip-Higher, échantillonnage dynamique, perte de gradient de politique au niveau token, façonnage de récompense et SAPO.',
          topics: ['RL pour LLM', 'GRPO & PPO', 'Raisonnement Long-CoT'],
          date: 'Déc. 2025'
        },
        {
          ...SLIDE_ASSETS.getai4geoinfo,
          kind: 'Guide de ressources',
          title: 'GetAI4GeoInfo : plateformes et outils open source pour la GeoAI et l’observation de la Terre',
          description: 'Cartographie des ressources essentielles en GeoAI, SIG et observation de la Terre : Spatial Edge, MappingGIS, Google Earth Engine, Mapbox, OpenGeos, ESA OpenSR, MapLibre, OpenLayers, Kepler.gl, Deck.gl, Cesium et Leaflet.',
          topics: ['GeoAI', 'SIG & Cartographie', 'Observation de la Terre'],
          date: 'Nov. 2025'
        },
        {
          ...SLIDE_ASSETS.getpaperinfo,
          kind: 'Guide de recherche',
          title: 'GetPaperInfo : guide pratique pour découvrir, lire et évaluer des articles scientifiques',
          description: 'Un panorama d’outils et de workflows pour suivre et lire les articles d’IA : arXiv, IEEE Xplore, ACM DL, Paper Copilot, Cool Paper, Daily Papers, alphaXiv, ChatPaper, DeepScholar et outils de relecture par agents IA.',
          topics: ['Workflow de recherche', 'Veille scientifique', 'Outils IA'],
          date: 'Nov. 2025'
        },
        {
          ...SLIDE_ASSETS.abr4dl,
          kind: 'Introduction à la recherche',
          title: 'Le raisonnement abductif en apprentissage profond',
          description: 'Introduction au raisonnement abductif, de la philosophie et la découverte scientifique à ses applications au langage, aux graphes de connaissances, aux images, aux vidéos et à la cognition IA.',
          topics: ['Raisonnement abductif', 'Apprentissage multimodal', 'IA & Cognition'],
          date: 'Juin 2025'
        }
      ]
    },
    about: {
      title: 'Zhishan Zou | OneThree',
      description: 'Zhishan Zou est étudiant à la Beijing University of Posts and Telecommunications et travaille sur la compréhension et génération vidéo, le comportement, la cognition et l’intelligence agentique.',
      storyLabel: 'Mon histoire',
      storyLead: 'Une conviction simple :',
      storyQuote: 'Ils ne travailleront pas en vain, et ils n’auront pas des enfants pour les voir périr ; car ils formeront une race bénie de l’Éternel, et leurs enfants seront avec eux.',
      aboutMeLabel: 'À propos',
      portraitAlt: 'Portrait de Zhishan Zou',
      displayName: 'Zhishan Zou',
      introBeforeScholar: 'Bonjour ! 👋 Je suis Zhishan Zou, étudiant de premier cycle à la Beijing University of Posts and Telecommunications. Je travaille sur l’apprentissage de représentations, la compréhension vidéo et les agents IA, avec un intérêt particulier pour la conception de systèmes capables de percevoir, raisonner et agir dans des environnements dynamiques. Mes publications sont disponibles sur ',
      googleScholarLabel: 'Google Scholar',
      introAfterScholar: '. Je suis toujours ravi d’échanger des idées et d’explorer de potentielles collaborations.',
      portfolioAria: 'Sections du portfolio',
      tabs: {
        publications: 'Publications',
        collections: 'Collections',
        workshops: 'Ateliers',
        blogs: 'Blog'
      },
      publicationFiltersAria: 'Filtres par type de publication',
      publicationFilters: {
        all: 'Tout',
        conference: 'Conférence',
        journal: 'Revue',
        preprint: 'Prépublications'
      },
      publicationEmpty: 'Aucune publication dans cette catégorie pour le moment.',
      actions: {
        projectPage: 'Page du projet',
        viewProject: 'Voir le projet',
        liveExample: 'Démo en ligne',
        openWorkshop: 'Ouvrir l’atelier',
        readArticle: 'Lire l’article'
      },
      contactLabel: 'Me contacter',
      contactAria: 'Liens de contact',
      contactStats: {
        email: 'E-mail',
        totalCitations: 'citations au total',
        researchProfile: 'Profil de recherche',
        authorProfile: 'Profil auteur',
        totalStars: 'étoiles au total',
        monthlyDownloads: 'téléchargements / mois',
        totalDownloads: 'téléchargements au total',
        likesAndCollects: 'mentions J’aime et favoris',
        updating: 'Mise à jour'
      },
      visitorsMapLabel: 'Carte des visiteurs'
    },
    visitorMap: {
      loading: 'Chargement de la carte des visiteurs.',
      unavailable: 'La carte des visiteurs est indisponible.',
      collecting: 'Collecte des signaux de visiteurs par ville.',
      visitorSingular: 'visiteur',
      visitorPlural: 'visiteurs',
      citySingular: 'ville',
      cityPlural: 'villes',
      listAria: 'Villes des visiteurs',
      mapAria: 'Carte mondiale des visiteurs par ville',
      unknownLocation: 'Lieu inconnu'
    },
    catalog: {
      publications: {
        poplar: {
          description: 'Un pipeline reproductible Specify-Render-Inspect pour construire des jeux de données image-texte centrés sur l’humain, personnalisables, traçables et auditables.',
          venue: 'Prépublication',
          tags: ['Synthèse d’images', 'Génération centrée humain', 'Curation de données', 'Contrôle qualité', 'Modèles de diffusion']
        },
        'self-in-space': {
          description: 'Nous présentons SIS-Bench pour évaluer la conscience de soi et la cognition spatiale en vidéo aérienne, ainsi que SIS-Motion, une représentation sensible au mouvement améliorant la prise de décision UAV.',
          tags: ['Compréhension vidéo', 'Benchmark', 'Intelligence aérienne', 'Intelligence spatiale', 'Conscience de soi', 'IA incarnée', 'MLLM', 'Multimédia', 'CCF-A', 'Flux optique']
        }
      },
      workshops: {
        cvpr2026intro: {
          title: 'Explorateur d’articles CVPR 2026',
          description: 'Plateforme bilingue de visualisation pour rechercher, classer et lire des synthèses structurées en six dimensions des articles de CVPR 2026.',
          platform: 'Visualisation',
          tags: ['CVPR', 'Vision par ordinateur', 'Recherche d’articles', 'Visualisation', 'Bilingue']
        },
        gaokao_compass: {
          title: 'Gaokao Compass 2025',
          description: 'Plateforme interactive de données d’admission pour le Gaokao 2025 en Chine, reliant scores, classements, quotas et seuils d’admission par université et filière.',
          platform: 'Visualisation',
          tags: ['Gaokao', 'Admissions', 'Recherche d’universités', 'Plateforme de données', 'Éducation']
        },
        lab_safety: {
          title: 'Banque d’examen de sécurité en laboratoire BUPT',
          description: 'Recherchez et parcourez 2 796 questions d’examen de sécurité en laboratoire de la BUPT, filtrez par type, affichez les réponses et téléchargez la base complète.',
          platform: 'Visualisation',
          tags: ['Sécurité laboratoire', 'Banque de questions', 'Éducation', 'Recherche par mot-clé', 'BUPT']
        }
      }
    }
  }
};

export const getUiCopy = (locale: Locale): SiteCopy => UI_COPY[locale] ?? UI_COPY.en;
