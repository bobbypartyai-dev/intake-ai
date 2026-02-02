"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ArrowRight, ChevronDown } from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { pricingTiers } from "@/lib/types";

const faqs = [
  {
    q: "Is there a free trial?",
    a: "Yes! All plans come with a 14-day free trial. No credit card required. You'll have full access to all features in your chosen plan during the trial period.",
  },
  {
    q: "Can I switch plans later?",
    a: "Absolutely. You can upgrade or downgrade at any time. When upgrading, you'll get immediate access to new features. Downgrades take effect at the next billing cycle.",
  },
  {
    q: "How does the conversation limit work?",
    a: "A conversation is counted each time a new lead initiates a chat or sends their first message. Follow-up messages within the same conversation don't count toward your limit.",
  },
  {
    q: "What CRM integrations do you support?",
    a: "We integrate with Clio, MyCase, PracticePanther, Salesforce, HubSpot, and more. Professional and Enterprise plans include all integrations. We also offer custom webhook support.",
  },
  {
    q: "Can I use IntakeAI on multiple websites?",
    a: "Yes! The Starter plan includes 1 widget, Professional includes 3, and Enterprise includes unlimited widgets. Each can be customized independently.",
  },
  {
    q: "Is my data secure?",
    a: "Yes. We use bank-level encryption (AES-256), are SOC 2 Type II compliant, and all data is stored in US-based data centers. Enterprise plans include additional security features like SSO.",
  },
  {
    q: "What happens if I exceed my conversation limit?",
    a: "We'll notify you when you're approaching your limit. If you exceed it, conversations continue working — we'll never leave your leads hanging. We'll just suggest upgrading at the next billing cycle.",
  },
  {
    q: "Do you offer refunds?",
    a: "We offer a 30-day money-back guarantee on all plans. If you're not satisfied, contact support for a full refund.",
  },
];

const comparisonFeatures = [
  { name: "Chat widgets", starter: "1", pro: "3", enterprise: "Unlimited" },
  { name: "Conversations/mo", starter: "100", pro: "Unlimited", enterprise: "Unlimited" },
  { name: "AI Agents", starter: "Basic", pro: "All (Aria, Max, Luna)", enterprise: "All + Custom" },
  { name: "Multi-channel inbox", starter: "Chat only", pro: "All channels", enterprise: "All channels" },
  { name: "Analytics", starter: "Basic", pro: "Advanced", enterprise: "Custom" },
  { name: "Calendar integration", starter: "—", pro: "✓", enterprise: "✓" },
  { name: "CRM sync", starter: "—", pro: "✓", enterprise: "✓" },
  { name: "API access", starter: "—", pro: "—", enterprise: "✓" },
  { name: "White-label", starter: "—", pro: "—", enterprise: "✓" },
  { name: "Custom AI training", starter: "—", pro: "—", enterprise: "✓" },
  { name: "Support", starter: "Email", pro: "Priority", enterprise: "Dedicated AM" },
  { name: "SLA guarantee", starter: "—", pro: "—", enterprise: "✓" },
];

export default function PricingPage() {
  const [annual, setAnnual] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      <Navbar />
      <main className="pt-24">
        {/* Hero */}
        <section className="py-16 px-4 sm:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-bold text-white mb-6"
            >
              Simple, Transparent{" "}
              <span className="bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
                Pricing
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-lg text-slate-400 max-w-xl mx-auto"
            >
              Start free for 14 days. No credit card required. Cancel anytime.
            </motion.p>
          </div>
        </section>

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

        {/* Pricing cards */}
        <section className="px-4 sm:px-6 mb-20">
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
            {pricingTiers.map((tier, i) => (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`rounded-2xl p-6 relative ${
                  tier.popular
                    ? 'bg-gradient-to-b from-blue-500/20 to-transparent border-2 border-blue-500/30 scale-105'
                    : 'glass'
                }`}
              >
                {tier.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-blue-500 text-white text-xs font-medium rounded-full">
                    Most Popular
                  </span>
                )}
                <h3 className="text-xl font-bold text-white">{tier.name}</h3>
                <p className="text-sm text-slate-400 mt-1 mb-4">{tier.description}</p>
                <div className="mb-6">
                  <span className="text-5xl font-bold text-white">${annual ? tier.annualPrice : tier.price}</span>
                  <span className="text-slate-400">/mo</span>
                  {annual && (
                    <div className="text-xs text-emerald-400 mt-1">
                      ${(annual ? tier.annualPrice : tier.price) * 12}/year (save ${(tier.price - tier.annualPrice) * 12})
                    </div>
                  )}
                </div>
                <Link
                  href="/demo"
                  className={`block text-center py-3 rounded-xl font-medium text-sm transition-all ${
                    tier.popular
                      ? 'bg-blue-500 hover:bg-blue-600 text-white'
                      : 'bg-white/10 hover:bg-white/15 text-white border border-white/10'
                  }`}
                >
                  {tier.cta}
                </Link>
                <ul className="mt-6 space-y-3">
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
        </section>

        {/* Comparison table */}
        <section className="py-16 px-4 sm:px-6">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold text-white text-center mb-8">Full Feature Comparison</h2>
            <div className="glass rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="text-left p-4 text-slate-400 font-medium">Feature</th>
                      <th className="p-4 text-slate-400 font-medium text-center">Starter</th>
                      <th className="p-4 text-blue-400 font-medium text-center">Professional</th>
                      <th className="p-4 text-slate-400 font-medium text-center">Enterprise</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonFeatures.map((row) => (
                      <tr key={row.name} className="border-b border-white/5">
                        <td className="p-4 text-slate-300">{row.name}</td>
                        <td className="p-4 text-center text-slate-400">{row.starter}</td>
                        <td className="p-4 text-center text-slate-200">{row.pro}</td>
                        <td className="p-4 text-center text-slate-200">{row.enterprise}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 px-4 sm:px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
            <div className="space-y-3">
              {faqs.map((faq, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="glass rounded-xl overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between p-4 text-left cursor-pointer"
                  >
                    <span className="text-sm font-medium text-white">{faq.q}</span>
                    <motion.div animate={{ rotate: openFaq === i ? 180 : 0 }}>
                      <ChevronDown className="w-4 h-4 text-slate-400" />
                    </motion.div>
                  </button>
                  <AnimatePresence>
                    {openFaq === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <p className="px-4 pb-4 text-sm text-slate-400 leading-relaxed">{faq.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 px-4 sm:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-white mb-4">Need a custom solution?</h2>
            <p className="text-slate-400 mb-8">
              Our team can build a tailored package for large firms and law firm networks.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/demo"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-blue-500 hover:bg-blue-600 text-white rounded-xl font-medium transition-all"
              >
                Talk to Sales <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/demo"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-white/10 hover:bg-white/15 text-white rounded-xl font-medium transition-all border border-white/10"
              >
                Try the Demo
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
