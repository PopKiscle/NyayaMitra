import { LegalTopic } from '../types';

export const LEGAL_TOPICS: LegalTopic[] = [
  {
    id: 'tenant-deposit-refund',
    title: 'Tenant Rights: Unlawful Security Deposit Deductions & Eviction',
    category: 'tenant',
    badge: 'Rental Housing',
    shortSummary: 'Understand your rights when a landlord refuses to return your security deposit or threatens arbitrary eviction without proper notice.',
    fullExplanation: 'Under Indian tenancy norms and the Model Tenancy Act, a security deposit must not exceed 2 months rent for residential premises. Landlords are legally required to refund the deposit after fair wear-and-tear inspection within 30 days of vacating. Arbitrary lockouts or cutting essential amenities (water/electricity) without a court eviction order is an unlawful act.',
    commonSituations: [
      'Landlord refuses to return the security deposit after vacating the property on agreed terms.',
      'Deductions made for general repainting or normal wear-and-tear without prior mutual agreement.',
      'Landlord issues verbal 24-hour eviction threats or cuts water/electricity supply.',
      'Refusal to execute or provide a copy of the registered or stamped rental agreement.'
    ],
    legalProvisions: [
      {
        act: 'Model Tenancy Act / State Rent Control Acts',
        section: 'Section 11 & Section 20',
        description: 'Cap on security deposit (max 2 months for residential); mandatory return within 1 month after deducting agreed repairs; prohibition on withholding essential services.',
        officialSource: 'Ministry of Housing and Urban Affairs (MoHUA)'
      },
      {
        act: 'Transfer of Property Act, 1882',
        section: 'Section 106 & 108',
        description: 'Notice requirements for lease termination (minimum 15 days notice unless specified in agreement); lessor obligations to keep premises habitable.',
        officialSource: 'Legislative Department, Ministry of Law and Justice'
      },
      {
        act: 'Bharatiya Nyaya Sanhita, 2023 (BNS)',
        section: 'Section 329 / 351',
        description: 'Criminal trespass and criminal intimidation if landlord forcibly enters or threatens tenant to forcefully dispossess without process of law.',
        officialSource: 'Ministry of Home Affairs'
      }
    ],
    actionPlan: [
      'Document all communication in writing (Email/WhatsApp) specifying your move-out date and request for joint walkthrough inspection.',
      'Take timestamped high-resolution photos and video walkthrough of the vacated house showing clean condition.',
      'Issue a formal written notice for deposit refund with 7 to 15 days deadline to their registered address / email.',
      'If unresolved, file a formal complaint with the local Rent Authority / Rent Tribunal or file a summary recovery suit under Order 37 of CPC or District Consumer Commission.'
    ],
    evidenceChecklist: [
      'Registered or notarized Rental Agreement copy',
      'Bank statement or UPI transaction proofs showing original deposit transfer',
      'All monthly rent payment receipts or bank transfers',
      'Move-out video / photos showing condition of walls and fixtures',
      'Handover email / WhatsApp confirmation with key delivery receipt',
      'Copies of written refund requests and landlord responses'
    ],
    officialPortals: [
      {
        name: 'MoHUA Model Tenancy Guidelines',
        url: 'https://mohua.gov.in',
        description: 'Model Tenancy Act provisions and state-specific implementation details.'
      },
      {
        name: 'e-Courts Services Portal',
        url: 'https://ecourts.gov.in',
        description: 'Track rent controller matters and civil court jurisdiction.'
      }
    ],
    lastUpdated: 'October 2026',
    verifiedBy: 'NyayaMitra Legal Research & Knowledge Cell'
  },
  {
    id: 'cybercrime-upi-fraud',
    title: 'Cybercrime: UPI Fraud, Phishing & Financial Scams',
    category: 'cybercrime',
    badge: 'Digital Finance',
    shortSummary: 'Immediate legal steps to freeze fraudulent accounts, claim bank compensation, and report within the golden hour to recover stolen money.',
    fullExplanation: 'Under Reserve Bank of India (RBI) circulars on Customer Protection (RBI/2017-18/15), if a citizen reports an unauthorized electronic banking transaction within 3 days (72 hours), the customer has ZERO liability. The Ministry of Home Affairs operates the Citizen Financial Cyber Fraud Reporting System (Helpline 1930) to freeze the fraudster’s mule account before funds are withdrawn.',
    commonSituations: [
      'Fake customer care or courier delivery fraud involving QR code scanning or APK malware.',
      'Unauthorized debit after clicking a deceptive link or entering UPI PIN on a deceptive phishing page.',
      'SIM swap fraud or unauthorized OTP interception.',
      'Loan app harassment, morphed photos, or extortion threats via social media.'
    ],
    legalProvisions: [
      {
        act: 'Information Technology Act, 2000',
        section: 'Section 43, 66C & 66D',
        description: 'Penalties for identity theft, cheating by personation using computer resources (imprisonment up to 3 years and fine up to ₹1 Lakh).',
        officialSource: 'MeitY (Ministry of Electronics and Information Technology)'
      },
      {
        act: 'Bharatiya Nyaya Sanhita, 2023 (BNS)',
        section: 'Section 318(4) & 319',
        description: 'Cheating and dishonestly inducing delivery of property, cheating by personation.',
        officialSource: 'Ministry of Home Affairs'
      },
      {
        act: 'RBI Master Directions on Electronic Banking Transactions',
        section: 'Circular RBI/2017-18/15 DBR.No.Leg.BC.78/09.07.005/2017-18',
        description: 'Zero customer liability for third-party breaches reported within 3 days; maximum liability of ₹10,000 to ₹25,000 if reported within 4-7 days; mandatory shadow credit within 10 days.',
        officialSource: 'Reserve Bank of India'
      }
    ],
    actionPlan: [
      'Act within the Golden Hour: Immediately dial the National Cyber Crime Helpline at 1930 or submit an incident on cybercrime.gov.in to freeze the transacted money in destination banks.',
      'Block your debit/credit card and freeze UPI/netbanking access via your bank’s 24x7 toll-free helpline or banking app immediately.',
      'File an official complaint with your bank branch in writing (obtain stamped acknowledgment) within 72 hours claiming Zero Liability under RBI guidelines.',
      'Save full uncompressed screenshots of chat logs, fake URLs, caller numbers, transaction reference IDs (UTR numbers).',
      'If the bank does not resolve the dispute within 30 days, escalate to the RBI Banking Ombudsman (cms.rbi.org.in).'
    ],
    evidenceChecklist: [
      'Bank account statement showing transaction timestamp, reference number (UTR / RRN)',
      'Screenshot of SMS alerts received for debit',
      'Caller phone numbers, WhatsApp chats, or phishing email headers',
      'Acknowledgement receipt generated by cybercrime.gov.in (Crime Reference Number)',
      'Written dispute form submitted to home branch with bank stamp'
    ],
    officialPortals: [
      {
        name: 'National Cyber Crime Reporting Portal',
        url: 'https://cybercrime.gov.in',
        description: 'Official Government of India portal to report financial cyber fraud and cybercrimes against women/children.'
      },
      {
        name: 'RBI Complaint Management System (CMS)',
        url: 'https://cms.rbi.org.in',
        description: 'Lodge formal complaints against banks and payment gateways under the Integrated Ombudsman Scheme.'
      }
    ],
    lastUpdated: 'November 2026',
    verifiedBy: 'NyayaMitra Cyber Legal Advisory Cell'
  },
  {
    id: 'consumer-defective-goods-refund',
    title: 'Consumer Protection: E-Commerce Refunds, Faulty Goods & Dark Patterns',
    category: 'consumer',
    badge: 'Consumer Rights',
    shortSummary: 'How to claim refunds for defective electronics, fake products, cancelled airline/hotel bookings, and deceptive dark patterns under CPA 2019.',
    fullExplanation: 'The Consumer Protection Act, 2019 (CPA 2019) gives Indian consumers strong statutory protection against unfair trade practices, deficiency in service, and deceptive advertising. Consumers can file complaints online without hiring an advocate through the e-Daakhil portal with zero or nominal court fees for claims up to ₹5 Lakhs.',
    commonSituations: [
      'E-commerce company delivers damaged or wrong product and refuses return within return window.',
      'Airline, travel agency, or bus portal withholds refund after operational flight or booking cancellation.',
      'App applies hidden charges, drip pricing, or disguised subscriptions (illegal dark patterns).',
      'Authorized service center denies warranty repair citing baseless physical or liquid damage.'
    ],
    legalProvisions: [
      {
        act: 'Consumer Protection Act, 2019',
        section: 'Section 2(47), Section 35 & Section 84',
        description: 'Defines unfair contract terms, product liability for defective goods/deficient services, right to replacement, refund and compensation for harassment.',
        officialSource: 'Department of Consumer Affairs (DoCA)'
      },
      {
        act: 'Consumer Protection (E-Commerce) Rules, 2020',
        section: 'Rule 5 & Rule 6',
        description: 'Prohibits e-commerce platforms from imposing unreasonable cancellation charges; mandatory appointment of grievance officers with 48h acknowledgement.',
        officialSource: 'Ministry of Consumer Affairs, Food & Public Distribution'
      },
      {
        act: 'Guidelines for Prevention and Regulation of Dark Patterns, 2023',
        section: 'Guidelines 4 to 12',
        description: 'Bans false urgency, basket sneaking, confirm shaming, forced action, and disguised advertisements.',
        officialSource: 'Central Consumer Protection Authority (CCPA)'
      }
    ],
    actionPlan: [
      'Lodge a ticket with the platform’s customer support and escalate to the Grievance Officer designated on their website.',
      'Register a grievance on the National Consumer Helpline (NCH) by calling 1915 or visiting consumerhelpline.gov.in.',
      'Send a formal pre-litigation legal notice giving 15 days notice for refund + replacement + compensation.',
      'If not resolved, file an online consumer complaint via e-Daakhil (edaakhil.nic.in) before the District Consumer Commission based on where you reside.'
    ],
    evidenceChecklist: [
      'Tax Invoice / Cash Memo with GSTIN',
      'Unboxing video or clear high-res photos of defect/damage',
      'Order confirmation email and return request screenshot',
      'Customer support chat transcripts or recorded calls',
      'Warranty card with service center job sheet / refusal slip'
    ],
    officialPortals: [
      {
        name: 'National Consumer Helpline (NCH)',
        url: 'https://consumerhelpline.gov.in',
        description: 'Toll-free 1915 helpline and pre-litigation grievance redressal portal.'
      },
      {
        name: 'e-Daakhil Portal',
        url: 'https://edaakhil.nic.in',
        description: 'Official portal for filing consumer complaints online before District, State, and National Consumer Commissions.'
      }
    ],
    lastUpdated: 'September 2026',
    verifiedBy: 'NyayaMitra Consumer Advisory Panel'
  },
  {
    id: 'student-fee-refund-retention',
    title: 'Student Rights: College Fee Refund & Retention of Original Certificates',
    category: 'student',
    badge: 'Higher Education',
    shortSummary: 'UGC & AICTE regulations prohibiting universities from retaining original academic certificates and mandating 100% fee refunds on withdrawal.',
    fullExplanation: 'Under University Grants Commission (UGC) Guidelines on Examinations and Academic Calendar, higher education institutions cannot retain original certificates (10th/12th marksheet, degree) under any pretext. Institutions are strictly mandated to refund fees upon withdrawal: 100% refund (with max ₹1,000 deduction) if withdrawal is done before or within 15 days of admission deadline.',
    commonSituations: [
      'College refuses to return original 10th/12th marksheets or transfer certificate when a student switches colleges.',
      'Private university refuses to refund advance tuition or hostel fees after student withdraws prior to commencement.',
      'Institution forces students to sign one-sided bond or indemnity paper for full 4-year course fee upon exit.',
      'College management threatens to withhold admit cards for exam due to disputed non-academic fee dues.'
    ],
    legalProvisions: [
      {
        act: 'UGC Fee Refund and Non-Retention of Original Certificates Guidelines',
        section: 'Public Notice F.No.2-71/2022 (CPP-II)',
        description: 'Strict prohibition on keeping original marksheets; 100% refund of fees up to October/specified admission cut-offs; punitive action against violating universities.',
        officialSource: 'University Grants Commission (UGC)'
      },
      {
        act: 'AICTE Approval Process Handbook Guidelines',
        section: 'Chapter VII (Norms for Institutions)',
        description: 'Technical colleges cannot forfeit full fees; cancellation of AICTE approval and withdrawal of grant-in-aid for non-compliance.',
        officialSource: 'All India Council for Technical Education (AICTE)'
      },
      {
        act: 'UGC Regulations on Curbing Ragging in Higher Educational Institutions, 2009',
        section: 'Regulation 6 & 7',
        description: 'Mandatory Anti-Ragging Committee; immediate 24-hour FIR filing requirement for ragging incidents.',
        officialSource: 'Anti-Ragging Monitoring Agency'
      }
    ],
    actionPlan: [
      'Submit a formal written application citing UGC Public Notice for fee refund and certificate return with postal/email proof.',
      'If college delays more than 7 days, file an online grievance on UGC e-Samadhan portal (samadhan.ugc.ac.in).',
      'For ragging or mental harassment, immediately dial the National Anti-Ragging Helpline 1800-180-5522 (24x7 toll-free).',
      'Send a formal representation to the State Higher Education Department or file a complaint before the Consumer Commission for deficiency in educational services.'
    ],
    evidenceChecklist: [
      'Admission allotment letter and initial fee payment receipts',
      'Written withdrawal / cancellation request with date of submission',
      'College prospectus / admission brochure outlining fee policies',
      'Original certificate deposit acknowledgment slip',
      'Email communications with college registrar/dean'
    ],
    officialPortals: [
      {
        name: 'UGC e-Samadhan Portal',
        url: 'https://samadhan.ugc.ac.in',
        description: 'Centralized portal for student grievance redressal against universities and colleges.'
      },
      {
        name: 'National Anti-Ragging Portal',
        url: 'https://antiragging.in',
        description: '24x7 toll-free helpline (1800-180-5522) and anonymous reporting system.'
      }
    ],
    lastUpdated: 'August 2026',
    verifiedBy: 'NyayaMitra Student Rights Wing'
  },
  {
    id: 'employment-unpaid-salary-notice-period',
    title: 'Employment Rights: Unpaid Salary, FNF Settlement & Arbitrary Termination',
    category: 'employment',
    badge: 'Workplace & Labour',
    shortSummary: 'Statutory rights regarding full & final (FNF) salary settlements, unnotified termination, PF non-deposit, and unfair notice period buyouts.',
    fullExplanation: 'Under the Payment of Wages Act, 1936 and modern labour jurisprudence, wages must be paid within 7 to 10 days of the wage period. When an employee resigns or is terminated, full and final settlement (including unpaid salary, accrued leave encashment, and bonus) must be cleared within 30 days. Employers cannot arbitrarily deduct salary without written consent or legal statutory deduction rules.',
    commonSituations: [
      'Startup or IT company delays monthly salary for months or suddenly shuts down without paying dues.',
      'Employer refuses to release Full and Final (FNF) settlement or experience/relieving letter after completion of notice period.',
      'Employer deducts Employee Provident Fund (EPF) from salary slip but fails to deposit into EPFO account.',
      'Sudden verbal firing without notice period pay or termination letter.'
    ],
    legalProvisions: [
      {
        act: 'Payment of Wages Act, 1936 / Code on Wages, 2019',
        section: 'Section 5 & Section 7',
        description: 'Time of payment of wages; explicit bar on unauthorized deductions other than statutory taxes, PF, and court attachments.',
        officialSource: 'Ministry of Labour and Employment'
      },
      {
        act: 'Employees’ Provident Funds and Miscellaneous Provisions Act, 1952',
        section: 'Section 14 & 14B',
        description: 'Penalties for employer default in depositing PF contributions within 15 days of month end; criminal breach of trust under BNS.',
        officialSource: 'Employees’ Provident Fund Organisation (EPFO)'
      },
      {
        act: 'Industrial Disputes Act, 1947 & State Shops and Establishments Acts',
        section: 'Section 25F (ID Act) & State S&E provisions',
        description: 'Mandatory 30-day notice or pay in lieu thereof; retrenchment compensation; statutory requirement to issue service certificate.',
        officialSource: 'State Labour Departments'
      }
    ],
    actionPlan: [
      'Gather all employment proof (Offer letter, appointment letter, official emails, payslips, Form 16, attendance logs).',
      'Send a formal demand email to HR and Directors specifying outstanding dues with itemized breakdown and a 15-day timeline.',
      'Check EPFO member portal (unifiedportal-mem.epfindia.gov.in) to verify if deducted PF was deposited; if not, file an EPFiGMS complaint.',
      'Approach the local Labour Commissioner / Conciliation Officer under the Industrial Disputes Act or file a claim under Payment of Wages Act.'
    ],
    evidenceChecklist: [
      'Signed Offer letter and Employment Contract',
      'Last 6 months salary slips and bank statements showing credits',
      'Official resignation email and HR acceptance email',
      'Timesheets, project deliverables, or approved attendance logs',
      'EPF Member Passbook copy',
      'Follow-up emails requesting FNF settlement'
    ],
    officialPortals: [
      {
        name: 'SAMADHAN Labour Portal',
        url: 'https://samadhan.labour.gov.in',
        description: 'Industrial disputes and worker claims filing portal by Ministry of Labour.'
      },
      {
        name: 'EPFiGMS Grievance Portal',
        url: 'https://epfigms.gov.in',
        description: 'EPFO online grievance redressal for non-deposit of PF and pension dues.'
      }
    ],
    lastUpdated: 'September 2026',
    verifiedBy: 'NyayaMitra Labour & Employment Cell'
  },
  {
    id: 'women-protection-posh-domestic-violence',
    title: 'Women’s Rights: Workplace Harassment (POSH) & Domestic Protection',
    category: 'women',
    badge: 'Safety & Protection',
    shortSummary: 'Protection against sexual harassment at workplaces (POSH), domestic violence remedies, Zero FIR rights, and 24x7 emergency helplines.',
    fullExplanation: 'Under the Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013 (POSH), every workplace with 10+ employees must maintain an Internal Complaints Committee (ICC). Under the Protection of Women from Domestic Violence Act, 2005 (PWDVA), women can seek immediate protection orders, residence orders, and interim maintenance. Women also have the statutory right to file a Zero FIR at any police station regardless of jurisdiction.',
    commonSituations: [
      'Unwelcome verbal, physical, or visual conduct of a sexual nature at the workplace.',
      'Employer retaliates against employee for reporting harassment by demotion or termination.',
      'Physical, emotional, verbal, or economic abuse by domestic partner or in-laws.',
      'Police station refusing to register an FIR claiming the incident happened outside their jurisdiction.'
    ],
    legalProvisions: [
      {
        act: 'POSH Act, 2013',
        section: 'Section 4, 9, 11 & 12',
        description: 'Mandatory Internal Committee (IC); time-bound inquiry completion within 90 days; interim relief including paid leave or department transfer.',
        officialSource: 'Ministry of Women and Child Development (MWCD)'
      },
      {
        act: 'Protection of Women from Domestic Violence Act, 2005',
        section: 'Section 12, 18, 19 & 20',
        description: 'Right to reside in shared household; emergency protection orders; monetary relief; assistance of Protection Officers and Service Providers.',
        officialSource: 'Ministry of Law and Justice'
      },
      {
        act: 'Bharatiya Nagarik Suraksha Sanhita, 2023 (BNSS)',
        section: 'Section 173(1) [Equivalent to Sec 154 CrPC Zero FIR]',
        description: 'Mandatory registration of FIR irrespective of police jurisdiction; women’s statement in sexual offences to be recorded by a woman police officer or magistrate.',
        officialSource: 'Ministry of Home Affairs'
      }
    ],
    actionPlan: [
      'In emergencies: Dial 112 (Emergency Support) or 181 (Women Helpline) immediately for police protection and safe shelter.',
      'For workplace harassment: File a written complaint to the Internal Complaints Committee (ICC) within 3 months of the incident.',
      'If the workplace lacks an ICC or the employer is the perpetrator, file with the District Local Complaints Committee (LCC) or She-Box portal.',
      'For domestic violence: Reach out to the District Protection Officer or file a Section 12 application before the Judicial Magistrate with the help of free legal aid (DLSA).'
    ],
    evidenceChecklist: [
      'Timestamped chat screenshots, emails, or audio/video recordings',
      'Medical examination report or injury photos (if physical violence occurred)',
      'Witness statements from colleagues or neighbors',
      'Copy of complaint submitted to ICC / Local Committee with date stamp',
      'Police GD (General Diary) entry or Zero FIR copy'
    ],
    officialPortals: [
      {
        name: 'SHe-Box (Sexual Harassment Electronic Box)',
        url: 'https://shebox.wcd.gov.in',
        description: 'Centralized portal by Ministry of Women & Child Development for POSH complaints in both organized and unorganized sectors.'
      },
      {
        name: 'National Commission for Women (NCW)',
        url: 'https://ncw.nic.in',
        description: 'Online complaint cell and 24x7 helpline for women in distress.'
      }
    ],
    lastUpdated: 'November 2026',
    verifiedBy: 'NyayaMitra Women Legal Rights Division'
  },
  {
    id: 'fundamental-rights-police-custody',
    title: 'Fundamental Rights: Illegal Detention, Right to Bail & Police Powers',
    category: 'fundamental',
    badge: 'Constitutional Rights',
    shortSummary: 'Constitutional safeguards during police questioning, search, arrest, D.K. Basu guidelines, and the right to free legal representation.',
    fullExplanation: 'Articles 21 and 22 of the Constitution of India and Sections 35 to 62 of Bharatiya Nagarik Suraksha Sanhita (BNSS, 2023) protect every citizen from arbitrary arrest and custodial abuse. In Arnesh Kumar v. State of Bihar and D.K. Basu v. State of West Bengal, the Supreme Court mandated that arrest is not mandatory for offences punishable with up to 7 years imprisonment unless specific conditions of flight risk or witness tampering are met.',
    commonSituations: [
      'Police calling an individual to the police station without a formal written notice under Section 35(3) BNSS / 41A CrPC.',
      'Arrest carried out without informing the grounds of arrest or failing to notify a family member.',
      'Detention in police custody exceeding 24 hours without production before a Judicial Magistrate.',
      'Police refusing to provide a copy of the FIR or arresting a woman after sunset and before sunrise.'
    ],
    legalProvisions: [
      {
        act: 'Constitution of India',
        section: 'Article 21 & Article 22(1), (2)',
        description: 'Right to life and personal liberty; right to be informed of grounds of arrest; right to consult and be defended by a legal practitioner; production before magistrate within 24 hours.',
        officialSource: 'Legislative Department'
      },
      {
        act: 'Bharatiya Nagarik Suraksha Sanhita, 2023 (BNSS)',
        section: 'Section 35, 37, 43, 47 & 53',
        description: 'Mandatory memo of arrest; preparation of arrest register; right to meet advocate of choice during interrogation; mandatory medical examination; restrictions on arresting women at night.',
        officialSource: 'Ministry of Home Affairs'
      },
      {
        act: 'Legal Services Authorities Act, 1987',
        section: 'Section 12(e) & 12(g)',
        description: 'Every person in custody or facing criminal charges has a statutory right to free legal aid through DLSA remand advocates.',
        officialSource: 'National Legal Services Authority (NALSA)'
      }
    ],
    actionPlan: [
      'Always ask the police officer for their identification nameplate and ask for a written Section 35(3) Notice before visiting the station.',
      'Ensure the police prepare an Arrest Memo specifying time and place of arrest signed by at least one family member or respectable local witness.',
      'Insist that one relative or friend is immediately notified by phone as mandated by law.',
      'Demand immediate free legal assistance from the DLSA Remand Advocate when produced before the Magistrate.',
      'Request a medical examination by a government medical officer if any physical force or coercion occurred.'
    ],
    evidenceChecklist: [
      'Copy of Section 35(3) Notice or Summon letter',
      'Copy of Arrest Memo signed by the arresting officer and witness',
      'Copy of First Information Report (FIR)',
      'Medical examination report copy (MLC - Medico-Legal Case certificate)',
      'CCTV footage requests from station house if available'
    ],
    officialPortals: [
      {
        name: 'National Legal Services Authority (NALSA)',
        url: 'https://nalsa.gov.in',
        description: 'Free legal defense counsel for persons in custody and marginalized citizens.'
      },
      {
        name: 'National Human Rights Commission (NHRC)',
        url: 'https://nhrc.nic.in',
        description: 'Lodge complaints against police misconduct, illegal detention, or custodial violence.'
      }
    ],
    lastUpdated: 'November 2026',
    verifiedBy: 'NyayaMitra Constitutional Law Cell'
  },
  {
    id: 'family-property-daughter-coparcenary',
    title: 'Family & Property: Daughter Coparcenary Rights & Maintenance',
    category: 'family',
    badge: 'Property & Inheritance',
    shortSummary: 'Equal inheritance rights for daughters in ancestral property under the 2005 Hindu Succession Amendment, and maintenance rights under Section 144 BNSS.',
    fullExplanation: 'In the landmark judgment Vineeta Sharma v. Rakesh Sharma (2020), the Supreme Court ruled that daughters have equal coparcenary rights in ancestral Hindu Undivided Family (HUF) property by birth, irrespective of whether the father was alive on September 9, 2005. Furthermore, wives, children, and elderly parents can claim monthly maintenance under Section 144 BNSS (former Sec 125 CrPC) and Senior Citizens Act 2007.',
    commonSituations: [
      'Brothers or family members partitioning ancestral land or residential property while excluding sisters.',
      'Father or in-laws forcing a daughter or married woman to relinquish her ancestral property rights via coercion.',
      'Elderly parents neglected or abandoned by adult children without food, healthcare, or shelter.',
      'Wife or dependent children seeking interim financial maintenance during marital separation.'
    ],
    legalProvisions: [
      {
        act: 'Hindu Succession (Amendment) Act, 2005',
        section: 'Section 6 (Coparcenary Right)',
        description: 'A daughter of a coparcener becomes a coparcener by birth with equal rights and liabilities in the coparcenary property as sons.',
        officialSource: 'Ministry of Law and Justice'
      },
      {
        act: 'Bharatiya Nagarik Suraksha Sanhita, 2023 (BNSS)',
        section: 'Section 144 [Former Section 125 CrPC]',
        description: 'Order for maintenance of wives, minor children, and dependent parents unable to maintain themselves; interim monthly maintenance during pendency.',
        officialSource: 'Ministry of Home Affairs'
      },
      {
        act: 'Maintenance and Welfare of Parents and Senior Citizens Act, 2007',
        section: 'Section 4, 5 & 23',
        description: 'Summary proceedings before Maintenance Tribunal; power to declare transfer of property to adult child void if child fails to provide basic amenities.',
        officialSource: 'Ministry of Social Justice and Empowerment'
      }
    ],
    actionPlan: [
      'Obtain certified copies of property revenue records (RTC, Khata, Jamabandi, or Sale Deed) from the local Sub-Registrar / Taluk office.',
      'Send a formal legal notice for partition through registered post demanding an equal share in the coparcenary property.',
      'If neglected senior parents, file a maintenance petition before the Sub-Divisional Magistrate (SDM) / Senior Citizen Tribunal.',
      'For marital maintenance, file a petition under Section 144 BNSS or Protection of Women from Domestic Violence Act before the Family Court / Magistrate.'
    ],
    evidenceChecklist: [
      'Family genealogical tree / Family Tree certificate issued by Revenue Authority',
      'Ancestral property documents (Sale deed, gift deed, or settlement deed)',
      'Birth certificate or identity proof proving relationship with coparcener',
      'Income certificates or bank statements showing inability to self-maintain',
      'Notices exchanged between family members'
    ],
    officialPortals: [
      {
        name: 'Land Records Portal (Bhoomi, AnyROR, Bhulekh)',
        url: 'https://dilrmp.gov.in',
        description: 'Digital India Land Records Modernization Programme for state-wise land records.'
      },
      {
        name: 'Senior Citizen Elderline (14567)',
        url: 'https://elderline.dosje.gov.in',
        description: 'National toll-free helpline for elder welfare and maintenance rights.'
      }
    ],
    lastUpdated: 'October 2026',
    verifiedBy: 'NyayaMitra Family Law Division'
  }
];
