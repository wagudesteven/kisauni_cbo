import { Navbar } from "@/components/ui/navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Scale, Users, Shield, FileText } from "lucide-react";

const constitutionSections = [
  {
    article: "17.2.2",
    title: "Dependent Rules",
    content: "All dependents must be registered with the community organization within 30 days of birth or adoption. Maximum of 4 dependents per member are eligible for welfare benefits. Dependents include spouse, children under 18, and elderly parents over 65 years.",
    type: "welfare"
  },
  {
    article: "3.1",
    title: "Membership Eligibility",
    content: "Membership is open to all residents of Kisauni who are 18 years and above, of sound mind, and able to contribute to community development. Members must maintain good standing through regular participation and adherence to community values.",
    type: "membership"
  },
  {
    article: "5.4",
    title: "Welfare Kitty Contributions",
    content: "All members are encouraged to contribute monthly to the welfare kitty. Minimum contribution is Ksh 100 per month. Emergency assistance is available to members who have contributed for at least 6 months.",
    type: "welfare"
  },
  {
    article: "8.1",
    title: "Governance Structure",
    content: "The organization is governed by an elected committee of 9 members: Chairperson, Vice-Chairperson, Secretary, Treasurer, and 5 Committee Members. Elections are held every 3 years through secret ballot.",
    type: "governance"
  }
];

const governanceStructure = [
  { position: "Chairperson", responsibilities: "Overall leadership, represent organization, chair meetings" },
  { position: "Vice-Chairperson", responsibilities: "Assist chairperson, act in their absence" },
  { position: "Secretary", responsibilities: "Keep records, handle correspondence, prepare meeting minutes" },
  { position: "Treasurer", responsibilities: "Manage finances, prepare financial reports, oversee welfare kitty" },
  { position: "Committee Members (5)", responsibilities: "Support leadership, represent different wards" }
];

const getTypeColor = (type: string) => {
  switch (type) {
    case "welfare":
      return "bg-secondary/10 text-secondary border-secondary/20";
    case "membership":
      return "bg-primary/10 text-primary border-primary/20";
    case "governance":
      return "bg-accent/10 text-accent border-accent/20";
    default:
      return "bg-muted/10 text-muted-foreground border-muted/20";
  }
};

const Constitution = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Header */}
      <section className="py-16 bg-gradient-primary">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground mb-6">
            Our Constitution
          </h1>
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-3xl mx-auto">
            The foundation of our community organization, outlining our values, governance structure, and member rights and responsibilities.
          </p>
        </div>
      </section>

      {/* Key Articles */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Key Constitutional Articles
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Important provisions that guide our organization and member interactions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {constitutionSections.map((section, index) => (
              <Card key={index} className="hover:shadow-medium transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <Badge className={getTypeColor(section.type)}>
                      Article {section.article}
                    </Badge>
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Scale className="w-5 h-5 text-primary" />
                    </div>
                  </div>
                  <CardTitle className="text-xl">{section.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    {section.content}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Governance Structure */}
      <section className="py-16 bg-community-light/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Governance Structure
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our democratic leadership structure ensures transparent and effective community management
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <Card className="shadow-medium">
              <CardHeader>
                <CardTitle className="flex items-center text-2xl">
                  <Users className="w-6 h-6 mr-3" />
                  Leadership Positions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {governanceStructure.map((position, index) => (
                    <div key={index}>
                      <div className="flex items-start space-x-4">
                        <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-sm font-bold text-primary-foreground">{index + 1}</span>
                        </div>
                        <div className="flex-1">
                          <h4 className="text-lg font-semibold text-foreground mb-2">
                            {position.position}
                          </h4>
                          <p className="text-muted-foreground">
                            {position.responsibilities}
                          </p>
                        </div>
                      </div>
                      {index < governanceStructure.length - 1 && (
                        <Separator className="mt-6" />
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Full Constitution */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Complete Constitution
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Read the full constitutional document that governs our community organization
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <Card className="shadow-medium">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <FileText className="w-5 h-5 mr-2" />
                  Constitution of Kisauni Community Organization
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-96 w-full rounded-md border p-4">
                  <div className="space-y-6 text-sm">
                    <div>
                      <h3 className="font-bold text-lg mb-3">PREAMBLE</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        We, the people of Kisauni, in order to form a more perfect community, establish justice, 
                        ensure domestic tranquility, provide for the common welfare, promote the general prosperity, 
                        and secure the blessings of unity to ourselves and our posterity, do ordain and establish 
                        this Constitution for the Kisauni Community Organization.
                      </p>
                    </div>

                    <Separator />

                    <div>
                      <h3 className="font-bold text-lg mb-3">ARTICLE I - NAME AND PURPOSE</h3>
                      <p className="text-muted-foreground leading-relaxed mb-3">
                        <strong>Section 1.1:</strong> The name of this organization shall be "Kisauni Community Organization" (KCO).
                      </p>
                      <p className="text-muted-foreground leading-relaxed">
                        <strong>Section 1.2:</strong> The purpose of this organization is to promote the welfare, 
                        development, and unity of the Kisauni community through collective action, mutual support, 
                        and democratic governance.
                      </p>
                    </div>

                    <Separator />

                    <div>
                      <h3 className="font-bold text-lg mb-3">ARTICLE II - MEMBERSHIP</h3>
                      <p className="text-muted-foreground leading-relaxed mb-3">
                        <strong>Section 2.1:</strong> Membership is open to all residents of Kisauni who are eighteen (18) 
                        years of age or older and who support the purposes of this organization.
                      </p>
                      <p className="text-muted-foreground leading-relaxed">
                        <strong>Section 2.2:</strong> All members shall have equal rights and privileges, including the 
                        right to vote, hold office, and participate in all organizational activities.
                      </p>
                    </div>

                    <Separator />

                    <div>
                      <h3 className="font-bold text-lg mb-3">ARTICLE III - WELFARE PROVISIONS</h3>
                      <p className="text-muted-foreground leading-relaxed mb-3">
                        <strong>Section 3.1:</strong> The organization shall maintain a welfare fund to assist members 
                        during times of emergency, illness, or financial hardship.
                      </p>
                      <p className="text-muted-foreground leading-relaxed">
                        <strong>Section 3.2:</strong> Members are encouraged to contribute monthly to the welfare fund. 
                        The minimum suggested contribution is Ksh 100 per month.
                      </p>
                    </div>

                    <div className="text-center mt-8">
                      <p className="text-sm text-muted-foreground italic">
                        This is an excerpt of the full constitution. The complete document contains additional 
                        articles covering meetings, amendments, financial management, and dissolution procedures.
                      </p>
                    </div>
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Constitution;