import React, { useState, useEffect } from "react";
import { Send, Check } from "lucide-react";

const subjects = [
  "General Inquiry",
  "Order Status",
  "Product Feedback",
  "Bulk Order",
  "Complaint",
  "Other",
];

/* ── Main Page ── */
export default function ContactPage() {
  const [mounted, setMounted] = useState(false);
  const [form, setForm] = useState({ fullName: "", email: "", phone: "", subject: "", message: "" });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [focused, setFocused] = useState("");

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 60);
    return () => clearTimeout(t);
  }, []);

  const validate = () => {
    const e = {};
    if (!form.fullName.trim()) e.fullName = "Full name is required.";
    if (!form.email.trim()) e.email = "Email is required.";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email.";
    if (!form.subject) e.subject = "Please select a subject.";
    if (!form.message.trim()) e.message = "Message is required.";
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setSending(true);
    await new Promise((r) => setTimeout(r, 1400)); // simulate network
    setSending(false);
    setSubmitted(true);
  };

  const inputClass = (name) =>
    `w-full px-3 py-2.5 rounded-md border text-sm text-gray-800 placeholder-gray-400 outline-none bg-white transition-all duration-200
    ${errors[name] ? "border-red-400 ring-2 ring-red-100" : focused === name ? "border-yellow-400 ring-2 ring-yellow-100" : "border-gray-300 hover:border-yellow-300"}`;

  return (
    <div className="min-h-screen bg-[#f5f5f5] overflow-x-hidden mt-6  pb-20">

      {/* ── HEADER ── */}
      <div className={`text-center pt-20 pb-8 px-4 header-block ${mounted ? "header-block-in" : ""}`}>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight mb-3">
          Contact Us
        </h1>
        <p className="text-sm text-gray-500 max-w-md mx-auto leading-relaxed">
          We'd love to hear from you! Reach out for any questions, orders, or
          feedback about our{" "}
          <span className="text-yellow-600 font-semibold">homemade delicacies</span>.
        </p>
      </div>

      {/* ── CARD ── */}
      <div className={`max-w-2xl mx-auto px-4 card-block ${mounted ? "card-block-in" : ""}`}>
        <div className="bg-white rounded-2xl shadow-lg px-8 py-9">

          {submitted ? (
            /* ── SUCCESS ── */
            <div className="text-center py-8 success-in">
              <div className="w-20 h-20 mx-auto mb-5 relative">
                <div className="w-20 h-20 bg-yellow-400 rounded-full flex items-center justify-center success-circle">
                  <Check size={36} strokeWidth={3} className="text-white" />
                </div>
                {/* Rings */}
                <div className="absolute inset-0 rounded-full border-4 border-yellow-300 ring-ping" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Message Sent! 🎉</h2>
              <p className="text-gray-500 text-sm mb-8 max-w-xs mx-auto">
                Thank you for reaching out. We'll get back to you within 24 hours.
              </p>
              <button
                onClick={() => { setSubmitted(false); setForm({ fullName: "", email: "", phone: "", subject: "", message: "" }); }}
                className="w-full bg-yellow-400 hover:bg-yellow-500 active:scale-[0.98] text-white font-bold py-3.5 rounded-xl transition-all duration-200"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <>
              <h2 className="text-xl font-bold text-gray-800 mb-7">Send us a Message</h2>
              <form onSubmit={handleSubmit} noValidate className="space-y-5">

                {/* Row 1 */}
                <div className={`grid grid-cols-1 sm:grid-cols-2 gap-5 field-row ${mounted ? "field-row-in" : ""}`} style={{ transitionDelay: "0.15s" }}>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-semibold text-gray-700">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      name="fullName" type="text" placeholder="Your full name"
                      value={form.fullName} onChange={handleChange}
                      onFocus={() => setFocused("fullName")} onBlur={() => setFocused("")}
                      className={inputClass("fullName")}
                    />
                    {errors.fullName && <p className="text-xs text-red-500 error-in">{errors.fullName}</p>}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-semibold text-gray-700">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      name="email" type="email" placeholder="your.email@example.com"
                      value={form.email} onChange={handleChange}
                      onFocus={() => setFocused("email")} onBlur={() => setFocused("")}
                      className={inputClass("email")}
                    />
                    {errors.email && <p className="text-xs text-red-500 error-in">{errors.email}</p>}
                  </div>
                </div>

                {/* Row 2 */}
                <div className={`grid grid-cols-1 sm:grid-cols-2 gap-5 field-row ${mounted ? "field-row-in" : ""}`} style={{ transitionDelay: "0.25s" }}>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-semibold text-gray-700">Phone Number</label>
                    <input
                      name="phone" type="tel" placeholder="+91 96633 19897"
                      value={form.phone} onChange={handleChange}
                      onFocus={() => setFocused("phone")} onBlur={() => setFocused("")}
                      className={inputClass("phone")}
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-semibold text-gray-700">
                      Subject <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <select
                        name="subject"
                        value={form.subject}
                        onChange={handleChange}
                        onFocus={() => setFocused("subject")}
                        onBlur={() => setFocused("")}
                        className={`w-full appearance-none px-3 py-2.5 pr-9 rounded-md border text-sm bg-white outline-none cursor-pointer transition-all duration-200
                          ${errors.subject ? "border-red-400 ring-2 ring-red-100" : focused === "subject" ? "border-yellow-400 ring-2 ring-yellow-100" : "border-gray-300 hover:border-yellow-300"}
                          ${!form.subject ? "text-gray-400" : "text-gray-800"}`}
                      >
                        <option value="" disabled>Select a subject</option>
                        {subjects.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                      <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                      </span>
                    </div>
                    {errors.subject && <p className="text-xs text-red-500 error-in">{errors.subject}</p>}
                  </div>
                </div>

                {/* Message */}
                <div className={`flex flex-col gap-1.5 field-row ${mounted ? "field-row-in" : ""}`} style={{ transitionDelay: "0.35s" }}>
                  <label className="text-sm font-semibold text-gray-700">
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    name="message" rows={7} placeholder="Tell us how we can help you..."
                    value={form.message} onChange={handleChange}
                    onFocus={() => setFocused("message")} onBlur={() => setFocused("")}
                    className={`${inputClass("message")} resize-y min-h-[140px]`}
                  />
                  {errors.message && <p className="text-xs text-red-500 error-in">{errors.message}</p>}
                </div>

                {/* Submit */}
                <div className={`field-row ${mounted ? "field-row-in" : ""}`} style={{ transitionDelay: "0.45s" }}>
                  <button
                    type="submit"
                    id="send-message-btn"
                    disabled={sending}
                    className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold text-white text-base transition-all duration-300
                      ${sending ? "bg-yellow-300 cursor-not-allowed" : "bg-yellow-400 hover:bg-yellow-500 hover:shadow-lg hover:shadow-yellow-200 active:scale-[0.98]"}
                    `}
                  >
                    {sending ? (
                      <>
                        <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send size={18} />
                        Send Message
                      </>
                    )}
                  </button>
                </div>

              </form>
            </>
          )}
        </div>
      </div>

      {/* ── ANIMATIONS ── */}
      <style>{`
        /* Header slide-down */
        .header-block { opacity: 0; transform: translateY(-28px); transition: opacity 0.6s ease, transform 0.6s cubic-bezier(0.22,1,0.36,1); }
        .header-block-in { opacity: 1; transform: translateY(0); }

        /* Card rise */
        .card-block { opacity: 0; transform: translateY(40px) scale(0.97); transition: opacity 0.65s ease 0.1s, transform 0.65s cubic-bezier(0.22,1,0.36,1) 0.1s; }
        .card-block-in { opacity: 1; transform: translateY(0) scale(1); }

        /* Staggered field rows */
        .field-row { opacity: 0; transform: translateY(20px); transition: opacity 0.5s ease, transform 0.5s cubic-bezier(0.22,1,0.36,1); }
        .field-row-in { opacity: 1; transform: translateY(0); }

        /* Error message pop-in */
        @keyframes errorPop {
          from { opacity: 0; transform: translateX(-6px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        .error-in { animation: errorPop 0.25s ease both; }

        /* Success screen */
        @keyframes successIn {
          from { opacity: 0; transform: scale(0.92); }
          to   { opacity: 1; transform: scale(1); }
        }
        .success-in { animation: successIn 0.45s cubic-bezier(0.22,1,0.36,1) both; }

        /* Success check circle pop */
        @keyframes circlePop {
          0%   { transform: scale(0); }
          70%  { transform: scale(1.15); }
          100% { transform: scale(1); }
        }
        .success-circle { animation: circlePop 0.5s cubic-bezier(0.22,1,0.36,1) 0.1s both; }

        /* Pulsing ring around success icon */
        @keyframes ringPing {
          0%   { opacity: 0.6; transform: scale(1); }
          100% { opacity: 0;   transform: scale(1.7); }
        }
        .ring-ping { animation: ringPing 0.9s ease-out 0.5s forwards; }
      `}</style>
    </div>
  );
}