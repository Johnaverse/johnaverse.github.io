import type { Locale } from './index';

// Homepage copy. Domain names, descriptions, practices, periods and project summaries come from the shared data.
export interface HomeCopy {
  title: string;
  description: string;
  nav: { areas: string; projects: string; experience: string; pages: string };
  action: string;
  h1: string;
  lead: string;
  secondary: string;
  briefingLabel: string;
  briefingKev: (count: number) => string;
  areasTitle: string;
  areasLine: string;
  caseStudies: (count: number) => string;
  projectsTitle: string;
  projectsLine: string;
  publicRepository: string;
  stackCentre: string;
  stackAlt: string;
  labLink: string;
  experienceTitle: string;
  closeTitle: string;
  footerLede: string;
  elsewhere: string;
  language: string;
  trademarks: string;
}

export const homeCopy: Record<Locale, HomeCopy> = {
  en: {
    title: 'Johnathan L.: site reliability engineer in Toronto',
    description: 'Cloud infrastructure, AI workflows, blockchain data services and security analysis, with case studies from production work at Pinax Network.',
    nav: { areas: 'Areas', projects: 'Projects', experience: 'Experience', pages: 'Pages' },
    action: 'Email Johnathan',
    h1: 'Site reliability engineer in Toronto',
    lead: 'I migrate blockchain infrastructure to Kubernetes at Pinax Network and keep its configuration in Git with FluxCD, with monitoring and recovery planned in.',
    secondary: 'See the projects',
    briefingLabel: 'Threat briefing',
    briefingKev: n => `${n} actively exploited ${n === 1 ? 'CVE' : 'CVEs'} added to CISA KEV`,
    areasTitle: 'Four areas of production work',
    areasLine: 'Each has its own page with the tools, the roles behind it and the case studies.',
    caseStudies: n => `${n} case ${n === 1 ? 'study' : 'studies'}`,
    projectsTitle: 'Case studies from production work',
    projectsLine: 'Public repositories link to their code; private work is written up without it.',
    publicRepository: 'Public repository',
    stackCentre: 'Case studies',
    stackAlt: 'The tools these case studies run on: Kubernetes, FluxCD, Terraform, Docker, Cloudflare, Node.js, Prometheus and Grafana.',
    labLink: 'See the lab hardware',
    experienceTitle: 'Experience since 2019',
    closeTitle: 'Talk to me about your infrastructure',
    footerLede: 'Cloud, AI, blockchain and security work.',
    elsewhere: 'Elsewhere',
    language: 'Language',
    trademarks: 'Product names and logos are trademarks of their owners.',
  },
  'zh-Hant': {
    title: 'Johnathan L.：多倫多的網站可靠性工程師',
    description: '雲端基礎設施、AI 工作流程、區塊鏈資料服務與安全分析，附上 Pinax Network 生產環境工作的案例。',
    nav: { areas: '領域', projects: '專案', experience: '經歷', pages: '頁面' },
    action: '寄信給 Johnathan',
    h1: '多倫多的網站可靠性工程師',
    lead: '我在 Pinax Network 將區塊鏈基礎設施遷移至 Kubernetes，以 FluxCD 把設定保存在 Git 中，並把監控與復原納入規劃。',
    secondary: '查看專案',
    briefingLabel: '威脅簡報',
    briefingKev: n => `${n} 個遭積極利用的 CVE 新增至 CISA KEV`,
    areasTitle: '四個生產環境工作領域',
    areasLine: '每個領域都有獨立頁面，列出工具、相關職務與案例。',
    caseStudies: n => `${n} 個案例`,
    projectsTitle: '來自生產環境的案例',
    projectsLine: '公開專案附上原始碼；私人專案只以文字說明。',
    publicRepository: '公開儲存庫',
    stackCentre: '案例',
    stackAlt: '這些案例使用的工具：Kubernetes、FluxCD、Terraform、Docker、Cloudflare、Node.js、Prometheus 與 Grafana。',
    labLink: '查看實驗室硬體',
    experienceTitle: '2019 年以來的經歷',
    closeTitle: '和我聊聊你的基礎設施',
    footerLede: '雲端、AI、區塊鏈與資安工作。',
    elsewhere: '其他平台',
    language: '語言',
    trademarks: '產品名稱與標誌為其所有者的商標。',
  },
  'zh-Hans': {
    title: 'Johnathan L.：多伦多的网站可靠性工程师',
    description: '云基础设施、AI 工作流、区块链数据服务和安全分析，附上 Pinax Network 生产环境工作的案例。',
    nav: { areas: '领域', projects: '项目', experience: '经历', pages: '页面' },
    action: '发邮件给 Johnathan',
    h1: '多伦多的网站可靠性工程师',
    lead: '我在 Pinax Network 将区块链基础设施迁移到 Kubernetes，用 FluxCD 把配置保存在 Git 中，并把监控和恢复纳入规划。',
    secondary: '查看项目',
    briefingLabel: '威胁简报',
    briefingKev: n => `${n} 个被积极利用的 CVE 新增至 CISA KEV`,
    areasTitle: '四个生产环境工作领域',
    areasLine: '每个领域都有单独页面，列出工具、相关职务和案例。',
    caseStudies: n => `${n} 个案例`,
    projectsTitle: '来自生产环境的案例',
    projectsLine: '公开项目附上源代码；私有项目仅以文字说明。',
    publicRepository: '公开仓库',
    stackCentre: '案例',
    stackAlt: '这些案例使用的工具：Kubernetes、FluxCD、Terraform、Docker、Cloudflare、Node.js、Prometheus 和 Grafana。',
    labLink: '查看实验室硬件',
    experienceTitle: '2019 年以来的经历',
    closeTitle: '和我聊聊你的基础设施',
    footerLede: '云、AI、区块链与安全工作。',
    elsewhere: '其他平台',
    language: '语言',
    trademarks: '产品名称和标志是其所有者的商标。',
  },
  fr: {
    title: 'Johnathan L. : ingénieur fiabilité des sites à Toronto',
    description: 'Infrastructure cloud, workflows IA, services de données blockchain et analyse de sécurité, avec des études de cas tirées de la production chez Pinax Network.',
    nav: { areas: 'Domaines', projects: 'Projets', experience: 'Parcours', pages: 'Pages' },
    action: 'Écrire à Johnathan',
    h1: 'Ingénieur fiabilité des sites à Toronto',
    lead: 'Chez Pinax Network, je migre l’infrastructure blockchain vers Kubernetes et garde sa configuration dans Git avec FluxCD, supervision et reprise prévues dès le départ.',
    secondary: 'Voir les projets',
    briefingLabel: 'Bulletin des menaces',
    briefingKev: n => `${n} CVE activement ${n === 1 ? 'exploitée ajoutée' : 'exploitées ajoutées'} au catalogue CISA KEV`,
    areasTitle: 'Quatre domaines de production',
    areasLine: 'Chacun a sa page : les outils, les postes concernés et les études de cas.',
    caseStudies: n => `${n} ${n === 1 ? 'étude' : 'études'} de cas`,
    projectsTitle: 'Études de cas tirées de la production',
    projectsLine: 'Les dépôts publics renvoient vers leur code ; les travaux privés sont décrits sans lui.',
    publicRepository: 'Dépôt public',
    stackCentre: 'Études de cas',
    stackAlt: 'Les outils de ces études de cas : Kubernetes, FluxCD, Terraform, Docker, Cloudflare, Node.js, Prometheus et Grafana.',
    labLink: 'Voir le matériel du labo',
    experienceTitle: 'Parcours depuis 2019',
    closeTitle: 'Parlons de votre infrastructure',
    footerLede: 'Cloud, IA, blockchain et sécurité.',
    elsewhere: 'Ailleurs',
    language: 'Langue',
    trademarks: 'Les noms de produits et logos appartiennent à leurs propriétaires.',
  },
};
