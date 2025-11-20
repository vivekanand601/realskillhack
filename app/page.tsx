"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

// SECTIONS
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import MentorsSection from "@/components/sections/MentorsSection";
import TimelineSection from "@/components/sections/TimelineSection";
import PrizesSection from "@/components/sections/PrizesSection";
import SponsorsSection from "@/components/sections/SponsorsSection";
import ProblemsSection from "@/components/sections/ProblemsSection";
import GallerySection from "@/components/sections/GallerySection";
import FaqSection from "@/components/sections/FaqSection";
import RegisterCTASection from "@/components/sections/RegisterCTA";

// FORMS
import RegistrationForm, {
  RegistrationFormData,
  FormErrors,
  ProblemStatement,
} from "@/components/forms/RegistrationForm";

import VolunteerForm, {
  VolunteerFormData,
  VolunteerFormErrors,
} from "@/components/forms/VolunteerForm";

import PartnerForm, {
  PartnerFormData,
  PartnerFormErrors,
} from "@/components/forms/PartnerForm";

export default function Page() {
  // -----------------------------------------------
  // LOAD JSON FROM PUBLIC FOLDER
  // -----------------------------------------------
   const router = useRouter();
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    const loadData = async () => {
      const res = await fetch("/data.json");
      const json = await res.json();
      setData(json);
    };
    loadData();
  }, []);

  // ------------------------------------------
  // POPUP STATES
  // ------------------------------------------
  const [showRegistrationForm, setShowRegistrationForm] = useState(false);
  const [showVolunteerForm, setShowVolunteerForm] = useState(false);
  const [showPartnerForm, setShowPartnerForm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // ------------------------------------------
  // REGISTRATION FORM STATE
  // ------------------------------------------
  const [formData, setFormData] = useState<RegistrationFormData>({
    fullName: "",
    email: "",
    phone: "",
    age: "",
    gender: "",
    occupation: "",
    github: "",
    linkedin: "",
    portfolio: "",
    participationType: "",
    teamName: "",
    teamMembers: [""],
    problemStatement: "",
    techStack: [],
    skills: [],
    projectInterest: "",
    source: "",
    expectations: "",
    agreeToTerms: false,
    subscribeUpdates: false,
  });

  const [formErrors, setFormErrors] = useState<FormErrors>({});

  // ------------------------------------------
  // VOLUNTEER FORM STATE
  // ------------------------------------------
  const [volunteerForm, setVolunteerForm] = useState<VolunteerFormData>({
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
    agreeToTerms: false,
  });

  const [volunteerFormErrors, setVolunteerFormErrors] =
    useState<VolunteerFormErrors>({});

  // ------------------------------------------
  // PARTNER FORM STATE
  // ------------------------------------------
  const [partnerForm, setPartnerForm] = useState<PartnerFormData>({
    organizationName: "",
    organizationType: "",
    website: "",
    industry: "",
    companySize: "",
    contactName: "",
    contactEmail: "",
    contactPhone: "",
    contactPosition: "",
    partnershipType: [],
    budgetRange: "",
    sponsorshipTier: "",
    expectations: "",
    previousSponsorship: "",
    marketingAssets: "",
    specificRequests: "",
    agreeToTerms: false,
  });

  const [partnerFormErrors, setPartnerFormErrors] =
    useState<PartnerFormErrors>({});

  if (!data) return <p className="p-6">Loading...</p>;

  // ------------------------------------------------------
  // PROBLEM STATEMENT MAPPING
  // ------------------------------------------------------
  const rawStatements = data?.problemStatements?.statements ?? [];
  const problemStatements: ProblemStatement[] = rawStatements.map(
    (p: any, idx: number) => ({
      id: `${p.sector?.toLowerCase().replace(/\s+/g, "-")}-${idx + 1}`,
      sector: p.sector ?? "General",
      icon: p.icon ?? "💡",
      title: p.sector ?? p.title,
      description: (p.prompt ?? "").slice(0, 110) + "...",
      prompt: p.prompt ?? "",
      challenges: p.challenges ?? [],
      skills: p.skills ?? [],
    })
  );

  // ------------------------------------------------------
  // TEAM MEMBER HANDLERS
  // ------------------------------------------------------
  const handleTeamMemberChange = (index: number, value: string) => {
    setFormData((prev) => {
      const updated = [...prev.teamMembers];
      updated[index] = value;
      return { ...prev, teamMembers: updated };
    });
  };

  const handleAddTeamMember = () => {
    if (formData.teamMembers.length < 4) {
      setFormData((prev) => ({
        ...prev,
        teamMembers: [...prev.teamMembers, ""],
      }));
    }
  };

  const handleRemoveTeamMember = (index: number) => {
    if (formData.teamMembers.length > 1) {
      setFormData((prev) => ({
        ...prev,
        teamMembers: prev.teamMembers.filter((_, i) => i !== index),
      }));
    }
  };

  // ------------------------------------------------------
  // INPUT HANDLERS
  // ------------------------------------------------------
  const handleChange = (e: any) => {
    const { name, type, value, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };


  const handleArrayFieldChange = (
    field: keyof RegistrationFormData,
    value: string
  ) => {
    setFormData((prev) => {
      const fieldValue = prev[field];
      if (Array.isArray(fieldValue)) {
        return {
          ...prev,
          [field]: fieldValue.includes(value)
            ? fieldValue.filter((v: string) => v !== value)
            : [...fieldValue, value],
        };
      }
      return prev;
    });
  };

  // ------------------------------------------------------
  // VOLUNTEER HANDLERS
  // ------------------------------------------------------
  const handleVolunteerChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, type } = e.target;
    const value =
      type === "checkbox"
        ? (e.target as HTMLInputElement).checked
        : e.target.value;

    setVolunteerForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleVolunteerArrayFieldChange = (
    field: keyof VolunteerFormData,
    value: string
  ) => {
    setVolunteerForm((prev) => {
      const fieldValue = prev[field];
      if (Array.isArray(fieldValue)) {
        return {
          ...prev,
          [field]: fieldValue.includes(value)
            ? fieldValue.filter((v: string) => v !== value)
            : [...fieldValue, value],
        };
      }
      return prev;
    });
  };

  // ------------------------------------------------------
  // PARTNER HANDLERS
  // ------------------------------------------------------
  const handlePartnerChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, type } = e.target;
    const value =
      type === "checkbox"
        ? (e.target as HTMLInputElement).checked
        : e.target.value;

    setPartnerForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlePartnerArrayFieldChange = (
    field: keyof PartnerFormData,
    value: string
  ) => {
    setPartnerForm((prev) => {
      const fieldValue = prev[field];
      if (Array.isArray(fieldValue)) {
        return {
          ...prev,
          [field]: fieldValue.includes(value)
            ? fieldValue.filter((v: string) => v !== value)
            : [...fieldValue, value],
        };
      }
      return prev;
    });
  };

  // ------------------------------------------------------
  // SUBMIT HANDLERS
  // ------------------------------------------------------
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Send email
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "registration",
          data: {
            fullName: formData.fullName,
            email: formData.email,
            phone: formData.phone,
            participationType: formData.participationType,
            teamName: formData.teamName,
            problemStatement: formData.problemStatement,
          },
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        console.error("✗ Email error:", result.error);
      } else {
        console.log("✓ Registration email sent:", result.messageId);
      }
    } catch (error) {
      console.error("✗ Submission error:", error);
    } finally {
      setShowRegistrationForm(false);
      setIsSubmitting(false);
    }
  };

  const handleVolunteerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Send email
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "volunteer",
          data: {
            fullName: volunteerForm.fullName,
            email: volunteerForm.email,
            phone: volunteerForm.phone,
            volunteerRole: volunteerForm.volunteerRole,
            availability: volunteerForm.availability,
          },
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        console.error("✗ Email error:", result.error);
      } else {
        console.log("✓ Volunteer email sent:", result.messageId);
      }
    } catch (error) {
      console.error("✗ Submission error:", error);
    } finally {
      setShowVolunteerForm(false);
      setIsSubmitting(false);
    }
  };

  const handlePartnerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Send email
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "partner",
          data: {
            organizationName: partnerForm.organizationName,
            contactEmail: partnerForm.contactEmail,
            contactPhone: partnerForm.contactPhone,
            organizationType: partnerForm.organizationType,
            partnershipType: partnerForm.partnershipType,
          },
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        console.error("✗ Email error:", result.error);
      } else {
        console.log("✓ Partner email sent:", result.messageId);
      }
    } catch (error) {
      console.error("✗ Submission error:", error);
    } finally {
      setShowPartnerForm(false);
      setIsSubmitting(false);
    }
  };

  // ============================================================
  //  PAGE RENDER
  // ============================================================
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* POPUPS */}
      {/* Registration */}
      {showRegistrationForm && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-xl">
            <div className="sticky top-0 bg-white border-b px-6 py-4 flex justify-between items-center">
              <h2 className="text-2xl font-bold">Register for Hackathon</h2>
              <button
                onClick={() => setShowRegistrationForm(false)}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                ✖
              </button>
            </div>

            <div className="p-6">
              <RegistrationForm
                formData={formData}
                formErrors={formErrors}
                isSubmitting={isSubmitting}
                problemStatements={problemStatements}
                techStackOptions={data.formOptions.techStackOptions}
                skillOptions={data.formOptions.skillOptions}
                onChange={handleChange}
                onArrayFieldChange={handleArrayFieldChange}
                onTeamMemberChange={handleTeamMemberChange}
                onAddTeamMember={handleAddTeamMember}
                onRemoveTeamMember={handleRemoveTeamMember}
                onSubmit={handleSubmit}
              />
            </div>
          </div>
        </div>
      )}

      {/* Volunteer */}
      {showVolunteerForm && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-xl">
            <div className="sticky top-0 bg-white border-b px-6 py-4 flex justify-between items-center">
              <h2 className="text-2xl font-bold">Join as Volunteer</h2>
              <button
                onClick={() => setShowVolunteerForm(false)}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                ✖
              </button>
            </div>

            <div className="p-6">
              <VolunteerForm
                formData={volunteerForm}
                formErrors={volunteerFormErrors}
                isSubmitting={isSubmitting}
                volunteerRoles={data.formOptions.volunteerRoles}
                availabilityOptions={data.formOptions.availabilityOptions}
                onChange={handleVolunteerChange}
                onArrayFieldChange={handleVolunteerArrayFieldChange}
                onSubmit={handleVolunteerSubmit}
              />
            </div>
          </div>
        </div>
      )}

      {/* Partner */}
      {showPartnerForm && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-xl">
            <div className="sticky top-0 bg-white border-b px-6 py-4 flex justify-between items-center">
              <h2 className="text-2xl font-bold">Become a Partner</h2>
              <button
                onClick={() => setShowPartnerForm(false)}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                ✖
              </button>
            </div>

            <div className="p-6">
              <PartnerForm
                formData={partnerForm}
                formErrors={partnerFormErrors}
                isSubmitting={isSubmitting}
                partnershipTypes={data.formOptions.partnershipTypes}
                organizationTypes={data.formOptions.organizationTypes}
                onChange={handlePartnerChange}
                onArrayFieldChange={handlePartnerArrayFieldChange}
                onSubmit={handlePartnerSubmit}
                onClose={() => setShowPartnerForm(false)}
              />
            </div>
          </div>
        </div>
      )}

      {/* MAIN SECTIONS */}
      <main className="flex-1 flex flex-col gap-20 lg:gap-32 py-8 lg:py-12">
        <HeroSection
          hero={data.hero}
          onRegister={() => router.push("/registration")} // Change this
          onPartner={() => setShowPartnerForm(true)}
        />
        <AboutSection about={data.about} />

        <MentorsSection
          mentors={data.mentors.mentorsList}
          description={data.mentors.description}
          onRegister={() => setShowRegistrationForm(true)}
          onPartner={() => setShowPartnerForm(true)}
        />

        <TimelineSection events={data.timeline.events} />

        <PrizesSection prizes={data.prizes} />

        <SponsorsSection
          sponsors={data.sponsors.sponsorsList}
          partners={data.sponsors.partners}
          cta={data.sponsors.cta}
          onPartner={() => setShowPartnerForm(true)}
        />

        <ProblemsSection
          problemStatements={problemStatements}
          onRegister={() => setShowRegistrationForm(true)}
        />

        <GallerySection />

        <FaqSection faqItems={data.faqs.items} />

        <RegisterCTASection
          registerInfo={data.register}
          onRegister={() => setShowRegistrationForm(true)}
          onVolunteer={() => setShowVolunteerForm(true)}
        />
      </main>
    </div>
  );
}
