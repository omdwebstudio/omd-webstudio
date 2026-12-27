"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Send } from "lucide-react";
import { services } from "@/data/services";

interface ContactFormProps {
  defaultService?: string;
}

const BUDGET_OPTIONS = [
  "Prefer to discuss",
  "Under ₹25,000",
  "₹25,000 – ₹60,000",
  "₹60,000 – ₹1,50,000",
  "₹1,50,000+",
  "International / USD equivalent",
];

export function ContactForm({ defaultService = "" }: ContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [service, setService] = useState(defaultService);
  const [budget, setBudget] = useState("");
  const [description, setDescription] = useState("");
  const [companyWebsite, setCompanyWebsite] = useState(""); // honeypot
  const renderedAtRef = useRef<number>(0);

  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    renderedAtRef.current = Date.now();
  }, []);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          businessName,
          service,
          budget,
          description,
          companyWebsite,
          renderedAt: renderedAtRef.current,
        }),
      });

      const data = (await response.json()) as {
        ok: boolean;
        message: string;
      };

      if (!response.ok || !data.ok) {
        setStatus("error");
        setFeedback(
          data.message || "Unable to submit your enquiry at this time."
        );
        return;
      }

      setStatus("success");
      setFeedback(data.message);
      setName("");
      setEmail("");
      setBusinessName("");
      setService("");
      setBudget("");
      setDescription("");
    } catch {
      setStatus("error");
      setFeedback(
        "A network error occurred while sending your enquiry. Please try again."
      );
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 border border-ivory/15 bg-graphite/35 p-8 sm:p-10"
      noValidate
    >
      {/* Honeypot field hidden from human users */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="companyWebsite">Company Website</label>
        <input
          id="companyWebsite"
          name="companyWebsite"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={companyWebsite}
          onChange={(e) => setCompanyWebsite(e.target.value)}
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block font-mono text-xs uppercase tracking-[0.16em] text-ivory/90"
          >
            Name <span className="text-champagne">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="mt-2.5 w-full border border-ivory/20 bg-ink px-4 py-3 text-sm text-ivory placeholder:text-soft-grey/50 focus:border-champagne focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block font-mono text-xs uppercase tracking-[0.16em] text-ivory/90"
          >
            Email <span className="text-champagne">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="mt-2.5 w-full border border-ivory/20 bg-ink px-4 py-3 text-sm text-ivory placeholder:text-soft-grey/50 focus:border-champagne focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-business"
            className="block font-mono text-xs uppercase tracking-[0.16em] text-ivory/90"
          >
            Business Name{" "}
            <span className="text-soft-grey/70">(Optional)</span>
          </label>
          <input
            id="contact-business"
            name="businessName"
            type="text"
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            placeholder="Your company or brand"
            className="mt-2.5 w-full border border-ivory/20 bg-ink px-4 py-3 text-sm text-ivory placeholder:text-soft-grey/50 focus:border-champagne focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-service"
            className="block font-mono text-xs uppercase tracking-[0.16em] text-ivory/90"
          >
            Service Required <span className="text-champagne">*</span>
          </label>
          <select
            id="contact-service"
            name="service"
            required
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="mt-2.5 w-full border border-ivory/20 bg-ink px-4 py-3 text-sm text-ivory focus:border-champagne focus:outline-none"
          >
            <option value="">Select a service</option>
            {services.map((item) => (
              <option key={item.slug} value={item.title}>
                {item.title}
              </option>
            ))}
            <option value="General Enquiry">General Enquiry</option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-budget"
          className="block font-mono text-xs uppercase tracking-[0.16em] text-ivory/90"
        >
          Approximate Budget{" "}
          <span className="text-soft-grey/70">(Optional)</span>
        </label>
        <select
          id="contact-budget"
          name="budget"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
          className="mt-2.5 w-full border border-ivory/20 bg-ink px-4 py-3 text-sm text-ivory focus:border-champagne focus:outline-none"
        >
          <option value="">Select an approximate range</option>
          {BUDGET_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="contact-description"
          className="block font-mono text-xs uppercase tracking-[0.16em] text-ivory/90"
        >
          Project Description <span className="text-champagne">*</span>
        </label>
        <textarea
          id="contact-description"
          name="description"
          rows={5}
          required
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Tell us about your business, what you are looking to build or improve, and your preferred timeline."
          className="mt-2.5 w-full border border-ivory/20 bg-ink px-4 py-3 text-sm text-ivory placeholder:text-soft-grey/50 focus:border-champagne focus:outline-none"
        />
      </div>

      {status === "success" && (
        <div
          role="status"
          className="flex items-start gap-3 border border-champagne/50 bg-champagne/10 p-4 text-sm text-ivory"
        >
          <CheckCircle2
            className="mt-0.5 h-5 w-5 shrink-0 text-champagne"
            aria-hidden="true"
          />
          <p>{feedback}</p>
        </div>
      )}

      {status === "error" && (
        <div
          role="alert"
          className="flex items-start gap-3 border border-red-400/40 bg-red-950/30 p-4 text-sm text-ivory"
        >
          <AlertCircle
            className="mt-0.5 h-5 w-5 shrink-0 text-red-300"
            aria-hidden="true"
          />
          <p>{feedback}</p>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex w-full items-center justify-center gap-2.5 border border-champagne bg-champagne px-7 py-4 text-sm font-semibold tracking-wide text-ink transition-colors hover:bg-ivory disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        <span>
          {status === "submitting" ? "Sending Enquiry..." : "Send Project Enquiry"}
        </span>
        <Send className="h-4 w-4" aria-hidden="true" />
      </button>
    </form>
  );
}
