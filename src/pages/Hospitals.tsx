import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/Navigation";
import {
  Building2,
  MapPin,
  Phone,
  Clock,
  Star,
  Search,
  Calendar,
  ChevronRight,
  Stethoscope,
  Heart,
  Baby,
  Brain as BrainIcon,
  Bone,
  Eye,
  Pill,
  X,
  Check,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

interface Hospital {
  id: number;
  name: string;
  nameAmharic: string;
  location: string;
  phone: string;
  type: "government" | "private" | "ngo";
  rating: number;
  availability: string;
  specialties: string[];
  distance?: string;
  waitTime?: string;
  image?: string;
}

const hospitals: Hospital[] = [
  {
    id: 1,
    name: "Black Lion Hospital",
    nameAmharic: "ጥቁር አንበሳ ሆስፒታል",
    location: "Addis Ababa, Lideta",
    phone: "+251 11 551 1211",
    type: "government",
    rating: 4.5,
    availability: "24/7 Emergency",
    specialties: ["General Medicine", "Surgery", "Pediatrics", "Cardiology"],
    distance: "2.5 km",
    waitTime: "~30 min",
  },
  {
    id: 2,
    name: "St. Paul's Hospital",
    nameAmharic: "ቅዱስ ጳውሎስ ሆስፒታል",
    location: "Addis Ababa, Gulele",
    phone: "+251 11 661 3477",
    type: "government",
    rating: 4.3,
    availability: "24/7 Emergency",
    specialties: ["Ophthalmology", "Orthopedics", "Neurology", "ENT"],
    distance: "4.1 km",
    waitTime: "~45 min",
  },
  {
    id: 3,
    name: "Kadisco General Hospital",
    nameAmharic: "ካዲስኮ ጠቅላላ ሆስፒታል",
    location: "Addis Ababa, Bole",
    phone: "+251 11 661 8000",
    type: "private",
    rating: 4.7,
    availability: "24/7 Emergency",
    specialties: ["Internal Medicine", "Gynecology", "Dermatology"],
    distance: "3.2 km",
    waitTime: "~15 min",
  },
  {
    id: 4,
    name: "Yekatit 12 Hospital",
    nameAmharic: "የካቲት 12 ሆስፒታል",
    location: "Addis Ababa, Arada",
    phone: "+251 11 111 7573",
    type: "government",
    rating: 4.2,
    availability: "24/7 Emergency",
    specialties: ["Burns Unit", "Plastic Surgery", "Trauma"],
    distance: "5.0 km",
    waitTime: "~60 min",
  },
  {
    id: 5,
    name: "Myungsung Christian Medical Center",
    nameAmharic: "ማይ ኡንግ ሱንግ ክርስቲያን ሕክምና ማዕከል",
    location: "Addis Ababa, Bole",
    phone: "+251 11 629 9333",
    type: "ngo",
    rating: 4.8,
    availability: "Mon-Sat 8AM-8PM",
    specialties: ["General Medicine", "Dentistry", "Laboratory"],
    distance: "6.3 km",
    waitTime: "~20 min",
  },
  {
    id: 6,
    name: "Zewditu Memorial Hospital",
    nameAmharic: "ዘውዲቱ መታሰቢያ ሆስፒታል",
    location: "Addis Ababa, Kirkos",
    phone: "+251 11 551 7574",
    type: "government",
    rating: 4.1,
    availability: "24/7 Emergency",
    specialties: ["HIV/AIDS", "TB", "Maternal Health"],
    distance: "3.8 km",
    waitTime: "~40 min",
  },
  {
    id: 7,
    name: "Hayat Hospital",
    nameAmharic: "ሃያት ሆስፒታል",
    location: "Addis Ababa, Bole",
    phone: "+251 11 661 5165",
    type: "private",
    rating: 4.6,
    availability: "24/7 Emergency",
    specialties: ["Cardiology", "Nephrology", "Oncology", "ICU"],
    distance: "4.5 km",
    waitTime: "~10 min",
  },
  {
    id: 8,
    name: "Menelik II Hospital",
    nameAmharic: "ዳግማዊ ምኒልክ ሆስፒታል",
    location: "Addis Ababa, Lideta",
    phone: "+251 11 551 1432",
    type: "government",
    rating: 4.0,
    availability: "24/7 Emergency",
    specialties: ["Orthopedics", "General Surgery", "Psychiatry"],
    distance: "2.1 km",
    waitTime: "~50 min",
  },
  {
    id: 9,
    name: "Addis Cardiac Hospital",
    nameAmharic: "አዲስ ልብ ሆስፒታል",
    location: "Addis Ababa, Bole Sub City",
    phone: "+251 11 6-298202/06",
    type: "private",
    rating: 4.6,
    availability: "24/7 Emergency",
    specialties: ["Cardiology", "Cardiac Surgery", "General Medicine"],
  },
  {
    id: 10,
    name: "Saint Yared General Hospital",
    nameAmharic: "ቅዱስ ያሬድ ጠቅላላ ሆስፒታል",
    location: "Addis Ababa, Kirkos Sub City",
    phone: "+251 11 6464252",
    type: "private",
    rating: 4.4,
    availability: "24/7 Emergency",
    specialties: ["General Medicine", "Surgery", "Pediatrics"],
  },
  {
    id: 11,
    name: "Landmark General Hospital",
    nameAmharic: "ላንድማርክ ጠቅላላ ሆስፒታል",
    location: "Addis Ababa, Kirkos Sub City",
    phone: "+251 115-526292",
    type: "private",
    rating: 4.3,
    availability: "24/7 Emergency",
    specialties: ["General Medicine", "Diagnostics", "Laboratory"],
  },
  {
    id: 12,
    name: "Bethezata Hospital",
    nameAmharic: "ቤተዛታ ሆስፒታል",
    location: "Addis Ababa, Kirkos Sub City",
    phone: "+251 11 5-514141/37",
    type: "private",
    rating: 4.5,
    availability: "24/7 Emergency",
    specialties: ["General Medicine", "Surgery", "Maternal Health"],
  },
  {
    id: 13,
    name: "B.G.M Hospital",
    nameAmharic: "ቢ.ጂ.ኤም ሆስፒታል",
    location: "Addis Ababa, Kirkos Sub City",
    phone: "+251 11 5-521593",
    type: "private",
    rating: 4.2,
    availability: "24/7 Emergency",
    specialties: ["General Medicine", "Surgery"],
  },
  {
    id: 14,
    name: "Genet General Hospital",
    nameAmharic: "ገነት ጠቅላላ ሆስፒታል",
    location: "Addis Ababa, Bole Sub City",
    phone: "+251 11 5546767/68",
    type: "private",
    rating: 4.3,
    availability: "24/7 Emergency",
    specialties: ["General Medicine", "Surgery", "Pediatrics"],
  },
  {
    id: 15,
    name: "Bethel Teaching Hospital",
    nameAmharic: "ቤቴል የትምህርት ሆስፒታል",
    location: "Addis Ababa, Kolfe Kerano Sub City",
    phone: "+251 11 3720122",
    type: "private",
    rating: 4.7,
    availability: "24/7 Emergency",
    specialties: ["General Medicine", "Teaching", "Research"],
  },
  {
    id: 16,
    name: "Bethel 2 Hospital",
    nameAmharic: "ቤቴል 2 ሆስፒታል",
    location: "Addis Ababa, Lideta Sub City",
    phone: "+251 11 3720122",
    type: "private",
    rating: 4.4,
    availability: "24/7 Emergency",
    specialties: ["General Medicine", "Surgery"],
  },
  {
    id: 17,
    name: "Tzna Hospital",
    nameAmharic: "ጽና ሆስፒታል",
    location: "Addis Ababa, Lideta Sub City",
    phone: "+251 11 3-711208",
    type: "private",
    rating: 4.3,
    availability: "24/7 Emergency",
    specialties: ["General Medicine", "Surgery"],
  },
  {
    id: 18,
    name: "Denberwa (MCH) Gynecology & Obstetrics Hospital",
    nameAmharic: "ደንበርዋ (ኤም.ሲ.ኤች) የሴቶች ሕክምና ሆስፒታል",
    location: "Addis Ababa",
    phone: "+251 11 6624942",
    type: "private",
    rating: 4.5,
    availability: "24/7 Emergency",
    specialties: ["Gynecology", "Obstetrics", "Maternal Health"],
  },
  {
    id: 19,
    name: "Eagle Vision Medical Services Plc.",
    nameAmharic: "ኢግል ቪዥን ሕክምና አገልግሎት",
    location: "Addis Ababa",
    phone: "+251 11 4392145",
    type: "private",
    rating: 4.2,
    availability: "Mon-Sat 8AM-6PM",
    specialties: ["General Medicine", "Medical Services"],
  },
  {
    id: 20,
    name: "Ibn Sina Harbal Medical Center",
    nameAmharic: "ኢብን ሲና ሃርባል ሕክምና ማዕከል",
    location: "Addis Ababa",
    phone: "+251 11 6611808",
    type: "private",
    rating: 4.3,
    availability: "24/7 Emergency",
    specialties: ["General Medicine", "Medical Center"],
  },
  {
    id: 21,
    name: "Menilik Hospital",
    nameAmharic: "ምኒልክ ሆስፒታል",
    location: "Addis Ababa",
    phone: "+251 11 1234272",
    type: "private",
    rating: 4.2,
    availability: "24/7 Emergency",
    specialties: ["General Medicine", "Surgery"],
  },
  {
    id: 22,
    name: "MMS International Enterprise",
    nameAmharic: "ኤም.ኤም.ኤስ ኢንተርናሽናል ኢንተርፕራይዝ",
    location: "Addis Ababa",
    phone: "+251 11 6639759",
    type: "private",
    rating: 4.1,
    availability: "24/7 Emergency",
    specialties: ["General Medicine"],
  },
  {
    id: 23,
    name: "Myung Sung Christian Medical Center (Korean Hospital)",
    nameAmharic: "ማይ ኡንግ ሱንግ ክርስቲያን ሕክምና ማዕከል",
    location: "Addis Ababa, Next to Ginfile",
    phone: "+251 11 6295420",
    type: "ngo",
    rating: 4.8,
    availability: "Mon-Sat 8AM-8PM",
    specialties: ["General Medicine", "Surgery", "Pediatrics"],
  },
  {
    id: 24,
    name: "National General Hospital Plc.",
    nameAmharic: "አገራዊ ጠቅላላ ሆስፒታል",
    location: "Addis Ababa",
    phone: "+251 11 6620479",
    type: "private",
    rating: 4.4,
    availability: "24/7 Emergency",
    specialties: ["General Medicine", "Surgery"],
  },
  {
    id: 25,
    name: "Tikur Anbessa Hospital",
    nameAmharic: "ጥቁር አንበሳ ሆስፒታል",
    location: "Addis Ababa",
    phone: "+251 11 5511211",
    type: "government",
    rating: 4.5,
    availability: "24/7 Emergency",
    specialties: ["General Medicine", "Surgery", "Pediatrics", "Cardiology"],
  },
  {
    id: 26,
    name: "Tizna Hospital",
    nameAmharic: "ጽና ሆስፒታል",
    location: "Addis Ababa",
    phone: "+251 11 3711208",
    type: "private",
    rating: 4.3,
    availability: "24/7 Emergency",
    specialties: ["General Medicine", "Surgery"],
  },
  {
    id: 27,
    name: "Betsegah Mother and Child Health Hospital",
    nameAmharic: "ቤተሰጋ እና ልጅ ጤና ሆስፒታል",
    location: "Addis Ababa",
    phone: "+251 11 5545559/62",
    type: "private",
    rating: 4.6,
    availability: "24/7 Emergency",
    specialties: ["Maternal Health", "Pediatrics", "Obstetrics"],
  },
  {
    id: 28,
    name: "Dejazmach Balcha Hospital",
    nameAmharic: "ደጃዝማች ባልቻ ሆስፒታል",
    location: "Addis Ababa",
    phone: "+251 11 5516263",
    type: "government",
    rating: 4.2,
    availability: "24/7 Emergency",
    specialties: ["General Medicine", "Surgery"],
  },
  {
    id: 29,
    name: "Ras Desta Damitew Hospital",
    nameAmharic: "ራስ ደስታ ዳሚተው ሆስፒታል",
    location: "Addis Ababa",
    phone: "+251 11 5553399/97",
    type: "government",
    rating: 4.3,
    availability: "24/7 Emergency",
    specialties: ["General Medicine", "Surgery"],
  },
  {
    id: 30,
    name: "Ghandi Metasebiya Hospital",
    nameAmharic: "ጋንዲ መታሰቢያ ሆስፒታል",
    location: "Addis Ababa",
    phone: "+251 11 5518185",
    type: "government",
    rating: 4.2,
    availability: "24/7 Emergency",
    specialties: ["General Medicine", "Surgery"],
  },
  {
    id: 31,
    name: "Ambo Hospital",
    nameAmharic: "አምቦ ሆስፒታል",
    location: "Addis Ababa",
    phone: "+251 11 2362229",
    type: "government",
    rating: 4.1,
    availability: "24/7 Emergency",
    specialties: ["General Medicine", "Surgery"],
  },
  {
    id: 32,
    name: "Tirunesh Beijing General Hospital",
    nameAmharic: "ትሩነሽ ቤይጂንግ ጠቅላላ ሆስፒታል",
    location: "Addis Ababa",
    phone: "+251 11 4342466",
    type: "government",
    rating: 4.4,
    availability: "24/7 Emergency",
    specialties: ["General Medicine", "Surgery"],
  },
  {
    id: 33,
    name: "Shedeho Higher Clinic",
    nameAmharic: "ሸደሆ ከፍተኛ ክሊኒክ",
    location: "Addis Ababa",
    phone: "+251 11 4404073",
    type: "private",
    rating: 4.2,
    availability: "Mon-Sat 8AM-6PM",
    specialties: ["General Medicine", "Primary Care"],
  },
  {
    id: 34,
    name: "Armed Forces General Hospital",
    nameAmharic: "የጦር ኃይሎች ጠቅላላ ሆስፒታል",
    location: "Addis Ababa, Lideta",
    phone: "+251 11 3712020",
    type: "government",
    rating: 4.5,
    availability: "24/7 Emergency",
    specialties: ["General Medicine", "Surgery", "Military Medicine"],
  },
  {
    id: 35,
    name: "Bella Defense Referral Hospital",
    nameAmharic: "ቤላ ዲፌንስ ሪፈራል ሆስፒታል",
    location: "Addis Ababa",
    phone: "+251 11 4669549",
    type: "government",
    rating: 4.4,
    availability: "24/7 Emergency",
    specialties: ["General Medicine", "Referral", "Surgery"],
  },
  {
    id: 36,
    name: "Yordanos Hospital",
    nameAmharic: "ዮርዳኖስ ሆስፒታል",
    location: "Addis Ababa, Lideta Sub City",
    phone: "+251 115 545 725 /26",
    type: "private",
    rating: 4.6,
    availability: "24/7 Emergency",
    specialties: ["General Medicine", "Surgery", "Physiotherapy", "Emergency"],
  },
  {
    id: 37,
    name: "Addis Ababa Fistula Hospital",
    nameAmharic: "አዲስ አበባ ፊስቱላ ሆስፒታል",
    location: "Addis Ababa",
    phone: "+251 11 3 716544",
    type: "ngo",
    rating: 4.9,
    availability: "Mon-Sat 8AM-5PM",
    specialties: ["Obstetric Fistula", "Gynecology", "Obstetrics"],
  },
  {
    id: 38,
    name: "Saint Gabriel General Hospital",
    nameAmharic: "ቅዱስ ገብርኤል ጠቅላላ ሆስፒታል",
    location: "Addis Ababa, Bole Sub City",
    phone: "+251 11 6-613622",
    type: "private",
    rating: 4.7,
    availability: "24/7 Emergency",
    specialties: ["General Medicine", "Surgery", "Laboratory", "Radiology"],
  },
  {
    id: 39,
    name: "American Medical Center",
    nameAmharic: "አሜሪካን ሕክምና ማዕከል",
    location: "Addis Ababa, Yeka Sub City, Woreda 13",
    phone: "+251 116 67 80 00",
    type: "private",
    rating: 4.8,
    availability: "Mon-Sat 8AM-6PM",
    specialties: ["General Medicine", "International Medicine"],
  },
  {
    id: 40,
    name: "MCM Hospital",
    nameAmharic: "ኤም.ሲ.ኤም ሆስፒታል",
    location: "Addis Ababa, Bole Sub City",
    phone: "+251 11 6-2929631",
    type: "private",
    rating: 4.5,
    availability: "24/7 Emergency",
    specialties: ["General Medicine", "Surgery"],
  },
  {
    id: 41,
    name: "Brass MCH Hospital",
    nameAmharic: "ብራስ ኤም.ሲ.ኤች ሆስፒታል",
    location: "Addis Ababa, Bole Sub City",
    phone: "+251 11 6-614884",
    type: "private",
    rating: 4.4,
    availability: "24/7 Emergency",
    specialties: ["Maternal Health", "Pediatrics", "Obstetrics"],
  },
  {
    id: 42,
    name: "Kadisco Hospital",
    nameAmharic: "ካዲስኮ ሆስፒታል",
    location: "Addis Ababa, Bole Sub City",
    phone: "+251 11 6298902",
    type: "private",
    rating: 4.6,
    availability: "24/7 Emergency",
    specialties: ["General Medicine", "Surgery", "Pediatrics"],
  },
  {
    id: 43,
    name: "Addis Hiwot Hospital",
    nameAmharic: "አዲስ ሕይወት ሆስፒታል",
    location: "Addis Ababa, Bole Sub City",
    phone: "+251 11 6-18 0449",
    type: "private",
    rating: 4.3,
    availability: "24/7 Emergency",
    specialties: ["General Medicine", "Surgery"],
  },
  {
    id: 44,
    name: "Ethio-Tebebe Hospital",
    nameAmharic: "ኢትዮ-ተበበ ሆስፒታል",
    location: "Addis Ababa, Addis Ketema Sub City",
    phone: "+251 11 2139292",
    type: "private",
    rating: 4.2,
    availability: "24/7 Emergency",
    specialties: ["General Medicine", "Surgery"],
  },
  {
    id: 45,
    name: "Addis General Hospital",
    nameAmharic: "አዲስ ጠቅላላ ሆስፒታል",
    location: "Addis Ababa, Addis Ketema Sub City",
    phone: "+251 11 3 716544",
    type: "private",
    rating: 4.3,
    availability: "24/7 Emergency",
    specialties: ["General Medicine", "Surgery"],
  },
  {
    id: 46,
    name: "Girum General Hospital",
    nameAmharic: "ግሩም ጠቅላላ ሆስፒታል",
    location: "Addis Ababa, Addis Ketema Sub City",
    phone: "+251 11 2757676",
    type: "private",
    rating: 4.4,
    availability: "24/7 Emergency",
    specialties: ["General Medicine", "Surgery"],
  },
  {
    id: 47,
    name: "Ethio-Tebebe MCH Hospital",
    nameAmharic: "ኢትዮ-ተበበ ኤም.ሲ.ኤች ሆስፒታል",
    location: "Addis Ababa, Arada Sub City",
    phone: "+251 11 21139000",
    type: "private",
    rating: 4.5,
    availability: "24/7 Emergency",
    specialties: ["Maternal Health", "Pediatrics", "Obstetrics"],
  },
  {
    id: 48,
    name: "Tibebu Referal Hospital",
    nameAmharic: "ትቤቡ ሪፈራል ሆስፒታል",
    location: "Addis Ababa, Arada Sub City",
    phone: "+251 11 5610242 /3",
    type: "private",
    rating: 4.6,
    availability: "24/7 Emergency",
    specialties: ["General Medicine", "Referral", "Surgery"],
  },
  {
    id: 49,
    name: "Nazrawit Hospital",
    nameAmharic: "ናዝራዊት ሆስፒታል",
    location: "Addis Ababa, Arada Sub City",
    phone: "+251 11 1564482",
    type: "private",
    rating: 4.3,
    availability: "24/7 Emergency",
    specialties: ["General Medicine", "Surgery"],
  },
  {
    id: 50,
    name: "Gishen Pharmacies",
    nameAmharic: "ጊሸን ፋርማሲዎች",
    location: "Addis Ababa, Yeka K/K",
    phone: "+251 930033293",
    type: "private",
    rating: 4.2,
    availability: "Mon-Sat 8AM-8PM",
    specialties: ["Pharmacy", "Pharmaceutical Services"],
  },
  {
    id: 51,
    name: "Cure Ethiopia Children Hospital",
    nameAmharic: "ኩር ኢትዮጵያ ልጆች ሆስፒታል",
    location: "Addis Ababa",
    phone: "+251 11 1237767",
    type: "ngo",
    rating: 4.8,
    availability: "Mon-Sat 8AM-5PM",
    specialties: ["Pediatrics", "Children's Health"],
  },
  {
    id: 52,
    name: "Federal Police Hospital",
    nameAmharic: "ፌዴራል ፖሊስ ሆስፒታል",
    location: "Addis Ababa",
    phone: "+251 11 5518470",
    type: "government",
    rating: 4.3,
    availability: "24/7 Emergency",
    specialties: ["General Medicine", "Police Medicine"],
  },
  {
    id: 53,
    name: "Mariam Mother Child Health Hospital",
    nameAmharic: "ማርያም እና ልጅ ጤና ሆስፒታል",
    location: "Addis Ababa",
    phone: "+251 11 6298902",
    type: "private",
    rating: 4.5,
    availability: "24/7 Emergency",
    specialties: ["Maternal Health", "Pediatrics", "Obstetrics"],
  },
  {
    id: 54,
    name: "MMD General Hospital Medical",
    nameAmharic: "ኤም.ኤም.ዲ ጠቅላላ ሆስፒታል",
    location: "Addis Ababa",
    phone: "+251 11 6464252/4",
    type: "private",
    rating: 4.3,
    availability: "24/7 Emergency",
    specialties: ["General Medicine", "Surgery"],
  },
  {
    id: 55,
    name: "Sister Aklesia Memorial General Hospital",
    nameAmharic: "አላስያ መታሰቢያ ጠቅላላ ሆስፒታል",
    location: "Addis Ababa",
    phone: "+251 22 1119800/1/2/3",
    type: "private",
    rating: 4.4,
    availability: "24/7 Emergency",
    specialties: ["General Medicine", "Surgery"],
  },
  {
    id: 56,
    name: "St. Paul General Specialized Hospital",
    nameAmharic: "ቅዱስ ጳውሎስ ልዩ ሆስፒታል",
    location: "Addis Ababa",
    phone: "+251 11 2750125",
    type: "private",
    rating: 4.6,
    availability: "24/7 Emergency",
    specialties: ["Specialized Medicine", "Surgery"],
  },
  {
    id: 57,
    name: "Addis General Hospital Pharmacy",
    nameAmharic: "አዲስ ጠቅላላ ሆስፒታል ፋርማሲ",
    location: "Addis Ababa",
    phone: "+251 11 2132864",
    type: "private",
    rating: 4.2,
    availability: "Mon-Sat 8AM-8PM",
    specialties: ["Pharmacy", "Pharmaceutical Services"],
  },
  {
    id: 58,
    name: "Addis Maternity and Children Hospital",
    nameAmharic: "አዲስ የእናትነት እና ልጆች ሆስፒታል",
    location: "Addis Ababa",
    phone: "+251 11 2455345",
    type: "private",
    rating: 4.5,
    availability: "24/7 Emergency",
    specialties: ["Maternal Health", "Pediatrics", "Obstetrics"],
  },
  {
    id: 59,
    name: "Afrisurg Ethiopia",
    nameAmharic: "አፍሪሰርግ ኢትዮጵያ",
    location: "Addis Ababa",
    phone: "+251 11 6180907",
    type: "private",
    rating: 4.3,
    availability: "Mon-Sat 8AM-6PM",
    specialties: ["Surgery", "Surgical Services"],
  },
  {
    id: 60,
    name: "Ammanuel Hospital",
    nameAmharic: "አምናኤል ሆስፒታል",
    location: "Addis Ababa",
    phone: "+251 11 2131516",
    type: "private",
    rating: 4.2,
    availability: "24/7 Emergency",
    specialties: ["General Medicine", "Surgery"],
  },
  {
    id: 61,
    name: "Bati General Hospital",
    nameAmharic: "ባቲ ጠቅላላ ሆስፒታል",
    location: "Addis Ababa",
    phone: "+251 33 1115522",
    type: "government",
    rating: 4.1,
    availability: "24/7 Emergency",
    specialties: ["General Medicine", "Surgery"],
  },
  {
    id: 62,
    name: "Anania Mothers & Children Special Medical Clinic",
    nameAmharic: "አናኒያ እናቶች እና ልጆች ልዩ ሕክምና ክሊኒክ",
    location: "Addis Ababa",
    phone: "+251 11 1564316",
    type: "private",
    rating: 4.4,
    availability: "Mon-Sat 8AM-6PM",
    specialties: ["Maternal Health", "Pediatrics"],
  },
  {
    id: 63,
    name: "Asegedech Mother & Child Hospital",
    nameAmharic: "አሰገደች እናት እና ልጅ ሆስፒታል",
    location: "Addis Ababa",
    phone: "+251 11 6622049",
    type: "private",
    rating: 4.5,
    availability: "24/7 Emergency",
    specialties: ["Maternal Health", "Pediatrics", "Obstetrics"],
  },
  {
    id: 64,
    name: "Betezatha General Hospital & College of Medical Science",
    nameAmharic: "ቤተዛታ ጠቅላላ ሆስፒታል እና የሕክምና ሳይንስ ኮሌጅ",
    location: "Addis Ababa",
    phone: "+251 11 5514137",
    type: "private",
    rating: 4.6,
    availability: "24/7 Emergency",
    specialties: ["General Medicine", "Teaching", "Medical Education"],
  },
  {
    id: 65,
    name: "Betsegah Obstetric & Gynecological Special Hospital",
    nameAmharic: "ቤተሰጋ የእናትነት እና የሴቶች ሕክምና ልዩ ሆስፒታል",
    location: "Addis Ababa",
    phone: "+251 11 5545559",
    type: "private",
    rating: 4.7,
    availability: "24/7 Emergency",
    specialties: ["Obstetrics", "Gynecology", "Maternal Health"],
  },
  {
    id: 66,
    name: "Bethezata General Hospital",
    nameAmharic: "ቤተዛታ ጠቅላላ ሆስፒታል",
    location: "Addis Ababa",
    phone: "+251 11 5514141",
    type: "private",
    rating: 4.5,
    availability: "24/7 Emergency",
    specialties: ["General Medicine", "Surgery"],
  },
  {
    id: 67,
    name: "Brass Maternity and Childrens Hospital",
    nameAmharic: "ብራስ የእናትነት እና ልጆች ሆስፒታል",
    location: "Addis Ababa",
    phone: "+251 11 6189696",
    type: "private",
    rating: 4.5,
    availability: "24/7 Emergency",
    specialties: ["Maternal Health", "Pediatrics", "Obstetrics"],
  },
  {
    id: 68,
    name: "Bumrungrad International Hospital",
    nameAmharic: "ቡምራንግራድ ኢንተርናሽናል ሆስፒታል",
    location: "Addis Ababa, Africa Avenue Road Bole",
    phone: "+251 11 6616472",
    type: "private",
    rating: 4.9,
    availability: "Mon-Sat 8AM-6PM",
    specialties: ["International Medicine", "General Medicine"],
  },
  {
    id: 69,
    name: "Denberwa (MECH) Hospital",
    nameAmharic: "ደንበርዋ (ኤም.ኢ.ሲ.ኤች) ሆስፒታል",
    location: "Addis Ababa",
    phone: "+251 11 6624942",
    type: "private",
    rating: 4.4,
    availability: "24/7 Emergency",
    specialties: ["General Medicine", "Maternal Health"],
  },
];

const specialtyIcons: Record<string, React.ReactNode> = {
  "General Medicine": <Stethoscope className="w-3 h-3" />,
  Cardiology: <Heart className="w-3 h-3" />,
  Pediatrics: <Baby className="w-3 h-3" />,
  Neurology: <BrainIcon className="w-3 h-3" />,
  Orthopedics: <Bone className="w-3 h-3" />,
  Ophthalmology: <Eye className="w-3 h-3" />,
  default: <Pill className="w-3 h-3" />,
};

const Hospitals = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState<string>("all");
  const [selectedHospital, setSelectedHospital] = useState<Hospital | null>(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingStep, setBookingStep] = useState(1);
  const [bookingData, setBookingData] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    specialty: "",
    reason: "",
  });
  const { toast } = useToast();

  const filteredHospitals = hospitals.filter((hospital) => {
    const matchesSearch =
      hospital.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      hospital.nameAmharic.includes(searchQuery) ||
      hospital.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = filterType === "all" || hospital.type === filterType;
    return matchesSearch && matchesType;
  });

  const handleBookAppointment = () => {
    toast({
      title: "Appointment Request Sent!",
      description: `Your appointment at ${selectedHospital?.name} has been requested. You'll receive a confirmation call shortly.`,
    });
    setBookingOpen(false);
    setBookingStep(1);
    setBookingData({
      name: "",
      phone: "",
      date: "",
      time: "",
      specialty: "",
      reason: "",
    });
    setSelectedHospital(null);
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "government":
        return "bg-blue-500/10 text-blue-600 border-blue-500/20";
      case "private":
        return "bg-purple-500/10 text-purple-600 border-purple-500/20";
      case "ngo":
        return "bg-green-500/10 text-green-600 border-green-500/20";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-6 pb-24 md:pb-12">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-4">
            <Building2 className="w-4 h-4" />
            Ethiopian Hospitals
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Find Nearby Hospitals</h1>
          <p className="text-muted-foreground">Book appointments and get directions to healthcare facilities</p>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6 max-w-2xl mx-auto">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search hospitals..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 rounded-xl"
            />
          </div>
          <div className="flex gap-2">
            {["all", "government", "private", "ngo"].map((type) => (
              <Button
                key={type}
                variant={filterType === type ? "default" : "outline"}
                size="sm"
                onClick={() => setFilterType(type)}
                className="rounded-full capitalize text-xs"
              >
                {type === "all" ? "All" : type}
              </Button>
            ))}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-3 mb-8 max-w-md mx-auto">
          <div className="text-center p-3 bg-card rounded-xl border border-border">
            <div className="text-2xl font-bold text-primary">{hospitals.length}</div>
            <div className="text-xs text-muted-foreground">Hospitals</div>
          </div>
          <div className="text-center p-3 bg-card rounded-xl border border-border">
            <div className="text-2xl font-bold text-accent">24/7</div>
            <div className="text-xs text-muted-foreground">Emergency</div>
          </div>
          <div className="text-center p-3 bg-card rounded-xl border border-border">
            <div className="text-2xl font-bold text-primary">50+</div>
            <div className="text-xs text-muted-foreground">Specialties</div>
          </div>
        </div>

        {/* Hospital Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredHospitals.map((hospital) => (
            <Card
              key={hospital.id}
              className="overflow-hidden hover:shadow-elevated transition-all duration-300 group cursor-pointer"
              onClick={() => setSelectedHospital(hospital)}
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg group-hover:text-primary transition-colors">
                      {hospital.name}
                    </CardTitle>
                    <p className="text-sm text-muted-foreground">{hospital.nameAmharic}</p>
                  </div>
                  <Badge variant="outline" className={cn("text-xs", getTypeColor(hospital.type))}>
                    {hospital.type}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4 text-primary flex-shrink-0" />
                  <span className="truncate">{hospital.location}</span>
                  {hospital.distance && (
                    <span className="text-primary font-medium ml-auto">{hospital.distance}</span>
                  )}
                </div>
                
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="w-4 h-4 text-accent flex-shrink-0" />
                  <span>{hospital.availability}</span>
                  {hospital.waitTime && (
                    <span className="text-accent font-medium ml-auto">{hospital.waitTime}</span>
                  )}
                </div>

                <div className="flex items-center gap-2 text-sm">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    <span className="font-medium">{hospital.rating}</span>
                  </div>
                  <span className="text-muted-foreground">•</span>
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Phone className="w-3 h-3" />
                    <span className="text-xs">{hospital.phone}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {hospital.specialties.slice(0, 3).map((specialty) => (
                    <Badge
                      key={specialty}
                      variant="secondary"
                      className="text-xs gap-1 rounded-full"
                    >
                      {specialtyIcons[specialty] || specialtyIcons.default}
                      {specialty}
                    </Badge>
                  ))}
                  {hospital.specialties.length > 3 && (
                    <Badge variant="outline" className="text-xs rounded-full">
                      +{hospital.specialties.length - 3}
                    </Badge>
                  )}
                </div>

                <Button
                  className="w-full mt-2 rounded-xl gap-2 group-hover:bg-primary group-hover:text-primary-foreground"
                  variant="outline"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedHospital(hospital);
                    setBookingOpen(true);
                  }}
                >
                  <Calendar className="w-4 h-4" />
                  Book Appointment
                  <ChevronRight className="w-4 h-4 ml-auto" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredHospitals.length === 0 && (
          <div className="text-center py-12">
            <Building2 className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">No hospitals found matching your search.</p>
          </div>
        )}
      </div>

      {/* Booking Dialog */}
      <Dialog open={bookingOpen} onOpenChange={setBookingOpen}>
        <DialogContent className="max-w-md mx-auto rounded-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-primary" />
              Book Appointment
            </DialogTitle>
            <DialogDescription>
              {selectedHospital?.name} • {selectedHospital?.nameAmharic}
            </DialogDescription>
          </DialogHeader>

          {/* Progress Steps */}
          <div className="flex items-center justify-center gap-2 mb-4">
            {[1, 2, 3].map((step) => (
              <div
                key={step}
                className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all",
                  bookingStep >= step
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground"
                )}
              >
                {bookingStep > step ? <Check className="w-4 h-4" /> : step}
              </div>
            ))}
          </div>

          {bookingStep === 1 && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  placeholder="Enter your full name"
                  value={bookingData.name}
                  onChange={(e) => setBookingData({ ...bookingData, name: e.target.value })}
                  className="rounded-xl mt-1"
                />
              </div>
              <div>
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  placeholder="+251 9XX XXX XXX"
                  value={bookingData.phone}
                  onChange={(e) => setBookingData({ ...bookingData, phone: e.target.value })}
                  className="rounded-xl mt-1"
                />
              </div>
              <Button
                className="w-full rounded-xl"
                onClick={() => setBookingStep(2)}
                disabled={!bookingData.name || !bookingData.phone}
              >
                Continue
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          )}

          {bookingStep === 2 && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="specialty">Select Specialty</Label>
                <Select
                  value={bookingData.specialty}
                  onValueChange={(value) => setBookingData({ ...bookingData, specialty: value })}
                >
                  <SelectTrigger className="rounded-xl mt-1">
                    <SelectValue placeholder="Choose a specialty" />
                  </SelectTrigger>
                  <SelectContent>
                    {selectedHospital?.specialties.map((specialty) => (
                      <SelectItem key={specialty} value={specialty}>
                        {specialty}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label htmlFor="date">Date</Label>
                  <Input
                    id="date"
                    type="date"
                    value={bookingData.date}
                    onChange={(e) => setBookingData({ ...bookingData, date: e.target.value })}
                    className="rounded-xl mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="time">Time</Label>
                  <Select
                    value={bookingData.time}
                    onValueChange={(value) => setBookingData({ ...bookingData, time: value })}
                  >
                    <SelectTrigger className="rounded-xl mt-1">
                      <SelectValue placeholder="Time" />
                    </SelectTrigger>
                    <SelectContent>
                      {["9:00 AM", "10:00 AM", "11:00 AM", "2:00 PM", "3:00 PM", "4:00 PM"].map((time) => (
                        <SelectItem key={time} value={time}>
                          {time}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" className="flex-1 rounded-xl" onClick={() => setBookingStep(1)}>
                  Back
                </Button>
                <Button
                  className="flex-1 rounded-xl"
                  onClick={() => setBookingStep(3)}
                  disabled={!bookingData.specialty || !bookingData.date || !bookingData.time}
                >
                  Continue
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {bookingStep === 3 && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="reason">Reason for Visit (Optional)</Label>
                <Textarea
                  id="reason"
                  placeholder="Describe your symptoms or reason for visit..."
                  value={bookingData.reason}
                  onChange={(e) => setBookingData({ ...bookingData, reason: e.target.value })}
                  className="rounded-xl mt-1 resize-none"
                  rows={3}
                />
              </div>
              
              {/* Summary */}
              <div className="p-4 bg-muted/50 rounded-xl space-y-2 text-sm">
                <div className="font-medium text-foreground mb-2">Appointment Summary</div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Hospital</span>
                  <span className="font-medium">{selectedHospital?.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Specialty</span>
                  <span className="font-medium">{bookingData.specialty}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Date & Time</span>
                  <span className="font-medium">{bookingData.date} at {bookingData.time}</span>
                </div>
              </div>

              <div className="flex gap-2">
                <Button variant="outline" className="flex-1 rounded-xl" onClick={() => setBookingStep(2)}>
                  Back
                </Button>
                <Button className="flex-1 rounded-xl gap-2" onClick={handleBookAppointment}>
                  <Check className="w-4 h-4" />
                  Confirm Booking
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Hospitals;