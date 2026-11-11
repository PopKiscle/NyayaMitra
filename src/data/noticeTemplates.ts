import { LegalNoticeTemplate } from '../types';

export const NOTICE_TEMPLATES: LegalNoticeTemplate[] = [
  {
    id: 'rental-deposit-refund-notice',
    title: 'Formal Demand Notice: Refund of Tenancy Security Deposit',
    category: 'Tenancy & Housing',
    description: 'Use this formal pre-litigation demand letter to demand immediate refund of unreturned rental security deposit after vacating premises.',
    senderRole: 'Tenant',
    recipientRole: 'Landlord / Property Owner',
    fields: [
      { key: 'tenantName', label: 'Your Full Name', placeholder: 'e.g. Rahul Sharma', type: 'text', required: true },
      { key: 'tenantAddress', label: 'Your Current Postal Address', placeholder: 'Full address for reply', type: 'text', required: true },
      { key: 'landlordName', label: 'Landlord Full Name', placeholder: 'e.g. Mr. K. V. Rao', type: 'text', required: true },
      { key: 'landlordAddress', label: 'Landlord Postal Address / Email', placeholder: 'Registered property address or email', type: 'text', required: true },
      { key: 'propertyAddress', label: 'Rented Premises Address', placeholder: 'Flat 402, Green Glen Layout, Bellandur, Bengaluru', type: 'text', required: true },
      { key: 'agreementDate', label: 'Date of Rental Agreement', placeholder: 'DD/MM/YYYY', type: 'date', required: true },
      { key: 'vacatingDate', label: 'Date Premises Vacated & Keys Handed Over', placeholder: 'DD/MM/YYYY', type: 'date', required: true },
      { key: 'depositAmount', label: 'Security Deposit Amount (₹)', placeholder: 'e.g. 1,20,000', type: 'number', required: true },
      { key: 'unlawfulDeduction', label: 'Alleged Deductions / Balance Unpaid (₹)', placeholder: 'e.g. 1,20,000', type: 'number', required: true }
    ],
    generateText: (v) => `WITHOUT PREJUDICE / REGISTERED POST WITH A.D. & SPEED POST

DATE: ${new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' })}

TO,
${v.landlordName || '[Landlord Name]'}
${v.landlordAddress || '[Landlord Address]'}

FROM,
${v.tenantName || '[Your Name]'}
${v.tenantAddress || '[Your Address]'}

SUBJECT: FORMAL DEMAND NOTICE FOR IMMEDIATE REFUND OF SECURITY DEPOSIT OF ₹${v.depositAmount || '0'} IN RESPECT OF PREMISES LOCATED AT ${v.propertyAddress || '[Rented Address]'}

Sir/Madam,

Under instructions and in terms of the Indian Contract Act, 1872, the Transfer of Property Act, 1882, and the Model Tenancy Act, this formal demand notice is hereby served upon you:

1. That I was inducted as a lawful tenant in respect of the residential premises situated at ${v.propertyAddress || '[Property Address]'} pursuant to the Rental Agreement dated ${v.agreementDate || '[Agreement Date]'}.

2. That at the time of commencement of tenancy, I duly deposited a sum of ₹${v.depositAmount || '0'} (Rupees Only) towards refundable interest-free security deposit via verifiable banking transaction.

3. That on ${v.vacatingDate || '[Vacating Date]'}, I lawfully and peacefully vacated the subject premises and delivered peaceful vacant possession along with all keys to you, after ensuring the premises were in good habitable condition subject only to fair wear-and-tear.

4. That despite lapse of more than 30 days and repeated communications, you have willfully withheld and neglected to refund the legitimate security deposit amount of ₹${v.unlawfulDeduction || v.depositAmount || '0'}, which constitutes illegal enrichment and breach of trust.

5. I hereby call upon you to refund the full outstanding sum of ₹${v.unlawfulDeduction || v.depositAmount || '0'} into my designated bank account within 15 (fifteen) days from the receipt of this notice, failing which I shall be constrained to initiate appropriate civil proceedings for recovery of debt with 18% p.a. interest, alongside initiating proceedings before the Rent Authority / Tribunal and District Consumer Commission, holding you solely responsible for all consequential costs and damages.

Yours faithfully,

${v.tenantName || '[Your Signature / Name]'}
Contact Phone / Email`
  },
  {
    id: 'consumer-deficiency-notice',
    title: 'Pre-Litigation Consumer Notice: Defective Goods / Deficient Service',
    category: 'Consumer Rights',
    description: 'Mandatory pre-litigation notice under Consumer Protection Act 2019 before filing on e-Daakhil against companies for defective products or failed services.',
    senderRole: 'Consumer / Buyer',
    recipientRole: 'Merchant / Service Provider',
    fields: [
      { key: 'consumerName', label: 'Your Full Name', placeholder: 'Rahul Kumar', type: 'text', required: true },
      { key: 'merchantName', label: 'Company / Merchant Name', placeholder: 'XYZ E-Commerce Pvt Ltd', type: 'text', required: true },
      { key: 'orderId', label: 'Order / Invoice ID', placeholder: 'e.g. OD-987654321', type: 'text', required: true },
      { key: 'purchaseDate', label: 'Purchase / Transaction Date', placeholder: 'DD/MM/YYYY', type: 'date', required: true },
      { key: 'paidAmount', label: 'Amount Paid (₹)', placeholder: 'e.g. 24,999', type: 'number', required: true },
      { key: 'defectDetails', label: 'Description of Defect / Grievance', placeholder: 'Item delivered damaged / Service never fulfilled', type: 'textarea', required: true },
      { key: 'reliefSought', label: 'Relief Demanded', placeholder: 'Full refund of ₹24,999 plus ₹10,000 compensation for mental harassment', type: 'text', required: true }
    ],
    generateText: (v) => `LEGAL NOTICE UNDER SECTION 35 OF THE CONSUMER PROTECTION ACT, 2019

DATE: ${new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' })}

TO,
The Authorized Representative / Grievance Officer,
${v.merchantName || '[Company Name]'}

FROM,
${v.consumerName || '[Consumer Name]'}

SUBJECT: PRE-LITIGATION LEGAL NOTICE REGARDING DEFICIENCY IN SERVICE AND UNFAIR TRADE PRACTICE PERTAINING TO ORDER ID: ${v.orderId || '[Order ID]'}

Dear Sir/Madam,

Please take notice that I, ${v.consumerName || '[Consumer Name]'}, am a bona fide consumer under Section 2(7) of the Consumer Protection Act, 2019.

1. That on ${v.purchaseDate || '[Purchase Date]'}, I placed an order with your organization bearing Order / Invoice ID: ${v.orderId || '[Order ID]'} for a total consideration of ₹${v.paidAmount || '0'} which was duly debited from my bank account.

2. That upon delivery / performance, the product/service was found to suffer from gross defect, namely:
"${v.defectDetails || '[Defect Description]'}"

3. That despite raising multiple customer care support tickets and emails, your company has failed and neglected to rectify the defect or process the refund, constituting clear deficiency of service under Section 2(11) and Unfair Trade Practice under Section 2(47) of the Consumer Protection Act, 2019.

4. You are hereby called upon to grant the following relief:
${v.reliefSought || 'Full refund along with damages'} within 15 (fifteen) calendar days from receipt of this notice.

5. In the event of non-compliance, please note that an online consumer complaint shall be filed before the competent District Consumer Disputes Redressal Commission via the e-Daakhil portal without further reference, claiming the principal refund along with punitive compensation for harassment and legal costs.

Yours sincerely,

${v.consumerName || '[Consumer Name]'}`
  },
  {
    id: 'cyber-fraud-complaint-draft',
    title: 'Cyber Financial Fraud Formal Police & Bank Complaint',
    category: 'Cybercrime',
    description: 'Formatted representation to submit to your home bank branch manager and Cyber Crime Police Station claiming Zero Liability under RBI guidelines.',
    senderRole: 'Defrauded Account Holder',
    recipientRole: 'Branch Manager & Station House Officer (Cyber Cell)',
    fields: [
      { key: 'victimName', label: 'Account Holder Name', placeholder: 'Amit Patel', type: 'text', required: true },
      { key: 'bankName', label: 'Bank Name & Branch', placeholder: 'State Bank of India, Koramangala Branch', type: 'text', required: true },
      { key: 'accountNumber', label: 'Bank Account Number (Last 4 digits or full)', placeholder: 'XXXX-XXXX-1234', type: 'text', required: true },
      { key: 'fraudAmount', label: 'Defrauded Amount (₹)', placeholder: 'e.g. 52,000', type: 'number', required: true },
      { key: 'incidentTime', label: 'Date & Time of Fraudulent Debits', placeholder: 'DD/MM/YYYY at HH:MM AM/PM', type: 'text', required: true },
      { key: 'utrNumbers', label: 'Transaction Reference / UTR IDs', placeholder: 'e.g. UTR123456789, UTR987654321', type: 'text', required: true },
      { key: 'modussOperandi', label: 'Brief description of how fraud occurred', placeholder: 'Received fake APK / Phishing link / Impersonation call', type: 'textarea', required: true },
      { key: 'helplineRefNumber', label: '1930 / Cybercrime.gov.in Acknowledgment No.', placeholder: 'e.g. 20261111XXXX', type: 'text', required: true }
    ],
    generateText: (v) => `TO,
1. THE BRANCH MANAGER, ${v.bankName || '[Bank Name]'}
2. THE STATION HOUSE OFFICER, CYBER CRIME POLICE STATION

SUBJECT: REPORTING OF UNAUTHORIZED FRAUDULENT ELECTRONIC BANKING TRANSACTIONS OF ₹${v.fraudAmount || '0'} AND CLAIM OF ZERO LIABILITY UNDER RBI CIRCULAR DBR.No.Leg.BC.78/09.07.005/2017-18

Respected Sir/Madam,

I, ${v.victimName || '[Your Name]'}, holding Savings Account No. ${v.accountNumber || '[Account Number]'} at your branch, write to report an unauthorized financial cyber fraud perpetrated upon my account.

DETAILS OF UNAUTHORIZED TRANSACTIONS:
- Total Amount Defrauded: ₹${v.fraudAmount || '0'}
- Date & Timestamp: ${v.incidentTime || '[Date/Time]'}
- Transaction UTR / Ref IDs: ${v.utrNumbers || '[UTR IDs]'}
- National Cybercrime Reference (1930): ${v.helplineRefNumber || '[Ack Number]'}

FACTS OF THE INCIDENT:
${v.modussOperandi || '[Description of how the fraud occurred]'}

IMMEDIATE REMEDIAL ACTIONS TAKEN:
1. Lodged complaint immediately on National Cyber Crime Helpline (1930) bearing acknowledgment reference ${v.helplineRefNumber || '[Ack No]'}.
2. Blocked banking cards and internet banking access to prevent further losses.

RELIEF REQUESTED:
Under RBI Circular RBI/2017-18/15 on "Customer Protection – Limiting Liability of Customers in Unauthorised Electronic Banking Transactions", since this unauthorized transaction has been notified within 72 hours of occurrence:
1. I am entitled to ZERO LIABILITY.
2. Kindly immediately place a hold / recall request on the beneficiary account through the NPCI dispute management portal.
3. Credit the shadow reversal amount of ₹${v.fraudAmount || '0'} into my account within 10 working days as mandated by RBI directions.

Yours faithfully,

${v.victimName || '[Your Signature]'}
Date: ${new Date().toLocaleDateString('en-IN')}`
  },
  {
    id: 'rti-application-format',
    title: 'Right to Information (RTI) Application under Section 6(1)',
    category: 'Civic & Fundamental',
    description: 'Statutory format to request information from public authorities, municipal corporations, public universities, or government departments.',
    senderRole: 'Indian Citizen',
    recipientRole: 'Public Information Officer (PIO)',
    fields: [
      { key: 'applicantName', label: 'Applicant Full Name', placeholder: 'Pooja Verma', type: 'text', required: true },
      { key: 'publicAuthority', label: 'Public Authority / Department', placeholder: 'Registrar, Delhi University / BBMP Executive Engineer', type: 'text', required: true },
      { key: 'departmentAddress', label: 'Office Address of PIO', placeholder: 'Office of the Public Information Officer...', type: 'text', required: true },
      { key: 'informationSought', label: 'Specific Information Required (Bulleted questions)', placeholder: '1. Please provide certified copy of...\n2. What is the status of...', type: 'textarea', required: true },
      { key: 'feePaymentDetails', label: 'RTI Fee Details (₹10 Court Fee Stamp / Postal Order)', placeholder: 'IPO No. 12345 / Online receipt ref', type: 'text', required: true }
    ],
    generateText: (v) => `APPLICATION FOR INFORMATION UNDER SECTION 6(1) OF THE RIGHT TO INFORMATION ACT, 2005

TO,
The Public Information Officer (PIO),
${v.publicAuthority || '[Public Authority / Department]'}
${v.departmentAddress || '[Address]'}

1. Full Name of Applicant: ${v.applicantName || '[Your Name]'}
2. Nationality: Indian Citizen
3. Specific Particulars of Information Required:
${v.informationSought || '[State specific points of information requested]'}

4. Period for which information is sought: Recent 12 months / Specified period
5. Format of Information: Certified printed copies / Electronic PDF
6. Application Fee Details: An application fee of ₹10 is enclosed herewith vide ${v.feePaymentDetails || 'Indian Postal Order / Court Fee Stamp'}.
7. Citizen Declaration: I hereby declare that I am a citizen of India and the information sought does not fall within the exemptions specified under Section 8 or 9 of the RTI Act, 2005.

Kindly furnish the requested information within the statutory deadline of 30 days as prescribed under Section 7(1) of the RTI Act.

Yours faithfully,

${v.applicantName || '[Applicant Name]'}
Address for Communication & Phone No.`
  }
];
