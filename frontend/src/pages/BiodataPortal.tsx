"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Navbar } from "@/components/ui/navbar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { CreditCard, FileText, Shield, Upload, Users } from "lucide-react";

const BiodataPortal = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Member data
  const [formData, setFormData] = useState({
    fullName: "",
    nationalId: "",
    phone: "",
    email: "",
    physicalAddress: "",
    ward: "",
    dateOfBirth: "",
    gender: "",
    maritalStatus: "",
    dateOfRegistration: "",
    occupation: "",
    employer: "",
    agreedToTerms: false,
  });

  // Dependents
  const [dependents, setDependents] = useState([
    { fullName: "", nationalId: "", dateOfBirth: "", dependentType: "" },
  ]);

  // Documents
  const [documents, setDocuments] = useState({
    nationalIdDoc: null as File | null,
    birthCertificate: null as File | null,
    otherDocument: null as File | null,
  });

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleDependentChange = (index: number, field: string, value: string) => {
    const updated = [...dependents];
    updated[index][field] = value;
    setDependents(updated);
  };

  const addDependent = () => {
    setDependents([
      ...dependents,
      { fullName: "", nationalId: "", dateOfBirth: "", dependentType: "" },
    ]);
  };

  const handleFileChange = (field: keyof typeof documents, file: File | null) => {
    setDocuments((prev) => ({ ...prev, [field]: file }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.agreedToTerms) {
      toast({
        title: "Terms and Conditions",
        description: "Please agree to the terms and conditions to continue.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    // TODO: Send formData + dependents + documents to Django backend using axios/fetch + FormData

    setTimeout(() => {
      toast({
        title: "Registration Successful!",
        description:
          "Your biodata has been submitted. Please proceed to payment to complete your membership.",
      });
      setIsSubmitting(false);

      setTimeout(() => {
        toast({
          title: "Payment Required",
          description:
            "Redirecting to secure payment portal for Ksh 200 registration fee...",
        });
      }, 2000);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <section className="py-12 bg-gradient-primary">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Biodata Registration Portal
          </h1>
          <p className="text-lg text-primary-foreground/90 max-w-2xl mx-auto">
            Complete your membership registration by filling out the form below. Registration fee: Ksh 200
          </p>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Steps */}
            <div className="lg:col-span-1">
              <Card className="sticky top-24">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <FileText className="w-5 h-5 mr-2" />
                    Registration Steps
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                  <ol className="list-decimal list-inside space-y-2">
                    <li>Fill in personal details</li>
                    <li>Add dependents (if any)</li>
                    <li>Upload required documents</li>
                    <li>Accept terms & conditions</li>
                    <li>Pay Ksh 200 fee</li>
                    <li>To paybill 247247</li>
                    <li>Account number 140925</li>
                  </ol>
                  <div className="mt-6 p-4 bg-accent/10 rounded-lg border border-accent/20">
                    <div className="flex items-center mb-2">
                      <CreditCard className="w-4 h-4 mr-2 text-accent" />
                      <span className="font-semibold text-accent">Registration Fee</span>
                    </div>
                    <div className="text-2xl font-bold text-accent">Ksh 200</div>
                    <p className="text-xs text-muted-foreground mt-1">One-time payment</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Main Form */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Shield className="w-5 h-5 mr-2" />
                    Registration Form
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-8">
                    {/* Personal Info */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold">Personal Information</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label>Full Name</Label>
                          <Input
                            value={formData.fullName}
                            onChange={(e) => handleInputChange("fullName", e.target.value)}
                          />
                        </div>
                        <div>
                          <Label>National ID</Label>
                          <Input
                            value={formData.nationalId}
                            onChange={(e) => handleInputChange("nationalId", e.target.value)}
                          />
                        </div>
                        <div>
                          <Label>Phone</Label>
                          <Input
                            value={formData.phone}
                            onChange={(e) => handleInputChange("phone", e.target.value)}
                          />
                        </div>
                        <div>
                          <Label>Email</Label>
                          <Input
                            type="email"
                            value={formData.email}
                            onChange={(e) => handleInputChange("email", e.target.value)}
                          />
                        </div>
                        <div className="md:col-span-2">
                          <Label>Physical Address</Label>
                          <Textarea
                            value={formData.physicalAddress}
                            onChange={(e) =>
                              handleInputChange("physicalAddress", e.target.value)
                            }
                          />
                        </div>
                        <div>
                          <Label>Ward</Label>
                          <Select
                            onValueChange={(value) => handleInputChange("ward", value)}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select ward" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="central">Central</SelectItem>
                              <SelectItem value="kisauni">Kisauni</SelectItem>
                              <SelectItem value="mjambere">Mjambere</SelectItem>
                              <SelectItem value="shanzu">Shanzu</SelectItem>
                              <SelectItem value="bamburi">Bamburi</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label>Date of Birth</Label>
                          <Input
                            type="date"
                            value={formData.dateOfBirth}
                            onChange={(e) =>
                              handleInputChange("dateOfBirth", e.target.value)
                            }
                          />
                        </div>
                        <div>
                          <Label>Gender</Label>
                          <Select
                            onValueChange={(value) => handleInputChange("gender", value)}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select gender" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="male">Male</SelectItem>
                              <SelectItem value="female">Female</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label>Marital Status</Label>
                          <Select
                            onValueChange={(value) =>
                              handleInputChange("maritalStatus", value)
                            }
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select status" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="single">Single</SelectItem>
                              <SelectItem value="married">Married</SelectItem>
                              <SelectItem value="widowed">Widowed</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label>Date of Registration</Label>
                          <Input
                            type="date"
                            value={formData.dateOfRegistration}
                            onChange={(e) =>
                              handleInputChange("dateOfRegistration", e.target.value)
                            }
                          />
                        </div>
                        <div>
                          <Label>Occupation</Label>
                          <Input
                            value={formData.occupation}
                            onChange={(e) => handleInputChange("occupation", e.target.value)}
                          />
                        </div>
                        <div>
                          <Label>Employer</Label>
                          <Input
                            value={formData.employer}
                            onChange={(e) => handleInputChange("employer", e.target.value)}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Dependents */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold flex items-center">
                        <Users className="w-5 h-5 mr-2" />
                        Dependents
                      </h3>
                      {dependents.map((dep, index) => (
                        <div
                          key={index}
                          className="p-4 border border-border rounded-lg space-y-4"
                        >
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <Label>Full Name</Label>
                              <Input
                                value={dep.fullName}
                                onChange={(e) =>
                                  handleDependentChange(index, "fullName", e.target.value)
                                }
                              />
                            </div>
                            <div>
                              <Label>National ID</Label>
                              <Input
                                value={dep.nationalId || ""}
                                onChange={(e) =>
                                  handleDependentChange(index, "nationalId", e.target.value)
                                }
                              />
                            </div>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <Label>Date of Birth</Label>
                              <Input
                                type="date"
                                value={dep.dateOfBirth}
                                onChange={(e) =>
                                  handleDependentChange(index, "dateOfBirth", e.target.value)
                                }
                              />
                            </div>
                            <div>
                              <Label>Relation</Label>
                              <Select
                                onValueChange={(value) =>
                                  handleDependentChange(index, "dependentType", value)
                                }
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder="Select relation" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="spouse">Spouse</SelectItem>
                                  <SelectItem value="child">Child</SelectItem>
                                  <SelectItem value="parent_guardian">
                                    Parent/Guardian
                                  </SelectItem>
                                  <SelectItem value="parent_in_law">
                                    Parent-in-law
                                  </SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          </div>
                        </div>
                      ))}
                      <Button
                        type="button"
                        variant="outline"
                        className="w-full"
                        onClick={addDependent}
                      >
                        + Add Another Dependent
                      </Button>
                    </div>

                    {/* Documents */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold flex items-center">
                        <Upload className="w-5 h-5 mr-2" />
                        Upload Documents
                      </h3>
                      <div>
                        <Label>National ID</Label>
                        <Input
                          type="file"
                          onChange={(e) =>
                            handleFileChange("nationalIdDoc", e.target.files?.[0] || null)
                          }
                        />
                      </div>
                      <div>
                        <Label>Birth Certificate</Label>
                        <Input
                          type="file"
                          onChange={(e) =>
                            handleFileChange("birthCertificate", e.target.files?.[0] || null)
                          }
                        />
                      </div>
                      <div>
                        <Label>Other Document</Label>
                        <Input
                          type="file"
                          onChange={(e) =>
                            handleFileChange("otherDocument", e.target.files?.[0] || null)
                          }
                        />
                      </div>
                    </div>

                    {/* Terms */}
                    <div className="flex items-start space-x-2">
                      <Checkbox
                        checked={formData.agreedToTerms}
                        onCheckedChange={(checked) =>
                          handleInputChange("agreedToTerms", checked as boolean)
                        }
                      />
                      <Label className="text-sm">
                        I agree to the{" "}
                        <a href="#" className="text-accent underline">
                          Terms & Conditions
                        </a>
                        and confirm that all the Information provided is acurate.
                      </Label>
                    </div>

                    {/* Submit */}
                    <Button type="submit" className="w-full" disabled={isSubmitting}>
                      {isSubmitting ? "Submitting..." : "Submit & Proceed to Payment"}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BiodataPortal;

