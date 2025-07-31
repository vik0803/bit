import Header from "@/components/header";
import Footer from "@/components/footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  User, 
  Briefcase, 
  Camera, 
  Stethoscope, 
  Hammer, 
  Palette, 
  Code, 
  Music,
  Plane,
  Coffee,
  Heart,
  Utensils,
  Search,
  Eye,
  Download
} from "lucide-react";
import { useState } from "react";

const templates = [
  {
    id: 1,
    name: "Professional Executive",
    description: "Clean, corporate design perfect for executives, managers, and business leaders.",
    category: "Business",
    icon: Briefcase,
    image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    features: ["Corporate Colors", "Executive Layout", "Leadership Focus"],
    popular: true,
    gradient: "from-blue-600 to-blue-400"
  },
  {
    id: 2,
    name: "Creative Portfolio",
    description: "Vibrant, artistic template ideal for designers, artists, and creative professionals.",
    category: "Creative",
    icon: Palette,
    image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    features: ["Portfolio Gallery", "Creative Colors", "Artistic Layout"],
    popular: false,
    gradient: "from-purple-600 to-pink-400"
  },
  {
    id: 3,
    name: "Tech Professional",
    description: "Modern, sleek design for software developers, IT specialists, and tech entrepreneurs.",
    category: "Technology",
    icon: Code,
    image: "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    features: ["Code Snippets", "Tech Colors", "Developer Tools"],
    popular: true,
    gradient: "from-green-600 to-cyan-400"
  },
  {
    id: 4,
    name: "Healthcare Provider",
    description: "Professional, trustworthy design for doctors, nurses, and healthcare professionals.",
    category: "Healthcare",
    icon: Stethoscope,
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    features: ["Medical Colors", "Trust Elements", "Patient Focus"],
    popular: false,
    gradient: "from-teal-600 to-blue-400"
  },
  {
    id: 5,
    name: "Real Estate Agent",
    description: "Elegant, professional template for real estate agents and property consultants.",
    category: "Real Estate",
    icon: User,
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    features: ["Property Showcase", "Luxury Feel", "Contact Forms"],
    popular: true,
    gradient: "from-yellow-600 to-orange-400"
  },
  {
    id: 6,
    name: "Photographer",
    description: "Visual-focused template perfect for photographers and visual artists.",
    category: "Creative",
    icon: Camera,
    image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    features: ["Image Gallery", "Visual Focus", "Portfolio Display"],
    popular: false,
    gradient: "from-indigo-600 to-purple-400"
  },
  {
    id: 7,
    name: "Construction & Trades",
    description: "Robust, professional design for contractors, builders, and trade professionals.",
    category: "Construction",
    icon: Hammer,
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    features: ["Project Showcase", "Durability Focus", "Service Lists"],
    popular: false,
    gradient: "from-orange-600 to-red-400"
  },
  {
    id: 8,
    name: "Musician & Artist",
    description: "Creative, expressive template for musicians, performers, and entertainers.",
    category: "Entertainment",
    icon: Music,
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    features: ["Music Player", "Event Calendar", "Creative Design"],
    popular: false,
    gradient: "from-pink-600 to-rose-400"
  },
  {
    id: 9,
    name: "Travel & Tourism",
    description: "Adventure-themed template for travel agents, tour guides, and hospitality professionals.",
    category: "Travel",
    icon: Plane,
    image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    features: ["Destination Gallery", "Booking Integration", "Adventure Theme"],
    popular: false,
    gradient: "from-sky-600 to-cyan-400"
  },
  {
    id: 10,
    name: "Restaurant & Food",
    description: "Appetizing template perfect for chefs, restaurant owners, and food service professionals.",
    category: "Food & Beverage",
    icon: Utensils,
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    features: ["Menu Display", "Food Gallery", "Reservation System"],
    popular: false,
    gradient: "from-red-600 to-orange-400"
  },
  {
    id: 11,
    name: "Minimalist Clean",
    description: "Simple, elegant design that works for any profession with a focus on content.",
    category: "Universal",
    icon: User,
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    features: ["Clean Design", "Universal Appeal", "Content Focus"],
    popular: true,
    gradient: "from-gray-600 to-slate-400"
  },
  {
    id: 12,
    name: "Fitness & Wellness",
    description: "Energetic, health-focused template for fitness trainers, nutritionists, and wellness coaches.",
    category: "Health & Fitness",
    icon: Heart,
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
    features: ["Program Showcase", "Health Colors", "Booking System"],
    popular: false,
    gradient: "from-green-600 to-emerald-400"
  }
];

const categories = ["All", "Business", "Creative", "Technology", "Healthcare", "Real Estate", "Construction", "Entertainment", "Travel", "Food & Beverage", "Universal", "Health & Fitness"];

export default function Templates() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || template.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 hero-gradient">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-6">
            Choose Your Perfect <span className="gradient-text">Template</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Select from 35+ professionally designed templates that suit your industry and personal style. 
            Each template is fully customizable and mobile-responsive.
          </p>

          {/* Search and Filter */}
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row gap-4 mb-8">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  type="text"
                  placeholder="Search templates..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="h-12 text-lg pl-10"
                />
              </div>
            </div>
            
            {/* Category Filter */}
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  onClick={() => setSelectedCategory(category)}
                  className="text-sm"
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Template Features */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold gradient-text mb-4">What Makes Our Templates Special</h2>
            <p className="text-xl text-gray-600">Every template comes loaded with powerful features</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <User className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Fully Customizable</h3>
              <p className="text-gray-600">Colors, fonts, layouts, and content - everything can be personalized.</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Coffee className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Mobile Responsive</h3>
              <p className="text-gray-600">Perfect display on all devices - phones, tablets, and desktops.</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Download className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Easy Setup</h3>
              <p className="text-gray-600">Get started in minutes with our intuitive template customization.</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Eye className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Regular Updates</h3>
              <p className="text-gray-600">New templates and features added monthly based on user feedback.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Templates Grid */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold gradient-text mb-4">
              {filteredTemplates.length} Template{filteredTemplates.length !== 1 ? 's' : ''} Found
            </h2>
            <p className="text-xl text-gray-600">
              {selectedCategory !== "All" ? `Showing ${selectedCategory} templates` : "All available templates"}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredTemplates.map((template, index) => {
              const IconComponent = template.icon;
              return (
                <Card key={template.id} className="card-hover overflow-hidden relative">
                  {template.popular && (
                    <Badge className="absolute top-4 left-4 z-10 bg-primary text-white">
                      Popular
                    </Badge>
                  )}
                  
                  <div className="relative">
                    <img 
                      src={template.image} 
                      alt={template.name}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Button variant="secondary" size="sm">
                        <Eye className="w-4 h-4 mr-2" />
                        Preview
                      </Button>
                    </div>
                  </div>
                  
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between mb-2">
                      <div className={`w-10 h-10 bg-gradient-to-br ${template.gradient} rounded-full flex items-center justify-center`}>
                        <IconComponent className="w-5 h-5 text-white" />
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {template.category}
                      </Badge>
                    </div>
                    <CardTitle className="text-lg">{template.name}</CardTitle>
                  </CardHeader>
                  
                  <CardContent className="pt-0">
                    <CardDescription className="text-sm text-gray-600 mb-3">
                      {template.description}
                    </CardDescription>
                    
                    <div className="space-y-3">
                      <div className="flex flex-wrap gap-1">
                        {template.features.map((feature) => (
                          <Badge key={feature} variant="outline" className="text-xs">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                      
                      <Button className="w-full text-sm" size="sm">
                        Use This Template
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {filteredTemplates.length === 0 && (
            <div className="text-center py-16">
              <h3 className="text-2xl font-bold text-gray-400 mb-4">No templates found</h3>
              <p className="text-gray-500 mb-6">Try adjusting your search terms or category filter.</p>
              <Button onClick={() => { setSearchTerm(""); setSelectedCategory("All"); }}>
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Custom Template CTA */}
      <section className="py-16 bg-primary text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">Need a Custom Template?</h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto opacity-90">
            Can't find the perfect template for your industry? Our design team can create 
            a custom template tailored specifically to your brand and requirements.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="text-lg px-8 py-4">
              Request Custom Template
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-primary">
              Contact Design Team
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}