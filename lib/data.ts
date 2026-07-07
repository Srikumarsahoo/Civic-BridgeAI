import type {
  Complaint,
  DepartmentLoad,
  LanguageCode,
  ServiceCategory,
  CivicService,
  TransparencyMetric
} from "./types";

export const languages: { code: LanguageCode; label: string; localName: string }[] = [
  { code: "en", label: "English", localName: "English" },
  { code: "hi", label: "Hindi", localName: "हिन्दी" },
  { code: "bn", label: "Bengali", localName: "বাংলা" },
  { code: "ta", label: "Tamil", localName: "தமிழ்" },
  { code: "te", label: "Telugu", localName: "తెలుగు" },
  { code: "mr", label: "Marathi", localName: "मराठी" },
  { code: "kn", label: "Kannada", localName: "ಕನ್ನಡ" },
  { code: "ml", label: "Malayalam", localName: "മലയാളം" },
  { code: "gu", label: "Gujarati", localName: "ગુજરાતી" },
  { code: "pa", label: "Punjabi", localName: "ਪੰਜਾਬੀ" },
  { code: "ur", label: "Urdu", localName: "اردو" }
];

export const uiLabels: Record<LanguageCode, Record<string, string>> = {
  en: {
    dashboard: "Citizen dashboard",
    ask: "Ask CivicBridge",
    report: "Report an issue",
    track: "Track complaint",
    documents: "Documents",
    transparency: "Transparency",
    admin: "Department view"
  },
  hi: {
    dashboard: "नागरिक डैशबोर्ड",
    ask: "CivicBridge से पूछें",
    report: "समस्या दर्ज करें",
    track: "शिकायत ट्रैक करें",
    documents: "दस्तावेज",
    transparency: "पारदर्शिता",
    admin: "विभाग दृश्य"
  },
  bn: {
    dashboard: "নাগরিক ড্যাশবোর্ড",
    ask: "CivicBridge-কে জিজ্ঞাসা করুন",
    report: "সমস্যা জানান",
    track: "অভিযোগ ট্র্যাক করুন",
    documents: "নথি",
    transparency: "স্বচ্ছতা",
    admin: "বিভাগ ভিউ"
  },
  ta: {
    dashboard: "குடிமக்கள் பலகை",
    ask: "CivicBridge-யிடம் கேளுங்கள்",
    report: "பிரச்சினை தெரிவிக்கவும்",
    track: "புகாரை கண்காணிக்கவும்",
    documents: "ஆவணங்கள்",
    transparency: "வெளிப்படைத்தன்மை",
    admin: "துறை பார்வை"
  },
  te: {
    dashboard: "పౌర డ్యాష్బోర్డ్",
    ask: "CivicBridgeని అడగండి",
    report: "సమస్యను నివేదించండి",
    track: "ఫిర్యాదును ట్రాక్ చేయండి",
    documents: "పత్రాలు",
    transparency: "పారదర్శకత",
    admin: "శాఖ వీక్షణ"
  },
  mr: {
    dashboard: "नागरिक डॅशबोर्ड",
    ask: "CivicBridge ला विचारा",
    report: "समस्या नोंदवा",
    track: "तक्रार ट्रॅक करा",
    documents: "कागदपत्रे",
    transparency: "पारदर्शकता",
    admin: "विभाग दृश्य"
  },
  kn: {
    dashboard: "ನಾಗರಿಕ ಡ್ಯಾಶ್ಬೋರ್ಡ್",
    ask: "CivicBridge ಅನ್ನು ಕೇಳಿ",
    report: "ಸಮಸ್ಯೆ ವರದಿ ಮಾಡಿ",
    track: "ದೂರು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ",
    documents: "ದಾಖಲೆಗಳು",
    transparency: "ಪಾರದರ್ಶಕತೆ",
    admin: "ವಿಭಾಗ ನೋಟ"
  },
  ml: {
    dashboard: "പൗരൻ ഡാഷ്ബോർഡ്",
    ask: "CivicBridge-നോട് ചോദിക്കുക",
    report: "പ്രശ്നം റിപ്പോർട്ട് ചെയ്യുക",
    track: "പരാതി ട്രാക്ക് ചെയ്യുക",
    documents: "രേഖകൾ",
    transparency: "സുതാര്യത",
    admin: "വകുപ്പ് കാഴ്ച"
  },
  gu: {
    dashboard: "નાગરિક ડેશબોર્ડ",
    ask: "CivicBridge ને પૂછો",
    report: "સમસ્યા નોંધાવો",
    track: "ફરિયાદ ટ્રેક કરો",
    documents: "દસ્તાવેજો",
    transparency: "પારદર્શિતા",
    admin: "વિભાગ દૃશ્ય"
  },
  pa: {
    dashboard: "ਨਾਗਰਿਕ ਡੈਸ਼ਬੋਰਡ",
    ask: "CivicBridge ਨੂੰ ਪੁੱਛੋ",
    report: "ਸਮੱਸਿਆ ਦਰਜ ਕਰੋ",
    track: "ਸ਼ਿਕਾਇਤ ਟ੍ਰੈਕ ਕਰੋ",
    documents: "ਦਸਤਾਵੇਜ਼",
    transparency: "ਪਾਰਦਰਸ਼ਤਾ",
    admin: "ਵਿਭਾਗ ਦਰਸ਼ਨ"
  },
  ur: {
    dashboard: "شہری ڈیش بورڈ",
    ask: "CivicBridge سے پوچھیں",
    report: "مسئلہ رپورٹ کریں",
    track: "شکایت ٹریک کریں",
    documents: "دستاویزات",
    transparency: "شفافیت",
    admin: "محکمہ منظر"
  }
};

export const serviceCatalog: CivicService[] = [
  {
    id: "birth-certificate",
    serviceCode: "CERT-001",
    title: "Birth Certificate",
    category: "certificates",
    department: "Civil Registration Department",
    description: "Apply for a new birth certificate, correction, or additional copy.",
    eligibility: ["Birth registered in the local jurisdiction", "Parent or legal guardian may apply"],
    documents: ["Hospital birth record", "Parent identity proof", "Parent address proof"],
    optionalDocuments: ["Affidavit for delayed registration", "Existing certificate copy for correction"],
    fee: "Free to Rs 50 depending on copy type",
    timeline: "3 to 7 working days",
    onlineChannel: "Municipal e-services portal",
    officeChannel: "Ward civil registration counter",
    escalationContact: "Registrar grievance desk",
    keywords: ["birth", "certificate", "newborn", "correction", "copy"],
    popularity: 96
  },
  {
    id: "income-certificate",
    serviceCode: "CERT-014",
    title: "Income Certificate",
    category: "certificates",
    department: "Revenue Department",
    description: "Certificate used for scholarships, subsidies, fee waivers, and welfare schemes.",
    eligibility: ["Resident of the jurisdiction", "Applicant has verifiable household income"],
    documents: ["Identity proof", "Address proof", "Salary slip or self-declaration", "Bank statement"],
    optionalDocuments: ["Employer letter", "Ration card", "Tax return if available"],
    fee: "Rs 20 to Rs 60",
    timeline: "7 to 15 working days",
    onlineChannel: "State revenue services portal",
    officeChannel: "Taluk, tehsil, or revenue office",
    escalationContact: "Deputy tahsildar public grievance cell",
    keywords: ["income", "certificate", "scholarship", "subsidy", "fee waiver"],
    popularity: 90
  },
  {
    id: "property-tax",
    serviceCode: "TAX-022",
    title: "Property Tax Payment",
    category: "utilities",
    department: "Municipal Tax Department",
    description: "Pay property tax, download receipt, and check dues for residential or commercial property.",
    eligibility: ["Property owner or authorized payer", "Valid property ID or assessment number"],
    documents: ["Property ID", "Registered mobile number", "Previous tax receipt if available"],
    optionalDocuments: ["Sale deed for mutation follow-up", "Occupancy certificate"],
    fee: "As per assessment",
    timeline: "Instant receipt after payment",
    onlineChannel: "Municipal tax payment portal",
    officeChannel: "Municipal tax collection center",
    escalationContact: "Zonal tax officer",
    keywords: ["property", "tax", "receipt", "assessment", "dues"],
    popularity: 88
  },
  {
    id: "streetlight-repair",
    serviceCode: "STR-104",
    title: "Streetlight Repair",
    category: "streets",
    department: "Public Works and Electrical Department",
    description: "Report broken, flickering, or unsafe streetlights with location details.",
    eligibility: ["Any citizen can report", "Issue must be in a public area"],
    documents: ["Location or landmark", "Photo if available"],
    optionalDocuments: ["Pole number", "Nearby house number"],
    fee: "Free",
    timeline: "24 to 72 hours",
    onlineChannel: "CivicBridge complaint flow",
    officeChannel: "Ward engineering office",
    escalationContact: "Assistant electrical engineer",
    keywords: ["streetlight", "light", "dark", "pole", "safety"],
    popularity: 84
  },
  {
    id: "pothole-repair",
    serviceCode: "STR-108",
    title: "Pothole or Road Damage",
    category: "streets",
    department: "Roads and Public Works Department",
    description: "Report potholes, broken roads, unsafe trenches, or damaged footpaths.",
    eligibility: ["Any citizen can report", "Issue must affect a public road or footpath"],
    documents: ["Location or landmark", "Photo if available", "Short issue description"],
    optionalDocuments: ["GPS location", "Traffic impact note"],
    fee: "Free",
    timeline: "3 to 10 working days depending on severity",
    onlineChannel: "CivicBridge complaint flow",
    officeChannel: "Ward public works office",
    escalationContact: "Executive engineer grievance desk",
    keywords: ["pothole", "road", "footpath", "accident", "repair"],
    popularity: 93
  },
  {
    id: "ration-card",
    serviceCode: "WEL-045",
    title: "Ration Card Update",
    category: "welfare",
    department: "Food and Civil Supplies Department",
    description: "Apply for a new ration card, update members, address, or card category.",
    eligibility: ["Resident household", "Meets local food security rules"],
    documents: ["Identity proof", "Address proof", "Family member details", "Existing ration card if updating"],
    optionalDocuments: ["Income certificate", "Gas connection details"],
    fee: "Usually free or nominal printing fee",
    timeline: "15 to 30 working days",
    onlineChannel: "Food department portal",
    officeChannel: "Fair price shop or food inspector office",
    escalationContact: "District supply officer",
    keywords: ["ration", "food", "family", "address", "welfare"],
    popularity: 82
  },
  {
    id: "pension-scheme",
    serviceCode: "WEL-072",
    title: "Senior Citizen Pension",
    category: "welfare",
    department: "Social Welfare Department",
    description: "Check eligibility and apply for old-age pension or related welfare assistance.",
    eligibility: ["Resident senior citizen", "Income within scheme limit", "Bank account for direct benefit transfer"],
    documents: ["Age proof", "Identity proof", "Address proof", "Bank passbook", "Income certificate"],
    optionalDocuments: ["Disability certificate if applicable", "BPL card"],
    fee: "Free",
    timeline: "30 to 45 working days",
    onlineChannel: "Social welfare portal",
    officeChannel: "Block development or social welfare office",
    escalationContact: "District social welfare officer",
    keywords: ["pension", "senior", "old age", "welfare", "benefit"],
    popularity: 79
  },
  {
    id: "scholarship",
    serviceCode: "EDU-031",
    title: "Student Scholarship",
    category: "education",
    department: "Education Department",
    description: "Find relevant scholarships and prepare application documents for students.",
    eligibility: ["Student enrolled in recognized institution", "Meets income or merit criteria"],
    documents: ["Student ID", "Income certificate", "Previous marksheet", "Bank account", "Caste certificate if applicable"],
    optionalDocuments: ["Disability certificate", "Hostel certificate"],
    fee: "Free",
    timeline: "Varies by scheme cycle",
    onlineChannel: "Scholarship portal",
    officeChannel: "Institution scholarship desk",
    escalationContact: "District education officer",
    keywords: ["scholarship", "student", "education", "income", "marksheet"],
    popularity: 86
  },
  {
    id: "clinic-appointment",
    serviceCode: "HLT-011",
    title: "Public Health Clinic Appointment",
    category: "health",
    department: "Health Department",
    description: "Find nearby public health clinics and prepare for appointment booking.",
    eligibility: ["Open to residents", "Emergency cases should call emergency services directly"],
    documents: ["Identity proof", "Previous prescription if available", "Health card if available"],
    optionalDocuments: ["Lab reports", "Referral letter"],
    fee: "Free or nominal registration fee",
    timeline: "Same day to 3 days",
    onlineChannel: "Health appointment portal",
    officeChannel: "Primary health center counter",
    escalationContact: "Medical officer in charge",
    keywords: ["health", "clinic", "doctor", "appointment", "medicine"],
    popularity: 76
  },
  {
    id: "business-license",
    serviceCode: "BUS-009",
    title: "Trade or Business License",
    category: "business",
    department: "Municipal Licensing Department",
    description: "Apply for a small business, shop, food, or trade license.",
    eligibility: ["Business operating in jurisdiction", "Premises compliant with local rules"],
    documents: ["Identity proof", "Address proof", "Rental agreement or ownership proof", "Business details"],
    optionalDocuments: ["Fire safety NOC", "Food safety registration", "Pollution NOC if applicable"],
    fee: "Depends on business category",
    timeline: "7 to 21 working days",
    onlineChannel: "Municipal licensing portal",
    officeChannel: "Municipal licensing counter",
    escalationContact: "Licensing superintendent",
    keywords: ["license", "business", "shop", "trade", "permit"],
    popularity: 73
  }
];

export const complaintSamples: Complaint[] = [
  {
    id: "c1",
    trackingId: "CB-2026-1048",
    category: "streets",
    serviceCode: "STR-108",
    title: "Large pothole near bus stop",
    description: "Big pothole near 5th Main bus stop. Two bikes slipped yesterday.",
    cleanDescription:
      "A large pothole near the 5th Main bus stop is creating a safety hazard. Two two-wheelers reportedly slipped at this location yesterday.",
    location: "5th Main Road, near Ward 12 bus stop",
    urgency: "high",
    department: "Roads and Public Works Department",
    status: "in_progress",
    slaHours: 120,
    createdAt: "2026-07-04T10:30:00+05:30",
    contactMasked: "ra****@mail.com",
    language: "en",
    timeline: [
      { status: "submitted", note: "Complaint received with road damage category.", actor: "CivicBridge AI", date: "2026-07-04 10:30" },
      { status: "assigned", note: "Assigned to ward road inspector.", actor: "Ward engineer", date: "2026-07-04 12:10" },
      { status: "inspection", note: "Inspection scheduled and safety cone requested.", actor: "Road inspector", date: "2026-07-05 09:00" },
      { status: "in_progress", note: "Repair crew assigned for patching.", actor: "Public Works Department", date: "2026-07-06 16:20" }
    ]
  },
  {
    id: "c2",
    trackingId: "CB-2026-2210",
    category: "streets",
    serviceCode: "STR-104",
    title: "Streetlight not working",
    description: "Streetlight in front of community hall is dead for four days.",
    cleanDescription:
      "The streetlight in front of the community hall has not been working for four days, reducing visibility at night.",
    location: "Community Hall Road, Ward 8",
    urgency: "normal",
    department: "Public Works and Electrical Department",
    status: "resolved",
    slaHours: 72,
    createdAt: "2026-07-01T19:05:00+05:30",
    contactMasked: "98******41",
    language: "en",
    timeline: [
      { status: "submitted", note: "Complaint received with location details.", actor: "CivicBridge AI", date: "2026-07-01 19:05" },
      { status: "assigned", note: "Assigned to electrical maintenance team.", actor: "Electrical desk", date: "2026-07-02 09:20" },
      { status: "resolved", note: "LED driver replaced and light verified after sunset.", actor: "Maintenance team", date: "2026-07-03 20:10" }
    ]
  }
];

export const transparencyMetrics: TransparencyMetric[] = [
  { label: "Complaints this month", value: "4,812", detail: "Across 42 wards", trend: "+12% citizen reporting" },
  { label: "Resolved within SLA", value: "82%", detail: "Roads, utilities, welfare", trend: "+7% from last month" },
  { label: "Average first response", value: "3.8 hrs", detail: "From submission to assignment", trend: "28 min faster" },
  { label: "AI document checks", value: "18,430", detail: "Prevented incomplete visits", trend: "31% fewer repeats" }
];

export const departmentLoads: DepartmentLoad[] = [
  { department: "Roads and Public Works", open: 318, resolved: 1190, sla: 78 },
  { department: "Electrical Maintenance", open: 122, resolved: 860, sla: 91 },
  { department: "Revenue", open: 447, resolved: 1320, sla: 74 },
  { department: "Social Welfare", open: 281, resolved: 760, sla: 69 },
  { department: "Health", open: 94, resolved: 540, sla: 88 }
];

export function searchServices(query: string, category?: ServiceCategory) {
  const normalized = query.trim().toLowerCase();
  const tokens = normalized
    .split(/[^a-z0-9]+/i)
    .filter((token) => token.length > 2)
    .filter((token) => !["what", "need", "with", "from", "that", "this", "please", "documents"].includes(token));

  return serviceCatalog
    .map((service) => {
      const matchesCategory = category ? service.category === category : true;
      const haystack = [
        service.title,
        service.description,
        service.department,
        service.serviceCode,
        ...service.keywords
      ]
        .join(" ")
        .toLowerCase();
      const directMatch = normalized && haystack.includes(normalized) ? 8 : 0;
      const tokenScore = tokens.reduce((score, token) => score + (haystack.includes(token) ? 1 : 0), 0);
      return {
        service,
        score: matchesCategory ? directMatch + tokenScore : -1
      };
    })
    .filter(({ score }) => score >= 0 && (!normalized || score > 0))
    .sort((a, b) => b.score - a.score || b.service.popularity - a.service.popularity)
    .map(({ service }) => service);
}

export function getServiceById(id: string) {
  return serviceCatalog.find((service) => service.id === id);
}

export function getServiceByCode(serviceCode: string) {
  return serviceCatalog.find((service) => service.serviceCode === serviceCode);
}

export function getComplaintByTrackingId(trackingId: string, extras: Complaint[] = []) {
  const normalized = trackingId.trim().toUpperCase();
  return [...extras, ...complaintSamples].find((complaint) => complaint.trackingId.toUpperCase() === normalized);
}

export function createTrackingId() {
  return `CB-2026-${Math.floor(1000 + Math.random() * 9000)}`;
}

export function inferServiceFromText(text: string) {
  const normalized = text.toLowerCase();
  return (
    serviceCatalog.find((service) =>
      service.keywords.some((keyword) => normalized.includes(keyword.toLowerCase()))
    ) ?? serviceCatalog.find((service) => service.id === "pothole-repair")!
  );
}

export function maskContact(contact: string) {
  if (!contact.trim()) return "anonymous";
  if (contact.includes("@")) {
    const [name, domain] = contact.split("@");
    return `${name.slice(0, 2)}****@${domain}`;
  }
  return `${contact.slice(0, 2)}******${contact.slice(-2)}`;
}

export function simplifyComplaint(description: string, location: string) {
  const clean = description.trim().replace(/\s+/g, " ");
  return `${clean}${clean.endsWith(".") ? "" : "."} Location: ${location.trim()}. Please inspect and route to the responsible department.`;
}
