import { ChatMessage, Language } from '../types';
import { LEGAL_TOPICS } from '../data/legalTopics';
import { OFFICIAL_HELPLINES, LEGAL_AUTHORITIES } from '../data/legalAuthorities';

export interface AIAnalysisResult {
  category: string;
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
  followUpQuestions: string[];
}

export function analyzeLegalQuery(query: string, language: Language = 'en'): AIAnalysisResult {
  const q = query.toLowerCase();

  // 1. Detect Category
  let category = 'General Legal Query';
  let matchedTopic = LEGAL_TOPICS[0];

  if (q.includes('deposit') || q.includes('rent') || q.includes('landlord') || q.includes('tenant') || q.includes('evict') || q.includes('flat') || q.includes('lease') || q.includes('मकान') || q.includes('किराया') || q.includes('ವಾಡೆಗೆ') || q.includes('ਮਕਾਨ')) {
    category = 'Tenant & Rental Rights';
    matchedTopic = LEGAL_TOPICS.find(t => t.category === 'tenant') || LEGAL_TOPICS[0];
  } else if (q.includes('cyber') || q.includes('fraud') || q.includes('scam') || q.includes('upi') || q.includes('hack') || q.includes('phishing') || q.includes('threat') || q.includes('online') || q.includes('otp') || q.includes('धोखाधड़ी') || q.includes('ಹಣ') || q.includes('ਸਾਈਬਰ')) {
    category = 'Cybercrime & Online Fraud';
    matchedTopic = LEGAL_TOPICS.find(t => t.category === 'cybercrime') || LEGAL_TOPICS[1];
  } else if (q.includes('consumer') || q.includes('refund') || q.includes('product') || q.includes('defective') || q.includes('amazon') || q.includes('flipkart') || q.includes('damaged') || q.includes('warranty') || q.includes('flight') || q.includes('ग्राहक') || q.includes('ಹಾನಿ')) {
    category = 'Consumer Protection & Refunds';
    matchedTopic = LEGAL_TOPICS.find(t => t.category === 'consumer') || LEGAL_TOPICS[2];
  } else if (q.includes('college') || q.includes('fee') || q.includes('university') || q.includes('marksheet') || q.includes('certificate') || q.includes('student') || q.includes('ragging') || q.includes('ugc') || q.includes('कॉलेज') || q.includes('फीस') || q.includes('ವಿದ್ಯಾರ್ಥಿ')) {
    category = 'Student Rights & Fee Refunds';
    matchedTopic = LEGAL_TOPICS.find(t => t.category === 'student') || LEGAL_TOPICS[3];
  } else if (q.includes('salary') || q.includes('employer') || q.includes('unpaid') || q.includes('wages') || q.includes('job') || q.includes('resignation') || q.includes('fnf') || q.includes('notice period') || q.includes('pf') || q.includes('कंपनी') || q.includes('वेतन')) {
    category = 'Employment & Labour Rights';
    matchedTopic = LEGAL_TOPICS.find(t => t.category === 'employment') || LEGAL_TOPICS[4];
  } else if (q.includes('women') || q.includes('posh') || q.includes('harassment') || q.includes('domestic') || q.includes('violence') || q.includes('dowry') || q.includes('stalking') || q.includes('महिला') || q.includes('उत्पीड़न')) {
    category = 'Women Protection & POSH';
    matchedTopic = LEGAL_TOPICS.find(t => t.category === 'women') || LEGAL_TOPICS[5];
  } else if (q.includes('police') || q.includes('arrest') || q.includes('bail') || q.includes('fir') || q.includes('station') || q.includes('custody') || q.includes('detention') || q.includes('पुलिस') || q.includes('गिरफ्तारी')) {
    category = 'Constitutional & Police Powers';
    matchedTopic = LEGAL_TOPICS.find(t => t.category === 'fundamental') || LEGAL_TOPICS[6];
  } else if (q.includes('property') || q.includes('ancestral') || q.includes('daughter') || q.includes('father') || q.includes('inheritance') || q.includes('maintenance') || q.includes('divorce') || q.includes('संपत्ति') || q.includes('ਵਿਰਾਸਤ')) {
    category = 'Family & Property Succession';
    matchedTopic = LEGAL_TOPICS.find(t => t.category === 'family') || LEGAL_TOPICS[7];
  }

  // 2. Generate Contextual Analysis based on Query
  let understanding = `Based on your description, this relates to ${category}. You appear to be facing an unfair denial of statutory rights or an unauthorized civil/criminal grievance. Under verified Indian legal provisions, you have strong remedies available through statutory authorities and pre-litigation mechanisms.`;

  if (category === 'Tenant & Rental Rights') {
    understanding = `You are facing a rental security deposit retention or tenancy dispute. Under the Model Tenancy framework and Indian contract law, a landlord cannot arbitrarily withhold a security deposit without mutual inspection and verifiable bills for damages beyond reasonable wear and tear. Furthermore, utility disconnection or forcible entry is strictly illegal.`;
  } else if (category === 'Cybercrime & Online Fraud') {
    understanding = `You have experienced an unauthorized financial debit or digital scam. Under RBI circulars (RBI/2017-18/15) and the Information Technology Act, reporting within the 72-hour golden window triggers Zero Customer Liability and enables the National Cyber Crime portal (1930) to freeze the fraudulent bank accounts before cash withdrawal.`;
  } else if (category === 'Consumer Protection & Refunds') {
    understanding = `You are dealing with deficient service, defective goods, or refusal of legitimate refund from a vendor or platform. Under Section 2(47) of the Consumer Protection Act 2019, you have the right to full refund, replacement, and compensation for mental agony through the e-Daakhil consumer forum with zero or minimal court fees.`;
  } else if (category === 'Student Rights & Fee Refunds') {
    understanding = `Your institution is withholding legitimate fee refunds or retaining your original educational certificates. University Grants Commission (UGC) binding directives explicitly declare that retaining original certificates is illegal, and mandates 100% refund of fees upon cancellation within designated timelines.`;
  } else if (category === 'Employment & Labour Rights') {
    understanding = `Your employer is withholding your earned wages, delaying your Full & Final (FNF) settlement, or unlawfully refusing relieving documents. The Payment of Wages Act and State Shops & Establishments Acts strictly mandate payment within 7-10 days, and full settlement upon exit.`;
  }

  // Format Laws
  const relevantLaws = matchedTopic.legalProvisions.map(p => ({
    name: p.act,
    section: p.section,
    source: p.officialSource,
    officialLink: matchedTopic.officialPortals[0]?.url
  }));

  // Format Next Steps
  const nextSteps = matchedTopic.actionPlan.map((step, idx) => ({
    step,
    importance: idx === 0 ? 'high' as const : idx === 1 ? 'high' as const : 'medium' as const,
    deadlineHint: idx === 0 ? 'Within 24 - 72 Hours' : idx === 1 ? 'Within 7 Days' : 'Within 15 - 30 Days'
  }));

  // Documents
  const documentsToKeep = matchedTopic.evidenceChecklist;

  // Official Resources
  const officialAidResources = [
    {
      authority: matchedTopic.officialPortals[0]?.name || 'National Legal Services Authority (NALSA)',
      helpline: category.includes('Cyber') ? '1930' : category.includes('Consumer') ? '1915' : category.includes('Women') ? '181' : '15100',
      portal: matchedTopic.officialPortals[0]?.url || 'https://nalsa.gov.in',
      eligibilityNote: 'Free legal aid under Section 12 of LSA Act for women, students, and low-income citizens.'
    },
    {
      authority: 'District Legal Services Authority (DLSA)',
      helpline: '15100 (Toll-Free National)',
      portal: 'https://nalsa.gov.in',
      eligibilityNote: 'Local court premises legal aid clinic providing free advocates for pre-litigation and court cases.'
    }
  ];

  // Follow-up questions to clarify situation
  const followUpQuestions = [
    `Do you have a written agreement or receipts/bank transactions confirming this transaction?`,
    `Has any written demand or formal communication been sent by you yet?`,
    `Would you like NyayaMitra to draft a formal pre-litigation legal notice for this matter?`
  ];

  return {
    category,
    understanding,
    possibleRights: [
      `Statutory right to fair grievance redressal without arbitrary delays`,
      `Right to complete written justification with itemized deductions`,
      `Right to file formal complaint before designated authorities (DLSA, Tribunal, or Ombudsman)`
    ],
    relevantLaws,
    nextSteps,
    documentsToKeep,
    officialAidResources,
    followUpQuestions
  };
}

export function generateAssistantReply(userQuery: string, language: Language = 'en'): ChatMessage {
  const analysis = analyzeLegalQuery(userQuery, language);

  let introText = `I have analyzed your situation under Indian legal provisions. Here is your structured legal assessment, applicable rights, and recommended plan of action.`;

  if (language === 'hi') {
    introText = `मैंने भारतीय कानूनी प्रावधानों के तहत आपकी स्थिति का विश्लेषण किया है। यहाँ आपकी कानूनी स्थिति, लागू अधिकार और अनुशंसित कदम दिए गए हैं।`;
  } else if (language === 'kn') {
    introText = `ಭಾರತೀಯ ಕಾನೂನು ನಿಬಂಧನೆಗಳ ಅಡಿಯಲ್ಲಿ ನಾನು ನಿಮ್ಮ ಪರಿಸ್ಥಿತಿಯನ್ನು ವಿಶ್ಲೇಷಿಸಿದ್ದೇನೆ. ನಿಮ್ಮ ಹಕ್ಕುಗಳು ಮತ್ತು ಶಿಫಾರಸು ಮಾಡಿದ ಮುಂದಿನ ಹಂತಗಳು ಇಲ್ಲಿವೆ.`;
  } else if (language === 'pa') {
    introText = `ਮੈਂ ਭਾਰਤੀ ਕਾਨੂੰਨੀ ਉਪਬੰਧਾਂ ਅਧੀਨ ਤੁਹਾਡੀ ਸਥਿਤੀ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ ਕੀਤਾ ਹੈ। ਇੱਥੇ ਤੁਹਾਡੇ ਕਾਨੂੰਨੀ ਅਧਿਕਾਰ ਅਤੇ ਸਿਫ਼ਾਰਿਸ਼ ਕੀਤੇ ਕਦਮ ਹਨ।`;
  }

  return {
    id: `msg-${Date.now()}`,
    sender: 'assistant',
    content: introText,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    category: analysis.category,
    structuredResponse: {
      understanding: analysis.understanding,
      possibleRights: analysis.possibleRights,
      relevantLaws: analysis.relevantLaws,
      nextSteps: analysis.nextSteps,
      documentsToKeep: analysis.documentsToKeep,
      officialAidResources: analysis.officialAidResources
    },
    followUpQuestions: analysis.followUpQuestions
  };
}
