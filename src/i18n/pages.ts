import type { Locale } from './index';

// Copy for the inner pages on the kit. Domain names, capabilities, roles and project text come from the shared data.
export interface PageCopy {
  capabilitiesTitle: string;
  toolsLabel: string;
  experienceTitle: string;
  projectsTitle: string;
  seeCaseStudies: string;
  labTitle: string;
  relatedTitle: string;
  workflowLabel: string;
  detailsTitle: string;
}

export const pageCopy: Record<Locale, PageCopy> = {
  en: {
    capabilitiesTitle: 'Capabilities and the tools behind them',
    toolsLabel: 'Tools',
    experienceTitle: 'Roles where this work happened',
    projectsTitle: 'Case studies',
    seeCaseStudies: 'See the case studies',
    labTitle: 'The local lab',
    relatedTitle: 'More case studies in this area',
    workflowLabel: 'How the work flows',
    detailsTitle: 'The case study',
  },
  'zh-Hant': {
    capabilitiesTitle: '能力與使用的工具',
    toolsLabel: '工具',
    experienceTitle: '相關職務',
    projectsTitle: '案例',
    seeCaseStudies: '查看案例',
    labTitle: '本地實驗室',
    relatedTitle: '此領域的其他案例',
    workflowLabel: '工作流程',
    detailsTitle: '案例內容',
  },
  'zh-Hans': {
    capabilitiesTitle: '能力与使用的工具',
    toolsLabel: '工具',
    experienceTitle: '相关职务',
    projectsTitle: '案例',
    seeCaseStudies: '查看案例',
    labTitle: '本地实验室',
    relatedTitle: '此领域的其他案例',
    workflowLabel: '工作流程',
    detailsTitle: '案例内容',
  },
  fr: {
    capabilitiesTitle: 'Compétences et outils utilisés',
    toolsLabel: 'Outils',
    experienceTitle: 'Postes où ce travail a eu lieu',
    projectsTitle: 'Études de cas',
    seeCaseStudies: 'Voir les études de cas',
    labTitle: 'Le labo local',
    relatedTitle: 'Autres études de cas du domaine',
    workflowLabel: 'Déroulement du travail',
    detailsTitle: 'L’étude de cas',
  },
};
