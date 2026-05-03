export type Lang = 'en' | 'de' | 'dk';

export interface JobListing {
  id: string;
  title: string;
  category: string;
  location: string;
  type: string;
  urgent: boolean;
  description: string;
  requirements: string[];
  startDate: string;
}

export interface TeamMember {
  name: string;
  role: string;
  email: string;
  phone: string;
  emoji: string;
}

export interface NavKeys {
  home: string;
  services: string;
  about: string;
  applicants: string;
  contact: string;
  jobs: string;
  adminLogin: string;
}

export interface Translation {
  siteTitle: string;
  siteDescription: string;
  nav: NavKeys;
  footer: {
    desc: string; quickLinks: string; services: string;
    company: string; contact: string; copyright: string;
    privacy: string; imprint: string; terms: string;
  };
  company: { name: string; phone: string; email: string; address: string; hours: string; facebook: string; };
  common: {
    applyNow: string; learnMore: string; contactUs: string; viewAll: string;
    submit: string; cancel: string; close: string; search: string;
    all: string; fullTime: string; partTime: string; location: string;
    type: string; urgent: string; required: string; optional: string;
    loading: string; success: string; error: string;
  };
  home: {
    heroLabel: string; heroTitle: string; heroHighlight: string; heroDesc: string;
    heroCta1: string; heroCta2: string;
    heroTrust1: string; heroTrust1Label: string;
    heroTrust2: string; heroTrust2Label: string;
    heroTrust3: string; heroTrust3Label: string;
    quickApplyTitle: string; quickApplySubtitle: string;
    statsLabel: string; statsTitle: string;
    stat1Num: string; stat1Label: string; stat2Num: string; stat2Label: string;
    stat3Num: string; stat3Label: string; stat4Num: string; stat4Label: string;
    servicesLabel: string; servicesTitle: string; servicesSubtitle: string;
    ctaTitle: string; ctaDesc: string; ctaPhone: string; ctaBtn: string; ctaBtn2: string;
    whyLabel: string; whyTitle: string; whySubtitle: string;
    jobsLabel: string; jobsTitle: string; jobsSubtitle: string;
  };
  services: {
    headerTitle: string; headerDesc: string; label: string; title: string; subtitle: string;
    service1Title: string; service1Desc: string; service2Title: string; service2Desc: string;
    service3Title: string; service3Desc: string; service4Title: string; service4Desc: string;
    service5Title: string; service5Desc: string; service6Title: string; service6Desc: string;
  };
  about: {
    headerTitle: string; headerDesc: string; label: string; title: string; subtitle: string;
    missionTitle: string; missionDesc: string; valuesLabel: string; valuesTitle: string;
    value1Title: string; value1Desc: string; value2Title: string; value2Desc: string;
    value3Title: string; value3Desc: string; value4Title: string; value4Desc: string;
    teamLabel: string; teamTitle: string; teamSubtitle: string;
  };
  applicants: {
    headerTitle: string; headerDesc: string; label: string; title: string; subtitle: string;
    benefitsLabel: string;
    benefit1Title: string; benefit1Desc: string; benefit2Title: string; benefit2Desc: string;
    benefit3Title: string; benefit3Desc: string; benefit4Title: string; benefit4Desc: string;
    benefit5Title: string; benefit5Desc: string; benefit6Title: string; benefit6Desc: string;
    jobsTitle: string;
  };
  contact: {
    headerTitle: string; headerDesc: string; label: string; title: string; subtitle: string;
    formTitle: string; formName: string; formEmail: string; formSubject: string;
    formMessage: string; formSubmit: string;
    addressLabel: string; phoneLabel: string; emailLabel: string; hoursLabel: string;
    mapTitle: string; successMsg: string;
  };
  dualApply: {
    title: string; desc: string; applyTitle: string; applyDesc: string;
    requestTitle: string; requestDesc: string; reqTopic: string; reqMessage: string;
    appSent: string; reqSent: string;
  };
  applyForm: {
    title: string; generalTitle: string; subtitle: string;
    name: string; namePlaceholder: string; nationality: string; nationalityPlaceholder: string;
    dob: string; dobPlaceholder: string; email: string; emailPlaceholder: string;
    phone: string; phonePlaceholder: string; position: string; positionPlaceholder: string;
    cv: string; cvHint: string; cvDrag: string;
    submit: string; successTitle: string; successMsg: string;
  };
  jobs: {
    title: string; subtitle: string; searchPlaceholder: string; noResults: string;
    filterAll: string; filterWarehouse: string; filterProduction: string;
    filterTransport: string; filterOffice: string;
  };
  trust: { t1Title: string; t1Desc: string; t2Title: string; t2Desc: string; t3Title: string; t3Desc: string; t4Title: string; t4Desc: string; };
  team: TeamMember[];
  jobListings: JobListing[];
}
