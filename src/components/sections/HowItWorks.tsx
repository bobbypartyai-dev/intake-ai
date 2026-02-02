"use client";

import { motion } from "framer-motion";
import { Code, Paintbrush, BrainCircuit, TrendingUp } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

const steps = [
  { icon: Code, title: "Install the Widget", desc: "Add one line of code. Set up in under 2 minutes.", color: "#3b82f6" },
  { icon: Paintbrush, title: "Customize Your Flow", desc: "Choose themes, colors, and messaging. Make it yours.", color: "#8b5cf6" },
  { icon: BrainCircuit, title: "AI Qualifies & Routes", desc: "Our agents screen, qualify, and route leads automatically.", color: "#f59e0b" },
  { icon: TrendingUp, title: "Close More Clients", desc: "Get high-quality, pre-qualified leads delivered to your inbox.", color: "#10b981" },
];

export default function HowItWorks() {
  return (
    <section className="py-20 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          badge="How It Works"
          title="Up and Running in Minutes"
          subtitle="Four simple steps to transform your intake process."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="text-center relative"
            >
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-[60%] w-[80%] h-px bg-gradient-to-r from-white/10 to-transparent" />
              )}
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
                style={{ backgroundColor: step.color + '15' }}
              >
                <step.icon className="w-7 h-7" style={{ color: step.color }} />
              </div>
              <div className="text-xs font-medium text-slate-500 mb-1">Step {i + 1}</div>
              <h3 className="font-semibold text-white mb-1">{step.title}</h3>
              <p className="text-sm text-slate-400">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
