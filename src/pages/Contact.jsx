/* eslint-disable no-unused-vars */
import React, { useState, useEffect, useCallback } from "react";
import { AiOutlineInstagram, AiOutlineFacebook, AiOutlineTwitter } from "react-icons/ai";
import { FiMail, FiPhone } from "react-icons/fi";
import { motion } from "framer-motion";

const fromLeft = {
  hidden: { x: -120, opacity: 0 },
  show: { x: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } },
};
const fromRight = {
  hidden: { x: 120, opacity: 0 },
  show: { x: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } },
};
const fromTop = {
  hidden: { y: -80, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.55, ease: "easeOut" } },
};
const fromBottom = {
  hidden: { y: 80, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function ContactPage() {
  const [contact, setContact] = useState({ name: "", email: "", subject: "", message: "", subscribe: true });
  const [contactStatus, setContactStatus] = useState(null);

  // Responsive: treat >= 1024px as "large"
  const [isLarge, setIsLarge] = useState(
    typeof window !== "undefined" ? window.innerWidth >= 1024 : false
  );

  useEffect(() => {
    function onResize() {
      setIsLarge(window.innerWidth >= 1024);
    }
    // set initial in case SSR started false
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Ensure page is at top when component mounts (helps SPA route changes)
  useEffect(() => {
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  // helper for motion props:
  // Force animate on mount for all sizes to avoid "only shows after scroll" on mobile.
  const motionProps = useCallback(
    (amount = 0.18, once = true) => {
      // Always animate on mount instead of relying on whileInView for mobile.
      return { initial: "hidden", animate: "show" };
    },
    []
  );

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setContact(prev => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  }

  function validate() {
    if (!contact.name.trim()) return "Please enter your full name.";
    if (!contact.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) return "Please enter a valid email.";
    if (!contact.message.trim()) return "Please write a message.";
    return null;
  }

  async function handleSend(e) {
    e.preventDefault();
    const err = validate();
    if (err) return setContactStatus({ state: "error", message: err });

    setContactStatus({ state: "sending", message: "Sending message..." });
    try {
      await new Promise(res => setTimeout(res, 800));
      setContactStatus({ state: "success", message: "Message sent — we'll be in touch soon!" });
      setContact({ name: "", email: "", subject: "", message: "", subscribe: true });
    } catch (e) {
      setContactStatus({ state: "error", message: "Something went wrong. Try again." });
    }
  }

  return (
    <motion.div
      className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-6 px-4 sm:px-6"
      {...motionProps(0.12, true)} // top-level: animate on mount for all sizes
    >
      {/* make grid children stretch to same height */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        <motion.section
          variants={fromLeft}
          {...motionProps(0.2, true)} // form: animate on mount
          className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 h-full flex flex-col"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <motion.h2
                variants={fromTop}
                {...(isLarge ? { initial: "hidden", animate: "show" } : { initial: "hidden", animate: "show" })}
                className="text-2xl font-semibold"
              >
                Send us a message
              </motion.h2>
              <motion.p
                variants={fromTop}
                {...(isLarge ? { initial: "hidden", animate: "show" } : { initial: "hidden", animate: "show" })}
                className="mt-1 text-sm text-gray-500"
              >
                Questions about sizing, orders or collaborations? We usually reply within 24 hours.
              </motion.p>
            </div>
          </div>

          <form onSubmit={handleSend} className="mt-6 space-y-4 flex-1 flex flex-col">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <label className="block">
                <span className="text-sm font-medium text-gray-700">Full name</span>
                <input
                  name="name"
                  value={contact.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="mt-1 block w-full rounded-xl border border-gray-200 p-3 text-sm shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-300"
                />
              </label>

              <label className="block">
                <span className="text-sm font-medium text-gray-700">Email</span>
                <input
                  name="email"
                  value={contact.email}
                  onChange={handleChange}
                  placeholder="abcdef@gmail.com"
                  className="mt-1 block w-full rounded-xl border border-gray-200 p-3 text-sm shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-300"
                />
              </label>
            </div>

            <label className="block">
              <span className="text-sm font-medium text-gray-700">Subject</span>
              <input
                name="subject"
                value={contact.subject}
                onChange={handleChange}
                placeholder="How can we help?"
                className="mt-1 block w-full rounded-xl border border-gray-200 p-3 text-sm shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-300"
              />
            </label>

            <label className="block flex-1 flex flex-col">
              <span className="text-sm font-medium text-gray-700">Message</span>
              <textarea
                name="message"
                value={contact.message}
                onChange={handleChange}
                placeholder="Your message..."
                rows={6}
                className="mt-1 block w-full rounded-xl border border-gray-200 p-3 text-sm shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-300 resize-none flex-1"
              />
            </label>

            <label className="inline-flex items-center gap-3 mt-1 text-sm">
              <input
                type="checkbox"
                name="subscribe"
                checked={contact.subscribe}
                onChange={handleChange}
                className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
              />
              <span className="text-gray-600">Subscribe to newsletter & updates</span>
            </label>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="inline-flex items-center justify-center px-6 py-3 rounded-xl font-semibold bg-gradient-to-r from-pink-500 via-red-400 to-yellow-300 text-white shadow-md hover:scale-[1.01] active:scale-100 transition-transform"
              >
                {contactStatus?.state === "sending" ? "Sending..." : "Send Message"}
              </button>

              <button
                type="button"
                onClick={() => setContact({ name: "", email: "", subject: "", message: "", subscribe: true })}
                className="px-4 py-2 rounded-xl border text-sm"
              >
                Reset
              </button>

              {contactStatus && (
                <p
                  className={`text-sm ${contactStatus.state === "success" ? "text-green-600" : "text-red-600"}`}
                >
                  {contactStatus.message}
                </p>
              )}
            </div>

            <p className="text-xs text-gray-400">
              By contacting us you agree to our <a href="#" className="underline">terms</a> and{' '}
              <a href="#" className="underline">privacy policy</a>.
            </p>
          </form>
        </motion.section>

        <motion.aside
          variants={fromRight}
          {...motionProps(0.2, true)} // contact info: animate on mount
          className="space-y-6 h-full flex flex-col"
        >
          <motion.div
            variants={fromTop}
            {...(isLarge ? { initial: "hidden", animate: "show" } : { initial: "hidden", animate: "show" })}
            className="bg-white rounded-2xl shadow-lg p-6"
          >
            <h3 className="text-2xl font-semibold">Contact info</h3>
            <p className="mt-1 text-sm text-gray-500">Follow us or reach out on socials for quick updates.</p>

            <dl className="mt-4 grid grid-cols-1 gap-3 text-sm text-gray-600">
              <a href="https://instagram.com/brandname" target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 hover:bg-gray-50 p-2 rounded-lg transition">
                <div className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center text-pink-500"><AiOutlineInstagram size={20} /></div>
                <div><dt className="font-medium">Instagram</dt><dd className="text-gray-500">@vastrafashion</dd></div>
              </a>

              <a href="https://facebook.com/brandname" target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 hover:bg-gray-50 p-2 rounded-lg transition">
                <div className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center text-blue-600"><AiOutlineFacebook size={20} /></div>
                <div><dt className="font-medium">Facebook</dt><dd className="text-gray-500">/vastrafashion</dd></div>
              </a>

              <a href="https://x.com/brandname" target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 hover:bg-gray-50 p-2 rounded-lg transition">
                <div className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center text-black"><AiOutlineTwitter size={20} /></div>
                <div><dt className="font-medium">X / Twitter</dt><dd className="text-gray-500">@vastrafashion</dd></div>
              </a>
            </dl>

            <div className="mt-6">
              <h4 className="font-medium">Wholesale & Press</h4>
              <p className="mt-2 text-sm text-gray-600">
                For press or wholesale inquiries email{' '}
                <a className="underline" href="mailto:trade@brandname.com">trade@vastrafashion.com</a>
              </p>
            </div>
          </motion.div>

          <motion.div
            variants={fromTop}
            {...(isLarge ? { initial: "hidden", animate: "show" } : { initial: "hidden", animate: "show" })}
            className="bg-white rounded-2xl shadow p-4 flex flex-col items-start gap-4"
          >
            <div>
              <div className="text-sm text-gray-500">Visit our store</div>
              <div className="font-medium">45 Fashion Street, Surat, Gujarat</div>
            </div>

            <div className="flex flex-col gap-3 w-full">
              <a
                href="mailto:hello@vastrafashion.com"
                className="flex items-center gap-3 w-full p-3 rounded-lg border border-gray-100 shadow-sm bg-white hover:bg-gray-50 transition"
              >
                <div className="w-12 h-12 rounded-lg bg-gray-50 flex items-center justify-center text-gray-600 flex-shrink-0">
                  <FiMail className="w-6 h-6" />
                </div>
                <div className="flex-1 text-left">
                  <div className="text-xs text-gray-500">Support</div>
                  <div className="text-sm font-medium">hello@vastrafashion.com</div>
                </div>
              </a>

              <a
                href="tel:+919876543210"
                className="flex items-center gap-3 w-full p-3 rounded-lg border border-gray-100 shadow-sm bg-white hover:bg-gray-50 transition"
              >
                <div className="w-12 h-12 rounded-lg bg-gray-50 flex items-center justify-center text-gray-600 flex-shrink-0">
                  <FiPhone className="w-6 h-6" />
                </div>
                <div className="flex-1 text-left">
                  <div className="text-xs text-gray-500">Phone</div>
                  <div className="text-sm font-medium">+91 98765 43210</div>
                </div>
              </a>
            </div>
          </motion.div>
        </motion.aside>
      </div>

      <motion.div
        variants={fromBottom}
        // keep map scroll-triggered on both sizes (safe for heavy embed)
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.18 }}
        className="max-w-6xl mx-auto mt-10 rounded-2xl overflow-hidden shadow-lg"
      >
        <iframe
          title="brand location"
          src="https://www.google.com/maps?q=Surat+Gujarat&output=embed"
          className="w-full h-80 border-0"
          loading="lazy"
        />
      </motion.div>
    </motion.div>
  );
}
