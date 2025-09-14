import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Navbar } from "@/components/ui/navbar";
import {
  ArrowRight,
  CheckCircle,
  CreditCard,
  FileText,
  Shield,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";

const registrationSteps = [
  {
    step: 1,
    title: "Review Requirements",
    description: "Read through our membership requirements and benefits",
    icon: FileText,
    action: "Start Here",
  },
  {
    step: 2,
    title: "Complete Biodata Form",
    description:
      "Fill out your personal information and upload required documents",
    icon: Users,
    action: "Fill Form",
  },
  {
    step: 3,
    title: "Pay Registration Fee",
    description: "Secure payment of Ksh 500 to complete your registration",
    icon: CreditCard,
    action: "Pay Now",
  },
  {
    step: 4,
    title: "Welcome to Community",
    description:
      "Receive your membership confirmation and start enjoying benefits",
    icon: Shield,
    action: "Complete",
  },
];

const membershipBenefits = [
  "Access to welfare kitty support during emergencies",
  "Participation in community decision-making",
  "Eligibility for community development programs",
  "Access to skill development workshops",
  "Network with fellow community members",
  "Priority consideration for community projects",
  "Monthly newsletter and updates",
  "Emergency support network",
];

const requiredDocuments = [
  "National ID or Birth Certificate",
  "Passport-size photograph",
  "Proof of residence in Kisauni",
  "Emergency contact information",
];

const JoinUs = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="py-16 bg-gradient-hero">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Join Our Community
          </h1>
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
            Become part of a supportive community that cares for its members.
            Registration is simple, affordable, and opens doors to numerous
            benefits.
          </p>
          <Link to="/biodata-portal">
            <Button
              size="lg"
              className="bg-white text-primary hover:bg-white/90 text-lg px-8"
            >
              Start Registration Now
            </Button>
          </Link>
        </div>
      </section>

      {/* Registration Steps */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Simple Registration Process
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Follow these easy steps to become a valued member of our community
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {registrationSteps.map((step, index) => (
              <Card
                key={step.step}
                className="relative hover:shadow-medium transition-shadow"
              >
                <CardHeader className="text-center pb-4">
                  <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <step.icon className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <div className="absolute -top-4 -right-4 w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                    <span className="text-sm font-bold text-accent-foreground">
                      {step.step}
                    </span>
                  </div>
                  <CardTitle className="text-xl">{step.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-muted-foreground mb-4">
                    {step.description}
                  </p>
                  <Button
                    variant={step.step === 2 ? "default" : "outline"}
                    className={
                      step.step === 2
                        ? "bg-gradient-primary hover:opacity-90"
                        : ""
                    }
                    asChild
                  >
                    <Link to={step.step === 2 ? "/biodata-portal" : "#"}>
                      {step.action}
                      {step.step === 2 && (
                        <ArrowRight className="w-4 h-4 ml-2" />
                      )}
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits & Requirements */}
      <section className="py-16 bg-community-light/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Membership Benefits */}
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-6">
                Membership Benefits
              </h3>
              <div className="space-y-4">
                {membershipBenefits.map((benefit, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Required Documents */}
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-6">
                Required Documents
              </h3>
              <div className="space-y-4 mb-8">
                {requiredDocuments.map((document, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <FileText className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{document}</span>
                  </div>
                ))}
              </div>

              {/* Contribution Calculator */}
              <div className="bg-card rounded-lg p-6 shadow-soft border border-border">
                <h4 className="text-xl font-semibold mb-4">
                  Contribution Calculator
                </h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center py-2 border-b border-border">
                    <span>Registration Fee</span>
                    <span className="font-semibold">Ksh 500</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-border">
                    <span>Monthly Contribution.</span>
                    <span className="font-semibold">Ksh 200</span>
                  </div>
                  <div className="flex justify-between items-center py-2 font-bold text-lg">
                    <span>Total to Start</span>
                    <span className="text-primary">Ksh 700</span>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mt-4">
                  One-time registration fee gets you full membership benefits.
                  Optional monthly contributions help grow our welfare fund.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-secondary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Become a Member?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join over 2,500 community members who trust us for support,
            networking, and growth opportunities.
          </p>
          <Link to="/biodata-portal">
            <Button
              size="lg"
              className="bg-white text-secondary hover:bg-white/90 text-lg px-8"
            >
              Complete Your Registration
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default JoinUs;
