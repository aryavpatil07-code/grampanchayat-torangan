import {
  Users,
  Mountain,
  GraduationCap,
  HeartPulse,
  Building2,
  Droplets,
  Home,
  Landmark,
  PiggyBank,
  BadgeCheck,
  ReceiptIndianRupee,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  id: string;
  num: string;
  short: string;
  title: string;
  icon: LucideIcon;
}

export const NAV: NavItem[] = [
  { id: "nondvahi", num: "१", short: "नोंदवही", title: "ग्रामपंचायत नोंदवही", icon: Users },
  { id: "bhogolik", num: "२", short: "भौगोलिक क्षेत्र", title: "भौगोलिक क्षेत्र", icon: Mountain },
  { id: "shikshan", num: "३", short: "शिक्षण व्यवस्था", title: "शिक्षण व्यवस्था", icon: GraduationCap },
  { id: "aarogya", num: "४", short: "आरोग्य उपकेंद्र", title: "आरोग्य विभाग : आरोग्य उपकेंद्र", icon: HeartPulse },
  { id: "suvidha", num: "५", short: "गावातील सुविधा", title: "गावात असलेल्या सुविधा", icon: Building2 },
  { id: "pani", num: "६", short: "पाणी पुरवठा", title: "नळ पाणी पुरवठा योजना", icon: Droplets },
  { id: "aawas", num: "७", short: "आवास योजना", title: "योजना — आवास योजना", icon: Home },
  { id: "samitya", num: "८", short: "समित्या व गट", title: "ग्रामपंचायत सर्व समित्या व गट", icon: Landmark },
  { id: "bachatgat", num: "९", short: "बचत गट", title: "गावातील बचत गट", icon: PiggyBank },
  { id: "assk", num: "१०", short: "आपले सरकार केंद्र", title: "आपले सरकार सेवा केंद्र — सर्व सुविधा", icon: BadgeCheck },
  { id: "karvasuli", num: "११", short: "कर वसुली", title: "ग्रामपंचायत कर वसुली", icon: ReceiptIndianRupee },
];
