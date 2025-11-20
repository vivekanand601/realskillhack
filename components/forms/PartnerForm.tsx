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

export interface PartnerFormData {
  organizationName: string;
  organizationType: string;
  website: string;
  industry: string;
  companySize: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  contactPosition: string;
  partnershipType: string[];
  budgetRange: string;
  sponsorshipTier: string;
  expectations: string;
  previousSponsorship: string;
  marketingAssets: string;
  specificRequests: string;
  agreeToTerms: boolean;
}

export interface PartnerFormErrors {
  [key: string]: string | undefined;
}

interface PartnerFormProps {
  formData: PartnerFormData;
  formErrors: PartnerFormErrors;
  isSubmitting: boolean;
  partnershipTypes: string[];
  organizationTypes: string[];
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void;
  onArrayFieldChange: (field: keyof PartnerFormData, value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  onClose?: () => void;
}

export default function PartnerForm({
  formData,
  formErrors,
  isSubmitting,
  partnershipTypes,
  organizationTypes,
  onChange,
  onArrayFieldChange,
  onSubmit,
  onClose,
}: PartnerFormProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {onClose && (
        <div className="flex justify-between items-center pb-4 border-b">
          <div>
            <h2 className="text-2xl font-bold">🏢 Become a Partner</h2>
            <p className="text-gray-600 mt-1">Partner with us to empower the next generation of developers</p>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </div>
      )}

      <form onSubmit={onSubmit} className="space-y-6 ">
        {/* Organization Information */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Organization Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="organizationName">Organization Name *</Label>
                <Input
                  id="organizationName"
                  name="organizationName"
                  value={formData.organizationName}
                  onChange={onChange}
                  placeholder="Enter organization name"
                  className={formErrors.organizationName ? "border-red-500" : ""}
                />
                {formErrors.organizationName && (
                  <p className="text-red-500 text-sm">{formErrors.organizationName}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="organizationType">Organization Type *</Label>
                <Select 
                  name="organizationType" 
                  value={formData.organizationType} 
                  onValueChange={(value) => onChange({ target: { name: 'organizationType', value } } as any)}
                >
                  <SelectTrigger className={formErrors.organizationType ? "border-red-500" : ""}>
                    <SelectValue placeholder="Select organization type" />
                  </SelectTrigger>
                  <SelectContent>
                    {organizationTypes.map(type => (
                      <SelectItem key={type} value={type}>{type}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {formErrors.organizationType && (
                  <p className="text-red-500 text-sm">{formErrors.organizationType}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="website">Website</Label>
                <Input
                  id="website"
                  name="website"
                  type="url"
                  value={formData.website}
                  onChange={onChange}
                  placeholder="https://example.com"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="industry">Industry</Label>
                <Input
                  id="industry"
                  name="industry"
                  value={formData.industry}
                  onChange={onChange}
                  placeholder="e.g., Technology, Education, Finance"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="companySize">Company Size</Label>
                <Select name="companySize" value={formData.companySize} onValueChange={(value) => onChange({ target: { name: 'companySize', value } } as any)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select company size" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1-10">1-10 employees</SelectItem>
                    <SelectItem value="11-50">11-50 employees</SelectItem>
                    <SelectItem value="51-200">51-200 employees</SelectItem>
                    <SelectItem value="201-500">201-500 employees</SelectItem>
                    <SelectItem value="501-1000">501-1000 employees</SelectItem>
                    <SelectItem value="1000+">1000+ employees</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Contact Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="contactName">Contact Name *</Label>
                <Input
                  id="contactName"
                  name="contactName"
                  value={formData.contactName}
                  onChange={onChange}
                  placeholder="Full name of contact person"
                  className={formErrors.contactName ? "border-red-500" : ""}
                />
                {formErrors.contactName && (
                  <p className="text-red-500 text-sm">{formErrors.contactName}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="contactEmail">Contact Email *</Label>
                <Input
                  id="contactEmail"
                  name="contactEmail"
                  type="email"
                  value={formData.contactEmail}
                  onChange={onChange}
                  placeholder="contact@organization.com"
                  className={formErrors.contactEmail ? "border-red-500" : ""}
                />
                {formErrors.contactEmail && (
                  <p className="text-red-500 text-sm">{formErrors.contactEmail}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="contactPhone">Contact Phone *</Label>
                <Input
                  id="contactPhone"
                  name="contactPhone"
                  type="tel"
                  value={formData.contactPhone}
                  onChange={onChange}
                  placeholder="+91 9876543210"
                  className={formErrors.contactPhone ? "border-red-500" : ""}
                />
                {formErrors.contactPhone && (
                  <p className="text-red-500 text-sm">{formErrors.contactPhone}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="contactPosition">Contact Position</Label>
                <Input
                  id="contactPosition"
                  name="contactPosition"
                  value={formData.contactPosition}
                  onChange={onChange}
                  placeholder="e.g., Partnership Manager, HR Director"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Partnership Details */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Partnership Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-4">
              <Label>Partnership Type *</Label>
              <div className="grid md:grid-cols-2 gap-2">
                {partnershipTypes.map((type) => (
                  <div key={type} className="flex items-center space-x-2">
                    <Checkbox
                      id={`partnership-${type}`}
                      checked={formData.partnershipType.includes(type)}
                      onCheckedChange={() => onArrayFieldChange('partnershipType', type)}
                    />
                    <Label htmlFor={`partnership-${type}`} className="text-sm cursor-pointer">
                      {type}
                    </Label>
                  </div>
                ))}
              </div>
              {formErrors.partnershipType && (
                <p className="text-red-500 text-sm">{formErrors.partnershipType}</p>
              )}
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="budgetRange">Budget Range</Label>
                <Select name="budgetRange" value={formData.budgetRange} onValueChange={(value) => onChange({ target: { name: 'budgetRange', value } } as any)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select budget range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Under ₹50,000">Under ₹50,000</SelectItem>
                    <SelectItem value="₹50,000 - ₹1,00,000">₹50,000 - ₹1,00,000</SelectItem>
                    <SelectItem value="₹1,00,000 - ₹5,00,000">₹1,00,000 - ₹5,00,000</SelectItem>
                    <SelectItem value="₹5,00,000+">₹5,00,000+</SelectItem>
                    <SelectItem value="In-kind sponsorship">In-kind sponsorship</SelectItem>
                    <SelectItem value="To be discussed">To be discussed</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="sponsorshipTier">Sponsorship Tier</Label>
                <Select name="sponsorshipTier" value={formData.sponsorshipTier} onValueChange={(value) => onChange({ target: { name: 'sponsorshipTier', value } } as any)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select sponsorship tier" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Platinum">Platinum Partner</SelectItem>
                    <SelectItem value="Gold">Gold Partner</SelectItem>
                    <SelectItem value="Silver">Silver Partner</SelectItem>
                    <SelectItem value="Bronze">Bronze Partner</SelectItem>
                    <SelectItem value="Community">Community Partner</SelectItem>
                    <SelectItem value="In-kind">In-kind Partner</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="expectations">Partnership Expectations *</Label>
              <Textarea
                id="expectations"
                name="expectations"
                value={formData.expectations}
                onChange={onChange}
                rows={3}
                placeholder="What are your expectations from this partnership? What value do you hope to get?"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="previousSponsorship">Previous Sponsorship Experience</Label>
              <Textarea
                id="previousSponsorship"
                name="previousSponsorship"
                value={formData.previousSponsorship}
                onChange={onChange}
                rows={2}
                placeholder="Have you sponsored similar events before? Please share details..."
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
              <Label htmlFor="marketingAssets">Marketing Assets Available</Label>
              <Textarea
                id="marketingAssets"
                name="marketingAssets"
                value={formData.marketingAssets}
                onChange={onChange}
                rows={2}
                placeholder="What marketing assets can you provide? (logos, banners, swag, etc.)"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="specificRequests">Specific Requests or Requirements</Label>
              <Textarea
                id="specificRequests"
                name="specificRequests"
                value={formData.specificRequests}
                onChange={onChange}
                rows={2}
                placeholder="Any specific requests, requirements, or custom partnership ideas?"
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
                I agree to the Partnership Terms and Conditions and confirm that I have the authority to represent my organization.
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
            "Submit Partnership Request"
          )}
        </Button>
      </form>
    </motion.div>
  );
}