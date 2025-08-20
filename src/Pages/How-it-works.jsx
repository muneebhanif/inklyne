import React from 'react';
import { CheckCircle, Users, TrendingUp, FileText, Zap, BarChart3, Users2 } from "lucide-react";
import Works from '../img/working.jpg';

const HowItWorks = () => {
  // Inline Button Component
  const Button = ({ children, variant = "primary", size = "md", className = "", ...props }) => {
    const baseStyles = "inline-flex items-center justify-center rounded-lg font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2C3E50] focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";
    const variants = {
      primary: "bg-[#2C3E50] text-white hover:bg-[#34495E] shadow-md hover:shadow-lg",
      secondary: "bg-white text-gray-900 border border-gray-200 hover:bg-gray-50 shadow-sm hover:shadow-md",
      outline: "border border-gray-300 bg-white hover:bg-gray-50"
    };
    const sizes = {
      sm: "h-9 px-4 text-xs",
      md: "h-10 px-6 py-2",
      lg: "h-12 px-10 text-base"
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
    <div className={`rounded-xl border border-[#BDC3C7] bg-white text-gray-900 shadow-sm hover:shadow-md transition-all duration-300 ${className}`} {...props}>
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
      default: "bg-[#2C3E50] text-white hover:bg-[#34495E]",
      secondary: "bg-[#A6ACB1] text-[#2C3E50] hover:bg-[#BDC3C7]",
      destructive: "bg-red-100 text-red-800 hover:bg-red-200",
      outline: "text-gray-900 border border-gray-300"
    };
    
    return (
      <div className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold transition-colors duration-200 ${variants[variant]} ${className}`} {...props}>
        {children}
      </div>
    );
  };

  return (
    <>
      <div className="min-h-screen bg-[#DAE1E3]">
        {/* Hero Section with Background Image */}
        <section 
          className="relative py-25 px-4 text-center bg-cover bg-center h-[40vh] min-h-[50vh]"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.3)), url(${Works})`,
            backgroundSize: "cover",
            backgroundPosition: "center"
          }}
        >
          <div className="absolute inset-0 bg-[#2C3E50]/30"></div>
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
                  <div className="w-12 h-12 bg-[#2C3E50] text-white rounded-full flex items-center justify-center text-xl font-bold shadow-md">
                    1
                  </div>
                  <h2 className="text-3xl font-bold text-gray-800">Answer a Few Questions</h2>
                </div>
                <p className="text-lg text-gray-600 mb-8">
                  Tell us about your role, industry, interests, and writing style. Our 
                  onboarding takes just 5 minutes but captures everything we need to 
                  create content that sounds authentically like you.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-[#2C3E50]" />
                    <span className="text-gray-700">Get professional role and experience input</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-[#2C3E50]" />
                    <span className="text-gray-700">Industry focus areas and specialties</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-[#2C3E50]" />
                    <span className="text-gray-700">Tone preferences and writing style samples</span>
                  </div>
                </div>
              </div>
              <div>
                <Card className="shadow-lg border-0">
                  <CardContent className="p-8">
                    <div className="space-y-6">
                      <div className="flex items-center justify-between">
                        <h3 className="text-xl font-semibold text-gray-800">Quick Setup</h3>
                        <Users className="w-6 h-6 text-[#2C3E50]" />
                      </div>
                      <div className="space-y-4">
                        <div>
                          <label className="text-sm font-medium text-gray-500">Role: Product Manager</label>
                          <div className="mt-1 p-3 bg-[#A6ACB1]/20 rounded-lg border border-[#BDC3C7]">
                            <span className="text-sm text-gray-700">Senior, Tech Startup</span>
                          </div>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-500">Industry: SaaS</label>
                          <div className="mt-1 p-3 bg-[#A6ACB1]/20 rounded-lg border border-[#BDC3C7]">
                            <span className="text-sm text-gray-700">Technology</span>
                          </div>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-500">Tone: Professional</label>
                          <div className="mt-1 p-3 bg-[#A6ACB1]/20 rounded-lg border border-[#BDC3C7]">
                            <span className="text-sm text-gray-700">Professional</span>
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
        <section className="py-20 px-4 bg-white/50 rounded-2xl mx-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="lg:order-2">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-[#2C3E50] text-white rounded-full flex items-center justify-center text-xl font-bold shadow-md">
                    2
                  </div>
                  <h2 className="text-3xl font-bold text-gray-800">Inklyne Analyzes Your Tone</h2>
                </div>
                <p className="text-lg text-gray-600 mb-8">
                  Our AI studies your communication style, industry knowledge, and 
                  perspective, and expertise. We also begin tracking trends and 
                  conversations in your specific industry and role.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-[#2C3E50]" />
                    <span className="text-gray-700">Tone pattern analysis and style mapping</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-[#2C3E50]" />
                    <span className="text-gray-700">Industry trend monitoring setup</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-[#2C3E50]" />
                    <span className="text-gray-700">Content preference learning</span>
                  </div>
                </div>
              </div>
              <div className="lg:order-1">
                <Card className="shadow-lg border-0">
                  <CardContent className="p-8">
                    <div className="space-y-6">
                      <div className="flex items-center justify-between">
                        <h3 className="text-xl font-semibold text-gray-800">AI Analysis</h3>
                        <Zap className="w-6 h-6 text-[#2C3E50]" />
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-[#2C3E50] to-[#34495E] w-3/4 rounded-full"></div>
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
                  <div className="w-12 h-12 bg-[#2C3E50] text-white rounded-full flex items-center justify-center text-xl font-bold shadow-md">
                    3
                  </div>
                  <h2 className="text-3xl font-bold text-gray-800">AI Tracks Industry Trends</h2>
                </div>
                <p className="text-lg text-gray-600 mb-8">
                  Our system continuously monitors news, discussions, and emerging 
                  topics in your field. We identify the most relevant trends and 
                  conversations for your audience.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-[#2C3E50]" />
                    <span className="text-gray-700">Real-time industry news monitoring</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-[#2C3E50]" />
                    <span className="text-gray-700">LinkedIn conversation trend analysis</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-[#2C3E50]" />
                    <span className="text-gray-700">Topic relevance scoring and filtering</span>
                  </div>
                </div>
              </div>
              <div>
                <Card className="shadow-lg border-0">
                  <CardContent className="p-8">
                    <div className="space-y-6">
                      <div className="flex items-center justify-between">
                        <h3 className="text-xl font-semibold text-gray-800">Trending Topics</h3>
                        <TrendingUp className="w-6 h-6 text-[#2C3E50]" />
                      </div>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between p-3 bg-[#A6ACB1]/20 rounded-lg">
                          <span className="text-sm text-gray-700">AI in Product Development</span>
                          <Badge variant="secondary">Hot 🔥</Badge>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-[#A6ACB1]/20 rounded-lg">
                          <span className="text-sm text-gray-700">Remote Team Management</span>
                          <Badge variant="secondary">New 📈</Badge>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-[#A6ACB1]/20 rounded-lg">
                          <span className="text-sm text-gray-700">Customer Success Metrics</span>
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
        <section className="py-20 px-4 bg-white/50 rounded-2xl mx-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="lg:order-2">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-[#2C3E50] text-white rounded-full flex items-center justify-center text-xl font-bold shadow-md">
                    4
                  </div>
                  <h2 className="text-3xl font-bold text-gray-800">Get LinkedIn-Ready Posts</h2>
                </div>
                <p className="text-lg text-gray-600 mb-8">
                  Every week Inklyne 3-5 polished LinkedIn posts in your tone, 
                  covering trending topics in your field. Review, edit if needed, and 
                  post to grow your thought leadership and professional brand.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-[#2C3E50]" />
                    <span className="text-gray-700">Weekly batch of ready-to-post content</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-[#2C3E50]" />
                    <span className="text-gray-700">Easy editing and customization tools</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-[#2C3E50]" />
                    <span className="text-gray-700">Optional auto-posting and scheduling</span>
                  </div>
                </div>
              </div>
              <div className="lg:order-1">
                <Card className="shadow-lg border-0">
                  <CardContent className="p-8">
                    <div className="space-y-6">
                      <div className="flex items-center justify-between">
                        <h3 className="text-xl font-semibold text-gray-800">Your Weekly Posts</h3>
                        <FileText className="w-6 h-6 text-[#2C3E50]" />
                      </div>
                      <div className="space-y-4">
                        <div className="p-4 bg-white rounded-lg border border-[#BDC3C7]">
                          <div className="text-sm font-medium mb-2 text-gray-800">AI is reshaping product development...</div>
                          <div className="text-xs text-gray-500">Personal Insight</div>
                        </div>
                        <div className="p-4 bg-white rounded-lg border border-[#BDC3C7]">
                          <div className="text-sm font-medium mb-2 text-gray-800">Three lessons from managing remote teams...</div>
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
            <h2 className="text-4xl font-bold mb-4 text-gray-800">Personalized for Your Role</h2>
            <p className="text-xl text-gray-600 mb-16">
              See how different professionals get content tailored to their expertise
            </p>
            
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="shadow-md hover:shadow-lg transition-all duration-300 border-0">
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <Users className="w-8 h-8 text-[#2C3E50]" />
                    <h3 className="text-xl font-semibold text-gray-800">Product Manager</h3>
                  </div>
                  <p className="text-sm text-gray-500 mb-4">SaaS, Tech Startup</p>
                  <p className="text-sm leading-relaxed text-gray-700">
                    "I've learned part of product success isn't finding truth, it's knowing when you've lost it."
                  </p>
                  <div className="mt-6 text-left">
                    <p className="text-xs text-gray-500">Example post about:</p>
                    <p className="text-sm font-medium text-gray-800">Product-market fit indicators</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-md hover:shadow-lg transition-all duration-300 border-0">
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <BarChart3 className="w-8 h-8 text-[#2C3E50]" />
                    <h3 className="text-xl font-semibold text-gray-800">CMO</h3>
                  </div>
                  <p className="text-sm text-gray-500 mb-4">Mid-size, SaaS company</p>
                  <p className="text-sm leading-relaxed text-gray-700">
                    "Attribution models are broken. Here's what we're doing instead."
                  </p>
                  <div className="mt-6 text-left">
                    <p className="text-xs text-gray-500">Example post about:</p>
                    <p className="text-sm font-medium text-gray-800">Marketing attribution challenges</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-md hover:shadow-lg transition-all duration-300 border-0">
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <Users2 className="w-8 h-8 text-[#2C3E50]" />
                    <h3 className="text-xl font-semibold text-gray-800">Developer</h3>
                  </div>
                  <p className="text-sm text-gray-500 mb-4">Senior, Full-stack</p>
                  <p className="text-sm leading-relaxed text-gray-700">
                    "Clean code isn't about following rules—it's about showing respect."
                  </p>
                  <div className="mt-6 text-left">
                    <p className="text-xs text-gray-500">Example post about:</p>
                    <p className="text-sm font-medium text-gray-800">Optimizing team performance</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Behind the Scenes */}
        <section className="py-20 px-4 bg-white/50 rounded-2xl mx-4">
          <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-4 text-gray-800">Behind the Scenes</h2>
            <p className="text-xl text-gray-600 mb-16">
              Powered by cutting-edge AI and deep industry expertise
            </p>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <div className="w-16 h-16 bg-[#2C3E50] rounded-full flex items-center justify-center mx-auto mb-6 shadow-md">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-4 text-gray-800">GPT-4 Powered</h3>
                <p className="text-gray-600">
                  Advanced language models trained on millions of 
                  successful LinkedIn posts
                </p>
              </div>

              <div>
                <div className="w-16 h-16 bg-[#2C3E50] rounded-full flex items-center justify-center mx-auto mb-6 shadow-md">
                  <TrendingUp className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-4 text-gray-800">Real-Time Trend Detection</h3>
                <p className="text-gray-600">
                  Sophisticated algorithms monitor thousands of 
                  industry sources daily
                </p>
              </div>

              <div>
                <div className="w-16 h-16 bg-[#2C3E50] rounded-full flex items-center justify-center mx-auto mb-6 shadow-md">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-4 text-gray-800">Tone Training</h3>
                <p className="text-gray-600">
                  Machine learning models that capture your unique 
                  communication style
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 bg-gradient-to-r from-[#2C3E50] to-[#34495E] rounded-2xl mx-4">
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
              className="bg-white text-[#2C3E50] hover:bg-white/90 px-8 py-4 text-lg font-semibold"
            >
              Start Your Free Trial →
            </Button>
          </div>
        </section>
      </div>
    </>
  );
};

export default HowItWorks;