import { CreditCard, RefreshCw, Shield, Calendar, Wifi } from "lucide-react";

const features = [
  {
    icon: CreditCard,
    title: "One Card, One Identity",
    description: "Combine all your professional profiles, contact information, and links into one powerful digital identity that works everywhere."
  },
  {
    icon: RefreshCw,
    title: "Real-Time Updates",
    description: "Update your information anytime and it syncs instantly across all shared cards. No need to reprint or redistribute."
  },
  {
    icon: Shield,
    title: "Privacy Controls",
    description: "Password-protect your card and control exactly what information different contacts can see. Your privacy, your choice."
  },
  {
    icon: Calendar,
    title: "Integrated Meeting Links",
    description: "Let clients and contacts book meetings directly from your card. No more email back-and-forth or scheduling conflicts."
  },
  {
    icon: Wifi,
    title: "Works with NFC & QR",
    description: "Physical and digital reach with no app required. Tap NFC cards or scan QR codes for instant connection anywhere in the world."
  }
];

export default function ValueProposition() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold gradient-text mb-4">Why Choose BizTapID?</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Five powerful reasons why professionals across India, Canada, and the USA trust BizTapID for their digital networking needs.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div 
                key={feature.title}
                className="glass-morphism rounded-2xl p-8 card-hover animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                  <IconComponent className="text-primary w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
