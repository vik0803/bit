import Header from "@/components/header";
import Footer from "@/components/footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  MessageSquare, 
  Calendar, 
  CreditCard, 
  Mail, 
  Video, 
  Camera, 
  MapPin, 
  Phone,
  Globe,
  Zap,
  Shield,
  Clock
} from "lucide-react";

const integrations = [
  {
    name: "WhatsApp Business",
    description: "Create micro-stores and enable direct product discovery through WhatsApp chat integration.",
    icon: MessageSquare,
    category: "Communication",
    features: ["Product Catalog", "Order Management", "Customer Support", "Automated Responses"],
    status: "Available",
    gradient: "from-green-500 to-green-400"
  },
  {
    name: "Calendar Integrations",
    description: "Sync with Google Calendar, Outlook, and Apple Calendar for seamless appointment booking.",
    icon: Calendar,
    category: "Scheduling",
    features: ["Availability Sync", "Auto-booking", "Reminder Notifications", "Time Zone Support"],
    status: "Available",
    gradient: "from-blue-500 to-blue-400"
  },  
  {
    name: "Payment Gateways",
    description: "Accept payments through Stripe, Razorpay, PayPal, Flutterwave, and more payment providers.",
    icon: CreditCard,
    category: "Payments",
    features: ["Stripe", "Razorpay", "PayPal", "Flutterwave", "Phonepe", "Payfast"],
    status: "Available",
    gradient: "from-purple-500 to-purple-400"
  },
  {
    name: "Email Marketing",
    description: "Connect with Mailchimp, ConvertKit, and other email platforms for automated follow-ups.",
    icon: Mail,
    category: "Marketing",
    features: ["List Sync", "Automated Campaigns", "Segmentation", "Analytics"],
    status: "Available",
    gradient: "from-orange-500 to-orange-400"
  },
  {
    name: "Video Conferencing",
    description: "Integrate Zoom, Google Meet, and Microsoft Teams for instant meeting setup.",
    icon: Video,
    category: "Communication",
    features: ["Instant Meetings", "Scheduled Calls", "Recording", "Screen Share"],
    status: "Available",
    gradient: "from-indigo-500 to-indigo-400"
  },
  {
    name: "Social Media",
    description: "Connect Instagram, LinkedIn, Twitter, and Facebook for unified social presence.",
    icon: Camera,
    category: "Social",
    features: ["Instagram Feed", "LinkedIn Sync", "Auto-posting", "Social Analytics"],
    status: "Available",
    gradient: "from-pink-500 to-pink-400"
  },
  {
    name: "Google Maps",
    description: "Embed location information and provide easy navigation to your business address.",
    icon: MapPin,
    category: "Location",
    features: ["Location Embed", "Directions", "Business Hours", "Multiple Locations"],
    status: "Available",
    gradient: "from-red-500 to-red-400"
  },
  {
    name: "CRM Systems",
    description: "Sync contacts with Salesforce, HubSpot, and other CRM platforms automatically.",
    icon: Phone,
    category: "Sales",
    features: ["Contact Sync", "Lead Tracking", "Pipeline Management", "Activity Logging"],
    status: "Coming Soon",
    gradient: "from-teal-500 to-teal-400"
  },
  {
    name: "Website Builders",
    description: "Embed your BizTapID profile on WordPress, Wix, Squarespace, and other platforms.",
    icon: Globe,
    category: "Web",
    features: ["WordPress Plugin", "Embed Codes", "Custom Styling", "Responsive Design"],
    status: "Available",
    gradient: "from-cyan-500 to-cyan-400"
  },
  {
    name: "Analytics Platforms",
    description: "Track performance with Google Analytics, Facebook Pixel, and custom tracking codes.",
    icon: Zap,
    category: "Analytics",
    features: ["Google Analytics", "Facebook Pixel", "Custom Events", "Conversion Tracking"],
    status: "Available",
    gradient: "from-yellow-500 to-yellow-400"
  },
  {
    name: "Security & Authentication",
    description: "Implement two-factor authentication and SSO with enterprise security standards.",
    icon: Shield,
    category: "Security",
    features: ["2FA", "SSO", "OAuth", "Enterprise Security"],
    status: "Coming Soon",
    gradient: "from-gray-500 to-gray-400"
  },
  {
    name: "Automation Tools",
    description: "Connect with Zapier, IFTTT, and Make.com for powerful workflow automation.",
    icon: Clock,
    category: "Automation",
    features: ["Zapier", "IFTTT", "Make.com", "Custom Webhooks"],
    status: "Available",
    gradient: "from-emerald-500 to-emerald-400"
  }
];

const categories = ["All", "Communication", "Scheduling", "Payments", "Marketing", "Social", "Location", "Sales", "Web", "Analytics", "Security", "Automation"];

export default function Integrations() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 hero-gradient">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-6">
            Powerful <span className="gradient-text">Integrations</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Connect BizTapID with your favorite tools and platforms. 
            Streamline your workflow and maximize your networking potential.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg px-8 py-4">
              Explore Integrations
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-4">
              Request Integration
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">50+</div>
              <div className="text-gray-600">Available Integrations</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">99.9%</div>
              <div className="text-gray-600">Uptime Guarantee</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">&lt; 5min</div>
              <div className="text-gray-600">Setup Time</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">24/7</div>
              <div className="text-gray-600">Support Available</div>
            </div>
          </div>
        </div>
      </section>

      {/* Integrations Grid */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold gradient-text mb-4">Available Integrations</h2>
            <p className="text-xl text-gray-600">Connect with the tools you already use and love</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {integrations.map((integration, index) => {
              const IconComponent = integration.icon;
              return (
                <Card key={integration.name} className="card-hover relative overflow-hidden">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-16 h-16 bg-gradient-to-br ${integration.gradient} rounded-full flex items-center justify-center`}>
                        <IconComponent className="w-8 h-8 text-white" />
                      </div>
                      <Badge 
                        variant={integration.status === "Available" ? "default" : "secondary"}
                        className={integration.status === "Available" ? "bg-green-500" : ""}
                      >
                        {integration.status}
                      </Badge>
                    </div>
                    <CardTitle className="text-xl">{integration.name}</CardTitle>
                    <Badge variant="outline" className="w-fit">
                      {integration.category}
                    </Badge>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-gray-600 mb-4">
                      {integration.description}
                    </CardDescription>
                    <div className="space-y-2">
                      <div className="text-sm font-semibold text-gray-700">Key Features:</div>
                      <div className="flex flex-wrap gap-1">
                        {integration.features.slice(0, 3).map((feature) => (
                          <Badge key={feature} variant="outline" className="text-xs">
                            {feature}
                          </Badge>
                        ))}
                        {integration.features.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{integration.features.length - 3} more
                          </Badge>
                        )}
                      </div>
                    </div>
                    <Button 
                      className="w-full mt-4" 
                      variant={integration.status === "Available" ? "default" : "outline"}
                      disabled={integration.status !== "Available"}
                    >
                      {integration.status === "Available" ? "Connect Now" : "Coming Soon"}
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold gradient-text mb-4">How Integrations Work</h2>
            <p className="text-xl text-gray-600">Simple setup, powerful results</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary">1</span>
              </div>
              <h3 className="text-xl font-bold mb-2">Choose Integration</h3>
              <p className="text-gray-600">Select from our library of 50+ pre-built integrations or request a custom one.</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary">2</span>
              </div>
              <h3 className="text-xl font-bold mb-2">Authenticate</h3>
              <p className="text-gray-600">Securely connect your accounts with OAuth or API keys in just a few clicks.</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary">3</span>
              </div>
              <h3 className="text-xl font-bold mb-2">Automate</h3>
              <p className="text-gray-600">Enjoy seamless data sync and automated workflows across all your tools.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Enterprise Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold gradient-text mb-6">Enterprise Integrations</h2>
            <p className="text-xl text-gray-600 mb-8">
              Need custom integrations for your organization? Our enterprise team can build 
              bespoke solutions that fit your specific workflow requirements.
            </p>
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <h3 className="text-xl font-bold mb-4">What We Offer</h3>
                <ul className="text-left space-y-2 text-gray-600">
                  <li>• Custom API development</li>
                  <li>• White-label solutions</li>
                  <li>• Advanced security compliance</li>
                  <li>• Dedicated support team</li>
                  <li>• SLA guarantees</li>
                </ul>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <h3 className="text-xl font-bold mb-4">Industries We Serve</h3>
                <ul className="text-left space-y-2 text-gray-600">
                  <li>• Healthcare & Medical</li>
                  <li>• Financial Services</li>
                  <li>• Real Estate</li>
                  <li>• Technology & SaaS</li>
                  <li>• Professional Services</li>
                </ul>
              </div>
            </div>
            <Button size="lg" className="text-lg px-8 py-4">
              Contact Enterprise Team
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}