"use client";

import { useState } from "react";

type ContactStatus = "idle" | "sending" | "sent" | "error";

const contactWorkerUrl = process.env.NEXT_PUBLIC_CONTACT_WORKER_URL ?? "";

export function ContactForm() {
  const [status, setStatus] = useState<ContactStatus>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setMessage("");

    if (!contactWorkerUrl) {
      setStatus("error");
      setMessage("Add NEXT_PUBLIC_CONTACT_WORKER_URL to .env.local.");
      return;
    }

    const formData = new FormData(event.currentTarget);
    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      message: String(formData.get("message") ?? ""),
      source: window.location.href,
    };

    try {
      const response = await fetch(contactWorkerUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Contact request failed.");
      }

      event.currentTarget.reset();
      setStatus("sent");
      setMessage("Message sent.");
    } catch {
      setStatus("error");
      setMessage("Message could not be sent.");
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label className="field">
          <span>Name</span>
          <input name="name" type="text" autoComplete="name" required />
        </label>

        <label className="field">
          <span>Email</span>
          <input name="email" type="email" autoComplete="email" required />
        </label>
      </div>

      <label className="field">
        <span>Phone</span>
        <input name="phone" type="tel" autoComplete="tel" />
      </label>

      <label className="field">
        <span>Message</span>
        <textarea name="message" rows={7} required />
      </label>

      <button className="button button--primary" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending..." : "Send message"}
      </button>

      {message ? <p className="form-message">{message}</p> : null}
    </form>
  );
}
