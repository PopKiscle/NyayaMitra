import { Language } from '../types';

export interface Translations {
  nav: {
    logo_tagline: string;
    home: string;
    ai_assistant: string;
    know_rights: string;
    doc_assistant: string;
    find_help: string;
    dashboard: string;
    about: string;
    get_help_cta: string;
    login_signup: string;
    sign_out: string;
  };
  disclaimer: {
    banner_bold: string;
    banner_text: string;
    nalsa_bold: string;
  };
  helplines: {
    banner_title: string;
    nalsa: string;
    cyber: string;
    consumer: string;
    women: string;
  };
  home: {
    hero_badge: string;
    hero_title_1: string;
    hero_title_2: string;
    hero_desc: string;
    hero_cta_ai: string;
    hero_cta_rights: string;
    trust_verified: string;
    trust_free: string;
    trust_nalsa: string;
    mockup_title: string;
    mockup_live: string;
    mockup_user_msg: string;
    mockup_tag: string;
    mockup_understanding: string;
    mockup_desc: string;
    mockup_provisions: string;
    mockup_prov1: string;
    mockup_prov2: string;
    mockup_checklist_ready: string;
    mockup_full_brief: string;
    mockup_prompt_pill: string;
    mockup_placeholder: string;
    services_badge: string;
    services_title: string;
    services_desc: string;
    s1_title: string;
    s1_desc: string;
    s1_btn: string;
    s2_title: string;
    s2_desc: string;
    s2_btn: string;
    s3_title: string;
    s3_desc: string;
    s3_btn: string;
    s4_title: string;
    s4_desc: string;
    s4_btn: string;
    how_badge: string;
    how_title: string;
    how_desc: string;
    step1_title: string;
    step1_desc: string;
    step2_title: string;
    step2_desc: string;
    step3_title: string;
    step3_desc: string;
    step4_title: string;
    step4_desc: string;
    step_try_btn: string;
    topics_badge: string;
    topics_title: string;
    topics_desc: string;
    view_all_topics: string;
    read_rights: string;
    why_badge: string;
    why_title: string;
    why_desc: string;
    why_learn_more: string;
    why_simple_title: string;
    why_simple_desc: string;
    why_ai_title: string;
    why_ai_desc: string;
    why_multi_title: string;
    why_multi_desc: string;
    why_doc_title: string;
    why_doc_desc: string;
    eligibility_title: string;
    eligibility_desc: string;
    eligibility_btn: string;
  };
  ai_assistant: {
    notice_banner: string;
    language_label: string;
    new_chat: string;
    frequently_asked: string;
    past_consultations: string;
    clear_chat: string;
    export_brief: string;
    input_placeholder: string;
    press_enter: string;
    confidential: string;
    voice_btn: string;
    create_workspace_btn: string;
    analyzing_statutes: string;
    checking_codes: string;
    s1_title: string;
    s2_title: string;
    s3_title: string;
    s4_title: string;
    s5_title: string;
    s6_title: string;
    suggested_followups: string;
  };
  know_rights: {
    badge: string;
    title: string;
    desc: string;
    search_placeholder: string;
    all_categories: string;
    tenant: string;
    consumer: string;
    cybercrime: string;
    student: string;
    employment: string;
    women: string;
    fundamental: string;
    family: string;
    explore_guide: string;
    statutory_grounds: string;
    overview_title: string;
    scenarios_title: string;
    provisions_title: string;
    action_title: string;
    evidence_title: string;
    ask_ai_btn: string;
    official_source: string;
  };
  document_assistant: {
    active_workspace: string;
    switch_workspace: string;
    new_case_btn: string;
    tab_docs: string;
    tab_timeline: string;
    tab_summary: string;
    tab_notices: string;
    upload_title: string;
    upload_desc: string;
    doc_type: string;
    select_file_btn: string;
    extracting_ocr: string;
    preserved_docs: string;
    ocr_inspector: string;
    extracted_entities: string;
    dates_detected: string;
    monetary_amounts: string;
    parties_identified: string;
    extracted_text: string;
    evidence_checklist_title: string;
    timeline_title: string;
    timeline_desc: string;
    add_custom_event: string;
    summary_title: string;
    copy: string;
    copied: string;
    print: string;
    download_brief: string;
    how_to_use_brief: string;
    notice_title: string;
    notice_desc: string;
    notice_type: string;
    formatted_preview: string;
    download_draft: string;
  };
  find_help: {
    badge: string;
    title: string;
    desc: string;
    check_eligibility_btn: string;
    helplines_title: string;
    select_state: string;
    search_district_pin: string;
    filter_authority: string;
    all_authorities: string;
    free_legal_aid: string;
    official_website: string;
    apply_online: string;
    no_authorities_found: string;
    eligibility_modal_title: string;
    eligibility_modal_desc: string;
    qualify_free_aid: string;
    qualify_free_aid_desc: string;
    close_btn: string;
  };
  dashboard: {
    citizen_portal: string;
    welcome_back: string;
    welcome_desc: string;
    new_ai_btn: string;
    new_ws_btn: string;
    stat_disputes: string;
    stat_docs: string;
    stat_timeline: string;
    stat_aid_status: string;
    active_workspaces: string;
    saved_guides: string;
    personal_tasks: string;
    add_task_btn: string;
    nearest_dlsa: string;
    view_contact_btn: string;
  };
  about: {
    badge: string;
    title: string;
    desc: string;
    p1_title: string;
    p1_desc: string;
    p2_title: string;
    p2_desc: string;
    p3_title: string;
    p3_desc: string;
    ethics_title: string;
    ethics_desc: string;
    contact_title: string;
    contact_desc: string;
    send_msg_title: string;
    your_name: string;
    email: string;
    subject: string;
    message: string;
    submit_btn: string;
    thank_you_title: string;
    thank_you_desc: string;
    send_another_btn: string;
  };
  auth: {
    signin_title: string;
    signup_title: string;
    reset_title: string;
    signin_desc: string;
    signup_desc: string;
    reset_desc: string;
    demo_profiles: string;
    tenant: string;
    student: string;
    employee: string;
    full_name: string;
    email: string;
    password: string;
    forgot_password: string;
    primary_profile: string;
    city: string;
    signin_btn: string;
    signup_btn: string;
    reset_btn: string;
    no_account: string;
    have_account: string;
  };
  footer: {
    tagline: string;
    desc: string;
    independent: string;
    features_title: string;
    portals_title: string;
    helplines_title: string;
    disclaimer_title: string;
    disclaimer_text: string;
    rights_reserved: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    nav: {
      logo_tagline: 'Your Legal Rights Companion',
      home: 'Home',
      ai_assistant: 'AI Legal Assistant',
      know_rights: 'Know Your Rights',
      doc_assistant: 'Document Assistant',
      find_help: 'Find Legal Help',
      dashboard: 'My Dashboard',
      about: 'About Us',
      get_help_cta: 'Get Legal Help',
      login_signup: 'Login / Sign Up',
      sign_out: 'Sign Out'
    },
    disclaimer: {
      banner_bold: 'Important Legal Disclaimer:',
      banner_text: 'NyayaMitra provides general legal awareness and educational case-organization tools. It is not a law firm, does not provide legal representation, and complements official bodies like',
      nalsa_bold: 'NALSA'
    },
    helplines: {
      banner_title: '24x7 Official Indian Helplines:',
      nalsa: 'NALSA Free Legal Aid',
      cyber: 'Cyber Financial Fraud',
      consumer: 'National Consumer Helpline',
      women: 'Women in Distress'
    },
    home: {
      hero_badge: 'AI-Powered Legal Rights Navigation for India',
      hero_title_1: 'Know Your Rights.',
      hero_title_2: 'Take the Right Action.',
      hero_desc: "Legal help shouldn't be complicated. Understand your rights, prepare your documents, and find the right assistance — all in one place.",
      hero_cta_ai: 'Explore AI Legal Assistant',
      hero_cta_rights: 'Know Your Rights',
      trust_verified: 'Verified Indian Laws',
      trust_free: '100% Free & Private',
      trust_nalsa: 'Complements NALSA',
      mockup_title: 'NyayaMitra AI Assistant',
      mockup_live: 'Live Session',
      mockup_user_msg: 'My landlord refuses to return my ₹1,50,000 deposit saying he wants to repaint.',
      mockup_tag: 'Tenant & Rental Rights',
      mockup_understanding: 'Understanding Your Situation:',
      mockup_desc: 'Under the Model Tenancy framework, landlords cannot deduct security deposits for normal wear-and-tear repainting without prior written agreement.',
      mockup_provisions: 'Applicable Provisions:',
      mockup_prov1: '• Model Tenancy Act Section 11 (Max 2 months deposit & mandatory 30-day refund)',
      mockup_prov2: '• Transfer of Property Act Section 108 (Habitability standards)',
      mockup_checklist_ready: 'Evidence Checklist Ready',
      mockup_full_brief: 'View Full Brief',
      mockup_prompt_pill: 'Draft 15-day refund demand notice →',
      mockup_placeholder: 'Describe your legal problem in plain words...',
      services_badge: 'Core Solutions',
      services_title: 'How NyayaMitra Empowers You',
      services_desc: 'Select a service to start understanding your legal standing and preparing actionable next steps.',
      s1_title: '1. Understand My Legal Issue',
      s1_desc: 'Describe your problem in plain language. Our AI identifies relevant Indian laws and practical remedies.',
      s1_btn: 'Ask AI Assistant',
      s2_title: '2. Prepare My Documents',
      s2_desc: 'Upload agreements and receipts. Generate chronological timelines, factual summaries, and ready-to-send legal notices.',
      s2_btn: 'Open Document Workspace',
      s3_title: '3. Know My Rights',
      s3_desc: 'Browse our verified knowledge library covering tenancy, consumer fraud, student fee refunds, and workplace disputes.',
      s3_btn: 'Explore Knowledge Base',
      s4_title: '4. Find Legal Assistance',
      s4_desc: 'Locate your nearest District Legal Services Authority (DLSA), check free legal aid eligibility, and connect with official services.',
      s4_btn: 'Find Nearby DLSA',
      how_badge: 'Straightforward Process',
      how_title: 'How NyayaMitra Works',
      how_desc: 'From an everyday grievance to an organized, legally backed representation in four steps.',
      step1_title: 'Describe Your Problem',
      step1_desc: 'Type or speak your grievance in simple words without needing to look up legal sections or legal terminology.',
      step2_title: 'Answer Simple Questions',
      step2_desc: 'Clarify key factual details (dates, amounts, agreements, communications) through guided follow-up prompts.',
      step3_title: 'Receive Personalized Guidance',
      step3_desc: 'Get an organized breakdown of your rights, applicable provisions (BNS, CPA, IT Act), and action deadlines.',
      step4_title: 'Prepare Case & Get Help',
      step4_desc: 'Assemble your evidence file, generate notices or factual briefs, and connect with your local DLSA legal aid counsel.',
      step_try_btn: 'Try It Now With Your Query',
      topics_badge: 'Verified Knowledge Base',
      topics_title: 'Popular Legal Topics',
      topics_desc: 'Plain-language legal awareness with real situations, applicable sections, and what you can do.',
      view_all_topics: 'View All Topics',
      read_rights: 'Read Rights & Remedies',
      why_badge: 'Built For Ordinary Citizens',
      why_title: 'Why Indian Citizens Choose NyayaMitra',
      why_desc: 'Traditional legal systems can feel overwhelming, expensive, and opaque. NyayaMitra bridges the gap between everyday dilemmas and constitutional justice.',
      why_learn_more: 'Learn about our mission & ethical principles',
      why_simple_title: 'Simple Language',
      why_simple_desc: 'Clear explanations instead of confusing legalese. Understand what laws mean in practical daily life.',
      why_ai_title: 'AI-Powered Clarification',
      why_ai_desc: 'Extracts key facts, categorizes disputes, and matches verified sections from BNS, CPA, and the IT Act.',
      why_multi_title: 'Multilingual Accessibility',
      why_multi_desc: 'Available in English, Hindi (हिन्दी), Kannada (ಕನ್ನಡ), and Punjabi (ਪੰਜਾਬੀ) for inclusive regional access.',
      why_doc_title: 'Evidence Organization',
      why_doc_desc: 'Turn messy screenshots, agreements, and receipts into chronological timelines and formal factual summaries.',
      eligibility_title: 'Are You Eligible for Free Government Legal Aid?',
      eligibility_desc: 'Under Section 12 of the Legal Services Authorities Act, 1987, all women, children, persons with disabilities, and low-income citizens are entitled to free legal representation through NALSA and DLSA.',
      eligibility_btn: 'Check My Eligibility Now'
    },
    ai_assistant: {
      notice_banner: 'Generates general legal awareness under verified Indian laws (BNS, CPA, IT Act). Not a substitute for a lawyer.',
      language_label: 'Language:',
      new_chat: 'New Conversation',
      frequently_asked: 'Frequently Asked Situations',
      past_consultations: 'Past Consultations',
      clear_chat: 'Clear Chat',
      export_brief: 'Export Brief',
      input_placeholder: 'Describe your legal situation in simple language (e.g. landlord withholding ₹1,50,000 deposit)...',
      press_enter: 'Press Enter to send, Shift + Enter for new line',
      confidential: 'Confidential & encrypted',
      voice_btn: 'Voice',
      create_workspace_btn: 'Create Case Workspace',
      analyzing_statutes: 'Analyzing issue under Indian legal statutes...',
      checking_codes: 'Checking Bharatiya Nyaya Sanhita, Consumer Protection Act, and state provisions.',
      s1_title: '1. Understanding Your Problem',
      s2_title: '2. Your Possible Legal Rights',
      s3_title: '3. Relevant Laws and Official Sources',
      s4_title: '4. Recommended Next Steps',
      s5_title: '5. Documents You Should Keep (Evidence Checklist)',
      s6_title: '6. Where You Can Get Help',
      suggested_followups: 'Suggested Follow-up Questions:'
    },
    know_rights: {
      badge: 'Verified Indian Legal Awareness Library',
      title: 'Know Your Rights in Plain Language',
      desc: 'Statutory provisions, common real-life violations, step-by-step action plans, and official government resources vetted by Indian legal researchers.',
      search_placeholder: 'Search by topic, act, section (e.g. Model Tenancy, Section 66D, e-Daakhil, Refund, POSH)...',
      all_categories: 'All Categories',
      tenant: 'Tenant Rights',
      consumer: 'Consumer Rights',
      cybercrime: 'Cybercrime & Online Fraud',
      student: 'Student Rights',
      employment: 'Employment & Labour',
      women: 'Women’s Rights',
      fundamental: 'Fundamental Rights',
      family: 'Family & Property',
      explore_guide: 'Explore Guide',
      statutory_grounds: 'Statutory Grounds:',
      overview_title: 'Overview & Legal Standing',
      scenarios_title: 'Common Real-Life Scenarios',
      provisions_title: 'Relevant Legal Provisions & Sections',
      action_title: 'Step-by-Step Action Plan',
      evidence_title: 'Evidence & Documents to Preserve',
      ask_ai_btn: 'Ask AI About This Topic',
      official_source: 'Official Source:'
    },
    document_assistant: {
      active_workspace: 'Active Case Workspace',
      switch_workspace: 'Switch Workspace',
      new_case_btn: 'New Case',
      tab_docs: 'Documents & OCR',
      tab_timeline: 'Chronological Timeline',
      tab_summary: 'Factual Case Summary',
      tab_notices: 'Legal Notice Drafts',
      upload_title: 'Upload Evidence & Contracts',
      upload_desc: 'Upload PDF, DOCX, PNG, JPG files. Text and key dates will be extracted via OCR automatically.',
      doc_type: 'Document Type:',
      select_file_btn: 'Select File to Upload',
      extracting_ocr: 'Extracting via OCR...',
      preserved_docs: 'Preserved Documents',
      ocr_inspector: 'OCR Intelligence Inspector',
      extracted_entities: 'Extracted Entities & Facts',
      dates_detected: 'Dates Detected:',
      monetary_amounts: 'Monetary Amounts:',
      parties_identified: 'Parties Identified:',
      extracted_text: 'Extracted Text Content',
      evidence_checklist_title: 'Case Evidence Readiness Checklist',
      timeline_title: 'Chronological Timeline of Dispute Events',
      timeline_desc: 'Indian courts and DLSA mediators require a clear chronological sequence of events to establish facts and timelines.',
      add_custom_event: 'Add Custom Event',
      summary_title: 'Factual Case Brief & Evidence Summary',
      copy: 'Copy',
      copied: 'Copied',
      print: 'Print',
      download_brief: 'Download Brief (.txt)',
      how_to_use_brief: 'You can carry this printed brief directly to your local District Legal Services Authority (DLSA) legal aid clinic or advocate. It compiles the dates, monetary claims, attached evidence, and statutory grounds in standard legal convention.',
      notice_title: 'Generate Official Legal Notice',
      notice_desc: 'Statutory format before approaching consumer forum or civil court.',
      notice_type: 'Notice Type:',
      formatted_preview: 'Formatted Notice Preview',
      download_draft: 'Download Draft'
    },
    find_help: {
      badge: 'Pan-India Legal Assistance Directory',
      title: 'Find Verified Official Legal Help',
      desc: 'Connect directly with your nearest District Legal Services Authority (DLSA), official government helplines, and access free legal aid guaranteed by the Constitution of India.',
      check_eligibility_btn: 'Check Free Legal Aid Eligibility (Section 12 LSA Act)',
      helplines_title: 'Official National Emergency & Legal Helplines',
      select_state: 'Select State / UT:',
      search_district_pin: 'Search District, Court, or PIN Code:',
      filter_authority: 'Filter Authority:',
      all_authorities: 'All Authorities',
      free_legal_aid: 'Free Legal Aid',
      official_website: 'Official Website',
      apply_online: 'Apply Online',
      no_authorities_found: 'No authorities found for this location',
      eligibility_modal_title: 'Free Legal Aid Eligibility Assessment',
      eligibility_modal_desc: 'Under Section 12 of the Legal Services Authorities Act, 1987, the Indian Constitution guarantees 100% free legal aid (including advocate fees, court fees, and drafting costs). Check any of the categories that apply to you:',
      qualify_free_aid: 'You Qualify for 100% Free Legal Aid!',
      qualify_free_aid_desc: 'You are legally entitled to a free advocate assigned by your District Legal Services Authority (DLSA). You will not be charged any advocate fee, court fee, or typing charges.',
      close_btn: 'Close Assessment'
    },
    dashboard: {
      citizen_portal: 'Citizen Legal Portal',
      welcome_back: 'Welcome back',
      welcome_desc: 'Track your legal disputes, organize documentary evidence for DLSA counsel, and review your actionable milestones.',
      new_ai_btn: 'New AI Consultation',
      new_ws_btn: 'New Workspace',
      stat_disputes: 'Active Disputes',
      stat_docs: 'Documents Preserved',
      stat_timeline: 'Timeline Milestones',
      stat_aid_status: 'Free Legal Aid Status',
      active_workspaces: 'Active Case Preparation Workspaces',
      saved_guides: 'Saved Legal Guides',
      personal_tasks: 'Actionable Tasks & Deadlines',
      add_task_btn: '+ Add Personal Task',
      nearest_dlsa: 'Your Nearest DLSA Authority',
      view_contact_btn: 'View Contact & Directions'
    },
    about: {
      badge: 'Independent Civic Legal-Tech Innovation',
      title: 'Demystifying the Indian Legal Landscape for Every Citizen',
      desc: 'NyayaMitra (न्यायमित्र — "Friend of Justice") was created to ensure that lack of legal knowledge or expensive counsel never prevents an ordinary Indian student, tenant, employee, or citizen from defending their rights.',
      p1_title: 'Citizen-First Simplicity',
      p1_desc: 'Statutes, court rules, and procedural codes are translated into clear, step-by-step guidance without dense legal jargon.',
      p2_title: 'Complements NALSA & Tele-Law',
      p2_desc: 'We work hand-in-hand with India’s legal aid ecosystem. We prepare the client’s evidence and case summary so government advocates can file effective pleadings.',
      p3_title: 'Zero Hallucination Grounding',
      p3_desc: 'Our AI assistants and libraries strictly cite verified Indian statutes (BNS 2023, CPA 2019, IT Act 2000, Model Tenancy Act) with official portal links.',
      ethics_title: 'Ethical Framework & Bar Council of India Compliance',
      ethics_desc: 'Under Rule 36 of Section IV, Chapter II, Part VI of the Bar Council of India Rules, advocates are prohibited from soliciting work or advertising their services. NyayaMitra strictly abides by these norms.',
      contact_title: 'Get In Touch',
      contact_desc: 'Have feedback on a legal guide, want to report an outdated statutory citation, or suggest an official helpline? Reach out to our research and tech team.',
      send_msg_title: 'Send Us A Message',
      your_name: 'Your Name',
      email: 'Email Address',
      subject: 'Subject',
      message: 'Message Details',
      submit_btn: 'Submit Feedback',
      thank_you_title: 'Thank You for Your Feedback!',
      thank_you_desc: 'Our legal research team will review your submission and respond within 24-48 hours.',
      send_another_btn: 'Send Another Message'
    },
    auth: {
      signin_title: 'Sign In to NyayaMitra',
      signup_title: 'Create Citizen Account',
      reset_title: 'Reset Your Password',
      signin_desc: 'Access your private case workspaces and organized evidence.',
      signup_desc: 'Secure, encrypted legal rights navigation companion.',
      reset_desc: 'Enter your email to receive recovery instructions.',
      demo_profiles: 'One-Click Quick Evaluation Profiles:',
      tenant: 'Tenant',
      student: 'Student',
      employee: 'Employee',
      full_name: 'Full Name',
      email: 'Email Address',
      password: 'Password',
      forgot_password: 'Forgot?',
      primary_profile: 'Primary Profile',
      city: 'City',
      signin_btn: 'Sign In to Workspace',
      signup_btn: 'Create Free Account',
      reset_btn: 'Send Reset Link',
      no_account: "Don't have an account yet?",
      have_account: 'Already registered?'
    },
    footer: {
      tagline: 'NyayaMitra — Understand Your Rights. Know Your Next Step.',
      desc: 'An AI-powered legal rights navigation and case-preparation platform designed for Indian students, tenants, employees, and citizens. We make complex laws understandable, help you organize evidence, and connect you with official legal aid authorities.',
      independent: 'Independent Civic Legal-Tech Initiative • Built for India',
      features_title: 'Platform Features',
      portals_title: 'Official Portals',
      helplines_title: 'National Helplines',
      disclaimer_title: 'Statutory Transparency & Legal Disclaimer:',
      disclaimer_text: 'NyayaMitra is an educational, technological platform designed to enhance legal literacy, organize documentary evidence, and assist citizens in preparing factual case summaries. NyayaMitra is not a law firm, does not engage in the practice of law, and is not a substitute for the counsel of a licensed advocate enrolled with the Bar Council of India. NyayaMitra does not solicit legal business or advertise in contravention of Rule 36 of the Bar Council of India Rules. For legal representation in courts or official mediation, citizens are directed to certified advocates or the District Legal Services Authorities (DLSA) under the Legal Services Authorities Act, 1987.',
      rights_reserved: 'All rights reserved. Made for Indian Citizens.'
    }
  },
  hi: {
    nav: {
      logo_tagline: 'आपका कानूनी अधिकार साथी',
      home: 'होम',
      ai_assistant: 'एआई कानूनी सहायक',
      know_rights: 'अपने अधिकार जानें',
      doc_assistant: 'दस्तावेज़ सहायक',
      find_help: 'कानूनी सहायता खोजें',
      dashboard: 'मेरा डैशबोर्ड',
      about: 'हमारे बारे में',
      get_help_cta: 'कानूनी सहायता प्राप्त करें',
      login_signup: 'लॉगिन / साइन अप',
      sign_out: 'साइन आउट'
    },
    disclaimer: {
      banner_bold: 'महत्वपूर्ण कानूनी अस्वीकरण:',
      banner_text: 'न्यायमित्र सामान्य कानूनी जागरूकता और साक्ष्य आयोजन उपकरण प्रदान करता है। यह कोई लॉ फर्म नहीं है और आधिकारिक संस्थाओं जैसे पूरक के रूप में कार्य करता है',
      nalsa_bold: 'नालसा (NALSA)'
    },
    helplines: {
      banner_title: '24x7 आधिकारिक भारतीय हेल्पलाइन:',
      nalsa: 'नालसा निःशुल्क कानूनी सहायता',
      cyber: 'साइबर वित्तीय धोखाधड़ी',
      consumer: 'राष्ट्रीय उपभोक्ता हेल्पलाइन',
      women: 'महिला संकट हेल्पलाइन'
    },
    home: {
      hero_badge: 'भारत के लिए एआई-संचालित कानूनी अधिकार मंच',
      hero_title_1: 'अपने अधिकार जानें।',
      hero_title_2: 'सही कानूनी कदम उठाएं।',
      hero_desc: 'कानूनी सहायता जटिल नहीं होनी चाहिए। अपने अधिकारों को समझें, अपने साक्ष्य तैयार करें और सही आधिकारिक सहायता प्राप्त करें — सब कुछ एक स्थान पर।',
      hero_cta_ai: 'एआई कानूनी सहायक से पूछें',
      hero_cta_rights: 'अपने अधिकार जानें',
      trust_verified: 'सत्यापित भारतीय कानून',
      trust_free: '100% निःशुल्क और निजी',
      trust_nalsa: 'नालसा (NALSA) का पूरक',
      mockup_title: 'न्यायमित्र एआई कानूनी सहायक',
      mockup_live: 'सक्रिय सत्र',
      mockup_user_msg: 'मेरे मकान मालिक ने पेंटिंग का बहाना बनाकर मेरी ₹1,50,000 की सिक्योरिटी डिपॉजिट वापस करने से मना कर दिया है।',
      mockup_tag: 'किरायेदार और आवास अधिकार',
      mockup_understanding: 'आपकी स्थिति का विश्लेषण:',
      mockup_desc: 'मॉडल किरायेदारी अधिनियम के अनुसार, सामान्य टूट-फूट या पेंटिंग के नाम पर मकान मालिक बिना पूर्व लिखित सहमति के डिपॉजिट नहीं काट सकता।',
      mockup_provisions: 'लागू कानूनी धाराएं:',
      mockup_prov1: '• मॉडल किरायेदारी अधिनियम धारा 11 (अधिकतम 2 महीने का डिपॉजिट एवं 30 दिनों में वापसी)',
      mockup_prov2: '• संपत्ति हस्तांतरण अधिनियम धारा 108 (रहने योग्य मानक)',
      mockup_checklist_ready: 'साक्ष्य चेकलिस्ट तैयार है',
      mockup_full_brief: 'पूरा कानूनी विश्लेषण देखें',
      mockup_prompt_pill: '15 दिनों का कानूनी नोटिस तैयार करें →',
      mockup_placeholder: 'अपनी कानूनी समस्या सरल हिंदी में लिखें...',
      services_badge: 'प्रमुख समाधान',
      services_title: 'न्यायमित्र आपकी कैसे मदद करता है',
      services_desc: 'अपनी कानूनी स्थिति को समझने और व्यावहारिक कदम उठाने के लिए एक सेवा चुनें।',
      s1_title: '1. अपनी कानूनी समस्या समझें',
      s1_desc: 'अपनी समस्या को सरल भाषा में बताएं। हमारा एआई प्रासंगिक भारतीय कानूनों और उपायों की पहचान करता है।',
      s1_btn: 'एआई सहायक से पूछें',
      s2_title: '2. अपने दस्तावेज़ और साक्ष्य तैयार करें',
      s2_desc: 'एग्रीमेंट और रसीदें अपलोड करें। कालानुक्रमिक समयरेखा और कानूनी नोटिस प्रारूप तैयार करें।',
      s2_btn: 'दस्तावेज़ कार्यक्षेत्र खोलें',
      s3_title: '3. अपने कानूनी अधिकार जानें',
      s3_desc: 'किरायेदारी, उपभोक्ता धोखाधड़ी, छात्र फीस वापसी और नौकरी अधिकारों के हमारे सत्यापित पुस्तकालय को पढ़ें।',
      s3_btn: 'ज्ञानकोष देखें',
      s4_title: '4. आधिकारिक कानूनी सहायता पाएं',
      s4_desc: 'अपने नजदीकी जिला विधिक सेवा प्राधिकरण (DLSA) को खोजें और निःशुल्क कानूनी सहायता पात्रता की जांच करें।',
      s4_btn: 'नजदीकी डीएलएसए खोजें',
      how_badge: 'सरल और स्पष्ट प्रक्रिया',
      how_title: 'न्यायमित्र कैसे कार्य करता है',
      how_desc: 'चार सरल चरणों में एक सामान्य शिकायत से आधिकारिक कानूनी प्रतिनिधित्व तक।',
      step1_title: 'अपनी समस्या का वर्णन करें',
      step1_desc: 'बिना किसी जटिल कानूनी धारा या शब्दावली के अपनी समस्या को सरल शब्दों में लिखें या बोलें।',
      step2_title: 'सरल प्रश्नों के उत्तर दें',
      step2_desc: 'मार्गदर्शित प्रश्नों के माध्यम से महत्वपूर्ण तथ्यों (तिथियां, धनराशि, एग्रीमेंट, संदेश) को स्पष्ट करें।',
      step3_title: 'व्यक्तिगत कानूनी सलाह पाएं',
      step3_desc: 'अपने अधिकारों, लागू धाराओं (BNS, CPA, IT Act) और समय सीमाओं का व्यवस्थित विवरण प्राप्त करें।',
      step4_title: 'केस तैयार करें और सहायता पाएं',
      step4_desc: 'दस्तावेज़ संगठित करें, कानूनी नोटिस बनाएं और अपने स्थानीय डीएलएसए विधिक सेवा वकील से जुड़ें।',
      step_try_btn: 'अपनी समस्या के साथ अभी आज़माएं',
      topics_badge: 'सत्यापित कानूनी ज्ञानकोष',
      topics_title: 'लोकप्रिय कानूनी विषय',
      topics_desc: 'वास्तविक जीवन की स्थितियों, कानूनी धाराओं और उपायों के साथ सरल भाषा में कानूनी जागरूकता।',
      view_all_topics: 'सभी विषय देखें',
      read_rights: 'अधिकार और उपाय पढ़ें',
      why_badge: 'आम नागरिकों के लिए निर्मित',
      why_title: 'भारतीय नागरिक न्यायमित्र को क्यों चुनते हैं',
      why_desc: 'पारंपरिक कानूनी प्रणालियां जटिल, महंगी और दुर्गम लग सकती हैं। न्यायमित्र नागरिक समस्याओं और न्याय के बीच की दूरी को मिटाता है।',
      why_learn_more: 'हमारे मिशन और नैतिक सिद्धांतों के बारे में जानें',
      why_simple_title: 'सरल और स्पष्ट भाषा',
      why_simple_desc: 'कठिन कानूनी भाषा के स्थान पर आसान व्याख्याएं। जानें कि कानूनों का व्यावहारिक जीवन में क्या अर्थ है।',
      why_ai_title: 'एआई-संचालित स्पष्टता',
      why_ai_desc: 'प्रमुख तथ्यों को अलग करता है और BNS, CPA एवं IT अधिनियम से प्रासंगिक धाराओं का मिलान करता है।',
      why_multi_title: 'बहुभाषी पहुंच',
      why_multi_desc: 'क्षेत्रीय समावेशिता के लिए अंग्रेजी, हिन्दी, ಕನ್ನಡ (कन्नड़) और ਪੰਜਾਬੀ (पंजाबी) में उपलब्ध।',
      why_doc_title: 'साक्ष्य और दस्तावेज़ संगठन',
      why_doc_desc: 'स्क्रीनशॉट, एग्रीमेंट और बैंक रसीदों को कालानुक्रमिक समयरेखा और औपचारिक केस सारांश में बदलें।',
      eligibility_title: 'क्या आप निःशुल्क सरकारी कानूनी सहायता के पात्र हैं?',
      eligibility_desc: 'विधिक सेवा प्राधिकरण अधिनियम, 1987 की धारा 12 के तहत सभी महिलाएं, बच्चे, दिव्यांग और कम आय वाले नागरिक नालसा और डीएलएसए के माध्यम से 100% मुफ्त कानूनी सहायता के हकदार हैं।',
      eligibility_btn: 'अपनी पात्रता अभी जांचें'
    },
    ai_assistant: {
      notice_banner: 'सत्यापित भारतीय कानूनों (BNS, CPA, IT Act) के तहत सामान्य कानूनी जागरूकता प्रदान करता है। वकील का विकल्प नहीं है।',
      language_label: 'भाषा:',
      new_chat: 'नई बातचीत',
      frequently_asked: 'अक्सर पूछी जाने वाली समस्याएं',
      past_consultations: 'पिछली कानूनी बातचीत',
      clear_chat: 'चैट साफ करें',
      export_brief: 'कानूनी सारांश डाउनलोड करें',
      input_placeholder: 'अपनी कानूनी समस्या सरल भाषा में यहाँ लिखें (जैसे: मकान मालिक ने ₹1,50,000 डिपॉजिट रोक लिया है)...',
      press_enter: 'भेजने के लिए Enter दबाएं, नई पंक्ति के लिए Shift + Enter',
      confidential: 'गोपनीय और सुरक्षित',
      voice_btn: 'बोलें',
      create_workspace_btn: 'केस कार्यक्षेत्र बनाएं',
      analyzing_statutes: 'भारतीय कानूनों के तहत समस्या का विश्लेषण हो रहा है...',
      checking_codes: 'भारतीय न्याय संहिता, उपभोक्ता संरक्षण और राज्य कानूनों की जांच जारी है।',
      s1_title: '1. आपकी समस्या का विश्लेषण',
      s2_title: '2. आपके संभावित कानूनी अधिकार',
      s3_title: '3. संबंधित कानून और आधिकारिक स्रोत',
      s4_title: '4. अनुशंसित अगले कदम',
      s5_title: '5. आवश्यक दस्तावेज़ और साक्ष्य चेकलिस्ट',
      s6_title: '6. आपको आधिकारिक सहायता कहाँ मिल सकती है',
      suggested_followups: 'सुझाए गए अनुवर्ती प्रश्न:'
    },
    know_rights: {
      badge: 'सत्यापित भारतीय कानूनी जागरूकता पुस्तकालय',
      title: 'सरल भाषा में अपने अधिकार जानें',
      desc: 'भारतीय कानूनी शोधकर्ताओं द्वारा सत्यापित वैधानिक प्रावधान, वास्तविक परिस्थितियां, चरणबद्ध कार्ययोजना और आधिकारिक सरकारी पोर्टल।',
      search_placeholder: 'विषय, कानून, धारा से खोजें (उदा: मॉडल किरायेदारी, धारा 66D, ई-दाखिल, फीस रिफंड, POSH)...',
      all_categories: 'सभी श्रेणियां',
      tenant: 'किरायेदार अधिकार',
      consumer: 'उपभोक्ता अधिकार',
      cybercrime: 'साइबर अपराध एवं ऑनलाइन धोखाधड़ी',
      student: 'विद्यार्थी अधिकार',
      employment: 'रोजगार एवं श्रम अधिकार',
      women: 'महिला अधिकार',
      fundamental: 'मौलिक अधिकार',
      family: 'पारिवारिक एवं संपत्ति अधिकार',
      explore_guide: 'मार्गदर्शिका पढ़ें',
      statutory_grounds: 'वैधानिक आधार:',
      overview_title: 'अवलोकन एवं कानूनी स्थिति',
      scenarios_title: 'सामान्य वास्तविक परिस्थितियां',
      provisions_title: 'प्रासंगिक कानूनी धाराएं एवं प्रावधान',
      action_title: 'चरणबद्ध कार्ययोजना',
      evidence_title: 'सुरक्षित रखने योग्य साक्ष्य एवं दस्तावेज़',
      ask_ai_btn: 'इस विषय पर एआई से पूछें',
      official_source: 'आधिकारिक स्रोत:'
    },
    document_assistant: {
      active_workspace: 'सक्रिय केस कार्यक्षेत्र',
      switch_workspace: 'कार्यक्षेत्र बदलें',
      new_case_btn: 'नया केस',
      tab_docs: 'दस्तावेज़ एवं ओसीआर',
      tab_timeline: 'कालानुक्रमिक समयरेखा',
      tab_summary: 'केस सारांश',
      tab_notices: 'कानूनी नोटिस प्रारूप',
      upload_title: 'साक्ष्य एवं अनुबंध अपलोड करें',
      upload_desc: 'PDF, DOCX, PNG, JPG फाइलें अपलोड करें। ओसीआर द्वारा तिथियां और धनराशि स्वतः निकाली जाएंगी।',
      doc_type: 'दस्तावेज़ का प्रकार:',
      select_file_btn: 'अपलोड करने के लिए फाइल चुनें',
      extracting_ocr: 'ओसीआर विश्लेषण जारी है...',
      preserved_docs: 'सुरक्षित दस्तावेज़',
      ocr_inspector: 'ओसीआर इंटेलिजेंस विश्लेषक',
      extracted_entities: 'पहचाने गए तथ्य एवं विवरण',
      dates_detected: 'पहचानी गई तिथियां:',
      monetary_amounts: 'पहचानी गई धनराशि:',
      parties_identified: 'संबंधित पक्ष:',
      extracted_text: 'निकाली गई पाठ सामग्री',
      evidence_checklist_title: 'केस साक्ष्य तत्परता चेकलिस्ट',
      timeline_title: 'विवाद की घटनाओं की कालानुक्रमिक समयरेखा',
      timeline_desc: 'अदालतों और मध्यस्थों के समक्ष मामले को सिद्ध करने के लिए घटनाओं की सटीक समयरेखा आवश्यक है।',
      add_custom_event: 'नई घटना जोड़ें',
      summary_title: 'तथ्यात्मक केस संक्षिप्त विवरण एवं साक्ष्य सारांश',
      copy: 'कॉपी करें',
      copied: 'कॉपी हो गया',
      print: 'प्रिंट करें',
      download_brief: 'सारांश डाउनलोड करें (.txt)',
      how_to_use_brief: 'आप इस प्रिंटेड सारांश को सीधे अपने नजदीकी जिला विधिक सेवा प्राधिकरण (डीएलएसए) या वकील के पास ले जा सकते हैं।',
      notice_title: 'आधिकारिक कानूनी नोटिस तैयार करें',
      notice_desc: 'उपभोक्ता फोरम या अदालत जाने से पूर्व अनिवार्य पूर्व-मुकदमा कानूनी नोटिस प्रारूप।',
      notice_type: 'नोटिस का प्रकार:',
      formatted_preview: 'तैयार कानूनी नोटिस पूर्वावलोकन',
      download_draft: 'प्रारूप डाउनलोड करें'
    },
    find_help: {
      badge: 'अखिल भारतीय कानूनी सहायता निर्देशिका',
      title: 'सत्यापित आधिकारिक कानूनी सहायता खोजें',
      desc: 'अपने नजदीकी जिला विधिक सेवा प्राधिकरण (डीएलएसए), आधिकारिक सरकारी हेल्पलाइन से जुड़ें और संविधान द्वारा प्रदत्त निःशुल्क कानूनी सहायता प्राप्त करें।',
      check_eligibility_btn: 'निःशुल्क कानूनी सहायता पात्रता जांचें (धारा 12 एलएसए अधिनियम)',
      helplines_title: 'आधिकारिक राष्ट्रीय आपातकालीन एवं कानूनी हेल्पलाइन',
      select_state: 'राज्य / केंद्र शासित प्रदेश चुनें:',
      search_district_pin: 'जिला, अदालत या पिन कोड खोजें:',
      filter_authority: 'प्राधिकरण का प्रकार:',
      all_authorities: 'सभी प्राधिकरण',
      free_legal_aid: 'निःशुल्क कानूनी सहायता',
      official_website: 'आधिकारिक वेबसाइट',
      apply_online: 'ऑनलाइन आवेदन करें',
      no_authorities_found: 'इस स्थान के लिए कोई प्राधिकरण नहीं मिला',
      eligibility_modal_title: 'निःशुल्क कानूनी सहायता पात्रता मूल्यांकन',
      eligibility_modal_desc: 'विधिक सेवा प्राधिकरण अधिनियम, 1987 की धारा 12 के तहत भारतीय संविधान 100% मुफ्त कानूनी सहायता (वकील शुल्क, कोर्ट फीस सहित) की गारंटी देता है। जो श्रेणियां आप पर लागू होती हैं उन्हें चुनें:',
      qualify_free_aid: 'आप 100% निःशुल्क कानूनी सहायता के पात्र हैं!',
      qualify_free_aid_desc: 'आप जिला विधिक सेवा प्राधिकरण (डीएलएसए) द्वारा नियुक्त मुफ्त वकील के कानूनी हकदार हैं। आपसे कोई शुल्क नहीं लिया जाएगा।',
      close_btn: 'मूल्यांकन बंद करें'
    },
    dashboard: {
      citizen_portal: 'नागरिक कानूनी पोर्टल',
      welcome_back: 'वापसी पर स्वागत है',
      welcome_desc: 'अपने कानूनी विवादों पर नज़र रखें, डीएलएसए वकील के लिए दस्तावेजी साक्ष्य व्यवस्थित करें और अपने कार्यों की समीक्षा करें।',
      new_ai_btn: 'नया एआई परामर्श',
      new_ws_btn: 'नया कार्यक्षेत्र',
      stat_disputes: 'सक्रिय विवाद',
      stat_docs: 'सुरक्षित दस्तावेज़',
      stat_timeline: 'समयरेखा घटनाएं',
      stat_aid_status: 'मुफ्त सहायता स्थिति',
      active_workspaces: 'सक्रिय केस तैयारी कार्यक्षेत्र',
      saved_guides: 'सहेजी गई कानूनी मार्गदर्शिकाएं',
      personal_tasks: 'व्यक्तिगत कार्य एवं समय सीमा',
      add_task_btn: '+ नया कार्य जोड़ें',
      nearest_dlsa: 'आपका नजदीकी डीएलएसए कार्यालय',
      view_contact_btn: 'संपर्क एवं पता देखें'
    },
    about: {
      badge: 'स्वतंत्र नागरिक कानूनी-तकनीक नवाचार',
      title: 'हर नागरिक के लिए भारतीय कानूनी व्यवस्था को सुलभ बनाना',
      desc: 'न्यायमित्र की स्थापना यह सुनिश्चित करने के लिए की गई है कि कानूनी ज्ञान की कमी या महंगे वकीलों के अभाव में कोई भी भारतीय छात्र, किरायेदार, कर्मचारी या नागरिक अपने अधिकारों से वंचित न रहे।',
      p1_title: 'नागरिक-प्रथम सरलता',
      p1_desc: 'कानूनों और न्यायालयीन प्रक्रियाओं को बिना किसी कठिन कानूनी शब्दावली के सरल चरणों में समझाया जाता है।',
      p2_title: 'नालसा और टेली-लॉ का पूरक',
      p2_desc: 'हम भारत की विधिक सहायता प्रणाली के साथ मिलकर काम करते हैं ताकि सरकारी वकील मजबूत याचिकाएं दायर कर सकें।',
      p3_title: 'सत्यापित और सटीक धाराएं',
      p3_desc: 'हमारा एआई केवल सत्यापित भारतीय कानूनों (BNS 2023, CPA 2019, IT Act) और आधिकारिक पोर्टलों को उद्धृत करता है।',
      ethics_title: 'नैतिक ढांचा एवं बार काउंसिल ऑफ इंडिया के नियमों का अनुपालन',
      ethics_desc: 'बार काउंसिल ऑफ इंडिया के नियमों के नियम 36 के तहत वकील अपने काम का विज्ञापन नहीं कर सकते। न्यायमित्र इन सभी नियमों का कड़ाई से पालन करता है।',
      contact_title: 'संपर्क करें',
      contact_desc: 'किसी कानूनी गाइड पर प्रतिक्रिया देना चाहते हैं या किसी हेल्पलाइन की जानकारी साझा करना चाहते हैं? हमारी टीम से संपर्क करें।',
      send_msg_title: 'हमें संदेश भेजें',
      your_name: 'आपका नाम',
      email: 'ईमेल पता',
      subject: 'विषय',
      message: 'संदेश का विवरण',
      submit_btn: 'संदेश भेजें',
      thank_you_title: 'आपकी प्रतिक्रिया के लिए धन्यवाद!',
      thank_you_desc: 'हमारी कानूनी शोध टीम आपकी प्रस्तुति की समीक्षा करेगी और 24-48 घंटों के भीतर संपर्क करेगी।',
      send_another_btn: 'दूसरा संदेश भेजें'
    },
    auth: {
      signin_title: 'न्यायमित्र में साइन इन करें',
      signup_title: 'नागरिक खाता बनाएं',
      reset_title: 'अपना पासवर्ड रीसेट करें',
      signin_desc: 'अपने निजी केस कार्यक्षेत्र और साक्ष्यों तक पहुंचें।',
      signup_desc: 'सुरक्षित, एन्क्रिप्टेड कानूनी अधिकार साथी।',
      reset_desc: 'पासवर्ड रीसेट लिंक प्राप्त करने के लिए अपना ईमेल दर्ज करें।',
      demo_profiles: 'एक-क्लिक परीक्षण प्रोफाइल:',
      tenant: 'किरायेदार',
      student: 'विद्यार्थी',
      employee: 'कर्मचारी',
      full_name: 'पूरा नाम',
      email: 'ईमेल पता',
      password: 'पासवर्ड',
      forgot_password: 'भूल गए?',
      primary_profile: 'प्राथमिक भूमिका',
      city: 'शहर',
      signin_btn: 'कार्यक्षेत्र में साइन इन करें',
      signup_btn: 'मुफ्त खाता बनाएं',
      reset_btn: 'रीसेट लिंक भेजें',
      no_account: 'क्या अभी तक कोई खाता नहीं है?',
      have_account: 'पहले से पंजीकृत हैं?'
    },
    footer: {
      tagline: 'न्यायमित्र — अपने अधिकार समझें। सही कदम उठाएं।',
      desc: 'भारतीय छात्रों, किरायेदारों, कर्मचारियों और नागरिकों के लिए डिज़ाइन किया गया एक एआई-संचालित कानूनी अधिकार नेविगेशन और केस-तैयारी मंच। हम जटिल कानूनों को आसान बनाते हैं और आपको आधिकारिक कानूनी सहायता से जोड़ते हैं।',
      independent: 'स्वतंत्र नागरिक लीगल-टेक पहल • भारत के लिए निर्मित',
      features_title: 'मंच की विशेषताएं',
      portals_title: 'आधिकारिक सरकारी पोर्टल',
      helplines_title: 'राष्ट्रीय हेल्पलाइन',
      disclaimer_title: 'वैधानिक पारदर्शिता एवं कानूनी अस्वीकरण:',
      disclaimer_text: 'न्यायमित्र एक शैक्षणिक और तकनीकी मंच है जिसे कानूनी साक्षरता बढ़ाने और नागरिकों को तथ्यात्मक केस सारांश तैयार करने में सहायता करने के लिए बनाया गया है। न्यायमित्र कोई लॉ फर्म नहीं है और न ही यह बार काउंसिल ऑफ इंडिया के साथ पंजीकृत किसी लाइसेंस प्राप्त अधिवक्ता की सलाह का विकल्प है।',
      rights_reserved: 'सर्वाधिकार सुरक्षित। भारतीय नागरिकों के लिए निर्मित।'
    }
  },
  kn: {
    nav: {
      logo_tagline: 'ನಿಮ್ಮ ಕಾನೂನು ಹಕ್ಕುಗಳ ಒಡನಾಡಿ',
      home: 'ಮುಖಪುಟ',
      ai_assistant: 'ಎಐ ಕಾನೂನು ಸಹಾಯಕ',
      know_rights: 'ನಿಮ್ಮ ಹಕ್ಕುಗಳನ್ನು ತಿಳಿಯಿರಿ',
      doc_assistant: 'ದಾಖಲೆ ಸಹಾಯಕ',
      find_help: 'ಕಾನೂನು ನೆರವು ಹುಡುಕಿ',
      dashboard: 'ನನ್ನ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
      about: 'ನಮ್ಮ ಬಗ್ಗೆ',
      get_help_cta: 'ಕಾನೂನು ನೆರವು ಪಡೆಯಿರಿ',
      login_signup: 'ಲಾಗಿನ್ / ಸೈನ್ ಅಪ್',
      sign_out: 'ಸೈನ್ ಔಟ್'
    },
    disclaimer: {
      banner_bold: 'ಪ್ರಮುಖ ಕಾನೂನು ಹಕ್ಕುತ್ಯಾಗ:',
      banner_text: 'ನ್ಯಾಯಮಿತ್ರವು ಸಾಮಾನ್ಯ ಕಾನೂನು ಅರಿವು ಮತ್ತು ಸಾಕ್ಷ್ಯ ಸಂಘಟನಾ ಸಾಧನಗಳನ್ನು ಒದಗಿಸುತ್ತದೆ. ಇದು ಕಾನೂನು ಸಂಸ್ಥೆಯಲ್ಲ ಮತ್ತು ಅಧಿಕೃತ ಸಂಸ್ಥೆಗಳಾದ ಪೂರಕವಾಗಿದೆ',
      nalsa_bold: 'ನಾಲ್ಸಾ (NALSA)'
    },
    helplines: {
      banner_title: '24x7 ಅಧಿಕೃತ ಭಾರತೀಯ ಸಹಾಯವಾಣಿಗಳು:',
      nalsa: 'ನಾಲ್ಸಾ ಉಚಿತ ಕಾನೂನು ನೆರವು',
      cyber: 'ಸೈಬರ್ ಆರ್ಥಿಕ ವಂಚನೆ',
      consumer: 'ರಾಷ್ಟ್ರೀಯ ಗ್ರಾಹಕ ಸಹಾಯವಾಣಿ',
      women: 'ಮಹಿಳಾ ಸಹಾಯವಾಣಿ'
    },
    home: {
      hero_badge: 'ಭಾರತಕ್ಕಾಗಿ ಎಐ-ಚಾಲಿತ ಕಾನೂನು ಹಕ್ಕುಗಳ ವೇದಿಕೆ',
      hero_title_1: 'ನಿಮ್ಮ ಹಕ್ಕುಗಳನ್ನು ತಿಳಿಯಿರಿ.',
      hero_title_2: 'ಸರಿಯಾದ ಕ್ರಮ ಕೈಗೊಳ್ಳಿ.',
      hero_desc: 'ಕಾನೂನು ನೆರವು ಸಂಕೀರ್ಣವಾಗಿರಬಾರದು. ನಿಮ್ಮ ಹಕ್ಕುಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಿ, ನಿಮ್ಮ ದಾಖಲೆಗಳನ್ನು ಸಿದ್ಧಪಡಿಸಿ ಮತ್ತು ಸರಿಯಾದ ಅಧಿಕೃತ ನೆರವು ಪಡೆಯಿರಿ — ಎಲ್ಲವೂ ಒಂದೇ ಸ್ಥಳದಲ್ಲಿ.',
      hero_cta_ai: 'ಎಐ ಕಾನೂನು ಸಹಾಯಕವನ್ನು ಬಳಸಿ',
      hero_cta_rights: 'ನಿಮ್ಮ ಹಕ್ಕುಗಳನ್ನು ತಿಳಿಯಿರಿ',
      trust_verified: 'ದೃಢೀಕೃತ ಭಾರತೀಯ ಕಾನೂನುಗಳು',
      trust_free: '100% ಉಚಿತ ಮತ್ತು ಗೌಪ್ಯ',
      trust_nalsa: 'ನಾಲ್ಸಾ (NALSA) ಜೊತೆ ಪೂರಕ',
      mockup_title: 'ನ್ಯಾಯಮಿತ್ರ ಎಐ ಸಹಾಯಕ',
      mockup_live: 'ಲೈವ್ ಸೆಷನ್',
      mockup_user_msg: 'ನನ್ನ ಜಮೀನುದಾರನು ಪೇಂಟಿಂಗ್ ನೆಪ ಹೇಳಿ ನನ್ನ ₹1,50,000 ಡೆಪಾಸಿಟ್ ಮರುಪಾವತಿಸಲು ನಿರಾಕರಿಸುತ್ತಿದ್ದಾನೆ.',
      mockup_tag: 'ಬಾಡಿಗೆದಾರರ ಹಕ್ಕುಗಳು',
      mockup_understanding: 'ನಿಮ್ಮ ಪರಿಸ್ಥಿತಿಯ ವಿಶ್ಲೇಷಣೆ:',
      mockup_desc: 'ಮಾದರಿ ಬಾಡಿಗೆ ಕಾಯ್ದೆಯ ಪ್ರಕಾರ, ಮುಂಗಡ ಒಪ್ಪಂದವಿಲ್ಲದೆ ಸಾಮಾನ್ಯ ಸವೆತ ಅಥವಾ ಪೇಂಟಿಂಗ್ ಕಾರಣಕ್ಕೆ ಜಮೀನುದಾರನು ಸೆಕ್ಯೂರಿಟಿ ಡೆಪಾಸಿಟ್ ಕಡಿತಗೊಳಿಸುವಂತಿಲ್ಲ.',
      mockup_provisions: 'ಅನ್ವಯವಾಗುವ ಕಾನೂನು ವಿಧಿಗಳು:',
      mockup_prov1: '• ಮಾದರಿ ಬಾಡಿಗೆ ಕಾಯ್ದೆ ಸೆಕ್ಷನ್ 11 (ಗರಿಷ್ಠ 2 ತಿಂಗಳ ಡೆಪಾಸಿಟ್ ಮತ್ತು 30 ದಿನಗಳಲ್ಲಿ ಮರುಪಾವತಿ)',
      mockup_prov2: '• ಆಸ್ತಿ ವರ್ಗಾವಣೆ ಕಾಯ್ದೆ ಸೆಕ್ಷನ್ 108',
      mockup_checklist_ready: 'ಸಾಕ್ಷ್ಯ ಪರಿಶೀಲನಾ ಪಟ್ಟಿ ಸಿದ್ಧವಾಗಿದೆ',
      mockup_full_brief: 'ಸಂಪೂರ್ಣ ವಿವರ ನೋಡಿ',
      mockup_prompt_pill: '15 ದಿನಗಳ ಲೀಗಲ್ ನೋಟಿಸ್ ಸಿದ್ಧಪಡಿಸಿ →',
      mockup_placeholder: 'ನಿಮ್ಮ ಸಮಸ್ಯೆಯನ್ನು ಸರಳವಾಗಿ ಕನ್ನಡದಲ್ಲಿ ಬರೆಯಿರಿ...',
      services_badge: 'ಪ್ರಮುಖ ಪರಿಹಾರಗಳು',
      services_title: 'ನ್ಯಾಯಮಿತ್ರ ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ',
      services_desc: 'ನಿಮ್ಮ ಕಾನೂನು ಹಕ್ಕುಗಳನ್ನು ತಿಳಿಯಲು ಮತ್ತು ಕ್ರಮ ಕೈಗೊಳ್ಳಲು ಸೇವೆಯನ್ನು ಆರಿಸಿ.',
      s1_title: '1. ನನ್ನ ಕಾನೂನು ಸಮಸ್ಯೆಯನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಿ',
      s1_desc: 'ನಿಮ್ಮ ಸಮಸ್ಯೆಯನ್ನು ಸರಳ ಭಾಷೆಯಲ್ಲಿ ವಿವರಿಸಿ. ನಮ್ಮ ಎಐ ಅನ್ವಯವಾಗುವ ಭಾರತೀಯ ಕಾನೂನುಗಳನ್ನು ಗುರುತಿಸುತ್ತದೆ.',
      s1_btn: 'ಎಐ ಸಹಾಯಕನನ್ನು ಕೇಳಿ',
      s2_title: '2. ನನ್ನ ದಾಖಲೆಗಳನ್ನು ಸಿದ್ಧಪಡಿಸಿ',
      s2_desc: 'ಒಪ್ಪಂದಗಳು ಮತ್ತು ರಸೀದಿಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ. ಕಾಲಾನುಕ್ರಮದ ಟೈಮ್‌ಲೈನ್ ಮತ್ತು ನೋಟಿಸ್ ಡ್ರಾಫ್ಟ್‌ಗಳನ್ನು ರಚಿಸಿ.',
      s2_btn: 'ದಾಖಲೆಗಳ ಕಾರ್ಯಕ್ಷೇತ್ರ ತೆರೆಯಿರಿ',
      s3_title: '3. ನನ್ನ ಹಕ್ಕುಗಳನ್ನು ತಿಳಿಯಿರಿ',
      s3_desc: 'ಬಾಡಿಗೆ, ಸೈಬರ್ ವಂಚನೆ, ವಿದ್ಯಾರ್ಥಿ ಶುಲ್ಕ ಮರುಪಾವತಿ ಮತ್ತು ನೌಕರರ ಹಕ್ಕುಗಳ ಗ್ರಂಥಾಲಯವನ್ನು ಅನ್ವೇಷಿಸಿ.',
      s3_btn: 'ಜ್ಞಾನಕೋಶ ಅನ್ವೇಷಿಸಿ',
      s4_title: '4. ಅಧಿಕೃತ ಕಾನೂನು ನೆರವು ಪಡೆಯಿರಿ',
      s4_desc: 'ನಿಮ್ಮ ಹತ್ತಿರದ ಜಿಲ್ಲಾ ಕಾನೂನು ಸೇವೆಗಳ ಪ್ರಾಧಿಕಾರವನ್ನು (DLSA) ಹುಡುಕಿ ಮತ್ತು ಉಚಿತ ನೆರವು ಪರಿಶೀಲಿಸಿ.',
      s4_btn: 'ಹತ್ತಿರದ ಡಿಎಲ್‌ಎಸ್‌ಎ ಹುಡುಕಿ',
      how_badge: 'ಸರಳ ಪ್ರಕ್ರಿಯೆ',
      how_title: 'ನ್ಯಾಯಮಿತ್ರ ಹೇಗೆ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ',
      how_desc: 'ನಾಲ್ಕು ಸರಳ ಹಂತಗಳಲ್ಲಿ ಸಾಮಾನ್ಯ ದೂರಿನಿಂದ ಅಧಿಕೃತ ಕಾನೂನು ದಾಖಲಾತಿಯವರೆಗೆ.',
      step1_title: 'ನಿಮ್ಮ ಸಮಸ್ಯೆಯನ್ನು ವಿವರಿಸಿ',
      step1_desc: 'ಕಾನೂನು ಕಲಮುಗಳ ತಲೆಬಿಸಿಯಿಲ್ಲದೆ ಸರಳ ಮಾತುಗಳಲ್ಲಿ ನಿಮ್ಮ ಸಮಸ್ಯೆಯನ್ನು ಟೈಪ್ ಮಾಡಿ ಅಥವಾ ಮಾತನಾಡಿ.',
      step2_title: 'ಸರಳ ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಿಸಿ',
      step2_desc: 'ಪ್ರಮುಖ ಸತ್ಯಾಂಶಗಳನ್ನು (ದಿನಾಂಕ, ಮೊತ್ತ, ಒಪ್ಪಂದಗಳು, ಸಂದೇಶಗಳು) ಸ್ಪಷ್ಟಪಡಿಸಿ.',
      step3_title: 'ವೈಯಕ್ತಿಕ ಕಾನೂನು ಮಾರ್ಗದರ್ಶನ ಪಡೆಯಿರಿ',
      step3_desc: 'ನಿಮ್ಮ ಹಕ್ಕುಗಳು, ಕಾನೂನು ವಿಧಿಗಳು ಮತ್ತು ಮುಂದಿನ ಕ್ರಮಗಳ ವಿವರವಾದ ಪಟ್ಟಿಯನ್ನು ಪಡೆಯಿರಿ.',
      step4_title: 'ಕೇಸ್ ಸಿದ್ಧಪಡಿಸಿ ನೆರವು ಪಡೆಯಿರಿ',
      step4_desc: 'ಸಾಕ್ಷ್ಯಗಳನ್ನು ಸಂಘಟಿಸಿ, ನೋಟಿಸ್ ರಚಿಸಿ ಮತ್ತು ನಿಮ್ಮ ಸ್ಥಳೀಯ ಡಿಎಲ್‌ಎಸ್‌ಎ ವಕೀಲರನ್ನು ಸಂಪರ್ಕಿಸಿ.',
      step_try_btn: 'ಈಗಲೇ ಪರೀಕ್ಷಿಸಿ',
      topics_badge: 'ದೃಢೀಕೃತ ಕಾನೂನು ಜ್ಞಾನಕೋಶ',
      topics_title: 'ಜನಪ್ರಿಯ ಕಾನೂನು ವಿಷಯಗಳು',
      topics_desc: 'ನೈಜ ಸಂದರ್ಭಗಳು, ಕಾನೂನು ವಿಧಿಗಳು ಮತ್ತು ಪರಿಹಾರಗಳೊಂದಿಗೆ ಸರಳ ಕಾನೂನು ಅರಿವು.',
      view_all_topics: 'ಎಲ್ಲಾ ವಿಷಯಗಳನ್ನು ನೋಡಿ',
      read_rights: 'ಹಕ್ಕುಗಳನ್ನು ಓದಿ',
      why_badge: 'ಸಾಮಾನ್ಯ ನಾಗರಿಕರಿಗಾಗಿ ನಿರ್ಮಿಸಲಾಗಿದೆ',
      why_title: 'ಭಾರತೀಯ ನಾಗರಿಕರು ನ್ಯಾಯಮಿತ್ರವನ್ನು ಏಕೆ ಆರಿಸುತ್ತಾರೆ',
      why_desc: 'ಸಾಂಪ್ರದಾಯಿಕ ಕಾನೂನು ವ್ಯವಸ್ಥೆಗಳು ದುಬಾರಿಯಾಗಿರಬಹುದು. ನ್ಯಾಯಮಿತ್ರವು ಸಾಮಾನ್ಯ ಜನರ ಸಮಸ್ಯೆಗಳಿಗೆ ಸಂವಿಧಾನಾತ್ಮಕ ಪರಿಹಾರ ಒದಗಿಸುತ್ತದೆ.',
      why_learn_more: 'ನಮ್ಮ ಧ್ಯೇಯ ಮತ್ತು ನೈತಿಕ ತತ್ವಗಳ ಬಗ್ಗೆ ತಿಳಿಯಿರಿ',
      why_simple_title: 'ಸರಳ ಭಾಷೆ',
      why_simple_desc: 'ಗೊಂದಲಮಯ ಕಾನೂನು ಪದಗಳ ಬದಲಿಗೆ ಸರಳ ವಿವರಣೆಗಳು.',
      why_ai_title: 'ಎಐ-ಚಾಲಿತ ಸ್ಪಷ್ಟತೆ',
      why_ai_desc: 'ಪ್ರಮುಖ ಸತ್ಯಗಳನ್ನು ವಿಶ್ಲೇಷಿಸಿ BNS, CPA ಮತ್ತು IT ಕಾಯ್ದೆಯ ಸೆಕ್ಷನ್‌ಗಳನ್ನು ಹೊಂದಿಸುತ್ತದೆ.',
      why_multi_title: 'ಬಹುಭಾಷಾ ಪ್ರವೇಶ',
      why_multi_desc: 'ಇಂಗ್ಲಿಷ್, ಹಿಂದಿ, ಕನ್ನಡ ಮತ್ತು ಪಂಜಾಬಿ ಭಾಷೆಗಳಲ್ಲಿ ಸುಲಭವಾಗಿ ಲಭ್ಯವಿದೆ.',
      why_doc_title: 'ಸಾಕ್ಷ್ಯ ಸಂಘಟನೆ',
      why_doc_desc: 'ಸ್ಕ್ರೀನ್‌ಶಾಟ್‌ಗಳು ಮತ್ತು ರಸೀದಿಗಳನ್ನು ಕಾಲಾನುಕ್ರಮದ ಟೈಮ್‌ಲೈನ್ ಮತ್ತು ಕೇಸ್ ಸಾರಾಂಶವಾಗಿ ಪರಿವರ್ತಿಸುತ್ತದೆ.',
      eligibility_title: 'ನೀವು ಉಚಿತ ಸರ್ಕಾರಿ ಕಾನೂನು ನೆರವಿಗೆ ಅರ್ಹರೇ?',
      eligibility_desc: 'ಕಾನೂನು ಸೇವೆಗಳ ಪ್ರಾಧಿಕಾರ ಕಾಯ್ದೆ 1987 ರ ಸೆಕ್ಷನ್ 12 ರ ಅಡಿಯಲ್ಲಿ ಎಲ್ಲಾ ಮಹಿಳೆಯರು, ಮಕ್ಕಳು, ವಿಕಲಚೇತನರು ಮತ್ತು ಕಡಿಮೆ ಆದಾಯದ ನಾಗರಿಕರು 100% ಉಚಿತ ಕಾನೂನು ನೆರವಿಗೆ ಅರ್ಹರಾಗಿದ್ದಾರೆ.',
      eligibility_btn: 'ನನ್ನ ಅರ್ಹತೆಯನ್ನು ಈಗಲೇ ಪರೀಕ್ಷಿಸಿ'
    },
    ai_assistant: {
      notice_banner: 'ಭಾರತೀಯ ಕಾನೂನುಗಳ ಅಡಿಯಲ್ಲಿ ಸಾಮಾನ್ಯ ಅರಿವು ನೀಡುತ್ತದೆ. ಇದು ವಕೀಲರಿಗೆ ಬದಲಿಯಾಗಿಲ್ಲ.',
      language_label: 'ಭಾಷೆ:',
      new_chat: 'ಹೊಸ ಸಂಭಾಷಣೆ',
      frequently_asked: 'ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳು',
      past_consultations: 'ಹಿಂದಿನ ಸಮಾಲೋಚನೆಗಳು',
      clear_chat: 'ಚಾಟ್ ತೆರವುಗೊಳಿಸಿ',
      export_brief: 'ಸಾರಾಂಶ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ',
      input_placeholder: 'ನಿಮ್ಮ ಕಾನೂನು ಸಮಸ್ಯೆಯನ್ನು ಇಲ್ಲಿ ಸರಳವಾಗಿ ಬರೆಯಿರಿ (ಉದಾ: ಜಮೀನುದಾರನು ₹1,50,000 ಡೆಪಾಸಿಟ್ ಹಿಡಿದಿಟ್ಟುಕೊಂಡಿದ್ದಾನೆ)...',
      press_enter: 'ಕಳುಹಿಸಲು Enter ಒತ್ತಿರಿ, ಹೊಸ ಸಾಲಿಗೆ Shift + Enter',
      confidential: 'ಗೌಪ್ಯ ಮತ್ತು ಸುರಕ್ಷಿತ',
      voice_btn: 'ಧ್ವನಿ',
      create_workspace_btn: 'ಕೇಸ್ ವರ್ಕ್‌ಸ್ಪೇಸ್ ರಚಿಸಿ',
      analyzing_statutes: 'ಭಾರತೀಯ ಕಾನೂನುಗಳ ಅಡಿಯಲ್ಲಿ ಸಮಸ್ಯೆಯನ್ನು ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ...',
      checking_codes: 'ಭಾರತೀಯ ನ್ಯಾಯ ಸಂಹಿತೆ, ಗ್ರಾಹಕ ಸಂರಕ್ಷಣಾ ಕಾಯ್ದೆ ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ.',
      s1_title: '1. ನಿಮ್ಮ ಸಮಸ್ಯೆಯ ವಿಶ್ಲೇಷಣೆ',
      s2_title: '2. ನಿಮ್ಮ ಸಂಭಾವ್ಯ ಕಾನೂನು ಹಕ್ಕುಗಳು',
      s3_title: '3. ಸಂಬಂಧಿತ ಕಾನೂನುಗಳು ಮತ್ತು ಅಧಿಕೃತ ಮೂಲಗಳು',
      s4_title: '4. ಶಿಫಾರಸು ಮಾಡಿದ ಮುಂದಿನ ಕ್ರಮಗಳು',
      s5_title: '5. ನೀವು ಇಟ್ಟುಕೊಳ್ಳಬೇಕಾದ ದಾಖಲೆಗಳು (ಸಾಕ್ಷ್ಯ ಪರಿಶೀಲನಾ ಪಟ್ಟಿ)',
      s6_title: '6. ಅಧಿಕೃತ ನೆರವು ಎಲ್ಲಿ ಪಡೆಯಬಹುದು',
      suggested_followups: 'ಶಿಫಾರಸು ಮಾಡಿದ ಪ್ರಶ್ನೆಗಳು:'
    },
    know_rights: {
      badge: 'ದೃಢೀಕೃತ ಭಾರತೀಯ ಕಾನೂನು ಜ್ಞಾನಕೋಶ',
      title: 'ಸರಳ ಭಾಷೆಯಲ್ಲಿ ನಿಮ್ಮ ಹಕ್ಕುಗಳನ್ನು ತಿಳಿಯಿರಿ',
      desc: 'ಕಾನೂನು ವಿಧಿಗಳು, ಸಾಮಾನ್ಯ ಉಲ್ಲಂಘನೆಗಳು, ಕ್ರಮ ಕೈಗೊಳ್ಳುವ ಹಂತಗಳು ಮತ್ತು ಅಧಿಕೃತ ಸರ್ಕಾರಿ ಪೋರ್ಟಲ್‌ಗಳು.',
      search_placeholder: 'ವಿಷಯ, ಕಾಯ್ದೆ, ಸೆಕ್ಷನ್ ಮೂಲಕ ಹುಡುಕಿ (ಉದಾ: ಮಾದರಿ ಬಾಡಿಗೆ, ಸೆಕ್ಷನ್ 66D, ಇ-ದಾಖಿಲ್, ಫೀಸ್ ರೀಫಂಡ್)...',
      all_categories: 'ಎಲ್ಲಾ ವರ್ಗಗಳು',
      tenant: 'ಬಾಡಿಗೆದಾರರ ಹಕ್ಕುಗಳು',
      consumer: 'ಗ್ರಾಹಕರ ಹಕ್ಕುಗಳು',
      cybercrime: 'ಸೈಬರ್ ಅಪರಾಧ & ಆನ್‌ಲೈನ್ ವಂಚನೆ',
      student: 'ವಿದ್ಯಾರ್ಥಿ ಹಕ್ಕುಗಳು',
      employment: 'ಉದ್ಯೋಗ ಮತ್ತು ಕಾರ್ಮಿಕ ಹಕ್ಕುಗಳು',
      women: 'ಮಹಿಳಾ ಹಕ್ಕುಗಳು',
      fundamental: 'ಮೂಲಭೂತ ಹಕ್ಕುಗಳು',
      family: 'ಕುಟುಂಬ ಮತ್ತು ಆಸ್ತಿ ಹಕ್ಕುಗಳು',
      explore_guide: 'ಮಾರ್ಗದರ್ಶಿ ಓದಿ',
      statutory_grounds: 'ಕಾನೂನು ಆಧಾರಗಳು:',
      overview_title: 'ಅವಲೋಕನ ಮತ್ತು ಕಾನೂನು ಸ್ಥಿತಿ',
      scenarios_title: 'ಸಾಮಾನ್ಯ ನೈಜ ಸನ್ನಿವೇಶಗಳು',
      provisions_title: 'ಅನ್ವಯವಾಗುವ ಕಾನೂನು ವಿಧಿಗಳು ಮತ್ತು ಕಲಮುಗಳು',
      action_title: 'ಕ್ರಮ ಕೈಗೊಳ್ಳುವ ಹಂತಗಳು',
      evidence_title: 'ಸಂಗ್ರಹಿಸಬೇಕಾದ ಸಾಕ್ಷ್ಯಗಳು ಮತ್ತು ದಾಖಲೆಗಳು',
      ask_ai_btn: 'ಈ ವಿಷಯದ ಬಗ್ಗೆ ಎಐ ಅನ್ನು ಕೇಳಿ',
      official_source: 'ಅಧಿಕೃತ ಮೂಲ:'
    },
    document_assistant: {
      active_workspace: 'ಸಕ್ರಿಯ ಕೇಸ್ ಕಾರ್ಯಕ್ಷೇತ್ರ',
      switch_workspace: 'ಕಾರ್ಯಕ್ಷೇತ್ರ ಬದಲಾಯಿಸಿ',
      new_case_btn: 'ಹೊಸ ಕೇಸ್',
      tab_docs: 'ದಾಖಲೆಗಳು ಮತ್ತು ಒಸಿಆರ್',
      tab_timeline: 'ಕಾಲಾನುಕ್ರಮದ ಟೈಮ್‌ಲೈನ್',
      tab_summary: 'ಕೇಸ್ ಸಾರಾಂಶ',
      tab_notices: 'ಲೀಗಲ್ ನೋಟಿಸ್ ಡ್ರಾಫ್ಟ್‌ಗಳು',
      upload_title: 'ಸಾಕ್ಷ್ಯಗಳು ಮತ್ತು ಒಪ್ಪಂದಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
      upload_desc: 'PDF, DOCX, PNG, JPG ಫೈಲ್‌ಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ. ಒಸಿಆರ್ ಮೂಲಕ ದಿನಾಂಕಗಳು ಮತ್ತು ಮೊತ್ತವನ್ನು ಗುರುತಿಸಲಾಗುತ್ತದೆ.',
      doc_type: 'ದಾಖಲೆಯ ಪ್ರಕಾರ:',
      select_file_btn: 'ಅಪ್‌ಲೋಡ್ ಮಾಡಲು ಫೈಲ್ ಆರಿಸಿ',
      extracting_ocr: 'ಒಸಿಆರ್ ಪ್ರಕ್ರಿಯೆ ನಡೆಯುತ್ತಿದೆ...',
      preserved_docs: 'ಸಂಗ್ರಹಿಸಲಾದ ದಾಖಲೆಗಳು',
      ocr_inspector: 'ಒಸಿಆರ್ ಇಂಟೆಲಿಜೆನ್ಸ್ ತಪಾಸಕ',
      extracted_entities: 'ಗುರುತಿಸಲಾದ ಸತ್ಯಗಳು ಮತ್ತು ವಿವರಗಳು',
      dates_detected: 'ಪತ್ತೆಯಾದ ದಿನಾಂಕಗಳು:',
      monetary_amounts: 'ಪತ್ತೆಯಾದ ಹಣದ ಮೊತ್ತ:',
      parties_identified: 'ಸಂಬಂಧಿಸಿದ ವ್ಯಕ್ತಿಗಳು:',
      extracted_text: 'ಹೊರತೆಗೆಯಲಾದ ಪಠ್ಯ',
      evidence_checklist_title: 'ಕೇಸ್ ಸಾಕ್ಷ್ಯ ಪರಿಶೀಲನಾ ಪಟ್ಟಿ',
      timeline_title: 'ಘಟನೆಗಳ ಕಾಲಾನುಕ್ರಮದ ಟೈಮ್‌ಲೈನ್',
      timeline_desc: 'ನ್ಯಾಯಾಲಯಗಳು ಮತ್ತು ಮಧ್ಯಸ್ಥಗಾರರ ಮುಂದೆ ಸತ್ಯಗಳನ್ನು ಸಾಬೀತುಪಡಿಸಲು ನಿಖರವಾದ ಟೈಮ್‌ಲೈನ್ ಅತ್ಯಗತ್ಯ.',
      add_custom_event: 'ಹೊಸ ಘಟನೆ ಸೇರಿಸಿ',
      summary_title: 'ಕೇಸ್ ಸಾರಾಂಶ ಮತ್ತು ಸಾಕ್ಷ್ಯ ಸಂಕ್ಷಿಪ್ತ ವಿವರಣೆ',
      copy: 'ಕಾಪಿ ಮಾಡಿ',
      copied: 'ಕಾಪಿ ಆಗಿದೆ',
      print: 'ಪ್ರಿಂಟ್ ಮಾಡಿ',
      download_brief: 'ಸಾರಾಂಶ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ (.txt)',
      how_to_use_brief: 'ಈ ಮುದ್ರಿತ ಸಾರಾಂಶವನ್ನು ನಿಮ್ಮ ಹತ್ತಿರದ ಜಿಲ್ಲಾ ಕಾನೂನು ಸೇವೆಗಳ ಪ್ರಾಧಿಕಾರಕ್ಕೆ (ಡಿಎಲ್‌ಎಸ್‌ಎ) ಕೊಂಡೊಯ್ಯಬಹುದು.',
      notice_title: 'ಅಧಿಕೃತ ಲೀಗಲ್ ನೋಟಿಸ್ ರಚಿಸಿ',
      notice_desc: 'ಗ್ರಾಹಕ ವೇದಿಕೆ ಅಥವಾ ನ್ಯಾಯಾಲಯಕ್ಕೆ ಹೋಗುವ ಮುನ್ನ ಕಡ್ಡಾಯ ಪೂರ್ವ-ದಾವಾ ನೋಟಿಸ್.',
      notice_type: 'ನೋಟಿಸ್ ಪ್ರಕಾರ:',
      formatted_preview: 'ಸಿದ್ಧಪಡಿಸಿದ ಲೀಗಲ್ ನೋಟಿಸ್ ಮುನ್ನೋಟ',
      download_draft: 'ಡ್ರಾಫ್ಟ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ'
    },
    find_help: {
      badge: 'ಅಖಿಲ ಭಾರತ ಕಾನೂನು ನೆರವು ನಿರ್ದೇಶಿಕೆ',
      title: 'ದೃಢೀಕೃತ ಅಧಿಕೃತ ಕಾನೂನು ನೆರವು ಹುಡುಕಿ',
      desc: 'ನಿಮ್ಮ ಹತ್ತಿರದ ಜಿಲ್ಲಾ ಕಾನೂನು ಸೇವೆಗಳ ಪ್ರಾಧಿಕಾರ (DLSA), ಅಧಿಕೃತ ಸಹಾಯವಾಣಿಗಳನ್ನು ಸಂಪರ್ಕಿಸಿ ಮತ್ತು ಸಂವಿಧಾನಾತ್ಮಕ ಉಚಿತ ನೆರವು ಪಡೆಯಿರಿ.',
      check_eligibility_btn: 'ಉಚಿತ ಕಾನೂನು ನೆರವು ಅರ್ಹತೆ ಪರಿಶೀಲಿಸಿ (ಸೆಕ್ಷನ್ 12 LSA ಕಾಯ್ದೆ)',
      helplines_title: 'ಅಧಿಕೃತ ರಾಷ್ಟ್ರೀಯ ತುರ್ತು ಮತ್ತು ಕಾನೂನು ಸಹಾಯವಾಣಿಗಳು',
      select_state: 'ರಾಜ್ಯ / ಕೇಂದ್ರಾಡಳಿತ ಪ್ರದೇಶ ಆರಿಸಿ:',
      search_district_pin: 'ಜಿಲ್ಲೆ, ಕೋರ್ಟ್ ಅಥವಾ ಪಿನ್ ಕೋಡ್ ಹುಡುಕಿ:',
      filter_authority: 'ಪ್ರಾಧಿಕಾರದ ಪ್ರಕಾರ:',
      all_authorities: 'ಎಲ್ಲಾ ಪ್ರಾಧಿಕಾರಗಳು',
      free_legal_aid: 'ಉಚಿತ ಕಾನೂನು ನೆರವು',
      official_website: 'ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್',
      apply_online: 'ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ',
      no_authorities_found: 'ಈ ಸ್ಥಳಕ್ಕೆ ಯಾವುದೇ ಪ್ರಾಧಿಕಾರ ಕಂಡುಬಂದಿಲ್ಲ',
      eligibility_modal_title: 'ಉಚಿತ ಕಾನೂನು ನೆರವು ಅರ್ಹತಾ ಮೌಲ್ಯಮಾಪನ',
      eligibility_modal_desc: 'ಕಾನೂನು ಸೇವೆಗಳ ಪ್ರಾಧಿಕಾರ ಕಾಯ್ದೆ 1987 ರ ಸೆಕ್ಷನ್ 12 ರ ಅಡಿಯಲ್ಲಿ ಭಾರತೀಯ ಸಂವಿಧಾನವು 100% ಉಚಿತ ಕಾನೂನು ನೆರವನ್ನು ಖಾತರಿಪಡಿಸುತ್ತದೆ. ನಿಮಗೆ ಅನ್ವಯವಾಗುವ ವರ್ಗಗಳನ್ನು ಆರಿಸಿ:',
      qualify_free_aid: 'ನೀವು 100% ಉಚಿತ ಕಾನೂನು ನೆರವಿಗೆ ಅರ್ಹರಾಗಿದ್ದೀರಿ!',
      qualify_free_aid_desc: 'ಜಿಲ್ಲಾ ಕಾನೂನು ಸೇವೆಗಳ ಪ್ರಾಧಿಕಾರದಿಂದ (ಡಿಎಲ್‌ಎಸ್‌ಎ) ಉಚಿತ ವಕೀಲರನ್ನು ಪಡೆಯಲು ನೀವು ಕಾನೂನುಬದ್ಧವಾಗಿ ಅರ್ಹರಾಗಿದ್ದೀರಿ.',
      close_btn: 'ಮುಚ್ಚಿ'
    },
    dashboard: {
      citizen_portal: 'ನಾಗರಿಕ ಕಾನೂನು ಪೋರ್ಟಲ್',
      welcome_back: 'ಮರಳಿ ಸ್ವಾಗತ',
      welcome_desc: 'ನಿಮ್ಮ ಕಾನೂನು ವಿವಾದಗಳನ್ನು ಗಮನಿಸಿ, ಡಿಎಲ್‌ಎಸ್‌ಎ ವಕೀಲರಿಗಾಗಿ ದಾಖಲೆಗಳನ್ನು ಸಂಘಟಿಸಿ ಮತ್ತು ನಿಮ್ಮ ಮುಂದಿನ ಕಾರ್ಯಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.',
      new_ai_btn: 'ಹೊಸ ಎಐ ಸಮಾಲೋಚನೆ',
      new_ws_btn: 'ಹೊಸ ವರ್ಕ್‌ಸ್ಪೇಸ್',
      stat_disputes: 'ಸಕ್ರಿಯ ವಿವಾದಗಳು',
      stat_docs: 'ಸಂಗ್ರಹಿಸಿದ ದಾಖಲೆಗಳು',
      stat_timeline: 'ಟೈಮ್‌ಲೈನ್ ಮೈಲಿಗಲ್ಲುಗಳು',
      stat_aid_status: 'ಉಚಿತ ನೆರವು ಸ್ಥಿತಿ',
      active_workspaces: 'ಸಕ್ರಿಯ ಕೇಸ್ ಸಿದ್ಧತಾ ವರ್ಕ್‌ಸ್ಪೇಸ್‌ಗಳು',
      saved_guides: 'ಉಳಿಸಿದ ಕಾನೂನು ಮಾರ್ಗದರ್ಶಿಗಳು',
      personal_tasks: 'ಮುಂದಿನ ಕ್ರಮಗಳು ಮತ್ತು ಗಡುವುಗಳು',
      add_task_btn: '+ ಹೊಸ ಕಾರ್ಯ ಸೇರಿಸಿ',
      nearest_dlsa: 'ನಿಮ್ಮ ಹತ್ತಿರದ ಡಿಎಲ್‌ಎಸ್‌ಎ ಪ್ರಾಧಿಕಾರ',
      view_contact_btn: 'ಸಂಪರ್ಕ ಮತ್ತು ವಿಳಾಸ ನೋಡಿ'
    },
    about: {
      badge: 'ಸ್ವತಂತ್ರ ನಾಗರಿಕ ಕಾನೂನು-ತಂತ್ರಜ್ಞಾನ ನಾವೀನ್ಯತೆ',
      title: 'ಪ್ರತಿಯೊಬ್ಬ ನಾಗರಿಕನಿಗೂ ಭಾರತೀಯ ಕಾನೂನನ್ನು ಸುಲಭವಾಗಿಸುವುದು',
      desc: 'ಕಾನೂನು ಜ್ಞಾನದ ಕೊರತೆ ಅಥವಾ ದುಬಾರಿ ವಕೀಲರ ಕೊರತೆಯಿಂದ ಯಾವುದೇ ಭಾರತೀಯ ವಿದ್ಯಾರ್ಥಿ, ಬಾಡಿಗೆದಾರ ಅಥವಾ ನೌಕರನು ಅನ್ಯಾಯಕ್ಕೊಳಗಾಗಬಾರದು ಎಂಬುದು ನ್ಯಾಯಮಿತ್ರದ ಗುರಿ.',
      p1_title: 'ನಾಗರಿಕ-ಮೊದಲು ಸರಳತೆ',
      p1_desc: 'ಕಾನೂನುಗಳನ್ನು ಯಾವುದೇ ಗೊಂದಲವಿಲ್ಲದೆ ಸರಳ ಹಂತಗಳಲ್ಲಿ ವಿವರಿಸಲಾಗುತ್ತದೆ.',
      p2_title: 'ನಾಲ್ಸಾ ಮತ್ತು ಟೆಲಿ-ಲಾ ಜೊತೆ ಪೂರಕ',
      p2_desc: 'ನಾವು ಭಾರತದ ಕಾನೂನು ನೆರವು ವ್ಯವಸ್ಥೆಯೊಂದಿಗೆ ಕೆಲಸ ಮಾಡುತ್ತೇವೆ ಮತ್ತು ಗ್ರಾಹಕರ ಸಾಕ್ಷ್ಯಗಳನ್ನು ಸಿದ್ಧಪಡಿಸುತ್ತೇವೆ.',
      p3_title: 'ದೃಢೀಕೃತ ಮತ್ತು ನಿಖರ ಕಾನೂನುಗಳು',
      p3_desc: 'ನಮ್ಮ ಎಐ ಭಾರತೀಯ ಕಾನೂನುಗಳನ್ನು (BNS 2023, CPA 2019, IT Act) ಮಾತ್ರ ಉಲ್ಲೇಖಿಸುತ್ತದೆ.',
      ethics_title: 'ಬಾರ್ ಕೌನ್ಸಿಲ್ ಆಫ್ ಇಂಡಿಯಾ ನಿಯಮಗಳ ಪಾಲನೆ',
      ethics_desc: 'ಬಾರ್ ಕೌನ್ಸಿಲ್ ಆಫ್ ಇಂಡಿಯಾದ ನಿಯಮ 36 ರ ಅಡಿಯಲ್ಲಿ ವಕೀಲರು ಜಾಹೀರಾತು ನೀಡುವುದನ್ನು ನಿಷೇಧಿಸಲಾಗಿದೆ. ನ್ಯಾಯಮಿತ್ರ ಈ ಎಲ್ಲಾ ನಿಯಮಗಳನ್ನು ಕಟ್ಟುನಿಟ್ಟಾಗಿ ಪಾಲಿಸುತ್ತದೆ.',
      contact_title: 'ಸಂಪರ್ಕಿಸಿ',
      contact_desc: 'ಯಾವುದೇ ಪ್ರತಿಕ್ರಿಯೆ ಅಥವಾ ಸಲಹೆಗಳಿದ್ದರೆ ನಮ್ಮ ತಂಡವನ್ನು ಸಂಪರ್ಕಿಸಿ.',
      send_msg_title: 'ನಮಗೆ ಸಂದೇಶ ಕಳುಹಿಸಿ',
      your_name: 'ನಿಮ್ಮ ಹೆಸರು',
      email: 'ಇಮೇಲ್ ವಿಳಾಸ',
      subject: 'ವಿಷಯ',
      message: 'ಸಂದೇಶದ ವಿವರ',
      submit_btn: 'ಸಲ್ಲಿಸಿ',
      thank_you_title: 'ನಿಮ್ಮ ಪ್ರತಿಕ್ರಿಯೆಗೆ ಧನ್ಯವಾದಗಳು!',
      thank_you_desc: 'ನಮ್ಮ ಕಾನೂನು ಸಂಶೋಧನಾ ತಂಡವು ಶೀಘ್ರದಲ್ಲೇ ಪರಿಶೀಲಿಸಿ ಪ್ರತಿಕ್ರಿಯಿಸುತ್ತದೆ.',
      send_another_btn: 'ಮತ್ತೊಂದು ಸಂದೇಶ ಕಳುಹಿಸಿ'
    },
    auth: {
      signin_title: 'ನ್ಯಾಯಮಿತ್ರಕ್ಕೆ ಸೈನ್ ಇನ್ ಮಾಡಿ',
      signup_title: 'ನಾಗರಿಕ ಖಾತೆ ರಚಿಸಿ',
      reset_title: 'ಪಾಸ್‌ವರ್ಡ್ ಮರುಹೊಂದಿಸಿ',
      signin_desc: 'ನಿಮ್ಮ ಖಾಸಗಿ ಕೇಸ್ ಕಾರ್ಯಕ್ಷೇತ್ರಕ್ಕೆ ಪ್ರವೇಶಿಸಿ.',
      signup_desc: 'ಸುರಕ್ಷಿತ, ಎನ್‌ಕ್ರಿಪ್ಟ್ ಮಾಡಲಾದ ಕಾನೂನು ಒಡನಾಡಿ.',
      reset_desc: 'ಮರುಹೊಂದಿಸುವ ಲಿಂಕ್ ಪಡೆಯಲು ಇಮೇಲ್ ನಮೂದಿಸಿ.',
      demo_profiles: 'ಒಂದು-ಕ್ಲಿಕ್ ಪರೀಕ್ಷಾ ಪ್ರೊಫೈಲ್‌ಗಳು:',
      tenant: 'ಬಾಡಿಗೆದಾರ',
      student: 'ವಿದ್ಯಾರ್ಥಿ',
      employee: 'ನೌಕರ',
      full_name: 'ಪೂರ್ಣ ಹೆಸರು',
      email: 'ಇಮೇಲ್ ವಿಳಾಸ',
      password: 'ಪಾಸ್‌ವರ್ಡ್',
      forgot_password: 'ಮರೆತಿರಾ?',
      primary_profile: 'ಪ್ರಾಥಮಿಕ ಪ್ರೊಫೈಲ್',
      city: 'ನಗರ',
      signin_btn: 'ಸೈನ್ ಇನ್ ಮಾಡಿ',
      signup_btn: 'ಉಚಿತ ಖಾತೆ ರಚಿಸಿ',
      reset_btn: 'ಲಿಂಕ್ ಕಳುಹಿಸಿ',
      no_account: 'ಖಾತೆ ಇಲ್ಲವೇ?',
      have_account: 'ಈಗಾಗಲೇ ನೋಂದಾಯಿಸಲಾಗಿದೆಯೇ?'
    },
    footer: {
      tagline: 'ನ್ಯಾಯಮಿತ್ರ — ನಿಮ್ಮ ಹಕ್ಕುಗಳನ್ನು ತಿಳಿಯಿರಿ. ಮುಂದಿನ ಹೆಜ್ಜೆಯನ್ನಿಡಿ.',
      desc: 'ಭಾರತೀಯ ವಿದ್ಯಾರ್ಥಿಗಳು, ಬಾಡಿಗೆದಾರರು, ನೌಕರರು ಮತ್ತು ನಾಗರಿಕರಿಗಾಗಿ ವಿನ್ಯಾಸಗೊಳಿಸಲಾದ ಎಐ-ಚಾಲಿತ ಕಾನೂನು ಹಕ್ಕುಗಳ ವೇದಿಕೆ.',
      independent: 'ಸ್ವತಂತ್ರ ನಾಗರಿಕ ಲೀಗಲ್-ಟೆಕ್ ಉಪಕ್ರಮ • ಭಾರತಕ್ಕಾಗಿ ನಿರ್ಮಿಸಲಾಗಿದೆ',
      features_title: 'ವೇದಿಕೆಯ ವೈಶಿಷ್ಟ್ಯಗಳು',
      portals_title: 'ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ಗಳು',
      helplines_title: 'ರಾಷ್ಟ್ರೀಯ ಸಹಾಯವಾಣಿಗಳು',
      disclaimer_title: 'ಕಾನೂನು ಹಕ್ಕುತ್ಯಾಗ:',
      disclaimer_text: 'ನ್ಯಾಯಮಿತ್ರವು ಕಾನೂನು ಸಾಕ್ಷರತೆಯನ್ನು ಹೆಚ್ಚಿಸಲು ಮತ್ತು ಸತ್ಯಾಂಶಗಳ ಸಾರಾಂಶವನ್ನು ತಯಾರಿಸಲು ಸಹಾಯ ಮಾಡುವ ಒಂದು ತಾಂತ್ರಿಕ ವೇದಿಕೆಯಾಗಿದೆ. ಇದು ಕಾನೂನು ಸಂಸ್ಥೆಯಲ್ಲ.',
      rights_reserved: 'ಎಲ್ಲಾ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ. ಭಾರತೀಯ ನಾಗರಿಕರಿಗಾಗಿ ನಿರ್ಮಿಸಲಾಗಿದೆ.'
    }
  },
  pa: {
    nav: {
      logo_tagline: 'ਤੁਹਾਡਾ ਕਾਨੂੰਨੀ ਅਧਿਕਾਰ ਸਾਥੀ',
      home: 'ਮੁੱਖ ਪੰਨਾ',
      ai_assistant: 'ਏਆਈ ਕਾਨੂੰਨੀ ਸਹਾਇਕ',
      know_rights: 'ਆਪਣੇ ਅਧਿਕਾਰ ਜਾਣੋ',
      doc_assistant: 'ਦਸਤਾਵੇਜ਼ ਸਹਾਇਕ',
      find_help: 'ਕਾਨੂੰਨੀ ਮਦਦ ਲੱਭੋ',
      dashboard: 'ਮੇਰਾ ਡੈਸ਼ਬੋਰਡ',
      about: 'ਸਾਡੇ ਬਾਰੇ',
      get_help_cta: 'ਕਾਨੂੰਨੀ ਮਦਦ ਲਵੋ',
      login_signup: 'ਲਾਗਇਨ / ਸਾਈਨ ਅੱਪ',
      sign_out: 'ਸਾਈਨ ਆਊਟ'
    },
    disclaimer: {
      banner_bold: 'ਮਹੱਤਵਪੂਰਨ ਕਾਨੂੰਨੀ ਬੇਦਾਅਵਾ:',
      banner_text: 'ਨਿਆਏਮਿੱਤਰ ਆਮ ਕਾਨੂੰਨੀ ਜਾਗਰੂਕਤਾ ਅਤੇ ਸਬੂਤ ਸੰਗਠਨ ਸੰਦ ਪ੍ਰਦਾਨ ਕਰਦਾ ਹੈ। ਇਹ ਕੋਈ ਕਾਨੂੰਨੀ ਫਰਮ ਨਹੀਂ ਹੈ ਅਤੇ ਅਧਿਕਾਰਤ ਸੰਸਥਾਵਾਂ ਦਾ ਪੂਰਕ ਹੈ ਜਿਵੇਂ ਕਿ',
      nalsa_bold: 'ਨਾਲਸਾ (NALSA)'
    },
    helplines: {
      banner_title: '24x7 ਅਧਿਕਾਰਤ ਭਾਰਤੀ ਹੈਲਪਲਾਈਨਾਂ:',
      nalsa: 'ਨਾਲਸਾ ਮੁਫਤ ਕਾਨੂੰਨੀ ਸਹਾਇਤਾ',
      cyber: 'ਸਾਈਬਰ ਵਿੱਤੀ ਧੋਖਾਧੜੀ',
      consumer: 'ਰਾਸ਼ਟਰੀ ਖਪਤਕਾਰ ਹੈਲਪਲਾਈਨ',
      women: 'ਮਹਿਲਾ ਹੈਲਪਲਾਈਨ'
    },
    home: {
      hero_badge: 'ਭਾਰਤ ਲਈ ਏਆਈ-ਸੰਚਾਲਿਤ ਕਾਨੂੰਨੀ ਅਧਿਕਾਰ ਪਲੇਟਫਾਰਮ',
      hero_title_1: 'ਆਪਣੇ ਅਧਿਕਾਰ ਜਾਣੋ।',
      hero_title_2: 'ਸਹੀ ਕਦਮ ਚੁੱਕੋ।',
      hero_desc: 'ਕਾਨੂੰਨੀ ਮਦਦ ਗੁੰਝਲਦਾਰ ਨਹੀਂ ਹੋਣੀ ਚਾਹੀਦੀ। ਆਪਣੇ ਅਧਿਕਾਰਾਂ ਨੂੰ ਸਮਝੋ, ਆਪਣੇ ਦਸਤਾਵੇਜ਼ ਤਿਆਰ ਕਰੋ ਅਤੇ ਸਹੀ ਸਹਾਇਤਾ ਪ੍ਰਾਪਤ ਕਰੋ — ਸਭ ਇੱਕੋ ਥਾਂ।',
      hero_cta_ai: 'ਏਆਈ ਕਾਨੂੰਨੀ ਸਹਾਇਕ ਅਜ਼ਮਾਓ',
      hero_cta_rights: 'ਆਪਣੇ ਅਧਿਕਾਰ ਜਾਣੋ',
      trust_verified: 'ਤਸਦੀਕਸ਼ੁਦਾ ਭਾਰਤੀ ਕਾਨੂੰਨ',
      trust_free: '100% ਮੁਫਤ ਅਤੇ ਨਿੱਜੀ',
      trust_nalsa: 'ਨਾਲਸਾ (NALSA) ਦਾ ਪੂਰਕ',
      mockup_title: 'ਨਿਆਏਮਿੱਤਰ ਏਆਈ ਸਹਾਇਕ',
      mockup_live: 'ਲਾਈਵ ਸੈਸ਼ਨ',
      mockup_user_msg: 'ਮੇਰੇ ਮਕਾਨ ਮਾਲਕ ਨੇ ਪੇਂਟਿੰਗ ਦਾ ਬਹਾਨਾ ਬਣਾ ਕੇ ਮੇਰੀ ₹1,50,000 ਸਕਿਓਰਿਟੀ ਡਿਪਾਜ਼ਿਟ ਵਾਪਸ ਕਰਨ ਤੋਂ ਇਨਕਾਰ ਕਰ ਦਿੱਤਾ ਹੈ।',
      mockup_tag: 'ਕਿਰਾਏਦਾਰ ਅਧਿਕਾਰ',
      mockup_understanding: 'ਤੁਹਾਡੀ ਸਥਿਤੀ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ:',
      mockup_desc: 'ਮਾਡਲ ਕਿਰਾਏਦਾਰੀ ਐਕਟ ਅਨੁਸਾਰ, ਆਮ ਖਰਾਬੀ ਜਾਂ ਪੇਂਟਿੰਗ ਦੇ ਨਾਂ ਤੇ ਮਕਾਨ ਮਾਲਕ ਬਿਨਾਂ ਪਹਿਲਾਂ ਸਮਝੌਤੇ ਦੇ ਸਕਿਓਰਿਟੀ ਨਹੀਂ ਕੱਟ ਸਕਦਾ।',
      mockup_provisions: 'ਲਾਗੂ ਕਾਨੂੰਨੀ ਧਾਰਾਵਾਂ:',
      mockup_prov1: '• ਮਾਡਲ ਕਿਰਾਏਦਾਰੀ ਐਕਟ ਸੈਕਸ਼ਨ 11 (ਵੱਧ ਤੋਂ ਵੱਧ 2 ਮਹੀਨੇ ਡਿਪਾਜ਼ਿਟ ਅਤੇ 30 ਦਿਨਾਂ ਵਿੱਚ ਵਾਪਸੀ)',
      mockup_prov2: '• ਪ੍ਰਾਪਰਟੀ ਟ੍ਰਾਂਸਫਰ ਐਕਟ ਸੈਕਸ਼ਨ 108',
      mockup_checklist_ready: 'ਸਬੂਤ ਸੂਚੀ ਤਿਆਰ ਹੈ',
      mockup_full_brief: 'ਪੂਰਾ ਵਿਸ਼ਲੇਸ਼ਣ ਦੇਖੋ',
      mockup_prompt_pill: '15 ਦਿਨਾਂ ਦਾ ਕਾਨੂੰਨੀ ਨੋਟਿਸ ਤਿਆਰ ਕਰੋ →',
      mockup_placeholder: 'ਆਪਣੀ ਕਾਨੂੰਨੀ ਸਮੱਸਿਆ ਸਰਲ ਪੰਜਾਬੀ ਵਿੱਚ ਲਿਖੋ...',
      services_badge: 'ਮੁੱਖ ਹੱਲ',
      services_title: 'ਨਿਆਏਮਿੱਤਰ ਤੁਹਾਡੀ ਕਿਵੇਂ ਮਦਦ ਕਰਦਾ ਹੈ',
      services_desc: 'ਆਪਣੀ ਕਾਨੂੰਨੀ ਸਥਿਤੀ ਨੂੰ ਸਮਝਣ ਅਤੇ ਅਗਲੇ ਕਦਮ ਚੁੱਕਣ ਲਈ ਇੱਕ ਸੇਵਾ ਚੁਣੋ।',
      s1_title: '1. ਆਪਣੀ ਕਾਨੂੰਨੀ ਸਮੱਸਿਆ ਸਮਝੋ',
      s1_desc: 'ਆਪਣੀ ਸਮੱਸਿਆ ਸਰਲ ਸ਼ਬਦਾਂ ਵਿੱਚ ਦੱਸੋ। ਸਾਡਾ ਏਆਈ ਸੰਬੰਧਿਤ ਭਾਰਤੀ ਕਾਨੂੰਨਾਂ ਅਤੇ ਹੱਲਾਂ ਦੀ ਪਛਾਣ ਕਰਦਾ ਹੈ।',
      s1_btn: 'ਏਆਈ ਸਹਾਇਕ ਨੂੰ ਪੁੱਛੋ',
      s2_title: '2. ਆਪਣੇ ਦਸਤਾਵੇਜ਼ ਤਿਆਰ ਕਰੋ',
      s2_desc: 'ਸਮਝੌਤੇ ਅਤੇ ਰਸੀਦਾਂ ਅਪਲੋਡ ਕਰੋ। ਕਾਲਕ੍ਰਮ ਅਨੁਸਾਰ ਟਾਈਮਲਾਈਨ ਅਤੇ ਕਾਨੂੰਨੀ ਨੋਟਿਸ ਤਿਆਰ ਕਰੋ।',
      s2_btn: 'ਦਸਤਾਵੇਜ਼ ਵਰਕਸਪੇਸ ਖੋਲ੍ਹੋ',
      s3_title: '3. ਆਪਣੇ ਅਧਿਕਾਰ ਜਾਣੋ',
      s3_desc: 'ਕਿਰਾਏਦਾਰੀ, ਖਪਤਕਾਰ ਧੋਖਾਧੜੀ, ਵਿਦਿਆਰਥੀ ਫੀਸ ਵਾਪਸੀ ਅਤੇ ਨੌਕਰੀ ਅਧਿਕਾਰਾਂ ਦੀ ਲਾਇਬ੍ਰੇਰੀ ਪੜ੍ਹੋ।',
      s3_btn: 'ਗਿਆਨ ਭੰਡਾਰ ਖੋਲ੍ਹੋ',
      s4_title: '4. ਕਾਨੂੰਨੀ ਸਹਾਇਤਾ ਪ੍ਰਾਪਤ ਕਰੋ',
      s4_desc: 'ਆਪਣੀ ਨਜ਼ਦੀਕੀ ਜ਼ਿਲ੍ਹਾ ਕਾਨੂੰਨੀ ਸੇਵਾਵਾਂ ਅਥਾਰਟੀ (DLSA) ਲੱਭੋ ਅਤੇ ਮੁਫਤ ਕਾਨੂੰਨੀ ਸਹਾਇਤਾ ਦੀ ਜਾਂਚ ਕਰੋ।',
      s4_btn: 'ਨਜ਼ਦੀਕੀ ਡੀਐਲਐਸਏ ਲੱਭੋ',
      how_badge: 'ਸਰਲ ਪ੍ਰਕਿਰਿਆ',
      how_title: 'ਨਿਆਏਮਿੱਤਰ ਕਿਵੇਂ ਕੰਮ ਕਰਦਾ ਹੈ',
      how_desc: 'ਚਾਰ ਆਸਾਨ ਕਦਮਾਂ ਵਿੱਚ ਇੱਕ ਆਮ ਸ਼ਿਕਾਇਤ ਤੋਂ ਅਧਿਕਾਰਤ ਕਾਨੂੰਨੀ ਪ੍ਰਤੀਨਿਧਤਾ ਤੱਕ।',
      step1_title: 'ਆਪਣੀ ਸਮੱਸਿਆ ਬਾਰੇ ਦੱਸੋ',
      step1_desc: 'ਬਿਨਾਂ ਕਿਸੇ ਔਖੀ ਕਾਨੂੰਨੀ ਸ਼ਬਦਾਵਲੀ ਦੇ ਆਪਣੀ ਸਮੱਸਿਆ ਨੂੰ ਸਰਲ ਸ਼ਬਦਾਂ ਵਿੱਚ ਲਿਖੋ ਜਾਂ ਬੋਲੋ।',
      step2_title: 'ਸਰਲ ਸਵਾਲਾਂ ਦੇ ਜਵਾਬ ਦਿਓ',
      step2_desc: 'ਮਾਰਗਦਰਸ਼ਨ ਨਾਲ ਮਹੱਤਵਪੂਰਨ ਤੱਥਾਂ (ਤਾਰੀਖਾਂ, ਰਕਮ, ਸਮਝੌਤੇ, ਸੁਨੇਹੇ) ਨੂੰ ਸਪੱਸ਼ਟ ਕਰੋ।',
      step3_title: 'ਨਿੱਜੀ ਕਾਨੂੰਨੀ ਸਲਾਹ ਪ੍ਰਾਪਤ ਕਰੋ',
      step3_desc: 'ਆਪਣੇ ਅਧਿਕਾਰਾਂ, ਲਾਗੂ ਧਾਰਾਵਾਂ (BNS, CPA, IT Act) ਅਤੇ ਸਮਾਂ ਸੀਮਾਵਾਂ ਦਾ ਵਿਸਥਾਰ ਪ੍ਰਾਪਤ ਕਰੋ।',
      step4_title: 'ਕੇਸ ਤਿਆਰ ਕਰੋ ਅਤੇ ਮਦਦ ਲਵੋ',
      step4_desc: 'ਸਬੂਤ ਇਕੱਠੇ ਕਰੋ, ਨੋਟਿਸ ਬਣਾਓ ਅਤੇ ਆਪਣੇ ਸਥਾਨਕ ਡੀਐਲਐਸਏ ਵਕੀਲ ਨਾਲ ਸੰਪਰਕ ਕਰੋ।',
      step_try_btn: 'ਹੁਣੇ ਅਜ਼ਮਾਓ',
      topics_badge: 'ਤਸਦੀਕਸ਼ੁਦਾ ਕਾਨੂੰਨੀ ਲਾਇਬ੍ਰੇਰੀ',
      topics_title: 'ਪ੍ਰਸਿੱਧ ਕਾਨੂੰਨੀ ਵਿਸ਼ੇ',
      topics_desc: 'ਅਸਲ ਜ਼ਿੰਦਗੀ ਦੀਆਂ ਸਥਿਤੀਆਂ, ਕਾਨੂੰਨੀ ਧਾਰਾਵਾਂ ਅਤੇ ਹੱਲਾਂ ਨਾਲ ਸਰਲ ਕਾਨੂੰਨੀ ਜਾਗਰੂਕਤਾ।',
      view_all_topics: 'ਸਾਰੇ ਵਿਸ਼ੇ ਦੇਖੋ',
      read_rights: 'ਅਧਿਕਾਰ ਪੜ੍ਹੋ',
      why_badge: 'ਆਮ ਨਾਗਰਿਕਾਂ ਲਈ ਤਿਆਰ ਕੀਤਾ ਗਿਆ',
      why_title: 'ਭਾਰਤੀ ਨਾਗਰਿਕ ਨਿਆਏਮਿੱਤਰ ਨੂੰ ਕਿਉਂ ਚੁਣਦੇ ਹਨ',
      why_desc: 'ਰਵਾਇਤੀ ਕਾਨੂੰਨੀ ਪ੍ਰਣਾਲੀਆਂ ਮਹਿੰਗੀਆਂ ਅਤੇ ਗੁੰਝਲਦਾਰ ਲੱਗ ਸਕਦੀਆਂ ਹਨ। ਨਿਆਏਮਿੱਤਰ ਨਾਗਰਿਕਾਂ ਦੀਆਂ ਮੁਸ਼ਕਿਲਾਂ ਨੂੰ ਸੰਵਿਧਾਨਕ ਇਨਸਾਫ਼ ਨਾਲ ਜੋੜਦਾ ਹੈ।',
      why_learn_more: 'ਸਾਡੇ ਮਿਸ਼ਨ ਅਤੇ ਨੈਤਿਕ ਸਿਧਾਂਤਾਂ ਬਾਰੇ ਜਾਣੋ',
      why_simple_title: 'ਸਰਲ ਭਾਸ਼ਾ',
      why_simple_desc: 'ਗੁੰਝਲਦਾਰ ਕਾਨੂੰਨੀ ਸ਼ਬਦਾਂ ਦੀ ਥਾਂ ਆਸਾਨ ਵਿਆਖਿਆ।',
      why_ai_title: 'ਏਆਈ-ਸੰਚਾਲਿਤ ਸਪਸ਼ਟਤਾ',
      why_ai_desc: 'ਮੁੱਖ ਤੱਥਾਂ ਦੀ ਪਛਾਣ ਕਰਕੇ BNS, CPA ਅਤੇ IT ਐਕਟ ਦੀਆਂ ਧਾਰਾਵਾਂ ਨਾਲ ਮੇਲ ਕਰਦਾ ਹੈ।',
      why_multi_title: 'ਬਹੁ-ਭਾਸ਼ਾਈ ਪਹੁੰਚ',
      why_multi_desc: 'ਅੰਗਰੇਜ਼ੀ, ਹਿੰਦੀ, ਕੰਨੜ ਅਤੇ ਪੰਜਾਬੀ ਵਿੱਚ ਆਸਾਨੀ ਨਾਲ ਉਪਲਬਧ।',
      why_doc_title: 'ਸਬੂਤ ਅਤੇ ਦਸਤਾਵੇਜ਼ ਸੰਗਠਨ',
      why_doc_desc: 'ਸਕ੍ਰੀਨਸ਼ਾਟਾਂ ਅਤੇ ਬੈਂਕ ਰਸੀਦਾਂ ਨੂੰ ਕਾਲਕ੍ਰਮ ਅਨੁਸਾਰ ਟਾਈਮਲਾਈਨ ਅਤੇ ਕੇਸ ਸਾਰਾਂਸ਼ ਵਿੱਚ ਬਦਲੋ।',
      eligibility_title: 'ਕੀ ਤੁਸੀਂ ਮੁਫਤ ਸਰਕਾਰੀ ਕਾਨੂੰਨੀ ਸਹਾਇਤਾ ਦੇ ਹੱਕਦਾਰ ਹੋ?',
      eligibility_desc: 'ਕਾਨੂੰਨੀ ਸੇਵਾਵਾਂ ਅਥਾਰਟੀ ਐਕਟ 1987 ਦੀ ਧਾਰਾ 12 ਦੇ ਤਹਿਤ ਸਾਰੀਆਂ ਔਰਤਾਂ, ਬੱਚੇ, ਦਿਵਿਆਂਗ ਅਤੇ ਘੱਟ ਆਮਦਨ ਵਾਲੇ ਨਾਗਰਿਕ 100% ਮੁਫਤ ਕਾਨੂੰਨੀ ਸਹਾਇਤਾ ਦੇ ਹੱਕਦਾਰ ਹਨ।',
      eligibility_btn: 'ਆਪਣੀ ਯੋਗਤਾ ਦੀ ਜਾਂਚ ਕਰੋ'
    },
    ai_assistant: {
      notice_banner: 'ਭਾਰਤੀ ਕਾਨੂੰਨਾਂ (BNS, CPA, IT Act) ਤਹਿਤ ਆਮ ਜਾਗਰੂਕਤਾ ਪ੍ਰਦਾਨ ਕਰਦਾ ਹੈ। ਵਕੀਲ ਦਾ ਬਦਲ ਨਹੀਂ ਹੈ।',
      language_label: 'ਭਾਸ਼ਾ:',
      new_chat: 'ਨਵੀਂ ਗੱਲਬਾਤ',
      frequently_asked: 'ਅਕਸਰ ਪੁੱਛੇ ਜਾਣ ਵਾਲੇ ਸਵਾਲ',
      past_consultations: 'ਪਿਛਲੀ ਕਾਨੂੰਨੀ ਗੱਲਬਾਤ',
      clear_chat: 'ਚੈਟ ਸਾਫ਼ ਕਰੋ',
      export_brief: 'ਕਾਨੂੰਨੀ ਸਾਰਾਂਸ਼ ਡਾਊਨਲੋਡ ਕਰੋ',
      input_placeholder: 'ਆਪਣੀ ਕਾਨੂੰਨੀ ਸਮੱਸਿਆ ਸਰਲ ਭਾਸ਼ਾ ਵਿੱਚ ਲਿਖੋ (ਜਿਵੇਂ: ਮਕਾਨ ਮਾਲਕ ਨੇ ₹1,50,000 ਡਿਪਾਜ਼ਿਟ ਰੋਕ ਲਿਆ ਹੈ)...',
      press_enter: 'ਭੇਜਣ ਲਈ Enter ਦਬਾਓ, ਨਵੀਂ ਲਾਈਨ ਲਈ Shift + Enter',
      confidential: 'ਗੁਪਤ ਅਤੇ ਸੁਰੱਖਿਅਤ',
      voice_btn: 'ਬੋਲੋ',
      create_workspace_btn: 'ਕੇਸ ਵਰਕਸਪੇਸ ਬਣਾਓ',
      analyzing_statutes: 'ਭਾਰਤੀ ਕਾਨੂੰਨਾਂ ਤਹਿਤ ਸਮੱਸਿਆ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ ਹੋ ਰਿਹਾ ਹੈ...',
      checking_codes: 'ਭਾਰਤੀ ਨਿਆਏ ਸੰਹਿਤਾ ਅਤੇ ਖਪਤਕਾਰ ਸੁਰੱਖਿਆ ਕਾਨੂੰਨਾਂ ਦੀ ਜਾਂਚ ਕੀਤੀ ਜਾ ਰਹੀ ਹੈ।',
      s1_title: '1. ਤੁਹਾਡੀ ਸਮੱਸਿਆ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ',
      s2_title: '2. ਤੁਹਾਡੇ ਸੰਭਾਵੀ ਕਾਨੂੰਨੀ ਅਧਿਕਾਰ',
      s3_title: '3. ਸੰਬੰਧਿਤ ਕਾਨੂੰਨ ਅਤੇ ਅਧਿਕਾਰਤ ਸਰੋਤ',
      s4_title: '4. ਸਿਫ਼ਾਰਿਸ਼ ਕੀਤੇ ਅਗਲੇ ਕਦਮ',
      s5_title: '5. ਸੰਭਾਲਣਯੋਗ ਦਸਤਾਵੇਜ਼ ਅਤੇ ਸਬੂਤ ਸੂਚੀ',
      s6_title: '6. ਅਧਿਕਾਰਤ ਸਹਾਇਤਾ ਕਿੱਥੇ ਮਿਲ ਸਕਦੀ ਹੈ',
      suggested_followups: 'ਸੁਝਾਏ ਗਏ ਸਵਾਲ:'
    },
    know_rights: {
      badge: 'ਤਸਦੀਕਸ਼ੁਦਾ ਭਾਰਤੀ ਕਾਨੂੰਨੀ ਲਾਇਬ੍ਰੇਰੀ',
      title: 'ਸਰਲ ਭਾਸ਼ਾ ਵਿੱਚ ਆਪਣੇ ਅਧਿਕਾਰ ਜਾਣੋ',
      desc: 'ਕਾਨੂੰਨੀ ਧਾਰਾਵਾਂ, ਆਮ ਉਲੰਘਣਾਵਾਂ, ਕਦਮ-ਦਰ-ਕਦਮ ਕਾਰਜ ਯੋਜਨਾ ਅਤੇ ਅਧਿਕਾਰਤ ਸਰਕਾਰੀ ਪੋਰਟਲ।',
      search_placeholder: 'ਵਿਸ਼ੇ, ਕਾਨੂੰਨ, ਧਾਰਾ ਰਾਹੀਂ ਖੋਜੋ (ਜਿਵੇਂ: ਮਾਡਲ ਕਿਰਾਏਦਾਰੀ, ਸੈਕਸ਼ਨ 66D, ਈ-ਦਾਖਿਲ, ਫੀਸ ਰਿਫੰਡ)...',
      all_categories: 'ਸਾਰੀਆਂ ਸ਼੍ਰੇਣੀਆਂ',
      tenant: 'ਕਿਰਾਏਦਾਰ ਅਧਿਕਾਰ',
      consumer: 'ਖਪਤਕਾਰ ਅਧਿਕਾਰ',
      cybercrime: 'ਸਾਈਬਰ ਅਪਰਾਧ ਅਤੇ ਆਨਲਾਈਨ ਧੋਖਾਧੜੀ',
      student: 'ਵਿਦਿਆਰਥੀ ਅਧਿਕਾਰ',
      employment: 'ਰੋਜ਼ਗਾਰ ਅਤੇ ਕਿਰਤ ਅਧਿਕਾਰ',
      women: 'ਮਹਿਲਾ ਅਧਿਕਾਰ',
      fundamental: 'ਮੌਲਿਕ ਅਧਿਕਾਰ',
      family: 'ਪਰਿਵਾਰਕ ਅਤੇ ਜਾਇਦਾਦ ਅਧਿਕਾਰ',
      explore_guide: 'ਗਾਈਡ ਪੜ੍ਹੋ',
      statutory_grounds: 'ਕਾਨੂੰਨੀ ਆਧਾਰ:',
      overview_title: 'ਸੰਖੇਪ ਜਾਣਕਾਰੀ ਅਤੇ ਕਾਨੂੰਨੀ ਸਥਿਤੀ',
      scenarios_title: 'ਆਮ ਅਸਲ ਸਥਿਤੀਆਂ',
      provisions_title: 'ਸੰਬੰਧਿਤ ਕਾਨੂੰਨੀ ਧਾਰਾਵਾਂ',
      action_title: 'ਕਦਮ-ਦਰ-ਕਦਮ ਕਾਰਜ ਯੋਜਨਾ',
      evidence_title: 'ਸੰਭਾਲਣਯੋਗ ਸਬੂਤ ਅਤੇ ਦਸਤਾਵੇਜ਼',
      ask_ai_btn: 'ਇਸ ਵਿਸ਼ੇ ਬਾਰੇ ਏਆਈ ਨੂੰ ਪੁੱਛੋ',
      official_source: 'ਅਧਿਕਾਰਤ ਸਰੋਤ:'
    },
    document_assistant: {
      active_workspace: 'ਸਰਗਰਮ ਕੇਸ ਵਰਕਸਪੇਸ',
      switch_workspace: 'ਵਰਕਸਪੇਸ ਬਦਲੋ',
      new_case_btn: 'ਨਵਾਂ ਕੇਸ',
      tab_docs: 'ਦਸਤਾਵੇਜ਼ ਅਤੇ ਓਸੀਆਰ',
      tab_timeline: 'ਟਾਈਮਲਾਈਨ',
      tab_summary: 'ਕੇਸ ਸਾਰਾਂਸ਼',
      tab_notices: 'ਕਾਨੂੰਨੀ ਨੋਟਿਸ ਡਰਾਫਟ',
      upload_title: 'ਸਬੂਤ ਅਤੇ ਸਮਝੌਤੇ ਅਪਲੋਡ ਕਰੋ',
      upload_desc: 'PDF, DOCX, PNG, JPG ਫਾਈਲਾਂ ਅਪਲੋਡ ਕਰੋ। ਓਸੀਆਰ ਦੁਆਰਾ ਤਾਰੀਖਾਂ ਅਤੇ ਰਕਮ ਆਪਣੇ ਆਪ ਕੱਢੀ ਜਾਵੇਗੀ।',
      doc_type: 'ਦਸਤਾਵੇਜ਼ ਦੀ ਕਿਸਮ:',
      select_file_btn: 'ਅਪਲੋਡ ਲਈ ਫਾਈਲ ਚੁਣੋ',
      extracting_ocr: 'ਓਸੀਆਰ ਕੰਮ ਕਰ ਰਿਹਾ ਹੈ...',
      preserved_docs: 'ਸੰਭਾਲੇ ਗਏ ਦਸਤਾਵੇਜ਼',
      ocr_inspector: 'ਓਸੀਆਰ ਵਿਸ਼ਲੇਸ਼ਕ',
      extracted_entities: 'ਪਛਾਣੇ ਗਏ ਤੱਥ',
      dates_detected: 'ਪਛਾਣੀਆਂ ਤਾਰੀਖਾਂ:',
      monetary_amounts: 'ਪਛਾਣੀ ਗਈ ਰਕਮ:',
      parties_identified: 'ਸੰਬੰਧਿਤ ਧਿਰਾਂ:',
      extracted_text: 'ਕੱਢਿਆ ਗਿਆ ਟੈਕਸਟ',
      evidence_checklist_title: 'ਕੇਸ ਸਬੂਤ ਤਿਆਰੀ ਸੂਚੀ',
      timeline_title: 'ਵਿਵਾਦ ਦੀਆਂ ਘਟਨਾਵਾਂ ਦੀ ਟਾਈਮਲਾਈਨ',
      timeline_desc: 'ਅਦਾਲਤਾਂ ਅਤੇ ਵਿਚੋਲਿਆਂ ਸਾਹਮਣੇ ਸੱਚ ਸਾਬਤ ਕਰਨ ਲਈ ਸਹੀ ਟਾਈਮਲਾਈਨ ਬਹੁਤ ਜ਼ਰੂਰੀ ਹੈ।',
      add_custom_event: 'ਨਵੀਂ ਘਟਨਾ ਜੋੜੋ',
      summary_title: 'ਕੇਸ ਸੰਖੇਪ ਅਤੇ ਸਬੂਤ ਸਾਰਾਂਸ਼',
      copy: 'ਕਾਪੀ ਕਰੋ',
      copied: 'ਕਾਪੀ ਹੋ ਗਿਆ',
      print: 'ਪ੍ਰਿੰਟ ਕਰੋ',
      download_brief: 'ਸਾਰਾਂਸ਼ ਡਾਊਨਲੋਡ ਕਰੋ (.txt)',
      how_to_use_brief: 'ਤੁਸੀਂ ਇਸ ਪ੍ਰਿੰਟ ਕੀਤੇ ਸਾਰਾਂਸ਼ ਨੂੰ ਸਿੱਧਾ ਆਪਣੇ ਨਜ਼ਦੀਕੀ ਜ਼ਿਲ੍ਹਾ ਕਾਨੂੰਨੀ ਸੇਵਾਵਾਂ ਅਥਾਰਟੀ (ਡੀਐਲਐਸਏ) ਕੋਲ ਲੈ ਜਾ ਸਕਦੇ ਹੋ।',
      notice_title: 'ਅਧਿਕਾਰਤ ਕਾਨੂੰਨੀ ਨੋਟਿਸ ਤਿਆਰ ਕਰੋ',
      notice_desc: 'ਖਪਤਕਾਰ ਫੋਰਮ ਜਾਂ ਅਦਾਲਤ ਜਾਣ ਤੋਂ ਪਹਿਲਾਂ ਲਾਜ਼ਮੀ ਕਾਨੂੰਨੀ ਨੋਟਿਸ।',
      notice_type: 'ਨੋਟਿਸ ਦੀ ਕਿਸਮ:',
      formatted_preview: 'ਤਿਆਰ ਕਾਨੂੰਨੀ ਨੋਟਿਸ ਝਲਕ',
      download_draft: 'ਡਰਾਫਟ ਡਾਊਨਲੋਡ ਕਰੋ'
    },
    find_help: {
      badge: 'ਆਲ-ਇੰਡੀਆ ਕਾਨੂੰਨੀ ਸਹਾਇਤਾ ਡਾਇਰੈਕਟਰੀ',
      title: 'ਤਸਦੀਕਸ਼ੁਦਾ ਅਧਿਕਾਰਤ ਕਾਨੂੰਨੀ ਮਦਦ ਲੱਭੋ',
      desc: 'ਆਪਣੀ ਨਜ਼ਦੀਕੀ ਜ਼ਿਲ੍ਹਾ ਕਾਨੂੰਨੀ ਸੇਵਾਵਾਂ ਅਥਾਰਟੀ (DLSA), ਅਧਿਕਾਰਤ ਹੈਲਪਲਾਈਨਾਂ ਨਾਲ ਜੁੜੋ ਅਤੇ ਮੁਫਤ ਕਾਨੂੰਨੀ ਸਹਾਇਤਾ ਪ੍ਰਾਪਤ ਕਰੋ।',
      check_eligibility_btn: 'ਮੁਫਤ ਕਾਨੂੰਨੀ ਸਹਾਇਤਾ ਯੋਗਤਾ ਜਾਂਚੋ (ਸੈਕਸ਼ਨ 12 LSA ਐਕਟ)',
      helplines_title: 'ਅਧਿਕਾਰਤ ਰਾਸ਼ਟਰੀ ਐਮਰਜੈਂਸੀ ਅਤੇ ਕਾਨੂੰਨੀ ਹੈਲਪਲਾਈਨਾਂ',
      select_state: 'ਰਾਜ / ਕੇਂਦਰ ਸ਼ਾਸਤ ਪ੍ਰਦੇਸ਼ ਚੁਣੋ:',
      search_district_pin: 'ਜ਼ਿਲ੍ਹਾ, ਅਦਾਲਤ ਜਾਂ ਪਿੰਨ ਕੋਡ ਖੋਜੋ:',
      filter_authority: 'ਅਥਾਰਟੀ ਦੀ ਕਿਸਮ:',
      all_authorities: 'ਸਾਰੀਆਂ ਅਥਾਰਟੀਆਂ',
      free_legal_aid: 'ਮੁਫਤ ਕਾਨੂੰਨੀ ਸਹਾਇਤਾ',
      official_website: 'ਅਧਿਕਾਰਤ ਵੈੱਬਸਾਈਟ',
      apply_online: 'ਆਨਲਾਈਨ ਅਰਜ਼ੀ ਦਿਓ',
      no_authorities_found: 'ਇਸ ਸਥਾਨ ਲਈ ਕੋਈ ਅਥਾਰਟੀ ਨਹੀਂ ਮਿਲੀ',
      eligibility_modal_title: 'ਮੁਫਤ ਕਾਨੂੰਨੀ ਸਹਾਇਤਾ ਯੋਗਤਾ ਮੁਲਾਂਕਣ',
      eligibility_modal_desc: 'ਕਾਨੂੰਨੀ ਸੇਵਾਵਾਂ ਅਥਾਰਟੀ ਐਕਟ 1987 ਦੀ ਧਾਰਾ 12 ਦੇ ਤਹਿਤ ਭਾਰਤੀ ਸੰਵਿਧਾਨ 100% ਮੁਫਤ ਕਾਨੂੰਨੀ ਸਹਾਇਤਾ ਦੀ ਗਰੰਟੀ ਦਿੰਦਾ ਹੈ। ਆਪਣੇ ਤੇ ਲਾਗੂ ਸ਼੍ਰੇਣੀਆਂ ਚੁਣੋ:',
      qualify_free_aid: 'ਤੁਸੀਂ 100% ਮੁਫਤ ਕਾਨੂੰਨੀ ਸਹਾਇਤਾ ਦੇ ਹੱਕਦਾਰ ਹੋ!',
      qualify_free_aid_desc: 'ਤੁਸੀਂ ਜ਼ਿਲ੍ਹਾ ਕਾਨੂੰਨੀ ਸੇਵਾਵਾਂ ਅਥਾਰਟੀ (ਡੀਐਲਐਸਏ) ਦੁਆਰਾ ਨਿਯੁਕਤ ਮੁਫਤ ਵਕੀਲ ਦੇ ਕਾਨੂੰਨੀ ਹੱਕਦਾਰ ਹੋ।',
      close_btn: 'ਬੰਦ ਕਰੋ'
    },
    dashboard: {
      citizen_portal: 'ਨਾਗਰਿਕ ਕਾਨੂੰਨੀ ਪੋਰਟਲ',
      welcome_back: 'ਵਾਪਸੀ ਤੇ ਸੁਆਗਤ ਹੈ',
      welcome_desc: 'ਆਪਣੇ ਕਾਨੂੰਨੀ ਵਿਵਾਦਾਂ ਤੇ ਨਜ਼ਰ ਰੱਖੋ, ਡੀਐਲਐਸਏ ਵਕੀਲ ਲਈ ਦਸਤਾਵੇਜ਼ੀ ਸਬੂਤ ਸੰਭਾਲੋ ਅਤੇ ਆਪਣੇ ਕੰਮਾਂ ਦੀ ਸਮੀਖਿਆ ਕਰੋ।',
      new_ai_btn: 'ਨਵੀਂ ਏਆਈ ਸਲਾਹ',
      new_ws_btn: 'ਨਵਾਂ ਵਰਕਸਪੇਸ',
      stat_disputes: 'ਸਰਗਰਮ ਵਿਵਾਦ',
      stat_docs: 'ਸੰਭਾਲੇ ਦਸਤਾਵੇਜ਼',
      stat_timeline: 'ਟਾਈਮਲਾਈਨ ਘਟਨਾਵਾਂ',
      stat_aid_status: 'ਮੁਫਤ ਸਹਾਇਤਾ ਸਥਿਤੀ',
      active_workspaces: 'ਸਰਗਰਮ ਕੇਸ ਤਿਆਰੀ ਵਰਕਸਪੇਸ',
      saved_guides: 'ਸੰਭਾਲੀਆਂ ਕਾਨੂੰਨੀ ਗਾਈਡਾਂ',
      personal_tasks: 'ਲੋੜੀਂਦੇ ਕੰਮ ਅਤੇ ਤਾਰੀਖਾਂ',
      add_task_btn: '+ ਨਵਾਂ ਕੰਮ ਜੋੜੋ',
      nearest_dlsa: 'ਤੁਹਾਡਾ ਨਜ਼ਦੀਕੀ ਡੀਐਲਐਸਏ ਦਫ਼ਤਰ',
      view_contact_btn: 'ਸੰਪਰਕ ਅਤੇ ਪਤਾ ਦੇਖੋ'
    },
    about: {
      badge: 'ਸੁਤੰਤਰ ਨਾਗਰਿਕ ਕਾਨੂੰਨੀ-ਤਕਨਾਲੋਜੀ ਨਵੀਨਤਾ',
      title: 'ਹਰ ਨਾਗਰਿਕ ਲਈ ਭਾਰਤੀ ਕਾਨੂੰਨੀ ਪ੍ਰਣਾਲੀ ਨੂੰ ਸਰਲ ਬਣਾਉਣਾ',
      desc: 'ਨਿਆਏਮਿੱਤਰ ਦਾ ਮਕਸਦ ਇਹ ਯਕੀਨੀ ਬਣਾਉਣਾ ਹੈ ਕਿ ਕਾਨੂੰਨੀ ਜਾਣਕਾਰੀ ਦੀ ਘਾਟ ਜਾਂ ਮਹਿੰਗੇ ਵਕੀਲਾਂ ਕਾਰਨ ਕੋਈ ਵੀ ਭਾਰਤੀ ਵਿਦਿਆਰਥੀ, ਕਿਰਾਏਦਾਰ ਜਾਂ ਕਰਮਚਾਰੀ ਆਪਣੇ ਹੱਕਾਂ ਤੋਂ ਵਾਂਝਾ ਨਾ ਰਹੇ।',
      p1_title: 'ਨਾਗਰਿਕ-ਪਹਿਲ ਸਰਲਤਾ',
      p1_desc: 'ਕਾਨੂੰਨਾਂ ਨੂੰ ਬਿਨਾਂ ਕਿਸੇ ਔਖੀ ਸ਼ਬਦਾਵਲੀ ਦੇ ਸਰਲ ਕਦਮਾਂ ਵਿੱਚ ਸਮਝਾਇਆ ਗਿਆ ਹੈ।',
      p2_title: 'ਨਾਲਸਾ ਅਤੇ ਟੈਲੀ-ਲਾਅ ਦਾ ਪੂਰਕ',
      p2_desc: 'ਅਸੀਂ ਭਾਰਤ ਦੀ ਕਾਨੂੰਨੀ ਸਹਾਇਤਾ ਪ੍ਰਣਾਲੀ ਨਾਲ ਮਿਲ ਕੇ ਕੰਮ ਕਰਦੇ ਹਾਂ ਤਾਂ ਜੋ ਸਰਕਾਰੀ ਵਕੀਲ ਮਜ਼ਬੂਤ ਕੇਸ ਪੇਸ਼ ਕਰ ਸਕਣ।',
      p3_title: 'ਤਸਦੀਕਸ਼ੁਦਾ ਅਤੇ ਸਹੀ ਧਾਰਾਵਾਂ',
      p3_desc: 'ਸਾਡਾ ਏਆਈ ਸਿਰਫ ਤਸਦੀਕਸ਼ੁਦਾ ਭਾਰਤੀ ਕਾਨੂੰਨਾਂ (BNS 2023, CPA 2019, IT Act) ਦਾ ਹਵਾਲਾ ਦਿੰਦਾ ਹੈ।',
      ethics_title: 'ਬਾਰ ਕੌਂਸਲ ਆਫ਼ ਇੰਡੀਆ ਦੇ ਨਿਯਮਾਂ ਦੀ ਪਾਲਣਾ',
      ethics_desc: 'ਬਾਰ ਕੌਂਸਲ ਆਫ਼ ਇੰਡੀਆ ਦੇ ਨਿਯਮ 36 ਤਹਿਤ ਵਕੀਲ ਆਪਣੇ ਕੰਮ ਦਾ ਇਸ਼ਤਿਹਾਰ ਨਹੀਂ ਦੇ ਸਕਦੇ। ਨਿਆਏਮਿੱਤਰ ਇਹਨਾਂ ਸਾਰੇ ਨਿਯਮਾਂ ਦੀ ਸਖ਼ਤੀ ਨਾਲ ਪਾਲਣਾ ਕਰਦਾ ਹੈ।',
      contact_title: 'ਸੰਪਰਕ ਕਰੋ',
      contact_desc: 'ਕਿਸੇ ਕਾਨੂੰਨੀ ਗਾਈਡ ਬਾਰੇ ਕੋਈ ਸੁਝਾਅ ਹੈ? ਸਾਡੀ ਟੀਮ ਨਾਲ ਸੰਪਰਕ ਕਰੋ।',
      send_msg_title: 'ਸਾਨੂੰ ਸੁਨੇਹਾ ਭੇਜੋ',
      your_name: 'ਤੁਹਾਡਾ ਨਾਮ',
      email: 'ਈਮੇਲ ਪਤਾ',
      subject: 'ਵਿਸ਼ਾ',
      message: 'ਸੁਨੇਹੇ ਦਾ ਵੇਰਵਾ',
      submit_btn: 'ਸੁਨੇਹਾ ਭੇਜੋ',
      thank_you_title: 'ਤੁਹਾਡੀ ਫੀਡਬੈਕ ਲਈ ਧੰਨਵਾਦ!',
      thank_you_desc: 'ਸਾਡੀ ਕਾਨੂੰਨੀ ਖੋਜ ਟੀਮ ਜਲਦੀ ਹੀ ਸਮੀਖਿਆ ਕਰਕੇ ਸੰਪਰਕ ਕਰੇਗੀ।',
      send_another_btn: 'ਇੱਕ ਹੋਰ ਸੁਨੇਹਾ ਭੇਜੋ'
    },
    auth: {
      signin_title: 'ਨਿਆਏਮਿੱਤਰ ਵਿੱਚ ਸਾਈਨ ਇਨ ਕਰੋ',
      signup_title: 'ਨਾਗਰਿਕ ਖਾਤਾ ਬਣਾਓ',
      reset_title: 'ਪਾਸਵਰਡ ਰੀਸੈਟ ਕਰੋ',
      signin_desc: 'ਆਪਣੇ ਨਿੱਜੀ ਕੇਸ ਵਰਕਸਪੇਸ ਤੱਕ ਪਹੁੰਚੋ।',
      signup_desc: 'ਸੁਰੱਖਿਅਤ, ਇਨਕ੍ਰਿਪਟਡ ਕਾਨੂੰਨੀ ਸਾਥੀ।',
      reset_desc: 'ਰੀਸੈਟ ਲਿੰਕ ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ ਆਪਣਾ ਈਮੇਲ ਦਰਜ ਕਰੋ।',
      demo_profiles: 'ਇੱਕ-ਕਲਿੱਕ ਟੈਸਟ ਪ੍ਰੋਫਾਈਲਾਂ:',
      tenant: 'ਕਿਰਾਏਦਾਰ',
      student: 'ਵਿਦਿਆਰਥੀ',
      employee: 'ਕਰਮਚਾਰੀ',
      full_name: 'ਪੂਰਾ ਨਾਮ',
      email: 'ਈਮੇਲ ਪਤਾ',
      password: 'ਪਾਸਵਰਡ',
      forgot_password: 'ਭੁੱਲ ਗਏ?',
      primary_profile: 'ਮੁੱਖ ਭੂਮਿਕਾ',
      city: 'ਸ਼ਹਿਰ',
      signin_btn: 'ਸਾਈਨ ਇਨ ਕਰੋ',
      signup_btn: 'ਮੁਫਤ ਖਾਤਾ ਬਣਾਓ',
      reset_btn: 'ਰੀਸੈਟ ਲਿੰਕ ਭੇਜੋ',
      no_account: 'ਕੀ ਖਾਤਾ ਨਹੀਂ ਹੈ?',
      have_account: 'ਪਹਿਲਾਂ ਹੀ ਰਜਿਸਟਰਡ ਹੋ?'
    },
    footer: {
      tagline: 'ਨਿਆਏਮਿੱਤਰ — ਆਪਣੇ ਅਧਿਕਾਰ ਸਮਝੋ। ਸਹੀ ਕਦਮ ਚੁੱਕੋ।',
      desc: 'ਭਾਰਤੀ ਵਿਦਿਆਰਥੀਆਂ, ਕਿਰਾਏਦਾਰਾਂ, ਕਰਮਚਾਰੀਆਂ ਅਤੇ ਨਾਗਰਿਕਾਂ ਲਈ ਤਿਆਰ ਕੀਤਾ ਗਿਆ ਇੱਕ ਏਆਈ-ਸੰਚਾਲਿਤ ਕਾਨੂੰਨੀ ਅਧਿਕਾਰ ਪਲੇਟਫਾਰਮ।',
      independent: 'ਸੁਤੰਤਰ ਨਾਗਰਿਕ ਲੀਗਲ-ਟੈਕ ਪਹਿਲ • ਭਾਰਤ ਲਈ ਨਿਰਮਿਤ',
      features_title: 'ਪਲੇਟਫਾਰਮ ਵਿਸ਼ੇਸ਼ਤਾਵਾਂ',
      portals_title: 'ਅਧਿਕਾਰਤ ਪੋਰਟਲ',
      helplines_title: 'ਰਾਸ਼ਟਰੀ ਹੈਲਪਲਾਈਨਾਂ',
      disclaimer_title: 'ਕਾਨੂੰਨੀ ਬੇਦਾਅਵਾ:',
      disclaimer_text: 'ਨਿਆਏਮਿੱਤਰ ਇੱਕ ਤਕਨੀਕੀ ਮੰਚ ਹੈ ਜੋ ਕਾਨੂੰਨੀ ਸਾਖਰਤਾ ਵਧਾਉਣ ਅਤੇ ਕੇਸ ਸਾਰਾਂਸ਼ ਤਿਆਰ ਕਰਨ ਵਿੱਚ ਮਦਦ ਕਰਦਾ ਹੈ। ਇਹ ਕੋਈ ਕਾਨੂੰਨੀ ਫਰਮ ਨਹੀਂ ਹੈ।',
      rights_reserved: 'ਸਾਰੇ ਹੱਕ ਰਾਖਵੇਂ ਹਨ। ਭਾਰਤੀ ਨਾਗਰਿਕਾਂ ਲਈ ਨਿਰਮਿਤ।'
    }
  }
};
