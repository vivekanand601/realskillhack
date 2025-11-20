"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { ScrollArea } from "@/components/ui/scroll-area";
import { X } from "lucide-react";
import { useState } from "react";

export interface ProblemStatement {
  id: string;
  sector: string;
  icon?: string;
  title?: string;
  description?: string;
  prompt?: string;
  challenges?: string[];
  skills?: string[];
}

export interface RegistrationFormData {
  fullName: string;
  email: string;
  phone: string;
  age: number | "";
  gender: string;
  occupation: string;
  github: string;
  linkedin: string;
  portfolio: string;
  participationType: "individual" | "team" | "";
  teamName: string;
  teamMembers: string[];
  problemStatement: string;
  techStack: string[];
  skills: string[];
  projectInterest: string;
  source: string;
  expectations: string;
  agreeToTerms: boolean;
  subscribeUpdates: boolean;
}

export interface FormErrors {
  [key: string]: string | undefined;
}

// Create a union type for the onChange parameter
type OnChangeParam = 
  | React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  | { target: { name: string; value: string | boolean; type?: string; checked?: boolean } };

interface RegistrationFormProps {
  formData: RegistrationFormData;
  formErrors: FormErrors;
  isSubmitting: boolean;
  problemStatements: ProblemStatement[];
  techStackOptions: string[];
  skillOptions: string[];
  onChange: (e: OnChangeParam) => void;
  onArrayFieldChange: (field: keyof RegistrationFormData, value: string) => void;
  onTeamMemberChange: (index: number, value: string) => void;
  onAddTeamMember: () => void;
  onRemoveTeamMember: (index: number) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export default function RegistrationForm({
  formData,
  formErrors,
  isSubmitting,
  problemStatements,
  techStackOptions,
  skillOptions,
  onChange,
  onArrayFieldChange,
  onTeamMemberChange,
  onAddTeamMember,
  onRemoveTeamMember,
  onSubmit,
}: RegistrationFormProps) {
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);

  const handlePayment = async (e: React.FormEvent) => {
  e.preventDefault();
  
  // First validate and submit the form
  await onSubmit(e);
  
  // If form is valid and submitted successfully, proceed to payment
  if (Object.keys(formErrors).length === 0 && !isSubmitting) {
    setIsProcessingPayment(true);
    
    // Simply redirect to PayU payment page
    const paymentUrl = process.env.NEXT_PUBLIC_PAYU_PAYMENT_URL;
    if (paymentUrl) {
      window.location.href = paymentUrl;
    } else {
      console.error("Payment URL not configured");
      setIsProcessingPayment(false);
    }
  }
};

  const handleSelectChange = (name: string, value: string) => {
    onChange({
      target: { name, value }
    });
  };

  const handleCheckboxChange = (name: string, checked: boolean) => {
    onChange({
      target: { name, value: checked, type: 'checkbox', checked }
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <form onSubmit={handlePayment} className="space-y-8">
        {/* Personal Information */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Personal Information</CardTitle>
            <CardDescription>Tell us about yourself</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name *</Label>
                <Input
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={onChange}
                  placeholder="Enter your full name"
                  className={formErrors.fullName ? "border-red-500" : ""}
                />
                {formErrors.fullName && (
                  <p className="text-red-500 text-sm">{formErrors.fullName}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={onChange}
                  placeholder="your@email.com"
                  className={formErrors.email ? "border-red-500" : ""}
                />
                {formErrors.email && (
                  <p className="text-red-500 text-sm">{formErrors.email}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={onChange}
                  placeholder="+91 9876543210"
                  className={formErrors.phone ? "border-red-500" : ""}
                />
                {formErrors.phone && (
                  <p className="text-red-500 text-sm">{formErrors.phone}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="age">Age *</Label>
                <Input
                  id="age"
                  name="age"
                  type="number"
                  value={formData.age === "" ? "" : formData.age}
                  onChange={onChange}
                  min={16}
                  max={100}
                  placeholder="Your age"
                  className={formErrors.age ? "border-red-500" : ""}
                />
                {formErrors.age && (
                  <p className="text-red-500 text-sm">{formErrors.age}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="gender">Gender</Label>
                <Select 
                  name="gender" 
                  value={formData.gender} 
                  onValueChange={(value) => handleSelectChange('gender', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select Gender" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                    <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="occupation">Occupation *</Label>
                <Select 
                  name="occupation" 
                  value={formData.occupation} 
                  onValueChange={(value) => handleSelectChange('occupation', value)}
                >
                  <SelectTrigger className={formErrors.occupation ? "border-red-500" : ""}>
                    <SelectValue placeholder="Select Occupation" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="student">Student</SelectItem>
                    <SelectItem value="professional">Working Professional</SelectItem>
                    <SelectItem value="freelancer">Freelancer</SelectItem>
                    <SelectItem value="entrepreneur">Entrepreneur</SelectItem>
                    <SelectItem value="unemployed">Currently Unemployed</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
                {formErrors.occupation && (
                  <p className="text-red-500 text-sm">{formErrors.occupation}</p>
                )}
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="github">GitHub Profile</Label>
                <Input
                  id="github"
                  name="github"
                  type="url"
                  value={formData.github}
                  onChange={onChange}
                  placeholder="https://github.com/username"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="linkedin">LinkedIn Profile</Label>
                <Input
                  id="linkedin"
                  name="linkedin"
                  type="url"
                  value={formData.linkedin}
                  onChange={onChange}
                  placeholder="https://linkedin.com/in/username"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="portfolio">Portfolio Website</Label>
                <Input
                  id="portfolio"
                  name="portfolio"
                  type="url"
                  value={formData.portfolio}
                  onChange={onChange}
                  placeholder="https://yourportfolio.com"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Team Information */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Team Information</CardTitle>
            <CardDescription>Choose how you want to participate</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-4">
              <Label>How would you like to participate? *</Label>
              <RadioGroup 
                value={formData.participationType} 
                onValueChange={(value) => handleSelectChange('participationType', value)}
                className="grid md:grid-cols-2 gap-4"
              >
                <div className="flex items-center space-x-2 border rounded-lg p-4">
                  <RadioGroupItem value="individual" id="individual" />
                  <Label htmlFor="individual" className="flex-1 cursor-pointer">
                    <div className="font-medium">Individual</div>
                    <div className="text-sm text-gray-500">Participate alone</div>
                  </Label>
                </div>
                <div className="flex items-center space-x-2 border rounded-lg p-4">
                  <RadioGroupItem value="team" id="team" />
                  <Label htmlFor="team" className="flex-1 cursor-pointer">
                    <div className="font-medium">Team</div>
                    <div className="text-sm text-gray-500">Participate with a team (max 4)</div>
                  </Label>
                </div>
              </RadioGroup>
            </div>

            {formData.participationType === "team" && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="teamName">Team Name *</Label>
                  <Input
                    id="teamName"
                    name="teamName"
                    value={formData.teamName}
                    onChange={onChange}
                    placeholder="Enter your team name"
                    className={formErrors.teamName ? "border-red-500" : ""}
                  />
                  {formErrors.teamName && (
                    <p className="text-red-500 text-sm">{formErrors.teamName}</p>
                  )}
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label>Team Members</Label>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={onAddTeamMember}
                      disabled={formData.teamMembers.length >= 4}
                    >
                      + Add Member
                    </Button>
                  </div>

                  {formData.teamMembers.map((member, index) => (
                    <div key={index} className="flex gap-2">
                      <Input
                        type="email"
                        value={member}
                        onChange={(e) => onTeamMemberChange(index, e.target.value)}
                        placeholder={`Team member ${index + 1} email`}
                      />
                      {formData.teamMembers.length > 1 && (
                        <Button
                          type="button"
                          variant="outline"
                          size="icon"
                          onClick={() => onRemoveTeamMember(index)}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  ))}
                  <p className="text-sm text-gray-500">Maximum 4 members per team (including you)</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Project Information */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Project Information</CardTitle>
            <CardDescription>Choose your challenge and skills</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <Label>Choose a Problem Statement *</Label>
              <ScrollArea className="h-64">
                <div className="space-y-3">
                  {problemStatements.map((problem) => (
                    <div
                      key={problem.id}
                      className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                        formData.problemStatement === problem.id
                          ? "border-indigo-500 bg-indigo-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                      onClick={() => handleSelectChange('problemStatement', problem.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          handleSelectChange('problemStatement', problem.id);
                        }
                      }}
                      tabIndex={0}
                      role="button"
                      aria-pressed={formData.problemStatement === problem.id}
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex-1">
                          <div className="font-medium text-gray-900">{problem.sector}</div>
                          <div className="font-semibold text-gray-700 mt-1">
                            {problem.title || problem.prompt}
                          </div>
                          <div className="text-gray-500 mt-1 text-sm">
                            {problem.description || problem.prompt}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
              {formErrors.problemStatement && (
                <p className="text-red-500 text-sm">{formErrors.problemStatement}</p>
              )}
            </div>

            <div className="space-y-4">
              <Label>Preferred Technology Stack *</Label>
              <div className="grid md:grid-cols-3 gap-2">
                {techStackOptions.map((tech) => (
                  <div key={tech} className="flex items-center space-x-2">
                    <Checkbox
                      id={`tech-${tech}`}
                      checked={formData.techStack.includes(tech)}
                      onCheckedChange={(checked) => {
                        if (checked) {
                          onArrayFieldChange('techStack', tech);
                        }
                      }}
                    />
                    <Label htmlFor={`tech-${tech}`} className="text-sm cursor-pointer">
                      {tech}
                    </Label>
                  </div>
                ))}
              </div>
              {formErrors.techStack && (
                <p className="text-red-500 text-sm">{formErrors.techStack}</p>
              )}
            </div>

            <div className="space-y-4">
              <Label>Your Skills *</Label>
              <div className="grid md:grid-cols-3 gap-2">
                {skillOptions.map((skill) => (
                  <div key={skill} className="flex items-center space-x-2">
                    <Checkbox
                      id={`skill-${skill}`}
                      checked={formData.skills.includes(skill)}
                      onCheckedChange={(checked) => {
                        if (checked) {
                          onArrayFieldChange('skills', skill);
                        }
                      }}
                    />
                    <Label htmlFor={`skill-${skill}`} className="text-sm cursor-pointer">
                      {skill}
                    </Label>
                  </div>
                ))}
              </div>
              {formErrors.skills && (
                <p className="text-red-500 text-sm">{formErrors.skills}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="projectInterest">Project Interests & Ideas</Label>
              <Textarea
                id="projectInterest"
                name="projectInterest"
                value={formData.projectInterest}
                onChange={onChange}
                rows={4}
                placeholder="Briefly describe your project ideas or areas of interest..."
              />
            </div>
          </CardContent>
        </Card>

        {/* Additional Information */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Additional Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="source">How did you hear about us?</Label>
              <Select 
                name="source" 
                value={formData.source} 
                onValueChange={(value) => handleSelectChange('source', value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select source" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="social-media">Social Media</SelectItem>
                  <SelectItem value="friend">Friend/Colleague</SelectItem>
                  <SelectItem value="email">Email Newsletter</SelectItem>
                  <SelectItem value="website">Website</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="expectations">What are your expectations from this hackathon?</Label>
              <Textarea
                id="expectations"
                name="expectations"
                value={formData.expectations}
                onChange={onChange}
                rows={3}
                placeholder="Tell us what you hope to achieve..."
              />
            </div>
          </CardContent>
        </Card>

        {/* Terms and Conditions */}
        <Card>
          <CardContent className="space-y-4 pt-6">
            <div className="flex items-start space-x-2">
              <Checkbox
                id="agreeToTerms"
                name="agreeToTerms"
                checked={formData.agreeToTerms}
                onCheckedChange={(checked) => handleCheckboxChange('agreeToTerms', checked as boolean)}
              />
              <Label htmlFor="agreeToTerms" className="text-sm leading-relaxed">
                I agree to the Terms and Conditions and Code of Conduct. I understand that all submissions must be original work created during the hackathon.
              </Label>
            </div>
            {formErrors.agreeToTerms && (
              <p className="text-red-500 text-sm">{formErrors.agreeToTerms}</p>
            )}

            <div className="flex items-start space-x-2">
              <Checkbox
                id="subscribeUpdates"
                name="subscribeUpdates"
                checked={formData.subscribeUpdates}
                onCheckedChange={(checked) => handleCheckboxChange('subscribeUpdates', checked as boolean)}
              />
              <Label htmlFor="subscribeUpdates" className="text-sm leading-relaxed">
                I want to receive updates about the hackathon, workshops, and future events.
              </Label>
            </div>
          </CardContent>
        </Card>

        {/* Submit Button */}
        <Button
          type="submit"
          disabled={isSubmitting || isProcessingPayment}
          className="w-full py-6 text-lg"
          size="lg"
        >
          {isSubmitting || isProcessingPayment ? (
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              {isProcessingPayment ? "Redirecting to Payment..." : "Submitting..."}
            </div>
          ) : (
            "Submit & Pay"
          )}
        </Button>
      </form>
    </motion.div>
  );
}