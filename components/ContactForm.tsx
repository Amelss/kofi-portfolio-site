"use client";

import { useState } from "react";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

export default function ContactForm() {
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function validate(): Errors {
    const e: Errors = {};
    if (!values.name.trim()) e.name = "Please add your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      e.email = "Please add a valid email.";
    if (values.message.trim().length < 10)
      e.message = "A little more detail, please (10+ characters).";
    return e;
  }

  function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length === 0) {
      // TODO: wire to an API route or form service (Formspree, Resend, etc.).
      setSent(true);
    }
  }

  if (sent) {
    return (
      <div className="border border-line p-8">
        <h3 className="h3">Thanks — message received.</h3>
        <p className="muted mt-2">
          This is a front-end demo submit. Wire the handler to your form service
          to deliver it for real.
        </p>
      </div>
    );
  }

  const field =
    "mt-2 w-full border border-line bg-transparent px-4 py-3 outline-none focus:border-vermilion";

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6">
      <div>
        <label htmlFor="name" className="eyebrow">
          Name
        </label>
        <input
          id="name"
          className={field}
          value={values.name}
          onChange={(e) => setValues({ ...values, name: e.target.value })}
        />
        {errors.name && <p className="mt-1 text-sm text-vermilion">{errors.name}</p>}
      </div>

      <div>
        <label htmlFor="email" className="eyebrow">
          Email
        </label>
        <input
          id="email"
          type="email"
          className={field}
          value={values.email}
          onChange={(e) => setValues({ ...values, email: e.target.value })}
        />
        {errors.email && (
          <p className="mt-1 text-sm text-vermilion">{errors.email}</p>
        )}
      </div>

      <div>
        <label htmlFor="message" className="eyebrow">
          Project / message
        </label>
        <textarea
          id="message"
          rows={5}
          className={field}
          value={values.message}
          onChange={(e) => setValues({ ...values, message: e.target.value })}
        />
        {errors.message && (
          <p className="mt-1 text-sm text-vermilion">{errors.message}</p>
        )}
      </div>

      <button
        type="submit"
        className="bg-ink px-6 py-3 text-paper transition-colors hover:bg-vermilion"
      >
        Send enquiry <span aria-hidden>→</span>
      </button>
    </form>
  );
}
