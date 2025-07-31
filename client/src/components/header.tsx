import { Button } from "@/components/ui/button";
import { Link, useLocation } from "wouter";
import { CreditCard, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    if (location !== "/") {
      window.location.href = `/#${sectionId}`;
      return;
    }
    
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-200">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <Link href="/" className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <CreditCard className="text-white w-4 h-4" />
          </div>
          <h1 className="text-2xl font-bold gradient-text">BizTapID</h1>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <Link href="/features" className="text-gray-600 hover:text-primary transition-colors">
            Features
          </Link>
          <Link href="/templates" className="text-gray-600 hover:text-primary transition-colors">
            Templates
          </Link>
          <Link href="/integrations" className="text-gray-600 hover:text-primary transition-colors">
            Integrations
          </Link>
          <button 
            onClick={() => scrollToSection('pricing')}
            className="text-gray-600 hover:text-primary transition-colors"
          >
            Pricing
          </button>
          <Link href="/blog" className="text-gray-600 hover:text-primary transition-colors">
            Blog
          </Link>
          <Link href="/about" className="text-gray-600 hover:text-primary transition-colors">
            About
          </Link>
          <button 
            onClick={() => scrollToSection('faq')}
            className="text-gray-600 hover:text-primary transition-colors"
          >
            FAQ
          </button>
        </nav>

        <div className="flex items-center space-x-4">
          <Button className="hidden md:block">
            Get Started
          </Button>
          
          {/* Mobile menu button */}
          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="container mx-auto px-6 py-4 space-y-4">
            <Link 
              href="/features" 
              className="block text-gray-600 hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Features
            </Link>
            <Link 
              href="/templates" 
              className="block text-gray-600 hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Templates
            </Link>
            <Link 
              href="/integrations" 
              className="block text-gray-600 hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Integrations
            </Link>
            <button 
              onClick={() => scrollToSection('pricing')}
              className="block text-gray-600 hover:text-primary transition-colors text-left w-full"
            >
              Pricing
            </button>
            <Link 
              href="/blog" 
              className="block text-gray-600 hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Blog
            </Link>
            <Link 
              href="/about" 
              className="block text-gray-600 hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              About
            </Link>
            <button 
              onClick={() => scrollToSection('faq')}
              className="block text-gray-600 hover:text-primary transition-colors text-left w-full"
            >
              FAQ
            </button>
            <Button className="w-full">
              Get Started
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
