import Header from "@/components/header";
import Footer from "@/components/footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Target, Eye, Award, Users, Globe, Zap } from "lucide-react";
import AnimatedCounter from "@/components/animated-counter";

const stats = [
  { label: "Active Users", value: "10,000+", icon: Users },
  { label: "Countries Served", value: "3", icon: Globe },
  { label: "Cards Created", value: "50,000+", icon: Award },
  { label: "Response Time", value: "<24hrs", icon: Zap }
];

const team = [
  {
    name: "Priya Sharma",
    role: "Founder & CEO",
    description: "10+ years in digital transformation, formerly at Microsoft and Google.",
    initials: "PS"
  },
  {
    name: "Rajesh Kumar",
    role: "CTO",
    description: "Tech visionary with expertise in NFC technology and mobile solutions.",
    initials: "RK"
  },
  {
    name: "Sarah Johnson",
    role: "Head of Design",
    description: "Award-winning designer focused on user experience and accessibility.",
    initials: "SJ"
  },
  {
    name: "Michael Chen",
    role: "VP of Sales",
    description: "15+ years in B2B sales, helping professionals transform their networking.",
    initials: "MC"
  }
];

export default function About() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 hero-gradient">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-6">
            About <span className="gradient-text">BizTapID</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            We're revolutionizing how professionals connect, share, and grow their networks 
            through innovative digital business card technology.
          </p>
        </div>
      </section>

      {/* Mission, Vision, Goals */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            <Card className="card-hover text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <Eye className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-2xl gradient-text">Our Vision</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600 text-base">
                  To create a world where meaningful professional connections happen instantly, 
                  sustainably, and without barriers. We envision a future where traditional 
                  business cards are obsolete, replaced by dynamic, intelligent networking tools.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="card-hover text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-400 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-2xl gradient-text">Our Mission</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600 text-base">
                  To empower professionals, entrepreneurs, and businesses with cutting-edge 
                  digital networking solutions that are accessible, secure, and environmentally 
                  friendly. We make networking effortless and effective for everyone.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="card-hover text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-400 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-2xl gradient-text">Our Goals</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600 text-base">
                  To serve 1 million professionals by 2026, reduce paper waste by 10 million 
                  business cards annually, and become the leading digital networking platform 
                  in India, Canada, and the USA while expanding globally.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-primary text-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Our Impact in Numbers</h2>
            <p className="text-xl opacity-90">Making a difference in professional networking worldwide</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <Users className="w-12 h-12 mx-auto mb-4 opacity-80" />
              <AnimatedCounter 
                end={10000} 
                suffix="+" 
                duration={2500}
                className="text-3xl font-bold mb-2" 
              />
              <div className="text-lg opacity-90">Active Users</div>
            </div>
            <div className="text-center">
              <Globe className="w-12 h-12 mx-auto mb-4 opacity-80" />
              <AnimatedCounter 
                end={3} 
                duration={1500}
                className="text-3xl font-bold mb-2" 
              />
              <div className="text-lg opacity-90">Countries Served</div>
            </div>
            <div className="text-center">
              <Award className="w-12 h-12 mx-auto mb-4 opacity-80" />
              <AnimatedCounter 
                end={50000} 
                suffix="+" 
                duration={3000}
                className="text-3xl font-bold mb-2" 
              />
              <div className="text-lg opacity-90">Cards Created</div>
            </div>
            <div className="text-center">
              <Zap className="w-12 h-12 mx-auto mb-4 opacity-80" />
              <div className="text-3xl font-bold mb-2">&lt;24hrs</div>
              <div className="text-lg opacity-90">Response Time</div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold gradient-text mb-4">Meet Our Team</h2>
            <p className="text-xl text-gray-600">The passionate people behind BizTapID's success</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card key={member.name} className="card-hover text-center">
                <CardHeader>
                  <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-bold text-xl">{member.initials}</span>
                  </div>
                  <CardTitle className="text-xl">{member.name}</CardTitle>
                  <CardDescription className="text-primary font-semibold">{member.role}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-sm">{member.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold gradient-text mb-8">Our Story</h2>
            <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
              <p>
                BizTapID was born from a simple frustration: running out of business cards at a crucial networking event. 
                Our founder, Priya Sharma, realized that in 2024, we were still relying on century-old paper technology 
                for something as important as professional networking.
              </p>
              <p>
                After researching the environmental impact of 7.2 billion business cards printed annually worldwide, 
                and seeing how often contact information becomes outdated immediately after printing, we knew there 
                had to be a better way.
              </p>
              <p>
                Combining cutting-edge NFC technology with intuitive design and robust security, BizTapID was created 
                to solve real problems: outdated information, environmental waste, limited space for information, 
                and the difficulty of tracking networking ROI.
              </p>
              <p>
                Today, we're proud to serve thousands of professionals across India, Canada, and the USA, helping them 
                build meaningful connections while contributing to a more sustainable future.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}