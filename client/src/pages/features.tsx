import Header from "@/components/header";
import Footer from "@/components/footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { 
  User, 
  MessageSquare, 
  PenTool, 
  CreditCard, 
  Lock, 
  Wifi, 
  QrCode,
  Calendar,
  BarChart3,
  Shield,
  Smartphone,
  Globe,
  Share2,
  Settings,
  Zap,
  FileText,
  Camera,
  Mail,
  Phone,
  MapPin,
  Link2,
  Star
} from "lucide-react";
import { useState } from "react";

const allFeatures = [
  {
    id: 1,
    title: "Customizable Digital Profile",
    description: "Create stunning, branded profiles that reflect your professional identity with custom colors, fonts, and layouts.",
    icon: User,
    category: "Profile"
  },
  {
    id: 2,
    title: "WhatsApp Micro Store",
    description: "Sell products and services directly through WhatsApp integration. Turn every contact into a potential customer.",
    icon: MessageSquare,
    category: "Business"
  },
  {
    id: 3,
    title: "Blogs & Testimonials Showcase",
    description: "Share your expertise through integrated blogging and display client testimonials to build trust and authority.",
    icon: PenTool,
    category: "Content"
  },
  {
    id: 4,
    title: "Multiple Virtual Cards",
    description: "Create different cards for different purposes - business, personal, events, or specific projects. Ultimate flexibility.",
    icon: CreditCard,
    category: "Management"
  },
  {
    id: 5,
    title: "Password Protected Views",
    description: "Control access to sensitive information with password protection. Different levels of access for different contacts.",
    icon: Lock,
    category: "Security"
  },
  {
    id: 6,
    title: "NFC + QR Code Compatibility",
    description: "Universal compatibility with NFC-enabled devices and QR code scanners. Works with any smartphone, no app required.",
    icon: Wifi,
    category: "Technology"
  },
  {
    id: 7,
    title: "Real-Time Updates",
    description: "Update your information anytime and it syncs instantly across all shared cards. No need to reprint or redistribute.",
    icon: Zap,
    category: "Technology"
  },
  {
    id: 8,
    title: "Meeting Scheduler Integration",
    description: "Let clients and contacts book meetings directly from your card. No more email back-and-forth or scheduling conflicts.",
    icon: Calendar,
    category: "Business"
  },
  {
    id: 9,
    title: "Advanced Analytics",
    description: "Track card views, engagement rates, and conversion metrics. Understand which connections convert to business.",
    icon: BarChart3,
    category: "Analytics"
  },
  {
    id: 10,
    title: "Privacy Controls",
    description: "Granular privacy settings let you control exactly what information different contacts can see. Your data, your rules.",
    icon: Shield,
    category: "Security"
  },
  {
    id: 11,
    title: "Mobile Optimized",
    description: "Beautiful, responsive design that works perfectly on all devices. Mobile-first approach for modern professionals.",
    icon: Smartphone,
    category: "Technology"
  },
  {
    id: 12,
    title: "Global Accessibility",
    description: "Your digital profile works worldwide. No geographical restrictions or international compatibility issues.",
    icon: Globe,
    category: "Global"
  },
  {
    id: 13,
    title: "Social Media Integration",
    description: "Connect all your social profiles in one place. LinkedIn, Instagram, Twitter, and more - all accessible with one tap.",
    icon: Share2,
    category: "Social"
  },
  {
    id: 14,
    title: "Custom Branding",
    description: "Upload your logo, choose brand colors, and create a consistent brand experience across all touchpoints.",
    icon: Settings,
    category: "Branding"
  },
  {
    id: 15,
    title: "Contact Form Builder",
    description: "Create custom contact forms to capture leads directly from your digital business card. No third-party tools needed.",
    icon: FileText,
    category: "Lead Generation"
  },
  {
    id: 16,
    title: "Photo Gallery",
    description: "Showcase your work, products, or portfolio with integrated photo galleries. Visual storytelling made easy.",
    icon: Camera,
    category: "Content"
  },
  {
    id: 17,
    title: "Email Signatures",
    description: "Generate professional email signatures with your digital card link. Consistent branding in every email.",
    icon: Mail,
    category: "Communication"
  },
  {
    id: 18,
    title: "Direct Contact Actions",
    description: "Enable one-tap calling, texting, and emailing. Remove friction from the connection process.",
    icon: Phone,
    category: "Communication"
  },
  {
    id: 19,
    title: "Location Sharing",
    description: "Share your business location or meeting points with integrated maps. Make it easy for people to find you.",
    icon: MapPin,
    category: "Location"
  },
  {
    id: 20,
    title: "Custom Links & CTAs",
    description: "Add unlimited custom links and call-to-action buttons. Drive traffic to your website, booking page, or store.",
    icon: Link2,
    category: "Marketing"
  },
  {
    id: 21,
    title: "Review Collection",
    description: "Automatically collect and display customer reviews. Build social proof and credibility with authentic testimonials.",
    icon: Star,
    category: "Social Proof"
  },
  {
    id: 22,
    title: "Dynamic QR Codes",
    description: "Generate dynamic QR codes that can be updated without reprinting. Perfect for business cards and marketing materials.",
    icon: QrCode,
    category: "Technology"
  }
];

const categories = ["All", "Profile", "Business", "Content", "Management", "Security", "Technology", "Analytics", "Global", "Social", "Branding", "Lead Generation", "Communication", "Location", "Marketing", "Social Proof"];

export default function Features() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredFeatures = allFeatures.filter(feature => {
    const matchesSearch = feature.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         feature.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || feature.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 hero-gradient">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-6">
            Discover All <span className="gradient-text">BizTapID Features</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            22 powerful features designed to revolutionize your professional networking. 
            From digital profiles to WhatsApp stores, we've got everything you need.
          </p>

          {/* Search and Filter */}
          <div className="max-w-4xl mx-auto mb-12">
            <div className="flex flex-col md:flex-row gap-4 mb-8">
              <div className="flex-1">
                <Input
                  type="text"
                  placeholder="Search features..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="h-12 text-lg"
                />
              </div>
            </div>
            
            {/* Category Filter */}
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  onClick={() => setSelectedCategory(category)}
                  className="text-sm"
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold gradient-text mb-4">
              {filteredFeatures.length} Feature{filteredFeatures.length !== 1 ? 's' : ''} Found
            </h2>
            <p className="text-xl text-gray-600">
              {selectedCategory !== "All" ? `Showing ${selectedCategory} features` : "All BizTapID features"}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredFeatures.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <Card key={feature.id} className="card-hover animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                  <CardHeader>
                    <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mb-4">
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                    <div className="inline-block bg-accent/20 text-primary px-2 py-1 rounded-full text-xs font-semibold">
                      {feature.category}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-gray-600">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {filteredFeatures.length === 0 && (
            <div className="text-center py-16">
              <h3 className="text-2xl font-bold text-gray-400 mb-4">No features found</h3>
              <p className="text-gray-500 mb-6">Try adjusting your search terms or category filter.</p>
              <Button onClick={() => { setSearchTerm(""); setSelectedCategory("All"); }}>
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Experience These Features?</h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto opacity-90">
            Get access to all 22 powerful features with your BizTapID subscription. 
            Start your digital networking transformation today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="text-lg px-8 py-4">
              Start Free Trial
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-primary">
              View Pricing
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
