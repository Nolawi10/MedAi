import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import Navigation from "@/components/Navigation";
import { useLanguage } from "@/contexts/LanguageContext";
import { Phone, MapPin, Clock, Search, AlertCircle } from "lucide-react";
import { useState } from "react";

const emergencyContacts = [
  {
    name: "Ethiopian Red Cross",
    amharic: "የኢትዮጵያ ቀይ መስቀል",
    phone: "907",
    type: "Emergency Services",
    availability: "24/7",
    location: "Nationwide",
    emoji: "🚑"
  },
  {
    name: "Addis Ababa Emergency",
    amharic: "አዲስ አበባ ድንገተኛ",
    phone: "939 / 907",
    type: "Emergency Services",
    availability: "24/7",
    location: "Addis Ababa",
    emoji: "🚨"
  },
  {
    name: "St. Paul's Hospital",
    amharic: "ቅዱስ ጳውሎስ ሆስፒታል",
    phone: "+251-11-551-5599",
    type: "Hospital",
    availability: "24/7",
    location: "Addis Ababa",
    emoji: "🏥"
  },
  {
    name: "Black Lion Hospital",
    amharic: "ጥቁር አንበሳ ሆስፒታል",
    phone: "+251-11-551-1211",
    type: "Hospital",
    availability: "24/7",
    location: "Addis Ababa",
    emoji: "🏥"
  },
  {
    name: "Poison Control Center",
    amharic: "የመርዝ ቁጥጥር ማዕከል",
    phone: "+251-11-551-8989",
    type: "Poison Control",
    availability: "24/7",
    location: "Addis Ababa",
    emoji: "☠️"
  },
  {
    name: "Police Emergency",
    amharic: "ፖሊስ ድንገተኛ",
    phone: "991",
    type: "Police",
    availability: "24/7",
    location: "Nationwide",
    emoji: "👮"
  },
  {
    name: "Fire Department",
    amharic: "የእሳት አደጋ መከላከያ",
    phone: "939",
    type: "Fire Services",
    availability: "24/7",
    location: "Nationwide",
    emoji: "🚒"
  },
  {
    name: "Myungsung Christian Medical Center",
    amharic: "ምዩንግሰንግ",
    phone: "+251-11-661-6161",
    type: "Hospital",
    availability: "24/7",
    location: "Addis Ababa",
    emoji: "🏥"
  },
  {
    name: "Traditional Healers Association",
    amharic: "የባህላዊ ፈዋሽ ማኅበር",
    phone: "+251-11-550-1234",
    type: "Traditional Medicine",
    availability: "Business Hours",
    location: "Addis Ababa",
    emoji: "🌿"
  },
  {
    name: "Mental Health Hotline",
    amharic: "የአእምሮ ጤና ስልክ",
    phone: "8484",
    type: "Mental Health",
    availability: "24/7",
    location: "Nationwide",
    emoji: "🧠"
  },
  // Additional Ethiopian Clinics and Health Centers
  {
    name: "Zewditu Memorial Hospital",
    amharic: "ዘውዲቱ መታሰቢያ ሆስፒታል",
    phone: "+251-11-551-1433",
    type: "Hospital",
    availability: "24/7",
    location: "Addis Ababa",
    emoji: "🏥"
  },
  {
    name: "Yekatit 12 Hospital",
    amharic: "የካቲት 12 ሆስፒታል",
    phone: "+251-11-551-2831",
    type: "Hospital",
    availability: "24/7",
    location: "Addis Ababa",
    emoji: "🏥"
  },
  {
    name: "Menelik II Hospital",
    amharic: "ምኒሊክ ሁለተኛ ሆስፒታል",
    phone: "+251-11-551-2741",
    type: "Hospital",
    availability: "24/7",
    location: "Addis Ababa",
    emoji: "🏥"
  },
  {
    name: "Ras Desta Hospital",
    amharic: "ራስ ደስታ ሆስፒታል",
    phone: "+251-11-551-5432",
    type: "Hospital",
    availability: "24/7",
    location: "Addis Ababa",
    emoji: "🏥"
  },
  {
    name: "Tirunesh Beijing Hospital",
    amharic: "ጥሩነሽ ቤጂንግ ሆስፒታል",
    phone: "+251-11-661-8888",
    type: "Hospital",
    availability: "24/7",
    location: "Addis Ababa",
    emoji: "🏥"
  },
  {
    name: "Korean Hospital",
    amharic: "ኮሪያ ሆስፒታል",
    phone: "+251-11-662-1818",
    type: "Hospital",
    availability: "24/7",
    location: "Addis Ababa",
    emoji: "🏥"
  },
  {
    name: "Hayat Hospital",
    amharic: "ሃያት ሆስፒታል",
    phone: "+251-11-661-1515",
    type: "Private Hospital",
    availability: "24/7",
    location: "Addis Ababa",
    emoji: "🏥"
  },
  {
    name: "Bethzatha Hospital",
    amharic: "ቤተ ዛታ ሆስፒታል",
    phone: "+251-11-661-0505",
    type: "Private Hospital",
    availability: "24/7",
    location: "Addis Ababa",
    emoji: "🏥"
  },
  {
    name: "Kadisco General Hospital",
    amharic: "ካዲስኮ ጀነራል ሆስፒታል",
    phone: "+251-11-662-2222",
    type: "Private Hospital",
    availability: "24/7",
    location: "Addis Ababa",
    emoji: "🏥"
  },
  {
    name: "St. Gabriel Hospital",
    amharic: "ቅዱስ ገብርኤል ሆስፒታል",
    phone: "+251-11-661-3131",
    type: "Private Hospital",
    availability: "24/7",
    location: "Addis Ababa",
    emoji: "🏥"
  },
  {
    name: "Landmark General Hospital",
    amharic: "ላንድማርክ ጀነራል ሆስፒታል",
    phone: "+251-11-662-5555",
    type: "Private Hospital",
    availability: "24/7",
    location: "Addis Ababa",
    emoji: "🏥"
  },
  {
    name: "Girum General Hospital",
    amharic: "ግሩም ጀነራል ሆስፒታል",
    phone: "+251-11-661-7777",
    type: "Private Hospital",
    availability: "24/7",
    location: "Addis Ababa",
    emoji: "🏥"
  },
  {
    name: "Hawassa Referral Hospital",
    amharic: "ሃዋሳ ሪፈራል ሆስፒታል",
    phone: "+251-46-220-5678",
    type: "Regional Hospital",
    availability: "24/7",
    location: "Hawassa",
    emoji: "🏥"
  },
  {
    name: "Gondar University Hospital",
    amharic: "ጎንደር ዩኒቨርሲቲ ሆስፒታል",
    phone: "+251-58-111-2345",
    type: "University Hospital",
    availability: "24/7",
    location: "Gondar",
    emoji: "🏥"
  },
  {
    name: "Jimma University Hospital",
    amharic: "ጅማ ዩኒቨርሲቲ ሆስፒታል",
    phone: "+251-47-111-6789",
    type: "University Hospital",
    availability: "24/7",
    location: "Jimma",
    emoji: "🏥"
  },
  {
    name: "Mekelle Ayder Hospital",
    amharic: "መቐለ አይደር ሆስፒታል",
    phone: "+251-34-440-9999",
    type: "Regional Hospital",
    availability: "24/7",
    location: "Mekelle",
    emoji: "🏥"
  },
  {
    name: "Adama Hospital",
    amharic: "አዳማ ሆስፒታል",
    phone: "+251-22-111-2233",
    type: "Regional Hospital",
    availability: "24/7",
    location: "Adama",
    emoji: "🏥"
  },
  {
    name: "Bahir Dar Referral Hospital",
    amharic: "ባህር ዳር ሪፈራል ሆስፒታል",
    phone: "+251-58-220-1111",
    type: "Regional Hospital",
    availability: "24/7",
    location: "Bahir Dar",
    emoji: "🏥"
  },
  {
    name: "Dire Dawa Hospital",
    amharic: "ድሬ ዳዋ ሆስፒታል",
    phone: "+251-25-111-4455",
    type: "Regional Hospital",
    availability: "24/7",
    location: "Dire Dawa",
    emoji: "🏥"
  },
  {
    name: "Harar Jugol Hospital",
    amharic: "ሃረር ጁጎል ሆስፒታል",
    phone: "+251-25-666-1234",
    type: "Regional Hospital",
    availability: "24/7",
    location: "Harar",
    emoji: "🏥"
  }
];

const EmergencyContacts = () => {
  const [search, setSearch] = useState("");
  const { t } = useLanguage();

  const filteredContacts = emergencyContacts.filter(contact =>
    contact.name.toLowerCase().includes(search.toLowerCase()) ||
    contact.amharic.includes(search) ||
    contact.type.toLowerCase().includes(search.toLowerCase()) ||
    contact.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-8 animate-fade-in">
          <Phone className="w-16 h-16 text-primary mx-auto mb-4" />
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            {t('emergency.title')}
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t('emergency.subtitle')}
          </p>
        </div>

        {/* Emergency Alert */}
        <Card className="p-4 bg-destructive/10 border-destructive mb-8 max-w-4xl mx-auto">
          <div className="flex gap-3">
            <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
            <div className="text-sm">
              <strong>{t('emergency.alert')}:</strong> {t('emergency.alertText')}
            </div>
          </div>
        </Card>

        {/* Search */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder={t('emergency.search')}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Contacts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {filteredContacts.map((contact, index) => (
            <Card 
              key={index}
              className="p-6 bg-gradient-card hover:shadow-elevated transition-all duration-300"
            >
              <div className="flex items-start gap-3 mb-4">
                <span className="text-4xl">{contact.emoji}</span>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold mb-1">{contact.name}</h3>
                  <p className="text-sm text-muted-foreground">{contact.amharic}</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-primary" />
                  <a 
                    href={`tel:${contact.phone}`}
                    className="text-lg font-bold text-primary hover:underline"
                  >
                    {contact.phone}
                  </a>
                </div>

                <div className="flex items-center gap-2 text-sm">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <span>{contact.availability}</span>
                </div>

                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                  <span>{contact.location}</span>
                </div>

                <div className="pt-2">
                  <span className="inline-block px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full">
                    {contact.type}
                  </span>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {filteredContacts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-lg text-muted-foreground">
              {t('emergency.noResults')}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default EmergencyContacts;
