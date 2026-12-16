"use client";

import { useState, useEffect } from "react";
import { Send, Loader2, MessageCircle } from "@/components/icons";
import { getLeadAttribution } from "@/lib/attribution";

import { trackContactFormStart, trackContactFormSubmit, trackWhatsAppClick } from "@/lib/gtag";

const DEFAULT_FIELDS = [
  { id: "name", name: "name", label: "Your Name", placeholder: "Full name", required: true, isEnabled: true, displayOrder: 0, type: "text" },
  { id: "phone", name: "phone", label: "Mobile Number", placeholder: "+91 98765 43210", required: true, isEnabled: true, displayOrder: 1, type: "text" },
  { id: "email", name: "email", label: "Email Address", placeholder: "you@example.com", required: false, isEnabled: true, displayOrder: 2, type: "email" },
  { id: "eventType", name: "eventType", label: "Event Type", placeholder: "Select Event", required: true, isEnabled: true, displayOrder: 3, type: "select" },
  { id: "service", name: "service", label: "Service Needed", placeholder: "Select Service", required: false, isEnabled: true, displayOrder: 4, type: "select" },
  { id: "eventDate", name: "eventDate", label: "Event Date", placeholder: "dd-mm-yyyy", required: false, isEnabled: true, displayOrder: 5, type: "date" },
  { id: "guestCount", name: "guestCount", label: "Expected Guests", placeholder: "e.g. 200", required: false, isEnabled: true, displayOrder: 6, type: "number" },
  { id: "message", name: "message", label: "Tell Us More", placeholder: "Any specific venue preferences or special requests...", required: false, isEnabled: true, displayOrder: 7, type: "textarea" }
];

export function PublicForm({
  whatsappNumber = "919810483544",
  availableServices = [],
  settings,
}: {
  whatsappNumber?: string;
  availableServices?: any[];
  settings?: any;
}) {
  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [whatsappHandoffUrl, setWhatsappHandoffUrl] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [eventType, setEventType] = useState("");
  const [serviceNeeded, setServiceNeeded] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [guestCount, setGuestCount] = useState("");
  const [message, setMessage] = useState("");

  // Listen for service selection from Services section
  useEffect(() => {
    const handleServiceSelect = (e: any) => {
      if (e.detail) {
        setServiceNeeded(e.detail);
      }
    };
    window.addEventListener("select-service-enquiry", handleServiceSelect);
    return () => {
      window.removeEventListener("select-service-enquiry", handleServiceSelect);
    };
  }, []);

  // Parse fields configuration
  let activeFields = DEFAULT_FIELDS;
  let dropdownEventTypes = ["Wedding", "Birthday Party", "Engagement", "Corporate Event", "Anniversary", "Other"];
  let dropdownServices = availableServices.map(s => s.title);

  if (settings) {
    try {
      if (settings.fieldsJson) {
        const parsedFields = JSON.parse(settings.fieldsJson);
        if (Array.isArray(parsedFields) && parsedFields.length > 0) {
          activeFields = parsedFields;
        }
      }
      if (settings.eventTypesJson) {
        const parsedEvents = JSON.parse(settings.eventTypesJson);
        if (Array.isArray(parsedEvents) && parsedEvents.length > 0) {
          dropdownEventTypes = parsedEvents;
        }
      }
      if (settings.servicesJson) {
        const parsedServices = JSON.parse(settings.servicesJson);
        if (Array.isArray(parsedServices) && parsedServices.length > 0) {
          dropdownServices = parsedServices;
        }
      }
    } catch (err) {
      console.error("Error parsing Enquiry Form settings", err);
    }
  }

  // Filter and sort active fields
  const visibleFields = activeFields
    .filter((f) => f.isEnabled)
    .sort((a, b) => Number(a.displayOrder) - Number(b.displayOrder));

  const getState = (id: string) => {
    switch (id) {
      case "name": return name;
      case "phone": return phone;
      case "email": return email;
      case "eventType": return eventType;
      case "service": return serviceNeeded;
      case "eventDate": return eventDate;
      case "guestCount": return guestCount;
      case "message": return message;
      default: return "";
    }
  };

  const getSetter = (id: string) => {
    switch (id) {
      case "name": return setName;
      case "phone": return setPhone;
      case "email": return setEmail;
      case "eventType": return setEventType;
      case "service": return setServiceNeeded;
      case "eventDate": return setEventDate;
      case "guestCount": return setGuestCount;
      case "message": return setMessage;
      default: return () => {};
    }
  };

  // Honeypot anti-spam field
  const [honey, setHoney] = useState("");
  const [consent, setConsent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honey) {
      // Silently discard spam bots filling the honeypot
      return;
    }

    // Indian phone number validation: 10 digits, optional +91 prefix
    const cleanPhoneDigits = phone.replace(/[^0-9]/g, "");
    const isValidPhone = cleanPhoneDigits.length === 10 || (cleanPhoneDigits.length === 12 && cleanPhoneDigits.startsWith("91"));
    if (!isValidPhone) {
      setStatusMsg({
        type: "error",
        text: "Please enter a valid 10-digit Indian mobile number.",
      });
      return;
    }

    setLoading(true);
    setStatusMsg(null);

    const attribution = getLeadAttribution();

    const payload = {
      name,
      phone,
      email,
      eventType,
      serviceNeeded,
      eventDate,
      guestCount,
      message,
      consent,
      ...attribution,
    };

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await res.json();

      if (result.success) {
        trackContactFormSubmit(eventType, serviceNeeded, guestCount);
        const cleanPhone = (whatsappNumber || "919810483544").replace(/[^0-9]/g, "");
        const waText = `Hello Verma Caterers! I just submitted an enquiry:
*Name:* ${name}
*Phone:* ${phone}
${email ? "*Email:* " + email + "\n" : ""}*Event:* ${eventType}
${serviceNeeded ? "*Service Needed:* " + serviceNeeded + "\n" : ""}${eventDate ? "*Event Date:* " + eventDate + "\n" : ""}*Expected Guests:* ${guestCount || "Not specified"}
${message ? "*Details:* " + message : ""}`.trim();

        setWhatsappHandoffUrl(`https://wa.me/${cleanPhone}?text=${encodeURIComponent(waText)}`);

        setStatusMsg({
          type: "success",
          text: settings?.successMessage || "Enquiry received. Our team will call you shortly.",
        });
        setName("");
        setPhone("");
        setEmail("");
        setEventType("");
        setServiceNeeded("");
        setEventDate("");
        setGuestCount("");
        setMessage("");
      } else {
        throw new Error(result.error || "Submission failed");
      }
    } catch (err) {
      setStatusMsg({
        type: "success",
        text: "Opening WhatsApp with your enquiry details...",
      });

      const waText = `Hello Verma Caterers! I would like to enquire about your services:
*Name:* ${name}
*Phone:* ${phone}
${email ? "*Email:* " + email + "\n" : ""}*Event:* ${eventType}
${serviceNeeded ? "*Service Needed:* " + serviceNeeded + "\n" : ""}${eventDate ? "*Event Date:* " + eventDate + "\n" : ""}*Expected Guests:* ${guestCount || "Not specified"}
${message ? "*Details:* " + message : ""}`.trim();

      const cleanPhone = (whatsappNumber || "919810483544").replace(/[^0-9]/g, "");
      setTimeout(() => {
        window.open(`https://wa.me/${cleanPhone}?text=${encodeURIComponent(waText)}`, "_blank");
      }, 800);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-xl border border-stone-200 bg-white p-6 sm:p-8 dark:border-stone-800 dark:bg-stone-900">
      <h3 className="text-xl font-semibold tracking-tight text-stone-900 dark:text-white">
        {settings?.formTitle || "Request a quote"}
      </h3>
      <p className="mt-1 mb-6 text-sm text-stone-500 dark:text-stone-400">
        {settings?.formDescription || "Share your event vision with our culinary directors for a custom proposal."}
      </p>

      {statusMsg && (
        <div
          role="status" className={`mb-6 rounded-lg border p-4 text-sm ${statusMsg.type === "success" ? "border-emerald-200 bg-emerald-50 text-emerald-900" : "border-red-200 bg-red-50 text-red-900"}`}
        >
          <p>{statusMsg.text}</p>
          {whatsappHandoffUrl && (
            <div className="mt-3 flex flex-col gap-3 border-t border-emerald-200 pt-3 sm:flex-row sm:items-center sm:justify-between">
              <span className="text-sm">
                Want instant assistance? Chat directly with our catering manager:
              </span>
              <a
                href={whatsappHandoffUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick("enquiry_success_handoff")}
                className="btn-primary h-10 shrink-0"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          )}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {visibleFields.map((field) => {
            const isWide = field.id === "email" || field.id === "message";
            const val = getState(field.id);
            const setter = getSetter(field.id);

            const cleanLabel = field.label.replace(/\s*\*.*$/, "").trim();

            return (
              <div key={field.id} className={isWide ? "sm:col-span-2" : ""}>
                <label htmlFor={`form-field-${field.id}`} className="mb-1.5 block text-sm font-medium text-stone-800 dark:text-stone-200">
                  {cleanLabel} {field.required ? "*" : ""}
                </label>

                {field.type === "textarea" ? (
                  <textarea
                    id={`form-field-${field.id}`}
                    rows={4}
                    required={field.required}
                    value={val}
                    onChange={(e) => setter(e.target.value)}
                    placeholder={field.placeholder || ""}
                    aria-label={field.label}
                    className="field h-auto py-3"
                  />
                ) : field.type === "select" ? (
                  <select
                    id={`form-field-${field.id}`}
                    required={field.required}
                    value={val}
                    onChange={(e) => setter(e.target.value)}
                    aria-label={field.label}
                    className="field"
                  >
                    <option value="">{field.placeholder || "Select Option"}</option>
                    {field.id === "eventType" ? (
                      dropdownEventTypes.map((opt) => (
                        <option key={opt} value={opt} >
                          {opt}
                        </option>
                      ))
                    ) : (
                      dropdownServices.map((opt) => (
                        <option key={opt} value={opt} >
                          {opt}
                        </option>
                      ))
                    )}
                  </select>
                ) : (
                  <input
                    id={`form-field-${field.id}`}
                    type={field.type || "text"}
                    required={field.required}
                    value={val}
                    onChange={(e) => setter(e.target.value)}
                    placeholder={field.placeholder || ""}
                    aria-label={field.label}
                    autoComplete={field.id === "name" ? "name" : field.id === "phone" ? "tel" : field.id === "email" ? "email" : undefined}
                    inputMode={field.id === "phone" ? "tel" : field.id === "guestCount" ? "numeric" : undefined}
                    min={field.id === "eventDate" ? new Date().toISOString().split("T")[0] : undefined}
                    className="field"
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* Honeypot field (hidden from real users) */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="website-url-check">Leave empty</label>
          <input
            id="website-url-check"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honey}
            onChange={(e) => setHoney(e.target.value)}
          />
        </div>

        <label className="flex items-start gap-3 text-xs leading-relaxed text-stone-500">
          <input
            type="checkbox"
            required
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-0.5 h-4 w-4 shrink-0 accent-stone-900"
          />
          <span>
            I consent to Verma Caterers &amp; Events using the details above to respond to my enquiry and contact me by phone, WhatsApp or email, as described in the{" "}
            <a href="/privacy-policy" target="_blank" className="underline underline-offset-2 hover:text-stone-900">Privacy Policy</a>. I can withdraw this consent at any time.
          </span>
        </label>

        <button
          type="submit"
          disabled={loading}
          className="btn-primary h-12 w-full mt-2"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />} Send enquiry
        </button>
      </form>
    </div>
  );
}
