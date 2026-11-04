import type { IconName } from "@/components/Icon";
export type Locale = "en" | "ko" | "ja" | "zh-CN" | "zh-TW" | "pt" | "es";

export interface Dictionary {
  navbar: {
    joinUs: string;
    langToggle: string;
    ourStory: string;
    events: string;
    guides: string;
    tools: string;
  };
  hero: {
    tagline: string;
    learnMore: string;
  };
  mission: {
    phase1: string;
    knockKnock: string;
    hiNeighbors: string;
    worries: string[];
    pillars: {
      icon: IconName;
      title: string;
      body: string;
    }[];
  };
  events: {
    label: string;
    heading: string;
    subheading: string;
    partnerLabel: string;
    cards: {
      icon: IconName;
      type: string;
      title: string;
      description: string;
      highlights: string[];
    }[];
  };
  impact: {
    metrics: {
      label: string;
    }[];
  };
  upcoming: {
    label: string;
    heading: string;
    subheading: string;
    tabUpcoming: string;
    tabPast: string;
    emptyHeading: string;
    emptyBody: string;
    emptyKakao: string;
    emptyLuma: string;
  };
  proof: {
    label: string;
    heading: string;
    subheading: string;
    follow: string;
    watchOnInstagram: string;
  };
  reviews: {
    pinYours: string;
    title: string;
    subtitle: string;
    fieldName: string;
    fieldCity: string;
    fieldCityPlaceholder: string;
    fieldHandle: string;
    fieldHandlePlaceholder: string;
    fieldText: string;
    fieldPhoto: string;
    photoConsent: string;
    submit: string;
    sending: string;
    close: string;
    screeningNote: string;
    successTitle: string;
    successBody: string;
    pendingTitle: string;
    pendingBody: string;
    errLinks: string;
    errShort: string;
    errLong: string;
    errDuplicate: string;
    errTooSoon: string;
    errDailyCap: string;
    errPhotoLarge: string;
    errPhotoType: string;
    errGeneric: string;
  };
  gallery: {
    label: string;
    heading: string;
    subheading: string;
  };
  videoWall: {
    label: string;
    heading: string;
    subheading: string;
    follow: string;
  };
  testimonials: {
    label: string;
    heading: string;
  };
  globe: {
    label: string;
    heading: string;
    subheading: string;
    addPin: string;
    beFirst: string;
    modalTitle: string;
    modalSubtitle: string;
    formName: string;
    formNamePlaceholder: string;
    formCity: string;
    formCityPlaceholder: string;
    formNote: string;
    formNotePlaceholder: string;
    formInstagram: string;
    formInstagramOptional: string;
    formSubmit: string;
    formSubmitting: string;
    formError: string;
    successTitle: string;
    successSubtitle: string;
    noCitiesFound: string;
    neighborCount: string;
  };
  survivalKit: {
    label: string;
    heading: string;
    subheading: string;
    categories: {
      title: string;
      items: {
        note: string;
      }[];
    }[];
  };
  faq: {
    label: string;
    heading: string;
    items: {
      q: string;
      a?: string;
    }[];
  };
  contact: {
    heading: string;
    subheading: string;
    instagram: string;
    kakao: string;
    stepsHeading: string;
    step1: string;
    step2: string;
    step3: string;
    qrCaption: string;
  };
  phraseOfDay: {
    label: string;
    phrases: {
      english: string;
      context: string;
    }[];
  };
  footer: {
    copyright: string;
  };
  seoulSkyline: {
    label: string;
    heading1: string;
    heading2: string;
    subheading: string;
    browseAll: string;
    swipeHint: string;
  };
  guideSection: {
    label: string;
    heading: string;
    desc: string;
    descHub: string;
    open: string;
    toolPhrasebookLabel: string;
    toolPhrasebookDesc: string;
    toolFormDecoderLabel: string;
    toolFormDecoderDesc: string;
    toolAddressLabel: string;
    toolAddressDesc: string;
    toolsHubLabel: string;
    toolsHubDesc: string;
  };
}
