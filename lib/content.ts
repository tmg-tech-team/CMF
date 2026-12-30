/**
 * Website content, taken from the CMF Brand and Website Guide (December 2026).
 * Publish only what the foundation's records can prove.
 */

export type ProgrammeStatus = "Active" | "Pilot" | "In development" | "Planned";

export interface Programme {
  number: number;
  slug: string;
  title: string;
  status: ProgrammeStatus;
  /** Set for the four programmes that start in year one. */
  yearOneRole?: string;
  summary: string;
  focus: string;
  problem: string;
  objectives: string[];
  activities: string[];
  beneficiaries: string[];
  partners: string[];
  measures: string[];
}

export const programmes: Programme[] = [
  {
    number: 1,
    slug: "community-health-literacy-prevention",
    title: "Community Health Literacy & Prevention",
    status: "In development",
    yearOneRole: "Core education programme",
    summary:
      "Making reliable health information understandable and accessible through community education, digital campaigns, schools, markets and workplaces.",
    focus: "Health knowledge, awareness and preventive practices.",
    problem:
      "People need clear, understandable and reliable answers to everyday health questions. Limited access to trusted information, and misinformation, can delay early action.",
    objectives: [
      "Make reliable health information easier to find and understand",
      "Create safe spaces where people can ask questions",
      "Encourage appropriate preventive practices",
    ],
    activities: [
      "Community education sessions",
      "Digital health campaigns",
      "Sessions in schools, markets and workplaces",
    ],
    beneficiaries: [
      "People with limited access to reliable health information",
      "Rural and underserved communities",
      "Low-income households",
    ],
    partners: [
      "Schools and educational institutions",
      "Community and religious organisations",
      "Medical professionals",
    ],
    measures: [
      "Sessions held and unique attendance",
      "Change in health knowledge",
      "Understanding of warning signs",
    ],
  },
  {
    number: 2,
    slug: "womens-reproductive-health",
    title: "Women’s & Reproductive Health",
    status: "In development",
    yearOneRole: "Core thematic programme",
    summary:
      "Education on menstrual health, reproductive health, fertility, PCOS, cervical cancer prevention, HPV vaccination and maternal health.",
    focus: "Women’s health education and appropriate screening referrals.",
    problem:
      "Shame, stigma, fear and cultural barriers can stop women from discussing important reproductive health concerns or seeking preventive care early.",
    objectives: [
      "Make reproductive health easier to understand and talk about",
      "Raise awareness of cervical cancer prevention and HPV vaccination",
      "Connect women to appropriate screening through qualified providers",
    ],
    activities: [
      "Education on menstrual health, fertility and PCOS",
      "Cervical cancer prevention and HPV vaccination awareness",
      "Signposting and referral for appropriate screening",
    ],
    beneficiaries: ["Women and girls", "Mothers and expectant mothers"],
    partners: ["Hospitals and clinics", "Medical professionals", "Government health agencies"],
    measures: [
      "Unique attendance",
      "Change in reproductive health knowledge",
      "Screening referrals made and completed",
    ],
  },
  {
    number: 3,
    slug: "maternal-newborn-child-health",
    title: "Maternal, Newborn & Child Health",
    status: "In development",
    summary:
      "Supporting mothers and caregivers with birth preparedness, antenatal care information, immunisation awareness, child health education and emergency warning signs.",
    focus: "Maternal and child health awareness and care connections.",
    problem:
      "Too many mothers and babies are missed by basic care. Recognising warning signs early and knowing where to go can help families reach qualified care sooner.",
    objectives: [
      "Help mothers and caregivers recognise emergency warning signs",
      "Improve understanding of antenatal care and birth preparedness",
      "Raise awareness of routine childhood immunisation",
    ],
    activities: [
      "Birth preparedness and antenatal care information",
      "Immunisation awareness",
      "Child health education for caregivers",
    ],
    beneficiaries: ["Mothers and expectant mothers", "Newborns, children and caregivers"],
    partners: ["Hospitals and clinics", "Government health agencies", "Medical professionals"],
    measures: [
      "Unique attendance",
      "Understanding of warning signs",
      "Referrals to qualified care completed",
    ],
  },
  {
    number: 4,
    slug: "mens-health-mental-wellbeing",
    title: "Men’s Health & Mental Wellbeing",
    status: "In development",
    summary:
      "Encouraging conversations about mental health, stress, prostate health, blood pressure, alcohol-related harm and early help-seeking.",
    focus: "Men’s health awareness and mental wellbeing.",
    problem:
      "Stigma around mental health, and uncertainty about symptoms, costs or where to go, can lead people to delay seeking help.",
    objectives: [
      "Make it easier for men to talk about physical and mental health",
      "Improve awareness of prostate health and blood pressure",
      "Encourage early help-seeking",
    ],
    activities: [
      "Conversations on stress and mental health",
      "Prostate health and blood pressure education",
      "Awareness of alcohol-related harm",
    ],
    beneficiaries: ["Men and boys", "Families and caregivers"],
    partners: [
      "Medical professionals",
      "Corporate organisations",
      "Community and religious organisations",
    ],
    measures: [
      "Unique attendance",
      "Change in health knowledge",
      "Appropriate preventive visits and referrals",
    ],
  },
  {
    number: 5,
    slug: "mobile-outreach-screening-care-navigation",
    title: "Mobile Outreach, Screening & Care Navigation",
    status: "In development",
    yearOneRole: "Core service connection programme",
    summary:
      "Community health days and approved screening activities delivered through qualified healthcare professionals, with appropriate referral and follow-up arrangements.",
    focus: "Preventive screening, referral and access to care.",
    problem:
      "People may not know where to find affordable, trustworthy and appropriate medical services. Help should also not end when an event is over.",
    objectives: [
      "Bring approved preventive services closer to underserved communities",
      "Connect people to qualified healthcare providers",
      "Support responsible follow-up, with consent",
    ],
    activities: [
      "Community health days",
      "Approved screening delivered by qualified professionals",
      "Referral navigation and follow-up",
    ],
    beneficiaries: [
      "Rural and underserved communities",
      "Low-income households",
      "People who need guidance on preventive services",
    ],
    partners: [
      "Hospitals and clinics",
      "Government health agencies",
      "Community and religious organisations",
    ],
    measures: ["Screenings delivered", "Referrals made and completed", "Follow-up, with consent"],
  },
  {
    number: 6,
    slug: "healthy-living-ncd-prevention",
    title: "Healthy Living & Non-Communicable Disease Prevention",
    status: "In development",
    summary:
      "Practical education on nutrition, physical activity, sleep, hypertension, diabetes prevention, smoking and alcohol harm reduction.",
    focus: "Everyday preventive health practices.",
    problem:
      "Many people miss opportunities for prevention and early detection. Practical, everyday guidance can make healthier choices clearer.",
    objectives: [
      "Make healthy daily habits practical and understandable",
      "Improve awareness of hypertension and diabetes prevention",
      "Encourage appropriate preventive checks",
    ],
    activities: [
      "Nutrition, physical activity and sleep education",
      "Hypertension and diabetes prevention awareness",
      "Smoking and alcohol harm reduction education",
    ],
    beneficiaries: ["Individuals and families", "Low-income households", "Caregivers"],
    partners: [
      "Medical professionals",
      "Corporate organisations",
      "Schools and educational institutions",
    ],
    measures: [
      "Unique attendance",
      "Change in health knowledge",
      "Reported changes in preventive practices",
    ],
  },
  {
    number: 7,
    slug: "health-champions-community-capacity",
    title: "Health Champions & Community Capacity",
    status: "In development",
    summary:
      "Training community champions and volunteers to communicate health information, provide signposting and support appropriate referrals.",
    focus: "Building local health education capacity.",
    problem:
      "Trusted local voices can help people ask questions and find care, but they need clear roles, appropriate training and supervision.",
    objectives: [
      "Equip vetted community members to support health awareness",
      "Build local capacity for signposting to care",
      "Keep champions within defined roles, with supervision",
    ],
    activities: [
      "Training for vetted champions and volunteers",
      "Community health communication",
      "Signposting and referral support",
    ],
    beneficiaries: [
      "Community health advocates and volunteers",
      "Rural and underserved communities",
    ],
    partners: [
      "Community and religious organisations",
      "Medical professionals",
      "NGOs and foundations",
    ],
    measures: [
      "Champions trained and supervised",
      "Community engagements held",
      "Referrals supported and completed",
    ],
  },
  {
    number: 8,
    slug: "evidence-feedback-local-advocacy",
    title: "Evidence, Feedback & Local Advocacy",
    status: "In development",
    yearOneRole: "Core measurement programme",
    summary:
      "Understanding community health needs, mapping available services, listening to feedback and working with clinics and authorities to improve local responses.",
    focus: "Evidence, community participation and advocacy.",
    problem:
      "Every community has different needs. Programmes work best when they are shaped by what people say and by a clear picture of local services.",
    objectives: [
      "Understand the health needs of each community",
      "Map the services available locally",
      "Use feedback and evidence to improve programmes",
    ],
    activities: [
      "Community needs assessments",
      "Local service mapping",
      "Feedback collection and work with clinics and authorities",
    ],
    beneficiaries: ["Rural and underserved communities", "Local clinics and health authorities"],
    partners: [
      "Government health agencies",
      "Hospitals and clinics",
      "Donors and development organisations",
    ],
    measures: [
      "Needs assessments completed",
      "Services mapped",
      "Improvements made in response to feedback",
    ],
  },
];

export const whatWeDo = [
  {
    title: "Community Health Education",
    text: "Making reliable health information easier to understand through digital campaigns, educational sessions and community engagement.",
  },
  {
    title: "Preventive Health Awareness",
    text: "Encouraging early action through awareness, screening information, vaccination education and appropriate preventive practices.",
  },
  {
    title: "Community Health Outreach",
    text: "Taking health education and approved preventive services closer to underserved communities through qualified practitioners and partners.",
  },
  {
    title: "Connecting People to Care",
    text: "Helping individuals identify appropriate healthcare services and navigate referral pathways.",
  },
];

export const gaps = [
  { title: "Information", text: "People need clear, understandable and reliable answers to everyday health questions." },
  { title: "Prevention", text: "Many people miss opportunities for early detection, vaccination awareness and preventive care." },
  { title: "Access", text: "People may not know where to find affordable, trustworthy and appropriate medical services." },
  { title: "Trust", text: "Shame, stigma, fear and cultural barriers can stop people from discussing important health concerns." },
  { title: "Continuity", text: "Help should not end when an event is over. People need appropriate guidance and follow-up." },
];

export const steps = [
  { title: "Reach", text: "Connect with communities through digital platforms, educational campaigns and physical outreach." },
  { title: "Understand", text: "Deliver clear, evidence-based health education and create opportunities to ask questions." },
  { title: "Act", text: "Encourage appropriate preventive practices and timely recognition of health concerns." },
  { title: "Access care", text: "Connect individuals to qualified healthcare providers and appropriate services." },
  { title: "Follow up", text: "Support responsible follow-up, with consent, and assess whether appropriate referrals have been completed." },
];

export const missionMeans = [
  "Evidence-based education",
  "Professional partnerships",
  "Community outreach",
  "Responsible screening",
  "Referral support",
  "Measurable interventions",
];

export const values = [
  { title: "Dignity", text: "Every individual deserves respect, regardless of their circumstances." },
  { title: "Clinical integrity", text: "Health information and services must meet professional standards." },
  { title: "Equity", text: "Healthcare education and opportunities should reach underserved populations." },
  { title: "Accountability", text: "We communicate our activities, costs, results and limitations transparently." },
  { title: "Community voice", text: "We listen to communities and consider their actual needs." },
  { title: "Collaboration", text: "We work with government systems and qualified healthcare providers." },
  { title: "Compassion", text: "We provide practical support and respectful guidance." },
  { title: "Learning", text: "We measure, evaluate and continuously improve our work." },
];

/** Dated activities only. Attendance figures stay out until records are verified. */
export const milestones = [
  { date: "2022 to early 2023", text: "Initial strategy for nurse-led self-care education." },
  { date: "January 2023", text: "First The Woman’s Self-Care event, held online on 6 and 7 January." },
  { date: "2023", text: "WhatsApp health questions and answers, monthly “Self-Care, My Priority” classes, and guest teaching." },
  { date: "2024 onward", text: "Wider online education, including Self Healthcare Week, 24 to 30 November 2024." },
  { date: "Next", text: "The foundation: digital education, community outreach, clinical partnerships and transparent reporting." },
];

export const needFigures = [
  {
    figure: "71.9%",
    text: "of health spending in Nigeria came straight from people’s pockets in 2023.",
    source: "WHO Global Health Expenditure Database, published by the World Bank.",
  },
  {
    figure: "993",
    text: "maternal deaths for every 100,000 live births in Nigeria, 2023 estimate.",
    source: "Trends in maternal mortality 2000 to 2023, WHO, UNICEF, UNFPA, World Bank Group and UNDESA, 2025.",
  },
  {
    figure: "46%",
    text: "of births were attended by a skilled provider. 63% of mothers had antenatal care from one.",
    source: "2024 Nigeria Demographic and Health Survey, births in the two years before the survey.",
  },
  {
    figure: "2.1 million",
    text: "children in Nigeria did not receive a single routine vaccine dose in 2024.",
    source: "WHO and UNICEF immunisation estimates, 2024 data.",
  },
];

export const audiences = [
  "Women and girls",
  "Mothers and expectant mothers",
  "Newborns, children and caregivers",
  "Men and boys",
  "Low-income households",
  "Rural and underserved communities",
  "People with limited access to reliable health information",
  "People who need guidance on preventive services",
  "Community health advocates and volunteers",
];

export const clinicalPromises = [
  "Health information must be evidence-based.",
  "Educational materials should undergo appropriate professional review.",
  "Screenings must be conducted by qualified personnel.",
  "Clinical activities must operate within the scope of professional authorisation.",
  "Individuals must understand and consent to services.",
  "Referrals must connect people to appropriate healthcare providers.",
  "Patient information must be handled responsibly.",
  "Personal health stories must never be exploited for publicity.",
];

export const partnerKinds = [
  { title: "Hospitals and clinics", text: "Clinical services, referrals and medical supervision" },
  { title: "Medical professionals", text: "Health education, programme review and outreach delivery" },
  { title: "Government health agencies", text: "Community mobilisation and coordination with public health programmes" },
  { title: "NGOs and foundations", text: "Programme funding, implementation and collaboration" },
  { title: "Corporate organisations", text: "Corporate social responsibility and sponsorship" },
  { title: "Schools and educational institutions", text: "Health literacy and student awareness programmes" },
  { title: "Community and religious organisations", text: "Local engagement, mobilisation and trusted communication" },
  { title: "Donors and development organisations", text: "Financial and technical support" },
];

export const measurementStages = [
  { title: "Activities", text: "Educational sessions, outreach events, campaigns and community engagements" },
  { title: "Outputs", text: "People reached, unique attendance, screenings and referrals" },
  { title: "Short-term outcomes", text: "Improved health knowledge and understanding of warning signs" },
  { title: "Medium-term outcomes", text: "Appropriate preventive visits and completed referrals" },
  { title: "Long-term contribution", text: "Better-informed communities and improved access to preventive care" },
];

export const reportTypes = [
  "Annual reports",
  "Programme reports",
  "Community outreach reports",
  "Financial accountability reports",
  "Partnership reports",
  "Health education publications",
  "Impact assessments",
];

export interface Report {
  title: string;
  type: string;
  date: string;
  href: string;
}

/** Add a report only when its records exist. Put the PDF in public/reports. */
export const reports: Report[] = [];

export const resourceCategories = [
  { title: "Women’s Health", topics: ["Menstruation", "Fertility", "PCOS", "Cervical health", "Reproductive health"] },
  { title: "Maternal Health", topics: ["Pregnancy", "Antenatal care", "Postpartum health", "Danger signs"] },
  { title: "Child Health", topics: ["Immunisation", "Newborn care", "Feeding", "Child development"] },
  { title: "Men’s Health", topics: ["Prostate health", "Blood pressure", "Preventive care"] },
  { title: "Mental Wellbeing", topics: ["Stress", "Mental health awareness", "Help-seeking"] },
  { title: "Healthy Living", topics: ["Nutrition", "Sleep", "Exercise", "Chronic disease prevention"] },
  { title: "Preventive Health", topics: ["Screenings", "Vaccinations", "Early detection"] },
  { title: "Health Explained", topics: ["Myths", "Facts", "Everyday health questions"] },
];

export const resourceFormats = [
  "Educational articles",
  "Short explanatory videos",
  "Expert interviews",
  "Live health conversations",
  "Downloadable health guides",
  "Frequently asked questions",
  "Myth-versus-fact series",
  "Community health reports",
];

export interface Resource {
  title: string;
  summary: string;
  /** Must match a title in resourceCategories. */
  category: string;
  format: string;
  href: string;
  /** Name and credentials of the qualified reviewer. */
  reviewedBy: string;
}

/** Add a resource only after a qualified professional has reviewed it. */
export const resources: Resource[] = [];

export const disclaimer = [
  "The information provided on this website is intended for general health education and awareness. It is not a substitute for professional medical advice, diagnosis or treatment.",
  "Always seek guidance from a qualified healthcare professional regarding medical concerns or symptoms. Do not delay or disregard professional medical advice because of information obtained through this website.",
  "In an emergency, seek immediate medical attention from an appropriate healthcare facility.",
];
