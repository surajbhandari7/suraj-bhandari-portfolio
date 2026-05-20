"use client";

import { useState } from "react";

export default function ContactPage() {
  const email = "surajbhandari20b@gmail.com";
  const phone = "9779816139979";
  const linkedin =
    "https://www.linkedin.com/in/suraj-bhandari-6aa9651b4/";

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      setLoading(false);

      if (res.ok) {
        setSuccess(true);
        setForm({ name: "", email: "", message: "" });
      }
    } catch (error) {
      setLoading(false);
      console.error(error);
    }
  };

  return (
    <main className="min-h-screen bg-[#0B0F1A] text-white px-6 md:px-20 py-28">

      {/* HEADER */}
      <h1 className="text-4xl md:text-5xl font-bold">
        Contact Me
      </h1>

      <p className="text-gray-400 mt-3">
        Let’s connect for research, collaboration, or opportunities.
      </p>

      {/* INFO SECTION */}
      <div className="grid md:grid-cols-3 gap-6 mt-10">

        <a
          href={`mailto:${email}`}
          className="p-5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10"
        >
          📧 Email <br />
          <span className="text-blue-400">{email}</span>
        </a>

        <a
          href={`https://wa.me/${phone}`}
          target="_blank"
          className="p-5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10"
        >
          📱 WhatsApp <br />
          <span className="text-green-400">Chat Now</span>
        </a>

        <a
          href={linkedin}
          target="_blank"
          className="p-5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10"
        >
          🔗 LinkedIn <br />
          <span className="text-indigo-400">Open Profile</span>
        </a>

      </div>

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="mt-12 p-6 rounded-xl bg-white/5 border border-white/10 space-y-4"
      >

        <h2 className="text-xl font-bold">Send Message</h2>

        <input
          type="text"
          placeholder="Your Name"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
          className="w-full p-3 rounded bg-black/40 border border-white/10"
          required
        />

        <input
          type="email"
          placeholder="Your Email"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
          className="w-full p-3 rounded bg-black/40 border border-white/10"
          required
        />

        <textarea
          placeholder="Your Message"
          value={form.message}
          onChange={(e) =>
            setForm({ ...form, message: e.target.value })
          }
          className="w-full p-3 rounded bg-black/40 border border-white/10 h-32"
          required
        />

        <button
          type="submit"
          disabled={loading}
          className="px-6 py-3 bg-blue-500 hover:bg-blue-600 rounded font-semibold"
        >
          {loading ? "Sending..." : "Send Message"}
        </button>

        {success && (
          <p className="text-green-400">
            Message sent successfully 🚀
          </p>
        )}

      </form>
    </main>
  );
}