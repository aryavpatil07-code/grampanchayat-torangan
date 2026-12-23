// Seed data transcribed from the Figma prototype (Grampanchayat Torangan).
// Used as the starting template for any section not yet saved in the database.

export const VILLAGES = ["तोरंगण", "मेटकवरा", "हेडपाडा"] as const;

// Government scheme master list (योजना)
export const SCHEMES = [
  "पीएम-किसान सन्मान निधी",
  "मुख्यमंत्री माझी लाडकी बहीण योजना",
  "प्रधानमंत्री आवास (घरकुल) योजना",
  "महात्मा ज्योतिराव फुले जन आरोग्य योजना",
  "पीक विमा योजना",
  "संजय गांधी निराधार अनुदान योजना",
] as const;

export const RELATIONS = [
  "कुटुंब प्रमुख",
  "पत्नी",
  "मुलगा",
  "मुलगी",
  "आई",
  "वडील",
  "भाऊ",
  "बहीण",
  "इतर",
] as const;

export interface AppData {
  // Section 1 — ग्रामपंचायत नोंदवही
  nondvahi: FamilyRow[];
  // Section 2 — भौगोलिक क्षेत्र
  bhogolik: {
    totalArea: number;
    landUse: { name: string; area: number; color: string }[];
    bagayatiCrops: CropRow[];
    jirayatiCrops: CropRow[];
    farmersMale: FarmerRow[];
    farmersFemale: FarmerRow[];
  };
  // Section 3 — शिक्षण व्यवस्था
  shikshan: {
    staff: AnganwadiStaff[];
    children: ChildRow[];
    facilities: Facility[];
    teachers: ClassTeacher[];
    matrix: ClassCount[];
    schoolFacilities: Facility[];
  };
  // Section 4 — आरोग्य उपकेंद्र
  aarogya: {
    staff: HealthStaff[];
    facilities: Facility[];
  };
  // Section 5 — गावातील सुविधा
  suvidha: VillageFacilityRow[];
  // Section 6 — पाणी पुरवठा योजना
  pani: Record<string, WaterRow[]>;
  // Section 7 — आवास योजना
  aawas: { schemes: Scheme[]; beneficiaries: BeneficiaryRow[] };
  // Section 8 — समित्या व गट
  samitya: { committees: Committee[]; members: MemberRow[] };
  // Section 9 — बचत गट
  bachatgat: BachatRow[];
  // Section 10 — आपले सरकार सेवा केंद्र
  assk: { operators: Operator[]; services: ServiceRow[] };
  // Section 11 — कर वसुली
  karVasuli: TaxRow[];
}

export interface SchemeBenefit {
  id: string;
  name: string;
  year: string;
  detail: string;
}
export interface Member {
  id: string;
  name: string;
  relation: string;
  gender: "पुरुष" | "स्त्री";
  age: number;
  mobile: string;
  schemes: SchemeBenefit[];
}
export interface FamilyRow {
  id: string;
  kutumbNo: string;
  milkatNo: string;
  pramukh: string;
  prabhag: string;
  mobile: string;
  members: Member[];
}
export interface CropRow {
  id: string;
  name: string;
  area: number;
  season: string;
}
export interface FarmerRow {
  id: string;
  name: string;
  survey: string;
  landType: string;
  area: number;
  crops: string;
  mobile: string;
}
export interface AnganwadiStaff {
  id: string;
  role: string;
  name: string;
  mobile: string;
  photo?: string;
}
export interface ChildRow {
  id: string;
  name: string;
  age: string;
  weight: string;
  height: string;
}
export interface ClassTeacher {
  id: string;
  cls: string;
  clsEn: string;
  name: string;
  mobile: string;
  photo?: string;
}
export interface ClassCount {
  id: string;
  cls: string;
  clsEn: string;
  boys: number;
  girls: number;
}
export interface Facility {
  id: string;
  name: string;
  available: "होय" | "नाही";
}
export interface HealthStaff {
  id: string;
  name: string;
  post: string;
  postColor: string;
  mobile: string;
  photo?: string;
}
export interface VillageFacilityRow {
  id: string;
  icon: string;
  name: string;
  available: "होय" | "नाही";
  place: string;
  pramukh: string;
  mobile: string;
}
export interface WaterRow {
  id: string;
  name: string;
  mobile: string;
  house: string;
  prabhag: string;
  pump: string;
  meter: "होय" | "नाही";
  meterNo: string;
  solar: string;
  status: "सक्रिय" | "बंद";
}
export interface Scheme {
  id: string;
  name: string;
  sub: string;
  count?: number;
}
export interface BeneficiaryRow {
  id: string;
  name: string;
  village: string;
  sanction: string;
  tappa: string;
  status: "Completed" | "In Progress" | "Pending";
  installment: string;
  note: string;
}
export interface Committee {
  id: string;
  name: string;
  group: string;
  period: string;
  count: number;
}
export interface MemberRow {
  id: string;
  committee: string;
  name: string;
  post: string;
  postType: string;
  mobile: string;
  ward: string;
}
export interface BachatRow {
  id: string;
  name: string;
  founded: string;
  business: string;
  loanDate: string;
  loanAmount: number;
  members: number;
}
export interface Operator {
  id: string;
  name: string;
  role: string;
  mobile: string;
  photo?: string;
}
export interface ServiceRow {
  id: string;
  name: string;
  provider: "ASSK" | "Grampanchayat";
  type: string;
  available: "होय" | "नाही";
  docs: string;
  fee: string;
}
export interface TaxRow {
  id: string;
  name: string;
  demandPrev: number;
  demandCurr: number;
  collected: number;
  method: string;
  isTotal?: boolean;
}

export const SEED: AppData = {
  nondvahi: [
    {
      id: "f1", kutumbNo: "KUT-101", milkatNo: "MIL-042", pramukh: "रामेश्वर तुकाराम गावित",
      prabhag: "प्रभाग २ · अनु. जमाती", mobile: "9823011402",
      members: [
        { id: "m1", name: "रामेश्वर तुकाराम गावित", relation: "कुटुंब प्रमुख", gender: "पुरुष", age: 48, mobile: "9823011402", schemes: [
          { id: "s1", name: "पीएम-किसान सन्मान निधी", year: "2024", detail: "रु. ६,०००/वर्ष (३ हप्ते)" },
          { id: "s2", name: "पीक विमा योजना", year: "2023", detail: "रु. १८,४०० खरीप नुकसान भरपाई" },
        ]},
        { id: "m2", name: "सुनिता रामेश्वर गावित", relation: "पत्नी", gender: "स्त्री", age: 43, mobile: "9823011409", schemes: [
          { id: "s3", name: "मुख्यमंत्री माझी लाडकी बहीण योजना", year: "2024", detail: "दरमहा रु. १,५०० डीबीटी सुरू" },
        ]},
        { id: "m3", name: "प्रतिक रामेश्वर गावित", relation: "मुलगा", gender: "पुरुष", age: 21, mobile: "9175422018", schemes: [
          { id: "s4", name: "महात्मा ज्योतिराव फुले जन आरोग्य योजना", year: "2024", detail: "कौटुंबिक आरोग्य कार्ड संलग्न" },
        ]},
        { id: "m4", name: "वैष्णवी रामेश्वर गावित", relation: "मुलगी", gender: "स्त्री", age: 18, mobile: "9175422019", schemes: [] },
        { id: "m5", name: "शांताबाई तुकाराम गावित", relation: "आई", gender: "स्त्री", age: 72, mobile: "", schemes: [
          { id: "s5", name: "संजय गांधी निराधार अनुदान योजना", year: "2022", detail: "दरमहा रु. १,५०० पेन्शन" },
        ]},
      ],
    },
    {
      id: "f2", kutumbNo: "KUT-102", milkatNo: "MIL-019", pramukh: "गणेश भीमराव भोये",
      prabhag: "प्रभाग १ · ओबीसी", mobile: "9422108734",
      members: [
        { id: "m6", name: "गणेश भीमराव भोये", relation: "कुटुंब प्रमुख", gender: "पुरुष", age: 45, mobile: "9422108734", schemes: [
          { id: "s6", name: "पीएम-किसान सन्मान निधी", year: "2024", detail: "रु. ६,०००/वर्ष (३ हप्ते)" },
        ]},
        { id: "m7", name: "सविता गणेश भोये", relation: "पत्नी", gender: "स्त्री", age: 40, mobile: "9422108735", schemes: [
          { id: "s7", name: "मुख्यमंत्री माझी लाडकी बहीण योजना", year: "2024", detail: "दरमहा रु. १,५०० डीबीटी सुरू" },
        ]},
        { id: "m8", name: "रोहित गणेश भोये", relation: "मुलगा", gender: "पुरुष", age: 15, mobile: "", schemes: [] },
      ],
    },
    {
      id: "f3", kutumbNo: "KUT-103", milkatNo: "MIL-087", pramukh: "वंदना सुधाकरराव कुलकर्णी",
      prabhag: "प्रभाग ३ · खुला", mobile: "9765403311",
      members: [
        { id: "m9", name: "वंदना सुधाकरराव कुलकर्णी", relation: "कुटुंब प्रमुख", gender: "स्त्री", age: 50, mobile: "9765403311", schemes: [
          { id: "s8", name: "संजय गांधी निराधार अनुदान योजना", year: "2023", detail: "दरमहा रु. १,५०० पेन्शन" },
        ]},
        { id: "m10", name: "अजय सुधाकर कुलकर्णी", relation: "मुलगा", gender: "पुरुष", age: 22, mobile: "9765403312", schemes: [] },
        { id: "m11", name: "स्नेहा सुधाकर कुलकर्णी", relation: "मुलगी", gender: "स्त्री", age: 19, mobile: "9765403313", schemes: [
          { id: "s9", name: "मुख्यमंत्री माझी लाडकी बहीण योजना", year: "2024", detail: "दरमहा रु. १,५०० डीबीटी सुरू" },
        ]},
      ],
    },
    {
      id: "f4", kutumbNo: "KUT-104", milkatNo: "MIL-114", pramukh: "मारुती सोमा महाले",
      prabhag: "प्रभाग ४ · अनु. जमाती", mobile: "9921847760",
      members: [
        { id: "m12", name: "मारुती सोमा महाले", relation: "कुटुंब प्रमुख", gender: "पुरुष", age: 52, mobile: "9921847760", schemes: [
          { id: "s10", name: "पीएम-किसान सन्मान निधी", year: "2024", detail: "रु. ६,०००/वर्ष (३ हप्ते)" },
        ]},
        { id: "m13", name: "लता मारुती महाले", relation: "पत्नी", gender: "स्त्री", age: 46, mobile: "9921847761", schemes: [
          { id: "s11", name: "मुख्यमंत्री माझी लाडकी बहीण योजना", year: "2024", detail: "दरमहा रु. १,५०० डीबीटी सुरू" },
        ]},
        { id: "m14", name: "सागर मारुती महाले", relation: "मुलगा", gender: "पुरुष", age: 20, mobile: "9921847762", schemes: [] },
        { id: "m15", name: "पूजा मारुती महाले", relation: "मुलगी", gender: "स्त्री", age: 17, mobile: "", schemes: [
          { id: "s12", name: "महात्मा ज्योतिराव फुले जन आरोग्य योजना", year: "2024", detail: "कौटुंबिक आरोग्य कार्ड संलग्न" },
        ]},
      ],
    },
  ],
  bhogolik: {
    totalArea: 1450,
    landUse: [
      { name: "बागायती", area: 420, color: "#17512f" },
      { name: "जिरायती", area: 580, color: "#2f9d59" },
      { name: "गायरान", area: 135, color: "#8ad3a4" },
      { name: "गावठाण", area: 85, color: "#1f7d44" },
      { name: "वन-जमीन", area: 230, color: "#53b778" },
    ],
    bagayatiCrops: [
      { id: "bc1", name: "ऊस", area: 125.0, season: "बागायती" },
      { id: "bc2", name: "केळी", area: 88.0, season: "बागायती" },
      { id: "bc3", name: "कांदा", area: 46.0, season: "रब्बी / उन्हाळी" },
      { id: "bc4", name: "भाजीपाला", area: 47.0, season: "खरीप / रब्बी" },
    ],
    jirayatiCrops: [
      { id: "jc1", name: "ज्वारी", area: 185.0, season: "खरीप" },
      { id: "jc2", name: "बाजरी", area: 130.0, season: "खरीप" },
      { id: "jc3", name: "तूर", area: 95.0, season: "खरीप / रब्बी" },
      { id: "jc4", name: "हरभरा", area: 102.0, season: "रब्बी" },
      { id: "jc5", name: "सोयाबीन", area: 68.0, season: "खरीप" },
    ],
    farmersMale: [
      { id: "fm1", name: "राजेश्वर तुकाराम गावित", survey: "१२३/२", landType: "बागायती", area: 3.4, crops: "ऊस, केळी", mobile: "9823011402" },
      { id: "fm2", name: "गणेश भीमराव भोये", survey: "४५६/१", landType: "जिरायती", area: 2.0, crops: "तूर, बाजरी", mobile: "9422108734" },
      { id: "fm3", name: "मारुती सोमा महाले", survey: "७८९/३", landType: "बागायती", area: 2.1, crops: "भाजीपाला, कांदा", mobile: "9921847760" },
      { id: "fm4", name: "प्रकाश भाऊ पाटोळे", survey: "३२१/५", landType: "बागायती", area: 4.2, crops: "ऊस, सोयाबीन", mobile: "9850123498" },
    ],
    farmersFemale: [
      { id: "ff1", name: "वंदना रमेश गावित", survey: "२३४/१", landType: "बागायती", area: 1.9, crops: "कांदा, भाजीपाला", mobile: "9823011483" },
      { id: "ff2", name: "सुनंदा प्रकाश भोये", survey: "५६७/२", landType: "जिरायती", area: 2.5, crops: "ज्वारी, तूर", mobile: "9765403322" },
      { id: "ff3", name: "लक्ष्मी मारुती महाले", survey: "८९०/४", landType: "जिरायती", area: 1.6, crops: "बाजरी, हरभरा", mobile: "9921847761" },
    ],
  },
  shikshan: {
    staff: [
      { id: "as1", role: "अंगणवाडी सेविका", name: "सविता रमेश गावित", mobile: "9823456101" },
      { id: "as2", role: "अंगणवाडी मदतनीस", name: "मंगला प्रकाश भोये", mobile: "9422891845" },
    ],
    children: [
      { id: "ch1", name: "अथर्व संदीप गावित", age: "4 वर्षे", weight: "14.8 kg", height: "98 cm" },
      { id: "ch2", name: "सई गणेश भोये", age: "3.5 वर्षे", weight: "13.4 kg", height: "93 cm" },
      { id: "ch3", name: "विराज मारुती महाले", age: "5 वर्षे", weight: "16.5 kg", height: "104 cm" },
      { id: "ch4", name: "अरोही प्रकाश पाटोळे", age: "2.5 वर्षे", weight: "11.9 kg", height: "86 cm" },
      { id: "ch5", name: "रुद्र रमेश देशमुख", age: "4.5 वर्षे", weight: "15.6 kg", height: "101 cm" },
      { id: "ch6", name: "आर्या बाबू ठाकरे", age: "3 वर्षे", weight: "12.7 kg", height: "91 cm" },
    ],
    facilities: [
      { id: "af1", name: "पिण्याचे पाणी पुरवठा (Panipuravtha / Water Supply)", available: "होय" },
      { id: "af2", name: "शौचालय सुविधा (Shouchalay / Toilet Facility)", available: "होय" },
    ],
    teachers: [
      { id: "ct1", cls: "इयत्ता १ ली", clsEn: "Class 1", name: "सौ. वैशाली सुरेश जाधव", mobile: "9823110051" },
      { id: "ct2", cls: "इयत्ता २ री", clsEn: "Class 2", name: "श्री. महेश बाळू सोनवणे", mobile: "9823110052" },
      { id: "ct3", cls: "इयत्ता ३ री", clsEn: "Class 3", name: "सौ. पूजा प्रवीण निकम", mobile: "9823110053" },
      { id: "ct4", cls: "इयत्ता ४ थी", clsEn: "Class 4", name: "श्री. संतोष दत्तात्रय शिंदे", mobile: "9823110054" },
      { id: "ct5", cls: "इयत्ता ५ वी", clsEn: "Class 5", name: "सौ. नीता विशाल मोरे", mobile: "9823110055" },
      { id: "ct6", cls: "इयत्ता ६ वी", clsEn: "Class 6", name: "श्री. अमोल राजेंद्र भोसले", mobile: "9823110056" },
      { id: "ct7", cls: "इयत्ता ७ वी", clsEn: "Class 7", name: "श्री. किरण लक्ष्मण वाघ", mobile: "9823110057" },
    ],
    matrix: [
      { id: "mx1", cls: "इयत्ता १ ली", clsEn: "Class 1", boys: 14, girls: 12 },
      { id: "mx2", cls: "इयत्ता २ री", clsEn: "Class 2", boys: 16, girls: 15 },
      { id: "mx3", cls: "इयत्ता ३ री", clsEn: "Class 3", boys: 13, girls: 14 },
      { id: "mx4", cls: "इयत्ता ४ थी", clsEn: "Class 4", boys: 18, girls: 16 },
      { id: "mx5", cls: "इयत्ता ५ वी", clsEn: "Class 5", boys: 15, girls: 17 },
      { id: "mx6", cls: "इयत्ता ६ वी", clsEn: "Class 6", boys: 14, girls: 13 },
      { id: "mx7", cls: "इयत्ता ७ वी", clsEn: "Class 7", boys: 12, girls: 15 },
    ],
    schoolFacilities: [
      { id: "sf1", name: "पिण्याचे पाणी पुरवठा (Panipuravtha / Drinking Water Supply)", available: "होय" },
      { id: "sf2", name: "शौचालय सुविधा (Shouchalay / Toilets)", available: "होय" },
      { id: "sf3", name: "शालेय पोषण आहार (Mid-day Meal Kitchen)", available: "होय" },
      { id: "sf4", name: "वीज पुरवठा (Electricity Supply)", available: "होय" },
    ],
  },
  aarogya: {
    staff: [
      { id: "hs1", name: "डॉ. विद्या रमेश कुलकर्णी", post: "Community Health Officer (CHO / समुदाय आरोग्य अधिकारी)", postColor: "#1f7d44", mobile: "9823011458" },
      { id: "hs2", name: "डॉ. सुनिता प्रकाश गावित", post: "ANM (आरोग्य सेविका)", postColor: "#2f9d59", mobile: "9422108812" },
      { id: "hs3", name: "श्री. संदीप विठ्ठल महाले", post: "MPW (आरोग्य सेवक)", postColor: "#53b778", mobile: "9921847711" },
      { id: "hs4", name: "श्रीमती आशा गणेश भोये", post: "ASHA Worker (आशा स्वयंसेविका)", postColor: "#8ad3a4", mobile: "9765403399" },
      { id: "hs5", name: "डॉ. कविता मारुती पाटोळे", post: "ASHA Worker (आशा स्वयंसेविका)", postColor: "#8ad3a4", mobile: "9850123411" },
      { id: "hs6", name: "श्री. बाबू सोमा ठाकरे", post: "Attendant/Helper (मदतनीस/परिचर)", postColor: "#bbe6c9", mobile: "9823456199" },
    ],
    facilities: [
      { id: "hf1", name: "Prathamik Upchar (प्राथमिक उपचार / First Aid)", available: "होय" },
      { id: "hf2", name: "Lasikaran Seva (लसीकरण सेवा / Immunization)", available: "होय" },
      { id: "hf3", name: "Matrutva & Bal Sangopan (मातृत्व व बाल संगोपन)", available: "होय" },
      { id: "hf4", name: "Prasuti Seva (प्रसूती सेवा / Delivery Services)", available: "होय" },
      { id: "hf5", name: "Garbhavati Tapasni (गर्भवती महिला तपासणी / ANC)", available: "होय" },
      { id: "hf6", name: "Aushadh Puravtha (औषध पुरवठा / Medicine Supply)", available: "होय" },
      { id: "hf7", name: "Panipuravtha (पिण्याच्या पाण्याची सोय)", available: "होय" },
      { id: "hf8", name: "Shouchalay Facility (स्वच्छ शौचालय / Toilet)", available: "होय" },
      { id: "hf9", name: "Electricity & Power Backup (वीज पुरवठा / बॅकअप)", available: "नाही" },
    ],
  },
  suvidha: [
    { id: "v1", icon: "🏛️", name: "ग्रामपंचायत / प्रशासन", available: "होय", place: "प्रभाग १ - ग्रामपंचायत तेजारी", pramukh: "श्री. हरदास देशमुख", mobile: "9823011411" },
    { id: "v2", icon: "💪", name: "व्यायामशाळा / जिम", available: "होय", place: "प्रभाग २ - मारुती मंदिर जवळ", pramukh: "श्री. अमोल गावित", mobile: "9422108712" },
    { id: "v3", icon: "⚖️", name: "न्यायमंडळ", available: "नाही", place: "प्रभाग ३", pramukh: "–", mobile: "18-digit" },
    { id: "v4", icon: "🏃", name: "जॉगिंग ट्रॅक", available: "होय", place: "प्रभाग ४ - तलाव परिसर", pramukh: "श्री. गणेश भोये", mobile: "9850123415" },
    { id: "v5", icon: "📚", name: "अभ्यासिका", available: "होय", place: "प्रभाग २ - समाजमंदिर जवळ मराठा", pramukh: "श्रीम. सुनिता कुलकर्णी", mobile: "9765403318" },
    { id: "v6", icon: "💻", name: "ई-सत्यालय", available: "होय", place: "प्रभाग ४ - जिल्हा परिषद शाळा", pramukh: "श्री. दिलीप पाटील", mobile: "9823110044" },
    { id: "v7", icon: "🏢", name: "आपले सरकार सेवा केंद्र", available: "होय", place: "प्रभाग १ - ग्रामपंचायत कार्यालय", pramukh: "श्री. निखिल मोरे", mobile: "9921847720" },
    { id: "v8", icon: "⚽", name: "क्रीडांगण", available: "होय", place: "प्रभाग ५ - शाळा मैदान", pramukh: "श्री. मारुती महाले", mobile: "9921847760" },
    { id: "v9", icon: "🏯", name: "समाजमंदिर", available: "होय", place: "प्रभाग ३ - मुख्य चौक", pramukh: "श्री. बाबू ठाकरे", mobile: "9823456188" },
  ],
  pani: {
    तोरंगण: [
      { id: "w1", name: "रामेश्वर तुकाराम गावित", mobile: "9823011402", house: "H-101", prabhag: "प्रभाग ४ · गावठाण", pump: "5.0 HP", meter: "होय", meterNo: "MTR-TRG-101", solar: "1 Unit / 3 kW", status: "सक्रिय" },
      { id: "w2", name: "गणेश भीमराव भोये", mobile: "9422108734", house: "H-102", prabhag: "प्रभाग ३ · मारुती मंदिर", pump: "3.0 HP", meter: "होय", meterNo: "MTR-TRG-102", solar: "1 Unit / 2 kW", status: "सक्रिय" },
      { id: "w3", name: "वंदना सुधाकर कुलकर्णी", mobile: "9765403311", house: "H-103", prabhag: "प्रभाग ३ · शाळा परिसर", pump: "3.0 HP", meter: "नाही", meterNo: "N/A", solar: "1 Unit / 2 kW", status: "सक्रिय" },
      { id: "w4", name: "मारुती सोमा महाले", mobile: "9921847760", house: "H-104", prabhag: "प्रभाग ५ · आंबेडकर नगर", pump: "7.5 HP", meter: "होय", meterNo: "MTR-TRG-104", solar: "2 Units / 5 kW", status: "सक्रिय" },
      { id: "w5", name: "प्रकाश भाऊ पाटोळे", mobile: "9850123498", house: "H-105", prabhag: "प्रभाग ४ · हनुमान रस्ता", pump: "5.0 HP", meter: "नाही", meterNo: "N/A", solar: "1 Unit / 3 kW", status: "बंद" },
    ],
    मेटकवरा: [
      { id: "w6", name: "सुनील रामराव गावित", mobile: "9823110201", house: "M-201", prabhag: "मेटकवरा · मुख्य वस्ती", pump: "3.0 HP", meter: "होय", meterNo: "MTR-MTK-201", solar: "1 Unit / 2 kW", status: "सक्रिय" },
      { id: "w7", name: "दीपक गणपत भोये", mobile: "9422330155", house: "M-202", prabhag: "मेटकवरा · शाळेजवळ", pump: "5.0 HP", meter: "होय", meterNo: "MTR-MTK-202", solar: "1 Unit / 3 kW", status: "सक्रिय" },
      { id: "w8", name: "कविता सोमा महाले", mobile: "9765440123", house: "M-203", prabhag: "मेटकवरा · नदीकाठ", pump: "3.0 HP", meter: "नाही", meterNo: "N/A", solar: "1 Unit / 2 kW", status: "सक्रिय" },
    ],
    हेडपाडा: [
      { id: "w9", name: "संतोष बुधा गावित", mobile: "9823450678", house: "H-301", prabhag: "हेडपाडा · वरचा पाडा", pump: "3.0 HP", meter: "होय", meterNo: "MTR-HDP-301", solar: "1 Unit / 2 kW", status: "सक्रिय" },
      { id: "w10", name: "लता रमेश पाटोळे", mobile: "9921840099", house: "H-302", prabhag: "हेडपाडा · मधला पाडा", pump: "3.0 HP", meter: "नाही", meterNo: "N/A", solar: "1 Unit / 2 kW", status: "सक्रिय" },
      { id: "w11", name: "अनिल सखा ठाकरे", mobile: "9850120044", house: "H-303", prabhag: "हेडपाडा · खालचा पाडा", pump: "5.0 HP", meter: "होय", meterNo: "MTR-HDP-303", solar: "1 Unit / 3 kW", status: "सक्रिय" },
    ],
  },
  aawas: {
    schemes: [
      { id: "sc1", name: "प्रधानमंत्री आवास योजना - ग्रामीण", sub: "Pradhanmantri Aawas Gramin · Excel + Tappa 1 & 2" },
      { id: "sc2", name: "प्रधानमंत्री जनमन आवास योजना", sub: "Pradhanmantri Janman Aawas · Excel + Tappa 1 & 2" },
      { id: "sc3", name: "शबरी आवास योजना", sub: "Shabri Aawas Yojana", count: 2 },
      { id: "sc4", name: "प्रधानमंत्री आवास प्लस योजना", sub: "Pradhanmantri Aawas Plus Yojana", count: 1 },
      { id: "sc5", name: "रमाई आवास योजना", sub: "Ramai Aawas Yojana", count: 1 },
    ],
    beneficiaries: [
      { id: "b1", name: "राजेश्वर तुकाराम गावित", village: "Torangan", sanction: "MH-NSK-2026-101", tappa: "Tappa 1", status: "Completed", installment: "३ हप्ते पूर्ण (₹१,२०,०००)", note: "पात्रता पूर्ण व जिओ-टॅग" },
      { id: "b2", name: "गणेश भीमराव भोये", village: "Metkavra", sanction: "MH-NSK-2026-102", tappa: "Tappa 1", status: "In Progress", installment: "हप्ता २ सुरू (₹९०,०००)", note: "लिंटेल लेव्हल पूर्ण" },
      { id: "b3", name: "लक्ष्मी मारुती महाले", village: "Hedpada", sanction: "MH-NSK-2026-103", tappa: "Tappa 2", status: "In Progress", installment: "हप्ता १ पूर्ण (₹६०,०००)", note: "पाया बांधकाम सुरू" },
      { id: "b4", name: "प्रकाश भाऊ पाटोळे", village: "Torangan", sanction: "MH-NSK-2026-104", tappa: "Tappa 2", status: "Pending", installment: "मंजुरी प्रलंबित", note: "कागदपत्रे पडताळणी" },
    ],
  },
  samitya: {
    committees: [
      { id: "cm1", name: "Gram Water & Sanitation Committee", group: "Gram Panchayat Committees", period: "2025-2030", count: 2 },
      { id: "cm2", name: "School Management Committee (SMC)", group: "Gram Panchayat Committees", period: "2025-2030", count: 2 },
      { id: "cm3", name: "Village Health & Nutrition Committee", group: "Gram Panchayat Committees", period: "2025-2030", count: 0 },
      { id: "cm4", name: "Tanta Mukti Samiti", group: "Gram Panchayat Committees", period: "2025-2030", count: 1 },
      { id: "cm5", name: "Biodiversity Management Committee", group: "Gram Panchayat Committees", period: "2025-2030", count: 0 },
      { id: "cm6", name: "Forest Rights Committee (FRC)", group: "Gram Panchayat Committees", period: "2025-2030", count: 0 },
      { id: "cm7", name: "Disaster Management Committee", group: "Gram Panchayat Committees", period: "2025-2030", count: 0 },
      { id: "cm8", name: "Gram Sabha Social Audit Committee", group: "Gram Panchayat Committees", period: "2025-2030", count: 0 },
      { id: "cm9", name: "Savitribai Mahila Bachat Gat", group: "Mahila Bachat Gat", period: "2025-2030", count: 2 },
    ],
    members: [
      { id: "mb1", committee: "Gram Water & Sanitation Committee", name: "रामेश्वर तुकाराम गावित", post: "Chairman", postType: "अध्यक्ष", mobile: "9823011402", ward: "Torangan - प्रभाग १" },
      { id: "mb2", committee: "Gram Water & Sanitation Committee", name: "डॉ. सुनिता प्रकाश गावित", post: "Secretary", postType: "सचिव", mobile: "9422108812", ward: "Torangan - प्रभाग २" },
      { id: "mb3", committee: "School Management Committee (SMC)", name: "गणेश भीमराव भोये", post: "Chairman", postType: "अध्यक्ष", mobile: "9422108734", ward: "Torangan - प्रभाग २" },
      { id: "mb4", committee: "School Management Committee (SMC)", name: "श्री. मिलिंद जगन्नाथ पाटील", post: "Secretary", postType: "सचिव", mobile: "9823110044", ward: "Torangan - शाळा" },
      { id: "mb5", committee: "Tanta Mukti Samiti", name: "मारुती सोमा महाले", post: "Chairman", postType: "अध्यक्ष", mobile: "9921847760", ward: "Hedpada" },
      { id: "mb6", committee: "Savitribai Mahila Bachat Gat", name: "संगीता रामेश्वर गावित", post: "Chairman", postType: "अध्यक्ष", mobile: "9823011403", ward: "Torangan - प्रभाग १" },
      { id: "mb7", committee: "Savitribai Mahila Bachat Gat", name: "लक्ष्मी मारुती गावित", post: "Secretary", postType: "सचिव", mobile: "9921847761", ward: "Hedpada" },
      { id: "mb8", committee: "Sahyadri Shetkari Gat", name: "प्रकाश भाऊ पाटोळे", post: "Coordinator", postType: "समन्वयक", mobile: "9850123490", ward: "Metkavra" },
    ],
  },
  bachatgat: [
    { id: "bg1", name: "स्वातंत्रीबाई महिला बचत गट", founded: "03/08/2021", business: "Masala / Papad", loanDate: "06/15/2024", loanAmount: 150000, members: 4 },
    { id: "bg2", name: "विजया महिला बचत गट", founded: "08/15/2020", business: "Dairy", loanDate: "09/10/2024", loanAmount: 200000, members: 5 },
    { id: "bg3", name: "रमाई महिला बचत गट", founded: "01/26/2022", business: "Tailoring", loanDate: "07/19/2025", loanAmount: 100000, members: 4 },
    { id: "bg4", name: "अहिल्यादेवी बचत गट", founded: "05/31/2021", business: "Agriculture Processing", loanDate: "11/05/2024", loanAmount: 175000, members: 6 },
    { id: "bg5", name: "सह्याद्री महिला बचत गट", founded: "02/14/2023", business: "Handicraft", loanDate: "", loanAmount: 0, members: 2 },
    { id: "bg6", name: "आंबेडकर युवती बचत गट", founded: "11/12/2019", business: "Agriculture Processing", loanDate: "04/18/2024", loanAmount: 250000, members: 3 },
    { id: "bg7", name: "प्रगती महिला बचत गट", founded: "07/04/2022", business: "Masala / Papad", loanDate: "02/11/2025", loanAmount: 120000, members: 3 },
    { id: "bg8", name: "आनंदीबाई बचत गट", founded: "09/20/2021", business: "Tailoring", loanDate: "", loanAmount: 0, members: 2 },
    { id: "bg9", name: "सद्गुरू महिला बचत गट", founded: "04/11/2024", business: "Dairy", loanDate: "08/22/2024", loanAmount: 180000, members: 3 },
    { id: "bg10", name: "लक्ष्मीबाई बचत गट", founded: "06/15/2022", business: "Handicraft", loanDate: "03/04/2025", loanAmount: 90000, members: 2 },
    { id: "bg11", name: "गोदावरी महिला बचत गट", founded: "03/19/2022", business: "Masala / Papad", loanDate: "06/10/2024", loanAmount: 140000, members: 3 },
    { id: "bg12", name: "उमेद स्वयंसहायता गट", founded: "01/10/2024", business: "Tailoring", loanDate: "10/14/2024", loanAmount: 140000, members: 4 },
    { id: "bg13", name: "नवजीवन महिला बचत गट", founded: "01/10/2024", business: "Custom", loanDate: "", loanAmount: 0, members: 2 },
    { id: "bg14", name: "तोरंगण एकता बचत गट", founded: "10/02/2020", business: "Dairy", loanDate: "07/29/2024", loanAmount: 160000, members: 3 },
    { id: "bg15", name: "मेटकवरा महिला बचत गट", founded: "05/01/2022", business: "Agriculture Processing", loanDate: "01/08/2025", loanAmount: 110000, members: 3 },
    { id: "bg16", name: "जिजाऊ महिला बचत गट", founded: "07/21/2021", business: "Dairy", loanDate: "05/12/2024", loanAmount: 130000, members: 3 },
    { id: "bg17", name: "क्रांतीज्योती बचत गट", founded: "02/28/2023", business: "Handicraft", loanDate: "09/30/2024", loanAmount: 95000, members: 2 },
    { id: "bg18", name: "वसुंधरा महिला बचत गट", founded: "12/05/2020", business: "Masala / Papad", loanDate: "03/18/2025", loanAmount: 125000, members: 3 },
  ],
  assk: {
    operators: [
      { id: "op1", name: "श्री. संदीप रामदास गावित", role: "VLE / Operator", mobile: "9823011408" },
      { id: "op2", name: "डॉ. पूजा गणेश भोये", role: "Data Entry Operator", mobile: "9422108734" },
      { id: "op3", name: "श्री. दिलीप लक्ष्मण पाटील", role: "Gram Sevak Desk Liaison", mobile: "9823110864" },
    ],
    services: [
      { id: "sv1", name: "उत्पन्न दाखला (Income Certificate)", provider: "ASSK", type: "Certificates / दाखले", available: "होय", docs: "आधार कार्ड, रेशन कार्ड, मालकी दाखला (५ दिवस)", fee: "शुल्क ₹३३.६०" },
      { id: "sv2", name: "रहिवासी / राष्ट्रीयत्व दाखला (Domicile)", provider: "ASSK", type: "Certificates / दाखले", available: "होय", docs: "रेशन कार्ड, शाळा सोडल्याचा दाखला, रहिवास (१५ दिवस)", fee: "शुल्क ₹३३.६०" },
      { id: "sv3", name: "जात व नॉन-क्रिमीलेयर दाखला", provider: "ASSK", type: "Certificates / दाखले", available: "होय", docs: "वंशावळ, जुना जात दाखला, उत्पन्न (१५ दिवस)", fee: "ऑनलाईन प्रक्रिया" },
      { id: "sv4", name: "ज्येष्ठ नागरिक व शेतकरी ओळखपत्र", provider: "ASSK", type: "Welfare Schemes / योजना", available: "होय", docs: "आधार, वयाचा पुरावा, ७/१२ उतारा (७ दिवस)", fee: "निःशुल्क / नाममात्र शुल्क" },
      { id: "sv5", name: "रेशन कार्ड / आधुनिकर / पीएम-किसान मदत", provider: "ASSK", type: "Welfare Schemes / योजना", available: "होय", docs: "आधार, बँक पासबुक, ७/१२ उतारा (७ दिवस)", fee: "ई-सेवांसह ३ दिवस" },
      { id: "sv6", name: "डिजिटल स्वाक्षरी व ई-केवायसी सेवा", provider: "ASSK", type: "Grievance & Digital", available: "होय", docs: "आधार मोबाईलिंक / OTP (तत्काळ)", fee: "डीबीटी व केवायसी" },
      { id: "sv7", name: "जन्म व मृत्यू दाखला", provider: "Grampanchayat", type: "Certificates / दाखले", available: "होय", docs: "रुग्णालय नोंद, आधार कार्ड (३ दिवस)", fee: "शुल्क ₹२०" },
      { id: "sv8", name: "विवाह नोंदणी दाखला", provider: "Grampanchayat", type: "Certificates / दाखले", available: "होय", docs: "लग्नपत्रिका, फोटो, २ साक्षीदार आधार (७ दिवस)", fee: "शुल्क ₹१००" },
      { id: "sv9", name: "ग्रामसभा दाखला / NOC Letters", provider: "Grampanchayat", type: "Utility & Civic", available: "होय", docs: "अर्ज व ग्रामसभा ठराव (१५ दिवस)", fee: "ऑनलाईन / शेरा प्रलंबित" },
      { id: "sv10", name: "मालमत्ता कर व पाणी बिल पावती", provider: "Grampanchayat", type: "Tax & Property", available: "होय", docs: "मालमत्ता क्रमांक / पावती (तत्काळ)", fee: "संगणकीकृत पावती" },
    ],
  },
  karVasuli: [
    { id: "t1", name: "घरपट्टी", demandPrev: 9798, demandCurr: 118146, collected: 0, method: "ऑनलाईन" },
    { id: "t2", name: "आरोग्य कर", demandPrev: 1598, demandCurr: 15458, collected: 0, method: "ऑनलाईन" },
    { id: "t3", name: "दिवाबत्ती कर", demandPrev: 1598, demandCurr: 15458, collected: 0, method: "ऑनलाईन" },
    { id: "t4", name: "स्वच्छता कर", demandPrev: 0, demandCurr: 0, collected: 0, method: "–" },
    { id: "t5", name: "सामान्य पाणीपट्टी", demandPrev: 1500, demandCurr: 23700, collected: 0, method: "ऑनलाईन" },
    { id: "t6", name: "विशेष पाणीपट्टी", demandPrev: 5500, demandCurr: 90000, collected: 0, method: "ऑनलाईन" },
  ],
};
