"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { X } from "lucide-react";

export interface VolunteerFormData {
  fullName: string;
  email: string;
  phone: string;
  age: string;
  gender: string;
  occupation: string;
  company: string;
  experience: string;
  skills: string[];
  volunteerRole: string;
  availability: string[];
  timeCommitment: string;
  previousExperience: string;
  motivation: string;
  linkedin: string;
  portfolio: string;
  references: string;
  agreeToTerms: boolean;
}

export interface VolunteerFormErrors {
  [key: string]: string | undefined;
}

interface VolunteerFormProps {
  formData: VolunteerFormData;
  formErrors: VolunteerFormErrors;
  isSubmitting: boolean;
  volunteerRoles: string[];
  availabilityOptions: string[];
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void;
  onArrayFieldChange: (field: keyof VolunteerFormData, value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  onClose?: () => void;
}

export default function VolunteerForm({
  formData,
  formErrors,
  isSubmitting,
  volunteerRoles,
  availabilityOptions,
  onChange,
  onArrayFieldChange,
  onSubmit,
  onClose,
}: VolunteerFormProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {onClose && (
        <div className="flex justify-between items-center pb-4 border-b">
          <div>
            <h2 className="text-2xl font-bold">🤝 Join as Volunteer</h2>
            <p className="text-gray-600 mt-1">Help us create an unforgettable experience for participants</p>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </div>
      )}

      <form onSubmit={onSubmit} className="space-y-6">
        {/* Personal Information */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Personal Information</CardTitle>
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
                <Label htmlFor="age">Age</Label>
                <Input
                  id="age"
                  name="age"
                  type="number"
                  value={formData.age}
                  onChange={onChange}
                  min="16"
                  max="100"
                  placeholder="Your age"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="gender">Gender</Label>
                <Select name="gender" value={formData.gender} onValueChange={(value) => onChange({ target: { name: 'gender', value } } as any)}>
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
                <Label htmlFor="occupation">Occupation</Label>
                <Select name="occupation" value={formData.occupation} onValueChange={(value) => onChange({ target: { name: 'occupation', value } } as any)}>
                  <SelectTrigger>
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
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="company">Company/Organization</Label>
                <Input
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={onChange}
                  placeholder="Where do you work/study?"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="experience">Experience Level</Label>
                <Select name="experience" value={formData.experience} onValueChange={(value) => onChange({ target: { name: 'experience', value } } as any)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select Experience" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="student">Student</SelectItem>
                    <SelectItem value="0-2 years">0-2 years</SelectItem>
                    <SelectItem value="2-5 years">2-5 years</SelectItem>
                    <SelectItem value="5-10 years">5-10 years</SelectItem>
                    <SelectItem value="10+ years">10+ years</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Volunteer Preferences */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Volunteer Preferences</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="volunteerRole">Preferred Volunteer Role *</Label>
              <Select 
                name="volunteerRole" 
                value={formData.volunteerRole} 
                onValueChange={(value) => onChange({ target: { name: 'volunteerRole', value } } as any)}
              >
                <SelectTrigger className={formErrors.volunteerRole ? "border-red-500" : ""}>
                  <SelectValue placeholder="Select a role" />
                </SelectTrigger>
                <SelectContent>
                  {volunteerRoles.map(role => (
                    <SelectItem key={role} value={role}>{role}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {formErrors.volunteerRole && (
                <p className="text-red-500 text-sm">{formErrors.volunteerRole}</p>
              )}
            </div>

            <div className="space-y-4">
              <Label>Availability *</Label>
              <div className="grid md:grid-cols-2 gap-2">
                {availabilityOptions.map((option) => (
                  <div key={option} className="flex items-center space-x-2">
                    <Checkbox
                      id={`availability-${option}`}
                      checked={formData.availability.includes(option)}
                      onCheckedChange={() => onArrayFieldChange('availability', option)}
                    />
                    <Label htmlFor={`availability-${option}`} className="text-sm cursor-pointer">
                      {option}
                    </Label>
                  </div>
                ))}
              </div>
              {formErrors.availability && (
                <p className="text-red-500 text-sm">{formErrors.availability}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="timeCommitment">Time Commitment *</Label>
              <Select 
                name="timeCommitment" 
                value={formData.timeCommitment} 
                onValueChange={(value) => onChange({ target: { name: 'timeCommitment', value } } as any)}
              >
                <SelectTrigger className={formErrors.timeCommitment ? "border-red-500" : ""}>
                  <SelectValue placeholder="Select time commitment" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="5-10 hours">5-10 hours per week</SelectItem>
                  <SelectItem value="10-20 hours">10-20 hours per week</SelectItem>
                  <SelectItem value="20+ hours">20+ hours per week</SelectItem>
                  <SelectItem value="full-time">Full-time during event</SelectItem>
                </SelectContent>
              </Select>
              {formErrors.timeCommitment && (
                <p className="text-red-500 text-sm">{formErrors.timeCommitment}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="previousExperience">Previous Volunteer Experience</Label>
              <Textarea
                id="previousExperience"
                name="previousExperience"
                value={formData.previousExperience}
                onChange={onChange}
                rows={3}
                placeholder="Describe any previous volunteer experience..."
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="motivation">Why do you want to volunteer? *</Label>
              <Textarea
                id="motivation"
                name="motivation"
                value={formData.motivation}
                onChange={onChange}
                rows={3}
                placeholder="Tell us about your motivation to volunteer..."
                required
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
            <div className="grid md:grid-cols-2 gap-4">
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
                <Label htmlFor="portfolio">Portfolio/Website</Label>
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

            <div className="space-y-2">
              <Label htmlFor="references">References</Label>
              <Textarea
                id="references"
                name="references"
                value={formData.references}
                onChange={onChange}
                rows={2}
                placeholder="Any references or people who can vouch for you?"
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
                onCheckedChange={(checked) => onChange({ target: { name: 'agreeToTerms', type: 'checkbox', checked } } as any)}
              />
              <Label htmlFor="agreeToTerms" className="text-sm leading-relaxed">
                I agree to the Volunteer Terms and Conditions and Code of Conduct.
              </Label>
            </div>
            {formErrors.agreeToTerms && (
              <p className="text-red-500 text-sm">{formErrors.agreeToTerms}</p>
            )}
          </CardContent>
        </Card>

        {/* Submit Button */}
        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-6 text-lg"
          size="lg"
        >
          {isSubmitting ? (
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Submitting...
            </div>
          ) : (
            "Submit Volunteer Application"
          )}
        </Button>
      </form>
    </motion.div>
  );
}