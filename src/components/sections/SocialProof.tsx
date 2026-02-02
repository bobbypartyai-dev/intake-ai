"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "Managing Partner, Mitchell & Associates",
    text: "IntakeAI transformed our intake process. We went from missing 40% of after-hours leads to capturing every single one. Our conversion rate jumped 52% in the first month.",
    rating: 5,
  },
  {
    name: "David Chen",
    role: "Solo Practitioner, Chen Law",
    text: "As a solo attorney, I can't afford a full-time receptionist. IntakeAI is like having three — Aria handles the day, Luna handles nights, and Max follows up on everything.",
    rating: 5,
  },
  {
    name: "Maria Rodriguez",
    role: "Intake Director, Rodriguez Legal Group",
    text: "The bilingual support alone was worth the investment. We serve a large Spanish-speaking community, and IntakeAI handles intake in both languages flawlessly.",
    rating: 5,
  },
];

const firmLogos = [
  "Johnson & Partners", "Sterling Law Group", "Baker Wright LLP",
  "Martinez Legal", "Thompson & Hayes", "Blackwell Associates",
];

export default function SocialProof() {
  return (
    <section className="py-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          badge="Testimonials"
          title="Trusted by 500+ Law Firms"
          subtitle="See why the best firms choose IntakeAI for their lead intake."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl p-6"
            >
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-sm text-slate-300 leading-relaxed mb-4">&ldquo;{t.text}&rdquo;</p>
              <div>
                <div className="text-sm font-semibold text-white">{t.name}</div>
                <div className="text-xs text-slate-400">{t.role}</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Logo bar */}
        <div className="flex flex-wrap items-center justify-center gap-8 opacity-40">
          {firmLogos.map((firm) => (
            <div key={firm} className="text-sm font-semibold text-slate-400 tracking-wide">
              {firm}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
