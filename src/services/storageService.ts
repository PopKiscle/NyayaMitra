import { CaseWorkspace, ChatSession, UserProfile } from '../types';

const USER_KEY = 'nyayamitra_user_profile';
const WORKSPACES_KEY = 'nyayamitra_workspaces';
const CHATS_KEY = 'nyayamitra_chat_sessions';
const BOOKMARKS_KEY = 'nyayamitra_saved_topics';

export const DEFAULT_USER: UserProfile = {
  id: 'user-demo-01',
  name: 'Ananya Deshmukh',
  email: 'ananya.deshmukh@example.in',
  phone: '+91 98450 12345',
  role: 'tenant',
  state: 'Karnataka',
  city: 'Bengaluru',
  pinCode: '560038',
  isAuthenticated: true
};

export const DEFAULT_WORKSPACES: CaseWorkspace[] = [
  {
    id: 'ws-rental-01',
    title: 'Indiranagar Security Deposit Dispute (₹1,50,000)',
    category: 'Tenant & Rental Rights',
    description: 'Landlord refusing to refund security deposit after 11-month lease completion in Indiranagar, alleging false repainting charges.',
    createdAt: '2026-04-12',
    lastUpdated: '2026-04-20',
    documents: [
      {
        id: 'doc-1',
        fileName: 'Rental_Agreement_Indiranagar_2025.pdf',
        fileSize: '2.4 MB',
        fileType: 'pdf',
        category: 'Agreement',
        uploadDate: '2026-04-12',
        status: 'analyzed',
        extractedText: 'Residential Lease Agreement for Flat 304 Indiranagar. Security deposit ₹1,50,000 paid via NEFT. Clause 8 guarantees refund within 15 days.',
        extractedKeyDetails: {
          datesFound: ['01 May 2025', '31 March 2026', '15 days post-handover'],
          monetaryAmounts: ['₹28,000/mo', '₹1,50,000'],
          partiesInvolved: ['Landlord K. V. Rao', 'Tenant Ananya Deshmukh'],
          keyTerms: ['Refund within 15 days', 'Normal wear and tear excluded']
        }
      },
      {
        id: 'doc-2',
        fileName: 'Deposit_Bank_Transfer_Receipt.pdf',
        fileSize: '450 KB',
        fileType: 'receipt',
        category: 'Payment Proof',
        uploadDate: '2026-04-12',
        status: 'analyzed',
        extractedText: 'NEFT Transfer Advice: ₹1,50,000 credited to Landlord Bank Account on 02 May 2025. UTR: HDFC0004921987.',
        extractedKeyDetails: {
          datesFound: ['02 May 2025'],
          monetaryAmounts: ['₹1,50,000.00'],
          partiesInvolved: ['HDFC Bank Remitter Ananya', 'Landlord K. V. Rao'],
          keyTerms: ['UTR: HDFC0004921987', 'Successful Transfer']
        }
      },
      {
        id: 'doc-3',
        fileName: 'WhatsApp_Chat_MoveOut_Handover.pdf',
        fileSize: '1.1 MB',
        fileType: 'image',
        category: 'Communication',
        uploadDate: '2026-04-14',
        status: 'analyzed',
        extractedText: 'Landlord confirmed key received on 30 March 2026. On 10 April, landlord refused refund claiming repainting deductions.',
        extractedKeyDetails: {
          datesFound: ['30 March 2026', '10 April 2026'],
          monetaryAmounts: ['₹1,50,000', '₹80,000 deduction claim'],
          partiesInvolved: ['Tenant', 'Landlord'],
          keyTerms: ['Keys delivered to watchman', 'Refusal to refund']
        }
      }
    ],
    timeline: [
      {
        id: 't-1',
        date: '01 May 2025',
        title: 'Rental Agreement Executed',
        description: 'Signed 11-month lease agreement for Flat 304, Palm Springs, Indiranagar.',
        category: 'agreement',
        linkedDocumentName: 'Rental_Agreement_Indiranagar_2025.pdf'
      },
      {
        id: 't-2',
        date: '02 May 2025',
        title: 'Security Deposit Paid',
        description: 'Transferred ₹1,50,000 via NEFT to Landlord HDFC account.',
        category: 'payment',
        linkedDocumentName: 'Deposit_Bank_Transfer_Receipt.pdf'
      },
      {
        id: 't-3',
        date: '30 March 2026',
        title: 'Peaceful Move-out & Key Handover',
        description: 'Vacated premises and handed keys as instructed. Flat in pristine condition with video record.',
        category: 'communication',
        linkedDocumentName: 'WhatsApp_Chat_MoveOut_Handover.pdf'
      },
      {
        id: 't-4',
        date: '10 April 2026',
        title: 'Landlord Refusal of Refund',
        description: 'Landlord arbitrarily demanded ₹80,000 repaint charges and refused to return balance.',
        category: 'incident',
        linkedDocumentName: 'WhatsApp_Chat_MoveOut_Handover.pdf'
      }
    ],
    caseSummary: `FACTUAL CASE BRIEF & EVIDENCE SUMMARY
Case Title: Indiranagar Security Deposit Dispute (₹1,50,000)
Category: Tenant & Rental Rights
Complainant: Ananya Deshmukh
Opposite Party: K. V. Rao (Landlord)

1. The tenant lawfully occupied Flat 304, Palm Springs Apartments from May 2025 to March 2026 under a valid lease.
2. Tenant paid ₹1,50,000 refundable security deposit (Bank UTR: HDFC0004921987).
3. Peaceful vacant possession delivered on 30 March 2026.
4. Landlord unlawfully retains ₹1,50,000 deposit citing routine wear-and-tear repainting without contractual sanction.
5. Relief: Immediate restitution of ₹1,50,000 plus interest and pre-litigation costs.`,
    checklistItems: [
      { id: 'c-1', title: 'Attach Lease Agreement with Deposit Clause', description: 'Mandatory proof of tenancy terms', completed: true, required: true },
      { id: 'c-2', title: 'Bank UTR proof of Security Deposit', description: 'Shows ₹1,50,000 transferred to landlord', completed: true, required: true },
      { id: 'c-3', title: 'Move-out Inspection Photos / Video', description: 'Proves apartment condition upon vacating', completed: true, required: true },
      { id: 'c-4', title: 'Send Formal Pre-Litigation Legal Notice', description: 'Give 15 days deadline before approaching DLSA / Rent Court', completed: false, required: true },
      { id: 'c-5', title: 'Lodge DLSA Pre-Litigation Mediation Request', description: 'Free mediation at DLSA Bengaluru Urban', completed: false, required: false }
    ]
  }
];

export function getSavedUserProfile(): UserProfile {
  try {
    const data = localStorage.getItem(USER_KEY);
    if (data) return JSON.parse(data);
  } catch (e) {
    console.error('Error loading user profile', e);
  }
  return DEFAULT_USER;
}

export function saveUserProfile(user: UserProfile): void {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function getSavedWorkspaces(): CaseWorkspace[] {
  try {
    const data = localStorage.getItem(WORKSPACES_KEY);
    if (data) return JSON.parse(data);
  } catch (e) {
    console.error('Error loading workspaces', e);
  }
  return DEFAULT_WORKSPACES;
}

export function saveWorkspaces(workspaces: CaseWorkspace[]): void {
  localStorage.setItem(WORKSPACES_KEY, JSON.stringify(workspaces));
}

export function getSavedBookmarkedTopicIds(): string[] {
  try {
    const data = localStorage.getItem(BOOKMARKS_KEY);
    if (data) return JSON.parse(data);
  } catch (e) {
    console.error('Error loading bookmarks', e);
  }
  return ['tenant-deposit-refund', 'cybercrime-upi-fraud', 'consumer-defective-goods-refund'];
}

export function saveBookmarkedTopicIds(ids: string[]): void {
  localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(ids));
}

export function getSavedChatSessions(): ChatSession[] {
  try {
    const data = localStorage.getItem(CHATS_KEY);
    if (data) return JSON.parse(data);
  } catch (e) {
    console.error('Error loading chats', e);
  }
  return [];
}

export function saveChatSessions(chats: ChatSession[]): void {
  localStorage.setItem(CHATS_KEY, JSON.stringify(chats));
}
