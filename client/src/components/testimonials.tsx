import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Neha G.",
    role: "Retail Consultant, Toronto",
    initials: "NG",
    content: "BizTapID made networking so easy at my trade show in Toronto! People loved the instant connection. I got 40% more follow-ups compared to traditional business cards."
  },
  {
    name: "Rajesh M.",
    role: "Business Coach, Mumbai", 
    initials: "RM",
    content: "As a business coach in Mumbai, this is the best investment I've made. My clients book calls directly from my card! Revenue increased by 60% in just 3 months."
  },
  {
    name: "Emily C.",
    role: "Marketing Strategist, California",
    initials: "EC", 
    content: "In California, people expect modern tools. BizTapID gave me the edge I needed. The analytics feature helps me track which connections convert to clients."
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold gradient-text mb-4">Trusted by Professionals Worldwide</h2>
          <p className="text-xl text-gray-600">See what our users in India, Canada, and the USA are saying</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={testimonial.name}
              className="glass-morphism rounded-2xl p-8 card-hover animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mr-4">
                  <span className="text-white font-bold">{testimonial.initials}</span>
                </div>
                <div>
                  <h4 className="font-bold">{testimonial.name}</h4>
                  <p className="text-gray-600 text-sm">{testimonial.role}</p>
                </div>
              </div>
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 italic">"{testimonial.content}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
