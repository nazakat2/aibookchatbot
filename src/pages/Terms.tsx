import { FileText, Scale, AlertTriangle, CheckCircle, XCircle, BookOpen, PenTool, CreditCard } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Footer from "@/components/layout/Footer";

export default function Terms() {
  const keyPoints = [
    {
      icon: CheckCircle,
      title: "What You Can Do",
      items: [
        "Read and enjoy books from our library",
        "Write and publish your own stories",
        "Share content with proper attribution",
        "Use AI features for personal assistance",
        "Create and manage your bookshelf",
      ],
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      icon: XCircle,
      title: "What's Not Allowed",
      items: [
        "Copy or redistribute copyrighted content",
        "Use automated bots or scrapers",
        "Share your account credentials",
        "Post harmful or illegal content",
        "Attempt to hack or exploit the platform",
      ],
      color: "text-red-600",
      bgColor: "bg-red-100",
    },
  ];

  const sections = [
    {
      id: "acceptance",
      title: "1. Acceptance of Terms",
      icon: FileText,
      content: `By accessing or using Libraria's services, you agree to be bound by these Terms of Service 
      and all applicable laws and regulations. If you do not agree with any of these terms, you are 
      prohibited from using or accessing this site.
      
      These terms apply to all users of the site, including without limitation users who are browsers, 
      vendors, customers, merchants, and/or contributors of content.`,
    },
    {
      id: "account",
      title: "2. Account Registration",
      icon: BookOpen,
      content: `To access certain features of our service, you must register for an account. When you 
      register, you agree to:
      
      • Provide accurate, current, and complete information
      • Maintain and promptly update your account information
      • Keep your password secure and confidential
      • Accept responsibility for all activities under your account
      • Notify us immediately of any unauthorized use
      
      We reserve the right to suspend or terminate accounts that violate these terms.`,
    },
    {
      id: "content",
      title: "3. User Content",
      icon: PenTool,
      content: `Our service allows you to post, link, store, share and otherwise make available certain 
      information, text, graphics, or other material ("Content"). You are responsible for the Content 
      that you post, including its legality, reliability, and appropriateness.
      
      By posting Content, you grant us the right to use, modify, publicly perform, publicly display, 
      reproduce, and distribute such Content on and through the Service. You retain any and all of 
      your rights to any Content you submit, post or display.
      
      You represent and warrant that:
      • The Content is yours or you have the right to use it
      • The posting does not violate any rights of any person or entity
      • The Content does not contain any viruses or harmful code`,
    },
    {
      id: "intellectual",
      title: "4. Intellectual Property",
      icon: Scale,
      content: `The Service and its original content (excluding Content provided by users), features and 
      functionality are and will remain the exclusive property of Libraria and its licensors.
      
      Our trademarks and trade dress may not be used in connection with any product or service without 
      the prior written consent of Libraria.
      
      Books and other content available through our platform are protected by copyright and other 
      intellectual property laws. You may not reproduce, distribute, or create derivative works from 
      this content without proper authorization.`,
    },
    {
      id: "payment",
      title: "5. Payments & Subscriptions",
      icon: CreditCard,
      content: `Some aspects of the Service may be provided for a fee. You agree to pay all fees and 
      charges associated with your account on a timely basis.
      
      Subscription Terms:
      • Subscriptions automatically renew unless cancelled
      • You may cancel at any time through your account settings
      • Refunds are provided according to our refund policy
      • Prices may change with 30 days notice
      
      All payments are processed securely through our payment providers. We do not store your 
      complete payment information on our servers.`,
    },
    {
      id: "termination",
      title: "6. Termination",
      icon: AlertTriangle,
      content: `We may terminate or suspend your account and bar access to the Service immediately, 
      without prior notice or liability, under our sole discretion, for any reason whatsoever, 
      including without limitation if you breach the Terms.
      
      Upon termination:
      • Your right to use the Service will immediately cease
      • You may request a copy of your data within 30 days
      • We may delete your account and all associated data
      • Provisions that should survive termination will remain in effect`,
    },
    {
      id: "disclaimer",
      title: "7. Disclaimer of Warranties",
      icon: AlertTriangle,
      content: `The Service is provided on an "AS IS" and "AS AVAILABLE" basis. Libraria makes no 
      warranties, expressed or implied, and hereby disclaims all other warranties including:
      
      • Merchantability and fitness for a particular purpose
      • Non-infringement or course of performance
      • Uninterrupted, timely, secure, or error-free service
      • Accuracy or reliability of any information
      
      Some jurisdictions do not allow the exclusion of certain warranties, so some of the above 
      exclusions may not apply to you.`,
    },
    {
      id: "liability",
      title: "8. Limitation of Liability",
      icon: Scale,
      content: `In no event shall Libraria, nor its directors, employees, partners, agents, suppliers, 
      or affiliates, be liable for any indirect, incidental, special, consequential or punitive 
      damages, including without limitation:
      
      • Loss of profits, data, use, goodwill, or other intangible losses
      • Resulting from your access to or use of the Service
      • Any conduct or content of any third party on the Service
      • Any content obtained from the Service
      • Unauthorized access, use or alteration of your transmissions or content`,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary/10 via-background to-accent/10">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-6">
              <Scale className="h-5 w-5" />
              <span className="text-sm font-medium">Terms of Service</span>
            </div>
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
              Terms & Conditions
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Please read these terms carefully before using Libraria. By using our service, 
              you agree to be bound by these terms and conditions.
            </p>
            <p className="text-sm text-muted-foreground mt-4">
              Effective Date: February 1, 2026
            </p>
          </div>
        </div>
      </section>

      {/* Quick Summary */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4">Quick Summary</Badge>
            <h2 className="font-serif text-2xl font-bold text-foreground">
              The Basics at a Glance
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {keyPoints.map((point, index) => (
              <Card key={index} className="border-none shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg ${point.bgColor} flex items-center justify-center`}>
                      <point.icon className={`h-5 w-5 ${point.color}`} />
                    </div>
                    <span>{point.title}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {point.items.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-muted-foreground">
                        <span className={`mt-1.5 w-1.5 h-1.5 rounded-full ${point.color.replace('text-', 'bg-')}`} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Terms */}
      <section className="py-16 bg-card/50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-serif text-2xl font-bold text-foreground mb-8 text-center">
              Complete Terms of Service
            </h2>
            <div className="space-y-8">
              {sections.map((section, index) => (
                <Card key={index} id={section.id} className="border-none shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <section.icon className="h-5 w-5 text-primary" />
                      </div>
                      <span className="font-serif">{section.title}</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-muted-foreground whitespace-pre-line leading-relaxed">
                      {section.content}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <Card className="max-w-2xl mx-auto border-none shadow-lg">
            <CardHeader className="text-center">
              <CardTitle className="font-serif text-2xl">Questions About Our Terms?</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-muted-foreground mb-4">
                If you have any questions about these Terms of Service, please contact our legal team.
              </p>
              <div className="space-y-2 text-sm">
                <p><strong>Email:</strong> legal@libraria.com</p>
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
