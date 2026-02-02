"use client";

import { motion } from "framer-motion";
import {
  MessageSquare, BrainCircuit, GitBranch, RefreshCw,
  Calendar, BarChart3, Database, Languages,
  Check, X as XIcon, ArrowRight,
} from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SectionHeading from "@/components/ui/SectionHeading";

const features = [
  {
    icon: MessageSquare,
    title: "Multi-Channel Inbox",
    color: "#3b82f6",
    description: "Capture leads from every channel in one unified inbox. Chat widgets, SMS, WhatsApp, Meta Messenger, Google LSA, and phone calls — all managed from a single dashboard.",
    bullets: [
      "Unified conversation threads across channels",
      "Auto-detect channel and respond appropriately",
      "Seamless handoff between AI and human agents",
      "Full conversation history and context",
    ],
  },
  {
    icon: BrainCircuit,
    title: "AI-Powered Qualification",
    color: "#8b5cf6",
    description: "Our AI doesn't just collect information — it evaluates case merit, urgency, and fit using practice-specific criteria you define.",
    bullets: [
      "Custom qualification criteria by practice area",
      "Statute of limitations awareness",
      "Injury severity assessment",
      "Automatic case value estimation",
    ],
  },
  {
    icon: GitBranch,
    title: "Smart Routing",
    color: "#06b6d4",
    description: "Automatically route qualified leads to the right attorney based on practice area, availability, case type, and round-robin rules.",
    bullets: [
      "Practice area matching",
      "Attorney availability checks",
      "Round-robin or priority-based distribution",
      "Overflow and escalation rules",
    ],
  },
  {
    icon: RefreshCw,
    title: "Automated Follow-Up",
    color: "#f59e0b",
    description: "Never let a lead go cold. Automated nurture sequences re-engage prospects who didn't convert on first contact.",
    bullets: [
      "Multi-touch follow-up sequences",
      "Smart timing based on engagement",
      "Personalized messaging at scale",
      "Automatic re-engagement campaigns",
    ],
  },
  {
    icon: Calendar,
    title: "Calendar Integration",
    color: "#10b981",
    description: "AI books consultations directly on attorney calendars with real-time availability checks and automatic confirmations.",
    bullets: [
      "Google Calendar & Outlook sync",
      "Real-time availability detection",
      "Automatic reminders and confirmations",
      "No-show rescheduling automation",
    ],
  },
  {
    icon: BarChart3,
    title: "Real-Time Analytics",
    color: "#ef4444",
    description: "Track every metric that matters — from response times to conversion rates, cost per lead, and ROI by channel.",
    bullets: [
      "Live conversion funnel tracking",
      "Channel performance comparison",
      "Response time monitoring",
      "Revenue attribution by source",
    ],
  },
  {
    icon: Database,
    title: "CRM & Case Management Sync",
    color: "#ec4899",
    description: "Seamlessly sync with your existing tools. New leads flow directly into your CRM or case management system.",
    bullets: [
      "Clio, MyCase, PracticePanther integration",
      "Salesforce & HubSpot connectors",
      "Custom webhook support",
      "Bi-directional data sync",
    ],
  },
  {
    icon: Languages,
    title: "Bilingual Support",
    color: "#14b8a6",
    description: "Serve English and Spanish-speaking clients natively. Auto-detect language preference and respond accordingly.",
    bullets: [
      "Native English & Spanish intake",
      "Automatic language detection",
      "Cultural context awareness",
      "More languages coming soon",
    ],
  },
];

const comparisonRows = [
  { feature: "24/7 availability", manual: false, competitor: true, intakeai: true },
  { feature: "Multi-channel support", manual: false, competitor: false, intakeai: true },
  { feature: "AI qualification", manual: false, competitor: true, intakeai: true },
  { feature: "Customizable widgets", manual: false, competitor: false, intakeai: true },
  { feature: "Smart routing", manual: false, competitor: false, intakeai: true },
  { feature: "Automated follow-up", manual: false, competitor: true, intakeai: true },
  { feature: "Bilingual support", manual: false, competitor: false, intakeai: true },
  { feature: "Real-time analytics", manual: false, competitor: true, intakeai: true },
  { feature: "CRM integration", manual: true, competitor: true, intakeai: true },
  { feature: "White-label option", manual: false, competitor: false, intakeai: true },
];

export default function FeaturesPage() {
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
              Every Feature You Need to{" "}
              <span className="bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
                Convert More Leads
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-lg text-slate-400 max-w-2xl mx-auto"
            >
              A complete AI intake platform designed specifically for law firms. Every feature built to help you respond faster, qualify better, and close more clients.
            </motion.p>
          </div>
        </section>

        {/* Feature deep dives */}
        <section className="py-10 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto space-y-20">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className={`grid grid-cols-1 md:grid-cols-2 gap-10 items-center ${
                  i % 2 === 1 ? 'md:flex-row-reverse' : ''
                }`}
              >
                <div className={i % 2 === 1 ? 'md:order-2' : ''}>
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                    style={{ backgroundColor: feature.color + '15' }}
                  >
                    <feature.icon className="w-6 h-6" style={{ color: feature.color }} />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">{feature.title}</h3>
                  <p className="text-slate-400 leading-relaxed mb-5">{feature.description}</p>
                  <ul className="space-y-2">
                    {feature.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2 text-sm text-slate-300">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
                {/* Visual mockup */}
                <div className={`glass rounded-2xl p-6 h-64 flex items-center justify-center ${i % 2 === 1 ? 'md:order-1' : ''}`}>
                  <div className="text-center">
                    <feature.icon className="w-16 h-16 mx-auto mb-3 opacity-20" style={{ color: feature.color }} />
                    <div className="text-sm text-slate-500">
                      <div className="w-48 h-3 bg-white/5 rounded mx-auto mb-2" />
                      <div className="w-36 h-3 bg-white/5 rounded mx-auto mb-2" />
                      <div className="w-40 h-3 bg-white/5 rounded mx-auto" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Comparison table */}
        <section className="py-20 px-4 sm:px-6">
          <div className="max-w-4xl mx-auto">
            <SectionHeading
              badge="Comparison"
              title="Why IntakeAI Wins"
              subtitle="See how we stack up against manual intake and other solutions."
            />
            <div className="glass rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="text-left p-4 text-slate-400 font-medium">Feature</th>
                      <th className="p-4 text-slate-400 font-medium text-center">Manual Intake</th>
                      <th className="p-4 text-slate-400 font-medium text-center">Competitors</th>
                      <th className="p-4 font-medium text-center text-blue-400">IntakeAI</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonRows.map((row) => (
                      <tr key={row.feature} className="border-b border-white/5">
                        <td className="p-4 text-slate-300">{row.feature}</td>
                        <td className="p-4 text-center">
                          {row.manual ? (
                            <Check className="w-4 h-4 text-emerald-400 mx-auto" />
                          ) : (
                            <XIcon className="w-4 h-4 text-red-400 mx-auto" />
                          )}
                        </td>
                        <td className="p-4 text-center">
                          {row.competitor ? (
                            <Check className="w-4 h-4 text-emerald-400 mx-auto" />
                          ) : (
                            <XIcon className="w-4 h-4 text-red-400 mx-auto" />
                          )}
                        </td>
                        <td className="p-4 text-center">
                          <Check className="w-4 h-4 text-emerald-400 mx-auto" />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 px-4 sm:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-white mb-4">Ready to see it in action?</h2>
            <p className="text-slate-400 mb-8">Try our interactive demo and customize your perfect intake widget.</p>
            <Link
              href="/demo"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-blue-500 hover:bg-blue-600 text-white rounded-xl font-medium transition-all"
            >
              Try the Demo <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
