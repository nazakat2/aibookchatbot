import { Shield, Eye, Lock, Database, Bell, UserCheck, FileText, Globe } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Footer from "@/components/layout/Footer";

export default function Privacy() {
  const privacyHighlights = [
    {
      icon: Shield,
      title: "Data Protection",
      description: "Your data is encrypted and stored securely using industry-standard protocols.",
    },
    {
      icon: Eye,
      title: "Transparency",
      description: "We're clear about what data we collect and how we use it.",
    },
    {
      icon: Lock,
      title: "Your Control",
      description: "You have full control over your personal information and privacy settings.",
    },
    {
      icon: UserCheck,
      title: "No Selling Data",
      description: "We never sell your personal information to third parties.",
    },
  ];

  const sections = [
    {
      title: "Information We Collect",
      icon: Database,
      content: `We collect information you provide directly to us, such as when you create an account, 
      make a purchase, or contact us for support. This may include:
      
      • Name and email address
      • Account credentials
      • Payment information (processed securely through our payment providers)
      • Reading preferences and history
      • Content you create or upload
      • Communications with us`,
    },
    {
      title: "How We Use Your Information",
      icon: FileText,
      content: `We use the information we collect to:
      
      • Provide, maintain, and improve our services
      • Process transactions and send related information
      • Send you technical notices, updates, and support messages
      • Respond to your comments, questions, and requests
      • Personalize your reading experience and recommendations
      • Monitor and analyze trends, usage, and activities
      • Detect, investigate, and prevent fraudulent transactions`,
    },
    {
      title: "Information Sharing",
      icon: Globe,
      content: `We do not share your personal information with third parties except in the following circumstances:
      
      • With your consent or at your direction
      • With service providers who assist in our operations
      • To comply with legal obligations
      • To protect our rights, privacy, safety, or property
      • In connection with a merger, acquisition, or sale of assets`,
    },
    {
      title: "Data Security",
      icon: Lock,
      content: `We take reasonable measures to help protect your personal information from loss, theft, 
      misuse, unauthorized access, disclosure, alteration, and destruction. These measures include:
      
      • Encryption of data in transit and at rest
      • Regular security assessments
      • Access controls and authentication
      • Secure data centers
      • Employee training on data protection`,
    },
    {
      title: "Your Rights & Choices",
      icon: UserCheck,
      content: `You have several rights regarding your personal information:
      
      • Access: Request a copy of your personal data
      • Correction: Update or correct inaccurate information
      • Deletion: Request deletion of your personal data
      • Portability: Receive your data in a portable format
      • Opt-out: Unsubscribe from marketing communications
      • Cookies: Manage cookie preferences through your browser`,
    },
    {
      title: "Cookies & Tracking",
      icon: Eye,
      content: `We use cookies and similar tracking technologies to:
      
      • Remember your preferences and settings
      • Understand how you use our services
      • Improve our platform and user experience
      • Provide personalized content and recommendations
      
      You can control cookies through your browser settings. Note that disabling cookies may 
      affect the functionality of our services.`,
    },
    {
      title: "Updates to This Policy",
      icon: Bell,
      content: `We may update this Privacy Policy from time to time. We will notify you of any changes by:
      
      • Posting the new Privacy Policy on this page
      • Updating the "Last Updated" date
      • Sending you an email notification for significant changes
      
      We encourage you to review this Privacy Policy periodically for any changes.`,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary/10 via-background to-accent/10">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-6">
              <Shield className="h-5 w-5" />
              <span className="text-sm font-medium">Privacy Policy</span>
            </div>
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
              Your Privacy Matters
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              At Libraria, we are committed to protecting your privacy and ensuring the security 
              of your personal information. This policy explains how we collect, use, and safeguard your data.
            </p>
            <p className="text-sm text-muted-foreground mt-4">
              Last Updated: February 1, 2026
            </p>
          </div>
        </div>
      </section>

      {/* Privacy Highlights */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {privacyHighlights.map((item, index) => (
              <Card key={index} className="border-none shadow-lg text-center">
                <CardContent className="p-6">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <item.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Privacy Policy */}
      <section className="py-16 bg-card/50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-serif text-2xl font-bold text-foreground mb-8 text-center">
              Privacy Policy Details
            </h2>
            <Accordion type="single" collapsible className="space-y-4">
              {sections.map((section, index) => (
                <AccordionItem 
                  key={index} 
                  value={`item-${index}`}
                  className="bg-card rounded-lg border shadow-sm px-6"
                >
                  <AccordionTrigger className="hover:no-underline py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <section.icon className="h-5 w-5 text-primary" />
                      </div>
                      <span className="font-semibold text-foreground">{section.title}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pb-4">
                    <div className="pl-13 text-muted-foreground whitespace-pre-line leading-relaxed">
                      {section.content}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <Card className="max-w-2xl mx-auto border-none shadow-lg">
            <CardHeader className="text-center">
              <CardTitle className="font-serif text-2xl">Questions About Privacy?</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-muted-foreground mb-4">
                If you have any questions about this Privacy Policy or our data practices, 
                please don't hesitate to contact us.
              </p>
              <div className="space-y-2 text-sm">
                <p><strong>Email:</strong> privacy@libraria.com</p>
                <p><strong>Address:</strong> 123 Book Street, Reading City, RC 12345</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
}
