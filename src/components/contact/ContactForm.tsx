"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Send } from "lucide-react";
import { demoPortalService } from "@/lib/services/demo-service";
import Card from "@/components/ui/Card";
import FormField, { inputBaseClasses } from "@/components/ui/FormField";
import { Button } from "@/components/ui/Button";
import { DemoNotice } from "@/components/ui/StateViews";

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
}

const subjects = [
  { value: "mobile", label: "Mobile Plans & SIM / eSIM" },
  { value: "broadband", label: "Home Fiber Broadband" },
  { value: "business", label: "Business & Enterprise Solutions" },
  { value: "coverage", label: "Address Feasibility / Coverage" },
  { value: "billing", label: "Billing & Invoices" },
  { value: "technical", label: "Technical Support" },
  { value: "other", label: "General Inquiry" },
];

export default function ContactForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [notice, setNotice] = useState<{
    type: "demo" | "error";
    text: string;
  } | null>(null);

  function validate(): FormErrors {
    const next: FormErrors = {};
    if (fullName.trim().length < 2) {
      next.fullName = "Please enter your full name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (phone.trim() && !/^[+\d\s()-]{7,20}$/.test(phone.trim())) {
      next.phone = "Enter a valid phone number or leave this field blank.";
    }
    if (!subject) {
      next.subject = "Please choose an inquiry category.";
    }
    if (message.trim().length < 15) {
      next.message = "Please provide at least 15 characters so we can help accurately.";
    }
    return next;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setNotice(null);
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const result = await demoPortalService.submitContactInquiry({
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim() || undefined,
        subject,
        message: message.trim(),
      });
      setNotice({
        type: result.accepted ? "demo" : "demo",
        text: result.message,
      });
    } catch {
      setNotice({
        type: "error",
        text: "Could not complete submission check. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Card className="p-6 sm:p-8 lg:p-9">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-navy">Send us an inquiry</h2>
        <p className="mt-1.5 text-sm text-slate-text">
          All fields marked with * are validated client-side before submission.
        </p>
      </div>

      <DemoNotice className="mb-6" title="No Live Mail Backend Connected">
        This contact form validates your input cleanly, but it does not send an
        email or store personal data until <code className="font-mono text-xs bg-amber-100/80 px-1 py-0.5 rounded">POST /api/contact</code> is wired up.
      </DemoNotice>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <FormField
            id="contact-name"
            label="Full Name"
            required
            error={errors.fullName}
          >
            <input
              id="contact-name"
              type="text"
              autoComplete="name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? "contact-name-error" : undefined}
              placeholder="Amina Laurent"
              className={inputBaseClasses}
            />
          </FormField>

          <FormField
            id="contact-phone"
            label="Phone Number"
            hint="Optional · e.g., +230 5000 0000"
            error={errors.phone}
          >
            <input
              id="contact-phone"
              type="tel"
              autoComplete="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "contact-phone-error" : "contact-phone-hint"}
              placeholder="+230 5000 0000"
              className={inputBaseClasses}
            />
          </FormField>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <FormField
            id="contact-email"
            label="Email Address"
            required
            error={errors.email}
          >
            <input
              id="contact-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "contact-email-error" : undefined}
              placeholder="name@company.example"
              className={inputBaseClasses}
            />
          </FormField>

          <FormField
            id="contact-subject"
            label="Topic"
            required
            error={errors.subject}
          >
            <select
              id="contact-subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={errors.subject ? "contact-subject-error" : undefined}
              className={inputBaseClasses}
            >
              <option value="">Select a topic...</option>
              {subjects.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </FormField>
        </div>

        <FormField
          id="contact-message"
          label="Message"
          required
          hint="Include your district or plan of interest if applicable."
          error={errors.message}
        >
          <textarea
            id="contact-message"
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "contact-message-error" : "contact-message-hint"}
            placeholder="Tell us how we can help..."
            className={`${inputBaseClasses} resize-y py-3`}
          />
        </FormField>

        {notice && (
          <div
            role="status"
            className={`rounded-xl border px-4 py-3.5 text-sm flex items-start gap-3 ${
              notice.type === "error"
                ? "border-red-200 bg-error-soft text-red-900"
                : "border-teal/40 bg-teal-soft text-navy"
            }`}
          >
            {notice.type === "error" ? (
              <AlertCircle className="h-4 w-4 text-error shrink-0 mt-0.5" aria-hidden="true" />
            ) : (
              <CheckCircle2 className="h-4 w-4 text-teal-dark shrink-0 mt-0.5" aria-hidden="true" />
            )}
            <p className="leading-relaxed">{notice.text}</p>
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
          <Button type="submit" variant="primary" size="lg" disabled={submitting}>
            <Send className="h-4 w-4" aria-hidden="true" />
            {submitting ? "Validating..." : "Validate & Submit Inquiry"}
          </Button>
          <button
            type="button"
            onClick={() => {
              setFullName("");
              setEmail("");
              setPhone("");
              setSubject("");
              setMessage("");
              setErrors({});
              setNotice(null);
            }}
            className="text-sm font-medium text-slate-text hover:text-navy transition-colors cursor-pointer"
          >
            Clear form
          </button>
        </div>
      </form>
    </Card>
  );
}
