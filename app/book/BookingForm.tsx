"use client";

import { useState } from "react";

const serviceOptions = [
  "Boiler installation or replacement",
  "Boiler servicing",
  "Boiler repair / no heat",
  "Gas safety certificate (CP12)",
  "Plumbing repair",
  "Bathroom installation",
  "Emergency callout",
  "Something else",
];

export default function BookingForm() {
  const [step, setStep] = useState(1);
  const [service, setService] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="text-center py-10">
        <div className="mx-auto h-14 w-14 rounded-full bg-brand-light text-brand flex items-center justify-center text-3xl mb-4">
          ✓
        </div>
        <h2 className="text-2xl font-bold">Booking received</h2>
        <p className="text-muted mt-2 max-w-sm mx-auto">
          We&apos;ll text you to confirm within the hour. Thanks for choosing us — we&apos;ll see you on {date} at {time}.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center gap-2 mb-6 text-xs font-semibold text-muted uppercase tracking-wide">
        <StepPill n={1} active={step >= 1} label="Service" />
        <Divider />
        <StepPill n={2} active={step >= 2} label="Date & time" />
        <Divider />
        <StepPill n={3} active={step >= 3} label="Your details" />
      </div>

      {step === 1 && (
        <div>
          <h2 className="text-2xl font-bold mb-1">What do you need?</h2>
          <p className="text-muted text-sm mb-5">Pick the closest match — we&apos;ll confirm the details.</p>
          <div className="grid gap-2">
            {serviceOptions.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => {
                  setService(opt);
                  setStep(2);
                }}
                className={`text-left rounded-md border px-4 py-3 text-base hover:border-brand hover:bg-brand-light/30 transition-all ${
                  service === opt ? "border-brand bg-brand-light/40" : "border-border"
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 2 && (
        <div>
          <h2 className="text-2xl font-bold mb-1">When works for you?</h2>
          <p className="text-muted text-sm mb-5">
            Selected: <span className="font-semibold text-foreground">{service}</span>
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm font-semibold mb-1.5">Preferred date</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-md border border-border bg-white px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-brand"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1.5">Time slot</label>
              <select
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full rounded-md border border-border bg-white px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-brand"
              >
                <option value="">Pick a time...</option>
                <option>Morning (8am – 12pm)</option>
                <option>Afternoon (12pm – 4pm)</option>
                <option>Late (4pm – 6pm)</option>
              </select>
            </div>
          </div>
          <div className="mt-6 flex gap-3">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="rounded-md border border-border px-5 py-3 font-semibold text-muted hover:text-foreground"
            >
              Back
            </button>
            <button
              type="button"
              disabled={!date || !time}
              onClick={() => setStep(3)}
              className="rounded-md bg-accent hover:bg-accent-dark disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold px-6 py-3"
            >
              Continue
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
          }}
        >
          <h2 className="text-2xl font-bold mb-1">Your details</h2>
          <p className="text-muted text-sm mb-5">We&apos;ll text you to confirm within the hour.</p>
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Full name" name="name" required />
              <Field label="Phone" name="phone" type="tel" required />
            </div>
            <Field label="Email" name="email" type="email" required />
            <Field label="Property address" name="address" required />
            <div>
              <label className="block text-sm font-semibold mb-1.5">Anything else we should know?</label>
              <textarea
                name="notes"
                rows={3}
                placeholder="Age of boiler, access notes, symptoms..."
                className="w-full rounded-md border border-border bg-white px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-brand"
              />
            </div>
          </div>
          <div className="mt-6 flex gap-3">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="rounded-md border border-border px-5 py-3 font-semibold text-muted hover:text-foreground"
            >
              Back
            </button>
            <button
              type="submit"
              className="rounded-md bg-accent hover:bg-accent-dark text-white font-semibold px-6 py-3"
            >
              Confirm booking
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

function StepPill({ n, label, active }: { n: number; label: string; active: boolean }) {
  return (
    <div className={`flex items-center gap-2 ${active ? "text-brand" : "text-muted"}`}>
      <span
        className={`h-6 w-6 rounded-full flex items-center justify-center text-xs ${
          active ? "bg-brand text-white" : "bg-border text-muted"
        }`}
      >
        {n}
      </span>
      <span className="hidden sm:inline">{label}</span>
    </div>
  );
}

function Divider() {
  return <div className="h-px flex-1 bg-border" />;
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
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
        required={required}
        className="w-full rounded-md border border-border bg-white px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-brand"
      />
    </div>
  );
}
