import { User, MessageSquare, PenTool, CreditCard, Lock, Wifi } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: User,
    title: "Customizable Digital Profile",
    description: "Create stunning, branded profiles that reflect your professional identity with custom colors, fonts, and layouts.",
    gradient: "from-primary to-indigo-400"
  },
  {
    icon: MessageSquare,
    title: "WhatsApp Micro Store", 
    description: "Sell products and services directly through WhatsApp integration. Turn every contact into a potential customer.",
    gradient: "from-green-500 to-green-400"
  },
  {
    icon: PenTool,
    title: "Blogs & Testimonials Showcase",
    description: "Share your expertise through integrated blogging and display client testimonials to build trust and authority.",
    gradient: "from-purple-500 to-purple-400"
  },
  {
    icon: CreditCard,
    title: "Multiple Virtual Cards",
    description: "Create different cards for different purposes - business, personal, events, or specific projects. Ultimate flexibility.",
    gradient: "from-orange-500 to-orange-400"
  },
  {
    icon: Lock,
    title: "Password Protected Views",
    description: "Control access to sensitive information with password protection. Different levels of access for different contacts.",
    gradient: "from-red-500 to-red-400"
  },
  {
    icon: Wifi,
    title: "NFC + QR Code Compatibility",
    description: "Universal compatibility with NFC-enabled devices and QR code scanners. Works with any smartphone, no app required.",
    gradient: "from-blue-500 to-blue-400"
  }
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-16 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold gradient-text mb-4">Powerful Features for Modern Professionals</h2>
          <p className="text-xl text-gray-600">Everything you need to revolutionize your business networking</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div 
                key={feature.title}
                className="bg-white rounded-2xl p-8 shadow-lg card-hover animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${feature.gradient} rounded-full flex items-center justify-center mb-6`}>
                  <IconComponent className="text-white w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            );
          })}
        </div>
        
        <div className="text-center">
          <p className="text-lg text-gray-600 mb-6">
            This is just the beginning. BizTapID offers 22 powerful features to transform your networking.
          </p>
          <Link href="/features">
            <Button size="lg" className="text-lg px-8 py-4">
              Explore All 22 Features
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
