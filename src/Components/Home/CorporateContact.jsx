"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser";
import { toast } from "react-toastify";
import Icon from "@/Components/corporate/Icon";
import Reveal from "@/Components/corporate/Reveal";
import { Eyebrow } from "@/Components/corporate/SectionHeading";
import { WaveToDark } from "@/Components/corporate/SectionWave";
import { COMPANY, CONTACT_INTENTS, CONTACT_PREFS, CONTACT_TRUST } from "@/lib/site-data";

const EMAILJS_SERVICE = "service_axxh0ra";
const EMAILJS_TEMPLATE = "template_8ndb5nt";
const EMAILJS_PUBLIC_KEY = "_zjpymKLLxbKMaBVW";

export default function CorporateContact() {
  const [form, setForm] = useState({
    intent: "",
    name: "",
    email: "",
    phone: "",
    contactPref: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.intent) next.intent = true;
    if (!form.name.trim()) next.name = true;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = true;
    if (!form.phone.trim()) next.phone = true;
    if (!form.contactPref) next.contactPref = true;
    setErrors(next);
    if (Object.keys(next).length) return;

    setStatus("sending");
    emailjs
      .send(
        EMAILJS_SERVICE,
        EMAILJS_TEMPLATE,
        {
          name: form.name,
          email: form.email,
          phone: form.phone,
          intent: form.intent,
          contactPref: form.contactPref,
          message: form.message,
        },
        EMAILJS_PUBLIC_KEY,
      )
      .then(() => {
        setForm({ intent: "", name: "", email: "", phone: "", contactPref: "", message: "" });
        setStatus("idle");
        toast.success("We'll be in touch within 24 hours.");
      })
      .catch((err) => {
        console.error(err);
        setStatus("idle");
        toast.error(`Could not send. Try again or email ${COMPANY.email}`);
      });
  };

  return (
    <>
    <section
      id="contact"
      className="section-light merge-wave-top pt-[calc(var(--wave-h)+1.75rem)] pb-0 sm:pt-[calc(var(--wave-h)+2rem)]"
    >
      <div className="mx-auto max-w-7xl px-5 pb-8 sm:px-8 sm:pb-10">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-start lg:gap-10">
        <Reveal>
          <Eyebrow>Contact</Eyebrow>
          <h2 className="mt-3 text-3xl font-bold text-[#1e1b4b] sm:text-4xl">
            Start Your AI Journey in <span className="text-gradient">10 Seconds</span>
          </h2>
          <p className="mt-3 text-sm text-[#526079]">Fill in the details and we&apos;ll respond shortly.</p>

          <div className="card mt-6 p-5 sm:p-6">
            <h3 className="font-bold">Contact Info</h3>
            <ul className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
              <li className="flex gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#9333ea]/10 text-[#9333EA]">
                  <Icon name="mail" className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="font-semibold text-[#1e1b4b]">Email</p>
                  <a href={`mailto:${COMPANY.email}`} className="text-[#526079] hover:text-[#9333ea]">
                    {COMPANY.email}
                  </a>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#9333ea]/10 text-[#9333EA]">
                  <Icon name="phone" className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="font-semibold text-[#1e1b4b]">Phone</p>
                  <a href={COMPANY.phoneHref} className="text-[#526079] hover:text-[#9333ea]">
                    {COMPANY.phone}
                  </a>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#9333ea]/10 text-[#9333EA]">
                  <Icon name="clock" className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="font-semibold text-[#1e1b4b]">Business Hours</p>
                  <p className="text-[#526079]">{COMPANY.hours}</p>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#9333ea]/10 text-[#9333EA]">
                  <Icon name="globe" className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="font-semibold text-[#1e1b4b]">Website</p>
                  <a
                    href={COMPANY.websiteHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#526079] hover:text-[#9333ea]"
                  >
                    {COMPANY.website}
                  </a>
                </div>
              </li>
            </ul>
          </div>

          <ul className="mt-4 grid grid-cols-2 gap-3">
            {CONTACT_TRUST.slice(0, 4).map((item) => (
              <li key={item.title} className="card p-4 text-sm">
                <p className="font-bold text-[#1e1b4b]">{item.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-[#526079]">{item.body}</p>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={80}>
          <form onSubmit={handleSubmit} className="card p-5 sm:p-6 lg:p-7">
                <label className="mb-2 block text-sm font-semibold">What are you looking for? *</label>
                <div className="flex flex-wrap gap-2">
                  {CONTACT_INTENTS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setForm((f) => ({ ...f, intent: opt }))}
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                        form.intent === opt ? "btn-primary" : "border border-[#DCE6F5] bg-white"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                {errors.intent ? <p className="mt-1 text-xs text-red-600">Required</p> : null}

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <input className="input-field" placeholder="Your Name *" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
                  <input className="input-field" type="email" placeholder="Email *" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} />
                  <input className="input-field sm:col-span-2" type="tel" placeholder="Phone *" value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} />
                </div>

                <label className="mb-2 mt-5 block text-sm font-semibold">Preferred Contact *</label>
                <div className="grid grid-cols-1 gap-2 min-[420px]:grid-cols-3">
                  {CONTACT_PREFS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setForm((f) => ({ ...f, contactPref: opt }))}
                      className={`rounded-lg py-2 text-xs font-semibold ${
                        form.contactPref === opt ? "btn-primary" : "border border-[#DCE6F5]"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>

                <textarea
                  className="input-field mt-5 min-h-[88px] resize-y"
                  placeholder="Your message (optional)"
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                />

                <button type="submit" disabled={status === "sending"} className="btn-primary mt-5 w-full py-3 text-sm disabled:opacity-70">
                  {status === "sending" ? "Sending…" : "Send Enquiry"}
                </button>
          </form>
        </Reveal>
        </div>
      </div>
      <div className="h-4 sm:h-5" aria-hidden="true" />
      <WaveToDark />
    </section>
    </>
  );
}