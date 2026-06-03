export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface PracticeArea {
  n: string;
  title: string;
  description: string;
  tags: string[];
}

export interface TeamMember {
  initials: string;
  name: string;
  role: string;
  focus: string;
  bar: string;
}

export interface WhyItem {
  title: string;
  description: string;
}

export interface Stat {
  value: number;
  prefix?: string;
  suffix: string;
  label: string;
}

export interface ContactField {
  label: string;
  placeholder: string;
  required?: boolean;
  error: string;
  invalidError?: string;
  otherOption?: string;
}

export interface LegalLink {
  label: string;
  href: string;
}

export interface Highlight {
  icon: string;
  bold: string;
  text: string;
}

export interface PageHeadContent {
  eyebrow: string;
  title: string;
  emphasizedWord: string;
  lede: string;
}

export interface Content {
  firm: {
    name: string;
    full: string;
    city: string;
    address: string;
    phone: string;
    email: string;
    hours: string;
  };
  nav: {
    homeHref: string;
    items: NavItem[];
    ctaButton: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    emphasizedWord: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    scrollCue: string;
    muteLabels: {
      mute: string;
      unmute: string;
    };
    video: {
      muxId: string;
      posterTime: number;
    };
  };
  intro: {
    eyebrow: string;
    statement: string;
    emphasizedPhrase: string;
    description: string;
    linkText: string;
  };
  stats: {
    items: Stat[];
  };
  practice: {
    sectionTitle: string;
    eyebrow: string;
    linkText: string;
    areas: PracticeArea[];
  };
  why: {
    sectionTitle: string;
    eyebrow: string;
    items: WhyItem[];
  };
  team: {
    sectionTitle: string;
    eyebrow: string;
    lede: string;
    members: TeamMember[];
  };
  ctaBand: {
    eyebrow: string;
    title: string;
    emphasizedPhrase: string;
    description: string;
    buttonText: string;
  };
  footer: {
    blurb: string;
    navTitle: string;
    contactTitle: string;
    copyright: string;
    legalLinks: LegalLink[];
  };
  firmPage: {
    pageHead: PageHeadContent;
    about: {
      title: string;
      emphasizedWord: string;
      description: string;
      highlights: Highlight[];
      figureLabel: string;
      statValue: string;
      statLabel: string;
    };
  };
  practicePage: {
    pageHead: PageHeadContent;
  };
  counselPage: {
    pageHead: PageHeadContent;
  };
  contactPage: {
    pageHead: PageHeadContent;
    form: {
      fields: {
        name: ContactField;
        email: ContactField;
        phone: ContactField;
        area: ContactField;
        message: ContactField;
      };
      note: string;
      submitButton: string;
      sendingText: string;
      success: {
        title: string;
        message: string;
        resetButton: string;
      };
    };
    contactInfo: {
      icon: string;
      label: string;
      valueKey: string;
    }[];
  };
}
