import { LegalAuthority } from '../types';

export const OFFICIAL_HELPLINES = [
  {
    number: '15100',
    title: 'NALSA Legal Aid Helpline',
    description: 'National 24x7 toll-free helpline for free legal representation, advice, and pre-litigation counseling.',
    category: 'Free Legal Aid',
    badge: 'National Toll-Free',
    portal: 'https://nalsa.gov.in'
  },
  {
    number: '1930',
    title: 'Citizen Financial Cyber Fraud Reporting',
    description: 'Immediate golden-hour reporting to freeze defrauded funds in recipient bank accounts under MHA.',
    category: 'Cybercrime',
    badge: 'Immediate Response',
    portal: 'https://cybercrime.gov.in'
  },
  {
    number: '1915',
    title: 'National Consumer Helpline (NCH)',
    description: 'Direct dispute resolution against e-commerce companies, airlines, banks, and telecom providers.',
    category: 'Consumer Rights',
    badge: 'Consumer Grievance',
    portal: 'https://consumerhelpline.gov.in'
  },
  {
    number: '181',
    title: 'Women in Distress Helpline',
    description: 'Emergency response, counseling, police assistance, and shelter support for women facing violence or harassment.',
    category: 'Women Protection',
    badge: '24x7 Emergency',
    portal: 'https://wcd.nic.in'
  },
  {
    number: '112',
    title: 'Emergency Response Support System (ERSS)',
    description: 'Single emergency pan-India number for Police, Fire, and Ambulance emergencies.',
    category: 'Police / Emergency',
    badge: 'Pan-India',
    portal: 'https://112.gov.in'
  },
  {
    number: '14567',
    title: 'Elderline (National Senior Citizen Helpline)',
    description: 'Legal guidance on maintenance, neglect, emotional counseling, and rescue of abandoned senior citizens.',
    category: 'Senior Citizens',
    badge: 'Senior Welfare',
    portal: 'https://elderline.dosje.gov.in'
  }
];

export const LEGAL_AUTHORITIES: LegalAuthority[] = [
  {
    id: 'nalsa-national',
    name: 'National Legal Services Authority (NALSA)',
    type: 'NALSA',
    state: 'All India',
    district: 'New Delhi',
    address: 'B-Block, Additional Building Complex, Supreme Court of India, New Delhi - 110001',
    helpline: '15100',
    email: 'nalsa-dla@nic.in',
    website: 'https://nalsa.gov.in',
    workingHours: 'Monday - Saturday: 9:30 AM - 5:30 PM (Helpline 24x7)',
    freeLegalAidEligible: true,
    pinCodesServed: ['110001', 'All India']
  },
  {
    id: 'dlsa-bengaluru-urban',
    name: 'District Legal Services Authority (DLSA), Bengaluru Urban',
    type: 'DLSA',
    state: 'Karnataka',
    district: 'Bengaluru Urban',
    address: 'City Civil Court Complex, Opposite Mysore Bank, K.G. Road, Bengaluru, Karnataka - 560009',
    helpline: '080-22111730 / 15100',
    email: 'dlsablrurban@karnataka.gov.in',
    website: 'https://kslsa.kar.nic.in',
    workingHours: 'Monday - Saturday: 10:00 AM - 5:00 PM',
    freeLegalAidEligible: true,
    pinCodesServed: ['560001', '560002', '560009', '560025', '560034', '560038', '560068', '560100', '560102', '560103']
  },
  {
    id: 'dlsa-bengaluru-rural',
    name: 'District Legal Services Authority (DLSA), Bengaluru Rural',
    type: 'DLSA',
    state: 'Karnataka',
    district: 'Bengaluru Rural',
    address: 'District & Sessions Court Premises, Bangalore Rural, Bangalore, Karnataka - 560009',
    helpline: '080-22340356',
    email: 'dlsabangalore-rural@gov.in',
    website: 'https://kslsa.kar.nic.in',
    workingHours: 'Monday - Saturday: 10:00 AM - 5:00 PM',
    freeLegalAidEligible: true,
    pinCodesServed: ['562123', '562114', '562130', '562135']
  },
  {
    id: 'dlsa-central-delhi',
    name: 'Central District Legal Services Authority (CDLSA), Delhi',
    type: 'DLSA',
    state: 'Delhi',
    district: 'Central Delhi',
    address: 'Room No. 287, Tis Hazari Courts Complex, Delhi - 110054',
    helpline: '011-23968052 / 15100',
    email: 'central-dlsa@nic.in',
    website: 'https://dslsa.org',
    workingHours: 'Monday - Saturday: 10:00 AM - 5:00 PM',
    freeLegalAidEligible: true,
    pinCodesServed: ['110001', '110002', '110005', '110006', '110054', '110055']
  },
  {
    id: 'dlsa-south-delhi',
    name: 'South District Legal Services Authority (SDLSA), Delhi',
    type: 'DLSA',
    state: 'Delhi',
    district: 'South Delhi',
    address: 'Saket Courts Complex, Ground Floor, Lawyers Chamber Block, New Delhi - 110017',
    helpline: '011-29562440 / 15100',
    email: 'south-dlsa@nic.in',
    website: 'https://dslsa.org',
    workingHours: 'Monday - Saturday: 10:00 AM - 5:00 PM',
    freeLegalAidEligible: true,
    pinCodesServed: ['110016', '110017', '110019', '110024', '110048', '110049', '110062']
  },
  {
    id: 'dlsa-mumbai-suburban',
    name: 'District Legal Services Authority (DLSA), Mumbai Suburban',
    type: 'DLSA',
    state: 'Maharashtra',
    district: 'Mumbai Suburban',
    address: 'Sessions Court Building, Near Bandra Railway Station, Bandra (East), Mumbai - 400051',
    helpline: '022-26477123 / 15100',
    email: 'dlsa-mumbaisuburban@gov.in',
    website: 'https://legalservices.maharashtra.gov.in',
    workingHours: 'Monday - Saturday: 10:30 AM - 5:30 PM',
    freeLegalAidEligible: true,
    pinCodesServed: ['400050', '400051', '400052', '400053', '400058', '400076', '400092']
  },
  {
    id: 'dlsa-pune',
    name: 'District Legal Services Authority (DLSA), Pune',
    type: 'DLSA',
    state: 'Maharashtra',
    district: 'Pune',
    address: 'District & Sessions Court Campus, Shivajinagar, Pune, Maharashtra - 411005',
    helpline: '020-25538050 / 15100',
    email: 'dlsa.pune@maharashtra.gov.in',
    website: 'https://legalservices.maharashtra.gov.in',
    workingHours: 'Monday - Saturday: 10:30 AM - 5:30 PM',
    freeLegalAidEligible: true,
    pinCodesServed: ['411001', '411004', '411005', '411014', '411028', '411057']
  },
  {
    id: 'dlsa-amritsar',
    name: 'District Legal Services Authority (DLSA), Amritsar',
    type: 'DLSA',
    state: 'Punjab',
    district: 'Amritsar',
    address: 'District & Sessions Court, Circular Road, Amritsar, Punjab - 143001',
    helpline: '0183-2220174 / 1968 / 15100',
    email: 'dlsa.amritsar@punjab.gov.in',
    website: 'https://pulsa.punjab.gov.in',
    workingHours: 'Monday - Saturday: 9:00 AM - 5:00 PM',
    freeLegalAidEligible: true,
    pinCodesServed: ['143001', '143002', '143005', '143105']
  },
  {
    id: 'dlsa-ludhiana',
    name: 'District Legal Services Authority (DLSA), Ludhiana',
    type: 'DLSA',
    state: 'Punjab',
    district: 'Ludhiana',
    address: 'Judicial Court Complex, Ferozepur Road, Ludhiana, Punjab - 141001',
    helpline: '0161-2401760 / 15100',
    email: 'dlsa.ludhiana@punjab.gov.in',
    website: 'https://pulsa.punjab.gov.in',
    workingHours: 'Monday - Saturday: 9:00 AM - 5:00 PM',
    freeLegalAidEligible: true,
    pinCodesServed: ['141001', '141002', '141003', '141010']
  },
  {
    id: 'dlsa-chennai',
    name: 'District Legal Services Authority (DLSA), Chennai',
    type: 'DLSA',
    state: 'Tamil Nadu',
    district: 'Chennai',
    address: 'City Civil Court Building, High Court Campus, Chennai, Tamil Nadu - 600104',
    helpline: '044-25342441 / 15100',
    email: 'dlsa-chn@tn.gov.in',
    website: 'https://tnlegal.tn.gov.in',
    workingHours: 'Monday - Saturday: 10:00 AM - 5:45 PM',
    freeLegalAidEligible: true,
    pinCodesServed: ['600001', '600004', '600018', '600028', '600034', '600104']
  },
  {
    id: 'dlsa-hyderabad',
    name: 'District Legal Services Authority (DLSA), Hyderabad',
    type: 'DLSA',
    state: 'Telangana',
    district: 'Hyderabad',
    address: 'City Civil Court Complex, Purani Haveli, Hyderabad, Telangana - 500002',
    helpline: '040-24522818 / 15100',
    email: 'dlsa-hyd@telangana.gov.in',
    website: 'https://tsslsa.telangana.gov.in',
    workingHours: 'Monday - Saturday: 10:30 AM - 5:00 PM',
    freeLegalAidEligible: true,
    pinCodesServed: ['500001', '500002', '500003', '500004', '500081', '500084']
  },
  {
    id: 'dlsa-lucknow',
    name: 'District Legal Services Authority (DLSA), Lucknow',
    type: 'DLSA',
    state: 'Uttar Pradesh',
    district: 'Lucknow',
    address: 'Collectorate Compound, Kaiserbagh, Lucknow, Uttar Pradesh - 226001',
    helpline: '0522-2615462 / 15100',
    email: 'dlsa-lucknow@up.gov.in',
    website: 'https://upslsa.up.nic.in',
    workingHours: 'Monday - Saturday: 10:00 AM - 5:00 PM',
    freeLegalAidEligible: true,
    pinCodesServed: ['226001', '226002', '226010', '226016', '226024']
  },
  {
    id: 'dlsa-kolkata',
    name: 'District Legal Services Authority (DLSA), Kolkata',
    type: 'DLSA',
    state: 'West Bengal',
    district: 'Kolkata',
    address: 'City Civil Court Building, 2 & 3 Kiran Shankar Roy Road, Kolkata - 700001',
    helpline: '033-22485544 / 15100',
    email: 'dlsa.kolkata@wb.gov.in',
    website: 'https://wblegal.gov.in',
    workingHours: 'Monday - Saturday: 10:00 AM - 5:00 PM',
    freeLegalAidEligible: true,
    pinCodesServed: ['700001', '700019', '700020', '700026', '700032']
  }
];

export const FREE_LEGAL_AID_CRITERIA = [
  {
    id: 'women-children',
    title: 'Women & Children',
    lawSection: 'Section 12(c) of LSA Act, 1987',
    description: 'All women and children are entitled to 100% free legal aid regardless of their income.'
  },
  {
    id: 'sc-st',
    title: 'Members of SC / ST Communities',
    lawSection: 'Section 12(a) of LSA Act, 1987',
    description: 'Members of Scheduled Castes and Scheduled Tribes qualify automatically for free legal representation.'
  },
  {
    id: 'income-bracket',
    title: 'Low Income Citizens (< ₹3 Lakh/yr)',
    lawSection: 'Section 12(h) of LSA Act, 1987',
    description: 'Citizens whose annual income does not exceed statutory limits (up to ₹3 Lakhs in most states, ₹5 Lakhs in Delhi/Supreme Court).'
  },
  {
    id: 'custody',
    title: 'Persons in Custody or Prison',
    lawSection: 'Section 12(g) of LSA Act, 1987',
    description: 'Any person detained in police custody, protective homes, juvenile homes, or central prisons.'
  },
  {
    id: 'disability',
    title: 'Persons with Disabilities',
    lawSection: 'Section 12(d) of LSA Act, 1987',
    description: 'Persons with certified benchmark disabilities under the Rights of Persons with Disabilities Act, 2016.'
  },
  {
    id: 'disaster-victims',
    title: 'Victims of Trafficking, Riots or Disasters',
    lawSection: 'Section 12(b) & (e) of LSA Act, 1987',
    description: 'Victims of human trafficking, mass disaster, ethnic violence, flood, drought, earthquake, or industrial accidents.'
  }
];
