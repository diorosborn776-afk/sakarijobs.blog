export const INDIAN_STATES = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chandigarh',
  'Chhattisgarh',
  'Delhi',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jammu & Kashmir',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
] as const;

export function toStateSlug(stateName: string): string {
  return stateName
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export interface StateProfile {
  summary: string;
  keyBodies: string[];
  payContext: string;
}

const CUSTOM_STATE_PROFILES: Record<string, StateProfile> = {
  Chandigarh: {
    summary:
      'Chandigarh serves as the joint capital of Punjab and Haryana and hosts several premier Union Territory and Central Government institutions. Candidates applying for government jobs in Chandigarh compete across medical institutes, UT administration departments, police, teaching, and technical cadres.',
    keyBodies: [
      'PGIMER Chandigarh (Group A, B & C Medical/Technical/Admin)',
      'Chandigarh Administration & Chandigarh Police',
      'Samagra Shiksha Chandigarh (TGT, PRT, JBT Teaching)',
      'Punjab & Haryana High Court (Chandigarh Bench)',
    ],
    payContext:
      'Most regular Central and UT posts in Chandigarh follow 7th CPC pay matrices with Y-Class city HRA (20%) and Central Dearness Allowance.',
  },
  Delhi: {
    summary:
      'As the national capital, New Delhi offers the highest concentration of Central Government ministries, CSIR research laboratories, defence cantonment schools, AIIMS, and Delhi Subordinate Services Selection Board (DSSSB) recruitments across 10th-pass, 12th-pass, and graduate levels.',
    keyBodies: [
      'DSSSB (Delhi Govt. Teaching, Clerical & Technical)',
      'CSIR Laboratories (CSIR-NPL, IGIB, CRRI, NIScPR)',
      'Army Public Schools (AWES Delhi Cantt) & KVS/NVS',
      'Delhi Police, AIIMS New Delhi & Central Ministries (SSC)',
    ],
    payContext:
      'Regular Central Government postings in New Delhi qualify for Class "X" metropolitan allowances, including 30% HRA and higher Transport Allowance.',
  },
  'Jammu & Kashmir': {
    summary:
      'Government recruitment in the Union Territory of Jammu & Kashmir spans UT, Divisional (Jammu & Kashmir), and District Cadres across Health, Transport, Agriculture, Home/Prisons, and Administrative services, with mandatory UT Domicile eligibility for state/UT notifications.',
    keyBodies: [
      'Jammu & Kashmir Services Selection Board (JKSSB)',
      'Jammu & Kashmir Public Service Commission (JKPSC)',
      'SKIMS Soura & SKIMS Medical College Bemina',
      'J&K Police & High Court of J&K and Ladakh',
    ],
    payContext:
      'UT Government employees receive 7th CPC pay levels with J&K UT Dearness Allowance and Z/Y-class HRA depending on municipal or district posting.',
  },
  Karnataka: {
    summary:
      'Karnataka combines state-level administrative recruitments with major Central Government research, aerospace, and scientific campuses headquartered in Bengaluru—offering regular 7th CPC opportunities for science graduates, diploma holders, and Group C staff.',
    keyBodies: [
      'Karnataka Public Service Commission (KPSC) & KEA',
      'ICFRE–Institute of Wood Science & Technology (IWST), Bengaluru',
      'ISRO, DRDO, HAL & Central Research Institutes in Bengaluru',
      'Karnataka State Police & High Court of Karnataka',
    ],
    payContext:
      'Central Government postings in Bengaluru qualify for Class "X" city HRA (30%) alongside full 7th CPC central pay and allowances.',
  },
  Punjab: {
    summary:
      'Government job seekers in Punjab have access to both Punjab State Subordinate Services recruitments and premier Central institutions located across Bathinda, Mohali, Patiala, and Amritsar—spanning technical, clerical, university non-teaching, and teaching cadres.',
    keyBodies: [
      'Punjab Subordinate Services Selection Board (PSSSB)',
      'Punjab Public Service Commission (PPSC)',
      'Central University of Punjab (Bathinda) & IIT Ropar / IISER Mohali',
      'Punjab Police & PSPCL Technical Cadres',
    ],
    payContext:
      'Central University and Central institute postings in Punjab follow 7th CPC central pay scales, while state departments follow Punjab Pay Commission norms.',
  },
  Telangana: {
    summary:
      'Telangana—led by Hyderabad—is a major hub for Department of Atomic Energy (DAE) PSUs, defence electronics, DRDO laboratories, and state public sector recruitments for engineering graduates, diploma holders, and general degree aspirants.',
    keyBodies: [
      'Electronics Corporation of India Limited (ECIL), Hyderabad',
      'Telangana State Public Service Commission (TGPSC)',
      'DRDO, BDL, MIDHANI & Central Research Labs (Hyderabad)',
      'TGSRTC, TSLPRB & State Health/Medical Boards',
    ],
    payContext:
      'Regular Central/CPSE postings in Hyderabad receive Class "X" city allowances, while apprenticeship drives offer fixed tax-exempt monthly stipends.',
  },
  'Uttar Pradesh': {
    summary:
      'Uttar Pradesh offers some of India’s largest state-level recruitment drives across UP Police (SI, Constable, PAC, SSF), UPPSC, UPSSSC (PET-based Group C), and state teaching boards—requiring UP Domicile and UP-format certificates for reservation benefits.',
    keyBodies: [
      'Uttar Pradesh Police Recruitment and Promotion Board (UPPRPB)',
      'Uttar Pradesh Public Service Commission (UPPSC)',
      'Uttar Pradesh Subordinate Services Selection Commission (UPSSSC)',
      'UP Basic & Secondary Education Service Selection Boards',
    ],
    payContext:
      'Regular UP State Government appointments follow 7th CPC pay levels with UP State Dearness Allowance (63% effective July 2026) and city-tier HRA.',
  },
  Uttarakhand: {
    summary:
      'Uttarakhand offers both state-level recruitments through UKPSC and UKSSSC as well as premier Central Government research laboratories and institutes headquartered in Roorkee and Dehradun—such as CSIR-CBRI, CSIR-IIP, IIT Roorkee, and Survey of India.',
    keyBodies: [
      'CSIR–Central Building Research Institute (CSIR-CBRI), Roorkee',
      'Uttarakhand Public Service Commission (UKPSC), Haridwar',
      'Uttarakhand Subordinate Service Selection Commission (UKSSSC)',
      'CSIR-IIP Dehradun, FRI Dehradun & IIT Roorkee',
    ],
    payContext:
      'Central CSIR and autonomous institute postings in Roorkee and Dehradun follow full 7th CPC Central pay matrices with 63% DA and Z/Y-class HRA.',
  },
  Goa: {
    summary:
      'Government recruitment in Goa is centralized through the Goa Staff Selection Commission (GSSC) and Goa Public Service Commission (GPSC), offering Group C, technical, and Group B roles across 47+ state departments—generally requiring a 15-year Goa Residence Certificate, active Employment Exchange registration, and Knowledge of Konkani.',
    keyBodies: [
      'Goa Staff Selection Commission (GSSC), Panaji',
      'Goa Public Service Commission (GPSC)',
      'Directorate of Food & Drugs Administration (FDA) & Animal Husbandry',
      'Goa Police, River Navigation & State Public Works Departments',
    ],
    payContext:
      'Goa Government employees draw 7th CPC pay scales with Goa State Dearness Allowance (63% effective 01 July 2026) and 10%–20% HRA.',
  },
};

export function getStateProfile(stateName: string): StateProfile {
  return (
    CUSTOM_STATE_PROFILES[stateName] ?? {
      summary: `Government job opportunities in ${stateName} include both state-level public service commissions and Central Government offices, PSUs, railways, banking branches, and autonomous institutes operating across the state.`,
      keyBodies: [
        `${stateName} Public Service Commission / State Selection Boards`,
        `${stateName} State Police, Teaching & Health Departments`,
        'Central Government Regional Offices (SSC, RRB, IBPS)',
        'Central PSUs, Research Institutes & Universities',
      ],
      payContext: `Verify whether a notification falls under ${stateName} State Pay Rules or Central 7th CPC scales, and always check domicile and local language requirements in the official PDF.`,
    }
  );
}
