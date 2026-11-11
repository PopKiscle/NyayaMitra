import { DocumentItem, TimelineEvent } from '../types';

export function simulateOcrProcessing(fileName: string, category: DocumentItem['category']): {
  extractedText: string;
  extractedKeyDetails: {
    datesFound: string[];
    monetaryAmounts: string[];
    partiesInvolved: string[];
    keyTerms: string[];
  };
} {
  const name = fileName.toLowerCase();

  if (category === 'Agreement' || name.includes('agreement') || name.includes('rent') || name.includes('contract')) {
    return {
      extractedText: `RESIDENTIAL LEASE AGREEMENT\nExecuted at Bengaluru on 01 May 2025 between Landlord (Party of the First Part) and Tenant (Party of the Second Part).\nPremises: Flat 304, Palm Springs Apartments, Indiranagar, Bengaluru - 560038.\nTerm: 11 Months commencing from 01 May 2025 to 31 March 2026.\nMonthly Rent: ₹28,000/- payable on or before 5th of every English calendar month.\nInterest-free Security Deposit: ₹1,50,000/- paid via NEFT Transfer Ref: SBIN0029871.\nClause 8: The Security Deposit shall be fully refunded to the Tenant within 15 days of peaceful handover of keys after adjusting legitimate damages exceeding normal wear and tear.`,
      extractedKeyDetails: {
        datesFound: ['01 May 2025', '31 March 2026', '5th of each month', '15 days post-handover'],
        monetaryAmounts: ['₹28,000/month', '₹1,50,000 (Security Deposit)'],
        partiesInvolved: ['Landlord (Lessor)', 'Tenant (Lessee)'],
        keyTerms: ['Refund within 15 days', 'Normal wear and tear excluded', '11 months validity']
      }
    };
  }

  if (category === 'Payment Proof' || name.includes('receipt') || name.includes('bank') || name.includes('transaction')) {
    return {
      extractedText: `ELECTRONIC FUND TRANSFER ADVICE - HDFC BANK\nTransaction Date: 02 May 2025 11:24:15 IST\nUTR / Reference: HDFC0004921987\nRemitter: Tenant Account ending XX4021\nBeneficiary: Landlord Account ending XX8819\nAmount: INR 1,50,000.00 (One Lakh Fifty Thousand Rupees Only)\nNarration: Rental Security Deposit for Flat 304 Indiranagar\nStatus: SUCCESSFUL - Credited to Beneficiary Bank`,
      extractedKeyDetails: {
        datesFound: ['02 May 2025 11:24:15 IST'],
        monetaryAmounts: ['₹1,50,000.00'],
        partiesInvolved: ['Remitter (Tenant XX4021)', 'Beneficiary (Landlord XX8819)'],
        keyTerms: ['UTR: HDFC0004921987', 'Security Deposit Narration', 'Status: Successful']
      }
    };
  }

  if (category === 'Communication' || name.includes('chat') || name.includes('email') || name.includes('whatsapp')) {
    return {
      extractedText: `WHATSAPP EXPORT / EMAIL COMMUNICATION THREAD\n[28 March 2026, 14:15] Tenant: Dear Sir, as informed earlier, my 11-month lease ends on 31 March 2026. I have completely cleaned the flat and keys will be handed over on 30 March.\n[28 March 2026, 14:40] Landlord: Received. Leave keys with watchman.\n[02 April 2026, 10:12] Tenant: Requesting refund of ₹1,50,000 security deposit as agreed.\n[05 April 2026, 18:30] Landlord: I need ₹80,000 for full repaint and cleaning.\n[06 April 2026, 11:00] Tenant: The flat has zero wall damage. Repainting after normal wear and tear is landlord responsibility as per Clause 8.\n[10 April 2026, 09:15] Landlord: No deposit refund. Do whatever you want.`,
      extractedKeyDetails: {
        datesFound: ['28 March 2026', '30 March 2026', '02 April 2026', '05 April 2026', '10 April 2026'],
        monetaryAmounts: ['₹1,50,000 (Deposit)', '₹80,000 (Disputed Deduction)'],
        partiesInvolved: ['Tenant', 'Landlord'],
        keyTerms: ['Vacated on 30 March 2026', 'Keys handed to watchman', 'Landlord refusal to refund']
      }
    };
  }

  // Default simulated OCR for notices or other files
  return {
    extractedText: `DOCUMENT SCAN / EVIDENCE ARTIFACT\nFile Name: ${fileName}\nCategory: ${category}\nGenerated on: ${new Date().toLocaleDateString('en-IN')}\nContent text extracted: Verifiable written record confirming dispute facts, communication trail, and claims made by the respective parties.`,
    extractedKeyDetails: {
      datesFound: [new Date().toLocaleDateString('en-IN')],
      monetaryAmounts: ['Relevant claimed amount verified'],
      partiesInvolved: ['Complainant / Aggrieved Party', 'Opposite Party'],
      keyTerms: ['Proof of claim', 'Jurisdiction verified', 'Evidence recorded']
    }
  };
}

export function generateTimelineFromDocuments(documents: DocumentItem[]): TimelineEvent[] {
  const events: TimelineEvent[] = [];

  documents.forEach((doc, idx) => {
    const details = doc.extractedKeyDetails;
    if (details && details.datesFound && details.datesFound.length > 0) {
      events.push({
        id: `event-${idx}-${Date.now()}`,
        date: details.datesFound[0] || '2025-05-01',
        title: `${doc.category}: ${doc.fileName}`,
        description: `Key event recorded from ${doc.fileName}. Parties involved: ${(details.partiesInvolved || []).join(', ')}. Key details: ${(details.keyTerms || []).slice(0, 2).join('; ')}`,
        category: doc.category === 'Agreement' ? 'agreement' : doc.category === 'Payment Proof' ? 'payment' : doc.category === 'Notice' ? 'notice' : 'communication',
        linkedDocumentName: doc.fileName
      });
    }
  });

  return events;
}

export function generateCaseSummary(
  caseTitle: string,
  category: string,
  documents: DocumentItem[],
  timeline: TimelineEvent[]
): string {
  const totalDocs = documents.length;
  const docsList = documents.map(d => `- ${d.fileName} (${d.category}, Uploaded ${d.uploadDate})`).join('\n');
  const eventsList = timeline.map(t => `- [${t.date}] ${t.title}: ${t.description}`).join('\n');

  return `FACTUAL CASE BRIEF & EVIDENCE SUMMARY
Document Reference: NYM-CASE-${Math.floor(100000 + Math.random() * 900000)}
Generated by: NyayaMitra Case Preparation Engine
Date of Compilation: ${new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' })}

I. MATTER TITLE & JURISDICTION
Case Title: ${caseTitle}
Primary Category: ${category}
Forum / Authority of Competence: District Legal Services Authority (DLSA) / Consumer Forum / Civil Court

II. SUMMARY OF FACTS
The aggrieved party entered into a lawful legal engagement substantiated by verified documentation. Upon completion of obligations, the opposite party committed a breach of agreed terms and applicable statutory protections.

III. PRESERVED DOCUMENTARY EVIDENCE (${totalDocs} Documents Attached)
${docsList || '- No documents attached yet'}

IV. CHRONOLOGICAL TIMELINE OF EVENTS
${eventsList || '- No chronological events recorded'}

V. STATUTORY CITATIONS & GROUNDS
- Violation of agreed contractual terms under Indian Contract Act, 1872
- Infringement of statutory rights under applicable sectoral regulations (Model Tenancy / Consumer Protection Act / IT Act / Payment of Wages)
- Unlawful retention of monies / deficiency of service without verifiable lawful justification

VI. RELIEF SOUGHT BY COMPLAINANT
1. Immediate reimbursement / restitution of principal claimed sum
2. Reasonable compensation for wrongful detention of funds and mental harassment
3. Reimbursement of legal documentation and notice expenses

Note: This factual summary has been organized to assist your designated DLSA advocate or counsel in filing appropriate formal pleadings.`;
}
