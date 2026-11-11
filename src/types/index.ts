export type Language = 'en' | 'hi' | 'kn' | 'pa';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: 'student' | 'tenant' | 'employee' | 'citizen';
  state: string;
  city: string;
  pinCode?: string;
  isAuthenticated: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  category?: string;
  structuredResponse?: {
    understanding: string;
    possibleRights: string[];
    relevantLaws: {
      name: string;
      section: string;
      source: string;
      officialLink?: string;
    }[];
    nextSteps: {
      step: string;
      importance: 'high' | 'medium' | 'normal';
      deadlineHint?: string;
    }[];
    documentsToKeep: string[];
    officialAidResources: {
      authority: string;
      helpline: string;
      portal: string;
      eligibilityNote?: string;
    }[];
  };
  followUpQuestions?: string[];
}

export interface ChatSession {
  id: string;
  title: string;
  category: string;
  createdAt: string;
  updatedAt: string;
  messages: ChatMessage[];
}

export interface LegalTopic {
  id: string;
  title: string;
  category: 'tenant' | 'consumer' | 'cybercrime' | 'student' | 'employment' | 'women' | 'fundamental' | 'family';
  badge: string;
  shortSummary: string;
  fullExplanation: string;
  commonSituations: string[];
  legalProvisions: {
    act: string;
    section: string;
    description: string;
    officialSource: string;
  }[];
  actionPlan: string[];
  evidenceChecklist: string[];
  officialPortals: {
    name: string;
    url: string;
    description: string;
  }[];
  lastUpdated: string;
  verifiedBy: string;
}

export interface DocumentItem {
  id: string;
  fileName: string;
  fileSize: string;
  fileType: 'pdf' | 'docx' | 'image' | 'receipt' | 'agreement';
  category: 'Agreement' | 'Payment Proof' | 'Communication' | 'Notice' | 'Identification' | 'Other';
  uploadDate: string;
  status: 'analyzed' | 'pending' | 'flagged';
  extractedText?: string;
  extractedKeyDetails?: {
    datesFound?: string[];
    monetaryAmounts?: string[];
    partiesInvolved?: string[];
    keyTerms?: string[];
  };
}

export interface TimelineEvent {
  id: string;
  date: string;
  title: string;
  description: string;
  category: 'agreement' | 'payment' | 'incident' | 'communication' | 'notice';
  linkedDocumentName?: string;
}

export interface CaseWorkspace {
  id: string;
  title: string;
  category: string;
  description: string;
  createdAt: string;
  lastUpdated: string;
  documents: DocumentItem[];
  timeline: TimelineEvent[];
  caseSummary?: string;
  checklistItems: {
    id: string;
    title: string;
    description: string;
    completed: boolean;
    required: boolean;
  }[];
}

export interface LegalAuthority {
  id: string;
  name: string;
  type: 'DLSA' | 'SLSA' | 'NALSA' | 'Consumer Forum' | 'Cyber Crime Cell' | 'Labour Commissioner';
  state: string;
  district: string;
  address: string;
  helpline: string;
  email: string;
  website: string;
  workingHours: string;
  freeLegalAidEligible: boolean;
  pinCodesServed: string[];
}

export interface LegalNoticeTemplate {
  id: string;
  title: string;
  category: string;
  description: string;
  senderRole: string;
  recipientRole: string;
  fields: {
    key: string;
    label: string;
    placeholder: string;
    type: 'text' | 'date' | 'number' | 'textarea';
    required: boolean;
  }[];
  generateText: (values: Record<string, string>) => string;
}
