import React from 'react';
import { CheckCircle, Users, TrendingUp, FileText, Zap, BarChart3, Users2 } from "lucide-react";
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import Works from '../img/working.jpg'
<Navbar/>

const HowItWorks = () => {
  // Inline Button Component
  
  const Button = ({ children, variant = "primary", size = "md", className = "", ...props }) => {
    const baseStyles = "inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";
    const variants = {
      primary: "bg-blue-600 text-white hover:bg-blue-700",
      secondary: "bg-white text-gray-900 border border-gray-300 hover:bg-gray-50",
      outline: "border border-gray-300 bg-white hover:bg-gray-50"
    };
    const sizes = {
      sm: "h-9 px-3 text-xs",
      md: "h-10 px-4 py-2",
      lg: "h-11 px-8 text-base"
    };
    
    return (
      <button 
        className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  };

  // Inline Card Component
  const Card = ({ children, className = "", ...props }) => (
    <div className={`rounded-lg border bg-white text-gray-900 shadow-sm ${className}`} {...props}>
      {children}
    </div>
  );

  const CardContent = ({ children, className = "", ...props }) => (
    <div className={`p-6 ${className}`} {...props}>
      {children}
    </div>
  );

  // Inline Badge Component
  const Badge = ({ children, variant = "default", className = "", ...props }) => {
    const variants = {
      default: "bg-blue-600 text-white hover:bg-blue-700",
      secondary: "bg-blue-100 text-blue-800 hover:bg-blue-200",
      destructive: "bg-red-100 text-red-800 hover:bg-red-200",
      outline: "text-gray-900 border border-gray-300"
    };
    
    return (
      <div className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${variants[variant]} ${className}`} {...props}>
        {children}
      </div>
    );
  };

  return (
    <>
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section with Background Image */}
      <section 
    className="relative py-32 px-4 text-center bg-cover bg-center h-[60vh] min-h-[400px]"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.3)), url(${Works})`,
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      >
        <div className="absolute inset-0 bg-blue-900/30"></div>
        <div className="relative max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            How It Works
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            From onboarding to thought leadership in four simple steps
          </p>
        </div>
      </section>

      {/* Step 1: Answer Questions */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold">
                  1
                </div>
                <h2 className="text-3xl font-bold">Answer a Few Questions</h2>
              </div>
              <p className="text-lg text-gray-600 mb-8">
                Tell us about your role, industry, interests, and writing style. Our 
                onboarding takes just 5 minutes but captures everything we need to 
                create content that sounds authentically like you.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-blue-600" />
                  <span>Get professional role and experience input</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-blue-600" />
                  <span>Industry focus areas and specialties</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-blue-600" />
                  <span>Tone preferences and writing style samples</span>
                </div>
              </div>
            </div>
            <div>
              <Card className="shadow-lg">
                <CardContent className="p-8">
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-semibold">Quick Setup</h3>
                      <Users className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-gray-500">Role: Product Manager</label>
                        <div className="mt-1 p-3 bg-blue-50 rounded-md border border-blue-100">
                          <span className="text-sm">Senior, Tech Startup</span>
                        </div>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">Industry: SaaS</label>
                        <div className="mt-1 p-3 bg-blue-50 rounded-md border border-blue-100">
                          <span className="text-sm">Technology</span>
                        </div>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">Tone: Professional</label>
                        <div className="mt-1 p-3 bg-blue-50 rounded-md border border-blue-100">
                          <span className="text-sm">Professional</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Step 2: AI Analysis */}
      <section className="py-20 px-4 bg-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="lg:order-2">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold">
                  2
                </div>
                <h2 className="text-3xl font-bold">Inklyne Analyzes Your Tone</h2>
              </div>
              <p className="text-lg text-gray-600 mb-8">
                Our AI studies your communication style, industry knowledge, and 
                perspective, and expertise. We also begin tracking trends and 
                conversations in your specific industry and role.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-blue-600" />
                  <span>Tone pattern analysis and style mapping</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-blue-600" />
                  <span>Industry trend monitoring setup</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-blue-600" />
                  <span>Content preference learning</span>
                </div>
              </div>
            </div>
            <div className="lg:order-1">
              <Card className="shadow-lg">
                <CardContent className="p-8">
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-semibold">AI Analysis</h3>
                      <Zap className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-blue-500 to-blue-600 w-3/4 rounded-full"></div>
                    </div>
                    <div className="text-sm text-gray-500">
                      Analyzing communication patterns...
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Step 3: Industry Trends */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold">
                  3
                </div>
                <h2 className="text-3xl font-bold">AI Tracks Industry Trends</h2>
              </div>
              <p className="text-lg text-gray-600 mb-8">
                Our system continuously monitors news, discussions, and emerging 
                topics in your field. We identify the most relevant trends and 
                conversations for your audience.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-blue-600" />
                  <span>Real-time industry news monitoring</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-blue-600" />
                  <span>LinkedIn conversation trend analysis</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-blue-600" />
                  <span>Topic relevance scoring and filtering</span>
                </div>
              </div>
            </div>
            <div>
              <Card className="shadow-lg">
                <CardContent className="p-8">
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-semibold">Trending Topics</h3>
                      <TrendingUp className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">AI in Product Development</span>
                        <Badge variant="secondary">Hot 🔥</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Remote Team Management</span>
                        <Badge variant="secondary">New 📈</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Customer Success Metrics</span>
                        <Badge variant="secondary">Already 📊</Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Step 4: LinkedIn Posts */}
      <section className="py-20 px-4 bg-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="lg:order-2">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold">
                  4
                </div>
                <h2 className="text-3xl font-bold">Get LinkedIn-Ready Posts</h2>
              </div>
              <p className="text-lg text-gray-600 mb-8">
                Every week Inklyne 3-5 polished LinkedIn posts in your tone, 
                covering trending topics in your field. Review, edit if needed, and 
                post to grow your thought leadership and professional brand.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-blue-600" />
                  <span>Weekly batch of ready-to-post content</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-blue-600" />
                  <span>Easy editing and customization tools</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-blue-600" />
                  <span>Optional auto-posting and scheduling</span>
                </div>
              </div>
            </div>
            <div className="lg:order-1">
              <Card className="shadow-lg">
                <CardContent className="p-8">
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-semibold">Your Weekly Posts</h3>
                      <FileText className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className="space-y-4">
                      <div className="p-4 bg-white rounded-lg border border-gray-200">
                        <div className="text-sm font-medium mb-2">AI is reshaping product development...</div>
                        <div className="text-xs text-gray-500">Personal Insight</div>
                      </div>
                      <div className="p-4 bg-white rounded-lg border border-gray-200">
                        <div className="text-sm font-medium mb-2">Three lessons from managing remote teams...</div>
                        <div className="text-xs text-gray-500">Professional Tips</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Personalized Roles Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Personalized for Your Role</h2>
          <p className="text-xl text-gray-600 mb-16">
            See how different professionals get content tailored to their expertise
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="shadow-md hover:shadow-lg transition-all duration-300">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-4">
                  <Users className="w-8 h-8 text-blue-600" />
                  <h3 className="text-xl font-semibold">Product Manager</h3>
                </div>
                <p className="text-sm text-gray-500 mb-4">SaaS, Tech Startup</p>
                <p className="text-sm leading-relaxed">
                  "I've learned part of product success isn't finding truth, it's knowing when you've lost it."
                </p>
                <div className="mt-6 text-left">
                  <p className="text-xs text-gray-500">Example post about:</p>
                  <p className="text-sm font-medium">Product-market fit indicators</p>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-md hover:shadow-lg transition-all duration-300">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-4">
                  <BarChart3 className="w-8 h-8 text-blue-600" />
                  <h3 className="text-xl font-semibold">CMO</h3>
                </div>
                <p className="text-sm text-gray-500 mb-4">Mid-size, SaaS company</p>
                <p className="text-sm leading-relaxed">
                  "Attribution models are broken. Here's what we're doing instead."
                </p>
                <div className="mt-6 text-left">
                  <p className="text-xs text-gray-500">Example post about:</p>
                  <p className="text-sm font-medium">Marketing attribution challenges</p>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-md hover:shadow-lg transition-all duration-300">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-4">
                  <Users2 className="w-8 h-8 text-blue-600" />
                  <h3 className="text-xl font-semibold">Developer</h3>
                </div>
                <p className="text-sm text-gray-500 mb-4">Senior, Full-stack</p>
                <p className="text-sm leading-relaxed">
                  "Clean code isn't about following rules—it's about showing respect."
                </p>
                <div className="mt-6 text-left">
                  <p className="text-xs text-gray-500">Example post about:</p>
                  <p className="text-sm font-medium">Optimizing team performance</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Behind the Scenes */}
      
      <section className="py-20 px-4 bg-blue-50">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Behind the Scenes</h2>
          <p className="text-xl text-gray-600 mb-16">
            Powered by cutting-edge AI and deep industry expertise
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-4">GPT-4 Powered</h3>
              <p className="text-gray-600">
                Advanced language models trained on millions of 
                successful LinkedIn posts
              </p>
            </div>

            <div>
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Real-Time Trend Detection</h3>
              <p className="text-gray-600">
                Sophisticated algorithms monitor thousands of 
                industry sources daily
              </p>
            </div>

            <div>
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Tone Training</h3>
              <p className="text-gray-600">
                Machine learning models that capture your unique 
                communication style
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-blue-700">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Build Your Thought Leadership?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Get started with your personalized content strategy today
          </p>
          <Button 
            size="lg" 
            variant="secondary"
            className="bg-white text-blue-600 hover:bg-white/90 px-8 py-4 text-lg font-semibold"
          >
            Start Your Free Trial →
          </Button>
        </div>
      </section>
    </div>
     <Footer />
     </>
  );
  
};


export default HowItWorks;