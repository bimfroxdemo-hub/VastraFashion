/* eslint-disable no-unused-vars */

import React from "react";
import { motion } from "framer-motion";
import heroImage from "../../public/cloth/abouthd.png";
import fabric1 from "../../public/cloth/Fabric & Weave Excellence.png";
import fabric2 from "../../public/cloth/material1.png";
import stitch1 from "../../public/cloth/Stitching & Tailoring Craft.png";
import stitch2 from "../../public/cloth/material2.png";
import weave from "../../public/cloth/materialWeave.png";
import care from "../../public/cloth/materialCare.png";
import { FiStar, FiFeather, FiShield, FiCheckCircle } from "react-icons/fi";

// ===== Soft, elegant animation variants =====
const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      ease: "easeInOut",
    },
  },
};

const cardVariant = {
  hidden: { opacity: 0, y: 10, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] },
  },
};

const imageVariant = {
  hidden: { opacity: 0, y: 12, scale: 0.99 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 1.0, ease: [0.25, 0.1, 0.25, 1] },
  },
};

const hoverLift = {
  whileHover: {
    y: -4,
    scale: 1.01,
    boxShadow: "0 8px 28px rgba(2,6,23,0.06)",
    transition: { duration: 0.28, ease: "easeOut" },
  },
};

// ===== Left / Right entrance variants for sections =====
const leftIn = {
  hidden: { opacity: 0, x: -60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.9, ease: "easeOut" } },
};

const rightIn = {
  hidden: { opacity: 0, x: 60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.9, ease: "easeOut" } },
};

// ===== Reusable Feature card =====
const FeatureCard = ({ Icon, title, children }) => (
  <motion.div
    className="flex items-start gap-4 p-5 rounded-xl bg-white shadow-sm border border-gray-200"
    variants={cardVariant}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.2 }}
    whileHover={hoverLift.whileHover}
  >
    <Icon className="w-6 h-6 text-gray-700 mt-1" />
    <div>
      <h3 className="text-lg font-medium text-gray-900">{title}</h3>
      <p className="text-gray-600 text-sm mt-1">{children}</p>
    </div>
  </motion.div>
);

const About = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
      {/* HERO IMAGE */}
      <motion.div
        className="w-full h-72 sm:h-96 md:h-[520px] lg:h-[620px] overflow-hidden"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <motion.img
          src={heroImage}
          alt="Vastra Fashion - About"
          className="w-full h-full object-cover object-center lg:object-top"
          loading="lazy"
          variants={imageVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          whileHover={{ scale: 1.015 }}
        />
      </motion.div>

      {/* MAIN CONTENT */}
      <main className="flex-grow">
        <section className="pt-12 pb-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* HEADER */}
            <div className="text-center mb-12">
              <motion.h1
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-semibold tracking-tight"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease: "easeOut" }}
              >
                About Vastra Fashion
              </motion.h1>
              <motion.p
                className="mt-3 text-sm sm:text-base md:text-lg text-gray-500 max-w-2xl mx-auto"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.12 }}
              >
                Where elegance meets empowerment — curated collections that celebrate individuality and timeless style.
              </motion.p>
            </div>

            <motion.div
              className="space-y-12"
              variants={container}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {/* OUR STORY */}
              <motion.article className="mx-auto max-w-4xl" variants={cardVariant}>
                <h2 className="text-2xl sm:text-3xl font-serif font-semibold mb-4 text-gray-900">Our Story</h2>
                <div className="text-gray-600 space-y-4 leading-relaxed text-sm sm:text-base">
                  <p>
                    Founded with a vision to redefine luxury fashion, Vastra Fashion brings together exquisite designers
                    and emerging talents to create a curated shopping experience that celebrates individuality and
                    sophistication.
                  </p>
                  <p>
                    We believe fashion is more than just clothing — it’s a form of self-expression, a celebration of
                    confidence, and a journey of personal style discovery.
                  </p>
                </div>
              </motion.article>

              {/* OUR VALUES */}
              <section className="mx-auto max-w-4xl">
                <h2 className="text-2xl sm:text-3xl font-serif font-semibold mb-6 text-gray-900">Our Values</h2>

                <motion.div className="grid grid-cols-1 sm:grid-cols-2 gap-6" variants={container}>
                  <FeatureCard Icon={FiStar} title="Quality">
                    Every piece is carefully selected for craftsmanship and timeless appeal.
                  </FeatureCard>

                  <FeatureCard Icon={FiFeather} title="Elegance">
                    We curate collections that embody sophistication and graceful design.
                  </FeatureCard>

                  <FeatureCard Icon={FiShield} title="Empowerment">
                    Fashion that helps you feel confident, visible, and unstoppable.
                  </FeatureCard>

                  <FeatureCard Icon={FiShield} title="Sustainability">
                    Committed to ethical practices, responsible sourcing, and lasting design.
                  </FeatureCard>
                </motion.div>
              </section>

              {/* FABRIC QUALITY - IMAGE LEFT, TEXT RIGHT (ENTERS FROM LEFT) */}
              <motion.section
                className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
                variants={leftIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
              >
                <motion.div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center" variants={container}>
                  <motion.div className="order-1 md:order-1" variants={imageVariant}>
                    <motion.img
                      src={fabric1}
                      alt="Premium fabric closeup"
                      className="w-full h-64 sm:h-80 object-cover rounded-lg shadow-md"
                      loading="lazy"
                      whileHover={{ scale: 1.02 }}
                    />
                  </motion.div>

                  <motion.div className="order-2 md:order-2" variants={cardVariant}>
                    <h3 className="text-2xl font-semibold font-serif mb-3">Fabric & Weave Excellence</h3>
                    <p className="text-gray-600 mb-4">
                      We source only the finest natural and blended fabrics — from handloom silks and breathable cottons to durable blends finished with modern
                      treatments. Each fabric is evaluated for hand-feel, drape, tensile strength, and colorfastness so your garment looks and feels luxurious for years.
                    </p>

                    <ul className="space-y-2 text-sm text-gray-600">
                      <li className="flex items-start gap-2"><FiCheckCircle className="mt-1" /> Hand-picked natural fibers</li>
                      <li className="flex items-start gap-2"><FiCheckCircle className="mt-1" /> Slow-dye and colorfast techniques</li>
                      <li className="flex items-start gap-2"><FiCheckCircle className="mt-1" /> Lab-tested for durability and comfort</li>
                    </ul>
                  </motion.div>
                </motion.div>
              </motion.section>

              {/* STITCHING & TAILORING - TEXT LEFT, IMAGE RIGHT (ENTERS FROM RIGHT) */}
              <motion.section
                className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
                variants={rightIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
              >
                <motion.div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center" variants={container}>
                  <motion.div className="order-1" variants={cardVariant}>
                    <h3 className="text-2xl font-semibold font-serif mb-3">Stitching & Tailoring Craft</h3>
                    <p className="text-gray-600 mb-4">
                      Our master tailors and quality teams ensure every seam is precise, every pleat is intentional,
                      and every finish meets our strict tolerance levels. We combine traditional techniques with
                      contemporary precision to create garments that hang perfectly and withstand everyday wear.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <motion.div className="p-4 rounded-lg bg-white border border-gray-200 shadow-sm" variants={cardVariant} whileHover={{ scale: 1.02 }}>
                        <h4 className="text-sm font-medium text-gray-900">Reinforced Seams</h4>
                        <p className="text-xs text-gray-600">Extra reinforcement in high-stress areas for longer life.</p>
                      </motion.div>

                      <motion.div className="p-4 rounded-lg bg-white border border-gray-200 shadow-sm" variants={cardVariant} whileHover={{ scale: 1.02 }}>
                        <h4 className="text-sm font-medium text-gray-900">Invisible Finishes</h4>
                        <p className="text-xs text-gray-600">Clean internal finishes for comfort and elegance.</p>
                      </motion.div>
                    </div>
                  </motion.div>

                  <motion.div className="order-2" variants={imageVariant}>
                    <motion.img
                      src={stitch1}
                      alt="Stitching closeup"
                      className="w-full h-64 sm:h-80 object-cover rounded-lg shadow-md"
                      loading="lazy"
                      whileHover={{ scale: 1.02 }}
                    />
                  </motion.div>
                </motion.div>
              </motion.section>

              {/* FABRIC GALLERY - full width grid */}
              <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <h3 className="text-xl font-semibold mb-4">Material Highlights</h3>
                <motion.div className="grid grid-cols-2 sm:grid-cols-4 gap-4" variants={container}>
                  <motion.img src={fabric2} alt="fabric swatch" className="w-full h-40 object-cover rounded-md shadow-sm" loading="lazy" variants={imageVariant} whileHover={{ scale: 1.04 }} />
                  <motion.img src={weave} alt="handloom weave" className="w-full h-40 object-cover rounded-md shadow-sm" loading="lazy" variants={imageVariant} whileHover={{ scale: 1.04 }} />
                  <motion.img src={stitch2} alt="detailed stitching" className="w-full h-40 object-cover rounded-md shadow-sm" loading="lazy" variants={imageVariant} whileHover={{ scale: 1.04 }} />
                  <motion.img src={care} alt="care label" className="w-full h-40 object-cover rounded-md shadow-sm" loading="lazy" variants={imageVariant} whileHover={{ scale: 1.04 }} />
                </motion.div>
              </section>

              {/* CARE, CERTIFICATIONS & CTA */}
              <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200" variants={cardVariant}>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                    <div className="md:col-span-2">
                      <h3 className="text-2xl font-semibold mb-3">Care, Certifications & Transparency</h3>
                      <p className="text-gray-600 mb-4">
                        We believe transparent sourcing and easy care keep your wardrobe beautiful. Many of our lines carry certifications for responsible sourcing and low-impact dyeing.
                        Each product page includes fabric composition, recommended care, and origin details.
                      </p>

                      <ul className="flex flex-wrap gap-3">
                        <li className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-50 border border-gray-200 text-xs">Responsible Sourcing</li>
                        <li className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-50 border border-gray-200 text-xs">Low-Impact Dyeing</li>
                        <li className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-50 border border-gray-200 text-xs">Quality Inspected</li>
                      </ul>
                    </div>

                    <div className="flex flex-col gap-3 items-start md:items-end">
                      <a
                        href="/"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded bg-gray-900 text-white text-sm font-medium hover:scale-[1.02] transition-transform"
                      >
                        Explore Collections
                      </a>
                      <a
                        href="/care-guides"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded border border-gray-200 text-sm hover:bg-gray-50 transition"
                      >
                        View Care Guides
                      </a>
                    </div>
                  </div>
                </motion.div>
              </section>

              {/* FINAL CTA */}
              <section className="mx-auto max-w-4xl text-center">
                <motion.h2 className="text-2xl sm:text-3xl font-serif font-semibold mb-3 text-gray-900" variants={cardVariant}>
                  Join Our Journey
                </motion.h2>
                <motion.p className="text-gray-600 mb-6" variants={cardVariant}>
                  Explore our collections, discover your unique style, and join a community who celebrate elegance and individuality.
                </motion.p>

                <motion.a
                  href="/"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-gray-900 text-white text-sm font-medium hover:bg-black transition"
                  whileHover={{ scale: 1.03 }}
                  variants={cardVariant}
                >
                  Explore Collections
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </motion.a>
              </section>
            </motion.div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default About;
