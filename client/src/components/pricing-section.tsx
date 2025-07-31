import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, Gift, Plus, MessageSquare, CreditCard } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "₹99",
    period: "/mo",
    description: "Perfect for individuals",
    popular: false,
    features: [
      "1 Virtual Profile",
      "NFC + QR Code",
      "Real-time Updates",
      "Basic Analytics"
    ]
  },
  {
    name: "Professional", 
    price: "₹199",
    period: "/mo",
    description: "For content creators",
    popular: true,
    features: [
      "Everything in Starter",
      "Blogs & Testimonials", 
      "Advanced Analytics",
      "Custom Branding"
    ]
  },
  {
    name: "Business",
    price: "₹299", 
    period: "/mo",
    description: "For growing businesses",
    popular: false,
    features: [
      "Everything in Professional",
      "Multiple Virtual Cards",
      "Team Management", 
      "Priority Support"
    ]
  },
  {
    name: "Enterprise",
    price: "₹399",
    period: "/mo", 
    description: "For sales teams",
    popular: false,
    features: [
      "Everything in Business",
      "WhatsApp Micro Store",
      "Advanced Integrations",
      "24/7 Support"
    ]
  }
];

const addons = [
  {
    icon: Plus,
    title: "Additional Virtual Cards",
    description: "1-5 cards: ₹75/mo each\n6-10 cards: ₹65/mo each\n11+ cards: ₹55/mo each"
  },
  {
    icon: MessageSquare,
    title: "Additional WhatsApp Stores", 
    description: "₹299/mo each\nPerfect for multiple\nproduct lines"
  },
  {
    icon: CreditCard,
    title: "Premium NFC PVC Card",
    description: "₹899 + ₹100 delivery\nHigh-quality, durable\nprofessional cards"
  }
];

export default function PricingSection() {
  return (
    <section id="pricing" className="py-16 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold gradient-text mb-4">Choose Your Plan</h2>
          <p className="text-xl text-gray-600 mb-8">Flexible pricing options for every professional need</p>
          <div className="inline-flex items-center bg-green-100 text-green-800 px-4 py-2 rounded-full font-semibold">
            <Gift className="w-4 h-4 mr-2" />
            Save 10% with Yearly Plans + Free Profile Creation
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {plans.map((plan) => (
            <Card key={plan.name} className={`card-hover relative ${plan.popular ? 'border-primary border-2' : ''}`}>
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-primary text-white">Popular</Badge>
                </div>
              )}
              <CardHeader className="text-center">
                <CardTitle className="text-2xl mb-2">{plan.name}</CardTitle>
                <div className="text-4xl font-bold text-primary mb-2">
                  {plan.price}<span className="text-lg text-gray-500">{plan.period}</span>
                </div>
                <CardDescription>{plan.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <ul className="space-y-4">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-center">
                      <Check className="w-4 h-4 text-green-500 mr-3 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button 
                  className={`w-full ${plan.popular ? 'bg-primary hover:bg-primary/90' : 'bg-gray-100 text-gray-800 hover:bg-gray-200'}`}
                >
                  Get Started
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Add-ons Section */}
        <div className="bg-gray-50 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-center mb-8">Add-ons & Extras</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {addons.map((addon) => {
              const IconComponent = addon.icon;
              return (
                <div key={addon.title} className="text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="text-primary w-6 h-6" />
                  </div>
                  <h4 className="font-bold mb-2">{addon.title}</h4>
                  <p className="text-gray-600 text-sm whitespace-pre-line">{addon.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
