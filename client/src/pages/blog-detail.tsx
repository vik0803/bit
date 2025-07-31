import Header from "@/components/header";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link, useRoute } from "wouter";
import { Calendar, Clock, User, ArrowLeft, Share2, Bookmark } from "lucide-react";

// This would typically come from an API or database
const blogPost = {
  id: 1,
  title: "The Future of Networking: Why Digital Business Cards Are Taking Over",
  content: `
    <p>In an increasingly digital world, traditional business cards are becoming as outdated as fax machines and flip phones. The rise of digital business cards represents more than just a technological upgrade—it's a fundamental shift in how professionals connect, share information, and build lasting business relationships.</p>

    <h2>The Problems with Traditional Business Cards</h2>
    
    <p>Let's be honest about the limitations of paper business cards:</p>
    
    <ul>
      <li><strong>Information becomes outdated immediately:</strong> Phone numbers change, email addresses update, job titles evolve—but your printed cards remain static.</li>
      <li><strong>Environmental impact:</strong> Over 7.2 billion business cards are printed annually worldwide, with 88% ending up in trash within a week.</li>
      <li><strong>Limited information capacity:</strong> A small card can only hold basic contact details, missing opportunities to showcase your full professional profile.</li>
      <li><strong>Easy to lose or forget:</strong> How many times have you reached for a business card only to realize you left them at home?</li>
      <li><strong>No analytics or tracking:</strong> You have no idea if people actually contacted you or visited your website after receiving your card.</li>
    </ul>

    <h2>The Digital Revolution</h2>
    
    <p>Digital business cards solve these problems elegantly while opening up new possibilities:</p>

    <h3>Real-Time Updates</h3>
    <p>Change your information once, and it updates everywhere instantly. No more reprinting thousands of cards because you got a promotion or moved offices.</p>

    <h3>Rich Media Content</h3>
    <p>Include videos, photo galleries, social media links, scheduling tools, and even WhatsApp stores. Your digital card becomes a comprehensive professional hub.</p>

    <h3>Environmental Sustainability</h3>
    <p>By switching to digital, a single professional can save hundreds of paper cards annually, contributing to forest conservation and reduced waste.</p>

    <h3>Analytics and Insights</h3>
    <p>Track who viewed your card, when they accessed it, and which sections they engaged with most. This data helps you understand your networking ROI.</p>

    <h2>The Technology Behind the Magic</h2>
    
    <p>Modern digital business cards use NFC (Near Field Communication) technology, the same secure technology used in contactless payments. When someone taps your NFC card with their smartphone, it instantly opens your digital profile in their browser—no app installation required.</p>

    <h2>Adoption Trends</h2>
    
    <p>The numbers speak for themselves:</p>
    
    <ul>
      <li>67% of millennials prefer digital contact exchange methods</li>
      <li>Digital business card adoption grew by 300% in 2023</li>
      <li>Companies report 40% higher follow-up rates with digital cards</li>
      <li>Environmental initiatives drive 23% of business card digitization</li>
    </ul>

    <h2>Industry Applications</h2>

    <h3>Real Estate Professionals</h3>
    <p>Share property listings, virtual tours, and testimonials instantly. Update listings in real-time without reprinting cards.</p>

    <h3>Sales Teams</h3>
    <p>Include product catalogs, pricing information, and booking calendars. Track which prospects engage with your materials.</p>

    <h3>Consultants and Freelancers</h3>
    <p>Showcase portfolios, client testimonials, and service packages. Enable direct booking and payment processing.</p>

    <h3>Healthcare Providers</h3>
    <p>Share appointment booking links, patient resources, and practice information while maintaining HIPAA compliance.</p>

    <h2>The Future is Now</h2>
    
    <p>We're not just predicting the future—we're living it. Companies like BizTapID are leading this transformation by making digital business card technology accessible, affordable, and incredibly effective.</p>

    <p>The question isn't whether digital business cards will replace traditional ones—it's how quickly you'll make the switch to stay competitive in the modern business landscape.</p>

    <h2>Making the Transition</h2>
    
    <p>If you're ready to join the digital networking revolution, start by:</p>
    
    <ol>
      <li>Choosing a platform that offers the features you need</li>
      <li>Creating your digital profile with compelling content</li>
      <li>Getting physical NFC cards printed with your digital profile link</li>
      <li>Training your team on digital networking best practices</li>
      <li>Tracking your results and optimizing your approach</li>
    </ol>

    <p>The future of networking is digital, sustainable, and incredibly powerful. The only question is: are you ready to tap in?</p>
  `,
  category: "Trends",
  author: "Priya Sharma",
  publishDate: "2024-01-25",
  readTime: "5 min read",
  image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600",
  tags: ["Digital Transformation", "Networking", "NFC Technology", "Sustainability", "Business Growth"]
};

const relatedPosts = [
  {
    id: 2,
    title: "NFC Technology Explained: How BizTapID Cards Work",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
    category: "Technology"
  },
  {
    id: 3,
    title: "10 Creative Ways to Use Your Digital Business Card",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
    category: "Tips"
  },
  {
    id: 5,
    title: "Sustainable Networking: The Environmental Impact of Going Digital",
    image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
    category: "Sustainability"
  }
];

export default function BlogDetail() {
  const [match] = useRoute("/blog/:id");
  
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Article Header */}
      <section className="pt-24 pb-8 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <Link href="/blog">
              <Button variant="outline" className="mb-6">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Blog
              </Button>
            </Link>
            
            <div className="mb-6">
              <Badge className="mb-4">{blogPost.category}</Badge>
              <h1 className="text-4xl lg:text-5xl font-bold leading-tight mb-6">
                {blogPost.title}
              </h1>
              
              <div className="flex flex-wrap items-center gap-6 text-gray-600 mb-6">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  <span>{blogPost.author}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>{new Date(blogPost.publishDate).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>{blogPost.readTime}</span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Button variant="outline" size="sm">
                  <Share2 className="w-4 h-4 mr-2" />
                  Share
                </Button>
                <Button variant="outline" size="sm">
                  <Bookmark className="w-4 h-4 mr-2" />
                  Save
                </Button>
              </div>
            </div>
            
            <img 
              src={blogPost.image} 
              alt={blogPost.title}
              className="w-full h-64 lg:h-96 object-cover rounded-xl mb-8"
            />
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="pb-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-lg max-w-none">
              <div 
                dangerouslySetInnerHTML={{ __html: blogPost.content }}
                className="text-gray-700 leading-relaxed"
                style={{
                  fontSize: '1.1rem',
                  lineHeight: '1.8'
                }}
              />
            </div>

            {/* Tags */}
            <div className="mt-8 pt-8 border-t border-gray-200">
              <h3 className="text-lg font-semibold mb-4">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {blogPost.tags.map((tag) => (
                  <Badge key={tag} variant="outline">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Author Bio */}
            <div className="mt-8 p-6 bg-gray-50 rounded-xl">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-xl">PS</span>
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2">{blogPost.author}</h4>
                  <p className="text-gray-600">
                    Founder & CEO of BizTapID with 10+ years in digital transformation. 
                    Previously worked at Microsoft and Google, passionate about sustainable 
                    technology solutions and helping professionals build meaningful connections.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Posts */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold gradient-text mb-8">Related Articles</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {relatedPosts.map((post) => (
                <div key={post.id} className="bg-white rounded-xl overflow-hidden shadow-lg card-hover">
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="w-full h-32 object-cover"
                  />
                  <div className="p-4">
                    <Badge variant="outline" className="mb-2 text-xs">
                      {post.category}
                    </Badge>
                    <h3 className="font-semibold text-sm hover:text-primary transition-colors">
                      <Link href={`/blog/${post.id}`}>
                        {post.title}
                      </Link>
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-16 bg-primary text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
          <p className="text-xl mb-8 opacity-90">
            Get the latest insights on digital networking and business growth
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Enter your email"
              className="px-4 py-3 rounded-lg text-gray-900 flex-1"
            />
            <Button variant="secondary" className="px-8">
              Subscribe
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}