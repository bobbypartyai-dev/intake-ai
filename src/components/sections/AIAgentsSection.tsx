"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

const agents = [
  {
    name: "Aria",
    role: "Front Desk AI",
    color: "#3b82f6",
    initials: "A",
    description: "Greets every visitor, qualifies leads instantly, and books consultations — all while maintaining a warm, professional tone.",
    conversation: [
      { role: "assistant" as const, text: "Hello! Welcome to Johnson Law Group. How can I help you today?" },
      { role: "user" as const, text: "I was rear-ended at a red light yesterday." },
      { role: "assistant" as const, text: "I'm sorry to hear that. Were there any injuries? I'd like to connect you with one of our personal injury attorneys right away." },
    ],
  },
  {
    name: "Max",
    role: "Follow-Up AI",
    color: "#f59e0b",
    initials: "M",
    description: "Re-engages cold leads, sends nurture sequences, and follows up automatically — so no opportunity slips through the cracks.",
    conversation: [
      { role: "assistant" as const, text: "Hi Sarah, this is Max from Johnson Law. You inquired about a workers' comp case last week. Are you still looking for representation?" },
      { role: "user" as const, text: "Yes, I've been meaning to follow up." },
      { role: "assistant" as const, text: "Great! I have a 30-minute slot available tomorrow at 2 PM with Attorney Davis. Shall I book that for you?" },
    ],
  },
  {
    name: "Luna",
    role: "After-Hours AI",
    color: "#8b5cf6",
    initials: "L",
    description: "Handles nights, weekends, and holidays. Never lets an urgent lead go unanswered, with emergency intake protocols.",
    conversation: [
      { role: "assistant" as const, text: "Thank you for reaching out to Johnson Law. While our office is closed, I'm here to help with your urgent legal matter." },
      { role: "user" as const, text: "I just got arrested and need a lawyer ASAP." },
      { role: "assistant" as const, text: "I understand the urgency. Let me get some details and I'll have our criminal defense attorney contact you within 15 minutes." },
    ],
  },
];

export default function AIAgentsSection() {
  return (
    <section className="py-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          badge="AI Agents"
          title="Meet Your AI Intake Team"
          subtitle="Three specialized agents working together to never miss a lead."
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {agents.map((agent, i) => (
            <motion.div
              key={agent.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="glass rounded-2xl p-6 hover:border-white/20 transition-all"
            >
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold text-white"
                  style={{ backgroundColor: agent.color }}
                >
                  {agent.initials}
                </div>
                <div>
                  <h3 className="font-bold text-white">{agent.name}</h3>
                  <p className="text-xs" style={{ color: agent.color }}>{agent.role}</p>
                </div>
              </div>
              <p className="text-sm text-slate-400 mb-5 leading-relaxed">{agent.description}</p>

              {/* Conversation snippet */}
              <div className="space-y-2 bg-white/5 rounded-xl p-3">
                <div className="flex items-center gap-1.5 mb-2">
                  <MessageCircle className="w-3 h-3 text-slate-500" />
                  <span className="text-[10px] text-slate-500 uppercase tracking-wider">Sample Conversation</span>
                </div>
                {agent.conversation.map((msg, j) => (
                  <div key={j} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div
                      className={`max-w-[85%] text-xs px-3 py-2 rounded-xl ${
                        msg.role === 'user'
                          ? 'bg-blue-500/20 text-blue-200'
                          : 'bg-white/10 text-slate-300'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
