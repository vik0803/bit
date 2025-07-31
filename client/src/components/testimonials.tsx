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
  },
  {
    name: "David L.",
    role: "Real Estate Agent, Vancouver",
    initials: "DL",
    content: "My property listings are now just a tap away! Clients love viewing homes directly from my digital card. Sales have increased by 45% since switching."
  },
  {
    name: "Priya S.",
    role: "Fitness Trainer, Delhi",
    initials: "PS",
    content: "The WhatsApp store integration is amazing! My clients can book sessions and buy supplements directly. It's like having a 24/7 assistant."
  },
  {
    name: "Michael K.",
    role: "Software Developer, Seattle",
    initials: "MK",
    content: "Perfect for tech conferences! The QR code makes it easy to share my GitHub and portfolio. I've received more job offers than ever before."
  },
  {
    name: "Sarah J.",
    role: "Graphic Designer, London",
    initials: "SJ",
    content: "The creative templates are stunning! My portfolio showcases beautifully, and the analytics help me understand which designs clients prefer most."
  },
  {
    name: "Ahmed R.",
    role: "Restaurant Owner, Dubai",
    initials: "AR",
    content: "Customers can view our menu, book tables, and even order delivery - all from one tap! Our repeat customers increased by 50%."
  },
  {
    name: "Lisa T.",
    role: "Marketing Manager, Sydney",
    initials: "LT",
    content: "The customization options are endless! Our team's digital cards perfectly match our brand, and the lead capture feature is invaluable."
  },
  {
    name: "Carlos M.",
    role: "Photographer, Barcelona",
    initials: "CM",
    content: "My photo galleries load instantly, and clients can book shoots directly. The password protection feature is perfect for exclusive portfolios."
  }
];

// Duplicate testimonials for continuous scroll effect
const firstRowTestimonials = [...testimonials, ...testimonials];
const secondRowTestimonials = [...testimonials.slice().reverse(), ...testimonials.slice().reverse()];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold gradient-text mb-4">Trusted by Professionals Worldwide</h2>
          <p className="text-xl text-gray-600">See what our users in India, Canada, and the USA are saying</p>
        </div>
        
        {/* First Row - Scrolling Left to Right */}
        <div className="relative mb-8">
          <div className="flex animate-scroll-left space-x-6">
            {firstRowTestimonials.map((testimonial, index) => (
              <div 
                key={`row1-${index}`}
                className="flex-shrink-0 w-80 glass-morphism rounded-2xl p-6 card-hover"
              >
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center mr-3">
                    <span className="text-white font-bold text-sm">{testimonial.initials}</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">{testimonial.name}</h4>
                    <p className="text-gray-600 text-xs">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 text-sm italic">"{testimonial.content}"</p>
              </div>
            ))}
          </div>
        </div>

        {/* Second Row - Scrolling Right to Left */}
        <div className="relative">
          <div className="flex animate-scroll-right space-x-6">
            {secondRowTestimonials.map((testimonial, index) => (
              <div 
                key={`row2-${index}`}
                className="flex-shrink-0 w-80 glass-morphism rounded-2xl p-6 card-hover"
              >
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center mr-3">
                    <span className="text-white font-bold text-sm">{testimonial.initials}</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">{testimonial.name}</h4>
                    <p className="text-gray-600 text-xs">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 text-sm italic">"{testimonial.content}"</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
