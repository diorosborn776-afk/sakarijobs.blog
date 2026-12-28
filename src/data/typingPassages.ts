import type { PassageCategory } from './typingPresets';

export interface TypingPassage {
  id: string;
  title: string;
  category: PassageCategory;
  text: string;
}

export interface TypingDrill {
  id: string;
  label: string;
  description: string;
  durationSeconds: number;
  text: string;
}

export const TYPING_PASSAGES: TypingPassage[] = [
  // 1. Government Office & Circulars (4 passages)
  {
    id: 'gov-1',
    title: 'Office Attendance & Digital File Disposal Circular',
    category: 'Government Office & Circulars',
    text:
      'All section officers and clerical staff are hereby informed that biometric attendance reporting must be completed before 9:45 AM on every working day. Files marked urgent by the head of department shall be processed through the electronic office portal within forty-eight hours of receipt. Any physical correspondence received at the central diary desk must be scanned, indexed with a unique reference number, and forwarded to the dealing assistant on the same afternoon. Supervisors are requested to submit a weekly disposal statement every Friday by 4:30 PM, clearly listing pending representations, inter-departmental reminders, and compliance actions taken against previous audit observations. Strict adherence to record retention schedules helps ensure timely public service delivery, smooth verification during inspections, and clear accountability across all administrative branches. Staff members facing technical delays on the portal should immediately log a support ticket with the systems unit instead of keeping files offline.',
  },
  {
    id: 'gov-2',
    title: 'Right to Information Reply Procedure Note',
    category: 'Government Office & Circulars',
    text:
      'Upon receipt of an application under the Right to Information Act, the Public Information Officer must verify that the prescribed application fee has been duly paid and record the exact date of receipt in the statutory register. Where the requested information pertains to another public authority, the application shall be transferred within five days with a written intimation to the applicant. Information held in existing records must be supplied in clear, factual language within thirty days of receipt, without offering personal opinions or hypothetical interpretations. If copying charges apply for certified photocopies, the demand notice must specify the exact calculation, total payable amount, and accepted mode of payment. Whenever an exemption clause is invoked, the reply must cite the relevant section clearly and provide the name, designation, and complete office address of the First Appellate Authority.',
  },
  {
    id: 'gov-3',
    title: 'Annual Store Verification & Asset Register Memorandum',
    category: 'Government Office & Circulars',
    text:
      'The annual physical verification of office furniture, computer hardware, printers, and consumable stationery shall commence on the first working Monday of next month. Each branch head is directed to nominate one responsible official to assist the verification committee during inspection hours. Serial numbers printed on desktop monitors, keyboards, uninterrupted power supply units, and network switches must be reconciled directly against the stock register maintained in the administration wing. Obsolete or damaged equipment that is beyond economical repair should be segregated into a separate condemnation inventory list with purchase date, book value, and original voucher number. No asset may be shifted from one floor to another without an authorized gate pass endorsed by the stores officer. A signed discrepancy report, even if nil, must reach the accounts section within fifteen days.',
  },
  {
    id: 'gov-4',
    title: 'Public Grievance Redressal & Citizen Charter Guidelines',
    category: 'Government Office & Circulars',
    text:
      'Prompt and courteous redressal of citizen grievances remains a core priority of public administration. Every regional office shall display its updated citizen charter prominently near the reception counter, specifying standard service timelines, required supporting documents, and contact details of the designated nodal officer. Online complaints registered through the public grievance portal must receive an automated acknowledgement within twenty-four hours and a substantive status update within seven working days. Dealing clerks should verify facts directly from primary field records rather than issuing routine holding replies. Complex policy grievances involving multiple divisions must be reviewed during the monthly coordination meeting chaired by the director, and systemic bottlenecks causing repeated delays should be documented for procedural reform.',
  },

  // 2. Judiciary & Court Passages (4 passages)
  {
    id: 'jud-1',
    title: 'Civil Miscellaneous Adjournment Order',
    category: 'Judiciary & Court Passages',
    text:
      'Learned counsel appearing for the petitioner submits that the certified copies of the revenue extracts referenced in paragraph four of the affidavit have been applied for and are expected to be furnished within ten days. Counsel for the respondent raises no serious objection to a short adjournment, provided no further interim relief is pressed on the next date of hearing. Having considered the submissions made at the Bar and perused the office report dated fourteenth March, this Court is inclined to grant one final opportunity to place the translated annexures on record. Copies of the supplementary filing shall be served upon the opposite counsel well in advance. List this matter for further consideration on the second Tuesday of next month. The interim arrangement previously directed shall continue until the next date.',
  },
  {
    id: 'jud-2',
    title: 'Registry Filing & Defect Scrutiny Notice',
    category: 'Judiciary & Court Passages',
    text:
      'Advocates and litigants in person are notified that fresh writ petitions, appeals, and interlocutory applications presented before the Filing Counter must conform strictly to page numbering, margin, and indexing standards prescribed under the High Court Rules. All annexures must be legible, chronologically arranged, and duly attested as true copies by the filing advocate. Defective matters shall be displayed on the daily defect board, and defects must be rectified within fourteen working days from the date of notification. Failure to cure flagged objections within the stipulated window may result in the petition being placed before the Registrar for formal orders regarding dismissal for non-prosecution. Digital copies uploaded along with physical sets must match the paper book exactly in sequence and pagination.',
  },
  {
    id: 'jud-3',
    title: 'Directions on Witness Deposition & Record Preservation',
    category: 'Judiciary & Court Passages',
    text:
      'During the course of recording oral evidence in open court, the presiding officer shall ensure that witness statements are taken down accurately in clear narrative form and read over to the deponent in a language understood by him. Any correction requested before signing must be duly initialled and noted in the margin without erasing the earlier entry. Exhibits admitted in evidence shall bear distinct alphanumeric markings stamped cleanly on the top right corner and entered immediately inside the exhibit index sheet. Upon conclusion of the hearing, original case files must be tied securely inside archival covers and returned to the record room under proper acknowledgement. Preservation of judicial transcripts demands unwavering accuracy, punctuation discipline, and complete neutrality in transcription.',
  },
  {
    id: 'jud-4',
    title: 'Notice of Lok Adalat Settlement Proceedings',
    category: 'Judiciary & Court Passages',
    text:
      'Notice is hereby given that a special sitting of the Lok Adalat will be convened inside the District Court Complex on the fourth Saturday of the coming month between 10:00 AM and 4:30 PM. Pending compoundable criminal cases, motor accident claim petitions, electricity billing disputes, and bank recovery matters suitable for amicable settlement may be referred with mutual consent of the parties. Litigants attending the pre-sitting conciliation desk are advised to carry original identity proof, copy of the plaint or summons, and authorised settlement proposals. An award passed by the Lok Adalat carries the force of a civil court decree, is final and binding upon all parties, and entitles the claimant to refund of eligible court fees under statutory rules.',
  },

  // 3. Banking, Insurance & PSU Briefs (4 passages)
  {
    id: 'bnk-1',
    title: 'Customer KYC Verification & Account Security Brief',
    category: 'Banking, Insurance & PSU Briefs',
    text:
      'Regular periodic updation of Know Your Customer records safeguards account holders against unauthorized transactions and ensures uninterrupted banking services. Customers are requested to submit valid officially valid documents whenever there is any change in residential address, legal name, mobile number, or occupation profile. Branch executives must verify original identity proofs against self-attested copies, capture accurate dates of birth, and update central registry identifiers promptly before day-end closing. Account holders should never disclose one-time passwords, debit card verification codes, internet banking credentials, or screen-sharing permissions to unknown callers claiming to represent the bank. Any suspicious alert received via SMS or email must be reported immediately through the official customer care helpline to freeze vulnerable channels.',
  },
  {
    id: 'bnk-2',
    title: 'General Insurance Claim Documentation Note',
    category: 'Banking, Insurance & PSU Briefs',
    text:
      'To facilitate smooth evaluation and timely settlement of general insurance claims, policyholders must notify the nearest branch office or toll-free claims desk as soon as reasonably practicable after an insured event occurs. Along with the duly signed claim form, claimants should attach the policy schedule number, itemized repair estimates, final tax invoices, payment receipts, and supporting photographs where relevant. In motor or property loss claims, a surveyor appointed independently assesses the extent of admissible damage under the terms, exclusions, and deductible clauses printed in the policy wording. Incomplete bank mandate details or missing cancelled cheque leaves often delay electronic settlement transfers. Applicants are advised to double-check account numbers and IFSC codes carefully prior to submission.',
  },
  {
    id: 'bnk-3',
    title: 'PSU Procurement Ethics & Vendor Compliance Circular',
    category: 'Banking, Insurance & PSU Briefs',
    text:
      'Public sector enterprises follow transparent competitive tendering procedures to guarantee equal opportunity to eligible suppliers and best value for public funds. All tender specifications must be drafted in objective technical terms without favouring any single brand, proprietary design, or vendor group. Prospective bidders are required to upload signed integrity pacts, valid goods and services tax registration certificates, audited financial statements for the preceding three financial years, and past completion certificates on the official e-procurement portal before the notified closing hour. Technical bids are opened strictly after the deadline and evaluated purely against published eligibility criteria. Late submissions, conditional price offers, or unverified supporting documents are liable to summary rejection.',
  },
  {
    id: 'bnk-4',
    title: 'Digital Payments Reconciliation & Dispute Handling',
    category: 'Banking, Insurance & PSU Briefs',
    text:
      'Daily reconciliation of automated teller machine cash logs, unified payments interface settlements, and point-of-sale merchant credits is essential for operational accuracy across retail branches. Whenever a debit occurs without successful cash dispensation or merchant confirmation, the clearing cell logs an automatic reversal reference and tracks resolution timelines prescribed by regulatory guidelines. Front-desk officers handling disputed transaction forms must record the exact transaction date, masked card digits, retrieval reference number, and disputed value without altering supporting slip entries. Written closure notices are issued to customers once the credit reflects in their ledger statement, keeping dispute queues clean and transparent during quarterly internal audits.',
  },

  // 4. BPO Chat & Email Scenarios (4 passages)
  {
    id: 'bpo-1',
    title: 'Delayed Prepaid Order Apology & Resolution',
    category: 'BPO Chat & Email Scenarios',
    text:
      'Thank you for reaching out to customer support today. I completely understand how disappointing it is to wait past the promised delivery date for your prepaid order, and I sincerely apologize for the inconvenience caused. I have checked the courier tracking log and confirmed that your parcel is currently held at the regional sorting hub due to a weather-related transit delay. I have escalated this shipment with our logistics priority team and requested delivery within the next forty-eight hours. You will receive an updated tracking link by SMS and email as soon as the parcel moves out for delivery. If the package does not arrive by the revised window, please contact us again and we will process a full refund without delay. Is there anything else I can assist you with right now?',
  },
  {
    id: 'bpo-2',
    title: 'Duplicate Billing Charge Clarification',
    category: 'BPO Chat & Email Scenarios',
    text:
      'Hello, thank you for bringing this billing concern to our attention. I have reviewed your recent payment history and located two separate entries of the same amount dated yesterday afternoon. The first entry is a confirmed successful charge linked to your active subscription invoice, while the second entry appears as a pending bank authorization triggered after a brief network timeout during checkout. Please be assured that we have not billed you twice. Pending authorizations are typically reversed automatically by your issuing bank within three to five business days. I have emailed you a confirmation note containing both transaction reference numbers so you can share them with your bank if needed. Thank you for your patience and continued trust in our service.',
  },
  {
    id: 'bpo-3',
    title: 'Refund Timeline & Ticket Closure Summary',
    category: 'BPO Chat & Email Scenarios',
    text:
      'Good afternoon, I am pleased to confirm that the quality check on your returned item has been completed successfully at our warehouse. Your refund has been initiated back to the original payment method used while placing the order. Depending on your bank processing cycle, the amount should reflect in your statement within five to seven working days. I have attached your refund reference ID to this ticket summary for easy tracking. Please note that if you used a credit card, the credited amount may appear in the following billing statement rather than immediately. Feel free to reopen this conversation anytime if you have additional questions. We truly appreciate your cooperation and wish you a pleasant day ahead.',
  },
  {
    id: 'bpo-4',
    title: 'Account Password Reset & Verification Help',
    category: 'BPO Chat & Email Scenarios',
    text:
      'Hi there, I would be happy to help you regain access to your account safely. For security reasons, I can never ask for your current password or read out your one-time verification code. Please open the official login page, select the Forgot Password link below the sign-in button, and enter the email address registered with your profile. You should receive a reset link within two minutes; kindly check your spam or promotions folder if it does not appear in your primary inbox. When creating a new password, choose at least ten characters combining uppercase letters, lowercase letters, numbers, and a symbol. Once you sign back in, let me know if you notice any missing order history or profile settings.',
  },

  // 5. General Essays & Economics (4 passages)
  {
    id: 'gen-1',
    title: 'Role of Public Libraries in Competitive Exam Preparation',
    category: 'General Essays & Economics',
    text:
      'Public libraries remain among the most democratic learning spaces in any society. For thousands of aspirants preparing for public service examinations without expensive private coaching, a quiet reading room with reliable lighting, daily newspapers, and standard reference books provides an equal starting point. Beyond printed volumes, modern district libraries are steadily adopting digital catalogues, open educational journals, and structured peer-study hours that build steady discipline. Developing the habit of taking concise handwritten notes, verifying facts across multiple reliable editions, and reviewing older question patterns equips students far better than passive scrolling through scattered online summaries. Sustained investment in local library infrastructure therefore strengthens both educational equity and long-term civic literacy.',
  },
  {
    id: 'gen-2',
    title: 'Importance of Financial Literacy for Young Earners',
    category: 'General Essays & Economics',
    text:
      'Starting a first job brings newfound financial independence, yet many young earners postpone basic money planning until avoidable debt or unexpected expenses appear. Building an emergency reserve equal to six months of essential living costs creates a dependable cushion against sudden medical bills or relocation expenses. Equally important is separating needs from discretionary impulse purchases through a simple monthly budget tracked consistently at the end of every week. Understanding compound interest, basic tax deductions, inflation risk, and the difference between insurance protection and investment returns prevents costly missteps early in a career. Financial stability rarely depends on a single dramatic decision; it grows steadily from patient habits maintained year after year.',
  },
  {
    id: 'gen-3',
    title: 'Urban Public Transport & Commuter Efficiency',
    category: 'General Essays & Economics',
    text:
      'Efficient public transportation is the backbone of every fast-growing Indian city. Well-coordinated metro lines, reliable electric bus fleets, and safe pedestrian walkways directly reduce daily travel fatigue, road congestion, and urban air pollution. When commuters can predict exact departure intervals through unified ticketing systems and clean interchange stations, private vehicle dependence declines naturally across middle-income neighbourhoods. Investing in last-mile connectivity such as feeder shuttles and shaded bicycle docks ensures that transit networks genuinely serve working students, senior citizens, and shift employees alike. Sustainable urban planning therefore treats mobility not merely as road expansion, but as moving the maximum number of people safely, affordably, and reliably.',
  },
  {
    id: 'gen-4',
    title: 'Water Conservation & Community Stewardship',
    category: 'General Essays & Economics',
    text:
      'Freshwater availability faces growing pressure from rapid urbanization, shifting rainfall patterns, and rising agricultural demand. While large dams and municipal treatment plants play vital roles, enduring water security begins at the household and neighbourhood level. Simple measures such as rooftop rainwater harvesting, timely repair of leaking pipelines, drip irrigation for small farms, and greywater reuse for landscaping deliver immediate measurable savings. Equally vital is restoring traditional community tanks and natural recharge zones that replenish declining groundwater tables during the monsoon season. When local residents participate actively in monitoring water usage and preventing waste, conservation shifts from a temporary seasonal slogan into a durable shared responsibility.',
  },
];

export const GUIDED_DRILLS: TypingDrill[] = [
  {
    id: 'drill-home',
    label: 'Home Row Drill',
    description: 'Master anchor keys (ASDF JKL;) and steady rhythm.',
    durationSeconds: 60,
    text: 'asdf jkl; asdf jkl; sad lad dad fad fall hall ask flask dash lash glad flask salad jaffa; a sad lad had a glass; all dads ask a glad lass; fall hall dash lad; asdfg hjkl; asdfg hjkl; half glad flag flask slash glass; ask dad a glad tale; add a dash; fall fast as a flask falls;',
  },
  {
    id: 'drill-top',
    label: 'Top Row Drill',
    description: 'Build clean reaches to Q W E R T Y U I O P without looking.',
    durationSeconds: 60,
    text: 'qwert yuiop qwert yuiop power tower quiet write quite upper router output type true try tie top tip pop pot pit put quit our out your tour pour port report proper priority inquiry quality equity require quiet type write upper router output report',
  },
  {
    id: 'drill-bottom',
    label: 'Bottom Row Drill',
    description: 'Improve thumb and ring-finger control on Z X C V B N M.',
    durationSeconds: 60,
    text: 'zxcvb nm,./ zxcvb nm,./ exam bank calm name main man van ban can pan man zone zero next text mix six box max fix tax zoom claim exam cabin common minimum maximum combine confirm examine number member balance branch cancel manual normal',
  },
  {
    id: 'drill-legal',
    label: 'Capitalization & Legal Punctuation',
    description: 'High Court and ministerial exam formatting: caps, commas, semicolons, dates.',
    durationSeconds: 90,
    text: 'Order No. 212/2026, dated 27-12-2026: Learned Counsel for the Petitioner; Respondent No. 2 (State of India) shall file a reply within 14 days! Reference: Act, 2005 — Section 6(1), Clause (a); fee payable: Rs. 500/- only. Kindly verify Annexure-A, "True Copy", and submit on or before 20/01/2027 at 5:00 PM.',
  },
  {
    id: 'drill-numeric',
    label: 'Numeric & Date Entry Drill',
    description: 'Clerical form speed: voucher IDs, dates, roll numbers, amounts.',
    durationSeconds: 60,
    text: '2026 2027 15-08-1947 26-01-1950 01/01/2026 31/12/2026 450 274 4,087 19,900 35,700 44,900 92,300 10:00 05:30 98.5% 85.0% 90.0% 100% 319/2026 212/2026 14/2026 13/2026 01/2026 20-02-2027 27-01-2027 18-01-2027 08-01-2027 6,473 1,416 885 700 600 500 200 100',
  },
];
