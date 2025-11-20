"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import RegistrationForm, {
  RegistrationFormData,
  FormErrors,
  ProblemStatement,
} from "@/components/forms/RegistrationForm";

export default function RegistrationPage() {
  const router = useRouter();
  const [data, setData] = useState<any>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form state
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

  // Load data from JSON
  useEffect(() => {
    const loadData = async () => {
      const res = await fetch("/data.json");
      const json = await res.json();
      setData(json);
    };
    loadData();
  }, []);

  // Problem statements mapping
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

  // Team member handlers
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

  // Input handlers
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

  // Submit handler - Just handle form submission, Payment redirect is handled in RegistrationForm
 // ✅ Send ALL form data:
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setIsSubmitting(true);
  
  try {
    // Send email with COMPLETE form data
    const response = await fetch("/api/send-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "registration",
        data: formData, // Send the entire formData object
      }),
    });

    const result = await response.json();

    if (!response.ok) {
      console.error("✗ Email error:", result.error);
    } else {
      console.log("✓ Registration email sent:", result.messageId);
      console.log("✓ Full form data sent:", formData); // Debug log
      // NO REDIRECT HERE - Let RegistrationForm handle PayU redirect
    }
  } catch (error) {
    console.error("✗ Submission error:", error);
  } finally {
    setIsSubmitting(false);
  }
};

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p>Loading registration form...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <button
            onClick={() => router.back()}
            className="inline-flex items-center text-sm text-gray-600 hover:text-gray-900 mb-4"
          >
            ← Back to Home
          </button>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Register for Hackathon
          </h1>
          <p className="text-lg text-gray-600">
            Complete your registration and proceed to payment
          </p>
        </div>

        {/* Registration Form */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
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
  );
}