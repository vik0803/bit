import Header from "@/components/header";
import HeroSection from "@/components/hero-section";
import ValueProposition from "@/components/value-proposition";
import Testimonials from "@/components/testimonials";
import FeaturesSection from "@/components/features-section";
import PricingSection from "@/components/pricing-section";
import FAQSection from "@/components/faq-section";
import Footer from "@/components/footer";
import AnimatedCounter from "@/components/animated-counter";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <HeroSection />
      <ValueProposition />
      {/* Stats Section */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Trusted by professionals worldwide</h2>
            <p className="text-xl opacity-90">See how BizTapID is transforming business networking globally</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <AnimatedCounter 
                end={10000} 
                suffix="+" 
                duration={2500}
                className="text-5xl font-bold mb-2" 
              />
              <div className="text-lg opacity-90">Active Users</div>
            </div>
            <div>
              <AnimatedCounter 
                end={50} 
                suffix="+" 
                duration={2000}
                className="text-5xl font-bold mb-2" 
              />
              <div className="text-lg opacity-90">Countries</div>
            </div>
            <div>
              <AnimatedCounter 
                end={99.9} 
                suffix="%" 
                duration={2200}
                decimals={1}
                className="text-5xl font-bold mb-2" 
              />
              <div className="text-lg opacity-90">Uptime</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">24/7</div>
              <div className="text-lg opacity-90">Support</div>
            </div>
          </div>
        </div>
      </section>

      <div className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">See BizTapID in Action</h2>
            <p className="text-xl text-gray-600">Experience the power of modern digital networking</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-6 shadow-lg card-hover">
              <img 
                src="https://images.unsplash.com/photo-1556740738-b6a63e27c4df?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="Digital Profile Example" 
                className="rounded-xl w-full h-48 object-cover mb-4" 
              />
              <h3 className="text-xl font-bold mb-2">Digital Profile Example</h3>
              <p className="text-gray-600">Beautiful, customizable profiles that showcase your professional brand</p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg card-hover">
              <img 
                src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="QR Code Sharing" 
                className="rounded-xl w-full h-48 object-cover mb-4" 
              />
              <h3 className="text-xl font-bold mb-2">QR Code Sharing</h3>
              <p className="text-gray-600">Universal QR codes work on any device, no app installation required</p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg card-hover">
              <img 
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="NFC Card Tap Demo" 
                className="rounded-xl w-full h-48 object-cover mb-4" 
              />
              <h3 className="text-xl font-bold mb-2">NFC Card Tap Demo</h3>
              <p className="text-gray-600">Premium NFC cards provide instant connection with a simple tap</p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg card-hover">
              <img 
                src="https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="WhatsApp Store Interface" 
                className="rounded-xl w-full h-48 object-cover mb-4" 
              />
              <h3 className="text-xl font-bold mb-2">WhatsApp Store Interface</h3>
              <p className="text-gray-600">Sell products directly through WhatsApp integration</p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg card-hover md:col-span-2 lg:col-span-2">
              <img 
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400" 
                alt="Dashboard Settings" 
                className="rounded-xl w-full h-48 object-cover mb-4" 
              />
              <h3 className="text-xl font-bold mb-2">Dashboard Settings</h3>
              <p className="text-gray-600">Powerful analytics and management tools to track your networking success</p>
            </div>
          </div>
        </div>
      </div>
      <Testimonials />
      <FeaturesSection />
      <PricingSection />
      <FAQSection />
      <div className="py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Networking?</h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto opacity-90">
            Join thousands of professionals who have revolutionized their business networking with BizTapID. 
            Start building meaningful connections today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <button className="bg-white text-primary px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors shadow-lg">
              Get Started with BizTapID Today
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-primary transition-colors">
              Schedule Demo
            </button>
          </div>
          <div className="flex justify-center items-center space-x-8 text-sm opacity-75">
            <div className="flex items-center space-x-2">
              <span>✓</span>
              <span>30-Day Money Back Guarantee</span>
            </div>
            <div className="flex items-center space-x-2">
              <span>✓</span>
              <span>No Setup Fees</span>
            </div>
            <div className="flex items-center space-x-2">
              <span>✓</span>
              <span>Cancel Anytime</span>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
