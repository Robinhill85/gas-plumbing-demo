"use client";

import { useState } from "react";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="rounded-lg bg-brand-light border border-brand/20 p-6 text-center">
        <div className="text-3xl mb-2">✅</div>
        <div className="font-bold text-brand text-lg">Message received</div>
        <p className="text-sm text-muted mt-1">We&apos;ll be in touch within one working hour.</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="space-y-4"
    >
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Your name" name="name" placeholder="Jane Smith" required />
        <Field label="Phone" name="phone" type="tel" placeholder="07700 900123" required />
      </div>
      <Field label="Email" name="email" type="email" placeholder="jane@example.com" required />
      <div>
        <label className="block text-sm font-semibold mb-1.5">How can we help?</label>
        <textarea
          name="message"
          rows={5}
          required
          placeholder="Brief description of the job or issue..."
          className="w-full rounded-md border border-border bg-white px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent"
        />
      </div>
      <button
        type="submit"
        className="w-full sm:w-auto inline-flex items-center justify-center rounded-md bg-accent hover:bg-accent-dark text-white font-semibold px-6 py-3.5 transition-colors"
      >
        Send message
      </button>
      <p className="text-xs text-muted">By submitting you agree to be contacted about your enquiry. We never share your details.</p>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-semibold mb-1.5">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-md border border-border bg-white px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent"
      />
    </div>
  );
}
