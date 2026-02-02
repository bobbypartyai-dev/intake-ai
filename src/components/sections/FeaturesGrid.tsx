"use client";

import { motion } from "framer-motion";
import {
  MessageSquare, BrainCircuit, GitBranch, RefreshCw,
  Calendar, BarChart3, Database, Languages,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

const features = [
  { icon: MessageSquare, title: "Multi-Channel Inbox", desc: "Chat, SMS, WhatsApp, Meta, LSA, and phone — all in one place.", color: "#3b82f6" },
  { icon: BrainCircuit, title: "AI-Powered Qualification", desc: "Screens cases automatically using practice-specific criteria.", color: "#8b5cf6" },
  { icon: GitBranch, title: "Smart Routing", desc: "Routes to the right attorney by practice area, availability, and case type.", color: "#06b6d4" },
  { icon: RefreshCw, title: "Automated Follow-Up", desc: "Re-engage cold leads with intelligent nurture sequences.", color: "#f59e0b" },
  { icon: Calendar, title: "Calendar Booking", desc: "AI books consultations directly on attorney calendars.", color: "#10b981" },
  { icon: BarChart3, title: "Real-Time Analytics", desc: "Track conversion rates, response times, and ROI in real-time.", color: "#ef4444" },
  { icon: Database, title: "CRM/Case Sync", desc: "Syncs with Clio, MyCase, PracticePanther, and more.", color: "#ec4899" },
  { icon: Languages, title: "Bilingual Support", desc: "English and Spanish intake — expanding to more languages soon.", color: "#14b8a6" },
];

export default function FeaturesGrid() {
  return (
    <section className="py-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          badge="Features"
          title="Everything You Need to Convert More Leads"
          subtitle="A complete AI intake platform built specifically for law firms."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
              className="glass rounded-xl p-5 hover:bg-white/[0.08] transition-all group cursor-default"
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center mb-3"
                style={{ backgroundColor: feature.color + '15' }}
              >
                <feature.icon className="w-5 h-5" style={{ color: feature.color }} />
              </div>
              <h3 className="font-semibold text-white text-sm mb-1">{feature.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
