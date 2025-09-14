import { Navbar } from "@/components/ui/navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { HelpCircle, FileText, Users, Phone, MapPin, Upload } from "lucide-react";

const faqs = [
  {
    question: "How do I add dependents to my membership?",
    answer: "To add dependents, visit our biodata portal and update your family information. You can add up to 4 dependents including spouse, children under 18, and elderly parents over 65. Required documents include birth certificates for children and marriage certificate for spouse.",
    category: "membership"
  },
  {
    question: "What documents do I need for registration?",
    answer: "You need: National ID or Birth Certificate, passport-size photograph, proof of residence in Kisauni, and emergency contact information. All documents should be clear copies or originals for verification.",
    category: "registration"
  },
  {
    question: "How can I access welfare benefits?",
    answer: "Welfare benefits are available to members who have contributed to the welfare kitty for at least 6 months. Submit your application with supporting documents to the welfare committee. Emergency cases may be considered on a case-by-case basis.",
    category: "welfare"
  },
  {
    question: "What is the monthly contribution amount?",
    answer: "The minimum suggested monthly contribution is Ksh 100. This goes to the welfare kitty that supports members during emergencies. Contributions are voluntary but recommended for accessing full benefits.",
    category: "welfare"
  },
  {
    question: "How do I report a change of address?",
    answer: "Log into your member portal and update your address information. Alternatively, visit our office with proof of new residence. Address updates are important for receiving communications and emergency assistance.",
    category: "membership"
  },
  {
    question: "What if I lose my membership card?",
    answer: "Report lost cards immediately to our office. A replacement card can be issued for Ksh 50. Bring your National ID and proof of membership. New cards are typically ready within 3-5 business days.",
    category: "general"
  }
];

const wardSupportGroups = [
  { ward: "Bamburi", contact: "+254 700 123 456", leader: "Jane Mwangi", meetingDay: "Wednesdays" },
  { ward: "Shanzu", contact: "+254 700 234 567", leader: "David Kamau", meetingDay: "Fridays" },
  { ward: "Kadzandani", contact: "+254 700 345 678", leader: "Mary Njeri", meetingDay: "Tuesdays" },
  { ward: "Mjambere", contact: "+254 700 456 789", leader: "Peter Ochieng", meetingDay: "Thursdays" },
  { ward: "Jomba", contact: "+254 700 567 890", leader: "Grace Wanjiku", meetingDay: "Mondays" }
];

const troubleshootingSteps = [
  {
    issue: "Cannot upload documents",
    steps: [
      "Ensure file size is less than 5MB",
      "Use supported formats: PDF, JPG, PNG",
      "Check internet connection",
      "Clear browser cache and try again",
      "Contact support if issue persists"
    ]
  },
  {
    issue: "Payment not processing",
    steps: [
      "Verify M-Pesa PIN is correct",
      "Ensure sufficient balance",
      "Check phone number format (+254...)",
      "Wait 5 minutes and retry",
      "Contact M-Pesa customer care if needed"
    ]
  },
  {
    issue: "Login issues",
    steps: [
      "Check username/password spelling",
      "Use 'Forgot Password' link",
      "Clear browser cookies",
      "Try different browser",
      "Contact our support team"
    ]
  }
];

const getCategoryColor = (category: string) => {
  switch (category) {
    case "membership":
      return "bg-primary/10 text-primary border-primary/20";
    case "welfare":
      return "bg-secondary/10 text-secondary border-secondary/20";
    case "registration":
      return "bg-accent/10 text-accent border-accent/20";
    default:
      return "bg-muted/10 text-muted-foreground border-muted/20";
  }
};

const Support = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Header */}
      <section className="py-16 bg-gradient-secondary">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-secondary-foreground mb-6">
            Support Hub
          </h1>
          <p className="text-xl text-secondary-foreground/90 mb-8 max-w-3xl mx-auto">
            Get help with membership questions, document uploads, and connect with your ward support group.
          </p>
        </div>
      </section>

      {/* Quick Help Cards */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            <Card className="text-center hover:shadow-medium transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <HelpCircle className="w-6 h-6 text-primary-foreground" />
                </div>
                <CardTitle>FAQs</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">Find answers to commonly asked questions</p>
                <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                  Browse FAQs
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-medium transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Upload className="w-6 h-6 text-secondary-foreground" />
                </div>
                <CardTitle>Upload Help</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">Troubleshoot document upload issues</p>
                <Button variant="outline" className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground">
                  Get Help
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-medium transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-r from-accent to-accent-hover rounded-full flex items-center justify-center mx-auto mb-4">
                  <Phone className="w-6 h-6 text-accent-foreground" />
                </div>
                <CardTitle>Direct Support</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">Contact our support team directly</p>
                <Button className="bg-gradient-to-r from-accent to-accent-hover hover:opacity-90">
                  Contact Us
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* FAQs Section */}
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-8">Frequently Asked Questions</h2>
            
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="border border-border rounded-lg px-6">
                  <AccordionTrigger className="text-left hover:no-underline">
                    <div className="flex items-start space-x-3">
                      <Badge className={getCategoryColor(faq.category)}>
                        {faq.category}
                      </Badge>
                      <span className="font-medium">{faq.question}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pt-4">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Troubleshooting */}
      <section className="py-16 bg-community-light/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Troubleshooting Guide
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Step-by-step solutions for common technical issues
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {troubleshootingSteps.map((item, index) => (
              <Card key={index} className="hover:shadow-medium transition-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <FileText className="w-5 h-5 mr-2 text-primary" />
                    {item.issue}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ol className="space-y-2">
                    {item.steps.map((step, stepIndex) => (
                      <li key={stepIndex} className="flex items-start space-x-2">
                        <span className="w-6 h-6 bg-primary/10 text-primary rounded-full flex items-center justify-center text-xs font-semibold flex-shrink-0 mt-0.5">
                          {stepIndex + 1}
                        </span>
                        <span className="text-sm text-muted-foreground">{step}</span>
                      </li>
                    ))}
                  </ol>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Ward Support Groups */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Ward-Specific Support Groups
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Connect with your local ward representative for personalized assistance
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {wardSupportGroups.map((group, index) => (
              <Card key={index} className="hover:shadow-medium transition-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <MapPin className="w-5 h-5 mr-2 text-primary" />
                    {group.ward} Ward
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Users className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm"><strong>Leader:</strong> {group.leader}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Phone className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">{group.contact}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <HelpCircle className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm"><strong>Meetings:</strong> {group.meetingDay}</span>
                  </div>
                  <Button variant="outline" size="sm" className="w-full mt-4">
                    Contact Ward Leader
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Support;