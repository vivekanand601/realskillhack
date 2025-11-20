"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import VolunteerForm, { VolunteerFormData, VolunteerFormErrors } from "@/components/forms/VolunteerForm";

interface HeaderProps {
  isLoading: boolean;
  activeSection: string;
  isScrolled: boolean;
  onScrollToSection: (sectionId: string) => void;
}

const navigationItems = [
  { id: 'about', label: 'About' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'prizes', label: 'Prizes' },
  { id: 'sponsors', label: 'Sponsors' },
  { id: 'problems', label: 'Challenges' },
  { id: 'mentors', label: 'Mentors' },
  { id: 'faqs', label: 'FAQs' }
];

const volunteerRoles = ["Mentor", "Event Coordinator", "Technical Support", "Judge", "Logistics", "Marketing"];
const availabilityOptions = ["Weekdays", "Weekends", "Evenings", "Full-time", "Part-time"];

export default function Header({
  isLoading,
  activeSection,
  isScrolled,
  onScrollToSection
}: HeaderProps) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [showVolunteer, setShowVolunteer] = useState(false);

  // Volunteer form data
  const [volunteerFormData, setVolunteerFormData] = useState<VolunteerFormData>({
    fullName: "",
    email: "",
    phone: "",
    age: "",
    gender: "",
    occupation: "",
    company: "",
    experience: "",
    skills: [],
    volunteerRole: "",
    availability: [],
    timeCommitment: "",
    previousExperience: "",
    motivation: "",
    linkedin: "",
    portfolio: "",
    references: "",
    agreeToTerms: false
  });

  const [volunteerFormErrors, setVolunteerFormErrors] = useState<VolunteerFormErrors>({});
  const [isSubmittingVolunteer, setIsSubmittingVolunteer] = useState(false);

  // Handle Register Now click - REDIRECT TO REGISTRATION PAGE
  const handleRegisterClick = () => {
    router.push("/registration");
  };

  // ---------------------------------------------------
  // FIXED: Volunteer OnChange Handler
  // ---------------------------------------------------
  const handleVolunteerChange = (e: any) => {
    const { name, type, value, checked } = e.target;

    setVolunteerFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const handleVolunteerArrayFieldChange = (field: keyof VolunteerFormData, value: string) => {
    setVolunteerFormData(prev => {
      const current = prev[field] as string[];
      return {
        ...prev,
        [field]: current.includes(value)
          ? current.filter(item => item !== value)
          : [...current, value]
      };
    });
  };

  const handleVolunteerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingVolunteer(true);
    await new Promise(resolve => setTimeout(resolve, 1500));

    console.log("Volunteer Submitted:", volunteerFormData);

    setIsSubmittingVolunteer(false);
    setShowVolunteer(false);
  };

  return (
    <>
      {/* HEADER UI */}
      <header
        className={`bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60 transition-all duration-300 sticky top-0 z-50 ${
          isScrolled ? "shadow-lg border-b" : "shadow-sm"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-linear-to-r from-primary to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-sm">R</span>
              </div>
              <span className="text-2xl font-bold bg-linear-to-r from-primary to-purple-600 bg-clip-text text-transparent">
                Hackathon 2025
              </span>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center space-x-1">
              {navigationItems.map((item) => (
                <Button
                  key={item.id}
                  variant="ghost"
                  onClick={() => onScrollToSection(`${item.id}-section`)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                    activeSection === item.id
                      ? "text-primary bg-primary/10"
                      : "text-muted-foreground hover:text-primary hover:bg-accent"
                  }`}
                >
                  {item.label}
                </Button>
              ))}

              <div className="flex items-center space-x-2 ml-4">
                <Button
                  onClick={handleRegisterClick} // CHANGED: Now redirects to registration page
                  disabled={isLoading}
                  className="px-6 py-2 bg-linear-to-r from-primary to-purple-600 text-white rounded-lg hover:from-primary/90 hover:to-purple-600/90 transition-all duration-300 font-medium shadow-lg hover:shadow-xl transform hover:scale-105"
                >
                  {isLoading ? "..." : "Register Now"}
                </Button>

                <Button
                  onClick={() => setShowVolunteer(true)}
                  disabled={isLoading}
                  variant="outline"
                  className="px-4 py-2 border-green-600 text-green-600 rounded-lg hover:bg-green-600 hover:text-white transition-all duration-300 font-medium"
                >
                  Volunteer
                </Button>
              </div>
            </nav>

            {/* Mobile Nav */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" className="lg:hidden p-2">
                  <Menu className="w-6 h-6" />
                </Button>
              </SheetTrigger>

              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <div className="flex flex-col space-y-4 mt-8">
                  {navigationItems.map((item) => (
                    <Button
                      key={item.id}
                      variant="ghost"
                      onClick={() => {
                        onScrollToSection(`${item.id}-section`);
                        setIsOpen(false);
                      }}
                      className="justify-start px-4 py-3 rounded-lg font-medium"
                    >
                      {item.label}
                    </Button>
                  ))}

                  <div className="flex flex-col space-y-3 pt-4 border-t">
                    <Button
                      onClick={() => {
                        handleRegisterClick(); // CHANGED: Now redirects to registration page
                        setIsOpen(false);
                      }}
                      className="w-full py-3 bg-linear-to-r from-primary to-purple-600 text-white rounded-lg"
                    >
                      Register Now
                    </Button>

                    <Button
                      onClick={() => {
                        setShowVolunteer(true);
                        setIsOpen(false);
                      }}
                      variant="outline"
                      className="w-full py-3 border-green-600 text-green-600 rounded-lg"
                    >
                      Join as Volunteer
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Volunteer Form Dialog */}
      <Dialog open={showVolunteer} onOpenChange={setShowVolunteer}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-center">🤝 Volunteer Application</DialogTitle>
          </DialogHeader>

          <VolunteerForm
            formData={volunteerFormData}
            formErrors={volunteerFormErrors}
            isSubmitting={isSubmittingVolunteer}
            volunteerRoles={volunteerRoles}
            availabilityOptions={availabilityOptions}
            onChange={handleVolunteerChange}
            onArrayFieldChange={handleVolunteerArrayFieldChange}
            onSubmit={handleVolunteerSubmit}
            onClose={() => setShowVolunteer(false)}
          />
        </DialogContent>
      </Dialog>
    </>
  );
}