import { Button } from "@/components/ui/button";

export default function HeroSection() {
  return (
    <section className="pt-32 pb-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-5xl mx-auto">
          <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-6 text-gray-900">
            Transform Your <span className="gradient-text">Business Networking</span> Forever
          </h1>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-4xl mx-auto">
            BizTapID is the modern, NFC-enabled digital business card platform that lets you share your professional identity instantly. No apps required, unlimited updates, complete privacy control.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button size="lg" className="text-lg px-8 py-4 bg-primary hover:bg-primary/90">
              Get Started Today
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-4 border-primary text-primary hover:bg-primary hover:text-white">
              Watch Demo
            </Button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-gray-600 mb-16">
            <div className="flex items-center space-x-2">
              <span className="text-primary font-bold">✓</span>
              <span>No App Required</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-primary font-bold">✓</span>
              <span>Instant Updates</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-primary font-bold">✓</span>
              <span>Privacy Protected</span>
            </div>
          </div>

          {/* Trust Indicators */}
          <div className="flex items-center justify-center gap-4 mb-16">
            <div className="flex -space-x-3">
              <div className="w-12 h-12 bg-primary rounded-full border-3 border-white flex items-center justify-center text-white font-bold">P</div>
              <div className="w-12 h-12 bg-blue-500 rounded-full border-3 border-white flex items-center justify-center text-white font-bold">R</div>
              <div className="w-12 h-12 bg-green-500 rounded-full border-3 border-white flex items-center justify-center text-white font-bold">S</div>
              <div className="w-12 h-12 bg-purple-500 rounded-full border-3 border-white flex items-center justify-center text-white font-bold text-lg">+</div>
            </div>
            <p className="text-gray-700 font-semibold">Trusted by 10,000+ companies worldwide</p>
          </div>

          {/* Hero Product Demo */}
          <div className="relative max-w-6xl mx-auto">
            <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100">
              <img 
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&h=600" 
                alt="BizTapID Dashboard Preview" 
                className="rounded-2xl w-full h-auto shadow-lg" 
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
