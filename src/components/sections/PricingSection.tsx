"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import { pricingTiers } from "@/lib/types";

export default function PricingSection() {
  const [annual, setAnnual] = useState(false);

  return (
    <section className="py-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          badge="Pricing"
          title="Simple, Transparent Pricing"
          subtitle="Start free for 14 days. No credit card required."
        />

        {/* Toggle */}
        <div className="flex items-center justify-center gap-3 mb-12">
          <span className={`text-sm ${!annual ? 'text-white' : 'text-slate-400'}`}>Monthly</span>
          <button
            onClick={() => setAnnual(!annual)}
            className={`w-12 h-6 rounded-full p-0.5 transition-colors cursor-pointer ${annual ? 'bg-emerald-500' : 'bg-slate-600'}`}
          >
            <motion.div
              className="w-5 h-5 bg-white rounded-full"
              animate={{ x: annual ? 24 : 0 }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
            />
          </button>
          <span className={`text-sm ${annual ? 'text-white' : 'text-slate-400'}`}>
            Annual <span className="text-emerald-400 text-xs">(Save 20%)</span>
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pricingTiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`rounded-2xl p-6 relative ${
                tier.popular
                  ? 'bg-gradient-to-b from-blue-500/20 to-transparent border-2 border-blue-500/30'
                  : 'glass'
              }`}
            >
              {tier.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-blue-500 text-white text-xs font-medium rounded-full">
                  Most Popular
                </span>
              )}
              <h3 className="text-lg font-bold text-white">{tier.name}</h3>
              <p className="text-sm text-slate-400 mt-1">{tier.description}</p>
              <div className="mt-4 mb-6">
                <span className="text-4xl font-bold text-white">
                  ${annual ? tier.annualPrice : tier.price}
                </span>
                <span className="text-slate-400">/mo</span>
              </div>
              <Link
                href="/demo"
                className={`block text-center py-2.5 rounded-xl font-medium text-sm transition-all ${
                  tier.popular
                    ? 'bg-blue-500 hover:bg-blue-600 text-white'
                    : 'bg-white/10 hover:bg-white/15 text-white border border-white/10'
                }`}
              >
                {tier.cta}
              </Link>
              <ul className="mt-6 space-y-2.5">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-slate-300">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
