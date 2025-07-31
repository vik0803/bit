import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { HelpCircle, Shield, RefreshCw, Copy, Truck, Globe } from "lucide-react";

const faqs = [
  {
    id: "1",
    icon: HelpCircle,
    question: "How does NFC work without requiring an app?",
    answer: "BizTapID uses NFC Forum Type 4 tags that redirect to web URLs. When someone taps your NFC card with their smartphone, it automatically opens your digital profile in their default browser - no app download required. This works on both Android and iPhone devices with NFC capability."
  },
  {
    id: "2", 
    icon: Shield,
    question: "How secure is my data on BizTapID?",
    answer: "Your data is encrypted end-to-end and stored on secure servers with bank-level security. You have complete control over what information is shared, with whom, and when. Password protection adds an extra layer of security, and you can revoke access at any time."
  },
  {
    id: "3",
    icon: RefreshCw,
    question: "How quickly do updates sync across all shared cards?",
    answer: "Updates are instant! When you change information in your dashboard, it immediately reflects across all NFC cards and QR codes you've shared. Recipients always see your most current information without you having to notify them or redistribute new cards."
  },
  {
    id: "4",
    icon: Copy,
    question: "Can I manage multiple cards for different purposes?", 
    answer: "Absolutely! Create separate cards for business, personal networking, events, or different roles. Each card can have unique information, branding, and privacy settings. Switch between them easily in your dashboard and track performance separately."
  },
  {
    id: "5",
    icon: Truck,
    question: "How long does it take to receive physical NFC cards?",
    answer: "Physical NFC cards are printed and shipped within 2-3 business days. Delivery typically takes 5-7 business days within India, 10-14 days to Canada and USA. Express shipping options are available for urgent orders."
  },
  {
    id: "6",
    icon: Globe,
    question: "Do BizTapID cards work internationally?",
    answer: "Yes! BizTapID works worldwide. Your digital profile is accessible from anywhere with an internet connection. NFC functionality works with any NFC-enabled smartphone globally, and QR codes can be scanned by any QR reader app or built-in camera functionality."
  }
];

export default function FAQSection() {
  return (
    <section id="faq" className="py-16 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold gradient-text mb-4">Frequently Asked Questions</h2>
          <p className="text-xl text-gray-600">Everything you need to know about BizTapID</p>
        </div>
        <div className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="space-y-6">
            {faqs.map((faq) => {
              const IconComponent = faq.icon;
              return (
                <AccordionItem key={faq.id} value={faq.id} className="bg-white rounded-2xl shadow-lg p-8 border-0">
                  <AccordionTrigger className="text-left hover:no-underline">
                    <div className="flex items-center">
                      <IconComponent className="text-primary w-6 h-6 mr-3 flex-shrink-0" />
                      <span className="text-xl font-bold">{faq.question}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-600 mt-4 ml-9">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
