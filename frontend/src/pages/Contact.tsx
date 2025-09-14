import { Navbar } from "@/components/ui/navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin, Phone, Mail, Clock, AlertTriangle, Users, FileText } from "lucide-react";

const officeInfo = {
  address: "Kisauni Community Center, Main Road, Kisauni, Mombasa County",
  phone: "+254 700 123 456",
  email: "info@kisaunicommunity.org",
  hours: {
    weekdays: "Monday - Friday: 8:00 AM - 5:00 PM",
    saturday: "Saturday: 9:00 AM - 1:00 PM",
    sunday: "Sunday: Closed"
  }
};

const emergencyContacts = [
  {
    title: "Emergency Welfare Support",
    contact: "+254 700 111 222",
    availability: "24/7",
    description: "For urgent welfare assistance and emergencies"
  },
  {
    title: "Community Safety",
    contact: "+254 700 333 444",
    availability: "24/7",
    description: "Report security concerns and safety issues"
  },
  {
    title: "Medical Emergency Coordinator",
    contact: "+254 700 555 666",
    availability: "24/7",
    description: "Coordinate medical emergencies for members"
  }
];

const departments = [
  {
    name: "Membership Services",
    contact: "+254 700 123 001",
    email: "membership@kisaunicommunity.org",
    head: "Mary Wanjiku",
    responsibilities: ["New member registration", "Membership renewals", "Card replacements"]
  },
  {
    name: "Welfare Committee",
    contact: "+254 700 123 002",
    email: "welfare@kisaunicommunity.org",
    head: "David Kamau",
    responsibilities: ["Welfare distributions", "Emergency assistance", "Support applications"]
  },
  {
    name: "Finance Department",
    contact: "+254 700 123 003",
    email: "finance@kisaunicommunity.org",
    head: "Grace Njeri",
    responsibilities: ["Payment processing", "Financial reports", "Contribution tracking"]
  },
  {
    name: "Community Development",
    contact: "+254 700 123 004",
    email: "development@kisaunicommunity.org",
    head: "Peter Ochieng",
    responsibilities: ["Development projects", "Skills training", "Community initiatives"]
  }
];

const Contact = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Header */}
      <section className="py-16 bg-gradient-primary">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground mb-6">
            Contact Us
          </h1>
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-3xl mx-auto">
            Get in touch with our team. We're here to help with your membership needs and community inquiries.
          </p>
        </div>
      </section>

      {/* Main Office Info */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Office Details */}
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-8">Visit Our Office</h2>
              
              <Card className="mb-6 shadow-medium">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <MapPin className="w-5 h-5 mr-2 text-primary" />
                    Physical Address
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    {officeInfo.address}
                  </p>
                  <Button variant="outline" className="mt-4">
                    Get Directions
                  </Button>
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="shadow-soft">
                  <CardHeader>
                    <CardTitle className="flex items-center text-lg">
                      <Phone className="w-4 h-4 mr-2 text-secondary" />
                      Phone
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="font-medium">{officeInfo.phone}</p>
                  </CardContent>
                </Card>

                <Card className="shadow-soft">
                  <CardHeader>
                    <CardTitle className="flex items-center text-lg">
                      <Mail className="w-4 h-4 mr-2 text-accent" />
                      Email
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="font-medium">{officeInfo.email}</p>
                  </CardContent>
                </Card>
              </div>

              <Card className="mt-6 shadow-soft">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Clock className="w-5 h-5 mr-2 text-primary" />
                    Office Hours
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p><span className="font-medium">Weekdays:</span> Monday - Friday: 8:00 AM - 5:00 PM</p>
                  <p><span className="font-medium">Saturday:</span> 9:00 AM - 1:00 PM</p>
                  <p><span className="font-medium">Sunday:</span> Closed</p>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-8">Send Us a Message</h2>
              
              <Card className="shadow-medium">
                <CardContent className="pt-6">
                  <form className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="firstName">First Name</Label>
                        <Input id="firstName" placeholder="Enter your first name" />
                      </div>
                      <div>
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input id="lastName" placeholder="Enter your last name" />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="email">Email Address</Label>
                      <Input id="email" type="email" placeholder="your.email@example.com" />
                    </div>

                    <div>
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input id="phone" placeholder="+254 700 000 000" />
                    </div>

                    <div>
                      <Label htmlFor="department">Department</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select department" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="membership">Membership Services</SelectItem>
                          <SelectItem value="welfare">Welfare Committee</SelectItem>
                          <SelectItem value="finance">Finance Department</SelectItem>
                          <SelectItem value="development">Community Development</SelectItem>
                          <SelectItem value="general">General Inquiry</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="subject">Subject</Label>
                      <Input id="subject" placeholder="Brief subject of your message" />
                    </div>

                    <div>
                      <Label htmlFor="message">Message</Label>
                      <Textarea 
                        id="message" 
                        placeholder="Describe your inquiry or concern in detail..."
                        rows={5}
                      />
                    </div>

                    <Button className="w-full bg-gradient-primary hover:opacity-90">
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Contacts */}
      <section className="py-16 bg-destructive/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Emergency Contacts
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              For urgent matters that require immediate attention, use these 24/7 contact numbers
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {emergencyContacts.map((contact, index) => (
              <Card key={index} className="border-destructive/20 hover:shadow-medium transition-shadow">
                <CardHeader>
                  <div className="flex items-center mb-2">
                    <AlertTriangle className="w-5 h-5 mr-2 text-destructive" />
                    <span className="text-sm font-medium text-destructive">EMERGENCY</span>
                  </div>
                  <CardTitle className="text-lg">{contact.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <p className="text-xl font-bold text-foreground">{contact.contact}</p>
                      <p className="text-sm text-secondary">Available {contact.availability}</p>
                    </div>
                    <p className="text-sm text-muted-foreground">{contact.description}</p>
                    <Button variant="outline" size="sm" className="w-full border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground">
                      Call Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Department Contacts */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Department Contacts
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Contact specific departments for specialized assistance and services
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
            {departments.map((dept, index) => (
              <Card key={index} className="hover:shadow-medium transition-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Users className="w-5 h-5 mr-2 text-primary" />
                    {dept.name}
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">Head: {dept.head}</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="flex items-center space-x-2">
                      <Phone className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">{dept.contact}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Mail className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">{dept.email}</span>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-medium mb-2 flex items-center">
                      <FileText className="w-4 h-4 mr-1" />
                      Services:
                    </h4>
                    <ul className="space-y-1">
                      {dept.responsibilities.map((resp, respIndex) => (
                        <li key={respIndex} className="text-sm text-muted-foreground flex items-center">
                          <span className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></span>
                          {resp}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button variant="outline" size="sm" className="w-full">
                    Contact Department
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 bg-community-light/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Find Us on the Map
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Located in the heart of Kisauni, easily accessible by public transport
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <Card className="shadow-medium">
              <CardContent className="p-0">
                <div className="h-96 bg-muted rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-12 h-12 text-primary mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">Interactive Map</h3>
                    <p className="text-muted-foreground">Map integration coming soon</p>
                    <Button className="mt-4">
                      Open in Google Maps
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;